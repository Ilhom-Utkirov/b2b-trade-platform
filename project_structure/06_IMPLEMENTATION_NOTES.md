# Implementation Notes for Agent

## Suggested Project Structure

```text
b2b-trade-platform/
  package.json
  index.html
  vite.config.ts
  tailwind.config.js
  postcss.config.js
  src/
    main.tsx
    App.tsx
    index.css
    routes/
      AppRoutes.tsx
    pages/
      HomePage.tsx
      ProductDetailPage.tsx
      SupplierProfilePage.tsx
      RFQPage.tsx
      CustomsWorkflowPage.tsx
      BuyerCenterPage.tsx
    components/
      layout/
        Header.tsx
        Footer.tsx
        PageContainer.tsx
        SectionHeader.tsx
      marketplace/
        HeroSearch.tsx
        TrustBar.tsx
        FeaturedSelections.tsx
        CategoryGrid.tsx
        ManufacturerCard.tsx
        ProductCard.tsx
        SupplierCTA.tsx
      product/
        ProductGallery.tsx
        ProductInfo.tsx
        PriceTiers.tsx
        SupplierCard.tsx
        SpecificationTable.tsx
        ProductTabs.tsx
        Reviews.tsx
        FAQ.tsx
        StickyActionBar.tsx
      supplier/
        SupplierHero.tsx
        SupplierStats.tsx
        TrustBadges.tsx
        FactoryOverview.tsx
        ContactSupplierForm.tsx
      trade/
        CustomsAutomation.tsx
        DocumentChecklist.tsx
        DocumentCard.tsx
        WorkflowTimeline.tsx
        LogisticsTracker.tsx
      forms/
        InquiryForm.tsx
    data/
      products.ts
      suppliers.ts
      categories.ts
      documents.ts
      reviews.ts
    types/
      index.ts
```

## Routes

```text
/                         → HomePage
/product/rocking-chair    → ProductDetailPage
/supplier/pakey           → SupplierProfilePage
/rfq                      → RFQPage
/customs-workflow         → CustomsWorkflowPage
/buyer-center             → BuyerCenterPage
```

## Interaction Rules

### Search Tabs

Search tab click should change active tab visually. Actual search backend is not required.

### Product Gallery

Thumbnail click should update main image.

### Product Tabs

Clicking tabs should change displayed section content.

### RFQ Form

Submit should show mock success alert/card.

### Customs Workflow

Document card buttons can change local state:

```text
Not started → Draft → Waiting approval → Completed
```

## Image Source

Use safe placeholder images from Unsplash or local placeholders. Do not hotlink Alibaba images.

Example image categories:

- Furniture chair
- Factory
- Warehouse
- Baby safety products
- Packaging
- Machinery

## Important Differentiator

The UI must repeatedly communicate that this platform is not only a marketplace. It is also a trade operations tool.

Use phrases like:

- “Generate trade documents”
- “Manage export/import workflow”
- “Buyer-supplier document approval”
- “Customs document support”
- “Start customs workflow”
