export interface WholesaleCategory {
  slug: string;
  name: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  heroHeadline: string;
  heroSummary: string;
  targetKeywords: string[];
  moq: string;
  rollLength: string;
  width: string;
  gsmRange: string;
  yarnSpec: string;
  pricingTiers: {
    tier: string;
    volume: string;
    discount: string;
    description: string;
  }[];
  specifications: {
    label: string;
    value: string;
  }[];
  applications: string[];
  colorways: string;
  dyeCapabilities: string;
  relatedCategorySlug: string;
}

export const wholesaleData: Record<string, WholesaleCategory> = {
  'linen-fabric': {
    slug: 'linen-fabric',
    name: 'Pure Flax Linen',
    title: 'Pure Linen Fabric Wholesale Suppliers Delhi | Bulk Rolls (Thaans)',
    metaTitle: 'Pure Linen Fabric Wholesale India | Fresh & Surplus Rolls',
    metaDescription: 'Wholesale pure flax linen fresh rolls and export surplus stock lots in Delhi. 40, 60, and 80 Lea rolls at wholesale prices. MOQ 20m. GST 5% invoicing.',
    heroHeadline: 'Wholesale Pure Linen Fresh Rolls & Surplus Lots (40, 60 & 80 Lea)',
    heroSummary: 'Supplying apparel houses, resortwear labels, and garment manufacturers with fresh continuous flax linen rolls and verified export surplus lots at wholesale prices. MOQ 20 meters per variant.',
    targetKeywords: [
      'pure linen fabric wholesale price india',
      'wholesale fabric suppliers in delhi',
      'linen fabric wholesale rolls',
      '60 lea linen wholesale delhi',
      'pure flax fabric roll suppliers'
    ],
    moq: '20 Meters per shade (Fresh Rolls & Surplus Lots) | 100 Meters (Custom Vat Dye)',
    rollLength: '20m minimum cut to 60m continuous full-bolt rolls',
    width: '56 inches (142 cm) to 58 inches (147 cm)',
    gsmRange: '140 GSM (60 Lea) to 215 GSM (40 Lea)',
    yarnSpec: '100% European & Indian Flax Bast Fibers (Wet-Spun)',
    pricingTiers: [
      { tier: 'Wholesale Starter', volume: '20m – 49m', discount: 'Base Wholesale Rate', description: 'Fresh bolt cuts and export surplus stock lots at wholesale prices.' },
      { tier: 'Single Bolt', volume: '50m – 99m', discount: '12% Extra Off', description: 'Continuous single-bolt thaan with roll label & dye-lot certificate.' },
      { tier: 'Production Run', volume: '100m – 499m', discount: '20% Extra Off', description: 'Full roll packs for collection manufacturing with shade continuity.' },
      { tier: 'Enterprise / Mill', volume: '500m+', discount: 'Direct Mill Contract', description: 'Custom pantone dye runs with priority loom scheduling.' }
    ],
    specifications: [
      { label: 'Fiber Purity', value: '100% Pure Flax Linen (Zero Polyester/Viscose Blending)' },
      { label: 'Weave Type', value: 'Balanced Plain Weave with Natural Micro-Slubs' },
      { label: 'Shrinkage Allowance', value: '3% to 4% Warp Relaxation (Pre-washed specs available)' },
      { label: 'Colorfastness', value: 'Grade 4+ to Light & Washing (OEKO-TEX compliant reactive & vat dyes)' },
      { label: 'GST Statutory Code', value: 'HSN 5309 (Flat 5% GST under CGST Rule 46)' },
      { label: 'Fulfillment Hub', value: 'TA-106, Okhla Estate Marg, Tughlakabad Extension, Alaknanda, New Delhi - 110019' }
    ],
    applications: ['Luxury Men’s & Women’s Shirting', 'Pleated Trousers & Safari Overshirts', 'Flowing Resortwear & Tunics', 'Bespoke Bandhgalas & Kurtas'],
    colorways: '32 Active In-Stock Shades (Ready for Immediate Dispatch)',
    dyeCapabilities: 'Custom lab-dip approvals within 4 business days for 100m+ orders.',
    relatedCategorySlug: 'linen'
  },
  'cotton-fabric': {
    slug: 'cotton-fabric',
    name: 'Handloom & Combed Cotton',
    title: 'Cotton Fabric Wholesale Gandhi Nagar & Delhi NCR | Factory Rolls',
    metaTitle: 'Cotton Fabric Wholesale Delhi | Fresh & Surplus Rolls',
    metaDescription: 'Wholesale cotton fabric fresh rolls and export surplus stock lots in Delhi. Combed cotton, twill, and poplin shirting at wholesale prices. MOQ 20m.',
    heroHeadline: 'Wholesale Cotton Fabric & Handloom Yardage in Delhi',
    heroSummary: 'Bypassing the friction of traditional markets with export-grade testing, continuous single-bolt yardage, and formal GST tax invoicing for garment manufacturers.',
    targetKeywords: [
      'cotton fabric wholesale gandhi nagar',
      'wholesale fabric suppliers in delhi',
      'cotton shirting fabric bulk rolls',
      'handloom cotton fabric wholesale india',
      'bulk cotton fabric manufacturers delhi'
    ],
    moq: '20 Meters per variant (Fresh Rolls & Surplus Lots) | 100 Meters (Custom Weave/Print)',
    rollLength: '20m minimum cut to 70m continuous rolls',
    width: '44 inches to 58 inches',
    gsmRange: '110 GSM (Cambric/Poplin) to 240 GSM (Heavy Drill Twill)',
    yarnSpec: 'Combed Long-Staple Cotton (Suvin, Shankar-6) 40s to 80s Count',
    pricingTiers: [
      { tier: 'Wholesale Starter', volume: '20m – 49m', discount: 'Base Wholesale Rate', description: 'Fresh bolt cuts and surplus lots for boutique production.' },
      { tier: 'Single Bolt', volume: '50m – 99m', discount: '12% Extra Off', description: 'Continuous bolt for capsule production.' },
      { tier: 'Garment Roll', volume: '100m – 499m', discount: '20% Extra Off', description: 'Volume shirting and dressmaking rolls with consistent EPI/PPI.' },
      { tier: 'Factory Lot', volume: '500m+', discount: 'Direct Mill Contract', description: 'Bulk factory rolls with customized finish (mercerized/sanforized).' }
    ],
    specifications: [
      { label: 'Staple Quality', value: 'Long-Staple Combed Cotton (Zero Trash / Immature Neps)' },
      { label: 'Weave Varieties', value: 'Plain Poplin, High-Density Twill, Lightweight Cambric, Khadi Handloom' },
      { label: 'Tensile Strength', value: 'High Tear-Resistance Engineered for Industrial Cutting Tables' },
      { label: 'Chemical Safety', value: 'Azo-Free, Low-Impact Certified Textile Dyes' },
      { label: 'GST Statutory Code', value: 'HSN 5208 / 5209 (Flat 5% GST)' },
      { label: 'Warehouse Dispatch', value: 'TA-106, Okhla Estate Marg, Tughlakabad Extension, Alaknanda, New Delhi - 110019' }
    ],
    applications: ['Executive Business Shirts', 'Boutique Everyday Kurtis & Dresses', 'Casual Chinos & Utility Overshirts', 'Garment Pocketing & Linings'],
    colorways: '45+ Solid Shades & Heritage Natural Unbleached Whites',
    dyeCapabilities: 'Mill reactive & vat dyeing with strict delta-E shade tolerance under 0.8.',
    relatedCategorySlug: 'cotton'
  },
  'organic-cotton': {
    slug: 'organic-cotton',
    name: 'GOTS Certified Organic Cotton',
    title: 'GOTS Certified Organic Cotton Fabric Wholesale Suppliers India',
    metaTitle: 'GOTS Organic Cotton Fabric Wholesale India (MOQ 20m)',
    metaDescription: 'Wholesale GOTS certified organic cotton fresh rolls and export surplus stock lots in India. MOQ 20m. Export TC documentation available.',
    heroHeadline: 'GOTS Certified Organic Cotton Bulk Sourcing',
    heroSummary: 'Fully documented, pesticide-free organic cotton yardage for conscious fashion labels, export brands, and ethical apparel manufacturers. Transaction Certificates (TC) provided on qualifying orders.',
    targetKeywords: [
      'gots certified organic fabric suppliers',
      'organic cotton fabric wholesale india',
      'sustainable textile manufacturers india',
      'bulk organic cotton shirting',
      'eco friendly fabric wholesale delhi'
    ],
    moq: '20 Meters per weave (Fresh Rolls & Surplus Lots)',
    rollLength: '20m minimum cut to 50m continuous rolls',
    width: '44 inches to 58 inches',
    gsmRange: '115 GSM to 280 GSM',
    yarnSpec: '100% Certified Organic Cotton (Non-GMO, Rain-Fed)',
    pricingTiers: [
      { tier: 'Wholesale Starter', volume: '20m – 49m', discount: 'Base Wholesale Rate', description: 'Certified organic bolt cuts for capsule runs.' },
      { tier: 'Bolt Pack', volume: '50m – 99m', discount: '10% Extra Off', description: 'Verified organic bolt with certified pedigree.' },
      { tier: 'Brand Lot', volume: '100m – 499m', discount: '18% Extra Off', description: 'Full collection runs with traceability documentation.' },
      { tier: 'Export Tier', volume: '500m+', discount: 'Direct Mill Contract', description: 'Complete TC documentation for European and US export compliance.' }
    ],
    specifications: [
      { label: 'Organic Standard', value: 'GOTS (Global Organic Textile Standard) Certified Cotton' },
      { label: 'Auxiliary Chemicals', value: 'Zero Heavy Metals, Formaldehyde, or Toxic Chlorinated Solvents' },
      { label: 'Biodegradability', value: '100% Circular & Biodegradable at End of Garment Life' },
      { label: 'Skin Feel', value: 'Hypoallergenic & Ultra-Soft Natural Breathability' },
      { label: 'GST Statutory Code', value: 'HSN 5208 (Flat 5% GST)' },
      { label: 'Traceability', value: 'Farm-to-Bolt Complete Audit Trail' }
    ],
    applications: ['Conscious Fashion Capsules', 'Newborn & Children’s Apparel', 'Organic Lounge & Sleepwear', 'Sustainable Bedding & Table Linens'],
    colorways: 'Natural Raw Ecru (Unbleached) & Low-Impact Organic Dyes',
    dyeCapabilities: 'Botanical and non-toxic mineral dyes available on request.',
    relatedCategorySlug: 'cotton'
  },
  'corduroy-fabric': {
    slug: 'corduroy-fabric',
    name: 'Ribbed Cotton Corduroy',
    title: 'Corduroy Fabric Wholesale Suppliers Delhi | Pinwale & Wide-Wale',
    metaTitle: 'Wholesale Corduroy Fabric India | Fresh & Surplus Rolls',
    metaDescription: 'Wholesale corduroy fresh rolls and export surplus lots in Delhi. 100% cotton pinwale (14-wale) and wide-wale (6-wale) at wholesale prices. MOQ 20m.',
    heroHeadline: 'Wholesale Ribbed Cotton Corduroy Rolls',
    heroSummary: 'Richly textured, high-pile cotton corduroy engineered for autumn/winter outerwear, tailored trousers, and chore jackets. Sourced directly from premier finishing mills.',
    targetKeywords: [
      'bulk corduroy fabric suppliers india',
      'corduroy fabric buy online wholesale',
      'wide wale corduroy wholesale delhi',
      'pinwale cotton corduroy roll price',
      'winter apparel fabric suppliers delhi'
    ],
    moq: '20 Meters per wale count & shade (Fresh Rolls & Surplus Lots)',
    rollLength: '20m minimum cut to 55m continuous rolls',
    width: '56 inches (142 cm)',
    gsmRange: '280 GSM (Pinwale) to 340 GSM (Wide-Wale)',
    yarnSpec: '100% Dense Combed Cotton Pile',
    pricingTiers: [
      { tier: 'Wholesale Starter', volume: '20m – 49m', discount: 'Base Wholesale Rate', description: 'Fresh rolls and surplus corduroy lots for winter runs.' },
      { tier: 'Single Bolt', volume: '50m – 99m', discount: '12% Extra Off', description: 'Continuous bolt yardage for winter collections.' },
      { tier: 'Garment Run', volume: '100m – 499m', discount: '20% Extra Off', description: 'Volume production for trousers, jackets, and pinafores.' },
      { tier: 'Factory Contract', volume: '500m+', discount: 'Direct Mill Contract', description: 'Custom wale configurations and specialized garment wash-dyes.' }
    ],
    specifications: [
      { label: 'Wale Structure', value: 'Jumbo / Wide-Wale (4–6 WPI) & Fine / Pinwale (14–21 WPI)' },
      { label: 'Abrasion Resistance', value: 'Heavy Duty (>30,000 Martindale Rub Cycles)' },
      { label: 'Hand-Feel', value: 'Plush, Velvety Texture with Vintage Aesthetic & Natural Give' },
      { label: 'Thermal Profile', value: 'Dense Pile Structure Providing Superior Cold-Weather Insulation' },
      { label: 'GST Statutory Code', value: 'HSN 5801 (Flat 5% GST)' },
      { label: 'Warehouse Hub', value: 'TA-106, Okhla Estate Marg, Tughlakabad Extension, Alaknanda, New Delhi - 110019' }
    ],
    applications: ['Tailored Winter Trousers & Chinos', 'Oversized Chore Coats & Trucker Jackets', 'Contemporary Streetwear & Pinafores', 'Heavy Cushioning & Luxury Upholstery'],
    colorways: 'Rich Autumn Earth Tones (Tobacco Brown, Forest Olive, Deep Navy, Rust Terracotta)',
    dyeCapabilities: 'Reactive piece-dyed with rich shade penetration across the pile.',
    relatedCategorySlug: 'corduroy'
  },
  'delhi-sourcing': {
    slug: 'delhi-sourcing',
    name: 'Delhi Textile Cluster Procurement',
    title: 'Wholesale Fabric Suppliers in Delhi | Okhla & Gandhi Nagar Sourcing',
    metaTitle: 'Wholesale Fabric Suppliers in Delhi | Okhla & Gandhi Nagar',
    metaDescription: 'Looking for wholesale fabric suppliers in Delhi? Visit Mithila Enterprises at TA-106, Okhla Estate Marg, Alaknanda, New Delhi 110019. Fresh fabric rolls & export surplus lots, MOQ 20m, GST 5% invoices.',
    heroHeadline: 'Delhi Wholesale Fabric Hub: Fresh Rolls & Export Surplus Lots',
    heroSummary: 'Wholesale-only textile procurement in South Delhi. Inspect fresh continuous rolls and verified export surplus stock lots at TA-106, Okhla Estate Marg, Alaknanda — MOQ 20 meters per variant.',
    targetKeywords: [
      'wholesale fabric suppliers in delhi',
      'export surplus fabric suppliers delhi',
      'cotton fabric wholesale gandhi nagar',
      'delhi textile wholesale market',
      'fresh fabric roll suppliers delhi'
    ],
    moq: '20 Meters (Fresh Rolls & Surplus Lots) | 100m Custom Dye',
    rollLength: '20m minimum cut to 100m continuous rolls',
    width: '44 to 58 inches depending on material',
    gsmRange: '80 GSM to 380 GSM across all fabric classifications',
    yarnSpec: 'Certified Natural Fibers (Linen, Cotton, Silk, Wool, Corduroy)',
    pricingTiers: [
      { tier: 'Wholesale Starter', volume: '20m – 49m', discount: 'Base Wholesale Rate', description: 'Fresh rolls and export surplus stock lots at wholesale prices.' },
      { tier: 'Boutique Roll', volume: '50m – 99m', discount: '12% Extra Off', description: 'Single continuous bolt with GST tax invoice.' },
      { tier: 'Manufacturer Batch', volume: '100m – 499m', discount: '20% Extra Off', description: 'Multi-roll collection supply with laboratory test data.' },
      { tier: 'Institutional / Export', volume: '500m+', discount: 'Direct Mill Contract', description: 'Mill-direct container and truckload consignments.' }
    ],
    specifications: [
      { label: 'Physical Warehouse', value: 'TA-106, Okhla Estate Marg, Tughlakabad Extension, Alaknanda, New Delhi - 110019 (Mon–Sat, 10 AM to 7 PM)' },
      { label: 'Trading Heritage', value: 'Gandhi Nagar (Raghubar Pura-2), East Delhi Wholesale Roots' },
      { label: 'GST Compliance', value: 'GSTIN: 07AGUPM2548P1ZH (Full CGST Rule 46 Tax Invoicing)' },
      { label: 'Logistics', value: 'Loading Bay Access, Palletized Shipping, Same-Day NCR Delivery' },
      { label: 'Payment Options', value: 'Bank Transfer (NEFT/RTGS), Razorpay Corporate, Net 30 for Verified Accounts' },
      { label: 'Fabric Coverage', value: 'Linen, Organic Cotton, Twill, Corduroy, Velvet, Tweed, Viscose' }
    ],
    applications: ['Export Garment Manufacturers', 'Boutique Fashion Labels', 'Bespoke Tailoring Houses', 'Luxury Interior Furnishers'],
    colorways: 'Full Access to 200+ Master Roll Colorways Across All Categories',
    dyeCapabilities: 'In-house color matching & master vat dye partnerships.',
    relatedCategorySlug: 'linen'
  },
  'tweed-fabric': {
    slug: 'tweed-fabric',
    name: 'Harris Tweed & Wool Tweed',
    title: 'Harris Tweed & Wool Tweed Fabric Wholesale India (MOQ 20m)',
    metaTitle: 'Harris Tweed & Wool Tweed Wholesale India (MOQ 20m)',
    metaDescription: 'Wholesale Harris tweed and wool tweed fresh fabric rolls and export surplus stock lots in India. Herringbone, check, and blazer weights at wholesale prices. MOQ 20m.',
    heroHeadline: 'Wholesale Harris Tweed & Wool Tweed Rolls',
    heroSummary: 'Production fresh rolls and verified wholesale surplus lots of heavyweight herringbone, barleycorn, and check wool tweeds (including Harris-style tweed; authentic Orb-marked Harris Tweed is legally protected under the UK Harris Tweed Act 1993). MOQ 20 meters.',
    targetKeywords: [
      'harris tweed fabric india',
      'tweed fabric wholesale india',
      'wool tweed bulk rolls delhi',
      'herringbone tweed fabric supplier',
      'winter blazer fabric wholesale'
    ],
    moq: '20 Meters per pattern (Fresh Rolls & Surplus Lots)',
    rollLength: '20m minimum cut to 50m continuous bolts',
    width: '56 inches (142 cm) to 58 inches (147 cm)',
    gsmRange: '320 GSM to 480 GSM',
    yarnSpec: 'Virgin Wool & Wool-Rich Herringbone / Check Yarns',
    pricingTiers: [
      { tier: 'Wholesale Starter', volume: '20m – 49m', discount: 'Base Wholesale Rate', description: 'Production fresh cuts and wholesale surplus tweed lots.' },
      { tier: 'Single Bolt', volume: '50m – 99m', discount: '12% Extra Off', description: 'Continuous roll for blazer & jacket capsules.' },
      { tier: 'Production Run', volume: '100m – 499m', discount: '20% Extra Off', description: 'Multi-roll winter outerwear manufacturing runs.' },
      { tier: 'Enterprise / Mill', volume: '500m+', discount: 'Direct Mill Contract', description: 'Custom check/herringbone loom reservations.' }
    ],
    specifications: [
      { label: 'Weave Styles', value: 'Herringbone, Barleycorn, Houndstooth, Windowpane Check' },
      { label: 'Weight Class', value: '320–480 GSM (Blazer to Heavy Overcoat Grade)' },
      { label: 'Stock Formats', value: 'Production Fresh Rolls & Export Surplus Lots' },
      { label: 'Returns & Dispatch', value: '48h Dispatch | 14-Day Uncut Returns' },
      { label: 'GST Statutory Code', value: 'HSN 5111 / 5112 (Flat 5% GST)' },
      { label: 'Warehouse Hub', value: 'TA-106, Okhla Estate Marg, Tughlakabad Extension, Alaknanda, New Delhi - 110019' }
    ],
    applications: ['Winter Blazers & Sport Coats', 'Structured Overcoats & Capes', 'Nehru Jackets & Waistcoats', 'Heritage Trousers & Skirts'],
    colorways: 'Charcoal Herringbone, Moss Olive, Camel Check, Deep Navy, Espresso Brown',
    dyeCapabilities: 'Yarn-dyed multi-tone heather blends for deep color dimension.',
    relatedCategorySlug: 'harris-tweed'
  },
  'wool-fabric': {
    slug: 'wool-fabric',
    name: 'Merino & Worsted Wool',
    title: 'Merino Wool & Worsted Suiting Wholesale India (MOQ 20m)',
    metaTitle: 'Merino Wool Fabric Wholesale Price India (MOQ 20m)',
    metaDescription: 'Wholesale merino wool and worsted suiting fresh rolls and surplus lots in India. MOQ 20m, calibrated GSM, GST 5% invoices, 48h dispatch from New Delhi.',
    heroHeadline: 'Wholesale Merino Wool & Worsted Suiting Rolls',
    heroSummary: 'Fine merino and high-twist worsted wool fabrics for formal suits, bandhgalas, trousers, and luxury winter collections. Supplied in production fresh rolls and wholesale surplus lots (MOQ 20m).',
    targetKeywords: [
      'merino wool fabric price in india',
      'worsted wool fabric india',
      'wool suiting fabric wholesale delhi',
      'bulk merino wool fabric rolls',
      'formal suiting fabric supplier'
    ],
    moq: '20 Meters per shade (Fresh Rolls & Surplus Lots)',
    rollLength: '20m minimum cut to 60m continuous bolts',
    width: '58 inches (147 cm)',
    gsmRange: '240 GSM to 360 GSM',
    yarnSpec: 'Combed Merino & High-Twist Worsted Wool Yarns',
    pricingTiers: [
      { tier: 'Wholesale Starter', volume: '20m – 49m', discount: 'Base Wholesale Rate', description: 'Production fresh rolls and wholesale surplus wool lots.' },
      { tier: 'Single Bolt', volume: '50m – 99m', discount: '12% Extra Off', description: 'Continuous bolt with shade-lot consistency.' },
      { tier: 'Production Run', volume: '100m – 499m', discount: '20% Extra Off', description: 'Suiting and bandhgala production volume rates.' },
      { tier: 'Enterprise / Mill', volume: '500m+', discount: 'Direct Mill Contract', description: 'Dedicated mill dye and finish schedules.' }
    ],
    specifications: [
      { label: 'Finish', value: 'Smooth Worsted Twill, Tropical Plain, Brushed Flannel' },
      { label: 'Crease Recovery', value: 'High Natural Elasticity Ideal for Travel & Formal Suiting' },
      { label: 'Stock Formats', value: 'Production Fresh Rolls & Export Surplus Lots' },
      { label: 'Returns & Dispatch', value: '48h Dispatch | 14-Day Uncut Returns' },
      { label: 'GST Statutory Code', value: 'HSN 5112 (Flat 5% GST)' },
      { label: 'Warehouse Hub', value: 'TA-106, Okhla Estate Marg, Tughlakabad Extension, Alaknanda, New Delhi - 110019' }
    ],
    applications: ['Formal Suits & Blazers', 'Bandhgalas & Sherwanis', 'Pleated Dress Trousers', 'Luxury Winter Overcoats'],
    colorways: 'Midnight Navy, Charcoal Grey, Jet Black, Taupe, Deep Wine, Forest Green',
    dyeCapabilities: 'Reactive wool piece-dyeing with strict shade-lot matching.',
    relatedCategorySlug: 'merino-wool'
  },
  'velvet-fleece': {
    slug: 'velvet-fleece',
    name: 'Cotton Velvet & Sherpa Fleece',
    title: 'Cotton Velvet & Sherpa Fleece Wholesale India (MOQ 20m)',
    metaTitle: 'Cotton Velvet & Sherpa Fleece Wholesale (MOQ 20m)',
    metaDescription: 'Wholesale cotton velvet and sherpa fleece fresh rolls and export surplus stock lots in India. Winter festive & outerwear fabrics at wholesale prices. MOQ 20m.',
    heroHeadline: 'Wholesale Cotton Velvet & Sherpa Fleece Rolls',
    heroSummary: 'High-demand festive and winter pile fabrics: matte-luxe cotton velvet for lehengas and blazers, plus high-loft sherpa fleece for jackets and hoodies. MOQ 20 meters.',
    targetKeywords: [
      'cotton velvet fabric wholesale india',
      'sherpa fleece fabric wholesale',
      'heavy velvet fabric for clothing',
      'organic fleece bulk rolls',
      'winter jacket lining fabric wholesale'
    ],
    moq: '20 Meters per colorway (Fresh Rolls & Surplus Lots)',
    rollLength: '20m minimum cut to 50m rolls',
    width: '54 inches (137 cm) to 60 inches (152 cm)',
    gsmRange: '280 GSM to 420 GSM',
    yarnSpec: 'Combed Cotton Velvet Pile & High-Loft Thermal Sherpa Fleece',
    pricingTiers: [
      { tier: 'Wholesale Starter', volume: '20m – 49m', discount: 'Base Wholesale Rate', description: 'Production fresh rolls and wholesale surplus lots.' },
      { tier: 'Single Bolt', volume: '50m – 99m', discount: '12% Extra Off', description: 'Full winter bolt runs for boutiques & brands.' },
      { tier: 'Production Run', volume: '100m – 499m', discount: '20% Extra Off', description: 'Bulk outerwear and bridal couture supply.' },
      { tier: 'Enterprise / Mill', volume: '500m+', discount: 'Direct Mill Contract', description: 'Custom pile heights and Pantone dye lots.' }
    ],
    specifications: [
      { label: 'Velvet Spec', value: 'Matte Combed Cotton Pile (300–380 GSM, Low Crush)' },
      { label: 'Sherpa Spec', value: 'High-Loft Thermal Knit Fleece (280–420 GSM)' },
      { label: 'Stock Formats', value: 'Production Fresh Rolls & Export Surplus Lots' },
      { label: 'Returns & Dispatch', value: '48h Dispatch | 14-Day Uncut Returns' },
      { label: 'GST Statutory Code', value: 'HSN 5801 / 6001 (Flat 5% GST)' },
      { label: 'Warehouse Hub', value: 'TA-106, Okhla Estate Marg, Tughlakabad Extension, Alaknanda, New Delhi - 110019' }
    ],
    applications: ['Bridal Lehengas & Festive Blazers', 'Sherpa-Lined Jackets & Pullovers', 'Winter Throws & Cushions', 'Eveningwear & Structured Coats'],
    colorways: 'Emerald, Wine, Jet Black, Midnight Blue (Velvet); Ecru, Camel, Olive, Charcoal (Sherpa)',
    dyeCapabilities: 'Deep jewel-tone reactive piece dyeing with strong rub fastness.',
    relatedCategorySlug: 'cotton-velvet'
  }
};

export function getAllWholesaleSlugs(): string[] {
  return Object.keys(wholesaleData);
}

export function getWholesaleCategory(slug: string): WholesaleCategory | undefined {
  return wholesaleData[slug];
}
