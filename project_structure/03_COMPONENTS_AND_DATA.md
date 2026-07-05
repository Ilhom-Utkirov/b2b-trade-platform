# Components and Data Specification

## Component List

### Layout Components

| Component | Responsibility |
|---|---|
| Header | Main navigation and search |
| Footer | Footer links and company info |
| PageContainer | Consistent max-width and spacing |
| SectionHeader | Reusable title/subtitle block |
| StickyActionBar | Mobile/desktop CTA bar |

### Homepage Components

| Component | Responsibility |
|---|---|
| HeroSearch | Search tabs, hero title, CTA |
| TrustBar | Trust cards |
| FeaturedSelections | Discovery cards |
| CategoryGrid | Category icons and names |
| ManufacturerCard | Verified factory card |
| ProductCard | Product preview card |
| CustomsAutomation | Trade document automation block |
| HowItWorks | Step-by-step workflow |
| BuyerProtection | Protection cards |
| SupplierCTA | Supplier onboarding CTA |

### Product Detail Components

| Component | Responsibility |
|---|---|
| Breadcrumb | Category path |
| ProductGallery | Images and thumbnails |
| ProductInfo | Product title, price, MOQ, options |
| PriceTiers | Bulk pricing |
| SupplierCard | Supplier summary |
| SpecificationTable | Product specs |
| ProductDescription | Long description |
| CustomizationOptions | OEM/ODM options |
| ProductTabs | Interactive content tabs |
| Reviews | Buyer feedback |
| FAQ | Frequently asked questions |
| SimilarProducts | Product recommendations |

### Supplier Profile Components

| Component | Responsibility |
|---|---|
| SupplierHero | Banner, logo, badges |
| SupplierStats | Company stats |
| TrustBadges | Verification signals |
| SupplierTabs | Profile tabs |
| FactoryOverview | Company and factory info |
| ContactSupplierForm | Inquiry form |

### RFQ and Customs Components

| Component | Responsibility |
|---|---|
| InquiryForm | RFQ form |
| RFQHelpCard | RFQ explanation |
| DocumentChecklist | Required document list |
| WorkflowTimeline | Order workflow progress |
| DocumentCard | Document generation/upload card |
| HSCodeSupport | HS code placeholder |
| LogisticsTracker | Logistics status |

---

# Mock Data Models

## Product

```ts
export type Product = {
  id: string;
  name: string;
  category: string;
  priceMin: number;
  priceMax: number;
  currency: "USD";
  unit: string;
  moq: number;
  supplierId: string;
  supplierName: string;
  supplierCountry: string;
  images: string[];
  tags: string[];
  rating: number;
  responseTime: string;
  isExportReady: boolean;
  specs: Record<string, string>;
};
```

## Supplier

```ts
export type Supplier = {
  id: string;
  name: string;
  location: string;
  country: string;
  city: string;
  logo: string;
  banner: string;
  verified: boolean;
  manufacturer: boolean;
  yearsOnPlatform: number;
  staffCount: string;
  factoryArea: string;
  responseTime: string;
  rating: number;
  onTimeDelivery: string;
  reorderRate: string;
  mainProducts: string[];
  trustBadges: string[];
};
```

## Category

```ts
export type Category = {
  id: string;
  name: string;
  icon: string;
  description: string;
};
```

## Trade Document

```ts
export type TradeDocument = {
  id: string;
  name: string;
  description: string;
  status: "Not started" | "Draft" | "Waiting approval" | "Completed";
  actionLabel: "Generate" | "Upload" | "Review";
};
```

## Review

```ts
export type Review = {
  id: string;
  buyerName: string;
  country: string;
  rating: number;
  comment: string;
  verifiedPurchase: boolean;
  date: string;
};
```

---

# Required Dummy Data

## Product Example

```ts
{
  id: "prod-rocking-chair-001",
  name: "Cream Rocking Chair Lazy Recliner Home Leisure Single Sofa",
  category: "Home Furniture / Living Room Chairs",
  priceMin: 16,
  priceMax: 59,
  currency: "USD",
  unit: "piece",
  moq: 2,
  supplierId: "sup-syj-furniture",
  supplierName: "SYJ Home Furniture Manufacturing",
  supplierCountry: "China",
  images: [
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7",
    "https://images.unsplash.com/photo-1555041469-a586c61ea9bc",
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
  ],
  tags: ["Verified Supplier", "Export Ready", "Customizable", "Fast Response"],
  rating: 4.6,
  responseTime: "≤3h",
  isExportReady: true,
  specs: {
    "Model number": "J174",
    "Brand name": "SYJ",
    "Product type": "Rocking chair / lazy recliner",
    "Style": "Modern / cloud style",
    "Usage": "Living room, balcony, bedroom",
    "Filling material": "Polypropylene cotton",
    "Upholstery": "Extra soft fabric",
    "Item shape": "Curve",
    "Frame": "Metal frame",
    "Base": "Wooden rocking base",
    "Color": "Cream",
    "Warranty": "1 year",
    "MOQ": "2 pieces",
    "Custom logo": "Available",
    "Custom packaging": "Available",
    "OEM/ODM": "Available"
  }
}
```

## Supplier Example

```ts
{
  id: "sup-pakey",
  name: "Pakey Infant & Child Products",
  location: "Guangdong, China",
  country: "China",
  city: "Guangdong",
  verified: true,
  manufacturer: true,
  yearsOnPlatform: 3,
  staffCount: "100+",
  factoryArea: "4,600+ m²",
  responseTime: "≤3h",
  rating: 4.6,
  onTimeDelivery: "83.8%",
  reorderRate: "30%",
  mainProducts: [
    "Baby Bed Guardrails",
    "Baby Safety Gates",
    "Baby Playpens"
  ],
  trustBadges: [
    "Factory Inspection Reports",
    "Verified Production Lines",
    "Assessed Videos",
    "Panoramic Pictures",
    "Finished Product Inspection",
    "Raw Material Traceability"
  ]
}
```
