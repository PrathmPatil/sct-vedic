/**
 * Mock data layer for the SCT Vedic platform.
 * In production these would be served from Strapi CMS / REST APIs.
 * The shapes are intentionally API-ready so the UI can be wired to a backend
 * with minimal changes.
 */

export type ProductCategory =
  | "soil-health"
  | "crop-protection"
  | "growth-enhancers"
  | "water-management";

export const productCategories: {
  id: ProductCategory;
  name: string;
  nameMr: string;
  description: string;
  emoji: string;
}[] = [
  {
    id: "soil-health",
    name: "Soil Health Solutions",
    nameMr: "माती आरोग्य",
    description: "Soil chargers, organic nutrients & microbial products that rebuild living soil.",
    emoji: "🌱",
  },
  {
    id: "crop-protection",
    name: "Crop Protection",
    nameMr: "पीक संरक्षण",
    description: "Natural pesticides and disease management rooted in Ayurvedic science.",
    emoji: "🛡️",
  },
  {
    id: "growth-enhancers",
    name: "Growth Enhancers",
    nameMr: "वाढ वर्धक",
    description: "Crop boosters and yield enhancers for stronger flowering & fruiting.",
    emoji: "📈",
  },
  {
    id: "water-management",
    name: "Water Management",
    nameMr: "जल व्यवस्थापन",
    description: "Drip guidance and water-saving solutions for every drop.",
    emoji: "💧",
  },
];

export type Product = {
  slug: string;
  name: string;
  nameMr: string;
  category: ProductCategory;
  tagline: string;
  price: number;
  unit: string;
  rating: number;
  reviews: number;
  image: string;
  bestseller?: boolean;
  description: string;
  benefits: string[];
  usage: string;
  /** dosage in ml or gm per litre of water */
  dosagePerLitre: number;
  dosageUnit: "ml" | "gm";
  faqs: { q: string; a: string }[];
  farmerReviews: { name: string; location: string; rating: number; text: string }[];
};

export const products: Product[] = [
  {
    slug: "soil-charger-pro",
    name: "Soil Charger Pro",
    nameMr: "सॉइल चार्जर प्रो",
    category: "soil-health",
    tagline: "Reactivate dead soil with billions of beneficial microbes",
    price: 850,
    unit: "1 L",
    rating: 4.8,
    reviews: 1240,
    image: "🪴",
    bestseller: true,
    description:
      "Soil Charger Pro is a vedic microbial consortium that restores soil biology, improves nutrient availability and builds organic carbon. Ideal as a base treatment before sowing and during the crop cycle.",
    benefits: [
      "Increases beneficial microbial population",
      "Improves nutrient uptake & root development",
      "Restores organic carbon and soil structure",
      "Reduces dependency on chemical fertilizers",
    ],
    usage: "Mix with water and apply through drip or drenching near the root zone every 15-20 days.",
    dosagePerLitre: 5,
    dosageUnit: "ml",
    faqs: [
      { q: "Is it safe for organic farming?", a: "Yes, it is 100% organic and certified-friendly." },
      { q: "Can I mix with chemical fertilizers?", a: "Avoid mixing directly; apply with a gap of 3-4 days." },
    ],
    farmerReviews: [
      { name: "Sandeep Patil", location: "Sangli", rating: 5, text: "माझ्या डाळिंबाची मुळे खूप मजबूत झाली. उत्पादन वाढले." },
      { name: "Ganesh More", location: "Solapur", rating: 5, text: "Soil became soft and crop colour improved within a month." },
    ],
  },
  {
    slug: "vedic-neem-shield",
    name: "Vedic Neem Shield",
    nameMr: "वैदिक नीम शील्ड",
    category: "crop-protection",
    tagline: "Broad-spectrum natural pest control",
    price: 620,
    unit: "1 L",
    rating: 4.6,
    reviews: 890,
    image: "🛡️",
    bestseller: true,
    description:
      "A concentrated neem and herbal extract formulation that controls sucking pests and soft-bodied insects without harming pollinators.",
    benefits: [
      "Controls aphids, thrips, whitefly & mites",
      "Safe for bees and beneficial insects",
      "No chemical residue on produce",
      "Improves marketability of organic produce",
    ],
    usage: "Spray during early morning or evening; repeat at 7-10 day intervals as needed.",
    dosagePerLitre: 3,
    dosageUnit: "ml",
    faqs: [
      { q: "Does it leave residue?", a: "No, it is residue-free and safe before harvest." },
      { q: "Best time to spray?", a: "Early morning or late evening for best results." },
    ],
    farmerReviews: [
      { name: "Vishal Kale", location: "Nashik", rating: 5, text: "द्राक्षावरील थ्रिप्स नियंत्रणात आले." },
    ],
  },
  {
    slug: "flower-booster-gold",
    name: "Flower Booster Gold",
    nameMr: "फ्लॉवर बूस्टर गोल्ड",
    category: "growth-enhancers",
    tagline: "More flowers, better setting, heavier yield",
    price: 740,
    unit: "500 ml",
    rating: 4.7,
    reviews: 1056,
    image: "🌸",
    description:
      "A bio-stimulant rich in seaweed, amino acids and natural hormones that promotes uniform flowering and improves fruit setting.",
    benefits: [
      "Promotes uniform & profuse flowering",
      "Reduces flower & fruit drop",
      "Improves fruit size and weight",
      "Enhances overall plant vigour",
    ],
    usage: "Foliar spray at flowering initiation and again 15 days later.",
    dosagePerLitre: 2,
    dosageUnit: "ml",
    faqs: [
      { q: "Which crops?", a: "Pomegranate, grapes, vegetables and most fruit crops." },
    ],
    farmerReviews: [
      { name: "Pravin Shinde", location: "Pune", rating: 5, text: "फुलगळ कमी झाली आणि फळधारणा वाढली." },
    ],
  },
  {
    slug: "micro-life-granules",
    name: "Micro Life Granules",
    nameMr: "मायक्रो लाईफ ग्रॅन्युल्स",
    category: "soil-health",
    tagline: "Slow-release microbial granules for the root zone",
    price: 480,
    unit: "5 kg",
    rating: 4.5,
    reviews: 540,
    image: "🌾",
    description:
      "Granular carrier-based microbial product for basal application that slowly releases beneficial organisms into the rhizosphere.",
    benefits: [
      "Long-lasting microbial activity",
      "Improves phosphorus & potassium availability",
      "Easy basal application",
    ],
    usage: "Broadcast near root zone before irrigation, 5 kg per acre.",
    dosagePerLitre: 0,
    dosageUnit: "gm",
    faqs: [{ q: "Application rate?", a: "5 kg per acre as basal dose." }],
    farmerReviews: [
      { name: "Amit Jadhav", location: "Kolhapur", rating: 4, text: "Good results in sugarcane ratoon." },
    ],
  },
  {
    slug: "disease-guard-plus",
    name: "Disease Guard Plus",
    nameMr: "डिसीज गार्ड प्लस",
    category: "crop-protection",
    tagline: "Vedic defence against fungal & bacterial diseases",
    price: 690,
    unit: "1 L",
    rating: 4.6,
    reviews: 720,
    image: "🍃",
    description:
      "Herbal antimicrobial formulation that builds plant immunity and suppresses common fungal and bacterial infections like blight and anthracnose.",
    benefits: [
      "Manages blight, anthracnose & rot",
      "Boosts plant immunity",
      "Compatible with organic protocols",
    ],
    usage: "Spray preventively at 10-12 day intervals during humid weather.",
    dosagePerLitre: 3,
    dosageUnit: "ml",
    faqs: [{ q: "Preventive or curative?", a: "Best used preventively; also helps in early infection." }],
    farmerReviews: [
      { name: "Suresh Pawar", location: "Latur", rating: 5, text: "डाळिंबावरील तेल्या नियंत्रणात मदत झाली." },
    ],
  },
  {
    slug: "drip-care-solution",
    name: "Drip Care Solution",
    nameMr: "ड्रिप केअर सोल्युशन",
    category: "water-management",
    tagline: "Keep drip lines clean & water flowing",
    price: 410,
    unit: "1 L",
    rating: 4.4,
    reviews: 320,
    image: "💧",
    description:
      "Cleans clogged drippers, removes salt & biofilm build-up and improves water-use efficiency across the irrigation system.",
    benefits: [
      "Removes salt & algae clogging",
      "Uniform water distribution",
      "Extends drip system life",
    ],
    usage: "Inject into drip system once a month as per system size.",
    dosagePerLitre: 1,
    dosageUnit: "ml",
    faqs: [{ q: "Safe for crops?", a: "Yes, fully crop-safe at recommended dose." }],
    farmerReviews: [
      { name: "Nitin Gaikwad", location: "Ahmednagar", rating: 4, text: "Drip flow improved a lot." },
    ],
  },
];

export type Crop = {
  slug: string;
  name: string;
  nameMr: string;
  emoji: string;
  summary: string;
  diseases: { name: string; symptom: string; solution: string }[];
  schedule: { stage: string; action: string }[];
  videos: string[]; // youtube ids
  calendar: { month: string; activity: string }[];
};

export const crops: Crop[] = [
  {
    slug: "pomegranate",
    name: "Pomegranate",
    nameMr: "डाळिंब",
    emoji: "🍎",
    summary:
      "Complete vedic advisory for pomegranate — bahar management, disease control (telya/bacterial blight), nutrition and flowering.",
    diseases: [
      { name: "Bacterial Blight (तेल्या)", symptom: "Oily black spots on leaves & fruit", solution: "Use Disease Guard Plus preventively + copper-based vedic spray, remove infected parts." },
      { name: "Wilt", symptom: "Sudden drying of branches", solution: "Improve soil drainage, apply Soil Charger Pro, avoid water stagnation." },
      { name: "Fruit Borer", symptom: "Holes in fruit, larvae inside", solution: "Bag fruits, spray Vedic Neem Shield at fruit set." },
    ],
    schedule: [
      { stage: "Rest period", action: "Stop irrigation, defoliation, soil treatment with Soil Charger Pro" },
      { stage: "Bahar treatment", action: "Resume irrigation, basal dose, Flower Booster Gold at bud break" },
      { stage: "Flowering", action: "Flower Booster Gold sprays, protect from thrips" },
      { stage: "Fruit development", action: "Balanced nutrition, fruit bagging, disease monitoring" },
    ],
    videos: ["IKEeUbb-jso", "JxZMz_q5skQ"],
    calendar: [
      { month: "January", activity: "Bahar planning & soil treatment" },
      { month: "February", activity: "Pruning & defoliation" },
      { month: "March", activity: "Disease control & flowering" },
      { month: "April", activity: "Fruit setting & nutrition" },
    ],
  },
  {
    slug: "grapes",
    name: "Grapes",
    nameMr: "द्राक्ष",
    emoji: "🍇",
    summary:
      "Seasonal guidance for grapes — foundation & fruit pruning, downy/powdery mildew alerts, and quality berry development.",
    diseases: [
      { name: "Downy Mildew (केवडा)", symptom: "Oil spots on upper leaf, white growth below", solution: "Preventive Disease Guard Plus, manage canopy humidity." },
      { name: "Powdery Mildew (भुरी)", symptom: "White powder on leaves & berries", solution: "Sulphur-based vedic spray, improve airflow." },
      { name: "Thrips", symptom: "Silvery scars on berries", solution: "Vedic Neem Shield at regular intervals." },
    ],
    schedule: [
      { stage: "Foundation pruning", action: "Cane maturity nutrition, soil microbial dose" },
      { stage: "Fruit pruning", action: "Bud break management, Flower Booster Gold" },
      { stage: "Berry development", action: "Potassium nutrition, disease monitoring" },
      { stage: "Harvest", action: "Quality grading, residue-free protocol" },
    ],
    videos: ["9c1-nuhU480"],
    calendar: [
      { month: "April", activity: "Foundation pruning" },
      { month: "September", activity: "Fruit pruning" },
      { month: "November", activity: "Berry development" },
      { month: "January", activity: "Harvest & grading" },
    ],
  },
  {
    slug: "sugarcane",
    name: "Sugarcane",
    nameMr: "ऊस",
    emoji: "🎋",
    summary:
      "Vedic sugarcane management — tillering, microbial soil health, water saving and higher recovery.",
    diseases: [
      { name: "Red Rot", symptom: "Reddening inside cane, drying", solution: "Use disease-free setts, Soil Charger Pro, crop rotation." },
      { name: "Woolly Aphid", symptom: "White woolly mass under leaves", solution: "Vedic Neem Shield, conserve natural predators." },
    ],
    schedule: [
      { stage: "Planting", action: "Sett treatment + Soil Charger Pro" },
      { stage: "Tillering", action: "Micro Life Granules, balanced nutrition" },
      { stage: "Grand growth", action: "Water management, growth enhancers" },
      { stage: "Maturity", action: "Stop nitrogen, improve recovery" },
    ],
    videos: ["zro6zfbzm-M"],
    calendar: [
      { month: "October", activity: "Planting (Suru)" },
      { month: "January", activity: "Tillering & earthing up" },
      { month: "May", activity: "Grand growth phase" },
      { month: "December", activity: "Harvest" },
    ],
  },
  {
    slug: "vegetables",
    name: "Vegetables",
    nameMr: "भाजीपाला",
    emoji: "🍅",
    summary:
      "Advisory for tomato, chilli, onion & brinjal — nursery care, pest management and residue-free production.",
    diseases: [
      { name: "Leaf Curl (Tomato/Chilli)", symptom: "Curling & yellowing of leaves", solution: "Control whitefly with Vedic Neem Shield, boost immunity." },
      { name: "Damping Off", symptom: "Seedling collapse in nursery", solution: "Soil Charger Pro drench, avoid overwatering." },
      { name: "Purple Blotch (Onion)", symptom: "Purple lesions on leaves", solution: "Disease Guard Plus preventive sprays." },
    ],
    schedule: [
      { stage: "Nursery", action: "Microbial drench, healthy seedling care" },
      { stage: "Transplant", action: "Soil Charger Pro, root establishment" },
      { stage: "Vegetative", action: "Balanced nutrition, pest monitoring" },
      { stage: "Fruiting", action: "Flower Booster Gold, disease control" },
    ],
    videos: ["ki6FjEK0sbI", "zklOTD77xno"],
    calendar: [
      { month: "June", activity: "Kharif nursery sowing" },
      { month: "July", activity: "Transplanting" },
      { month: "September", activity: "Flowering & fruiting" },
      { month: "November", activity: "Harvest" },
    ],
  },
];

export type SuccessStory = {
  slug: string;
  farmer: string;
  location: string;
  crop: string;
  emoji: string;
  before: { yield: string; soil: string; cost: string };
  after: { yield: string; soil: string; cost: string };
  quote: string;
  videoId: string;
};

export const successStories: SuccessStory[] = [
  {
    slug: "sandeep-patil-pomegranate",
    farmer: "Sandeep Patil",
    location: "Sangli, Maharashtra",
    crop: "Pomegranate",
    emoji: "🍎",
    before: { yield: "8 ton/acre", soil: "Hard, low organic carbon", cost: "₹1.2L chemicals" },
    after: { yield: "14 ton/acre", soil: "Soft, living soil", cost: "₹70K (vedic)" },
    quote: "SCT वैदिक तंत्रज्ञानामुळे माझ्या डाळिंबाचे उत्पादन जवळपास दुप्पट झाले आणि खर्च कमी झाला.",
    videoId: "JxZMz_q5skQ",
  },
  {
    slug: "vishal-kale-grapes",
    farmer: "Vishal Kale",
    location: "Nashik, Maharashtra",
    crop: "Grapes",
    emoji: "🍇",
    before: { yield: "10 ton/acre", soil: "Salt build-up", cost: "High spray cost" },
    after: { yield: "15 ton/acre", soil: "Balanced, healthy", cost: "30% lower" },
    quote: "रेसिड्यू-फ्री द्राक्ष उत्पादन शक्य झाले, निर्यातीसाठी चांगला दर मिळाला.",
    videoId: "9c1-nuhU480",
  },
  {
    slug: "amit-jadhav-sugarcane",
    farmer: "Amit Jadhav",
    location: "Kolhapur, Maharashtra",
    crop: "Sugarcane",
    emoji: "🎋",
    before: { yield: "45 ton/acre", soil: "Compacted", cost: "High fertilizer" },
    after: { yield: "62 ton/acre", soil: "Porous, fertile", cost: "Reduced" },
    quote: "मातीचे आरोग्य सुधारले आणि ऊसाचे वजन वाढले.",
    videoId: "zro6zfbzm-M",
  },
];

export type Video = {
  id: string;
  /** English gloss/summary */
  title: string;
  /** Original Marathi title from the channel */
  titleMr: string;
  category: string;
  views: string;
  short?: boolean;
};

/**
 * Real videos from the official channel:
 * Soil charger technology Vedic (SCTवैदीक) — youtube.com/@SOILCHARGERTECHNOLOGYOFFICIAL
 */
export const videos: Video[] = [
  {
    id: "9c1-nuhU480",
    title: "Fed up with chemicals: export-quality banana after uprooting grapes",
    titleMr: "केमिकलला वैतागून 7एकर द्राक्षबाग तोडली अन व्यापाऱ्यांना वेड लावणारी केळीची एक्स्पोर्ट क्वालिटी पिकवली",
    category: "Grapes & Fruits",
    views: "1.2K",
  },
  {
    id: "zro6zfbzm-M",
    title: "Organic carbon 0.30 → 0.95: a young farmer's banana feat",
    titleMr: "0.30 सेंद्रीय कर्ब 0.95⬆️ तरुणाचा केळीत भीमपराक्रम — सव्वा एकरात 140 बॅग कृषी अमृत",
    category: "Soil & Organic",
    views: "3.2K",
  },
  {
    id: "ki6FjEK0sbI",
    title: "SCT Vedic pumpkin: 5kg in 70 days — failed hail plot turns super success",
    titleMr: "SCT वैदिक डांगर (गंगाफळ) 70 दिवसांत 5 किलो — गारपीटीत फेल गेलेला प्लॉट झाला सुपर सक्सेस",
    category: "Vegetables",
    views: "1.7K",
  },
  {
    id: "zklOTD77xno",
    title: "SCT Vedic brinjal & chilli: premium price, 500kg daily harvest",
    titleMr: "SCT वैदिक वांगी 40₹ किलो, वाया गेलेली मिरची देते रोज 500 किलो तोडा",
    category: "Vegetables",
    views: "5.2K",
  },
  {
    id: "JxZMz_q5skQ",
    title: "3rd year of SCT Vedic on Pune IT-park land — 'grow, don't sell your farm' (Ram Sir)",
    titleMr: "पुण्यात आयटी पार्क जमिनीत SCT वैदिकचे 3रे वर्ष — शेती विकून नाही, पिकवून मोठे व्हा!! राम सर",
    category: "Farmer Training",
    views: "3.5K",
  },
  {
    id: "IKEeUbb-jso",
    title: "Amrut Jal: a herbal fence against wilt, rot & blight — ₹6300/acre",
    titleMr: "सर्व पिकांतील मर, गळकूज, करपा, सड रोगांना कुंपण घालणारी जडीबुटी अमृत💧जल — एकरी खर्च 6300₹",
    category: "Crop Protection",
    views: "2.9K",
    short: true,
  },
  {
    id: "9mRcaZWOeAA",
    title: "Q&A: Managing wilt & rot in ginger and turmeric",
    titleMr: "प्रश्न- आले व हळद पिकाला मर व सड रोगाची समस्या येते, काय करावे⁉️",
    category: "Crop Protection",
    views: "2.7K",
    short: true,
  },
  {
    id: "7fGO8aa21Ko",
    title: "Q&A: Weed control when starting SCT Vedic for the first time",
    titleMr: "प्रश्न- पहिल्यांदा SCT वैदीक वापरताना तण नियंत्रण कसे करावे⁉️",
    category: "Crop Protection",
    views: "12.7K",
    short: true,
  },
  {
    id: "ZJoaajFIAEY",
    title: "Q&A: Crop fertilizer management in drought conditions",
    titleMr: "प्रश्न - दुष्काळी परिस्थितीत पिकांचे खत व्यवस्थापन कसे करावे⁉️",
    category: "Farmer Training",
    views: "6.9K",
    short: true,
  },
  {
    id: "4EKyVV6Qwfw",
    title: "Experiment on a small plot yourself first — a life lesson",
    titleMr: "लोकांच्या झेंड्यावर पंढरपूर करण्याऐवजी स्वतः थोड्यावर प्रयोग करून पहा — आयुष्याचा धडा मिळतो",
    category: "Farmer Training",
    views: "7.3K",
    short: true,
  },
  {
    id: "k2yDF1itJws",
    title: "Daughter brings prosperity through modern farming",
    titleMr: "नोकरदार बापाने शेतकरी जावई पसंत केला — मुलीने आधुनिक शेतीतून श्रीमंती खेचून आणली",
    category: "Farmer Training",
    views: "6.9K",
    short: true,
  },
  {
    id: "Nn8i2VwZEu8",
    title: "Milk Charger restarts milk for an 80-year-old's cow",
    titleMr: "80 वर्षांच्या आईची बंद दूध-भाकरी मिल्क चार्जरने पुन्हा सुरू",
    category: "Dairy & Livestock",
    views: "16K",
    short: true,
  },
  {
    id: "egoOR383NVA",
    title: "Q&A: How Milk Charger boosts milk & breeding",
    titleMr: "प्रश्न- मिल्क चार्जर वापरल्यानंतर गायी-म्हशी गाभण कशा राहतात⁉️ दूध कसे वाढते⁉️",
    category: "Dairy & Livestock",
    views: "5.5K",
    short: true,
  },
  {
    id: "UTwpsKmYR5k",
    title: "The trick to stop goat-rearing mortality (any breed)",
    titleMr: "शेळी🐐पालनातील मरतूक थांबवण्याची युक्ती सापडली, मग जात कोणतीही असो",
    category: "Dairy & Livestock",
    views: "3.5K",
    short: true,
  },
  {
    id: "KtnUwLVEuYA",
    title: "Cow saved after the final ₹25,000 vet bill — a rebirth",
    titleMr: "डॉक्टरांचे शेवटचे 25,000 चे मेडिकल बिल भरले, मरायला टेकलेल्या गायीला पुनर्जन्म",
    category: "Dairy & Livestock",
    views: "1.9K",
    short: true,
  },
];

export const videoCategories = [
  "All",
  "Grapes & Fruits",
  "Vegetables",
  "Soil & Organic",
  "Crop Protection",
  "Farmer Training",
  "Dairy & Livestock",
];

export type BlogPost = {
  slug: string;
  title: string;
  titleMr: string;
  excerpt: string;
  category: string;
  crop: string;
  season: string;
  readMins: number;
  date: string;
  emoji: string;
  body: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "build-living-soil",
    title: "How to Build Living Soil the Vedic Way",
    titleMr: "वैदिक पद्धतीने जिवंत माती कशी तयार करावी",
    excerpt: "Soil is not dirt — it is a living ecosystem. Learn the vedic principles to rebuild soil biology.",
    category: "Soil Health",
    crop: "All",
    season: "All",
    readMins: 6,
    date: "2026-05-20",
    emoji: "🌱",
    body: [
      "Healthy soil is the foundation of profitable farming. Decades of chemical use have left many farms with compacted, lifeless soil.",
      "The vedic approach focuses on feeding soil microbes with organic carbon, microbial inoculants and minimal disturbance.",
      "Start with a microbial base treatment, add organic matter, and reduce harsh chemicals gradually. Within one season you will notice softer soil and stronger roots.",
    ],
  },
  {
    slug: "pomegranate-telya-control",
    title: "Controlling Pomegranate Bacterial Blight (Telya)",
    titleMr: "डाळिंबावरील तेल्या रोग नियंत्रण",
    excerpt: "A practical, residue-free protocol to manage the dreaded telya disease in pomegranate.",
    category: "Crop Diseases",
    crop: "Pomegranate",
    season: "Monsoon",
    readMins: 8,
    date: "2026-06-02",
    emoji: "🍎",
    body: [
      "Bacterial blight, locally called telya, is the most feared disease in pomegranate cultivation.",
      "Prevention is far more effective than cure. Maintain orchard hygiene, prune infected parts and avoid overhead irrigation.",
      "Use a preventive vedic spray schedule and strengthen plant immunity through balanced nutrition.",
    ],
  },
  {
    slug: "water-saving-drip",
    title: "Save 40% Water with Smart Drip Scheduling",
    titleMr: "स्मार्ट ड्रिपने ४०% पाणी बचत",
    excerpt: "Right scheduling and clean drip lines can dramatically cut water use without hurting yield.",
    category: "Water Management",
    crop: "All",
    season: "Summer",
    readMins: 5,
    date: "2026-04-15",
    emoji: "💧",
    body: [
      "Water is becoming the most precious input in agriculture.",
      "Schedule irrigation based on crop stage and weather, not habit.",
      "Keep drip lines clean to ensure uniform distribution and avoid wastage.",
    ],
  },
  {
    slug: "natural-farming-intro",
    title: "Getting Started with Natural Farming",
    titleMr: "नैसर्गिक शेतीची सुरुवात",
    excerpt: "A beginner-friendly roadmap to transition from chemical to natural farming profitably.",
    category: "Natural Farming",
    crop: "All",
    season: "All",
    readMins: 7,
    date: "2026-03-28",
    emoji: "🌾",
    body: [
      "Transitioning to natural farming is a journey, not a switch.",
      "Begin on a small plot, build soil health, and document results.",
      "Combine traditional vedic wisdom with modern monitoring for the best outcomes.",
    ],
  },
];

export const blogFilters = {
  crops: ["All", "Pomegranate", "Grapes", "Sugarcane", "Vegetables"],
  seasons: ["All", "Summer", "Monsoon", "Winter"],
  categories: ["Organic Farming", "Soil Health", "Crop Diseases", "Water Management", "Natural Farming"],
};

export type Course = {
  slug: string;
  title: string;
  titleMr: string;
  level: string;
  lessons: number;
  duration: string;
  price: number;
  emoji: string;
  description: string;
  certificate: boolean;
};

export const courses: Course[] = [
  {
    slug: "natural-farming-masterclass",
    title: "Natural Farming Masterclass",
    titleMr: "नैसर्गिक शेती मास्टरक्लास",
    level: "Beginner",
    lessons: 24,
    duration: "6 weeks",
    price: 1499,
    emoji: "🌾",
    description: "Complete foundation in vedic natural farming — soil, inputs, planning & economics.",
    certificate: true,
  },
  {
    slug: "pomegranate-pro",
    title: "Pomegranate Farming Pro",
    titleMr: "डाळिंब शेती प्रो",
    level: "Intermediate",
    lessons: 18,
    duration: "4 weeks",
    price: 1999,
    emoji: "🍎",
    description: "Bahar management, disease control and high-value pomegranate production.",
    certificate: true,
  },
  {
    slug: "grape-export-quality",
    title: "Grape Export Quality Production",
    titleMr: "निर्यातक्षम द्राक्ष उत्पादन",
    level: "Advanced",
    lessons: 20,
    duration: "5 weeks",
    price: 2499,
    emoji: "🍇",
    description: "Residue-free, export-grade grape cultivation from pruning to packing.",
    certificate: true,
  },
];

export type EventItem = {
  slug: string;
  title: string;
  titleMr: string;
  type: "Workshop" | "Field Visit" | "Seminar" | "Webinar";
  date: string;
  location: string;
  seats: number;
  emoji: string;
  description: string;
};

export const events: EventItem[] = [
  {
    slug: "pomegranate-field-day-sangli",
    title: "Pomegranate Field Day",
    titleMr: "डाळिंब शेती दिन",
    type: "Field Visit",
    date: "2026-07-12",
    location: "Sangli, Maharashtra",
    seats: 120,
    emoji: "🍎",
    description: "Live demonstration of vedic pomegranate management on a model farm.",
  },
  {
    slug: "soil-health-webinar",
    title: "Soil Health Online Webinar",
    titleMr: "माती आरोग्य वेबिनार",
    type: "Webinar",
    date: "2026-07-20",
    location: "Online (Zoom)",
    seats: 1000,
    emoji: "🌱",
    description: "Free webinar on rebuilding living soil with Ram Sir.",
  },
  {
    slug: "natural-farming-workshop-pune",
    title: "Natural Farming Workshop",
    titleMr: "नैसर्गिक शेती कार्यशाळा",
    type: "Workshop",
    date: "2026-08-03",
    location: "Pune, Maharashtra",
    seats: 80,
    emoji: "🌾",
    description: "Hands-on two-day workshop covering inputs preparation and planning.",
  },
];

/** A shared photo on a forum message. `src` may be an emoji placeholder or a real URL. */
export type ForumPhoto = { emoji?: string; src?: string; caption?: string };

/** A file attachment on a forum message. */
export type ForumFile = { name: string; size: string; kind: "pdf" | "doc" | "image" | "other" };

export type ForumMessage = {
  id: string;
  author: string;
  /** true when the message is from the SCT Vedic expert team */
  expert?: boolean;
  time: string;
  text: string;
  photos?: ForumPhoto[];
  files?: ForumFile[];
};

export type ForumThread = {
  slug: string;
  title: string;
  author: string;
  category: string;
  replies: number;
  views: number;
  lastActive: string;
  excerpt: string;
  messages: ForumMessage[];
};

export const forumCategories = ["Pomegranate", "Grapes", "Vegetables", "Organic Farming", "Soil Health"];

export const forumThreads: ForumThread[] = [
  {
    slug: "pomegranate-leaves-yellow",
    title: "डाळिंबाची पाने पिवळी का होत आहेत?",
    author: "Sandeep P.",
    category: "Pomegranate",
    replies: 12,
    views: 340,
    lastActive: "2 hours ago",
    excerpt: "गेल्या आठवड्यापासून पाने पिवळी होत आहेत. काय उपाय करावा?",
    messages: [
      {
        id: "m1",
        author: "Sandeep P.",
        time: "2 days ago",
        text: "गेल्या आठवड्यापासून माझ्या डाळिंबाची पाने पिवळी होत आहेत. खालची पाने जास्त पिवळी आहेत. सोबत फोटो जोडत आहे.",
        photos: [
          { emoji: "🍂", caption: "Yellowing lower leaves" },
          { emoji: "🍎", caption: "Affected plant" },
        ],
      },
      {
        id: "m2",
        author: "Ganesh M.",
        time: "1 day ago",
        text: "माझ्याकडेही असेच झाले होते. पाण्याचा निचरा तपासा — जास्त पाणी हे मुख्य कारण असू शकते.",
      },
      {
        id: "m3",
        author: "SCT Vedic Expert",
        expert: true,
        time: "20 hours ago",
        text: "खालची पाने पिवळी होणे म्हणजे बहुधा नत्राची कमतरता किंवा जास्त ओलावा. Soil Charger Pro ५ मिली/लिटर ड्रिपमधून द्या आणि निचरा सुधारा. खालील मार्गदर्शक PDF पहा.",
        files: [{ name: "Pomegranate-Nutrition-Guide.pdf", size: "1.2 MB", kind: "pdf" }],
      },
    ],
  },
  {
    slug: "grape-downy-mildew-rain",
    title: "Downy mildew after unseasonal rain — urgent help",
    author: "Vishal K.",
    category: "Grapes",
    replies: 8,
    views: 210,
    lastActive: "5 hours ago",
    excerpt: "Heavy dew and rain, seeing oil spots. What preventive spray to use?",
    messages: [
      {
        id: "m1",
        author: "Vishal K.",
        time: "1 day ago",
        text: "Heavy dew and unseasonal rain last night. Seeing oil spots on the upper side of leaves. Sharing a photo — is this downy mildew?",
        photos: [{ emoji: "🍇", caption: "Oil spots on leaves" }],
      },
      {
        id: "m2",
        author: "SCT Vedic Expert",
        expert: true,
        time: "18 hours ago",
        text: "Yes, this looks like early downy mildew. Improve canopy airflow and apply Disease Guard Plus 3 ml/L preventively. Avoid overhead irrigation. Field guide attached.",
        files: [{ name: "Grape-Downy-Mildew-SOP.pdf", size: "880 KB", kind: "pdf" }],
      },
    ],
  },
  {
    slug: "organic-tomato-pest",
    title: "Best organic spray for tomato fruit borer?",
    author: "Pooja D.",
    category: "Vegetables",
    replies: 15,
    views: 480,
    lastActive: "1 day ago",
    excerpt: "Looking for a residue-free option that actually works.",
    messages: [
      {
        id: "m1",
        author: "Pooja D.",
        time: "3 days ago",
        text: "Fruit borer is damaging my tomato crop. Looking for a residue-free organic option that actually works.",
        photos: [{ emoji: "🍅", caption: "Borer damage" }],
      },
      {
        id: "m2",
        author: "Amit J.",
        time: "2 days ago",
        text: "Vedic Neem Shield worked well for me. Spray in the evening for best results.",
      },
    ],
  },
  {
    slug: "soil-carbon-improve",
    title: "How long to improve soil organic carbon?",
    author: "Ganesh M.",
    category: "Soil Health",
    replies: 6,
    views: 150,
    lastActive: "2 days ago",
    excerpt: "Started microbial treatment 2 months ago. When will I see change?",
    messages: [
      {
        id: "m1",
        author: "Ganesh M.",
        time: "4 days ago",
        text: "Started a microbial treatment 2 months ago. When can I expect organic carbon to improve?",
      },
      {
        id: "m2",
        author: "SCT Vedic Expert",
        expert: true,
        time: "3 days ago",
        text: "With consistent microbial inputs and organic matter, you usually see softer soil and better root growth within one season. Measurable OC improvement takes 2-3 seasons.",
      },
    ],
  },
];

export function getThread(slug: string): ForumThread | undefined {
  return forumThreads.find((t) => t.slug === slug);
}
