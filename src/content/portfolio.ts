export type CategoryId = "aviation" | "maritime" | "experiences-travel" | "intelligence" | "corporate-brand";
export type CategoryPath = "/portfolio/aviation" | "/portfolio/maritime" | "/portfolio/experiences-travel" | "/portfolio/intelligence" | "/portfolio/corporate-brand";
export interface PortfolioCategory { id: CategoryId; title: string; path: CategoryPath; intro: string }
export interface PortfolioAsset { domain: string; category: CategoryId; description: string; featured: boolean; tags?: readonly string[] }
export const categories: readonly PortfolioCategory[] = [
  {
    "id": "aviation",
    "title": "Aviation & Gateways",
    "path": "/portfolio/aviation",
    "intro": "Digital assets positioned around aviation, airport-related services, executive travel and potential future connectivity and infrastructure opportunities."
  },
  {
    "id": "maritime",
    "title": "Maritime",
    "path": "/portfolio/maritime",
    "intro": "Digital assets positioned around marinas, yacht services, maritime infrastructure, nautical services and coastal destinations."
  },
  {
    "id": "experiences-travel",
    "title": "Experiences & Travel",
    "path": "/portfolio/experiences-travel",
    "intro": "Digital assets associated with destination experiences, specialized travel and niche tourism concepts."
  },
  {
    "id": "intelligence",
    "title": "Intelligence",
    "path": "/portfolio/intelligence",
    "intro": "Digital assets with potential applications in research, analytics, business intelligence, market insights and strategic information services."
  },
  {
    "id": "corporate-brand",
    "title": "Corporate & Brand Assets",
    "path": "/portfolio/corporate-brand",
    "intro": "Corporate, brand and identity-related digital assets associated with business development, company positioning and professional identity."
  }
];
export const assets: readonly PortfolioAsset[] = [
  {
    "domain": "havanaprivateterminal.com",
    "category": "aviation",
    "description": "Digital asset positioned around the potential development of premium aviation arrivals, private terminal services and executive travel concepts.",
    "featured": true
  },
  {
    "domain": "varaderointernationalairport.com",
    "category": "aviation",
    "description": "Geographically specific digital asset associated with Varadero and airport-related commercial positioning.",
    "featured": false
  },
  {
    "domain": "havanainternationalairport.com",
    "category": "aviation",
    "description": "Geographically specific digital asset associated with Havana and airport-related commercial positioning.",
    "featured": false
  },
  {
    "domain": "havanajetcenter.com",
    "category": "aviation",
    "description": "Digital asset positioned around executive aviation services and potential aviation service infrastructure.",
    "featured": true
  },
  {
    "domain": "cubajetcenter.com",
    "category": "aviation",
    "description": "Digital asset positioned around aviation services and executive aviation-related commercial opportunities in Cuba.",
    "featured": false
  },
  {
    "domain": "havanaprivatejet.com",
    "category": "aviation",
    "description": "Digital asset associated with Havana-focused private aviation and premium travel concepts.",
    "featured": false
  },
  {
    "domain": "cubaprivatejet.com",
    "category": "aviation",
    "description": "Digital asset associated with Cuba-focused private aviation and premium travel concepts.",
    "featured": false
  },
  {
    "domain": "cienfuegosmarina.com",
    "category": "maritime",
    "description": "Destination-specific digital asset positioned around marina-related infrastructure, maritime services and coastal commercial opportunities.",
    "featured": true
  },
  {
    "domain": "cubayachtservices.com",
    "category": "maritime",
    "description": "Digital asset associated with yacht support, maritime services, provisioning and nautical business concepts.",
    "featured": true
  },
  {
    "domain": "cubaluxuryyacht.com",
    "category": "maritime",
    "description": "Digital asset associated with premium yacht experiences, luxury nautical services and related commercial concepts.",
    "featured": false
  },
  {
    "domain": "cubaluxuryyachts.com",
    "category": "maritime",
    "description": "Digital asset associated with luxury yachts, premium nautical experiences and potential yacht-related commercial services.",
    "featured": false
  },
  {
    "domain": "marialagordadiving.com",
    "category": "experiences-travel",
    "description": "Destination-specific digital asset associated with diving experiences and marine tourism around María La Gorda.",
    "featured": false
  },
  {
    "domain": "unforgettablecuba.com",
    "category": "experiences-travel",
    "description": "Brandable digital asset associated with destination travel, experiences and Cuba-focused tourism concepts.",
    "featured": false
  },
  {
    "domain": "cubacigarexperience.com",
    "category": "experiences-travel",
    "description": "Digital asset associated with specialized tobacco-related cultural and tourism experiences.",
    "featured": false
  },
  {
    "domain": "cubaanalytics.com",
    "category": "intelligence",
    "description": "Brandable digital asset with potential applications in analytics, research, data intelligence and Cuba-focused business information.",
    "featured": true
  },
  {
    "domain": "havanainsights.com",
    "category": "intelligence",
    "description": "Digital asset with potential applications in research, market intelligence, strategic insights and business analysis.",
    "featured": true
  },
  {
    "domain": "pradostrategies.com",
    "category": "corporate-brand",
    "description": "Corporate digital asset representing the Prado Strategies holding company and portfolio.",
    "featured": false
  },
  {
    "domain": "royalpalmelite.com",
    "category": "corporate-brand",
    "description": "Brand asset associated with Royal Palm Elite Services.",
    "featured": false
  },
  {
    "domain": "hernandezl.com",
    "category": "corporate-brand",
    "description": "Personal and professional brand-oriented digital asset.",
    "featured": false
  }
];
export const featuredAssets = assets.filter((asset) => asset.featured);
export function assetsInCategory(category: CategoryId) { return assets.filter((asset) => asset.category === category); }
export function getCategory(id: CategoryId) { const category = categories.find((item) => item.id === id); if (!category) throw new Error(`Unknown category: ${id}`); return category; }
