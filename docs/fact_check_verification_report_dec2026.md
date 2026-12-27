# Fact-Check & Primary-Source Cross-Verification Report (Dec 27, 2026)

> **Scope:** All legal, tax/HSN, textile-engineering, certification, and internal consistency claims published in `src/lib/blog-data.ts`, `src/lib/fabric-data.ts`, `src/lib/wholesale-data.ts`, `src/app/legal/[slug]/page.tsx`, `src/components/StructuredData.tsx`, and `public/llms.txt`.

---

## 1. Primary-Source Verification Matrix

| Claim Published | Status | Finding & Primary Source | Action Taken |
| :--- | :--- | :--- | :--- |
| **Harris Tweed** name & origin | ⚠️ **LEGAL RISK → FIXED** | Under the UK **Harris Tweed Act 1993** (`legislation.gov.uk`, `harristweed.org`), only pure virgin wool dyed, spun, handwoven by islanders at their homes, and finished in the Outer Hebrides (with the Orb Certification Mark) may legally be sold as "Harris Tweed." | Updated `fabric-data.ts`, `wholesale-data.ts`, and `harris-tweed-fabric-india-blazer-guide` to explicitly cite the **Harris Tweed Act 1993** and distinguish authentic Orb-marked cloth from Harris-style/heritage wool tweed. |
| **GST Rate & HSN Codes** (`5111`, `5112`, `5208`, `5309`, `5801`, `6001`) | ✅ **VERIFIED** | Under CBIC GST textile schedules (`cbic-gst.gov.in`), Chapters 50–60 fabrics carry flat **5% GST** (`2.5% CGST + 2.5% SGST` intra-state / `5% IGST` inter-state). Stitched garments (Ch. 61–62) use the value-based cliff (`5%` ≤ ₹2,500, `18%` > ₹2,500). | No change needed. *(Note: Confirm individual SKU fiber % and weight for HSN 5208 vs 5209.)* |
| **Linen Lea Count** (`1 Lea = 300 yds/lb`) | ✅ **VERIFIED** | Traditional indirect numbering system (`NeL`): 40 Lea = 12,000 yds/lb, 60 Lea = 18,000 yds/lb, 80 Lea = 24,000 yds/lb. Wet-spinning softens pectin so finer counts can be drawn. | No change needed. |
| **Corduroy Wale Counts & GSM** | ⚠️ **IMPRECISE → FIXED** | Industry textile standards: **Pinwale / Needlecord** = `16–21+ WPI` (`200–250 GSM`); **Standard / Mid-Wale** = `8–14 WPI` (`260–340 GSM`); **Wide-Wale** = `6–8 WPI` (`300–350 GSM`); **Jumbo Cord** = `1.5–6 WPI` (`400–500+ GSM`). `14-wale` is fine standard/mid-wale rather than true pinwale. | Updated `wholesale-data.ts` and `pinwale-vs-jumbo-cord-corduroy-wholesale-guide` to exact industry ranges. |
| **Viscose vs Lyocell Shrinkage** | ⚠️ **UNDERSTATED → FIXED** | Viscose rayon typically shrinks **5%–10%+** (higher under hot wash/tumble); Lyocell/Tencel shrinks **2%–3%** (up to ~4% depending on weave). | Updated `viscose-rayon-lyocell-vs-cotton-resortwear-guide` from `5%–8%` to **`5%–10%+`**. |
| **GOTS Transaction Certificate (TC)** | ✅ **VERIFIED** | Per `global-standard.org`, a valid TC issued by the seller's Approved Certification Body is mandatory for GOTS chain of custody. **Important caveat:** **Both seller AND buyer** must hold valid GOTS Scope Certificates (SCs) to receive an official TC. | Owner must verify active SC status before promising GOTS TCs on any invoice. |
| **Martindale Abrasion (>35,000 cycles)** | ✅ **VERIFIED** | General commercial upholstery starts at **30,000 cycles**; **35,000–40,000+ cycles** is standard for heavy commercial/hospitality use; **40,000–50,000+** for heavy-duty contract. | No change needed. |
| **Google FAQPage Rich Results** | ✅ **VERIFIED** | Avoid claiming Google SERP rich results for `FAQPage` (retired site-wide May 7, 2026 per `claude-seo` quality gates). | No new `FAQPage` schema added. |

---

## 2. Business-Specific Claims Requiring Owner Confirmation (Cannot Verify Externally)

These claims in existing code/copy cannot be verified via public web sources — please confirm each is factually accurate for your warehouse before keeping them live:

1. **Inventory & Shade Counts:** `wholesale-data.ts` states `"32 Active In-Stock Shades"` (Linen), `"45+ Solid Shades"` (Cotton), and `"200+ Master Roll Colorways"`. Verify against your real stock ledger.
2. **Lab / Certification Claims:** Statements like `"OEKO-TEX compliant"`, `"GOTS certified"`, `"lab-certified GSM reports"`, `"delta-E shade tolerance under 0.8"`, and `">30,000 Martindale Rub Cycles"` must only remain where you actually hold supporting supplier test reports/certificates.
3. **Terms & Policies:** `"Net 30 for Verified Accounts"`, `"Same-Day NCR Delivery"`, and `"100m Custom Vat Dyeing"` — confirm active operational capability.
4. **Live Social Profile URLs:** `StructuredData.tsx:28-34` lists 5 `sameAs` URLs (`instagram`, `linkedin`, `facebook`, `twitter`, `pinterest`), while `Footer.tsx:66-67` still has `href="#"` placeholders.
5. **DB-Level MOQ Enforcement:** Ensure Supabase `product_variants` / `products` `moq` values are set to `20` to match the website's `MOQ 20m` messaging.
