# Mithila Enterprises — Weekly & Monthly KPI Review + Strategy Pivot (Jan 2, 2027)

> **Data Sources:** Live browser pull from Google Search Console (`sc-domain:mithilaenterprises.co.in`; 14 days active data `Dec 18 – Dec 31, 2026`) and Google Analytics 4 (`Mithla Enterprises`, Property `565719597`; 28d `Dec 5 – Jan 1` & 7d `Dec 26 – Jan 1`).  
> **Baseline Comparison:** `Dec 27, 2026` audit snapshot (`docs/gsc_ga4_seo_audit_and_blog_plan_dec2026.md`).

---

## 1. KPI Scorecard: Did We Meet Last Week & Last Month Goals?

*(Note: No hard numeric click/revenue targets were committed prior to Dec 27; below compares **actuals vs. our prior baseline and Week-over-Week** + **tracking/health KPIs**.)*

### A. Google Search Console — Weekly (`Dec 25–31` vs `Dec 18–24`) & Cumulative (`Dec 18–31`)
| Metric | Prev 7d (`Dec 18–24`) | Last 7d (`Dec 25–31`) | WoW Delta | `Dec 27` Baseline (8d) | Latest 14d (`Dec 18–31`) | Verdict |
|---|---:|---:|---:|---:|---:|---|
| **Clicks** | 20 | **24** | **+4 (+20.0%)** | 22 | **44** | **MET (Growing)** |
| **Impressions** | 992 | **888** | **-104 (-10.5%)** | 1,123 | **1,880** | **MIXED** *(vanity `looms` noise flat while buyer terms grew)* |
| **Avg CTR** | 2.0% | **2.7%** | **+0.7 pts (+35% rel.)** | 2.0% | **2.3%** | **MET (Improving)** |
| **Avg Position** | 13.9 | **13.4** | **+0.5 better** | 14.5 | **13.6** | **MET (Improving)** |
| **Indexed Pages** | 75 *(Dec 21)* | **71** *(Dec 28)* | **-4 (-5.3%)** | 75 | **71** | **MISSED (Regression)** |
| **Not Indexed Pages** | 17 *(Dec 21)* | **30** *(Dec 28)* | **+13 (+76.5% worse)** | 17 | **30** | **MISSED (Urgent Fix)** |

### B. Google Analytics 4 — 28-Day & 7-Day Performance
| Metric | Prior 28d (`Nov 29–Dec 26`) | Latest 28d (`Dec 5–Jan 1`) | Delta | Last 7d (`Dec 26–Jan 1`) | Verdict |
|---|---:|---:|---:|---:|---|
| **Sessions** | 18 | **24** | **+6 (+33.3%)** | **6** | **MET (Growing)** |
| **Organic Search Sessions** | 15 | **21** | **+6 (+40.0%)** | **6 (100%)** | **MET (Growing)** |
| **Active Users** | 16 | **22** | **+6 (+37.5%)** | **6** | **MET (Growing)** |
| **Engagement Rate** | 61.11% | **66.67%** | **+5.56 pts** | **83.33%** | **MET (Strong Quality)** |
| **Avg Session Engagement** | 34s | **40s** | **+6s (+17.6%)** | **56s** | **MET (Strong Quality)** |
| **Pageviews** | 36 | **57** | **+21 (+58.3%)** | — | **MET** |
| **Data Collection Health** | *Warning: No data 48h* | **Receiving traffic 48h** | **FIXED** | Active | **MET (Cloudflare Fix Worked)** |
| **Key Events (Conversions)** | 0.00 | **0.00** | **0 (0%)** | **0.00** | **MISSED by 100%** |
| **Revenue Tracked** | ₹0.00 | **₹0.00** | **₹0** | **₹0.00** | **MISSED (Unmeasured)** |

---

## 2. What Is Working vs. What Is NOT Working

### What IS Working (Double Down Here)
1. **Cloudflare Workers migration eliminated downtime & revived GA4:** Data collection warning cleared, Last 7d organic engagement jumped to **83.33% / 56s**.
2. **Winter & specialty `/category/*` pages drive the vast majority of clicks:**
   - `/category/harris-tweed`: `6` → **`15` clicks (`+150%`)**, **`15.2% CTR`**, pos **`7.7`** (`harris tweed fabric india` = 4 clicks, 30 imp; `buy harris tweed fabric online` = 1 click, 50% CTR!).
   - `/category/tweed`: `2` → **`4` clicks (`+100%`)**, pos `26.5` → **`20.7`** (`+5.8` positions gained!).
   - **New GSC page-1/2 winners discovered:**
     - `/category/lyocell-tencel`: **`133` imp**, pos **`9.7`** (1 click, **0.8% CTR** — massive upside!).
     - `/category/polar-fleece`: `20` imp, pos `15.9`, 1 click.
     - `/category/donegal-tweed`: `18` imp, pos `11.8`, 1 click.
3. **Commercial blog posts are starting to rank quickly:**
   - `/blog/why-60-lea-linen-is-gold-standard-shirting` already hit **pos `10.4` (`6.7% CTR`)** and ranked for `60 lea linen fabric is good or bad` (100% CTR, pos `7.0`).

### What Is NOT Working (Fix Immediately)
1. **`0.00` Key Events / `₹0.00` Revenue in GA4 (Blind Conversion Funnel):**
   - Only 5 auto-events exist (`page_view`, `session_start`, `user_engagement`, `scroll`, `first_visit`). Zero tracking on WhatsApp RFQ clicks, wholesale form submits, swatch clicks, `add_to_cart`, or `purchase`.
2. **Indexation Regression (`75` → `71` indexed; `17` → `30` not indexed as of `12/28/26`):**
   - `Blocked due to other 4xx issue`: `4` → **`9`** (+125% — check for old Vercel pause/rate-limit 4xx hits + validate fix in GSC!).
   - `Crawled - currently not indexed`: `6` → **`11`** (+83% — clear warning sign that **short daily 300–400 word blog posts** risk being deprioritized as thin/redundant by Google!).
3. **Page-1 CTR Leaks on High-Impression Terms:**
   - `irish linen`: **`183` impressions (+190% from 63!), `0` clicks, pos `3.8`!**
   - `/category/lyocell-tencel`: **`133` impressions, `1` click (`0.8% CTR`), pos `9.7`!**
   - `mithila enterprises`: **`44` impressions, `1` click (`2.3% CTR`), pos `3.7`!**
4. **High-value B2B queries still stuck on pages 6–9:**
   - `gots certified organic cotton manufacturers india`: `18` imp (doubled from `9`), pos `62.3` (slipped from `59.1`).
   - `organic cotton suppliers in india`: `10` imp (doubled from `5`), pos `88.7`.

---

## 3. Recommended Strategy Tweaks & Plan Pivot (Jan 2027)

1. **STOP thin daily blogging → Pivot to 2–3 deep pillar/update posts per week (1,200+ words):**
   - Keep the queued Jan 3–10 posts only if expanded with comparison tables, internal links, and real spec depth — **or** consolidate thin overlapping posts so `Crawled - currently not indexed` drops back down.
2. **Fix the 3 biggest Page-1 CTR leaks THIS week:**
   - Add **`lyocell-tencel`**, **`donegal-tweed`**, and **`polar-fleece`** to `src/lib/fabric-data.ts` with tight commercial titles (`Buy Lyocell Tencel Fabric Wholesale (MOQ 20m)`).
   - Rewrite title/description on `/category/linen` and `irish-linen-vs-belgian-indian-flax-linen-india` to directly win **`irish linen`** clicks (currently `183` imp, **`0`** clicks at pos `3.8`!).
   - Check homepage `<title>` / meta description & Footer `href="#"` social links to raise branded **`mithila enterprises`** CTR from `2.3%` to `25%+`.
3. **Wire Conversion Events in GTM (`GTM-TDLCQ9XB`) THIS week:**
   - Add click triggers for `wa.me/919818555220` (`whatsapp_rfq_click`), `/wholesale` form submit (`wholesale_inquiry_submit`), `/swatches` clicks (`swatch_cta_click`), and mark all three as **Key Events** in GA4.
4. **Run GSC "Validate Fix" on the 9 `Blocked 4xx` & 11 `Crawled - not indexed` URLs:**
   - Now that the site is stable on Cloudflare Workers (zero Vercel Hobby 4xx/pauses), inspect and validate those 9 URLs immediately in GSC.
5. **Set Explicit January 2027 Measurable KPIs:**
   - **GSC Clicks:** `44` (14d pace ~`95/mo`) → Target **`150+` clicks/month**
   - **GSC Avg CTR:** `2.3%` → Target **`≥ 4.0%`** (especially lifting `irish linen`, `lyocell-tencel`, `mithila enterprises`)
   - **Indexed Pages:** `71` → Target **`≥ 90`** (cut `4xx` from `9` → `0` and `Crawled - not indexed` from `11` → `≤ 4`)
   - **GA4 Key Events:** `0` → Target **`≥ 10` tracked WhatsApp / Wholesale RFQ / Swatch leads** in January
