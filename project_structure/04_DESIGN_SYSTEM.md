# Design System

## Visual Direction

Platforma premium, ishonchli va xalqaro savdo uchun mos ko‘rinishi kerak. Dizayn Alibaba’dan ilhomlangan bo‘lishi mumkin, lekin aynan copy qilinmasin.

## Color Tokens

Use Tailwind CSS classes.

### Primary

```text
Orange: primary CTA, main buttons, active tabs
Recommended Tailwind: orange-500 / orange-600
```

### Secondary

```text
Dark blue: headers, business/trust sections
Recommended Tailwind: slate-900 / blue-950
```

### Background

```text
Main: white
Soft sections: gray-50
Cards: white
Borders: gray-200
```

### Status Colors

```text
Success: green
Warning: amber
Info: blue
Error: red
```

## Typography

Use modern sans-serif font stack.

Recommended:

```css
font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
```

## Layout

### Desktop

- Max width: 1200px or 1280px
- Grid-based layout
- Product detail: 2-column layout
- Supplier card can be sticky on the right side

### Mobile

- Width optimized for 390px
- Single-column layout
- Horizontal scroll for categories and product cards
- Sticky bottom CTA for product page
- Compact header with icons

## Spacing

Use Tailwind spacing scale:

```text
Section vertical padding: py-12 / py-16
Card padding: p-4 / p-6
Grid gap: gap-4 / gap-6
```

## Card Style

Cards should use:

```text
bg-white
rounded-2xl
border border-gray-200
shadow-sm
hover:shadow-md
transition
```

## Buttons

### Primary Button

```text
Orange background
White text
Rounded-xl
Medium font
Hover darker orange
```

### Secondary Button

```text
White background
Border
Dark text
Hover gray background
```

### Ghost Button

```text
Transparent
Dark text
Hover gray background
```

## Badges

Use badges for:

- Verified Supplier
- Export Ready
- OEM/ODM
- Fast Response
- Custom Logo
- Custom Packaging
- Secure Payment
- Inspection Available

Badge style:

```text
rounded-full
text-xs
px-3
py-1
border
soft background
```

## Icons

Use Lucide React icons.

Recommended icons:

| Use case | Icon idea |
|---|---|
| Search | Search |
| Verified | ShieldCheck |
| Supplier | Factory |
| Product | Package |
| Payment | CreditCard |
| Delivery | Truck |
| Documents | FileText |
| Customs | ClipboardCheck |
| Chat | MessageCircle |
| RFQ | Send |
| Rating | Star |
| Location | MapPin |

## UX Rules

- CTA buttons must be visible without too much scrolling.
- Important trust signals must appear above the fold.
- Product price and MOQ must be clear.
- Supplier credibility must be visible on product pages.
- Customs workflow must be clearly presented as the unique feature.
- Forms must have clear labels and placeholder text.
- Mobile design must not feel like a squeezed desktop page.
