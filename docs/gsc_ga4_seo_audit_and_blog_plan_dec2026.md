# Mithila Enterprises — Live GSC & GA4 Analysis, SEO Audit & Blog Plan (Dec 2026)

> **Analysis Date:** 2026-12-27 | **Repo HEAD:** `00b20a6` (12 commits ahead of `355184e`)  
> **GSC Property:** `sc-domain:mithilaenterprises.co.in` (recorded data: **Dec 18 – Dec 25, 2026**)  
> **GA4 Property:** `Mithla Enterprises` (`565719597` / Stream `G-39B3HZ11DS`; 28-day & 90-day windows ending **Dec 26, 2026**)  
> **Note on data sources:** GSC and GA4 numbers below come directly from live browser inspection; technical/code findings cite exact repo file paths and line numbers.

---

## 1. Executive Verdict: Are We Getting Listed for the Right Keywords?

**Partially — and the data reveals a clear, fixable pattern.**

1. **Product category pages are already winning real commercial clicks:**
   - **6 of the top 10 pages** in GSC are `/category/*` pages, driving **17 of 22 total clicks (77.3%)**.
   - High-intent winter/specialty subcategories you **didn't even have static content or blogs for** are ranking on **page 1–2 with 13%–50% CTR**:
     - `/category/harris-tweed` (6 clicks, 44 imp, **13.6% CTR**, pos **7.1**)
     - `/category/sherpa-fleece` (3 clicks, 23 imp, **13.0% CTR**, pos **8.8**)
     - `/category/merino-wool` (3 clicks, 20 imp, **15.0% CTR**, pos **10.8**)
     - `/category/cotton-velvet` (2 clicks, 4 imp, **50.0% CTR**, pos **6.8**)
2. **Your #1 impression query is a vanity/low-intent leak:**
   - `looms` = **239 impressions (21.3% of all 1,123 impressions)**, **0 clicks**, **0% CTR**, pos **1.1**.
   - In GA4, `/blog/wireless-looms-evolution-of-shuttle-weaving` drove **1 session with 0s engagement**.
3. **High-value page-1 queries have severe CTR leaks:**
   - `irish linen` = **63 impressions, 0 clicks, 0% CTR, pos 4.4**
   - `mithila enterprises` = **27 impressions, 1 click, 3.7% CTR, pos 3.1** (branded query CTR should be 25%–50%+)
   - `worsted wool fabric india` = **3 impressions, 0 clicks, pos 9.7**
4. **High-value B2B & product queries are already indexed on pages 2–9 (strike-zone opportunity):**
   - `where to buy tender lyocell` (pos **13.7**), `plaid flannel fabric` (pos **30.3**), `viscose rayon fabric` (pos **44.8**), `jumbo cord fabric` (pos **48.8**), `flannel shirt fabric` (pos **53.8**), `gots certified organic cotton manufacturers india` (pos **59.1**), `organic fleece` (pos **61.5**), `sustainable textiles` (pos **74.5**), `organic cotton suppliers in india` (pos **89.0**).
5. **Tracking is blind to conversions:**
   - GA4 recorded **`0.00` key events and `₹0.00` revenue** across both 28-day and 90-day windows. Only auto-collected events exist (`page_view`, `session_start`, `first_visit`, `scroll`, `user_engagement`).
   - Commit `fb11224` moved GTM (`GTM-TDLCQ9XB`) behind explicit DPDP opt-in in `src/components/AnalyticsConsent.tsx` and excluded `/checkout`, `/account`, `/admin`, `/login`, `/signup`, `/forgot-password`, `/reset-password` — so GA4 under-reports organic visits vs. GSC clicks and will miss client-side `/checkout` purchase events unless tracked server-side or via explicit consent-aware measurement.

---

## 2. Live GSC & GA4 Snapshot

### A. Google Search Console (Dec 18 – Dec 25, 2026 — 8 days of data)
- **Total Clicks:** `22` | **Total Impressions:** `1,123` | **Avg CTR:** `2.0%` | **Avg Position:** `14.5`
- **Index Coverage (as of Dec 21, 2026):**
  - **Indexed:** `75` pages
  - **Not indexed:** `17` pages (all validation `Not Started`):
    - `Crawled - currently not indexed`: `6`
    - `Blocked due to other 4xx issue`: `4`
    - `Page with redirect`: `3`
    - `Soft 404`: `1`
    - `Excluded by 'noindex' tag`: `1`
    - `Not found (404)`: `1`
    - `Alternate page with proper canonical tag`: `1`

#### Priority GSC Queries to Act On
| Query | Clicks | Imp | CTR | Pos | Assessment & Action |
|---|---:|---:|---:|---:|---|
| `harris tweed fabric india` | 2 | 12 | 16.7% | 9.6 | **Winner** — push to top 3 with dedicated Harris Tweed guide + richer `/category/harris-tweed` copy |
| `mithila enterprises` | 1 | 27 | 3.7% | 3.1 | **CTR Leak** — fix home `<title>` & meta description + footer social links |
| `sherpa fleece fabric` | 1 | 8 | 12.5% | 12.1 | **Page-1 strike zone** — add dedicated Sherpa Fleece blog & optimize `/category/sherpa-fleece` |
| `merino wool fabric price in india` | 1 | 1 | 100% | 7.0 | **High buyer intent** — include price-per-meter benchmarks in Merino Wool content |
| `looms` | 0 | 239 | 0% | 1.1 | **Vanity noise** — don't chase; add strong commercial internal links on loom posts to capture stray buyers |
| `irish linen` | 0 | 63 | 0% | 4.4 | **Biggest CTR leak** — target explicitly in linen title/H1/guide ("Irish & European Flax Linen in India") |
| `gots certified organic cotton manufacturers india` | 0 | 9 | 0% | 59.1 | **High B2B value** — strengthen `/wholesale/organic-cotton` + internal links from cotton blogs |
| `viscose rayon fabric` | 0 | 5 | 0% | 44.8 | **Missing coverage** — zero dedicated blog post; publish comparison guide |
| `jumbo cord fabric` | 0 | 4 | 0% | 48.8 | **Missing coverage** — link from new Corduroy guide to `/category/corduroy` & `/wholesale/corduroy-fabric` |
| `flannel shirt fabric` / `plaid flannel fabric` | 0 | 7 | 0% | 30–54 | **Missing coverage** — zero dedicated blog post; publish winter Flannel vs Fleece guide |
| `worsted wool fabric india` | 0 | 3 | 0% | 9.7 | **Page-1 opportunity** — weave into winter suiting/wool guide |

### B. Google Analytics 4 (28 Days: Nov 29 – Dec 26, 2026)
- **Totals:** `18` sessions | `16` active users (`15` new) | `11` engaged sessions | `61.11%` engagement rate | `34s` avg engagement
- **Organic Search:** `15` sessions (83.3%) | `10` engaged | `66.67%` engagement rate | `40s` avg engagement | `0` key events
- **Direct:** `3` sessions (16.7%) | `1` engaged | `33.33%` engagement rate | `5s` avg engagement | `0` key events
- **Top pages (28d):** `/shop` (10 views), `/category/tweed` (7), `/` (4), `/about` (3), `/category/flannel` (3), `/contact` (3 — **54s avg engagement**), `/category/suede` (2 — **48s avg engagement**).
- **Stream alert:** GA4 currently warns *"Data collection isn't active for your website / No data received in past 48 hours"* — verify `G-39B3HZ11DS` firing inside `GTM-TDLCQ9XB` once consent is granted.

---

## 3. Critical Codebase SEO & Conversion Fixes

| Priority | Issue | Exact Location | Fix |
|---|---|---|---|
| **Critical** | Double `<title>` suffix (`... \| Mithila Enterprises \| Mithila Enterprises`) hurts CTR & truncates titles | `src/app/blog/[slug]/page.tsx:28`, `src/app/wholesale/[slug]/page.tsx:28`, `src/app/legal/[slug]/page.tsx:24`, `src/app/swatches/page.tsx:9` | Strip manual `\| Mithila Enterprises` so root `layout.tsx:31` template applies once |
| **Critical** | Category `<title>` length ~80–88 chars (truncated in SERPs) | `src/app/category/[slug]/page.tsx:20` | Tighten to `Buy ${name} Fabric per Meter Online` (~40–55 chars + template) |
| **High** | Newest posts (Dec 1–3) buried at bottom of `/blog` (`getAllPosts()` unsorted) | `src/lib/blog-data.ts:395-397` | Sort descending by `new Date(b.date).getTime() - new Date(a.date).getTime()` |
| **High** | Blog `Article` JSON-LD missing `datePublished` & `dateModified` | `src/app/blog/[slug]/page.tsx:96-119` | Add ISO `datePublished` and `dateModified` from `post.date` |
| **High** | Blog content rendered as flat `<p>` tags (no `<h2>`/`<h3>`, tables, lists, or inline links) | `src/app/blog/[slug]/page.tsx:194-201` | Support structured Markdown/blocks with headings, comparison tables & in-body links |
| **High** | **NAP address conflict:** `F-12, Okhla Phase-II` vs `TA-106, Okhla Estate Marg` (`Alaknanda` vs `Kalkaji`) | `src/lib/wholesale-data.ts:64,103,181,193,215`, `src/app/wholesale/[slug]/page.tsx:86-92,129`, `src/app/category/[slug]/page.tsx:383`, `src/app/contact/ContactClient.tsx:117`, `src/components/StructuredData.tsx:20,70` | Unify to the single authoritative GBP address |
| **High** | **3-way return policy mismatch** (`7` / `10` / `14` days) & dispatch mismatch (`24h` / `48h`) | `src/app/product/[slug]/page.tsx:125-127,308`, `src/app/legal/[slug]/page.tsx:135,141`, `src/app/blog/[slug]/page.tsx:281` | Decide one authoritative policy and update JSON-LD + UI + legal copy |
| **High** | Zero conversion events tracked in GA4 (`0.00` key events) | `GTM-TDLCQ9XB` / `src/components/AnalyticsConsent.tsx` | Fire & mark key events: `whatsapp_click`, `wholesale_inquiry`, `swatch_cta_click`, `add_to_cart`, `purchase` |
| **Medium** | Swatch Kit CTA links to `/shop` instead of `/swatches`; B2B banners link to `/wholesale` generically | `src/app/blog/[slug]/page.tsx:238,321`, `src/app/category/[slug]/page.tsx:399` | Route Swatch CTAs to `/swatches` and B2B CTAs to matching `/wholesale/[slug]` |
| **Medium** | `relatedPosts` ignores topic (`.slice(0, 3)`); `getTargetCategory()` omits `viscose`, `flannel`, `suede`, `fleece`, plus GSC winners (`harris-tweed`, `sherpa-fleece`, `merino-wool`, `cotton-velvet`) | `src/app/blog/[slug]/page.tsx:69-89` | Filter related posts by category/keyword & expand `getTargetCategory()` |
| **Medium** | Footer social links are `href="#"` placeholders contradicting `Organization.sameAs` | `src/components/Footer.tsx:66-67` | Replace `#` with real profile URLs (or remove unused ones from `sameAs`) |
| **Medium** | `sitemap.ts` emits `new Date()` for blogs/categories/wholesale & stale `2026-01-09` for `/legal/shipping-returns` | `src/app/sitemap.ts:71,79-134` | Use real post dates and actual legal page updated date (`2026-05-23`) |
| **Medium** | `public/llms.txt` uses `yards`/`1 meter` instead of `meters`/`0.5m` & omits `/wholesale/[slug]` and `/remnants` | `public/llms.txt:15-39` | Update units and add all 5 wholesale hubs + `/remnants` + top categories |
| **Medium** | Dynamic Supabase subcategories winning in GSC (`harris-tweed`, `sherpa-fleece`, `merino-wool`, `cotton-velvet`) lack static `fabricData` copy | `src/lib/fabric-data.ts` | Add rich editorial + pricing/GSM specs for those 4 subcategories |

---

## 4. Blog Publishing Calendar: Catch-Up (Dec 4 – Dec 27) + Next Week (Dec 28 – Jan 3)

- **Last published blog in repo:** `Dec 3, 2026` (`why-60-lea-linen-is-gold-standard-shirting`) — **19 total posts** in `src/lib/blog-data.ts`.
- **Gap through today (Dec 4 – Dec 27, 2026):** **24 days** with zero published posts.
- **Strategy shift:** Pause heritage/loom essays. Prioritize **GSC-proven winter winners**, **unserved product categories** (7 categories currently have zero dedicated blogs), and **MOFU/BOFU commercial keywords**.

### A. Catch-Up Backfill Plan (Covering Dec 4 – Dec 27 Gap — 7 High-Impact Posts)
*(Recommended to stagger dates across Dec 6–27 or publish in 2 batches so search crawlers see steady freshness.)*

| # | Suggested Date | Blog Title | Target Keywords (GSC-Informed) | Internal Target Links |
|---|---|---|---|---|
| 1 | Dec 6, 2026 | **Harris Tweed Fabric in India: Authentic Weight, Herringbone Patterns & Blazer Buying Guide** | `harris tweed fabric india`, `tweed fabric per meter` | `/category/harris-tweed`, `/category/tweed`, `/swatches` |
| 2 | Dec 10, 2026 | **Merino Wool & Worsted Wool Fabric Price in India: GSM, Drape & Suiting Guide** | `merino wool fabric price in india`, `worsted wool fabric india` | `/category/merino-wool`, `/category/wool`, `/wholesale` |
| 3 | Dec 14, 2026 | **Sherpa Fleece vs Polar Fleece vs Brushed Flannel: Warmth, GSM & Winter Apparel Guide** | `sherpa fleece fabric`, `flannel shirt fabric`, `organic fleece` | `/category/sherpa-fleece`, `/category/flannel`, `/category/fleece` |
| 4 | Dec 17, 2026 | **Cotton Velvet vs Silk Velvet vs Micro-Velvet: Crush Resistance & Buying Guide for Lehengas & Blazers** | `cotton velvet fabric`, `heavy velvet fabric for clothing` | `/category/cotton-velvet`, `/category/velvet`, `/swatches` |
| 5 | Dec 20, 2026 | **Pinwale (14-Wale) vs Jumbo Cord (6-Wale) Corduroy: Guide for Trousers, Chore Jackets & Bulk Rolls** | `jumbo cord fabric`, `corduroy fabric buy online` | `/category/corduroy`, `/wholesale/corduroy-fabric` |
| 6 | Dec 23, 2026 | **Irish Linen vs Belgian & Indian Flax Linen: How to Source Pure Linen in India (GSM & Price Guide)** | `irish linen`, `pure linen fabric per meter` | `/category/linen`, `/wholesale/linen-fabric`, `/swatches` |
| 7 | Dec 26, 2026 | **Viscose Rayon & Lyocell vs Cotton: Drape, Breathability & Shrinkage Compared for Resortwear** | `viscose rayon fabric`, `where to buy tender lyocell` | `/category/viscose`, `/category/cotton`, `/shop` |

### B. Next Week's Calendar (Mon Dec 28, 2026 – Sun Jan 3, 2027)

| Day & Date | Blog Title | Funnel | Target Keywords | Target Links & CTA |
|---|---|---|---|---|
| **Mon Dec 28, 2026** | **How Much Velvet, Tweed & Wool Fabric for a Sherwani, Blazer, or Overcoat? (Winter Cutting Chart)** | TOFU/MOFU | `how much fabric for blazer`, `tweed fabric for coat` | `/category/tweed`, `/category/harris-tweed`, `/category/cotton-velvet` + ₹99 Swatch Kit |
| **Wed Dec 30, 2026** | **Plaid Flannel Shirt Fabric Guide: Weight, Brushed Finish & Pre-Wash Care in India** | MOFU | `plaid flannel fabric`, `flannel shirt fabric` | `/category/flannel`, `/category/cotton` + 0.5m fractional cut CTA |
| **Fri Jan 1, 2027** | **Suede & Micro-Suede Fabric Buying Guide: Jackets, Upholstery & Wholesale MOQ in India** | MOFU/BOFU | `suede fabric online india`, `micro suede wholesale` | `/category/suede`, `/wholesale` + WhatsApp RFQ |
| **Sun Jan 3, 2027** | **2027 Indian Fashion Label Fabric Sourcing Calendar: When to Book Linen, GOTS Organic Cotton & Winter Bolts** | BOFU (B2B) | `gots certified organic cotton manufacturers india`, `organic cotton suppliers in india` | `/wholesale/organic-cotton`, `/wholesale/linen-fabric`, `/wholesale/cotton-fabric` |

### Per-Post SEO & CTR Checklist
- Unique `<title>` **≤ 58 chars** (no manual `| Mithila Enterprises` suffix) and meta description **145–158 chars** including concrete buyer value (`0.5m cuts`, `₹/m benchmarks`, `50m MOQ`, `GST 5%`).
- Structured `<h2>` / `<h3>` headings, at least **1 comparison table** (GSM, width, best use, price band), and **contextual links inside the first 300 words** to matching `/category/[slug]` and `/wholesale/[slug]` pages.
- `Article` JSON-LD with `datePublished`, `dateModified`, `author`, and `mainEntityOfPage`.
- Avoid adding `FAQPage` schema solely for Google rich results (Google retired FAQ rich results site-wide in May 2026).

---

## 5. Immediate Next Steps (Recommended Order)
1. **Fix title tags, blog sort order, `datePublished`/`dateModified` schema, and `swatches`/wholesale CTA links** (highest immediate CTR & crawl lift).
2. **Unify NAP address (`TA-106` Alaknanda vs Kalkaji; remove `F-12 Okhla Phase-II`) and return/dispatch policy (`7` vs `10` vs `14` days; `24h` vs `48h`)**.
3. **Add editorial/spec copy in `src/lib/fabric-data.ts` for the 4 GSC-winning subcategories** (`harris-tweed`, `sherpa-fleece`, `merino-wool`, `cotton-velvet`).
4. **Publish the 7 catch-up blogs (Dec 4–27) + 4 next-week blogs (Dec 28 – Jan 3)** with structured HTML/headings & comparison tables.
5. **Audit GSC's 17 non-indexed URLs** (especially the 4 `Blocked due to other 4xx`, 1 `Soft 404`, and 1 `404`) and **verify GA4 stream `G-39B3HZ11DS` + key events inside `GTM-TDLCQ9XB`**.
