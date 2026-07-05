/* =====================================================================
   B2E — B2B Export Marketplace (frontend)
   =====================================================================
   Plain vanilla JavaScript, no frameworks, no build step.
   Talks to the FastAPI backend in backend/ via fetch() — see config.js
   for the API_BASE_URL.

   HOW THIS FILE IS ORGANIZED (read top to bottom):
     1. TRANSLATIONS    — all UI text in English + Uzbek
     2. PLACEHOLDER ART — small SVG logos/photos generated in code
     3. API LAYER       — fetch() wrappers around the backend REST API
     4. RENDER HELPERS / VIEWS — turns API data into HTML
     5. AUTH (login / admin exporter creation)
     6. PROFILE CONSTRUCTOR (tabs, repeaters) + AI assistant widget
     7. ROUTER          — hash-based navigation (#/home, #/product/3, ...)
     8. EVENTS & INIT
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
    roleGuest: "Guest", roleBuyer: "Buyer", roleVendor: "Vendor", roleAdmin: "Admin",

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
    trustBadgeLabel: "Verified exporter on B2E",
    trustBadgeTitle: "This exporter has a published, reviewed profile on B2E.",
    viewFullProfile: "View full profile",

    dashboardTitle: "Vendor dashboard",
    dashboardSub: "Manage your company profile and product catalog.",
    vendorOnlyTitle: "This area is for exporters",
    vendorOnlyText: "Sign in with your exporter account to manage your company profile and products.",
    companyProfileTitle: "Company profile",
    fCompanyName: "Company name",
    fDescription: "Short description (English)", fDescriptionUz: "Short description (Uzbek)",
    fAboutEn: "About us (English)", fAboutUz: "About us (Uzbek)",
    aboutPlaceholder: "A longer story for buyers: history, capacity, what makes you reliable...",
    fRegion: "Region", fPhone: "Phone", fEmail: "Email", fWebsite: "Website", fAddress: "Address",
    fRevenueBand: "Annual revenue", fFoundedYear: "Founded year", fEmployeeCount: "Employees",
    fExportCountries: "Export countries", exportCountriesPlaceholder: "Germany, Poland, ...",
    revenueHint: "Self-reported by the exporter — shown to buyers as a trust signal.",
    saveCompany: "Save company",
    tabBasics: "Basics", tabAbout: "About", tabTrust: "Trust & revenue", tabContacts: "Contacts", tabMedia: "Certificates & gallery",
    addItem: "Add item", repeaterTitlePh: "Title", repeaterUrlPh: "Image / document URL",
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

    embedTitle: "Embed your trust badge",
    embedHint: "Paste this on your own website to show your B2E trust badge.",
    copyEmbedBtn: "Copy embed code", copied: "Copied to clipboard.", copyFailed: "Could not copy — copy it manually.",

    aiBuildBtn: "Build my page with AI",
    aiBuildTitle: "Build my page with AI",
    aiBuildHint: "Write 2-3 sentences about your business. The AI drafts an “About us” text and a few product ideas — you review and edit everything before saving.",
    aiPitchPlaceholder: "e.g. We are a family-run raisin and dried fruit exporter in Samarkand, working with 40 farms...",
    aiGenerateBtn: "Generate draft", aiGenerating: "Generating...",
    aiFailed: "AI generation failed. Check the backend's GEMINI_API_KEY.",
    aiAboutDraft: "Drafted “About us”", aiSuggestedProducts: "Suggested products",
    aiApplyBtn: "Apply to my page", aiApplied: "Draft applied — review and save.",

    adminTitle: "Admin panel",
    adminSub: "Open exporter accounts and monitor marketplace activity.",
    adminOnlyTitle: "This area is for admins",
    adminOnlyText: "Sign in with an admin account to manage exporters.",
    statCompanies: "Companies", statPendingProducts: "Pending products", statInquiries: "Inquiries", statUsers: "Users",
    openExporterTitle: "Open an exporter account",
    openExporterText: "Create a login for a new exporter. They'll use it to sign in and build their own page.",
    createExporterBtn: "Create exporter account",
    exporterCreated: "Exporter account created. Share these credentials with them:",
    tempPassword: "Temporary password", copyCredentials: "Copy credentials",

    loginTitle: "Vendor / Admin sign in",
    loginHint: "Exporter accounts are created by the B2E admin team.",
    fPassword: "Password", signIn: "Sign in", logout: "Log out",
    loginSuccess: "Signed in.", loginFailed: "Invalid email or password.",

    inquiryTitle: "Send inquiry",
    fBuyerName: "Your name", fQuantity: "Quantity", fMessage: "Message",
    submitInquiry: "Submit inquiry",
    inquirySent: "Inquiry submitted successfully! The seller will contact you by email.",
    guestInquiryHint: "Switch to “Buyer” to send inquiries (top right corner).",

    footerText: "B2B export marketplace for Uzbek exporters selling into Europe.",
    genericError: "Something went wrong. Please try again.",
    loadError: "Could not load data from the server."
  },

  uz: {
    brandTagline: "B2B eksport platformasi",
    navHome: "Bosh sahifa", navCompanies: "Kompaniyalar", navProducts: "Mahsulotlar",
    navDashboard: "Sotuvchi paneli", navAdmin: "Admin",
    roleGuest: "Mehmon", roleBuyer: "Xaridor", roleVendor: "Sotuvchi", roleAdmin: "Admin",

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
    trustBadgeLabel: "B2E tasdiqlagan eksportchi",
    trustBadgeTitle: "Ushbu eksportchining B2E’da nashr etilgan profili bor.",
    viewFullProfile: "To‘liq profilni ko‘rish",

    dashboardTitle: "Sotuvchi paneli",
    dashboardSub: "Kompaniya profili va mahsulotlaringizni boshqaring.",
    vendorOnlyTitle: "Bu bo‘lim eksportchilar uchun",
    vendorOnlyText: "Kompaniya va mahsulotlarni boshqarish uchun eksportchi hisobingiz bilan kiring.",
    companyProfileTitle: "Kompaniya profili",
    fCompanyName: "Kompaniya nomi",
    fDescription: "Qisqa tavsif (inglizcha)", fDescriptionUz: "Qisqa tavsif (o‘zbekcha)",
    fAboutEn: "Biz haqimizda (inglizcha)", fAboutUz: "Biz haqimizda (o‘zbekcha)",
    aboutPlaceholder: "Xaridorlar uchun batafsil hikoya: tarix, quvvat, nima uchun ishonchli...",
    fRegion: "Hudud", fPhone: "Telefon", fEmail: "Email", fWebsite: "Veb-sayt", fAddress: "Manzil",
    fRevenueBand: "Yillik aylanma", fFoundedYear: "Tashkil topgan yili", fEmployeeCount: "Xodimlar soni",
    fExportCountries: "Eksport qilinadigan davlatlar", exportCountriesPlaceholder: "Germaniya, Polsha, ...",
    revenueHint: "Eksportchi tomonidan kiritiladi — xaridorlar uchun ishonch belgisi sifatida ko‘rsatiladi.",
    saveCompany: "Kompaniyani saqlash",
    tabBasics: "Asosiy", tabAbout: "Biz haqimizda", tabTrust: "Ishonch va aylanma", tabContacts: "Aloqa", tabMedia: "Sertifikat va galereya",
    addItem: "Qo‘shish", repeaterTitlePh: "Nomi", repeaterUrlPh: "Rasm / hujjat havolasi",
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

    embedTitle: "Ishonch belgisini joylashtiring",
    embedHint: "Buni o‘z veb-saytingizga joylashtirib, B2E ishonch belgingizni ko‘rsating.",
    copyEmbedBtn: "Kodni nusxalash", copied: "Nusxalandi.", copyFailed: "Nusxalab bo‘lmadi — qo‘lda nusxalang.",

    aiBuildBtn: "AI bilan sahifa yaratish",
    aiBuildTitle: "AI bilan sahifa yaratish",
    aiBuildHint: "Biznesingiz haqida 2-3 ta jumla yozing. AI “Biz haqimizda” matnini va bir nechta mahsulot g‘oyalarini taklif qiladi — saqlashdan oldin hammasini ko‘rib chiqing va tahrirlang.",
    aiPitchPlaceholder: "Masalan: Biz Samarqanddagi oilaviy mayiz va quruq meva eksportchisimiz, 40 ta fermer bilan ishlaymiz...",
    aiGenerateBtn: "Loyiha yaratish", aiGenerating: "Yaratilmoqda...",
    aiFailed: "AI yaratishda xatolik. Backend’dagi GEMINI_API_KEY’ni tekshiring.",
    aiAboutDraft: "“Biz haqimizda” loyihasi", aiSuggestedProducts: "Taklif qilingan mahsulotlar",
    aiApplyBtn: "Sahifamga qo‘llash", aiApplied: "Loyiha qo‘llandi — ko‘rib chiqing va saqlang.",

    adminTitle: "Admin panel",
    adminSub: "Eksportchi hisoblarini oching va bozor faolligini kuzating.",
    adminOnlyTitle: "Bu bo‘lim adminlar uchun",
    adminOnlyText: "Eksportchilarni boshqarish uchun admin hisobi bilan kiring.",
    statCompanies: "Kompaniyalar", statPendingProducts: "Kutilayotgan mahsulotlar", statInquiries: "So‘rovlar", statUsers: "Foydalanuvchilar",
    openExporterTitle: "Eksportchi hisobini ochish",
    openExporterText: "Yangi eksportchi uchun login yarating. U tizimga kirib, o‘z sahifasini yaratadi.",
    createExporterBtn: "Eksportchi hisobini yaratish",
    exporterCreated: "Eksportchi hisobi yaratildi. Ushbu ma’lumotlarni unga yuboring:",
    tempPassword: "Vaqtinchalik parol", copyCredentials: "Ma’lumotlarni nusxalash",

    loginTitle: "Sotuvchi / Admin kirishi",
    loginHint: "Eksportchi hisoblari B2E jamoasi tomonidan yaratiladi.",
    fPassword: "Parol", signIn: "Kirish", logout: "Chiqish",
    loginSuccess: "Tizimga kirdingiz.", loginFailed: "Email yoki parol noto‘g‘ri.",

    inquiryTitle: "So‘rov yuborish",
    fBuyerName: "Ismingiz", fQuantity: "Miqdor", fMessage: "Xabar",
    submitInquiry: "So‘rovni yuborish",
    inquirySent: "So‘rovingiz muvaffaqiyatli yuborildi! Sotuvchi siz bilan email orqali bog‘lanadi.",
    guestInquiryHint: "So‘rov yuborish uchun “Xaridor”ga o‘ting (yuqori o‘ng burchak).",

    footerText: "Yevropaga eksport qiluvchi o‘zbek eksportchilari uchun B2B platformasi.",
    genericError: "Xatolik yuz berdi. Qaytadan urinib ko‘ring.",
    loadError: "Serverdan ma’lumot yuklab bo‘lmadi."
  }
};

// App-wide state. Real auth: vendor/admin sign in via the backend (JWT).
// Guest/Buyer stay account-free, as before.
const state = {
  lang: localStorage.getItem("b2e_lang") || "en",
  token: localStorage.getItem("b2e_token") || null,
  role: localStorage.getItem("b2e_role") || "guest",
  companyId: localStorage.getItem("b2e_company_id")
    ? Number(localStorage.getItem("b2e_company_id")) : null,
  userEmail: localStorage.getItem("b2e_user_email") || null,
  categories: []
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
   2. PLACEHOLDER ART
   No file uploads in this MVP — small SVG images are generated in code
   from the product emoji / company initial, entirely client-side.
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

const LOGO_COLORS = ["#a8552c", "#b07c1f", "#6d6a63", "#7a3b5e", "#5d7c3a", "#7c4a32", "#3f6e7d", "#8a2f2f", "#9d5f0c", "#2a6f6a"];

function companyLogo(company) {
  const letter = (company.company_name || "?").trim().charAt(0).toUpperCase() || "?";
  const color = LOGO_COLORS[(company.id || 0) % LOGO_COLORS.length];
  return makeLogo(letter, color);
}

function productImages(product) {
  const colors = CATEGORY_COLORS[product.category_id] || CATEGORY_COLORS[1];
  return [0, 1, 2].map((variant) => makeProductImage(product.emoji || "\u{1F4E6}", colors[0], colors[1], variant));
}


/* =====================================================================
   3. API LAYER
   Thin fetch() wrappers around the FastAPI backend. JWT (if any) is sent
   as a Bearer token; the backend rejects vendor/admin-only routes without it.
   ===================================================================== */

async function apiFetch(path, options = {}) {
  const headers = Object.assign({ "Content-Type": "application/json" }, options.headers || {});
  if (state.token) headers.Authorization = "Bearer " + state.token;

  const res = await fetch(API_BASE_URL + path, Object.assign({}, options, { headers }));
  if (!res.ok) {
    let detail = res.statusText;
    try { detail = (await res.json()).detail || detail; } catch (e) { /* non-JSON error body */ }
    throw new Error(detail);
  }
  if (res.status === 204) return null;
  return res.json();
}

const api = {
  getCategories() {
    return apiFetch("/api/categories");
  },

  getCompanies(filters = {}) {
    const params = new URLSearchParams();
    if (filters.region) params.set("region", filters.region);
    if (filters.categoryId) params.set("categoryId", filters.categoryId);
    if (filters.minRating) params.set("minRating", filters.minRating);
    const qs = params.toString();
    return apiFetch("/api/companies" + (qs ? "?" + qs : ""));
  },

  async getCompanyById(id) {
    try { return await apiFetch(`/api/companies/${id}`); } catch (e) { return null; }
  },

  updateCompany(id, data) {
    return apiFetch(`/api/companies/${id}`, { method: "PUT", body: JSON.stringify(data) });
  },

  getProducts(filters = {}) {
    const params = new URLSearchParams();
    if (filters.categoryId) params.set("categoryId", filters.categoryId);
    if (filters.companyId) params.set("companyId", filters.companyId);
    const qs = params.toString();
    return apiFetch("/api/products" + (qs ? "?" + qs : ""));
  },

  async getProductById(id) {
    try { return await apiFetch(`/api/products/${id}`); } catch (e) { return null; }
  },

  getPriceTiers(productId) {
    return apiFetch(`/api/products/${productId}/price-tiers`);
  },

  createProduct(data, tiers) {
    return apiFetch("/api/products", { method: "POST", body: JSON.stringify(Object.assign({}, data, { tiers })) });
  },

  updateProduct(id, data, tiers) {
    return apiFetch(`/api/products/${id}`, { method: "PUT", body: JSON.stringify(Object.assign({}, data, { tiers })) });
  },

  deleteProduct(id) {
    return apiFetch(`/api/products/${id}`, { method: "DELETE" });
  },

  createInquiry(data) {
    return apiFetch("/api/inquiries", { method: "POST", body: JSON.stringify(data) });
  },

  getInquiriesForCompany(companyId) {
    return apiFetch(`/api/companies/${companyId}/inquiries`);
  },

  search(query) {
    return apiFetch(`/api/search?q=${encodeURIComponent(query)}`);
  },

  login(email, password) {
    return apiFetch("/api/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
  },

  createExporter(data) {
    return apiFetch("/api/admin/exporters", { method: "POST", body: JSON.stringify(data) });
  },

  getAdminStats() {
    return apiFetch("/api/admin/stats");
  },

  generateAiProfile(data) {
    return apiFetch("/api/ai/generate-profile", { method: "POST", body: JSON.stringify(data) });
  }
};


/* =====================================================================
   4. RENDER HELPERS & VIEWS
   ===================================================================== */

// Prevent HTML injection when showing user-typed values.
function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;").replaceAll("'", "&#39;");
}

function starsHtml(rating) {
  const full = Math.round(rating || 0);
  return `<span class="stars">${"★".repeat(full)}<span class="off">${"★".repeat(5 - full)}</span></span> <small>${(rating || 0).toFixed(1)}</small>`;
}

function categoryName(categoryId) {
  const cat = state.categories.find((c) => c.id === Number(categoryId));
  return cat ? loc(cat, "name") : "";
}

function statusBadge(status) {
  const isApproved = status === "approved";
  return `<span class="badge badge-status ${isApproved ? "" : "pending"}">${isApproved ? t("statusApproved") : t("statusPending")}</span>`;
}

function trustBadgeHtml(company) {
  if (company.status !== "approved") return "";
  return `<span class="trust-badge" title="${escapeHtml(t("trustBadgeTitle"))}">✓ ${t("trustBadgeLabel")}</span>`;
}

const REVENUE_BAND_LABELS = {
  "<100k": "< $100K", "100k-1m": "$100K – $1M", "1m-5m": "$1M – $5M", "5m+": "$5M+"
};
function revenueBandLabel(band) {
  return REVENUE_BAND_LABELS[band] || band;
}

// ---------- Card templates ----------

function productCardHtml(p) {
  const images = productImages(p);
  const price = p.price_from;
  return `
    <article class="card">
      <a href="#/product/${p.id}"><img class="card-media" src="${images[0]}" alt="${escapeHtml(loc(p, "title"))}" /></a>
      <div class="card-body">
        <div><span class="badge">${categoryName(p.category_id)}</span></div>
        <h3>${escapeHtml(loc(p, "title"))}</h3>
        <p class="card-meta">
          <span><strong>${t("moqShort")}:</strong> ${p.moq.toLocaleString()} ${escapeHtml(loc(p, "unit"))}</span>
        </p>
        ${price != null ? `<span class="price-from">$${price.toFixed(2)} <small>/ ${escapeHtml(loc(p, "unit"))}</small></span>` : ""}
        <a class="btn btn-primary btn-sm" href="#/product/${p.id}">${t("viewDetails")}</a>
      </div>
    </article>`;
}

function companyCardHtml(c) {
  return `
    <article class="card">
      <div class="card-body">
        <div class="company-head">
          <img class="company-logo" src="${companyLogo(c)}" alt="" />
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

async function renderHome() {
  const [companies, products] = await Promise.all([api.getCompanies(), api.getProducts()]);
  const regions = [...new Set(companies.map((c) => c.region))];

  document.getElementById("heroStats").innerHTML = `
    <div><strong>${companies.length}</strong><span>${t("statExporters")}</span></div>
    <div><strong>${products.length}</strong><span>${t("statProducts")}</span></div>
    <div><strong>${regions.length}</strong><span>${t("statRegions")}</span></div>`;

  document.getElementById("categoryGrid").innerHTML = state.categories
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

async function renderCompanyDirectory() {
  const filters = {
    region: document.getElementById("regionFilter").value,
    categoryId: document.getElementById("companyCategoryFilter").value,
    minRating: document.getElementById("ratingFilter").value
  };
  const companies = await api.getCompanies(filters);

  document.getElementById("companyGrid").innerHTML = companies.map(companyCardHtml).join("");
  document.getElementById("companyEmpty").classList.toggle("hidden", companies.length > 0);
}

// ---------- Products list ----------

async function renderProductList() {
  const categoryId = document.getElementById("productCategoryFilter").value;
  const products = await api.getProducts({ categoryId });

  document.getElementById("productGrid").innerHTML = products.map(productCardHtml).join("");
  document.getElementById("productEmpty").classList.toggle("hidden", products.length > 0);
}

// ---------- Company mini-site ----------

async function renderCompanyProfile(companyId) {
  const c = await api.getCompanyById(companyId);
  const box = document.getElementById("companyProfile");
  if (!c) {
    box.innerHTML = `<p class="empty-note">${t("noResults")}</p>`;
    return;
  }
  const companyProducts = await api.getProducts({ companyId: c.id });

  const certTiles = (c.certificates && c.certificates.length)
    ? c.certificates.map((item) => `<div class="placeholder-tile media-tile"><span><span class="tile-icon">\u{1F4C4}</span>${escapeHtml(item.title)}</span></div>`).join("")
    : ["tileCertificate", "tileLicense", "tileExportDoc", "tileQuality"]
        .map((key) => `<div class="placeholder-tile"><span><span class="tile-icon">\u{1F4C4}</span>${t(key)}</span></div>`).join("");

  const galleryTiles = (c.gallery && c.gallery.length)
    ? c.gallery.map((item) => `<div class="placeholder-tile media-tile"><span><span class="tile-icon">\u{1F5BC}️</span>${escapeHtml(item.title)}</span></div>`).join("")
    : ["tileFactory", "tileOffice", "tileProduction", "tileWarehouse"]
        .map((key) => `<div class="placeholder-tile"><span><span class="tile-icon">\u{1F5BC}️</span>${t(key)}</span></div>`).join("");

  const overviewItems = [
    c.revenue_band ? { label: t("fRevenueBand"), value: revenueBandLabel(c.revenue_band) } : null,
    c.founded_year ? { label: t("fFoundedYear"), value: c.founded_year } : null,
    c.employee_count ? { label: t("fEmployeeCount"), value: c.employee_count } : null,
    (c.export_countries && c.export_countries.length) ? { label: t("fExportCountries"), value: c.export_countries.join(", ") } : null
  ].filter(Boolean);

  box.innerHTML = `
    <div class="profile-card">
      <div class="profile-banner"></div>
      <div class="profile-main">
        <img class="profile-logo" src="${companyLogo(c)}" alt="" />
        <div class="profile-info">
          <h2>${escapeHtml(c.company_name)} ${trustBadgeHtml(c)}</h2>
          <div class="profile-meta">
            <span class="badge badge-teal">${categoryName(c.category_id)}</span>
            <span>\u{1F4CD} ${escapeHtml(c.region)}</span>
            ${starsHtml(c.rating)}
            ${statusBadge(c.status)}
          </div>
          <p>${escapeHtml(loc(c, "description"))}</p>
          ${c.about_en ? `<p class="about-text">${escapeHtml(loc(c, "about"))}</p>` : ""}
        </div>
        <div class="contact-card">
          <h4>${t("contactTitle")}</h4>
          <p>\u{1F4CD} ${escapeHtml(c.address)}</p>
          <p>\u{1F4DE} ${escapeHtml(c.phone)}</p>
          <p>✉️ <a href="mailto:${escapeHtml(c.email)}">${escapeHtml(c.email)}</a></p>
          <p>\u{1F310} <a href="${escapeHtml(c.website)}" target="_blank" rel="noopener">${escapeHtml(c.website)}</a></p>
        </div>
      </div>
      ${overviewItems.length ? `
        <div class="overview-strip">
          ${overviewItems.map((item) => `<div class="overview-item"><span>${escapeHtml(item.label)}</span><strong>${escapeHtml(String(item.value))}</strong></div>`).join("")}
        </div>` : ""}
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

async function renderProductDetail(productId) {
  const p = await api.getProductById(productId);
  const box = document.getElementById("productDetail");
  if (!p) {
    box.innerHTML = `<p class="empty-note">${t("noResults")}</p>`;
    return;
  }
  const [company, tiers] = await Promise.all([
    api.getCompanyById(p.company_id),
    api.getPriceTiers(p.id)
  ]);
  const images = productImages(p);

  const thumbs = images
    .map((src, i) => `<img src="${src}" class="${i === 0 ? "active" : ""}" onclick="swapGalleryImage(this)" alt="" />`)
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
        <img class="gallery-main" id="galleryMain" src="${images[0]}" alt="${escapeHtml(loc(p, "title"))}" />
        <div class="gallery-thumbs">${thumbs}</div>
      </div>
      <div class="product-info">
        <span class="badge">${categoryName(p.category_id)}</span>
        <h2>${escapeHtml(loc(p, "title"))}</h2>
        <p class="seller-line">${t("seller")}:
          ${company ? `<a href="#/company/${company.id}">${escapeHtml(company.company_name)}</a> · \u{1F4CD} ${escapeHtml(company.region)}` : "—"}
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

async function renderSearchResults(query) {
  document.getElementById("searchQueryLabel").textContent = query;
  const { products, companies } = await api.search(query);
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

async function renderDashboard() {
  const isVendor = state.role === "vendor";
  document.getElementById("dashboardLocked").classList.toggle("hidden", isVendor);
  document.getElementById("dashboardContent").classList.toggle("hidden", !isVendor);
  if (!isVendor) return;

  const c = await api.getCompanyById(state.companyId);
  if (c) {
    document.getElementById("cName").value = c.company_name;
    document.getElementById("cCategory").value = c.category_id || "";
    document.getElementById("cRegion").value = c.region;
    document.getElementById("cAboutEn").value = c.about_en || "";
    document.getElementById("cAboutUz").value = c.about_uz || "";
    document.getElementById("cDescEn").value = c.description_en;
    document.getElementById("cDescUz").value = c.description_uz || "";
    document.getElementById("cRevenueBand").value = c.revenue_band || "";
    document.getElementById("cFoundedYear").value = c.founded_year || "";
    document.getElementById("cEmployeeCount").value = c.employee_count || "";
    document.getElementById("cExportCountries").value = (c.export_countries || []).join(", ");
    document.getElementById("cPhone").value = c.phone;
    document.getElementById("cEmail").value = c.email;
    document.getElementById("cWebsite").value = c.website;
    document.getElementById("cAddress").value = c.address;

    document.getElementById("certificatesRows").innerHTML = "";
    (c.certificates || []).forEach((item) => addRepeaterRow("certificatesRows", item.title, item.url));
    document.getElementById("galleryRows").innerHTML = "";
    (c.gallery || []).forEach((item) => addRepeaterRow("galleryRows", item.title, item.url));

    document.getElementById("embedCodeBox").value = embedCodeFor(c.id);
  }

  await Promise.all([renderVendorProductTable(), renderVendorInquiries()]);
}

async function renderVendorProductTable() {
  const products = await api.getProducts({ companyId: state.companyId });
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

async function renderVendorInquiries() {
  const inquiries = await api.getInquiriesForCompany(state.companyId);
  document.getElementById("inquiryEmpty").classList.toggle("hidden", inquiries.length > 0);
  document.getElementById("vendorInquiryRows").innerHTML = inquiries
    .map((q) => {
      const date = new Date(q.created_at).toLocaleDateString(state.lang === "uz" ? "uz-UZ" : "en-GB");
      return `
        <tr>
          <td>${date}</td>
          <td>${escapeHtml(q.buyer_name)}<br /><small>${escapeHtml(q.buyer_email)}</small></td>
          <td>${q.product_title ? escapeHtml(q.product_title) : "—"}</td>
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

async function startProductEdit(productId) {
  const p = await api.getProductById(productId);
  if (!p) return;

  document.getElementById("pEditId").value = p.id;
  document.getElementById("pTitleEn").value = p.title_en;
  document.getElementById("pTitleUz").value = p.title_uz || "";
  document.getElementById("pCategory").value = p.category_id || "";
  document.getElementById("pDescEn").value = p.description_en;
  document.getElementById("pDescUz").value = p.description_uz || "";
  document.getElementById("pMoq").value = p.moq;
  document.getElementById("pUnit").value = p.unit_en;

  const tiers = await api.getPriceTiers(p.id);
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

async function removeProduct(productId) {
  if (!confirm(t("confirmDelete"))) return;
  try {
    await api.deleteProduct(productId);
    await renderVendorProductTable();
    showToast(t("productDeleted"), "success");
  } catch (err) {
    showToast(err.message || t("genericError"), "error");
  }
}

// ---------- Admin ----------

async function renderAdmin() {
  const isAdmin = state.role === "admin";
  document.getElementById("adminLocked").classList.toggle("hidden", isAdmin);
  document.getElementById("adminContent").classList.toggle("hidden", !isAdmin);
  if (!isAdmin) return;

  const stats = await api.getAdminStats();
  document.getElementById("adminStats").innerHTML = `
    <div class="stat-card"><strong>${stats.companies}</strong><span>${t("statCompanies")}</span></div>
    <div class="stat-card"><strong>${stats.pending_products}</strong><span>${t("statPendingProducts")}</span></div>
    <div class="stat-card"><strong>${stats.inquiries}</strong><span>${t("statInquiries")}</span></div>
    <div class="stat-card"><strong>${stats.users}</strong><span>${t("statUsers")}</span></div>`;
}

// ---------- Inquiry modal ----------

async function openInquiryModal(productId) {
  // Buyers don't need an account; guests are nudged to switch first.
  if (state.role === "guest") {
    showToast(t("guestInquiryHint"), "error");
    return;
  }
  const p = await api.getProductById(productId);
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

function copyText(text) {
  navigator.clipboard.writeText(text)
    .then(() => showToast(t("copied"), "success"))
    .catch(() => showToast(t("copyFailed"), "error"));
}


/* =====================================================================
   5. AUTH (login, logout, admin "open exporter account")
   ===================================================================== */

function renderAuthControls() {
  const box = document.getElementById("authControls");
  const isStaff = state.role === "vendor" || state.role === "admin";

  if (isStaff) {
    box.innerHTML = `
      <span class="auth-chip">${escapeHtml(state.userEmail || "")} · ${t(state.role === "admin" ? "roleAdmin" : "roleVendor")}</span>
      <button type="button" class="btn btn-ghost btn-sm" onclick="logout()">${t("logout")}</button>`;
  } else {
    box.innerHTML = `
      <div class="guest-toggle" role="group">
        <button type="button" class="${state.role === "guest" ? "active" : ""}" onclick="setGuestRole('guest')">${t("roleGuest")}</button>
        <button type="button" class="${state.role === "buyer" ? "active" : ""}" onclick="setGuestRole('buyer')">${t("roleBuyer")}</button>
      </div>
      <button type="button" class="btn btn-ghost btn-sm" onclick="openLoginModal()">${t("signIn")}</button>`;
  }

  document.getElementById("navDashboard").classList.toggle("hidden", state.role !== "vendor");
  document.getElementById("navAdmin").classList.toggle("hidden", state.role !== "admin");
}

function setGuestRole(role) {
  state.role = role;
  localStorage.setItem("b2e_role", role);
  renderAuthControls();
  router();
}

function logout() {
  state.token = null;
  state.role = "guest";
  state.companyId = null;
  state.userEmail = null;
  localStorage.removeItem("b2e_token");
  localStorage.removeItem("b2e_company_id");
  localStorage.removeItem("b2e_user_email");
  localStorage.setItem("b2e_role", "guest");
  renderAuthControls();
  location.hash = "#/home";
  router();
}

function openLoginModal() {
  document.getElementById("loginModal").classList.remove("hidden");
  document.getElementById("loginEmail").focus();
}

function closeLoginModal() {
  document.getElementById("loginModal").classList.add("hidden");
  document.getElementById("loginError").classList.add("hidden");
}

async function handleLoginSubmit(e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value;
  try {
    const res = await api.login(email, password);
    state.token = res.token;
    state.role = res.role;
    state.companyId = res.company_id;
    state.userEmail = res.email;
    localStorage.setItem("b2e_token", state.token);
    localStorage.setItem("b2e_role", state.role);
    localStorage.setItem("b2e_user_email", state.userEmail);
    if (state.companyId) localStorage.setItem("b2e_company_id", state.companyId);
    else localStorage.removeItem("b2e_company_id");

    closeLoginModal();
    e.target.reset();
    renderAuthControls();
    showToast(t("loginSuccess"), "success");
    location.hash = state.role === "admin" ? "#/admin" : "#/dashboard";
    router();
  } catch (err) {
    const errBox = document.getElementById("loginError");
    errBox.textContent = err.message || t("loginFailed");
    errBox.classList.remove("hidden");
  }
}

async function handleExporterFormSubmit(e) {
  e.preventDefault();
  try {
    const res = await api.createExporter({
      company_name: document.getElementById("exCompanyName").value.trim(),
      contact_email: document.getElementById("exEmail").value.trim(),
      contact_phone: document.getElementById("exPhone").value.trim()
    });
    const box = document.getElementById("exporterCredentials");
    box.classList.remove("hidden");
    box.innerHTML = `
      <p>${t("exporterCreated")}</p>
      <p><strong>${t("fEmail")}:</strong> ${escapeHtml(res.login_email)}</p>
      <p><strong>${t("tempPassword")}:</strong> <code>${escapeHtml(res.temp_password)}</code></p>
      <button type="button" class="btn btn-ghost btn-sm" onclick="copyText('${escapeHtml(res.login_email)} / ${escapeHtml(res.temp_password)}')">${t("copyCredentials")}</button>`;
    e.target.reset();
    await renderAdmin();
  } catch (err) {
    showToast(err.message || t("genericError"), "error");
  }
}


/* =====================================================================
   6. PROFILE CONSTRUCTOR (tabs, repeaters) + AI ASSISTANT WIDGET
   ===================================================================== */

function setupTabs() {
  document.querySelectorAll(".tabs .tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tabs .tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      document.querySelectorAll(".tab-pane").forEach((pane) => {
        pane.classList.toggle("hidden", pane.dataset.tabPane !== btn.dataset.tab);
      });
    });
  });
}

function repeaterRowHtml(title, url) {
  return `
    <div class="repeater-row">
      <input type="text" class="repeater-title" placeholder="${t("repeaterTitlePh")}" value="${escapeHtml(title || "")}" />
      <input type="text" class="repeater-url" placeholder="${t("repeaterUrlPh")}" value="${escapeHtml(url || "")}" />
      <button type="button" class="btn btn-danger btn-sm" onclick="this.closest('.repeater-row').remove()">×</button>
    </div>`;
}

function addRepeaterRow(containerId, title, url) {
  document.getElementById(containerId).insertAdjacentHTML("beforeend", repeaterRowHtml(title, url));
}

function readRepeaterRows(containerId) {
  return [...document.querySelectorAll(`#${containerId} .repeater-row`)]
    .map((row) => ({
      title: row.querySelector(".repeater-title").value.trim(),
      url: row.querySelector(".repeater-url").value.trim()
    }))
    .filter((item) => item.title);
}

function embedCodeFor(companyId) {
  const url = `${location.origin}${location.pathname}#/widget/${companyId}`;
  return `<iframe src="${url}" width="380" height="110" style="border:0;border-radius:12px;" loading="lazy"></iframe>`;
}

function copyEmbedCode() {
  copyText(document.getElementById("embedCodeBox").value);
}

// ---------- AI assistant ----------

let aiDraft = null;

function openAiPanel() {
  document.getElementById("aiPanel").classList.remove("hidden");
}

function closeAiPanel() {
  document.getElementById("aiPanel").classList.add("hidden");
}

async function runAiGenerate() {
  const pitch = document.getElementById("aiPitch").value.trim();
  if (!pitch) return;

  const btn = document.getElementById("aiGenerateBtn");
  btn.disabled = true;
  btn.textContent = t("aiGenerating");
  try {
    const companyName = document.getElementById("cName").value.trim() || "this company";
    aiDraft = await api.generateAiProfile({ pitch, company_name: companyName });
    renderAiResult();
  } catch (err) {
    showToast(err.message || t("aiFailed"), "error");
  } finally {
    btn.disabled = false;
    btn.textContent = t("aiGenerateBtn");
  }
}

function renderAiResult() {
  const box = document.getElementById("aiResult");
  box.classList.remove("hidden");
  const products = aiDraft.suggested_products || [];
  const productsHtml = products
    .map((p, i) => `
      <label class="ai-product-row">
        <input type="checkbox" class="ai-product-check" data-index="${i}" checked />
        <span><strong>${escapeHtml(p.title_en)}</strong> — ${escapeHtml(p.description_en)} (${escapeHtml(p.unit_en)})</span>
      </label>`)
    .join("");

  box.innerHTML = `
    <h4>${t("aiAboutDraft")}</h4>
    <p class="ai-about-preview">${escapeHtml(aiDraft.about_en)}</p>
    <h4>${t("aiSuggestedProducts")}</h4>
    ${productsHtml || `<p class="empty-note">${t("noResults")}</p>`}
    <button type="button" class="btn btn-primary" onclick="applyAiDraft()">${t("aiApplyBtn")}</button>`;
}

function applyAiDraft() {
  if (!aiDraft) return;

  document.getElementById("cAboutEn").value = aiDraft.about_en || "";
  document.getElementById("cAboutUz").value = aiDraft.about_uz || "";
  if (aiDraft.suggested_category_id) document.getElementById("cCategory").value = aiDraft.suggested_category_id;

  const checkedIndexes = [...document.querySelectorAll(".ai-product-check:checked")].map((el) => Number(el.dataset.index));
  const accepted = (aiDraft.suggested_products || []).filter((_, i) => checkedIndexes.includes(i));
  if (accepted.length) {
    const first = accepted[0];
    document.getElementById("pTitleEn").value = first.title_en || "";
    document.getElementById("pTitleUz").value = first.title_uz || "";
    document.getElementById("pDescEn").value = first.description_en || "";
    document.getElementById("pDescUz").value = first.description_uz || "";
    document.getElementById("pUnit").value = first.unit_en || "";
    document.getElementById("productForm").scrollIntoView({ behavior: "smooth", block: "center" });
  }

  closeAiPanel();
  document.querySelector('.tab-btn[data-tab="about"]').click();
  showToast(t("aiApplied"), "success");
}


/* =====================================================================
   7. ROUTER (hash-based: #/home, #/companies, #/product/3 ...)
   ===================================================================== */

const ROUTES = ["home", "companies", "products", "company", "product", "search", "dashboard", "admin", "widget"];

async function router() {
  const hash = location.hash || "#/home";
  const parts = hash.replace(/^#\//, "").split("/");
  let view = parts[0] || "home";
  const param = decodeURIComponent(parts[1] || "");

  if (!ROUTES.includes(view)) view = "home";

  document.body.classList.toggle("widget-mode", view === "widget");

  try {
    if (view === "home") await renderHome();
    if (view === "companies") await renderCompanyDirectory();
    if (view === "products") {
      if (param) document.getElementById("productCategoryFilter").value = param;
      await renderProductList();
    }
    if (view === "company") await renderCompanyProfile(param);
    if (view === "product") await renderProductDetail(param);
    if (view === "search") await renderSearchResults(param);
    if (view === "dashboard") await renderDashboard();
    if (view === "admin") await renderAdmin();
    if (view === "widget") await renderWidget(param);
  } catch (err) {
    console.error(err);
    showToast(t("loadError"), "error");
  }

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

// Stripped, iframe-friendly profile snippet for embedding on the exporter's own site.
async function renderWidget(companyId) {
  const c = await api.getCompanyById(companyId);
  const box = document.getElementById("widgetCard");
  if (!c) {
    box.innerHTML = `<p class="empty-note">${t("noResults")}</p>`;
    return;
  }
  box.innerHTML = `
    <img class="widget-logo" src="${companyLogo(c)}" alt="" />
    <div class="widget-body">
      <h4>${escapeHtml(c.company_name)} ${trustBadgeHtml(c)}</h4>
      <div class="profile-meta">${starsHtml(c.rating)} <span>\u{1F4CD} ${escapeHtml(c.region)}</span></div>
      <a class="btn btn-primary btn-sm" href="${location.origin}${location.pathname}#/company/${c.id}" target="_blank" rel="noopener">${t("viewFullProfile")}</a>
    </div>`;
}


/* =====================================================================
   8. LANGUAGE / EVENTS / INIT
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

async function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem("b2e_lang", lang);
  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  applyStaticTranslations();
  await populateFilterSelects();
  renderAuthControls();
  await router();
}

// Fill the filter <select> elements, preserving current selections.
async function populateFilterSelects() {
  const companies = await api.getCompanies();
  const regions = [...new Set(companies.map((c) => c.region).filter(Boolean))].sort();

  const fill = (select, options, allLabel) => {
    const current = select.value;
    select.innerHTML = `<option value="">${allLabel}</option>` +
      options.map((opt) => `<option value="${opt.value}">${opt.label}</option>`).join("");
    select.value = current;
  };

  fill(document.getElementById("regionFilter"), regions.map((r) => ({ value: r, label: r })), t("allRegions"));

  const categoryOptions = state.categories.map((c) => ({ value: c.id, label: loc(c, "name") }));
  fill(document.getElementById("companyCategoryFilter"), categoryOptions, t("allCategories"));
  fill(document.getElementById("productCategoryFilter"), categoryOptions, t("allCategories"));

  // Dashboard product form category select (no "all" option)
  const pCategory = document.getElementById("pCategory");
  const currentPCat = pCategory.value;
  pCategory.innerHTML = state.categories.map((c) => `<option value="${c.id}">${loc(c, "name")}</option>`).join("");
  if (currentPCat) pCategory.value = currentPCat;

  // Dashboard company form category select (with a blank option)
  const cCategory = document.getElementById("cCategory");
  const currentCCat = cCategory.value;
  cCategory.innerHTML = `<option value="">—</option>` +
    state.categories.map((c) => `<option value="${c.id}">${loc(c, "name")}</option>`).join("");
  if (currentCCat) cCategory.value = currentCCat;
}

async function handleCompanyFormSubmit(e) {
  e.preventDefault();
  try {
    await api.updateCompany(state.companyId, {
      company_name: document.getElementById("cName").value.trim(),
      category_id: document.getElementById("cCategory").value ? Number(document.getElementById("cCategory").value) : null,
      region: document.getElementById("cRegion").value.trim(),
      about_en: document.getElementById("cAboutEn").value.trim(),
      about_uz: document.getElementById("cAboutUz").value.trim(),
      description_en: document.getElementById("cDescEn").value.trim(),
      description_uz: document.getElementById("cDescUz").value.trim(),
      revenue_band: document.getElementById("cRevenueBand").value,
      founded_year: document.getElementById("cFoundedYear").value ? Number(document.getElementById("cFoundedYear").value) : null,
      employee_count: document.getElementById("cEmployeeCount").value,
      export_countries: document.getElementById("cExportCountries").value.split(",").map((s) => s.trim()).filter(Boolean),
      phone: document.getElementById("cPhone").value.trim(),
      email: document.getElementById("cEmail").value.trim(),
      website: document.getElementById("cWebsite").value.trim(),
      address: document.getElementById("cAddress").value.trim(),
      certificates: readRepeaterRows("certificatesRows"),
      gallery: readRepeaterRows("galleryRows")
    });
    document.getElementById("embedCodeBox").value = embedCodeFor(state.companyId);
    await populateFilterSelects();
    showToast(t("companySaved"), "success");
  } catch (err) {
    showToast(err.message || t("genericError"), "error");
  }
}

async function handleProductFormSubmit(e) {
  e.preventDefault();
  const editId = document.getElementById("pEditId").value;
  const unit = document.getElementById("pUnit").value.trim();
  const data = {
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

  try {
    if (editId) {
      await api.updateProduct(editId, data, tiers);
      showToast(t("productUpdated"), "success");
    } else {
      await api.createProduct(data, tiers);
      showToast(t("productAdded"), "success");
    }
    cancelProductEdit();
    await renderVendorProductTable();
  } catch (err) {
    showToast(err.message || t("genericError"), "error");
  }
}

async function handleInquiryFormSubmit(e) {
  e.preventDefault();
  const productId = Number(document.getElementById("inquiryProductId").value);
  try {
    await api.createInquiry({
      product_id: productId,
      buyer_name: document.getElementById("buyerName").value.trim(),
      buyer_email: document.getElementById("buyerEmail").value.trim(),
      quantity: Number(document.getElementById("buyerQuantity").value),
      message: document.getElementById("buyerMessage").value.trim()
    });
    e.target.reset();
    closeInquiryModal();
    showToast(t("inquirySent"), "success");
  } catch (err) {
    showToast(err.message || t("genericError"), "error");
  }
}

function setupEvents() {
  // Language buttons
  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
  });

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

  // Auth
  document.getElementById("loginForm").addEventListener("submit", handleLoginSubmit);
  document.getElementById("loginModal").addEventListener("click", (e) => {
    if (e.target.id === "loginModal") closeLoginModal();
  });

  // Admin: open exporter account
  document.getElementById("exporterForm").addEventListener("submit", handleExporterFormSubmit);

  // Vendor dashboard forms
  document.getElementById("companyForm").addEventListener("submit", handleCompanyFormSubmit);
  document.getElementById("productForm").addEventListener("submit", handleProductFormSubmit);

  // Inquiry form
  document.getElementById("inquiryForm").addEventListener("submit", handleInquiryFormSubmit);
  document.getElementById("inquiryModal").addEventListener("click", (e) => {
    if (e.target.id === "inquiryModal") closeInquiryModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeInquiryModal();
      closeLoginModal();
      closeAiPanel();
    }
  });

  window.addEventListener("hashchange", () => router());
}

async function init() {
  state.categories = await api.getCategories();
  setupEvents();
  setupTabs();
  await populateFilterSelects();

  document.querySelectorAll(".lang-switch button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });
  applyStaticTranslations();
  renderAuthControls();
  await router();
}

document.addEventListener("DOMContentLoaded", () => {
  init().catch((err) => {
    console.error(err);
    showToast(t("loadError"), "error");
  });
});
