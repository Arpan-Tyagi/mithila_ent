# Mithila Enterprises — Wholesale-Only Page-by-Page Content & SEO Plan

> **Business Model Pivot (Confirmed 2026-12-27):**  
> **Strictly WHOLESALE ONLY** — selling **Fresh Fabric Rolls** and **Export / Mill Surplus Fabric Stock Lots** at wholesale prices.  
> **MOQ:** **20 meters (20m)** per variant | **Returns:** **14 days** (uncut, unwashed, unaltered) | **Dispatch:** **48 hours**  
> **Authoritative Address:** `TA-106, Okhla Estate Marg, Tughlakabad Extension, Alaknanda, New Delhi - 110019` (all `F-12, Okhla Phase-II` references removed).  
> **Reg. Office:** `X-3458/7, Street -1, Raghubar Pura -2, Gandhi Nagar, Delhi - 110031` | **GSTIN:** `07AGUPM2548P1ZH`

---

## 1. Core Wholesale Positioning & Messaging Rules

Every page on the site must reinforce **four non-negotiable conversion pillars**:
1. **Fresh Rolls + Surplus Lots (Two Clear Tracks):** Every catalog, category, and blog page differentiates:
   - **Fresh Fabric Rolls** — repeatable shades, dye-lot continuity, production-ready (MOQ `20m`).
   - **Export & Mill Surplus Lots** — limited-run high-spec fabric at deeper wholesale discounts (MOQ `20m`, final quantity per lot).
2. **Low Wholesale MOQ (`20m`):** Your biggest wedge against traditional Gandhi Nagar/Surat traders (who force 100m–500m thaans) and retail sites (who charge 2×–3× per-meter markups).
3. **Radical Technical Transparency:** Always show **GSM**, **Width (44" vs 58")**, **Yarn Count / Lea / Wale**, **Fresh vs Surplus badge**, **Price/m (ex-GST)**, and **HSN + GST 5%**.
4. **Zero-Friction B2B Actions:** Every page offers two obvious next steps — **Add 20m+ Roll to Cart** or **WhatsApp Bulk Quote (`+91 9818555220`)**.

---

## 2. Page-by-Page Content & SEO Plan (Every Public Page)

### 1. Homepage — `/` (`src/app/page.tsx` & `HomeClient.tsx`)
- **Meta Title:** `Production Fresh & Wholesale Surplus Fabric Rolls (MOQ 20m)` *(+ `| Mithila Enterprises`)*
- **Meta Description:** `Delhi wholesale fabric supplier for fresh continuous rolls and export surplus stock lots at mill prices. Pure linen, organic cotton, Harris tweed, merino wool, velvet & corduroy. MOQ 20m. GST 5% invoicing.`
- **H1:** `Fresh Fabric Rolls & Export Surplus Lots — Direct Wholesale Prices (MOQ 20m)`
- **Above-the-Fold UX (`ui-ux-pro-max`):**
  - Dual primary CTAs: **`Browse Fresh Rolls (MOQ 20m)`** → `/shop?lot=fresh` and **`Shop Surplus Lots`** → `/remnants`.
  - Trust bar directly beneath hero: `MOQ 20m` · `GST 5% Invoices` · `48h Dispatch from New Delhi` · `14-Day Uncut Returns`.
- **Page Sections:**
  1. **Two-Track Inventory Cards:** Fresh Continuous Rolls vs. Export Surplus Stock Lots (explain price advantage & repeatability).
  2. **Top Wholesale Categories Grid** (prioritize live GSC winners first): *Harris Tweed*, *Merino Wool*, *Sherpa Fleece*, *Cotton Velvet*, *Pure Linen*, *Organic Cotton*, *Corduroy*, *Flannel*, *Tweed*, *Suede*, *Viscose*.
  3. **MOQ & Volume Tier Table:** `20m–49m` (Wholesale Starter) · `50m–99m` (Single Bolt) · `100m–499m` (Production Run) · `500m+` (Mill Contract).
  4. **How Ordering Works (3 Steps):** Check GSM/Swatch → Order 20m+ Online or via WhatsApp → 48h Dispatch with GST Invoice.
  5. **Wholesale FAQ Accordion:** MOQ 20m, Fresh vs Surplus, GST 5% ITC, 14-day return policy, Delhi warehouse inspection (`TA-106, Okhla Estate Marg`).
- **Target Keywords:** `wholesale fabric rolls india`, `export surplus fabric wholesale delhi`, `mithila enterprises`, `bulk fabric supplier delhi`.

---

### 2. Wholesale Catalog — `/shop` (`src/app/shop/page.tsx`)
- **Meta Title:** `Production Fresh & Wholesale Surplus Fabric Rolls (MOQ 20m)`
- **H1:** `Wholesale Fabric Catalog — Fresh Rolls & Surplus Lots`
- **UX/Content Upgrades:**
  - Add prominent **Stock Type Filter Toggle:** `All` | `Fresh Fabric Rolls` | `Export Surplus Lots`.
  - On every product card, show a compact badge strip: **`FRESH` / `SURPLUS`**, **`GSM`**, **`WIDTH`**, **`₹/m wholesale`**, **`MOQ 20m`** (keep badge labels `whitespace-nowrap` so they never wrap awkwardly on mobile).
  - Add bulk quick-selection CTA bar for B2B buyers adding multiple variants.
- **Target Keywords:** `buy wholesale fabric online india`, `bulk fabric rolls online`, `wholesale textile catalog`.

---

### 3. Surplus & End-of-Roll Lots — `/remnants` (`src/app/remnants/page.tsx`)
- **Meta Title:** `Surplus & End-of-Roll Fabric Lots (Wholesale)`
- **H1:** `Export Surplus & End-of-Roll Fabric Lots`
- **Subhead:** `Discounted mill surplus and end-of-bolt fabric lots at wholesale clearance prices. Exact continuous lengths shown — once sold, lots are gone.`
- **Content Additions:**
  - Clear **"Why Surplus?"** 3-bullet explainer (genuine export overruns, lab-tested stock, zero middleman markup).
  - Show **`₹/m` effective rate**, **`Total Lot Length (m)`**, **`Whole Lot Price (₹)`**, and **`Discount vs Fresh Roll`**.
  - Include a **WhatsApp "Reserve This Surplus Lot"** CTA.
- **Target Keywords:** `export surplus fabric wholesale india`, `surplus fabric stock lots delhi`, `cheap wholesale fabric rolls`.

---

### 4. Fabric Category Pages — `/category/[slug]` (`src/app/category/[slug]/page.tsx`)
- **Meta Title Formula:** `Buy ${name} Fabric Wholesale (MOQ 20m)` *(strictly ≤ 58 chars with template)*
- **H1:** `Wholesale ${name} — Fresh Rolls & Surplus Lots`
- **Content Requirements per Category:**
  1. **Compact Commercial Hero:** Key specs chip row (`MOQ 20m`, `GSM range`, `Width`, `HSN / GST 5%`), short 2-line buying summary (not just history).
  2. **Product Grid First** (above the encyclopedia prose) so buyers see wholesale price/m and available rolls immediately!
  3. **Technical Sourcing & Pattern-Maker Block:** `MOQ 20m`, `Shrinkage & Pre-Wash`, `Swatch Credit`.
  4. **Bottom B2B Desk Banner:** Pre-filled WhatsApp RFQ mentioning `${category.name} fresh rolls / surplus lots (MOQ 20m)` and link to matching `/wholesale/[slug]`.
- **Priority Subcategories Missing Static `fabricData` (GSC Winners!):**
  - **`/category/harris-tweed`** (GSC #1 page — 6 clicks, 13.6% CTR!) → add dedicated `fabric-data.ts` entry targeting `harris tweed fabric india`.
  - **`/category/sherpa-fleece`** (GSC #2 — 3 clicks, 13.0% CTR!) → target `sherpa fleece fabric wholesale`.
  - **`/category/merino-wool`** (GSC #3 — 3 clicks, 15.0% CTR!) → target `merino wool fabric price in india`.
  - **`/category/cotton-velvet`** (GSC #6 — 50% CTR!) → target `cotton velvet fabric wholesale`.
- **Target Keywords:** `wholesale [fabric] fabric india`, `[fabric] fabric rolls`, `[fabric] surplus lot delhi`.

---

### 5. Product Detail Page (PDP) — `/product/[slug]` (`src/app/product/[slug]/page.tsx`)
- **Meta Title:** `${product.title} — Wholesale Roll (MOQ 20m)`
- **Above-the-Fold Buy Box:**
  - Explicit **`FRESH ROLL` or `SURPLUS LOT`** indicator.
  - Volume-tiered wholesale price preview (`20–49m`, `50–99m`, `100m+`).
  - Quantity stepper enforcing **`MOQ 20m`** clearly with live subtotal (`ex-GST` + `GST 5%`).
  - Secondary CTA: **`Request 100m+ Quote on WhatsApp`**.
- **Accordions & Specs:**
  - GSM, Width, Composition, Weave, Dye-Lot Code, HSN Code, Shrinkage %.
  - **Shipping & Returns (unified):** *Dispatch within 48 hours. Returns accepted within 14 days of delivery if uncut, unwashed, and unaltered.*
- **Schema:** `Product` + `Offer` with `merchantReturnDays: 14`, `shippingDetails`, `priceCurrency: INR`.

---

### 6. Wholesale Registration Hub — `/wholesale` (`src/app/wholesale/page.tsx`)
- **Meta Title:** `Wholesale Fabric Accounts & Bulk Supply (MOQ 20m)`
- **H1:** `Wholesale Fabric Supply — Fresh Rolls & Surplus Stock Lots`
- **Content:** Clear account criteria (`GSTIN optional for trial 20m orders, mandatory for B2B ITC invoicing`), `MOQ 20m` (fresh rolls & surplus lots), `100m` custom dye runs, freight terms (`50m+` dedicated freight), inquiry form, and links to all 5 `/wholesale/[slug]` hubs (plus future hubs: `tweed-fabric`, `wool-fabric`, `velvet-fabric`, `flannel-fleece`).

---

### 7. Specialized B2B Wholesale Hubs — `/wholesale/[slug]`
- **Existing 5 Hubs (updated to MOQ 20m + `TA-106, Okhla Estate Marg`):**
  1. `/wholesale/linen-fabric` — Pure Linen Fresh & Surplus Rolls (`40 / 60 / 80 Lea`, `irish linen` mention!)
  2. `/wholesale/cotton-fabric` — Combed & Handloom Cotton Wholesale Delhi
  3. `/wholesale/organic-cotton` — GOTS Certified Organic Cotton Wholesale India
  4. `/wholesale/corduroy-fabric` — Pinwale & Jumbo Cord (6-Wale) Wholesale
  5. `/wholesale/delhi-sourcing` — Delhi Wholesale Hub (`TA-106, Okhla Estate Marg`, Alaknanda)
- **Recommended 3 New Hubs (to capture live GSC winter demand):**
  6. `/wholesale/tweed-fabric` (`harris tweed fabric india`, `tweed fabric wholesale`)
  7. `/wholesale/wool-fabric` (`merino wool fabric price in india`, `worsted wool fabric india`)
  8. `/wholesale/velvet-fleece` (`cotton velvet wholesale`, `sherpa fleece fabric wholesale`)

---

### 8. Swatch Kit Page — `/swatches` (`src/app/swatches/page.tsx`)
- **Meta Title:** `Wholesale Swatch Kit` *(note: currently `noindex, follow` — keep if checkout-like, or flip to `index, follow` if targeting `fabric swatches online india`)*
- **Copy Pivot:** Position explicitly as **"Verify Before Ordering 20m+ Rolls"** — swatch kit cost is credited 100% back toward your next `20m+` wholesale fresh roll or surplus lot order.

---

### 9. About / Heritage Page — `/about` (`src/app/about/page.tsx` & `AboutClient.tsx`)
- **Meta Title:** `About Mithila Enterprises | Wholesale Textile Supplier Delhi`
- **Key Content:**
  - Two-hub story: Registered trading office in **Gandhi Nagar** (Delhi's wholesale textile heart) + modern dispatch warehouse at **TA-106, Okhla Estate Marg, Tughlakabad Extension, Alaknanda, New Delhi - 110019**.
  - Wholesale promise: Why we stock **both fresh continuous rolls and verified export surplus lots** at a low **20m MOQ**.
  - Trust proof: GSTIN `07AGUPM2548P1ZH`, quality inspection metrics (GSM/colorfastness/width check), direct weaver & mill relationships.

---

### 10. Contact & Warehouse Page — `/contact` (`src/app/contact/page.tsx` & `ContactClient.tsx`)
- **Meta Title:** `Contact Wholesale Desk & Delhi Warehouse`
- **Content:**
  - Unified NAP (`TA-106, Okhla Estate Marg, Tughlakabad Extension, Alaknanda, New Delhi - 110019`), Mon–Sat 10 AM – 7 PM, `+91 9818555220`, `mithlaenterprises11@gmail.com`.
  - Quick WhatsApp buttons separated by intent: **`Check Fresh Roll Stock (MOQ 20m)`** and **`Ask for Today's Surplus Lot List`**.
  - Book-an-inspection prompt for NCR garment manufacturers & boutiques.

---

### 11. Blog Listing & Posts — `/blog` & `/blog/[slug]`
- **Meta Title (`/blog`):** `Wholesale Fabric Guides & Sourcing Journal`
- **Sorting:** Fixed — newest posts now appear first.
- **Content Pivot:** Every post targets **wholesale buyers, garment brands, boutique owners, and exporters** looking for `20m+` fresh rolls or surplus stock lots — zero academic/vanity fluff.
- **Structure Required per Post:** Structured `<h2>`/`<h3>`, 1 GSM/price comparison table, contextual links in first 300 words to `/category/[slug]`, `/wholesale/[slug]`, `/remnants`, and `/swatches`, plus `datePublished`/`dateModified` JSON-LD.

---

### 12. Legal Pages — `/legal/[slug]`
- **Double `<title>` suffix fixed** on all 3 docs.
- **Unified Policy:**
  - **Shipping:** Dispatched within **48 hours** of payment verification; **MOQ 20m** for fresh rolls & surplus lots; `50m+` rolls shipped via freight.
  - **Returns:** **14 days** of delivery (uncut, unwashed, unaltered); custom dye runs and clearly marked final-sale surplus lots excluded.

---

### 13. Transactional / Private Routes (`/cart`, `/checkout`, `/account/*`, `/admin/*`, `/login`, `/signup`)
- Keep disallowed/noindex as already configured.
- **UX Copy Polish:** On `/cart` and `/checkout`, display an explicit **MOQ 20m check** banner, **GST 5% invoice download** note, and **14-day uncut return guarantee**.
