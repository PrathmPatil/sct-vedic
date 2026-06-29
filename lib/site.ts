export const site = {
  name: "SCT Vedic",
  fullName: "SCT Vedic Agriculture",
  tagline: "शाश्वत व समृद्ध शेतकरी – SCT वैदिक सोबत",
  taglineEn: "Permanent & Prosperous Farmers through Natural & Vedic Agriculture",
  banner:
    "कृषीक्षेत्रात वैदिक हरीतक्रांती घडवणारे आधुनिक आयुर्वेदिक तंत्रज्ञान",
  mission:
    "To provide modern Ayurvedic and Vedic agricultural technology that improves soil health, crop productivity, and farmer profitability while reducing dependency on harmful chemicals.",
  founder: "Ram Sir",
  since: 2011,
  phones: ["9881798028", "7972732526"],
  whatsapp: "919881798028",
  email: "contact@sctvedic.in",
  address: "SCT Vedic Agriculture, Maharashtra, India",
  youtube: {
    handle: "@SOILCHARGERTECHNOLOGYOFFICIAL",
    channelId: "UCbU4qMJ9OJ4AbSWxBbgOjtQ",
    url: "https://www.youtube.com/@SOILCHARGERTECHNOLOGYOFFICIAL",
    subscribers: "277K+",
    videos: "7000+",
    views: "83M+",
  },
  social: {
    youtube: "https://www.youtube.com/@SOILCHARGERTECHNOLOGYOFFICIAL",
    instagram: "https://instagram.com/sctvedic",
    facebook: "https://facebook.com/sctvedic",
  },
} as const;

export const stats = [
  { value: "277K+", labelMr: "यूट्यूब सबस्क्रायबर्स", labelEn: "YouTube Subscribers" },
  { value: "7000+", labelMr: "शैक्षणिक व्हिडिओ", labelEn: "Educational Videos" },
  { value: "83M+", labelMr: "एकूण व्ह्यूज", labelEn: "Total Views" },
  { value: "50,000+", labelMr: "लाभार्थी शेतकरी", labelEn: "Farmers Benefited" },
] as const;

export type NavItem = {
  label: string;
  labelMr?: string;
  href: string;
  children?: { label: string; href: string }[];
};

export const nav: NavItem[] = [
  { label: "Home", labelMr: "मुख्यपृष्ठ", href: "/" },
  { label: "About", labelMr: "आमच्याबद्दल", href: "/about" },
  {
    label: "Products",
    labelMr: "उत्पादने",
    href: "/products",
    children: [
      { label: "Soil Health", href: "/products?category=soil-health" },
      { label: "Crop Protection", href: "/products?category=crop-protection" },
      { label: "Growth Enhancers", href: "/products?category=growth-enhancers" },
      { label: "Water Management", href: "/products?category=water-management" },
    ],
  },
  {
    label: "Crop Advisory",
    labelMr: "पीक सल्ला",
    href: "/advisory",
    children: [
      { label: "Pomegranate / डाळिंब", href: "/advisory/pomegranate" },
      { label: "Grapes / द्राक्ष", href: "/advisory/grapes" },
      { label: "Sugarcane / ऊस", href: "/advisory/sugarcane" },
      { label: "Vegetables / भाजीपाला", href: "/advisory/vegetables" },
    ],
  },
  { label: "AI Assistant", labelMr: "एआय सहाय्यक", href: "/ai-assistant" },
  {
    label: "Tools",
    labelMr: "साधने",
    href: "/tools",
    children: [
      { label: "Yield Calculator", href: "/tools/yield-calculator" },
      { label: "Fertilizer Calculator", href: "/tools/fertilizer-calculator" },
      { label: "Crop Calendar", href: "/tools/crop-calendar" },
      { label: "Weather Advisory", href: "/tools/weather" },
      { label: "Disease Detection", href: "/tools/disease-detection" },
      { label: "Soil Report Analyzer", href: "/tools/soil-report" },
    ],
  },
  {
    label: "Knowledge",
    labelMr: "ज्ञान",
    href: "/blog",
    children: [
      { label: "Blog", href: "/blog" },
      { label: "Video Library", href: "/videos" },
      { label: "Courses", href: "/courses" },
      { label: "Success Stories", href: "/success-stories" },
      { label: "Community", href: "/community" },
      { label: "Events", href: "/events" },
    ],
  },
  { label: "Dealers", labelMr: "विक्रेते", href: "/dealers" },
  { label: "Contact", labelMr: "संपर्क", href: "/contact" },
];

export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
