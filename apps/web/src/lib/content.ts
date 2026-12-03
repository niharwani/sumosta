import type { Product, Category, Review } from 'shared';

export interface ComboBundle {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  compareAtPrice: number;
  image: string;
  products: string[];
  benefitsLabel?: string;
  benefitsBody?: string | string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface SourcingHighlights {
  forestName: string;
  location: string;
  harvestedBy: string;
  beeSpecies: string;
  tasteProfile?: string;
}

export interface BatchCertificate {
  batchNo: string;
  testingDate: string;
  expiryDate: string;
  nablLab: string;
  certificateNo: string;
  /** Public URL to the downloadable PDF lab report for this SKU. */
  pdfUrl?: string;
  parameters: {
    name: string;
    result: string;
    fssaiLimit: string;
    status: 'Pass' | 'Fail';
  }[];
}

export interface BrandContent {
  hook: {
    headline: string;
    subHeadline: string;
    body: string;
    promise: string;
  };
  visionMission: {
    vision: string;
    mission: string;
    objective: string;
  };
  philosophy: {
    title: string;
    subtitle: string;
    description: string;
    beliefs: {
      title: string;
      description: string;
      icon: string;
    }[];
  };
  story: {
    title: string;
    subtitle: string;
    paragraphs: string[];
  };
  whyChooseUs: {
    title: string;
    subtitle: string;
    pillars: {
      title: string;
      short: string;
      details: string;
      icon: string;
    }[];
  };
  evidenceHub: {
    headline: string;
    body: string;
    standard: string;
    features: {
      title: string;
      desc: string;
      icon: string;
    }[];
  };
  connect: {
    headline: string;
    address: string;
    pob: string;
    whatsapp: string;
    hours: string;
    email: string;
  };
}

export const BRAND_CONTENT: BrandContent = {
  hook: {
    headline: "Indulgence ≠ Guilt",
    subHeadline: "SUMOSTA: Indulgence that cares.",
    body: "For too long, we’ve been told that to take care of our bodies, we must give up joy, convenience, and flavor. We call bluffs on that. At SUMOSTA, we build on a simple belief: the best kind of indulgence is the one that looks out for you. Whether it’s a working professional, a homemaker, or a family, SUMOSTA enables a “no-compromise” lifestyle — where choosing better becomes instinctive. Whether it is a morning ritual of vibrant wellness, a mid-day pause during a high-stress boardroom hustle, or a soothing wind-down before bed, we transform small, consistent daily choices into powerful acts of self-care. We also believe sweetness should do more than delight. That's why we're reintroducing raw, unprocessed, single-origin honeys from India's pristine forests — not as something you reach for only when you're unwell, but as a delicious daily indulgence that cares.",
    promise: "Zero refined sugars. Zero filler chemicals. 100% pure, nutrient-dense joy. Because looking after yourself should be the highlight of your day, not a chore."
  },
  visionMission: {
    vision: "To inspire a world where 'Indulgence that cares' becomes a way of everyday living.",
    mission: "To create thoughtfully crafted products that transform everyday moments into simple rituals, where indulgence and wellness naturally come together.",
    objective: "SUMOSTA aims to become a household name synonymous with trust, taste, and conscious living — transforming how India consumes sweetness, nourishment, and indulgence."
  },
  philosophy: {
    title: "Inspired by the Sumo. Guided by Timeless Values.",
    subtitle: "Most people see a Sumo. We see a mindset.",
    description: "Behind every Sumo lies a timeless mindset built on balance, discipline, patience, resilience, and inner strength. Their power doesn't come from extremes—it comes from consistency. Every movement has purpose. Every routine builds resilience. Every ritual shapes lasting strength. That mindset inspires SUMOSTA. We believe wellbeing isn't created through restriction or perfection. It grows through simple choices made consistently, products crafted thoughtfully, and everyday moments that nourish both body and mind.",
    beliefs: [
      {
        title: "Wellness should be enjoyable",
        description: "It should never feel like a compromise or a strict chore.",
        icon: "🌿"
      },
      {
        title: "Small daily rituals create lasting wellbeing",
        description: "Consistency over intensity is what shapes lasting strength.",
        icon: "⏳"
      },
      {
        title: "Nature, in its most authentic form, knows best",
        description: "No heavy machinery or blending vats, just nature untouched.",
        icon: "🍃"
      },
      {
        title: "Balance is more powerful than extremes",
        description: "True health lies in harmony, avoiding joyless dietary restrictions.",
        icon: "⚖️"
      },
      {
        title: "Every indulgence is an act of care",
        description: "Sweetness can satisfy senses while actively delivering wellness.",
        icon: "❤️"
      }
    ]
  },
  story: {
    title: "Born from the Hustle. Perfected by Nature.",
    subtitle: "Like most modern stories, ours started with a frantic schedule and a simple craving.",
    paragraphs: [
      "As Founders, navigating the high-speed, high-stress demands of modern life, we found ourselves trapped in a daily paradox. At 3:00 PM, in the middle of a packed workday, our bodies would scream for comfort—a spoonful of something sweet, a moment of indulgence to pause and reset. But every \"healthy\" option on the shelf tasted like cardboard, and every delicious option was packed with hidden refined sugars, palm oils, and chemical preservatives.",
      "We asked ourselves: When did taking care of our bodies become so joyless? And when did treating ourselves become so guilt-ridden? These questions became the beginning of SUMOSTA.",
      "Instead of chasing trends or creating another \"better-for-you\" product, we went back to something far more timeless: nature. We traveled to remote, untamed landscapes & pristine forests and sought out raw, authentic, single-source honeys - untouched by heavy machinery or blending vats.",
      "Along the way, we found inspiration in an unexpected place - the timeless mindset of the Sumo. Not the stereotype of size, but the mastery behind it. A philosophy rooted in balance, patience, consistency, and inner-strength. It reminded us that lasting wellbeing isn't built through extremes. It's built through simple rituals practiced every day.",
      "SUMOSTA was born out of that obsession. From raw, authentic, single-origin honey to thoughtfully crafted wellness products, every SUMOSTA creation is designed to transform an ordinary moment into something that feels both joyful and nourishing. We did the hard work of sourcing and perfecting the ingredients so you can focus entirely on the joy of the indulgence that cares."
    ]
  },
  whyChooseUs: {
    title: "The Sweet Spot between Radical Purity and Pure Joy.",
    subtitle: "Most brands ask you to choose: prioritize your health and endure cardboard flavors, or give in to indulgence and accept the guilt. We built SUMOSTA because we refuse to accept that compromise.",
    pillars: [
      {
        title: "Indulgence Meets Care",
        short: "The Zero-Compromise Formula.",
        details: "We don't believe in trading joy for wellness. Our products are crafted to satisfy your deepest sensory cravings while actively delivering functional health benefits. It is premium self-care that tastes like a treat.",
        icon: "✨"
      },
      {
        title: "Radical Transparency",
        short: "Proof Over Promises.",
        details: "We don't expect you to just take our word for it. Every single batch of our honey comes with an open book policy. Right on our website, you can view the actual NABL Lab Test Reports and official COAs (Certificates of Analysis). From moisture levels to purity scores, we lay it all bare because true care requires absolute honesty.",
        icon: "🔬"
      },
      {
        title: "Certified NPOP APEDA Organic",
        short: "Beyond Just \"Natural\".",
        details: "Our Wild forest honey curated honey isn't just \"natural\" (a buzzword anyone can use). They are strictly certified under the National Programme for Organic Production (NPOP) by APEDA. This guarantees that from the untamed micro-regions where our bees forage to the jar on your dining table, no chemical pesticides, synthetic fertilizers, or toxins ever touch our products.",
        icon: "🛡️"
      },
      {
        title: "Nutrient-Dense Fueling",
        short: "The Sumo Mindset.",
        details: "We are completely rewriting the old diet playbook. SUMOSTA is built on the Sumo philosophy of intentional, powerful nourishment. We don’t obsess over empty \"zero-calorie\" restrictions; we focus on what we can give your body—raw enzymes, clean antioxidants, and healthy fats that help you conquer high-stress daily challenges without ever using refined sugars, palm oils, or cheap fillers.",
        icon: "💪"
      }
    ]
  },
  evidenceHub: {
    headline: "In a world of marketing claims, we choose scientific proof.",
    body: "The honey industry is filled with secrets—industrial heat-processing that kills live enzymes, mass-blending, and hidden sugar syrups. We chose a different path. We don't just tell you our honey is pure, raw, and organic. We prove it. Every SKU we launch is backed by verifiable data that you can access anytime.",
    standard: "The SUMOSTA Standard: If we can’t prove its purity in a lab, it doesn’t make it to your kitchen.",
    features: [
      {
        title: "Batch-Wise COAs",
        desc: "Verify the exact chemical profile and purity markers of your specific batch.",
        icon: "📜"
      },
      {
        title: "Government-Accredited Lab Reports",
        desc: "View independent laboratory breakdowns confirming zero adulteration.",
        icon: "🏢"
      },
      {
        title: "Gold-Standard Certification",
        desc: "Direct traceability verified under India's strict NPOP APEDA organic frameworks.",
        icon: "🥇"
      }
    ]
  },
  connect: {
    headline: "From raw, un-processed forest honeys, ultra-premium rare stingless bee honey to corporate gifting or B2B tie-ups – our team is here to help",
    address: "Yatris NutriFoods Pvt Ltd\nRegistered Address:\n603, Om Residency, Murar Road, Mulund West, Mumbai, Maharashtra, India, 400080",
    pob: "Additional POB:\nOffice no. 49, 5th floor, Steel Yard House, 67F, Sant Tukaram Road, Masjid Bunder (East), Mumbai - 400009.",
    whatsapp: "+91 9137881791",
    hours: "From 10 am to 7 pm",
    email: "hello@sumosta.com"
  }
};

export const STATIC_CATEGORIES: Record<string, Category> = {
  'raw-honey': {
    id: 'cat_raw_honey',
    name: 'Raw Forest Honey',
    slug: 'raw-honey',
    description: 'NABL lab tested, NPOP APEDA Organic certified, 100% raw forest honeys sourced from pristine Indian reserves',
    imageUrl: null,
    sortOrder: 1
  },
  'botanical-teas': {
    id: 'cat_botanical_teas',
    name: 'Botanical Teas',
    slug: 'botanical-teas',
    description: '100% natural, single-ingredient botanical flower teas. Caffeine-free, no added colors or preservatives, lab tested for purity.',
    imageUrl: null,
    sortOrder: 2
  },
  'super-snacks': {
    id: 'cat_super_snacks',
    name: 'Super Snacks',
    slug: 'super-snacks',
    description: 'High-protein, fibre-rich plant-based super snacks for your 5 PM cravings. Launching soon.',
    imageUrl: null,
    sortOrder: 3
  },
  'gift-boxes': {
    id: 'cat_gift_boxes',
    name: 'Combos',
    slug: 'gift-boxes',
    description: 'Curated collections and premium gift boxes of our finest wild forest honeys, botanical flower teas and super snacks.',
    imageUrl: null,
    sortOrder: 4
  }
};

export const MOCK_CERTIFICATES: Record<string, BatchCertificate> = {
  'wild-forest': {
    batchNo: 'SMS-WF-009',
    testingDate: '2026-05-14',
    expiryDate: '2028-05-13',
    nablLab: 'NABL Accredited Food Diagnostics Labs, Mumbai',
    certificateNo: 'TC-998811',
    pdfUrl: '/certificates/OrganicWild_LabTestReport.pdf',
    parameters: [
      { name: 'Moisture Content', result: '17.4%', fssaiLimit: 'Max 20%', status: 'Pass' },
      { name: 'HMF (Freshness Marker)', result: '11.8 mg/kg', fssaiLimit: 'Max 80 mg/kg', status: 'Pass' },
      { name: 'Fructose/Glucose Ratio', result: '1.24', fssaiLimit: 'Min 1.0', status: 'Pass' },
      { name: 'Sucrose Content', result: '1.4%', fssaiLimit: 'Max 5.0%', status: 'Pass' },
      { name: 'Pollen Count', result: '48,000 grains/g', fssaiLimit: 'Min 25,000 grains/g', status: 'Pass' },
      { name: 'C3/C4 Sugar Syrups', result: 'Not Detected', fssaiLimit: 'Absent', status: 'Pass' },
      { name: 'Pesticides & Antibiotics', result: 'Not Detected (LOD < 0.01)', fssaiLimit: 'Absent', status: 'Pass' }
    ]
  },
  'stingless': {
    batchNo: 'SMS-STB-002',
    testingDate: '2026-06-02',
    expiryDate: '2029-06-01',
    nablLab: 'NABL Center for Bio-Chemical Testing, Kohima',
    certificateNo: 'TC-998902',
    pdfUrl: '/certificates/RareDammer_LabTestReport.pdf',
    parameters: [
      { name: 'Moisture Content', result: '24.2%', fssaiLimit: 'Max 30% (Stingless Special)', status: 'Pass' },
      { name: 'HMF (Freshness Marker)', result: '8.4 mg/kg', fssaiLimit: 'Max 80 mg/kg', status: 'Pass' },
      { name: 'Fructose/Glucose Ratio', result: '1.38', fssaiLimit: 'Min 1.0', status: 'Pass' },
      { name: 'Acidity (High Medicinal)', result: '38 meq/kg', fssaiLimit: 'Max 80 meq/kg', status: 'Pass' },
      { name: 'Diastase Activity', result: '18.9 Gothe Unit', fssaiLimit: 'Min 3 Gothe Unit', status: 'Pass' },
      { name: 'C3/C4 Sugar Syrups', result: 'Not Detected', fssaiLimit: 'Absent', status: 'Pass' },
      { name: 'Pesticides & Antibiotics', result: 'Not Detected', fssaiLimit: 'Absent', status: 'Pass' }
    ]
  },
  'tribal': {
    batchNo: 'SMS-TRF-015',
    testingDate: '2026-04-20',
    expiryDate: '2028-04-19',
    nablLab: 'NABL Regional Analytical Lab, Bhubaneswar',
    certificateNo: 'TC-998744',
    pdfUrl: '/certificates/ArtisanalHeritage_LabTestReport.pdf',
    parameters: [
      { name: 'Moisture Content', result: '18.1%', fssaiLimit: 'Max 20%', status: 'Pass' },
      { name: 'HMF (Freshness Marker)', result: '14.2 mg/kg', fssaiLimit: 'Max 80 mg/kg', status: 'Pass' },
      { name: 'Fructose/Glucose Ratio', result: '1.18', fssaiLimit: 'Min 1.0', status: 'Pass' },
      { name: 'Sucrose Content', result: '1.9%', fssaiLimit: 'Max 5.0%', status: 'Pass' },
      { name: 'C3/C4 Sugar Syrups', result: 'Not Detected', fssaiLimit: 'Absent', status: 'Pass' },
      { name: 'Pesticides & Antibiotics', result: 'Not Detected', fssaiLimit: 'Absent', status: 'Pass' }
    ]
  },
  'honeydew': {
    batchNo: 'SMS-HDW-004',
    testingDate: '2026-05-28',
    expiryDate: '2028-05-27',
    nablLab: 'NABL Quality Lab, Ranchi',
    certificateNo: 'TC-998890',
    pdfUrl: '/certificates/CanopyDew_LabTestReport.pdf',
    parameters: [
      { name: 'Moisture Content', result: '16.8%', fssaiLimit: 'Max 20%', status: 'Pass' },
      { name: 'HMF (Freshness Marker)', result: '16.5 mg/kg', fssaiLimit: 'Max 80 mg/kg', status: 'Pass' },
      { name: 'Electrical Conductivity', result: '0.95 mS/cm', fssaiLimit: 'Min 0.8 mS/cm (Dew Standard)', status: 'Pass' },
      { name: 'Sucrose Content', result: '2.1%', fssaiLimit: 'Max 10% (Dew Special)', status: 'Pass' },
      { name: 'C3/C4 Sugar Syrups', result: 'Not Detected', fssaiLimit: 'Absent', status: 'Pass' },
      { name: 'Pesticides & Antibiotics', result: 'Not Detected', fssaiLimit: 'Absent', status: 'Pass' }
    ]
  },
  'raktbeej': {
    batchNo: 'SMS-RKB-001',
    testingDate: '2026-06-10',
    expiryDate: '2028-06-09',
    nablLab: 'NABL Analytical Diagnostics, Raipur',
    certificateNo: 'TC-999012',
    pdfUrl: '/certificates/Bloodseed_LabTestReport.pdf',
    parameters: [
      { name: 'Moisture Content', result: '17.9%', fssaiLimit: 'Max 20%', status: 'Pass' },
      { name: 'HMF (Freshness Marker)', result: '9.5 mg/kg', fssaiLimit: 'Max 80 mg/kg', status: 'Pass' },
      { name: 'Fructose/Glucose Ratio', result: '1.28', fssaiLimit: 'Min 1.0', status: 'Pass' },
      { name: 'Sucrose Content', result: '0.8%', fssaiLimit: 'Max 5.0%', status: 'Pass' },
      { name: 'Antioxidant Profile (ORAC)', result: 'High (Phenolic rich)', fssaiLimit: 'Trace', status: 'Pass' },
      { name: 'C3/C4 Sugar Syrups', result: 'Not Detected', fssaiLimit: 'Absent', status: 'Pass' },
      { name: 'Pesticides & Antibiotics', result: 'Not Detected', fssaiLimit: 'Absent', status: 'Pass' }
    ]
  }
};

export const STATIC_PRODUCTS: (Product & {
  comingSoon?: boolean;
  sourcingStory?: string;
  nutritionalBenefits?: string[];
  batchCertificate?: BatchCertificate;
  sourcingHighlights?: SourcingHighlights;
  faqs?: {
    question: string;
    answer: string;
  }[];
  ingredients?: string;
  howToUse?: string[];
  trustBadges?: string[];
})[] = [
  {
    id: 'prod_wf_honey_500',
    name: 'Organic Wild Forest Honey',
    slug: 'organic-wild-forest-honey',
    sku: 'SM-WF-500',
    categoryId: 'cat_raw_honey',
    category: STATIC_CATEGORIES['raw-honey'],
    shortDescription: 'NPOP APEDA Certified, NABL Lab tested, 100% raw, Un-processed Honey',
    description: 'This NPOP-APEDA Organic Certified raw forest honey is unprocessed, unheated, and minimally filtered to preserve its natural pollen, active enzymes, antioxidants, amino acids, and essential nutrients. Apis dorsata bees collect nectar from flowering trees such as Sal, Haldu, Ashid, Jamun, and Khair, along with hundreds of species of wildflowers, medicinal herbs, shrubs, vines, and other native forest plants. Rich in natural goodness, it offers a deep woody aroma, thick texture, dark amber color, and bold authentic taste that reflects the richness of Indian forest flora.',
    sourcingStory: 'Foraged from remote deciduous forests, the honeycombs are sustainably harvested by Tharu tribe communities. We pay a fair wage, protecting the forest ecosystem and helping local families thrive.',
    nutritionalBenefits: [
      'Rich in natural enzymes & flavonoids that aids efficient nutrient absorption & helps comfort the stomach lining thereby overall gut & digestive wellness',
      'Serves as a nutrient rich alternative to conventional sweeteners',
      'Acts as an intense cellular fuel source',
      'Helps support quality sleep',
      'Helps support respiratory wellness',
      'Balanced carbohydrate profile of wild raw forest honey may help provide steadier energy compared to highly refined sugars which can affect mood, focus & productivity',
      'Acts as a natural humectant useful in skin care applications & routines',
    ],
    ingredients: '100% Organic, pure, raw, un-processed honey. No additives, No preservatives, No added sugars, No artificial flavors. NABL Lab tested for purity and quality. 100% Organic certification by NPOP APEDA.',
    howToUse: [
      'Morning wellness drink: Mix 1 teaspoon of forest honey with warm water and fresh lemon juice. Consume first thing in the morning.',
      'Breakfast Enhancer: Drizzle over warm oatmeal, Greek yogurt, fruit bowls, or blend directly into breakfast smoothies.',
      'Herbal Wellness Teas: Pairs beautifully with Tulsi, Ginger, Chamomile, or Green tea. Important: Allow beverages to cool slightly before stirring in honey to protect enzymes.',
      'Natural Sweetener Substitute: Substitute refined white sugar in coffee, tea, everyday baking recipes, and homemade raw snacks.',
      'Evening Wellness Routine: Combine a small spoonful with warm milk or calming herbal bedtime infusions to promote evening relaxation.',
      'Skin care routines: DIY natural face masks of honey & turmeric, honey & aloevera which may help support hydrated & healthy-looking skin.',
    ],
    trustBadges: ['NPOP APEDA Organic', 'NABL Lab Tested', 'Ethically Harvested', 'Free Shipping ₹499+'],
    price: 599,
    compareAtPrice: 699,
    costPrice: 220,
    stock: 120,
    lowStockThreshold: 10,
    weight: 500,
    tags: ['raw', 'organic', 'wild-forest', 'apeda', 'npop'],
    isFeatured: true,
    isActive: true,
    metaTitle: 'Organic Wild Forest Honey | SUMOSTA',
    metaDescription: 'Buy 100% pure NPOP APEDA certified organic wild forest honey. Sourced sustainably, rich in medicinal benefits.',
    images: [
      { id: 'img_wf_1', url: '/images/products/wild-forest-250-hero.png', altText: 'Organic Certified Wild Forest Honey Jar', sortOrder: 1, isPrimary: true }
    ],
    variants: [
      { id: 'var_wf_250g', name: '250g Glass Jar', sku: 'SM-WF-250', priceAdjust: -250, compareAtPriceAdjust: -300, stock: 50 },
      { id: 'var_wf_500g', name: '500g Glass Jar', sku: 'SM-WF-500', priceAdjust: 0, compareAtPriceAdjust: 0, stock: 100 }
    ],
    createdAt: '2026-01-01T00:00:00Z',
    updatedAt: '2026-06-01T00:00:00Z',
    batchCertificate: MOCK_CERTIFICATES['wild-forest'],
    sourcingHighlights: {
      forestName: 'Central India Deciduous Forests',
      location: 'Madhya Pradesh, Uttar Pradesh & Chhattisgarh, India',
      harvestedBy: 'Tharu Tribe',
      beeSpecies: 'Apis dorsata (Giant Rock Bees)',
      tasteProfile: 'Gentle Woody, Warm Floral Sweetness',
    },
    faqs: []
  },
  {
    id: 'prod_stingless_250',
    name: 'Rare Dammer Bee Honey',
    slug: 'rare-dammer-bee-honey',
    sku: 'SM-STB-250',
    categoryId: 'cat_raw_honey',
    category: STATIC_CATEGORIES['raw-honey'],
    shortDescription: 'Ultra-rare, high-end therapeutic stingless bee honey. Tangy, dark amber, harvested from the hills of Nagaland. Rich in antioxidants, enzymes, anti-microbial compounds & probiotic properties.',
    description: 'Known locally as Melipona honey, this is the holy grail of medicinal honeys. Stingless bees (Dammer bees) are tiny, feeding on smaller medicinal flowers that larger bees cannot reach. The honey has a distinct, sour-tangy flavor due to natural fermentation inside the bee propolis cells. It has 10x the antioxidant density of standard honey and is highly priced for eye, skin, and respiratory healing. Dammer bees store their honey in pots made of propolis (bee glue) rather than wax. This leads to a slow natural fermentation that gives the honey a unique tartness and increases its organic acid profile. Also these bees are tiny and produce very little honey. A single hive produces less than 500g of honey annually, and harvesting it from deep forest hollows is highly labor-intensive, making it a rare medicinal superfood.',
    sourcingStory: 'Harvested in the pristine, chemical-free mountain forests of Nagaland by indigenous Angami tribe families. Since stingless bees produce less than 500g of honey per hive annually, this batch is extremely limited.',
    nutritionalBenefits: [
      'High concentrations of organic propolis helps deliver a powerhouse of cellular defense and natural immunity support',
      'Exceptionally low glycemic index provides a steady, clean release of metabolic energy, preventing the rapid insulin spikes typically associated with standard sugars & sweeteners',
      'Possesses a remarkably low pH and unique organic acids which helps retain its structural integrity and provide active, long-lasting respiratory and wellness support',
      'Naturally acariogenic and does not promote oral acidity or tooth decay, making it a rare wellness treat that actively respects oral microbiome',
      'Helps nourish beneficial gut flora, soothe mild metabolic inflammation, and helps support optimal nutrient absorption in the digestive tract',
    ],
    ingredients: '100% raw, un-processed honey. No additives, No preservatives, No added sugars, No artificial flavors. NABL Lab tested for purity and quality. Rich in antioxidants, enzymes, anti-microbial compounds & probiotic properties.',
    howToUse: [
      'The Sublingual Wellness Ritual (The Purist\'s Dose): Take half a teaspoon directly under the tongue first thing in the morning. Let it dissolve slowly. Its ultra-fluid consistency allows for rapid absorption of propolis and live enzymes directly into your system. Note: Because of its fluid, pourable texture and sharp, citrusy, tangy flavor profile, it is advisable never to cook with this honey or dilute it heavily. Treat it as a targeted wellness dose or a gourmet accent.',
      'The Artisanal Espresso & Matcha Cutter: The distinct citric acidity of Dammer Bee Honey acts like a premium lemon twist, cutting through the bitterness of a double shot of dark espresso or brightening the earthy notes of ceremonial Japanese Matcha perfectly.',
      'The Luxury Epicurean Glaze: Capitalize on its tangy, balsamic-like flavor profile. Drizzle it sparingly over sharp, aged cheeses (like Parmigiano-Reggiano or Pecorino), fresh goat cheese, or over pieces of 85% dark single-origin chocolate for a sophisticated, high-antioxidant dessert pairing.',
      'Propolis Spot Therapy (Elite Skincare): Due to its incredible anti-inflammatory and non-stick moisture barrier properties, apply a single drop directly to targeted skin blemishes, dry patches, or fine lines overnight. It acts as a natural, active serum that supports cellular regeneration.',
      'The Pre-Meditation Clarity Draught: Stir a teaspoon into a cup of lukewarm (never hot) blue pea tea or pure lotus infusion before a breathwork or meditation session. The slow-releasing trehalulose keeps your brain fueled and focused without any physical restlessness or jitters.',
    ],
    trustBadges: ['NABL Lab Tested', 'Ethically Harvested', 'Limited Batch', 'Ultra-Rare', 'Free Shipping ₹499+'],
    price: 1399,
    compareAtPrice: 1699,
    costPrice: 600,
    stock: 25,
    lowStockThreshold: 5,
    weight: 250,
    tags: ['rare', 'stingless-bee', 'nagaland', 'medicinal', 'tangy'],
    isFeatured: true,
    isActive: true,
    metaTitle: 'Rare Dammer Bee Honey from Nagaland | SUMOSTA',
    metaDescription: 'Discover the medicinal power of rare Dammer Bee Honey sourced from Nagaland. Highly antimicrobial, rich and tangy.',
    images: [
      { id: 'img_st_1', url: '/images/products/dammer-250-hero.png', altText: 'Rare Dammer Bee Honey Jar', sortOrder: 1, isPrimary: true }
    ],
    variants: [
      { id: 'var_st_250g', name: '250g Glass Jar', sku: 'SM-STB-250', priceAdjust: -600, compareAtPriceAdjust: -800, stock: 15 },
      { id: 'var_st_500g', name: '500g Glass Jar', sku: 'SM-STB-500', priceAdjust: 0, compareAtPriceAdjust: 0, stock: 10 }
    ],
    createdAt: '2026-02-01T00:00:00Z',
    updatedAt: '2026-06-01T00:00:00Z',
    batchCertificate: MOCK_CERTIFICATES['stingless'],
    sourcingHighlights: {
      forestName: 'Nagaland Forests',
      location: 'Nagaland, India',
      harvestedBy: 'Indigenous Angami Tribe',
      beeSpecies: 'Meliponini (Stingless Dammer Bees)',
      tasteProfile: 'Tangy-Sour-Sweet',
    },
    faqs: []
  },
  {
    id: 'prod_tribal_500',
    name: 'Artisanal Heritage Forest Honey',
    slug: 'artisanal-heritage-forest-honey',
    sku: 'SM-TF-500',
    categoryId: 'cat_raw_honey',
    category: STATIC_CATEGORIES['raw-honey'],
    shortDescription: 'Wild multi-floral honey sourced from the protected Kandhamal reserve. Sweet, earthy, and 100% natural.',
    description: 'Sourced from the deep biosphere of Kandhamal in Odisha, this artisanal heritage honey is collected from the wild hives of Apis dorsata (giant rock bees). The bees feed on native sal, mahua, and neem trees, imparting a thick, deep-golden body and an earthy, dark-caramel taste. Completely raw, unfiltered, and packed with bioactive compounds.',
    sourcingStory: 'Gathered by the Kondh tribe of Odisha using traditional, smoke-free collection methods that do not harm the wild colony. This honey provides an essential livelihood to forest dwellers.',
    nutritionalBenefits: [
      '100% wild multi-floral blend reflecting the rich herbal flora of Kandhamal',
      'Deep, earthy caramel taste rich in minerals like potassium, magnesium, and iron',
      'Raw, unheated processing protects delicate pollen and digestive enzymes',
      'Sustainably sourced, supporting forest tribal communities',
      'Pure wild-crafted biodiversity',
      'Its naturally occurring prebiotics help cultivate a healthy gut environment',
      'Acts as a natural coating to gently calm seasonal throat irritation and helps reinforce body\'s everyday defense mechanism',
      'Wholesome, clean metabolic energy for active lifestyles without the standard sugar crash',
    ],
    ingredients: '100% raw, un-processed honey. No additives, No preservatives, No added sugars, No artificial flavors. NABL Lab tested for purity and quality.',
    howToUse: [
      'The Ultimate Golden Immunity Shot: Mix 1 teaspoon of Kandhamal forest honey with warm water, a squeeze of lemon, and a tiny pinch of pure turmeric (a beautiful nod to Kandhamal\'s famous turmeric heritage!). Drink it every morning on an empty stomach to awaken your metabolism.',
      'Everyday Kitchen Sweetener: Easily replace refined white sugar in your daily routine. Because of its smooth, well-rounded sweetness, it blends seamlessly into your morning tea, daily coffee, freshly pressed juices, and homemade lemonade without overpowering the beverage.',
      'Traditional Ayurvedic Kadhas: Stir a spoonful into your home-brewed herbal decoctions or kadhas made with ginger, black pepper, and tulsi. Important Temperature Rule: To safeguard the precious live enzymes and raw nutrients, always allow your hot herbal teas or infusions to cool down to a warm, drinkable temperature before stirring in your honey.',
      'Wellness Breakfast Drizzle: Upgrade your breakfast by drizzling this rich honey over warm parathas, whole-wheat pancakes, overnight oats, or a bowl of fresh seasonal fruits and Greek yogurt.',
      'Soothing Evening Wind-Down: Add a teaspoon of this smooth honey to a warm glass of ashwagandha-infused milk or a cup of caffeine-free chamomile tea before bed to signal your body it\'s time to rest and recover.',
      'Heritage Skin Soother: Use it as a gentle, purifying base for traditional DIY face masks. Mix equal parts honey and organic chickpea flour (besan) with a splash of rose water for a deeply cleansing, hydrating ritual that leaves the skin feeling soft and naturally radiant.',
    ],
    trustBadges: ['Raw & Unfiltered', 'NABL Lab Tested', 'Ethically Harvested', 'Free Shipping ₹499+'],
    price: 699,
    compareAtPrice: 799,
    costPrice: 240,
    stock: 80,
    lowStockThreshold: 10,
    weight: 500,
    tags: ['raw', 'artisanal', 'kandhamal', 'multi-floral', 'earthy'],
    isFeatured: true,
    isActive: true,
    metaTitle: 'Artisanal Heritage Forest Honey (Kandhamal Odisha) | SUMOSTA',
    metaDescription: 'Authentic wild artisanal heritage forest honey from Kandhamal, Odisha. Hand-harvested, raw and pure.',
    images: [
      { id: 'img_tb_1', url: '/images/products/heritage-250-hero.png', altText: 'Artisanal Heritage Forest Honey Jar', sortOrder: 1, isPrimary: true }
    ],
    variants: [
      { id: 'var_tb_250g', name: '250g Glass Jar', sku: 'SM-TF-250', priceAdjust: -300, compareAtPriceAdjust: -350, stock: 40 },
      { id: 'var_tb_500g', name: '500g Glass Jar', sku: 'SM-TF-500', priceAdjust: 0, compareAtPriceAdjust: 0, stock: 40 }
    ],
    createdAt: '2026-01-10T00:00:00Z',
    updatedAt: '2026-06-01T00:00:00Z',
    batchCertificate: MOCK_CERTIFICATES['tribal'],
    sourcingHighlights: {
      forestName: 'Kandhamal Forest, Odisha',
      location: 'Odisha, India',
      harvestedBy: 'Kondha Tribe',
      beeSpecies: 'Apis dorsata (Giant Rock Bees)',
      tasteProfile: 'Rustic Sweet',
    },
    faqs: []
  },
  {
    id: 'prod_honeydew_500',
    name: 'Canopy Dew Forest Honey',
    slug: 'canopy-dew-forest-honey',
    sku: 'SM-HD-500',
    categoryId: 'cat_raw_honey',
    category: STATIC_CATEGORIES['raw-honey'],
    shortDescription: 'Rare, dark, mineral-rich dew honey from the massive Sal forests of Saranda. Deep woody flavor.',
    description: 'Unlike standard honey, Canopy dew forest honey is made by bees collecting sap secretions rather than flower nectar. Sourced from the dense Sal reserve of Saranda, Jharkhand, this honey is extremely dark, almost black. It is less acidic, crystallization-resistant, and possesses a robust woody flavor, rich with malty undertones. It features a superior profile of minerals, antioxidants, and oligosaccharides.',
    sourcingStory: 'Harvested from the wild depths of the Saranda Forest—the largest Sal forest in Asia. Traditional climbers scale forest canopies at night, collecting this slow-drip forest gold.',
    nutritionalBenefits: [
      'Rich in prebiotics (oligosaccharides) that actively nourish beneficial gut microflora',
      'Contains higher levels of iron, magnesium, and copper than standard honeys',
      'Higher electrical conductivity and mineral salts, highly supportive of physical recovery',
      'Highly resistant to crystallization, maintaining a smooth liquid state naturally',
    ],
    ingredients: '100% raw, un-processed honey. No additives, No preservatives, No added sugars, No artificial flavors. NABL Lab tested for purity and quality. Rich in antioxidants, minerals & oligosaccharides.',
    howToUse: [
      'The Active Recovery Hydration Booster: Stir a teaspoon into a glass of warm water or coconut water immediately following an intense workout, yoga session, or a long run. The rapid bio-availability of its natural tree minerals helps replenish lost electrolytes and revitalize tired muscles far cleaner than synthetic sports drinks.',
      'The Connoisseur\'s Coffee Companion: Traditional floral honeys often curdle or clash with the volatile acidity of coffee. However, the dark, woody, and caramel-like undertones of dew honey act as a premium natural sweetener that perfectly rounds out the bitter notes of cold brews, dark roasts, and artisan espressos.',
      'The Epicurean Cheese & Grazing Accent: Elevate your culinary pairings by drizzling this rich honey over robust, mature savory foods. It contrasts beautifully with aged white cheeses (like vintage cheddar or gouda), roasted walnuts, toasted sourdough, or sharp dark chocolate.',
      'The Gentle Overnight Moisture Trap: Use its high mineral and low-moisture profile as a highly effective topical skin treatment. Mix it with a few drops of rosewater or jojoba oil and apply it as a deeply hydrating overnight face mask to support barrier repair and leave your skin looking plump and glowing.',
      'Warming Botanical Infusions: Its earthy, complex nature stands up remarkably well to strong, spicy botanicals. Pair it with fresh ginger slices, cinnamon bark, or crushed peppercorns in warm water for a deeply grounding afternoon wellness ritual. Wellness Guardrail: Never mix raw honey into rolling, boiling water. Let your water or tea cool down to a comfortable warm drinking temperature before stirring it in to preserve the alive forest enzymes.',
    ],
    trustBadges: ['NABL Lab Tested', 'Ethically Harvested', 'Mineral Rich', 'Free Shipping ₹499+'],
    price: 699,
    compareAtPrice: 799,
    costPrice: 260,
    stock: 45,
    lowStockThreshold: 5,
    weight: 500,
    tags: ['raw', 'canopy-dew', 'saranda', 'woody', 'mineral-rich'],
    isFeatured: false,
    isActive: true,
    metaTitle: 'Canopy Dew Forest Honey | SUMOSTA',
    metaDescription: 'Indulge in rare, dark Canopy Dew Forest Honey from the Sal forests of Saranda, Jharkhand. Extremely rich in minerals and prebiotics.',
    images: [
      { id: 'img_hd_1', url: '/images/products/canopy-250-hero.png', altText: 'Canopy Dew Forest Honey Jar', sortOrder: 1, isPrimary: true }
    ],
    variants: [
      { id: 'var_hd_250g', name: '250g Glass Jar', sku: 'SM-HD-250', priceAdjust: -300, compareAtPriceAdjust: -350, stock: 25 },
      { id: 'var_hd_500g', name: '500g Glass Jar', sku: 'SM-HD-500', priceAdjust: 0, compareAtPriceAdjust: 0, stock: 20 }
    ],
    createdAt: '2026-03-01T00:00:00Z',
    updatedAt: '2026-06-01T00:00:00Z',
    batchCertificate: MOCK_CERTIFICATES['honeydew'],
    sourcingHighlights: {
      forestName: 'Saranda Forest, Jharkhand',
      location: 'Jharkhand, India',
      harvestedBy: 'Native Ho & Munda Tribes',
      beeSpecies: 'Apis dorsata (Giant Rock Bees)',
      tasteProfile: 'Dark Earthy & Mineral Warmth',
    },
    faqs: []
  },
  {
    id: 'prod_raktbeej_500',
    name: 'Bloodseed Forest Honey',
    slug: 'bloodseed-forest-honey',
    sku: 'SM-RB-500',
    categoryId: 'cat_raw_honey',
    category: STATIC_CATEGORIES['raw-honey'],
    shortDescription: 'Blood-red, therapeutic wild honey from the mysterious Abujhmarh reserves. High iron & antioxidants.',
    description: 'Harvested in the isolated, highly biodiverse forests of Abujhmarh in Chhattisgarh, Bloodseed Forest Honey has a dark, reddish-amber hue. Giant wild bees forage on iron-rich herbal flora and red silk cotton flowers deep within this protected reserve. This honey is prized for its high bio-available iron content, making it an excellent natural blood tonic. It carries a warm, spicy finish with a thick, velvety texture — a truly rare and powerful forest honey.',
    sourcingStory: 'Abujhmarh is a highly protected forest block. The honey is collected in small quantities by indigenous Madia & Muria Gond tribes who preserve the forest as sacred ground. Fully traceable and completely rare.',
    nutritionalBenefits: [
      'Distinct red-amber color signifying high iron content and organic anthocyanins.',
      'Acts as a natural hematinic, supporting red blood cell generation.',
      'High anti-inflammatory capacity due to native forest herbal pollens.',
      'Spicy, warming digestive aid.',
      'High level of anti-oxidants helps body combat daily oxidative stress.',
      'Vital trace minerals that support everyday cellular health.',
      'Acts as a soothing demulcent to calm seasonal throat irritation and strengthen natural defenses.'
    ],
    ingredients: '100% raw, un-processed honey. No additives, No preservatives, No added sugars, No artificial flavors. NABL Lab tested for purity and quality. High in Iron & anti-oxidants.',
    howToUse: [
      'Morning Vitality: Take 1 teaspoon on an empty stomach each morning to support iron levels and energize the body naturally.',
      'Robust Breakfast Pairing: Drizzle over warm oatmeal, whole grain toast, or mixed with warm water and lemon for a grounding start.',
      'Healing Teas & Kadhas: Stir into warm (not boiling) herbal kadhas, tulsi tea, or ginger-pepper brew to enhance medicinal potency.',
      'Post-Workout Recovery Shot: Mix 1 teaspoon in warm water with a pinch of black pepper after physical activity to aid muscle recovery and replenish minerals.',
      'Artisanal Sweetener: Use as a complex, warming sweetener in dark chocolate desserts, spiced smoothies, or immunity-boosting energy balls.',
      'Bedtime Ritual: Take 1 teaspoon before bed mixed with warm milk to support overnight recovery and deep restful sleep.',
      'High-Antioxidant Skin Rituals: Apply a thin layer as a face mask for 15 minutes — the natural iron and antioxidants help brighten and nourish skin.'
    ],
    trustBadges: ['NABL Lab Tested', 'Ethically Harvested', 'High in Iron & Antioxidants', 'Free Shipping ₹499+'],
    price: 699,
    compareAtPrice: 799,
    costPrice: 320,
    stock: 35,
    lowStockThreshold: 5,
    weight: 500,
    tags: ['raw', 'bloodseed', 'abujhmarh', 'red-honey', 'therapeutic'],
    isFeatured: true,
    isActive: true,
    metaTitle: 'Bloodseed Forest Honey | High Iron Wild Honey | SUMOSTA',
    metaDescription: 'Taste the therapeutic Bloodseed Forest Honey from Abujhmarh Reserve. Rich in iron & antioxidants, deep red-amber color, ethically wild-harvested.',
    images: [
      { id: 'img_rk_1', url: '/images/products/bloodseed-250-hero.png', altText: 'Bloodseed Forest Honey Jar', sortOrder: 1, isPrimary: true }
    ],
    variants: [
      { id: 'var_rb_250g', name: '250g Glass Jar', sku: 'SM-RB-250', priceAdjust: -300, compareAtPriceAdjust: -350, stock: 25 },
      { id: 'var_rb_500g', name: '500g Glass Jar', sku: 'SM-RB-500', priceAdjust: 0, compareAtPriceAdjust: 0, stock: 10 }
    ],
    createdAt: '2026-04-01T00:00:00Z',
    updatedAt: '2026-06-01T00:00:00Z',
    batchCertificate: MOCK_CERTIFICATES['raktbeej'],
    sourcingHighlights: {
      forestName: 'Abujhmarh Forest, Chhattisgarh',
      location: 'Chhattisgarh, India',
      harvestedBy: 'Indigenous Madia & Muria Gonds',
      beeSpecies: 'Apis dorsata (Giant Rock Bees)',
      tasteProfile: 'Smoky Flavor, Earthy Aroma',
    },
    faqs: []
  },
  // ============================================================
  // BOTANICAL TEAS — Hibiscus, Chamomile, Blue Pea (100g pouches)
  // ============================================================
  {
    id: 'prod_hibiscus_100',
    name: 'Hibiscus Flower Tea',
    slug: 'hibiscus-flower-tea',
    sku: 'SM-BT-HIB-100',
    categoryId: 'cat_botanical_teas',
    category: STATIC_CATEGORIES['botanical-teas'],
    shortDescription: '100% dried Roselle Hibiscus petals. Vibrant ruby brew, naturally tart, caffeine-free. No added colors, no preservatives.',
    description: 'A vibrant, ruby-red brew made from 100% dried Roselle Hibiscus petals — nothing else. Known across the world as the "sour tea," hibiscus is prized for its naturally tart, cranberry-like taste and its rich pool of anthocyanins, vitamin C and polyphenols. Our petals are carefully sun-dried and sealed into resealable pouches to protect their color, aroma and antioxidant potency. Brew it hot for a cozy ruby cup, or cold-brew for a refreshing summer iced tea — one pouch, dozens of rituals, zero compromises.',
    nutritionalBenefits: [
      'Naturally rich in anthocyanins, vitamin C and polyphenols — plant antioxidants that help the body neutralise everyday oxidative stress',
      'Traditionally sipped to help support healthy blood pressure and cardiovascular wellness',
      'May help support healthy cholesterol and lipid balance as part of a balanced diet',
      'Supports liver and metabolic wellness — a go-to brew in Ayurvedic and West African herbal traditions',
      'Naturally caffeine-free — enjoy it morning, afternoon or evening without disturbing sleep',
      'Aids hydration and digestion — a bright, tart cup that feels light on the stomach',
      'Brewed cold with lemon and honey, it becomes a naturally sugar-free iced tea that beats any store-bought cooler',
    ],
    ingredients: '100% dried Roselle Hibiscus petals. No added flavors, no added colors, no preservatives, no sugar. NABL lab tested for purity.',
    howToUse: [
      'Hot Brew: Add 1 tsp of petals to 200 ml hot water (85–90°C). Steep 3–5 minutes and strain. Add a spoonful of SUMOSTA raw honey and a squeeze of lemon to taste.',
      'Iced Hibiscus: Brew double-strength (2 tsp per 200 ml), let it cool, then pour over ice. Garnish with lemon, mint or orange slices for a refreshing afternoon cooler.',
      'Hibiscus Mocktail Base: Mix cooled hibiscus brew with sparkling water, lime and a drizzle of raw honey — a sophisticated non-alcoholic spritz.',
      'Immunity Morning Shot: Combine a strong 30 ml hibiscus concentrate with warm water, ginger and honey first thing in the morning to kick-start your day.',
      'Hibiscus + Honey Face Rinse: Use a cooled brew as a gentle, antioxidant-rich final rinse after cleansing — a simple botanical ritual your skin will love.',
    ],
    trustBadges: ['No Preservatives', 'No Added Colors', 'Caffeine Free', 'Lab Tested for Purity'],
    price: 399,
    compareAtPrice: 449,
    costPrice: null,
    stock: 100,
    lowStockThreshold: 10,
    weight: 100,
    tags: ['botanical-tea', 'hibiscus', 'caffeine-free', 'herbal', 'antioxidant'],
    isFeatured: true,
    isActive: true,
    metaTitle: 'Hibiscus Flower Tea | 100% Natural Roselle Petals | SUMOSTA',
    metaDescription: 'Buy SUMOSTA Hibiscus Flower Tea — 100% dried Roselle Hibiscus petals. Caffeine-free, antioxidant-rich, naturally tart. No preservatives, no added colors.',
    images: [
      { id: 'img_hib_1', url: '/images/products/hibiscus-tea-hero.jpg', altText: 'SUMOSTA Hibiscus Flower Tea — 100g resealable pouch', sortOrder: 1, isPrimary: true }
    ],
    variants: [],
    createdAt: '2026-11-01T00:00:00Z',
    updatedAt: '2026-11-27T00:00:00Z',
    faqs: [],
  },
  {
    id: 'prod_chamomile_100',
    name: 'Chamomile Flower Tea',
    slug: 'chamomile-flower-tea',
    sku: 'SM-BT-CHA-100',
    categoryId: 'cat_botanical_teas',
    category: STATIC_CATEGORIES['botanical-teas'],
    shortDescription: '100% dried whole Chamomile flowers. Gentle floral aroma, naturally calming, caffeine-free. No added flavors or colors.',
    description: 'A classic calming brew made from 100% whole dried Chamomile flowers — nothing else. Chamomile has been loved for centuries for its soft apple-honey aroma, gentle floral sweetness and naturally soothing effect. Our flowers are harvested at full bloom, sun-dried whole (not crushed powder) and sealed into resealable pouches so you can smell the difference in every scoop. A perfect end-of-day cup — or an anytime cup if you simply love floral teas.',
    nutritionalBenefits: [
      'Natural calming aid — traditionally sipped before bed to help wind down after a busy day',
      'May help support restful, uninterrupted sleep as part of a consistent evening ritual',
      'Gentle on the digestive system — soothing for mild bloating and post-meal discomfort',
      'Rich in apigenin and other flavonoid antioxidants',
      'Mild anti-inflammatory properties — a comforting cup during seasonal weather changes',
      'Naturally caffeine-free — safe for evenings, late-night work, and sipping with kids at home',
      'Delicate, honey-like floral aroma — pairs beautifully with a drizzle of SUMOSTA raw honey',
    ],
    ingredients: '100% dried Chamomile flowers. No added flavors, no added colors, no preservatives, no sugar. NABL lab tested for purity.',
    howToUse: [
      'Evening Wind-Down: Add 1 tsp of flowers to 200 ml hot water (85–90°C). Steep 3–5 minutes and strain. Stir in a teaspoon of SUMOSTA raw honey 30–45 minutes before bed.',
      'Chamomile Latte: Brew strong (2 tsp per 150 ml), strain, and top with warm, frothed milk (dairy or oat). A floral, caffeine-free alternative to your evening coffee.',
      'Iced Chamomile Honey Cooler: Cold-brew 2 tsp in 250 ml chilled water for 4–6 hours in the fridge. Sweeten lightly with honey and a splash of lemon.',
      'Post-Meal Settler: Sip a warm cup after heavy meals to help with a settled, lighter feeling in the gut.',
      'Chamomile Compress: Cooled brew on a cotton pad makes a soothing eye compress after a long screen day.',
    ],
    trustBadges: ['No Preservatives', 'No Added Colors', 'Caffeine Free', 'Lab Tested for Purity'],
    price: 499,
    compareAtPrice: 549,
    costPrice: null,
    stock: 100,
    lowStockThreshold: 10,
    weight: 100,
    tags: ['botanical-tea', 'chamomile', 'caffeine-free', 'calming', 'sleep'],
    isFeatured: true,
    isActive: true,
    metaTitle: 'Chamomile Flower Tea | Whole Dried Flowers | SUMOSTA',
    metaDescription: 'Buy SUMOSTA Chamomile Flower Tea — 100% whole dried chamomile flowers. Naturally calming, caffeine-free, no added flavors or colors.',
    images: [
      { id: 'img_cha_1', url: '/images/products/chamomile-tea-hero.jpg', altText: 'SUMOSTA Chamomile Flower Tea — 100g resealable pouch', sortOrder: 1, isPrimary: true }
    ],
    variants: [],
    createdAt: '2026-11-01T00:00:00Z',
    updatedAt: '2026-11-27T00:00:00Z',
    faqs: [],
  },
  {
    id: 'prod_bluepea_100',
    name: 'Blue Pea Flower Tea',
    slug: 'blue-pea-flower-tea',
    sku: 'SM-BT-BPF-100',
    categoryId: 'cat_botanical_teas',
    category: STATIC_CATEGORIES['botanical-teas'],
    shortDescription: '100% dried Butterfly Blue Pea flowers. Naturally deep-indigo brew that turns purple with lemon. Caffeine-free, no additives.',
    description: 'A stunning, naturally indigo-blue brew made from 100% whole dried Butterfly Blue Pea (Clitoria ternatea) flowers. Known across South-East Asian wellness traditions for their ornamental beauty and rich anthocyanin content, these flowers transform into a vivid blue tea that shifts to deep purple the moment you add lemon — pure natural chemistry, no colorants, no gimmicks. Delicate, earthy and faintly floral, Blue Pea is the most Instagrammable (and most antioxidant-rich) cup in the botanical tea world.',
    nutritionalBenefits: [
      'Loaded with anthocyanins — the same class of antioxidants that make blueberries and dark cherries famously good for you',
      'Traditionally used in South-East Asian wellness to help support eye health and healthy vision',
      'Supports skin wellness by helping the body fight everyday oxidative stress',
      'Traditionally sipped to help support focus and cognitive clarity',
      'Naturally caffeine-free — a vivid, hydrating brew for any time of day',
      'A natural food-colorant for conscious kitchens — colour dishes, drinks and desserts the way grandma used to, without chemicals',
      'Add lemon and the colour shifts from indigo to royal purple — a perfectly natural, chemistry-driven party trick',
    ],
    ingredients: '100% dried Butterfly Blue Pea (Clitoria ternatea) flowers. No added flavors, no added colors, no preservatives, no sugar. NABL lab tested for purity.',
    howToUse: [
      'Hot Brew: Add 5–7 dried flowers (or 1 tsp) to 200 ml hot water (85–90°C). Steep 3–5 minutes, strain and enjoy the vivid indigo cup.',
      'Colour-Changing Iced Tea: Brew strong, cool over ice, then add fresh lemon or lime — watch it turn deep purple instantly. Sweeten with SUMOSTA raw honey.',
      'Blue Lemonade Mocktail: Mix cooled brew with sparkling water, lime juice and honey — a naturally coloured, Instagram-ready refresher.',
      'Natural Food Colouring: Use concentrated brew in rice, kheer, panna cottas, mocktails or cocktails for a stunning natural indigo hue.',
      'Pre-Focus Ritual: Sip a warm cup with raw honey 20 minutes before a long meeting or study block as a calming, antioxidant-rich lift.',
    ],
    trustBadges: ['No Preservatives', 'No Added Colors', 'Caffeine Free', 'Lab Tested for Purity'],
    price: 449,
    compareAtPrice: 499,
    costPrice: null,
    stock: 100,
    lowStockThreshold: 10,
    weight: 100,
    tags: ['botanical-tea', 'blue-pea', 'butterfly-pea', 'caffeine-free', 'antioxidant', 'natural-color'],
    isFeatured: true,
    isActive: true,
    metaTitle: 'Blue Pea Flower Tea | Butterfly Pea | SUMOSTA',
    metaDescription: 'Buy SUMOSTA Blue Pea Flower Tea — 100% whole dried Butterfly Blue Pea flowers. Naturally caffeine-free, antioxidant-rich, colour-changing herbal brew.',
    images: [
      { id: 'img_bpf_1', url: '/images/products/bluepea-tea-hero.jpg', altText: 'SUMOSTA Blue Pea Flower Tea — 100g resealable pouch', sortOrder: 1, isPrimary: true }
    ],
    variants: [],
    createdAt: '2026-11-01T00:00:00Z',
    updatedAt: '2026-11-27T00:00:00Z',
    faqs: [],
  },

  // ============================================================
  // SUPER SNACKS — Edamame (Launching Soon)
  // ============================================================
  {
    id: 'prod_edamame_cheese_100',
    name: 'Edamame Beans — Cheese',
    slug: 'edamame-cheese',
    sku: 'SM-SS-EDM-CH-100',
    categoryId: 'cat_super_snacks',
    category: STATIC_CATEGORIES['super-snacks'],
    shortDescription: 'High-protein, fibre-rich roasted Edamame beans tossed in a mellow, cheesy coating. Launching soon.',
    description: 'A crunchy, savoury super-snack made from roasted whole Edamame beans dusted with a mellow, cheesy seasoning. Each 100g pouch packs real plant-protein and dietary fibre — guilt-free fuel for your 5 PM hunger pangs. No palm oil. No MRPL additives. Just thoughtfully roasted beans and real seasoning. Full nutrition panel and launch details coming soon.',
    nutritionalBenefits: [
      'Naturally high in plant-based protein',
      'Rich in dietary fibre to support a happy, satisfied gut',
      'No palm oil, no refined sugars, no artificial flavors',
      'Thoughtfully roasted (not fried) for a satisfying crunch',
      'A better-for-you alternative to standard namkeen and chips',
    ],
    ingredients: 'Roasted Edamame beans, natural cheese seasoning, cold-pressed oil, salt. Full ingredient list coming on launch.',
    trustBadges: ['High Protein', 'Fibre Rich', 'No Palm Oil', 'Launching Soon'],
    price: 199,
    compareAtPrice: null,
    costPrice: null,
    stock: 0,
    lowStockThreshold: 0,
    weight: 100,
    tags: ['super-snack', 'edamame', 'high-protein', 'fibre-rich', 'coming-soon'],
    isFeatured: false,
    isActive: true,
    comingSoon: true,
    metaTitle: 'Edamame Beans — Cheese | SUMOSTA Super Snacks',
    metaDescription: 'High-protein, fibre-rich roasted Edamame beans in a mellow cheesy coating. Launching soon on SUMOSTA.',
    images: [
      { id: 'img_edm_ch_1', url: '/images/products/edamame-cheese-hero.jpg', altText: 'SUMOSTA Edamame Beans — Cheese 100g pouch', sortOrder: 1, isPrimary: true }
    ],
    variants: [],
    createdAt: '2026-11-01T00:00:00Z',
    updatedAt: '2026-11-27T00:00:00Z',
    faqs: [],
  },
  {
    id: 'prod_edamame_saltpepper_100',
    name: 'Edamame Beans — Salt & Pepper',
    slug: 'edamame-salt-pepper',
    sku: 'SM-SS-EDM-SP-100',
    categoryId: 'cat_super_snacks',
    category: STATIC_CATEGORIES['super-snacks'],
    shortDescription: 'High-protein, fibre-rich roasted Edamame beans with cracked black pepper and sea salt. Launching soon.',
    description: 'A clean, grown-up super-snack made from roasted whole Edamame beans with just two headline flavors — sea salt and cracked black pepper. Each 100g pouch packs real plant-protein and dietary fibre for your 5 PM cravings. No palm oil. No artificial flavors. Just the bean, the seasoning, and the crunch. Full nutrition panel and launch details coming soon.',
    nutritionalBenefits: [
      'Naturally high in plant-based protein',
      'Rich in dietary fibre to support a happy, satisfied gut',
      'No palm oil, no refined sugars, no artificial flavors',
      'Thoughtfully roasted (not fried) for a satisfying crunch',
      'Clean, minimal seasoning — just sea salt and fresh cracked pepper',
    ],
    ingredients: 'Roasted Edamame beans, sea salt, cracked black pepper, cold-pressed oil. Full ingredient list coming on launch.',
    trustBadges: ['High Protein', 'Fibre Rich', 'No Palm Oil', 'Launching Soon'],
    price: 199,
    compareAtPrice: null,
    costPrice: null,
    stock: 0,
    lowStockThreshold: 0,
    weight: 100,
    tags: ['super-snack', 'edamame', 'high-protein', 'fibre-rich', 'coming-soon'],
    isFeatured: false,
    isActive: true,
    comingSoon: true,
    metaTitle: 'Edamame Beans — Salt & Pepper | SUMOSTA Super Snacks',
    metaDescription: 'High-protein, fibre-rich roasted Edamame beans with sea salt and cracked pepper. Launching soon on SUMOSTA.',
    images: [
      { id: 'img_edm_sp_1', url: '/images/products/edamame-saltpepper-hero.jpg', altText: 'SUMOSTA Edamame Beans — Salt & Pepper 100g pouch', sortOrder: 1, isPrimary: true }
    ],
    variants: [],
    createdAt: '2026-11-01T00:00:00Z',
    updatedAt: '2026-11-27T00:00:00Z',
    faqs: [],
  },
  {
    id: 'prod_edamame_masalamagic_100',
    name: 'Edamame Beans — Masala Magic',
    slug: 'edamame-masala-magic',
    sku: 'SM-SS-EDM-MM-100',
    categoryId: 'cat_super_snacks',
    category: STATIC_CATEGORIES['super-snacks'],
    shortDescription: 'High-protein, fibre-rich roasted Edamame beans with a bold Indian masala blend. Launching soon.',
    description: 'A desi-style super-snack made from roasted whole Edamame beans tossed in a bold, nostalgic Indian masala blend. Each 100g pouch packs real plant-protein and dietary fibre — the kind of flavour-first namkeen your chai deserves. No palm oil. No artificial flavors. Just the bean, the masala, and the crunch. Full nutrition panel and launch details coming soon.',
    nutritionalBenefits: [
      'Naturally high in plant-based protein',
      'Rich in dietary fibre to support a happy, satisfied gut',
      'No palm oil, no refined sugars, no artificial flavors',
      'Thoughtfully roasted (not fried) for a satisfying crunch',
      'Bold Indian masala — a healthier alternative to classic namkeen',
    ],
    ingredients: 'Roasted Edamame beans, SUMOSTA masala blend (Indian spices & herbs), cold-pressed oil, salt. Full ingredient list coming on launch.',
    trustBadges: ['High Protein', 'Fibre Rich', 'No Palm Oil', 'Launching Soon'],
    price: 199,
    compareAtPrice: null,
    costPrice: null,
    stock: 0,
    lowStockThreshold: 0,
    weight: 100,
    tags: ['super-snack', 'edamame', 'high-protein', 'fibre-rich', 'masala', 'coming-soon'],
    isFeatured: false,
    isActive: true,
    comingSoon: true,
    metaTitle: 'Edamame Beans — Masala Magic | SUMOSTA Super Snacks',
    metaDescription: 'High-protein, fibre-rich roasted Edamame beans tossed in a bold Indian masala. Launching soon on SUMOSTA.',
    images: [
      { id: 'img_edm_mm_1', url: '/images/products/edamame-masalamagic-hero.jpg', altText: 'SUMOSTA Edamame Beans — Masala Magic 100g pouch', sortOrder: 1, isPrimary: true }
    ],
    variants: [],
    createdAt: '2026-11-01T00:00:00Z',
    updatedAt: '2026-11-27T00:00:00Z',
    faqs: [],
  },

  {
    id: 'prod_trial_box_60g',
    name: 'The 5 Elements Collection',
    slug: '5-elements-collection',
    sku: 'SM-TB-5x70',
    categoryId: 'cat_gift_boxes',
    category: STATIC_CATEGORIES['gift-boxes'],
    shortDescription: 'A luxury nectar flight from India\'s pristine forests.',
    description: 'Five rare forest honeys. Five distinct terroirs. One extraordinary collection. The 5 Elements Collection brings together all of SUMOSTA\'s single-origin raw honeys in beautiful 70g glass jars — Bloodseed Forest Honey, Artisanal Heritage Forest Honey, Rare Dammer Bee Honey, Canopy Dew Forest Honey, and Organic Wild Forest Honey. Each honey is NABL lab tested, NPOP APEDA Organic certified, and ethically harvested by indigenous tribal communities from pristine Indian reserves. The perfect way to explore India\'s extraordinary forest honey diversity, or a truly memorable premium gift.',
    sourcingStory: 'Contains a curated selection of all 5 single-origin raw honeys, sourced directly from untouched Indian wilderness blocks in partnership with native tribes across India.',
    nutritionalBenefits: [
      'Please refer to respective raw forest honey sections to learn more about individual raw honey product benefits.'
    ],
    trustBadges: ['Ethically Harvested', 'Premium Gift Packaging', 'All 5 Forest Honeys', 'Free Shipping ₹499+'],
    price: 499,
    compareAtPrice: 599,
    costPrice: 300,
    stock: 50,
    lowStockThreshold: 5,
    weight: 350,
    tags: ['gift-box', 'collection', 'gifting', 'sample-pack', '5-elements'],
    isFeatured: true,
    isActive: true,
    metaTitle: 'The 5 Elements Collection | Premium Forest Honey Gift Set | SUMOSTA',
    metaDescription: 'Experience all 5 SUMOSTA raw forest honeys in a luxury 70g gift set. Bloodseed, Artisanal Heritage, Rare Dammer Bee, Canopy Dew, and Organic Wild Forest — NABL tested, NPOP certified.',
    images: [
      { id: 'img_tb_box_1', url: '/images/products/wild-forest-250-hero.png', altText: 'The 5 Elements Collection Gift Box', sortOrder: 1, isPrimary: true }
    ],
    variants: [],
    createdAt: '2026-05-01T00:00:00Z',
    updatedAt: '2026-06-01T00:00:00Z',
    sourcingHighlights: {
      forestName: 'Sourced from 5 Indigenous Forests',
      location: 'Pan-India Tribal Reserves',
      harvestedBy: 'Multi-Tribal Gatherers',
      beeSpecies: 'Apis dorsata & Meliponini (Dammer Bee)'
    },
    faqs: []
  }
];

// The curated honey-combo PDPs (Heritage Trio / Forest Alchemy Duo) were
// retired per the brand-direction rework — Combos are now a Build-Your-Own
// experience at `/combos`, plus two signature trios (Botanical Teas, Edamame)
// defined in `lib/gifting-combos.tsx`. STATIC_COMBOS is kept as an empty
// array so downstream consumers (admin adapter, search index, combo PDP
// generator) don't need to be refactored — they just see zero combo entries.
export const STATIC_COMBOS: (ComboBundle & {
  variants?: { id: string; name: string; sku: string; priceAdjust: number; stock: number; }[];
})[] = [];

export const STATIC_FAQS: FAQItem[] = [
  {
    question: "What makes SUMOSTA different from other commercial Brands?",
    answer: "SUMOSTA offers raw forest honey sourced from India’s wild forests, where indigenous honeybees gather nectar from diverse native flora. Unlike most commercial branded honey, which is often heavily filtered, blended, or heat-processed for uniformity, our honey is minimally filtered and carefully preserved in its natural form. This keeps its authentic aroma, regional character, rich taste, and natural goodness intact."
  },
  {
    question: "Where do your products come from?",
    answer: "Our forest honey is born & sourced from India’s most pristine and biodiverse wild landscapes, including the Saranda, Abujhmarh, Kandhamal, Western Ghats and the forests of Nagaland & Assam. They are sustainably harvested with care by skilled indigenous tribes and local communities using traditional methods, honoring an ancient bond with nature. What you receive is a rare, luxury-grade treasure: 100% natural, pure, and completely unprocessed, without a single chemical or preservative. An authentic piece of heritage, curated for your home."
  },
  {
    question: "Is raw honey better than processed honey?",
    answer: "Raw honey is generally preferred by many natural food lovers because it retains more of its original enzymes, pollen, aroma, and natural compounds. Processed honey is often heated and filtered, which may reduce some of these naturally occurring properties."
  },
  {
    question: "How can you test honey purity at home?",
    answer: "Home tests like the water test, flame test, or thumb test are popular, but they are not scientifically reliable. The most accurate way to verify honey purity is through certified laboratory analysis, which checks for adulteration, moisture, sugar profile, and overall quality."
  },
  {
    question: "Why does honey keep changing in taste, color & texture?",
    answer: "The taste of raw forest honey depends on the type of trees and flowers the bees gather nectar from. Every plant species produces nectar with unique natural characteristics, which gives each honey variety its own distinct flavor, aroma, color, and texture."
  },
  {
    question: "What is shelf life of a honey?",
    answer: "Honey never really goes off as it contains a high amount of glucose and fructose. We print best before dates on all our packaging and recommend that the honey is consumed before this date. The best before or expiry date on a honey package is a legal requirement. In India, consumer law requires honey to have a best before date having said this if honey is stored in airtight food grade container it can last indefinitely. That is why the honey found in the pyramids was still edible."
  },
  {
    question: "Can forest honey ferment?",
    answer: "Yes, forest honey can ferment if its moisture content is high or if it is stored improperly. Raw forest honey contains natural yeasts, so if harvested early or exposed to humidity, it may develop bubbles, a sour smell, or slight fizz. Properly matured and well-stored forest honey usually remains stable naturally."
  },
  {
    question: "How can I de-crystalize Honey safely?",
    answer: "To decrystallize honey, place the jar in warm water and let it slowly return to liquid form. Avoid direct flame, boiling, or microwaving, as excessive heat can damage natural enzymes and nutrients in raw honey."
  }
];

export const MOCK_REVIEWS: Record<string, Review[]> = {
  'prod_wf_honey_500': [
    { id: 'rev_1', productId: 'prod_wf_honey_500', userId: 'usr_1', userName: 'Ananya S.', rating: 5, title: 'Outstanding Quality!', body: 'You can immediately tell this is raw and unheated. It has a beautiful complex wildflower aroma. Definitely buying again!', isVerified: true, isApproved: true, createdAt: '2026-06-15T09:22:16Z' },
    { id: 'rev_2', productId: 'prod_wf_honey_500', userId: 'usr_2', userName: 'Rohan M.', rating: 5, title: 'True Organic Honey', body: 'The fact that they share actual NABL reports is what won me over. The moisture is low, taste is woody and rich.', isVerified: true, isApproved: true, createdAt: '2026-06-20T09:22:16Z' }
  ],
  'prod_stingless_250': [
    { id: 'rev_3', productId: 'prod_stingless_250', userId: 'usr_3', userName: 'Dr. Priya V.', rating: 5, title: 'Amazing Medicinal Benefits', body: 'This honey is quite runny and has a sour-sweet taste like fermented berries. Highly effective for coughs and immunity. Excellent quality!', isVerified: true, isApproved: true, createdAt: '2026-06-18T09:22:16Z' }
  ]
};

