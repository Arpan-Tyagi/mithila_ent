import { describe, expect, it, vi, beforeEach } from 'vitest';
import { NextRequest } from 'next/server';

const getUserMock = vi.fn(async () => ({ data: { user: null } }));
const rpcMock = vi.fn(async () => ({ data: null, error: null }));

vi.mock('@supabase/ssr', () => ({
  createServerClient: () => ({
    auth: { getUser: getUserMock },
    rpc: rpcMock,
  }),
}));

vi.mock('@upstash/redis', () => ({
  Redis: { fromEnv: () => ({}) },
}));

const limitMock = vi.fn(async () => ({
  success: true,
  limit: 20,
  reset: Date.now() + 10_000,
  remaining: 19,
}));

vi.mock('@upstash/ratelimit', () => ({
  Ratelimit: class {
    static slidingWindow() {
      return {};
    }
    limit = limitMock;
  },
}));

describe('proxy.ts matcher & middleware CPU gating', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('excludes static assets, sitemap, robots, and llms.txt from proxy matcher', async () => {
    const { config } = await import('@/proxy');
    const source = config.matcher[0];
    // Convert Next.js matcher segment "/((?!...).*)"" into a RegExp
    const regex = new RegExp(`^${source}$`);

    const excludedPaths = [
      '/api/health',
      '/_next/static/chunk.js',
      '/_next/image',
      '/favicon.ico',
      '/sitemap.xml',
      '/robots.txt',
      '/llms.txt',
      '/manifest.json',
      '/images/hero_desktop.png',
      '/images/logo.svg',
      '/images/fabrics/linen.webp',
      '/fonts/inter.woff2',
    ];

    for (const p of excludedPaths) {
      expect(regex.test(p), `expected ${p} to be excluded from proxy`).toBe(false);
    }

    const includedPaths = ['/account', '/admin/dashboard', '/checkout', '/login', '/blog/test'];
    for (const p of includedPaths) {
      expect(regex.test(p), `expected ${p} to match proxy`).toBe(true);
    }
  });

  it('skips Supabase auth and Upstash rate limiting on anonymous public pages', async () => {
    const { updateSession } = await import('@/lib/supabase/middleware');

    for (const path of ['/', '/blog/harris-tweed-fabric-india-blazer-guide', '/category/linen', '/wholesale/linen-fabric', '/shop']) {
      const req = new NextRequest(`https://www.mithilaenterprises.co.in${path}`);
      const res = await updateSession(req);
      expect(res.status).toBe(200);
      expect(res.headers.has('location')).toBe(false);
    }

    expect(getUserMock).not.toHaveBeenCalled();
    expect(limitMock).not.toHaveBeenCalled();
  });

  it('calls Supabase auth and redirects unauthenticated users on protected routes', async () => {
    const { updateSession } = await import('@/lib/supabase/middleware');

    const req = new NextRequest('https://www.mithilaenterprises.co.in/account/orders');
    const res = await updateSession(req);

    expect(getUserMock).toHaveBeenCalledTimes(1);
    expect(res.status).toBe(307);
    expect(res.headers.get('location')).toContain('/login?next=%2Faccount%2Forders');
  });

  it('refreshes session when a Supabase auth cookie is present on a public page', async () => {
    const { updateSession } = await import('@/lib/supabase/middleware');

    const req = new NextRequest('https://www.mithilaenterprises.co.in/', {
      headers: {
        cookie: 'sb-nhmarliyovmucuqryceg-auth-token=fake-token',
      },
    });
    const res = await updateSession(req);

    expect(getUserMock).toHaveBeenCalledTimes(1);
    expect(res.status).toBe(200);
  });
});
