/* =====================================================================
   KARVON — B2B Export Marketplace (frontend MVP)
   =====================================================================
   Plain vanilla JavaScript, no frameworks, no build step.
   Open index.html in a browser and it works.

   HOW THIS FILE IS ORGANIZED (read top to bottom):
     1. TRANSLATIONS  — all UI text in English + Uzbek
     2. MOCK IMAGES   — small SVG images generated in code (no image files)
     3. MOCK DATABASE — arrays that mirror the future SQL tables
     4. PERSISTENCE   — localStorage save/load (replaced by backend later)
     5. API LAYER     — the ONLY place the Java engineer needs to touch
     6. RENDER HELPERS / VIEWS — turns data into HTML
     7. ROUTER        — hash-based navigation (#/home, #/product/3, ...)
     8. EVENTS & INIT — form handlers, language/role switching

   HOW TO CONNECT THE JAVA BACKEND:
   Every function inside the `api` object below has a comment with the
   matching REST endpoint. Replace the function body with a fetch() call,
   for example:

       async getCompanies(filters) {
         const res = await fetch("/api/companies?" + new URLSearchParams(filters));
         return res.json();
       }

   ...and then add `await` where the function is called. Nothing else in
   this file needs to change structurally.
   ===================================================================== */


/* =====================================================================
   1. TRANSLATIONS (i18n)
   To add another language: copy the "uz" block, translate the values,
   and add a button in index.html with data-lang="xx".
   ===================================================================== */

const I18N = {
  en: {
    brandTagline: "B2B Export Marketplace",
    navHome: "Home", navCompanies: "Companies", navProducts: "Products",
    navDashboard: "Vendor Dashboard", navAdmin: "Admin",
    viewAs: "View as", roleGuest: "Guest", roleBuyer: "Buyer", roleVendor: "Vendor", roleAdmin: "Admin",

    heroKicker: "Uzbekistan · Central Asia · Worldwide",
    heroTitle: "Where local exporters meet global buyers",
    heroSub: "Verified manufacturers, wholesale MOQ pricing and direct inquiries — one trade route from factory to your market.",
    searchPlaceholder: "Search products or companies...",
    searchBtn: "Search",
    forBuyers: "For Buyers",
    forBuyersText: "Compare suppliers, check MOQ price tiers and send inquiries directly.",
    browseSuppliers: "Browse suppliers",
    forExporters: "For Exporters",
    forExportersText: "Create a company mini-site and publish your product catalog.",
    openDashboard: "Open dashboard",
    statExporters: "Exporters", statProducts: "Products", statRegions: "Regions",

    categoriesTitle: "Browse by category",
    categoriesSub: "Main export categories on the platform.",
    topCompaniesTitle: "Top companies",
    topCompaniesSub: "Highest-rated exporters this month.",
    popularProductsTitle: "Popular products",
    popularProductsSub: "Wholesale products with MOQ and B2B price tiers.",
    viewAll: "View all",

    directoryTitle: "Company directory",
    directorySub: "Find registered exporters and manufacturers.",
    filterRegion: "Region", filterCategory: "Category", filterRating: "Rating",
    allRegions: "All regions", allCategories: "All categories", allRatings: "All ratings",
    noResults: "No results found. Try different filters.",

    productsTitle: "Products",
    productsSub: "Wholesale catalog from all exporters.",

    backToDirectory: "← Back to directory", back: "← Back",
    searchResultsFor: "Search results for",
    resultsProducts: "Products", resultsCompanies: "Companies",

    viewCompany: "View company", viewDetails: "View details",
    moqShort: "MOQ", seller: "Seller", region: "Region",
    sendInquiry: "Send inquiry",
    priceTiersTitle: "B2B price tiers",
    minQty: "Minimum quantity", unitPrice: "Unit price (USD)",
    contactTitle: "Contact",
    certificates: "Certificates & documents",
    gallery: "Company gallery",
    companyProducts: "Products from this company",
    tileCertificate: "Certificate", tileLicense: "License", tileExportDoc: "Export document", tileQuality: "Quality certificate",
    tileFactory: "Factory", tileOffice: "Office", tileProduction: "Production line", tileWarehouse: "Warehouse",
    statusApproved: "Approved", statusPending: "Pending moderation",

    dashboardTitle: "Vendor dashboard",
    dashboardSub: "Manage your company profile and product catalog.",
    vendorOnlyTitle: "This area is for exporters",
    vendorOnlyText: "Switch your role to “Vendor” to manage a company profile and products.",
    switchToVendor: "Switch to Vendor",
    companyProfileTitle: "Company profile",
    fCompanyName: "Company name",
    fDescription: "Description (English)", fDescriptionUz: "Description (Uzbek)",
    fRegion: "Region", fPhone: "Phone", fEmail: "Email", fWebsite: "Website", fAddress: "Address",
    saveCompany: "Save company",
    addProductTitle: "Add product", editProductTitle: "Edit product",
    fProductTitleEn: "Product title (English)", fProductTitleUz: "Product title (Uzbek)",
    fCategory: "Category", fMoq: "MOQ (min. order)", fUnit: "Unit",
    fPriceTiers: "B2B price tiers (USD per unit)",
    phMinQty: "Min qty", phPrice: "Price $",
    addProductBtn: "Add product", saveChanges: "Save changes", cancel: "Cancel",
    myProductsTitle: "My products",
    thProduct: "Product", thCategory: "Category", thMoq: "MOQ", thStatus: "Status", thActions: "Actions",
    thDate: "Date", thBuyer: "Buyer", thQty: "Qty", thMessage: "Message",
    inquiriesTitle: "Received inquiries", noInquiries: "No inquiries yet.",
    edit: "Edit", delete: "Delete",
    confirmDelete: "Delete this product?",
    companySaved: "Company profile saved.",
    productAdded: "Product added (status: pending moderation).",
    productUpdated: "Product updated.",
    productDeleted: "Product deleted.",

    adminTitle: "Admin panel",
    adminSub: "Placeholder — moderation tools arrive with the backend.",
    adminComingTitle: "Coming soon",
    adminComingText: "Company moderation, product approval and user management will be powered by the Java backend.",
    statCompanies: "Companies", statPendingProducts: "Pending products", statInquiries: "Inquiries", statUsers: "Users",

    inquiryTitle: "Send inquiry",
    fBuyerName: "Your name", fQuantity: "Quantity", fMessage: "Message",
    submitInquiry: "Submit inquiry",
    inquirySent: "Inquiry submitted successfully! The seller will contact you by email.",
    guestInquiryHint: "Switch your role to “Buyer” to send inquiries (top right corner).",

    footerText: "Frontend MVP — mock data only. Connect the Java backend to go live.",
    resetDemo: "Reset demo data",
    confirmReset: "Reset all demo data? Your local changes will be lost."
  },

  uz: {
    brandTagline: "B2B eksport platformasi",
    navHome: "Bosh sahifa", navCompanies: "Kompaniyalar", navProducts: "Mahsulotlar",
    navDashboard: "Sotuvchi paneli", navAdmin: "Admin",
    viewAs: "Rol", roleGuest: "Mehmon", roleBuyer: "Xaridor", roleVendor: "Sotuvchi", roleAdmin: "Admin",

    heroKicker: "O‘zbekiston · Markaziy Osiyo · Butun dunyo",
    heroTitle: "Mahalliy eksportchilar va xalqaro xaridorlar uchrashadigan joy",
    heroSub: "Tasdiqlangan ishlab chiqaruvchilar, ulgurji MOQ narxlari va to‘g‘ridan-to‘g‘ri so‘rovlar — zavoddan bozoringizgacha yagona savdo yo‘li.",
    searchPlaceholder: "Mahsulot yoki kompaniya qidiring...",
    searchBtn: "Qidirish",
    forBuyers: "Xaridorlar uchun",
    forBuyersText: "Yetkazib beruvchilarni solishtiring, MOQ narxlarini ko‘ring va to‘g‘ridan-to‘g‘ri so‘rov yuboring.",
    browseSuppliers: "Yetkazib beruvchilar",
    forExporters: "Eksportchilar uchun",
    forExportersText: "Kompaniya mini-saytini yarating va mahsulot katalogingizni joylashtiring.",
    openDashboard: "Panelni ochish",
    statExporters: "Eksportchilar", statProducts: "Mahsulotlar", statRegions: "Hududlar",

    categoriesTitle: "Toifalar bo‘yicha ko‘rish",
    categoriesSub: "Platformadagi asosiy eksport toifalari.",
    topCompaniesTitle: "Yetakchi kompaniyalar",
    topCompaniesSub: "Eng yuqori reytingga ega eksportchilar.",
    popularProductsTitle: "Ommabop mahsulotlar",
    popularProductsSub: "MOQ va B2B narxlari bilan ulgurji mahsulotlar.",
    viewAll: "Barchasi",

    directoryTitle: "Kompaniyalar katalogi",
    directorySub: "Ro‘yxatdan o‘tgan eksportchilar va ishlab chiqaruvchilar.",
    filterRegion: "Hudud", filterCategory: "Toifa", filterRating: "Reyting",
    allRegions: "Barcha hududlar", allCategories: "Barcha toifalar", allRatings: "Barcha reytinglar",
    noResults: "Hech narsa topilmadi. Boshqa filtrlarni sinab ko‘ring.",

    productsTitle: "Mahsulotlar",
    productsSub: "Barcha eksportchilarning ulgurji katalogi.",

    backToDirectory: "← Katalogga qaytish", back: "← Orqaga",
    searchResultsFor: "Qidiruv natijalari:",
    resultsProducts: "Mahsulotlar", resultsCompanies: "Kompaniyalar",

    viewCompany: "Kompaniyani ko‘rish", viewDetails: "Batafsil",
    moqShort: "MOQ", seller: "Sotuvchi", region: "Hudud",
    sendInquiry: "So‘rov yuborish",
    priceTiersTitle: "B2B narx darajalari",
    minQty: "Minimal miqdor", unitPrice: "Birlik narxi (USD)",
    contactTitle: "Aloqa",
    certificates: "Sertifikatlar va hujjatlar",
    gallery: "Kompaniya galereyasi",
    companyProducts: "Ushbu kompaniya mahsulotlari",
    tileCertificate: "Sertifikat", tileLicense: "Litsenziya", tileExportDoc: "Eksport hujjati", tileQuality: "Sifat sertifikati",
    tileFactory: "Zavod", tileOffice: "Ofis", tileProduction: "Ishlab chiqarish", tileWarehouse: "Ombor",
    statusApproved: "Tasdiqlangan", statusPending: "Moderatsiyada",

    dashboardTitle: "Sotuvchi paneli",
    dashboardSub: "Kompaniya profili va mahsulotlaringizni boshqaring.",
    vendorOnlyTitle: "Bu bo‘lim eksportchilar uchun",
    vendorOnlyText: "Kompaniya va mahsulotlarni boshqarish uchun rolni “Sotuvchi”ga o‘zgartiring.",
    switchToVendor: "Sotuvchi roliga o‘tish",
    companyProfileTitle: "Kompaniya profili",
    fCompanyName: "Kompaniya nomi",
    fDescription: "Tavsif (inglizcha)", fDescriptionUz: "Tavsif (o‘zbekcha)",
    fRegion: "Hudud", fPhone: "Telefon", fEmail: "Email", fWebsite: "Veb-sayt", fAddress: "Manzil",
    saveCompany: "Kompaniyani saqlash",
    addProductTitle: "Mahsulot qo‘shish", editProductTitle: "Mahsulotni tahrirlash",
    fProductTitleEn: "Mahsulot nomi (inglizcha)", fProductTitleUz: "Mahsulot nomi (o‘zbekcha)",
    fCategory: "Toifa", fMoq: "MOQ (minimal buyurtma)", fUnit: "O‘lchov birligi",
    fPriceTiers: "B2B narx darajalari (USD)",
    phMinQty: "Min. miqdor", phPrice: "Narx $",
    addProductBtn: "Mahsulot qo‘shish", saveChanges: "Saqlash", cancel: "Bekor qilish",
    myProductsTitle: "Mening mahsulotlarim",
    thProduct: "Mahsulot", thCategory: "Toifa", thMoq: "MOQ", thStatus: "Holat", thActions: "Amallar",
    thDate: "Sana", thBuyer: "Xaridor", thQty: "Miqdor", thMessage: "Xabar",
    inquiriesTitle: "Kelgan so‘rovlar", noInquiries: "Hozircha so‘rovlar yo‘q.",
    edit: "Tahrirlash", delete: "O‘chirish",
    confirmDelete: "Bu mahsulot o‘chirilsinmi?",
    companySaved: "Kompaniya profili saqlandi.",
    productAdded: "Mahsulot qo‘shildi (holati: moderatsiyada).",
    productUpdated: "Mahsulot yangilandi.",
    productDeleted: "Mahsulot o‘chirildi.",

    adminTitle: "Admin panel",
    adminSub: "Joy tutuvchi — moderatsiya vositalari backend bilan keladi.",
    adminComingTitle: "Tez kunda",
    adminComingText: "Kompaniya moderatsiyasi, mahsulotlarni tasdiqlash va foydalanuvchilarni boshqarish Java backend orqali ishlaydi.",
    statCompanies: "Kompaniyalar", statPendingProducts: "Kutilayotgan mahsulotlar", statInquiries: "So‘rovlar", statUsers: "Foydalanuvchilar",

    inquiryTitle: "So‘rov yuborish",
    fBuyerName: "Ismingiz", fQuantity: "Miqdor", fMessage: "Xabar",
    submitInquiry: "So‘rovni yuborish",
    inquirySent: "So‘rovingiz muvaffaqiyatli yuborildi! Sotuvchi siz bilan email orqali bog‘lanadi.",
    guestInquiryHint: "So‘rov yuborish uchun rolni “Xaridor”ga o‘zgartiring (yuqori o‘ng burchak).",

    footerText: "Frontend MVP — faqat namunaviy ma’lumotlar. Java backend ulangach ishga tushadi.",
    resetDemo: "Demo ma’lumotlarni tiklash",
    confirmReset: "Barcha demo ma’lumotlar tiklansinmi? Lokal o‘zgarishlaringiz yo‘qoladi."
  }
};

// App-wide state. TODO: Replace role/vendorCompanyId with real login (JWT from Java backend).
const state = {
  lang: localStorage.getItem("karvon_lang") || "en",
  role: localStorage.getItem("karvon_role") || "guest",
  vendorCompanyId: 1 // pretend the logged-in vendor owns company #1
};

// Translate a UI key in the current language.
function t(key) {
  return (I18N[state.lang] && I18N[state.lang][key]) || I18N.en[key] || key;
}

// Pick a localized column from a record, e.g. loc(product, "title")
// reads product.title_uz or product.title_en depending on current language.
function loc(record, field) {
  return record[field + "_" + state.lang] || record[field + "_en"] || "";
}


/* =====================================================================
   2. MOCK IMAGES
   Real projects store image files; this MVP generates small SVG images
   in code so everything works offline with zero asset files.
   When the backend is ready, image_path will simply become a URL like
   "/uploads/products/123.jpg" and these helpers can be deleted.
   ===================================================================== */

function svgUri(svg) {
  return "data:image/svg+xml," + encodeURIComponent(svg);
}

// Product photo placeholder: gradient + big emoji. `variant` (0..2) shifts
// the gradient so each product gets a small "gallery" of distinct images.
function makeProductImage(emoji, color1, color2, variant) {
  const dirs = [
    { x1: 0, y1: 0, x2: 1, y2: 1 },
    { x1: 1, y1: 0, x2: 0, y2: 1 },
    { x1: 0, y1: 1, x2: 1, y2: 0 }
  ];
  const d = dirs[variant % dirs.length];
  return svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480" viewBox="0 0 640 480">` +
    `<defs><linearGradient id="g" x1="${d.x1}" y1="${d.y1}" x2="${d.x2}" y2="${d.y2}">` +
    `<stop offset="0" stop-color="${color1}"/><stop offset="1" stop-color="${color2}"/>` +
    `</linearGradient></defs>` +
    `<rect width="640" height="480" fill="url(#g)"/>` +
    `<path d="M320 90 L550 240 L320 390 L90 240 Z" fill="none" stroke="#ffffff" stroke-opacity="0.15" stroke-width="3"/>` +
    `<text x="320" y="295" font-size="150" text-anchor="middle">${emoji}</text>` +
    `</svg>`
  );
}

// Company logo placeholder: rounded square with the first letter.
function makeLogo(letter, bgColor) {
  return svgUri(
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">` +
    `<rect width="120" height="120" rx="26" fill="${bgColor}"/>` +
    `<text x="60" y="80" font-size="58" font-family="Georgia, serif" font-weight="bold" fill="#ffffff" text-anchor="middle">${letter}</text>` +
    `</svg>`
  );
}

// One color pair per category, used for product images.
const CATEGORY_COLORS = {
  1: ["#a8552c", "#5e2f2f"], // textiles — terracotta
  2: ["#b07c1f", "#6b4a0e"], // food — amber
  3: ["#6d6a63", "#3a3833"], // construction — stone
  4: ["#5d7c3a", "#2f4a22"], // agriculture — field green
  5: ["#7c4a32", "#42261a"], // leather — brown
  6: ["#3f6e7d", "#1f3a44"]  // chemicals — steel blue
};


/* =====================================================================
   3. MOCK DATABASE
   These arrays mirror the future SQL tables one-to-one (same names,
   snake_case columns), so the Java engineer can map them directly to
   JPA entities. Localized text uses *_en / *_uz column pairs.
   ===================================================================== */

const DB = {

  // TABLE users (id, email, password, role)
  // NOTE: passwords are placeholders — NEVER store plaintext passwords in a real backend.
  users: [
    { id: 1, email: "buyer@example.com",  password: "<hashed>", role: "buyer" },
    { id: 2, email: "vendor@zarafshon.uz", password: "<hashed>", role: "vendor" },
    { id: 3, email: "admin@karvon.uz",    password: "<hashed>", role: "admin" }
  ],

  // TABLE categories (id, name, icon) + localized names
  categories: [
    { id: 1, name_en: "Textiles & Garments",      name_uz: "To‘qimachilik",          icon: "🧵", desc_en: "Yarn, fabrics, apparel",          desc_uz: "Ip, mato, kiyim" },
    { id: 2, name_en: "Food & Dried Fruits",      name_uz: "Oziq-ovqat va quruq meva", icon: "🍇", desc_en: "Raisins, apricots, nuts, juices", desc_uz: "Mayiz, turshak, yong‘oq, sharbat" },
    { id: 3, name_en: "Construction Materials",   name_uz: "Qurilish mollari",        icon: "🧱", desc_en: "Tiles, cement, plaster",          desc_uz: "Kafel, sement, suvoq" },
    { id: 4, name_en: "Agriculture",              name_uz: "Qishloq xo‘jaligi",       icon: "🌾", desc_en: "Fresh produce, seeds",            desc_uz: "Yangi mahsulot, urug‘lar" },
    { id: 5, name_en: "Leather & Footwear",       name_uz: "Charm va poyabzal",       icon: "🧥", desc_en: "Leather goods, shoes",            desc_uz: "Charm buyumlar, poyabzal" },
    { id: 6, name_en: "Chemicals & Fertilizers",  name_uz: "Kimyo va o‘g‘itlar",      icon: "⚗️", desc_en: "Fertilizers, industrial chems",   desc_uz: "O‘g‘itlar, sanoat kimyosi" }
  ],

  // TABLE companies (id, user_id, company_name, logo, banner, description,
  //                  address, phone, email, website, status)
  // + region/category_id/rating used by the directory filters.
  companies: [
    {
      id: 1, user_id: 2, company_name: "Zarafshon Textile LLC",
      logo: makeLogo("Z", "#a8552c"), banner: "",
      category_id: 1, region: "Tashkent", rating: 4.9, status: "approved",
      description_en: "Vertically integrated cotton mill producing combed yarn, knit fabric and ready-made garments. OEKO-TEX certified, exporting since 2009.",
      description_uz: "Taralgan ip, trikotaj mato va tayyor kiyim ishlab chiqaruvchi to‘liq siklli paxta korxonasi. OEKO-TEX sertifikatiga ega, 2009-yildan beri eksport qiladi.",
      address: "Yunusabad district, Tashkent, Uzbekistan",
      phone: "+998 71 200 11 22", email: "export@zarafshon.uz", website: "https://zarafshon.uz"
    },
    {
      id: 2, user_id: null, company_name: "Samarkand Golden Fruits",
      logo: makeLogo("S", "#b07c1f"), banner: "",
      category_id: 2, region: "Samarkand", rating: 4.8, status: "approved",
      description_en: "Family-owned processor of sun-dried raisins, apricots and walnut kernels. HACCP certified, shipping to 18 countries.",
      description_uz: "Quyoshda quritilgan mayiz, turshak va yong‘oq mag‘zini qayta ishlovchi oilaviy korxona. HACCP sertifikatiga ega, 18 davlatga yetkazib beradi.",
      address: "Registan street 14, Samarkand, Uzbekistan",
      phone: "+998 66 233 44 55", email: "sales@samgold.uz", website: "https://samgold.uz"
    },
    {
      id: 3, user_id: null, company_name: "Fergana Ceramics Group",
      logo: makeLogo("F", "#6d6a63"), banner: "",
      category_id: 3, region: "Fergana", rating: 4.5, status: "approved",
      description_en: "Manufacturer of glazed ceramic tiles and gypsum-based building mixes with 40,000 m² monthly capacity.",
      description_uz: "Oyiga 40 000 m² quvvatga ega sirlangan kafel va gips asosidagi qurilish aralashmalari ishlab chiqaruvchisi.",
      address: "Industrial zone 3, Fergana, Uzbekistan",
      phone: "+998 73 244 55 66", email: "info@ferceram.uz", website: "https://ferceram.uz"
    },
    {
      id: 4, user_id: null, company_name: "Bukhara Silk House",
      logo: makeLogo("B", "#7a3b5e"), banner: "",
      category_id: 1, region: "Bukhara", rating: 4.7, status: "approved",
      description_en: "Atelier producing handwoven adras and silk fabrics using traditional ikat techniques for fashion houses worldwide.",
      description_uz: "An’anaviy ikat texnikasida qo‘lda to‘qilgan adras va ipak matolarni dunyo moda uylari uchun ishlab chiqaruvchi ustaxona.",
      address: "Old city, Bukhara, Uzbekistan",
      phone: "+998 65 221 33 44", email: "hello@bukharasilk.uz", website: "https://bukharasilk.uz"
    },
    {
      id: 5, user_id: null, company_name: "Andijan AgroExport",
      logo: makeLogo("A", "#5d7c3a"), banner: "",
      category_id: 4, region: "Andijan", rating: 4.3, status: "approved",
      description_en: "Cooperative of 120 farms exporting fresh melons, stone fruit and vegetables with cold-chain logistics.",
      description_uz: "Sovuq zanjir logistikasi bilan yangi qovun, danakli meva va sabzavot eksport qiluvchi 120 fermer kooperativi.",
      address: "Bobur avenue 8, Andijan, Uzbekistan",
      phone: "+998 74 223 77 88", email: "trade@andijanagro.uz", website: "https://andijanagro.uz"
    },
    {
      id: 6, user_id: null, company_name: "Khorezm Leather Co.",
      logo: makeLogo("K", "#7c4a32"), banner: "",
      category_id: 5, region: "Khorezm", rating: 4.1, status: "approved",
      description_en: "Tannery and garment factory producing genuine leather jackets, bags and accessories for European brands.",
      description_uz: "Yevropa brendlari uchun tabiiy charm kurtkalar, sumkalar va aksessuarlar ishlab chiqaruvchi teri zavodi va fabrika.",
      address: "Urganch, Khorezm region, Uzbekistan",
      phone: "+998 62 224 66 77", email: "export@khorezmleather.uz", website: "https://khorezmleather.uz"
    },
    {
      id: 7, user_id: null, company_name: "Navoi ChemPlant",
      logo: makeLogo("N", "#3f6e7d"), banner: "",
      category_id: 6, region: "Navoi", rating: 4.4, status: "approved",
      description_en: "Producer of nitrogen fertilizers and industrial chemicals with rail access to all CIS markets.",
      description_uz: "Barcha MDH bozorlariga temir yo‘l orqali chiqish imkoniga ega azotli o‘g‘itlar va sanoat kimyosi ishlab chiqaruvchisi.",
      address: "Navoi industrial zone, Uzbekistan",
      phone: "+998 79 225 88 99", email: "sales@navoichem.uz", website: "https://navoichem.uz"
    },
    {
      id: 8, user_id: null, company_name: "Namangan Fruit Concentrates",
      logo: makeLogo("N", "#8a2f2f"), banner: "",
      category_id: 2, region: "Namangan", rating: 3.9, status: "approved",
      description_en: "Juice concentrate plant processing apples, cherries and pomegranates into 70 Brix concentrates in aseptic packaging.",
      description_uz: "Olma, gilos va anorni aseptik qadoqdagi 70 Brix konsentratlarga qayta ishlovchi sharbat zavodi.",
      address: "Namangan, Uzbekistan",
      phone: "+998 69 227 11 22", email: "office@namanganfruit.uz", website: "https://namanganfruit.uz"
    }
  ],

  // TABLE products (id, company_id, title, description, category, moq, status)
  // Units are localized too (pcs → dona).
  products: [
    {
      id: 1, company_id: 1, category_id: 1, status: "approved",
      title_en: "Combed Cotton Yarn Ne 30/1", title_uz: "Taralgan paxta ipi Ne 30/1",
      description_en: "Ring-spun combed yarn from premium Uzbek cotton. Consistent quality for knitting and weaving, USTER tested, export packing on cones.",
      description_uz: "Yuqori navli o‘zbek paxtasidan ring usulida yigirilgan taralgan ip. Trikotaj va to‘qish uchun barqaror sifat, USTER sinovidan o‘tgan.",
      moq: 5000, unit_en: "kg", unit_uz: "kg", emoji: "🧶"
    },
    {
      id: 2, company_id: 1, category_id: 1, status: "approved",
      title_en: "Cotton T-Shirts 180 gsm", title_uz: "Paxta futbolkalar (180 g/m²)",
      description_en: "Crew-neck T-shirts, 100% combed cotton 180 gsm. Custom colors, sizes S–3XL, private label and custom printing available.",
      description_uz: "100% taralgan paxtadan 180 g/m² futbolkalar. Turli ranglar, S–3XL o‘lchamlar, xususiy brend va bosma xizmatlari mavjud.",
      moq: 1000, unit_en: "pcs", unit_uz: "dona", emoji: "👕"
    },
    {
      id: 3, company_id: 4, category_id: 1, status: "approved",
      title_en: "Handwoven Adras Silk Fabric", title_uz: "Qo‘lda to‘qilgan adras matosi",
      description_en: "Traditional ikat-dyed adras, 50% silk 50% cotton, width 40 cm. Each batch is unique — ideal for fashion and interior brands.",
      description_uz: "An’anaviy ikat usulida bo‘yalgan adras, 50% ipak 50% paxta, eni 40 sm. Har bir partiya noyob — moda va interyer brendlari uchun.",
      moq: 300, unit_en: "m", unit_uz: "m", emoji: "🧣"
    },
    {
      id: 4, company_id: 2, category_id: 2, status: "approved",
      title_en: "Golden Sultana Raisins", title_uz: "“Sultoni” oltin mayiz",
      description_en: "Sun-dried golden sultanas, size jumbo, moisture max 15%. Packed in 10 kg cartons, full export documentation provided.",
      description_uz: "Quyoshda quritilgan yirik oltin mayiz, namligi maks. 15%. 10 kg karton qutilarda, to‘liq eksport hujjatlari bilan.",
      moq: 1000, unit_en: "kg", unit_uz: "kg", emoji: "🍇"
    },
    {
      id: 5, company_id: 2, category_id: 2, status: "approved",
      title_en: "Sun-Dried Apricots", title_uz: "Quyoshda quritilgan turshak",
      description_en: "Natural dried apricots without sulfur, grades industrial and table. Sweet Samarkand varieties, harvest of this season.",
      description_uz: "Oltingugurtsiz tabiiy turshak, sanoat va dasturxon navlari. Shirin Samarqand navlari, shu mavsum hosili.",
      moq: 500, unit_en: "kg", unit_uz: "kg", emoji: "🍑"
    },
    {
      id: 6, company_id: 2, category_id: 2, status: "approved",
      title_en: "Walnut Kernels — Light Halves", title_uz: "Yong‘oq mag‘zi — oq yarmlar",
      description_en: "Hand-cracked walnut kernels, light halves 80%+. Vacuum packed, lab tested for aflatoxin, ready for EU import.",
      description_uz: "Qo‘lda chaqilgan yong‘oq mag‘zi, oq yarmlar 80%+. Vakuum qadoqlangan, aflatoksinga tekshirilgan, EI importiga tayyor.",
      moq: 500, unit_en: "kg", unit_uz: "kg", emoji: "🌰"
    },
    {
      id: 7, company_id: 3, category_id: 3, status: "approved",
      title_en: "Glazed Ceramic Wall Tiles 30×60", title_uz: "Sirlangan devor kafeli 30×60",
      description_en: "First-grade glazed tiles, matte and gloss finishes, 12 designs in stock. Palletized sea-freight packing.",
      description_uz: "Birinchi nav sirlangan kafel, mat va yaltiroq, omborda 12 xil dizayn. Dengiz tashuviga mos palletlangan qadoq.",
      moq: 500, unit_en: "m²", unit_uz: "m²", emoji: "🧱"
    },
    {
      id: 8, company_id: 3, category_id: 3, status: "approved",
      title_en: "Gypsum Plaster (25 kg bags)", title_uz: "Gips suvoq aralashmasi (25 kg)",
      description_en: "Machine-grade gypsum plaster for interior walls. White, high adhesion, 25 kg moisture-proof bags.",
      description_uz: "Ichki devorlar uchun mashina usulidagi gips suvoq. Oq, yuqori yopishqoqlik, namga chidamli 25 kg qoplar.",
      moq: 2000, unit_en: "bags", unit_uz: "qop", emoji: "🏗️"
    },
    {
      id: 9, company_id: 5, category_id: 4, status: "approved",
      title_en: "Fresh “Torpedo” Melons", title_uz: "Yangi “Torpedo” qovunlari",
      description_en: "Famous Uzbek Mirzachul melons, 4–8 kg each, brix 14+. Air and refrigerated truck delivery in season (July–October).",
      description_uz: "Mashhur Mirzacho‘l qovunlari, har biri 4–8 kg, brix 14+. Mavsumda (iyul–oktabr) avia va refrijerator yetkazib berish.",
      moq: 10000, unit_en: "kg", unit_uz: "kg", emoji: "🍈"
    },
    {
      id: 10, company_id: 6, category_id: 5, status: "approved",
      title_en: "Genuine Leather Jackets", title_uz: "Tabiiy charm kurtkalar",
      description_en: "Men's and women's jackets from full-grain sheep leather. OEM production for European brands, 30-day lead time.",
      description_uz: "To‘liq donali qo‘y terisidan erkaklar va ayollar kurtkalari. Yevropa brendlari uchun OEM ishlab chiqarish, 30 kunlik muddat.",
      moq: 200, unit_en: "pcs", unit_uz: "dona", emoji: "🧥"
    },
    {
      id: 11, company_id: 7, category_id: 6, status: "approved",
      title_en: "Urea Fertilizer N46% (prilled)", title_uz: "Karbamid o‘g‘iti N46% (granula)",
      description_en: "Prilled urea 46% nitrogen in 50 kg PP bags or big-bags. FCA/DAP terms, monthly volume up to 5,000 t.",
      description_uz: "50 kg PP qoplarda yoki big-bag'larda 46% azotli granulali karbamid. FCA/DAP shartlari, oylik hajm 5 000 tonnagacha.",
      moq: 25, unit_en: "t", unit_uz: "t", emoji: "🌱"
    },
    {
      id: 12, company_id: 8, category_id: 2, status: "approved",
      title_en: "Apple Juice Concentrate 70 Brix", title_uz: "Olma sharbati konsentrati (70 Brix)",
      description_en: "Clarified apple juice concentrate, acidity 1.5–2.5%, aseptic bags in steel drums. Full EU lab analysis per batch.",
      description_uz: "Tiniqlashtirilgan olma sharbati konsentrati, kislotaligi 1,5–2,5%, po‘lat bochkalarda aseptik qoplar. Har partiya uchun EI tahlili.",
      moq: 5, unit_en: "t", unit_uz: "t", emoji: "🍎"
    }
  ],

  // TABLE product_images (id, product_id, image_path) — generated below in seedImages()
  product_images: [],

  // TABLE price_tiers (id, product_id, min_qty, price)
  price_tiers: [
    { id: 1,  product_id: 1,  min_qty: 5000,  price: 2.85 },
    { id: 2,  product_id: 1,  min_qty: 10000, price: 2.70 },
    { id: 3,  product_id: 1,  min_qty: 20000, price: 2.55 },
    { id: 4,  product_id: 2,  min_qty: 1000,  price: 2.90 },
    { id: 5,  product_id: 2,  min_qty: 5000,  price: 2.55 },
    { id: 6,  product_id: 2,  min_qty: 10000, price: 2.30 },
    { id: 7,  product_id: 3,  min_qty: 300,   price: 11.50 },
    { id: 8,  product_id: 3,  min_qty: 1000,  price: 10.20 },
    { id: 9,  product_id: 3,  min_qty: 3000,  price: 9.00 },
    { id: 10, product_id: 4,  min_qty: 1000,  price: 2.40 },
    { id: 11, product_id: 4,  min_qty: 5000,  price: 2.15 },
    { id: 12, product_id: 4,  min_qty: 10000, price: 1.95 },
    { id: 13, product_id: 5,  min_qty: 500,   price: 3.80 },
    { id: 14, product_id: 5,  min_qty: 2000,  price: 3.40 },
    { id: 15, product_id: 5,  min_qty: 5000,  price: 3.10 },
    { id: 16, product_id: 6,  min_qty: 500,   price: 6.80 },
    { id: 17, product_id: 6,  min_qty: 2000,  price: 6.20 },
    { id: 18, product_id: 6,  min_qty: 5000,  price: 5.70 },
    { id: 19, product_id: 7,  min_qty: 500,   price: 6.40 },
    { id: 20, product_id: 7,  min_qty: 2000,  price: 5.80 },
    { id: 21, product_id: 7,  min_qty: 5000,  price: 5.20 },
    { id: 22, product_id: 8,  min_qty: 2000,  price: 1.90 },
    { id: 23, product_id: 8,  min_qty: 10000, price: 1.70 },
    { id: 24, product_id: 8,  min_qty: 20000, price: 1.50 },
    { id: 25, product_id: 9,  min_qty: 10000, price: 0.85 },
    { id: 26, product_id: 9,  min_qty: 20000, price: 0.75 },
    { id: 27, product_id: 9,  min_qty: 40000, price: 0.65 },
    { id: 28, product_id: 10, min_qty: 200,   price: 48.00 },
    { id: 29, product_id: 10, min_qty: 500,   price: 43.00 },
    { id: 30, product_id: 10, min_qty: 1000,  price: 39.00 },
    { id: 31, product_id: 11, min_qty: 25,    price: 295.00 },
    { id: 32, product_id: 11, min_qty: 100,   price: 280.00 },
    { id: 33, product_id: 11, min_qty: 500,   price: 265.00 },
    { id: 34, product_id: 12, min_qty: 5,     price: 1150.00 },
    { id: 35, product_id: 12, min_qty: 20,    price: 1080.00 },
    { id: 36, product_id: 12, min_qty: 40,    price: 990.00 }
  ],

  // TABLE inquiries (id, buyer_name, buyer_email, product_id, company_id, quantity, message)
  inquiries: []
};

// Generate 3 placeholder images for each seeded product.
function seedImages() {
  if (DB.product_images.length > 0) return;
  let imgId = 1;
  DB.products.forEach((p) => {
    const colors = CATEGORY_COLORS[p.category_id] || CATEGORY_COLORS[1];
    for (let v = 0; v < 3; v++) {
      DB.product_images.push({
        id: imgId++,
        product_id: p.id,
        image_path: makeProductImage(p.emoji, colors[0], colors[1], v)
      });
    }
  });
}


/* =====================================================================
   4. PERSISTENCE (localStorage)
   Keeps vendor edits and inquiries between page reloads.
   The whole section becomes unnecessary once the backend exists.
   ===================================================================== */

const STORAGE_KEY = "karvon_db_v1";

function persistDB() {
  // TODO: Remove when backend is connected — the database will be the source of truth.
  localStorage.setItem(STORAGE_KEY, JSON.stringify(DB));
}

function loadDB() {
  seedImages();
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return;
  try {
    const saved = JSON.parse(raw);
    // Only restore tables a user can modify; static seed tables stay fresh.
    ["companies", "products", "product_images", "price_tiers", "inquiries"].forEach((table) => {
      if (Array.isArray(saved[table])) DB[table] = saved[table];
    });
  } catch (e) {
    console.warn("Could not read saved data, using seed data.", e);
  }
}

function resetDemoData() {
  if (!confirm(t("confirmReset"))) return;
  localStorage.removeItem(STORAGE_KEY);
  location.reload();
}

// Simple unique id for new records. The real backend will auto-generate ids.
function nextId(table) {
  return table.reduce((max, row) => Math.max(max, row.id), 0) + 1;
}


/* =====================================================================
   5. API LAYER  ★ The only section the Java engineer needs to touch ★
   Each method maps to one REST endpoint (comment above it).
   Replace bodies with fetch() calls; keep the same inputs/outputs.
   ===================================================================== */

const api = {

  // TODO: Replace with backend API call → GET /api/categories
  getCategories() {
    return DB.categories;
  },

  // TODO: Replace with backend API call → GET /api/companies?region=&categoryId=&minRating=
  getCompanies(filters = {}) {
    return DB.companies.filter((c) =>
      (!filters.region || c.region === filters.region) &&
      (!filters.categoryId || c.category_id === Number(filters.categoryId)) &&
      (!filters.minRating || c.rating >= Number(filters.minRating))
    );
  },

  // TODO: Replace with backend API call → GET /api/companies/{id}
  getCompanyById(id) {
    return DB.companies.find((c) => c.id === Number(id)) || null;
  },

  // TODO: Replace with backend API call → PUT /api/companies/{id}
  updateCompany(id, data) {
    const company = this.getCompanyById(id);
    if (company) Object.assign(company, data);
    persistDB();
    return company;
  },

  // TODO: Replace with backend API call → GET /api/products?categoryId=&companyId=
  getProducts(filters = {}) {
    return DB.products.filter((p) =>
      (!filters.categoryId || p.category_id === Number(filters.categoryId)) &&
      (!filters.companyId || p.company_id === Number(filters.companyId))
    );
  },

  // TODO: Replace with backend API call → GET /api/products/{id}
  getProductById(id) {
    return DB.products.find((p) => p.id === Number(id)) || null;
  },

  // TODO: Replace with backend API call → GET /api/products/{id}/images
  getProductImages(productId) {
    return DB.product_images.filter((img) => img.product_id === Number(productId));
  },

  // TODO: Replace with backend API call → GET /api/products/{id}/price-tiers
  getPriceTiers(productId) {
    return DB.price_tiers
      .filter((tier) => tier.product_id === Number(productId))
      .sort((a, b) => a.min_qty - b.min_qty);
  },

  // TODO: Replace with backend API call → POST /api/products  (body: product + tiers)
  createProduct(data, tiers) {
    const product = { id: nextId(DB.products), status: "pending", ...data };
    DB.products.push(product);

    tiers.forEach((tier) => {
      DB.price_tiers.push({ id: nextId(DB.price_tiers), product_id: product.id, ...tier });
    });

    // Placeholder images until real upload exists (POST /api/products/{id}/images)
    const colors = CATEGORY_COLORS[product.category_id] || CATEGORY_COLORS[1];
    for (let v = 0; v < 3; v++) {
      DB.product_images.push({
        id: nextId(DB.product_images),
        product_id: product.id,
        image_path: makeProductImage(product.emoji || "📦", colors[0], colors[1], v)
      });
    }

    persistDB();
    return product;
  },

  // TODO: Replace with backend API call → PUT /api/products/{id}
  updateProduct(id, data, tiers) {
    const product = this.getProductById(id);
    if (!product) return null;
    Object.assign(product, data);

    // Replace this product's price tiers with the new set
    DB.price_tiers = DB.price_tiers.filter((tier) => tier.product_id !== product.id);
    tiers.forEach((tier) => {
      DB.price_tiers.push({ id: nextId(DB.price_tiers), product_id: product.id, ...tier });
    });

    persistDB();
    return product;
  },

  // TODO: Replace with backend API call → DELETE /api/products/{id}
  deleteProduct(id) {
    DB.products = DB.products.filter((p) => p.id !== Number(id));
    DB.price_tiers = DB.price_tiers.filter((tier) => tier.product_id !== Number(id));
    DB.product_images = DB.product_images.filter((img) => img.product_id !== Number(id));
    persistDB();
  },

  // TODO: Replace with backend API call → POST /api/inquiries
  createInquiry(data) {
    const inquiry = { id: nextId(DB.inquiries), created_at: new Date().toISOString(), ...data };
    DB.inquiries.push(inquiry);
    persistDB();
    return inquiry;
  },

  // TODO: Replace with backend API call → GET /api/companies/{id}/inquiries
  getInquiriesForCompany(companyId) {
    return DB.inquiries.filter((q) => q.company_id === Number(companyId));
  },

  // TODO: Replace with backend API call → GET /api/search?q=
  search(query) {
    const q = query.toLowerCase();
    const products = DB.products.filter((p) =>
      loc(p, "title").toLowerCase().includes(q) ||
      p.title_en.toLowerCase().includes(q) ||
      loc(p, "description").toLowerCase().includes(q)
    );
    const companies = DB.companies.filter((c) =>
      c.company_name.toLowerCase().includes(q) ||
      loc(c, "description").toLowerCase().includes(q) ||
      c.region.toLowerCase().includes(q)
    );
    return { products, companies };
  }
};


/* =====================================================================
   6. RENDER HELPERS & VIEWS
   ===================================================================== */

// Prevent HTML injection when showing user-typed values.
function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function starsHtml(rating) {
  const full = Math.round(rating);
  return `<span class="stars">${"★".repeat(full)}<span class="off">${"★".repeat(5 - full)}</span></span> <small>${rating.toFixed(1)}</small>`;
}

function categoryName(categoryId) {
  const cat = DB.categories.find((c) => c.id === Number(categoryId));
  return cat ? loc(cat, "name") : "";
}

function statusBadge(status) {
  const isApproved = status === "approved";
  return `<span class="badge badge-status ${isApproved ? "" : "pending"}">${isApproved ? t("statusApproved") : t("statusPending")}</span>`;
}

function mainImage(productId) {
  const images = api.getProductImages(productId);
  return images.length ? images[0].image_path : "";
}

function lowestPrice(productId) {
  const tiers = api.getPriceTiers(productId);
  return tiers.length ? Math.min(...tiers.map((tier) => tier.price)) : null;
}

// ---------- Card templates ----------

function productCardHtml(p) {
  const company = api.getCompanyById(p.company_id);
  const price = lowestPrice(p.id);
  return `
    <article class="card">
      <a href="#/product/${p.id}"><img class="card-media" src="${mainImage(p.id)}" alt="${escapeHtml(loc(p, "title"))}" /></a>
      <div class="card-body">
        <div><span class="badge">${categoryName(p.category_id)}</span></div>
        <h3>${escapeHtml(loc(p, "title"))}</h3>
        <p class="card-meta">
          <span><strong>${t("moqShort")}:</strong> ${p.moq.toLocaleString()} ${escapeHtml(loc(p, "unit"))}</span>
          <span><strong>${t("seller")}:</strong> ${company ? escapeHtml(company.company_name) : "—"}</span>
        </p>
        ${price !== null ? `<span class="price-from">$${price.toFixed(2)} <small>/ ${escapeHtml(loc(p, "unit"))}</small></span>` : ""}
        <a class="btn btn-primary btn-sm" href="#/product/${p.id}">${t("viewDetails")}</a>
      </div>
    </article>`;
}

function companyCardHtml(c) {
  return `
    <article class="card">
      <div class="card-body">
        <div class="company-head">
          <img class="company-logo" src="${c.logo}" alt="" />
          <div>
            <h3>${escapeHtml(c.company_name)}</h3>
            ${starsHtml(c.rating)}
          </div>
        </div>
        <div><span class="badge badge-teal">${categoryName(c.category_id)}</span></div>
        <p class="card-desc">${escapeHtml(loc(c, "description"))}</p>
        <p class="card-meta"><span><strong>${t("region")}:</strong> ${escapeHtml(c.region)}</span></p>
        <a class="btn btn-ghost btn-sm" href="#/company/${c.id}">${t("viewCompany")}</a>
      </div>
    </article>`;
}

// ---------- Home ----------

function renderHome() {
  const companies = api.getCompanies();
  const products = api.getProducts();
  const regions = [...new Set(companies.map((c) => c.region))];

  document.getElementById("heroStats").innerHTML = `
    <div><strong>${companies.length}</strong><span>${t("statExporters")}</span></div>
    <div><strong>${products.length}</strong><span>${t("statProducts")}</span></div>
    <div><strong>${regions.length}</strong><span>${t("statRegions")}</span></div>`;

  document.getElementById("categoryGrid").innerHTML = api.getCategories()
    .map((cat) => `
      <div class="category-card" onclick="location.hash='#/products/${cat.id}'">
        <div class="cat-icon">${cat.icon}</div>
        <h3>${loc(cat, "name")}</h3>
        <p>${loc(cat, "desc")}</p>
      </div>`)
    .join("");

  document.getElementById("topCompanies").innerHTML = [...companies]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4)
    .map(companyCardHtml)
    .join("");

  document.getElementById("popularProducts").innerHTML = products
    .slice(0, 8)
    .map(productCardHtml)
    .join("");
}

// ---------- Company directory ----------

function renderCompanyDirectory() {
  const filters = {
    region: document.getElementById("regionFilter").value,
    categoryId: document.getElementById("companyCategoryFilter").value,
    minRating: document.getElementById("ratingFilter").value
  };
  const companies = api.getCompanies(filters);

  document.getElementById("companyGrid").innerHTML = companies.map(companyCardHtml).join("");
  document.getElementById("companyEmpty").classList.toggle("hidden", companies.length > 0);
}

// ---------- Products list ----------

function renderProductList() {
  const categoryId = document.getElementById("productCategoryFilter").value;
  const products = api.getProducts({ categoryId });

  document.getElementById("productGrid").innerHTML = products.map(productCardHtml).join("");
  document.getElementById("productEmpty").classList.toggle("hidden", products.length > 0);
}

// ---------- Company mini-site ----------

function renderCompanyProfile(companyId) {
  const c = api.getCompanyById(companyId);
  const box = document.getElementById("companyProfile");
  if (!c) {
    box.innerHTML = `<p class="empty-note">${t("noResults")}</p>`;
    return;
  }
  const companyProducts = api.getProducts({ companyId: c.id });

  const certTiles = ["tileCertificate", "tileLicense", "tileExportDoc", "tileQuality"]
    .map((key) => `<div class="placeholder-tile"><span><span class="tile-icon">📄</span>${t(key)}</span></div>`)
    .join("");

  const galleryTiles = ["tileFactory", "tileOffice", "tileProduction", "tileWarehouse"]
    .map((key) => `<div class="placeholder-tile"><span><span class="tile-icon">🖼️</span>${t(key)}</span></div>`)
    .join("");

  box.innerHTML = `
    <div class="profile-card">
      <div class="profile-banner"></div>
      <div class="profile-main">
        <img class="profile-logo" src="${c.logo}" alt="" />
        <div class="profile-info">
          <h2>${escapeHtml(c.company_name)}</h2>
          <div class="profile-meta">
            <span class="badge badge-teal">${categoryName(c.category_id)}</span>
            <span>📍 ${escapeHtml(c.region)}</span>
            ${starsHtml(c.rating)}
            ${statusBadge(c.status)}
          </div>
          <p>${escapeHtml(loc(c, "description"))}</p>
        </div>
        <div class="contact-card">
          <h4>${t("contactTitle")}</h4>
          <p>📍 ${escapeHtml(c.address)}</p>
          <p>📞 ${escapeHtml(c.phone)}</p>
          <p>✉️ <a href="mailto:${escapeHtml(c.email)}">${escapeHtml(c.email)}</a></p>
          <p>🌐 <a href="${escapeHtml(c.website)}" target="_blank" rel="noopener">${escapeHtml(c.website)}</a></p>
        </div>
      </div>
    </div>

    <div class="profile-section">
      <h3>${t("certificates")}</h3>
      <div class="placeholder-grid">${certTiles}</div>
    </div>

    <div class="profile-section">
      <h3>${t("gallery")}</h3>
      <div class="placeholder-grid">${galleryTiles}</div>
    </div>

    <div class="profile-section">
      <h3>${t("companyProducts")}</h3>
      <div class="card-grid">${companyProducts.map(productCardHtml).join("") || `<p class="empty-note">${t("noResults")}</p>`}</div>
    </div>`;
}

// ---------- Product detail ----------

function renderProductDetail(productId) {
  const p = api.getProductById(productId);
  const box = document.getElementById("productDetail");
  if (!p) {
    box.innerHTML = `<p class="empty-note">${t("noResults")}</p>`;
    return;
  }
  const company = api.getCompanyById(p.company_id);
  const images = api.getProductImages(p.id);
  const tiers = api.getPriceTiers(p.id);

  const thumbs = images
    .map((img, i) => `<img src="${img.image_path}" class="${i === 0 ? "active" : ""}" onclick="swapGalleryImage(this)" alt="" />`)
    .join("");

  const tierRows = tiers
    .map((tier) => `
      <tr>
        <td>${tier.min_qty.toLocaleString()}+ ${escapeHtml(loc(p, "unit"))}</td>
        <td class="price-cell">$${tier.price.toFixed(2)}</td>
      </tr>`)
    .join("");

  box.innerHTML = `
    <div class="product-detail-grid">
      <div>
        <img class="gallery-main" id="galleryMain" src="${images.length ? images[0].image_path : ""}" alt="${escapeHtml(loc(p, "title"))}" />
        <div class="gallery-thumbs">${thumbs}</div>
      </div>
      <div class="product-info">
        <span class="badge">${categoryName(p.category_id)}</span>
        <h2>${escapeHtml(loc(p, "title"))}</h2>
        <p class="seller-line">${t("seller")}:
          ${company ? `<a href="#/company/${company.id}">${escapeHtml(company.company_name)}</a> · 📍 ${escapeHtml(company.region)}` : "—"}
        </p>
        <p>${escapeHtml(loc(p, "description"))}</p>
        <span class="moq-line">${t("moqShort")}: ${p.moq.toLocaleString()} ${escapeHtml(loc(p, "unit"))}</span>

        <h3>${t("priceTiersTitle")}</h3>
        <table class="price-table">
          <thead><tr><th>${t("minQty")}</th><th>${t("unitPrice")}</th></tr></thead>
          <tbody>${tierRows}</tbody>
        </table>

        <button class="btn btn-primary" onclick="openInquiryModal(${p.id})">${t("sendInquiry")}</button>
      </div>
    </div>`;
}

function swapGalleryImage(thumb) {
  document.getElementById("galleryMain").src = thumb.src;
  document.querySelectorAll(".gallery-thumbs img").forEach((img) => img.classList.remove("active"));
  thumb.classList.add("active");
}

// ---------- Search results ----------

function renderSearchResults(query) {
  document.getElementById("searchQueryLabel").textContent = query;
  const { products, companies } = api.search(query);
  const box = document.getElementById("searchResults");

  if (products.length === 0 && companies.length === 0) {
    box.innerHTML = `<p class="empty-note">${t("noResults")}</p>`;
    return;
  }

  box.innerHTML = `
    ${products.length ? `
      <div class="section-heading"><h2>${t("resultsProducts")} (${products.length})</h2></div>
      <div class="card-grid" style="margin-bottom:40px;">${products.map(productCardHtml).join("")}</div>` : ""}
    ${companies.length ? `
      <div class="section-heading"><h2>${t("resultsCompanies")} (${companies.length})</h2></div>
      <div class="card-grid">${companies.map(companyCardHtml).join("")}</div>` : ""}`;
}

// ---------- Vendor dashboard ----------

function renderDashboard() {
  const isVendor = state.role === "vendor";
  document.getElementById("dashboardLocked").classList.toggle("hidden", isVendor);
  document.getElementById("dashboardContent").classList.toggle("hidden", !isVendor);
  if (!isVendor) return;

  // Pre-fill the company form with the logged-in vendor's company
  const c = api.getCompanyById(state.vendorCompanyId);
  if (c) {
    document.getElementById("cName").value = c.company_name;
    document.getElementById("cDescEn").value = c.description_en;
    document.getElementById("cDescUz").value = c.description_uz || "";
    document.getElementById("cRegion").value = c.region;
    document.getElementById("cPhone").value = c.phone;
    document.getElementById("cEmail").value = c.email;
    document.getElementById("cWebsite").value = c.website;
    document.getElementById("cAddress").value = c.address;
  }

  renderVendorProductTable();
  renderVendorInquiries();
}

function renderVendorProductTable() {
  const products = api.getProducts({ companyId: state.vendorCompanyId });
  document.getElementById("vendorProductRows").innerHTML = products
    .map((p) => `
      <tr>
        <td>${escapeHtml(loc(p, "title"))}</td>
        <td>${categoryName(p.category_id)}</td>
        <td>${p.moq.toLocaleString()} ${escapeHtml(loc(p, "unit"))}</td>
        <td>${statusBadge(p.status)}</td>
        <td>
          <div class="table-actions">
            <button class="btn btn-ghost btn-sm" onclick="startProductEdit(${p.id})">${t("edit")}</button>
            <button class="btn btn-danger btn-sm" onclick="removeProduct(${p.id})">${t("delete")}</button>
          </div>
        </td>
      </tr>`)
    .join("");
}

function renderVendorInquiries() {
  const inquiries = api.getInquiriesForCompany(state.vendorCompanyId);
  document.getElementById("inquiryEmpty").classList.toggle("hidden", inquiries.length > 0);
  document.getElementById("vendorInquiryRows").innerHTML = inquiries
    .map((q) => {
      const product = api.getProductById(q.product_id);
      const date = new Date(q.created_at).toLocaleDateString(state.lang === "uz" ? "uz-UZ" : "en-GB");
      return `
        <tr>
          <td>${date}</td>
          <td>${escapeHtml(q.buyer_name)}<br /><small>${escapeHtml(q.buyer_email)}</small></td>
          <td>${product ? escapeHtml(loc(product, "title")) : "—"}</td>
          <td>${Number(q.quantity).toLocaleString()}</td>
          <td>${escapeHtml(q.message)}</td>
        </tr>`;
    })
    .join("");
}

// Read the three tier rows from the product form (empty rows are skipped).
function readTierInputs() {
  const tiers = [];
  for (let i = 1; i <= 3; i++) {
    const qty = Number(document.getElementById(`tier${i}Qty`).value);
    const price = Number(document.getElementById(`tier${i}Price`).value);
    if (qty > 0 && price > 0) tiers.push({ min_qty: qty, price });
  }
  return tiers;
}

function startProductEdit(productId) {
  const p = api.getProductById(productId);
  if (!p) return;

  document.getElementById("pEditId").value = p.id;
  document.getElementById("pTitleEn").value = p.title_en;
  document.getElementById("pTitleUz").value = p.title_uz || "";
  document.getElementById("pCategory").value = p.category_id;
  document.getElementById("pDescEn").value = p.description_en;
  document.getElementById("pDescUz").value = p.description_uz || "";
  document.getElementById("pMoq").value = p.moq;
  document.getElementById("pUnit").value = p.unit_en;

  const tiers = api.getPriceTiers(p.id);
  for (let i = 1; i <= 3; i++) {
    document.getElementById(`tier${i}Qty`).value = tiers[i - 1] ? tiers[i - 1].min_qty : "";
    document.getElementById(`tier${i}Price`).value = tiers[i - 1] ? tiers[i - 1].price : "";
  }

  document.getElementById("productFormTitle").textContent = t("editProductTitle");
  document.getElementById("productSubmitBtn").textContent = t("saveChanges");
  document.getElementById("productCancelBtn").classList.remove("hidden");
  document.getElementById("productForm").scrollIntoView({ behavior: "smooth", block: "center" });
}

function cancelProductEdit() {
  document.getElementById("productForm").reset();
  document.getElementById("pEditId").value = "";
  document.getElementById("productFormTitle").textContent = t("addProductTitle");
  document.getElementById("productSubmitBtn").textContent = t("addProductBtn");
  document.getElementById("productCancelBtn").classList.add("hidden");
}

function removeProduct(productId) {
  if (!confirm(t("confirmDelete"))) return;
  api.deleteProduct(productId);
  renderVendorProductTable();
  showToast(t("productDeleted"), "success");
}

// ---------- Admin placeholder ----------

function renderAdmin() {
  const pendingProducts = DB.products.filter((p) => p.status === "pending").length;
  document.getElementById("adminStats").innerHTML = `
    <div class="stat-card"><strong>${DB.companies.length}</strong><span>${t("statCompanies")}</span></div>
    <div class="stat-card"><strong>${pendingProducts}</strong><span>${t("statPendingProducts")}</span></div>
    <div class="stat-card"><strong>${DB.inquiries.length}</strong><span>${t("statInquiries")}</span></div>
    <div class="stat-card"><strong>${DB.users.length}</strong><span>${t("statUsers")}</span></div>`;
}

// ---------- Inquiry modal ----------

function openInquiryModal(productId) {
  // Demo of role logic: guests must "log in" as a buyer first.
  // TODO: Replace with real auth check from backend session/JWT.
  if (state.role === "guest") {
    showToast(t("guestInquiryHint"), "error");
    return;
  }
  const p = api.getProductById(productId);
  if (!p) return;
  document.getElementById("inquiryProductId").value = p.id;
  document.getElementById("inquiryProductLabel").textContent = loc(p, "title");
  document.getElementById("inquiryModal").classList.remove("hidden");
  document.getElementById("buyerName").focus();
}

function closeInquiryModal() {
  document.getElementById("inquiryModal").classList.add("hidden");
}

// ---------- Toast ----------

let toastTimer = null;

function showToast(message, type = "success") {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3500);
}


/* =====================================================================
   7. ROUTER (hash-based: #/home, #/companies, #/product/3 ...)
   ===================================================================== */

const ROUTES = ["home", "companies", "products", "company", "product", "search", "dashboard", "admin"];

function router() {
  const hash = location.hash || "#/home";
  const parts = hash.replace(/^#\//, "").split("/");
  let view = parts[0] || "home";
  const param = decodeURIComponent(parts[1] || "");

  if (!ROUTES.includes(view)) view = "home";

  // Render the requested view
  if (view === "home") renderHome();
  if (view === "companies") renderCompanyDirectory();
  if (view === "products") {
    if (param) document.getElementById("productCategoryFilter").value = param;
    renderProductList();
  }
  if (view === "company") renderCompanyProfile(param);
  if (view === "product") renderProductDetail(param);
  if (view === "search") renderSearchResults(param);
  if (view === "dashboard") renderDashboard();
  if (view === "admin") renderAdmin();

  // Show only the active view
  document.querySelectorAll(".view").forEach((section) => {
    section.classList.toggle("hidden", section.dataset.view !== view);
  });

  // Highlight the active nav link
  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === view);
  });

  document.getElementById("mainNav").classList.remove("open");
  window.scrollTo({ top: 0 });
}


/* =====================================================================
   8. LANGUAGE / ROLE / EVENTS / INIT
   ===================================================================== */

function applyStaticTranslations() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
}

function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem("karvon_lang", lang);
  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  applyStaticTranslations();
  populateFilterSelects(); // re-translate select options
  router();                // re-render the current view in the new language
}

function switchRole(role) {
  state.role = role;
  localStorage.setItem("karvon_role", role);
  document.getElementById("roleSelect").value = role;
  document.getElementById("navAdmin").classList.toggle("hidden", role !== "admin");
  router(); // re-render (dashboard lock state may change)
}

// Fill the filter <select> elements, preserving current selections.
function populateFilterSelects() {
  const regions = [...new Set(DB.companies.map((c) => c.region))].sort();
  const fill = (select, options, allLabel) => {
    const current = select.value;
    select.innerHTML = `<option value="">${allLabel}</option>` +
      options.map((opt) => `<option value="${opt.value}">${opt.label}</option>`).join("");
    select.value = current;
  };

  fill(document.getElementById("regionFilter"),
    regions.map((r) => ({ value: r, label: r })), t("allRegions"));

  const categoryOptions = DB.categories.map((c) => ({ value: c.id, label: loc(c, "name") }));
  fill(document.getElementById("companyCategoryFilter"), categoryOptions, t("allCategories"));
  fill(document.getElementById("productCategoryFilter"), categoryOptions, t("allCategories"));

  // Dashboard product form category select (no "all" option)
  const pCategory = document.getElementById("pCategory");
  const currentCat = pCategory.value;
  pCategory.innerHTML = DB.categories
    .map((c) => `<option value="${c.id}">${loc(c, "name")}</option>`)
    .join("");
  if (currentCat) pCategory.value = currentCat;
}

function setupEvents() {
  // Language buttons
  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

  // Role select
  document.getElementById("roleSelect").addEventListener("change", (e) => switchRole(e.target.value));

  // Mobile nav toggle
  document.getElementById("navToggle").addEventListener("click", () => {
    document.getElementById("mainNav").classList.toggle("open");
  });

  // Global search
  document.getElementById("searchForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const query = document.getElementById("searchInput").value.trim();
    if (query) location.hash = "#/search/" + encodeURIComponent(query);
  });

  // Directory & product filters
  ["regionFilter", "companyCategoryFilter", "ratingFilter"].forEach((id) => {
    document.getElementById(id).addEventListener("change", renderCompanyDirectory);
  });
  document.getElementById("productCategoryFilter").addEventListener("change", renderProductList);

  // Company profile form (vendor dashboard)
  document.getElementById("companyForm").addEventListener("submit", (e) => {
    e.preventDefault();
    api.updateCompany(state.vendorCompanyId, {
      company_name: document.getElementById("cName").value.trim(),
      description_en: document.getElementById("cDescEn").value.trim(),
      description_uz: document.getElementById("cDescUz").value.trim(),
      region: document.getElementById("cRegion").value.trim(),
      phone: document.getElementById("cPhone").value.trim(),
      email: document.getElementById("cEmail").value.trim(),
      website: document.getElementById("cWebsite").value.trim(),
      address: document.getElementById("cAddress").value.trim()
    });
    populateFilterSelects(); // region list may have changed
    showToast(t("companySaved"), "success");
  });

  // Product form: create or update depending on the hidden pEditId field
  document.getElementById("productForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const editId = document.getElementById("pEditId").value;
    const unit = document.getElementById("pUnit").value.trim();
    const data = {
      company_id: state.vendorCompanyId,
      title_en: document.getElementById("pTitleEn").value.trim(),
      title_uz: document.getElementById("pTitleUz").value.trim(),
      category_id: Number(document.getElementById("pCategory").value),
      description_en: document.getElementById("pDescEn").value.trim(),
      description_uz: document.getElementById("pDescUz").value.trim(),
      moq: Number(document.getElementById("pMoq").value),
      unit_en: unit,
      unit_uz: unit
    };
    const tiers = readTierInputs();

    if (editId) {
      api.updateProduct(editId, data, tiers);
      showToast(t("productUpdated"), "success");
    } else {
      api.createProduct(data, tiers);
      showToast(t("productAdded"), "success");
    }
    cancelProductEdit(); // also resets the form
    renderVendorProductTable();
  });

  // Inquiry form
  document.getElementById("inquiryForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const productId = Number(document.getElementById("inquiryProductId").value);
    const product = api.getProductById(productId);

    api.createInquiry({
      product_id: productId,
      company_id: product ? product.company_id : null,
      buyer_name: document.getElementById("buyerName").value.trim(),
      buyer_email: document.getElementById("buyerEmail").value.trim(),
      quantity: Number(document.getElementById("buyerQuantity").value),
      message: document.getElementById("buyerMessage").value.trim()
    });

    e.target.reset();
    closeInquiryModal();
    showToast(t("inquirySent"), "success");
  });

  // Modal: close on overlay click or Escape
  document.getElementById("inquiryModal").addEventListener("click", (e) => {
    if (e.target.id === "inquiryModal") closeInquiryModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeInquiryModal();
  });

  window.addEventListener("hashchange", router);
}

function init() {
  loadDB();
  populateFilterSelects();
  setupEvents();

  // Restore saved language & role
  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });
  applyStaticTranslations();
  switchRole(state.role);
}

document.addEventListener("DOMContentLoaded", init);
