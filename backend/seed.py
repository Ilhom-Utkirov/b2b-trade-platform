"""
Seeds the database with the same demo data that used to live in the
frontend mock `DB` object (script.js), so the site isn't empty once the
backend is connected. Runs once on startup if the categories table is empty.
"""

from sqlalchemy.orm import Session

import auth
import models

CATEGORIES = [
    dict(id=1, name_en="Textiles & Garments", name_uz="To‘qimachilik",
         icon="\U0001F9F5", desc_en="Yarn, fabrics, apparel", desc_uz="Ip, mato, kiyim"),
    dict(id=2, name_en="Food & Dried Fruits", name_uz="Oziq-ovqat va quruq meva",
         icon="\U0001F347", desc_en="Raisins, apricots, nuts, juices",
         desc_uz="Mayiz, turshak, yong‘oq, sharbat"),
    dict(id=3, name_en="Construction Materials", name_uz="Qurilish mollari",
         icon="\U0001F9F1", desc_en="Tiles, cement, plaster", desc_uz="Kafel, sement, suvoq"),
    dict(id=4, name_en="Agriculture", name_uz="Qishloq xo‘jaligi",
         icon="\U0001F33E", desc_en="Fresh produce, seeds", desc_uz="Yangi mahsulot, urug‘lar"),
    dict(id=5, name_en="Leather & Footwear", name_uz="Charm va poyabzal",
         icon="\U0001F9E5", desc_en="Leather goods, shoes", desc_uz="Charm buyumlar, poyabzal"),
    dict(id=6, name_en="Chemicals & Fertilizers", name_uz="Kimyo va o‘g‘itlar",
         icon="⚗️", desc_en="Fertilizers, industrial chems",
         desc_uz="O‘g‘itlar, sanoat kimyosi"),
]

COMPANIES = [
    dict(id=1, company_name="Zarafshon Textile LLC", category_id=1, region="Tashkent", rating=4.9,
         status="approved",
         description_en="Vertically integrated cotton mill producing combed yarn, knit fabric and "
                         "ready-made garments. OEKO-TEX certified, exporting since 2009.",
         description_uz="Taralgan ip, trikotaj mato va tayyor kiyim ishlab chiqaruvchi to‘liq "
                         "siklli paxta korxonasi. OEKO-TEX sertifikatiga ega, 2009-yildan beri "
                         "eksport qiladi.",
         address="Yunusabad district, Tashkent, Uzbekistan", phone="+998 71 200 11 22",
         email="export@zarafshon.uz", website="https://zarafshon.uz"),
    dict(id=2, company_name="Samarkand Golden Fruits", category_id=2, region="Samarkand", rating=4.8,
         status="approved",
         description_en="Family-owned processor of sun-dried raisins, apricots and walnut kernels. "
                         "HACCP certified, shipping to 18 countries.",
         description_uz="Quyoshda quritilgan mayiz, turshak va yong‘oq mag‘zini qayta "
                         "ishlovchi oilaviy korxona. HACCP sertifikatiga ega, 18 davlatga yetkazib "
                         "beradi.",
         address="Registan street 14, Samarkand, Uzbekistan", phone="+998 66 233 44 55",
         email="sales@samgold.uz", website="https://samgold.uz"),
    dict(id=3, company_name="Fergana Ceramics Group", category_id=3, region="Fergana", rating=4.5,
         status="approved",
         description_en="Manufacturer of glazed ceramic tiles and gypsum-based building mixes with "
                         "40,000 m² monthly capacity.",
         description_uz="Oyiga 40 000 m² quvvatga ega sirlangan kafel va gips asosidagi "
                         "qurilish aralashmalari ishlab chiqaruvchisi.",
         address="Industrial zone 3, Fergana, Uzbekistan", phone="+998 73 244 55 66",
         email="info@ferceram.uz", website="https://ferceram.uz"),
    dict(id=4, company_name="Bukhara Silk House", category_id=1, region="Bukhara", rating=4.7,
         status="approved",
         description_en="Atelier producing handwoven adras and silk fabrics using traditional ikat "
                         "techniques for fashion houses worldwide.",
         description_uz="An’anaviy ikat texnikasida qo‘lda to‘qilgan adras va ipak "
                         "matolarni dunyo moda uylari uchun ishlab chiqaruvchi ustaxona.",
         address="Old city, Bukhara, Uzbekistan", phone="+998 65 221 33 44",
         email="hello@bukharasilk.uz", website="https://bukharasilk.uz"),
    dict(id=5, company_name="Andijan AgroExport", category_id=4, region="Andijan", rating=4.3,
         status="approved",
         description_en="Cooperative of 120 farms exporting fresh melons, stone fruit and "
                         "vegetables with cold-chain logistics.",
         description_uz="Sovuq zanjir logistikasi bilan yangi qovun, danakli meva va sabzavot "
                         "eksport qiluvchi 120 fermer kooperativi.",
         address="Bobur avenue 8, Andijan, Uzbekistan", phone="+998 74 223 77 88",
         email="trade@andijanagro.uz", website="https://andijanagro.uz"),
    dict(id=6, company_name="Khorezm Leather Co.", category_id=5, region="Khorezm", rating=4.1,
         status="approved",
         description_en="Tannery and garment factory producing genuine leather jackets, bags and "
                         "accessories for European brands.",
         description_uz="Yevropa brendlari uchun tabiiy charm kurtkalar, sumkalar va aksessuarlar "
                         "ishlab chiqaruvchi teri zavodi va fabrika.",
         address="Urganch, Khorezm region, Uzbekistan", phone="+998 62 224 66 77",
         email="export@khorezmleather.uz", website="https://khorezmleather.uz"),
    dict(id=7, company_name="Navoi ChemPlant", category_id=6, region="Navoi", rating=4.4,
         status="approved",
         description_en="Producer of nitrogen fertilizers and industrial chemicals with rail "
                         "access to all CIS markets.",
         description_uz="Barcha MDH bozorlariga temir yo‘l orqali chiqish imkoniga ega azotli "
                         "o‘g‘itlar va sanoat kimyosi ishlab chiqaruvchisi.",
         address="Navoi industrial zone, Uzbekistan", phone="+998 79 225 88 99",
         email="sales@navoichem.uz", website="https://navoichem.uz"),
    dict(id=8, company_name="Namangan Fruit Concentrates", category_id=2, region="Namangan",
         rating=3.9, status="approved",
         description_en="Juice concentrate plant processing apples, cherries and pomegranates "
                         "into 70 Brix concentrates in aseptic packaging.",
         description_uz="Olma, gilos va anorni aseptik qadoqdagi 70 Brix konsentratlarga qayta "
                         "ishlovchi sharbat zavodi.",
         address="Namangan, Uzbekistan", phone="+998 69 227 11 22",
         email="office@namanganfruit.uz", website="https://namanganfruit.uz"),
]

PRODUCTS = [
    dict(id=1, company_id=1, category_id=1, title_en="Combed Cotton Yarn Ne 30/1",
         title_uz="Taralgan paxta ipi Ne 30/1",
         description_en="Ring-spun combed yarn from premium Uzbek cotton. Consistent quality for "
                         "knitting and weaving, USTER tested, export packing on cones.",
         description_uz="Yuqori navli o‘zbek paxtasidan ring usulida yigirilgan taralgan ip. "
                         "Trikotaj va to‘qish uchun barqaror sifat, USTER sinovidan o‘tgan.",
         moq=5000, unit_en="kg", unit_uz="kg", emoji="\U0001F9F6"),
    dict(id=2, company_id=1, category_id=1, title_en="Cotton T-Shirts 180 gsm",
         title_uz="Paxta futbolkalar (180 g/m²)",
         description_en="Crew-neck T-shirts, 100% combed cotton 180 gsm. Custom colors, sizes "
                         "S-3XL, private label and custom printing available.",
         description_uz="100% taralgan paxtadan 180 g/m² futbolkalar. Turli ranglar, S-3XL "
                         "o‘lchamlar, xususiy brend va bosma xizmatlari mavjud.",
         moq=1000, unit_en="pcs", unit_uz="dona", emoji="\U0001F455"),
    dict(id=3, company_id=4, category_id=1, title_en="Handwoven Adras Silk Fabric",
         title_uz="Qo‘lda to‘qilgan adras matosi",
         description_en="Traditional ikat-dyed adras, 50% silk 50% cotton, width 40 cm. Each batch "
                         "is unique - ideal for fashion and interior brands.",
         description_uz="An’anaviy ikat usulida bo‘yalgan adras, 50% ipak 50% paxta, eni "
                         "40 sm. Har bir partiya noyob - moda va interyer brendlari uchun.",
         moq=300, unit_en="m", unit_uz="m", emoji="\U0001F9E3"),
    dict(id=4, company_id=2, category_id=2, title_en="Golden Sultana Raisins",
         title_uz="“Sultoni” oltin mayiz",
         description_en="Sun-dried golden sultanas, size jumbo, moisture max 15%. Packed in 10 kg "
                         "cartons, full export documentation provided.",
         description_uz="Quyoshda quritilgan yirik oltin mayiz, namligi maks. 15%. 10 kg karton "
                         "qutilarda, to‘liq eksport hujjatlari bilan.",
         moq=1000, unit_en="kg", unit_uz="kg", emoji="\U0001F347"),
    dict(id=5, company_id=2, category_id=2, title_en="Sun-Dried Apricots",
         title_uz="Quyoshda quritilgan turshak",
         description_en="Natural dried apricots without sulfur, grades industrial and table. "
                         "Sweet Samarkand varieties, harvest of this season.",
         description_uz="Oltingugurtsiz tabiiy turshak, sanoat va dasturxon navlari. Shirin "
                         "Samarqand navlari, shu mavsum hosili.",
         moq=500, unit_en="kg", unit_uz="kg", emoji="\U0001F351"),
    dict(id=6, company_id=2, category_id=2, title_en="Walnut Kernels - Light Halves",
         title_uz="Yong‘oq mag‘zi - oq yarmlar",
         description_en="Hand-cracked walnut kernels, light halves 80%+. Vacuum packed, lab "
                         "tested for aflatoxin, ready for EU import.",
         description_uz="Qo‘lda chaqilgan yong‘oq mag‘zi, oq yarmlar 80%+. Vakuum "
                         "qadoqlangan, aflatoksinga tekshirilgan, EI importiga tayyor.",
         moq=500, unit_en="kg", unit_uz="kg", emoji="\U0001F330"),
    dict(id=7, company_id=3, category_id=3, title_en="Glazed Ceramic Wall Tiles 30×60",
         title_uz="Sirlangan devor kafeli 30×60",
         description_en="First-grade glazed tiles, matte and gloss finishes, 12 designs in stock. "
                         "Palletized sea-freight packing.",
         description_uz="Birinchi nav sirlangan kafel, mat va yaltiroq, omborda 12 xil dizayn. "
                         "Dengiz tashuviga mos palletlangan qadoq.",
         moq=500, unit_en="m²", unit_uz="m²", emoji="\U0001F9F1"),
    dict(id=8, company_id=3, category_id=3, title_en="Gypsum Plaster (25 kg bags)",
         title_uz="Gips suvoq aralashmasi (25 kg)",
         description_en="Machine-grade gypsum plaster for interior walls. White, high adhesion, "
                         "25 kg moisture-proof bags.",
         description_uz="Ichki devorlar uchun mashina usulidagi gips suvoq. Oq, yuqori "
                         "yopishqoqlik, namga chidamli 25 kg qoplar.",
         moq=2000, unit_en="bags", unit_uz="qop", emoji="\U0001F3D7️"),
    dict(id=9, company_id=5, category_id=4, title_en="Fresh “Torpedo” Melons",
         title_uz="Yangi “Torpedo” qovunlari",
         description_en="Famous Uzbek Mirzachul melons, 4-8 kg each, brix 14+. Air and "
                         "refrigerated truck delivery in season (July-October).",
         description_uz="Mashhur Mirzacho‘l qovunlari, har biri 4-8 kg, brix 14+. Mavsumda "
                         "(iyul-oktabr) avia va refrijerator yetkazib berish.",
         moq=10000, unit_en="kg", unit_uz="kg", emoji="\U0001F348"),
    dict(id=10, company_id=6, category_id=5, title_en="Genuine Leather Jackets",
         title_uz="Tabiiy charm kurtkalar",
         description_en="Men's and women's jackets from full-grain sheep leather. OEM production "
                         "for European brands, 30-day lead time.",
         description_uz="To‘liq donali qo‘y terisidan erkaklar va ayollar kurtkalari. "
                         "Yevropa brendlari uchun OEM ishlab chiqarish, 30 kunlik muddat.",
         moq=200, unit_en="pcs", unit_uz="dona", emoji="\U0001F9E5"),
    dict(id=11, company_id=7, category_id=6, title_en="Urea Fertilizer N46% (prilled)",
         title_uz="Karbamid o‘g‘iti N46% (granula)",
         description_en="Prilled urea 46% nitrogen in 50 kg PP bags or big-bags. FCA/DAP terms, "
                         "monthly volume up to 5,000 t.",
         description_uz="50 kg PP qoplarda yoki big-bag‘larda 46% azotli granulali karbamid. "
                         "FCA/DAP shartlari, oylik hajm 5 000 tonnagacha.",
         moq=25, unit_en="t", unit_uz="t", emoji="\U0001F331"),
    dict(id=12, company_id=8, category_id=2, title_en="Apple Juice Concentrate 70 Brix",
         title_uz="Olma sharbati konsentrati (70 Brix)",
         description_en="Clarified apple juice concentrate, acidity 1.5-2.5%, aseptic bags in "
                         "steel drums. Full EU lab analysis per batch.",
         description_uz="Tiniqlashtirilgan olma sharbati konsentrati, kislotaligi 1,5-2,5%, "
                         "po‘lat bochkalarda aseptik qoplar. Har partiya uchun EI tahlili.",
         moq=5, unit_en="t", unit_uz="t", emoji="\U0001F34E"),
]

PRICE_TIERS = [
    dict(product_id=1, min_qty=5000, price=2.85), dict(product_id=1, min_qty=10000, price=2.70),
    dict(product_id=1, min_qty=20000, price=2.55),
    dict(product_id=2, min_qty=1000, price=2.90), dict(product_id=2, min_qty=5000, price=2.55),
    dict(product_id=2, min_qty=10000, price=2.30),
    dict(product_id=3, min_qty=300, price=11.50), dict(product_id=3, min_qty=1000, price=10.20),
    dict(product_id=3, min_qty=3000, price=9.00),
    dict(product_id=4, min_qty=1000, price=2.40), dict(product_id=4, min_qty=5000, price=2.15),
    dict(product_id=4, min_qty=10000, price=1.95),
    dict(product_id=5, min_qty=500, price=3.80), dict(product_id=5, min_qty=2000, price=3.40),
    dict(product_id=5, min_qty=5000, price=3.10),
    dict(product_id=6, min_qty=500, price=6.80), dict(product_id=6, min_qty=2000, price=6.20),
    dict(product_id=6, min_qty=5000, price=5.70),
    dict(product_id=7, min_qty=500, price=6.40), dict(product_id=7, min_qty=2000, price=5.80),
    dict(product_id=7, min_qty=5000, price=5.20),
    dict(product_id=8, min_qty=2000, price=1.90), dict(product_id=8, min_qty=10000, price=1.70),
    dict(product_id=8, min_qty=20000, price=1.50),
    dict(product_id=9, min_qty=10000, price=0.85), dict(product_id=9, min_qty=20000, price=0.75),
    dict(product_id=9, min_qty=40000, price=0.65),
    dict(product_id=10, min_qty=200, price=48.00), dict(product_id=10, min_qty=500, price=43.00),
    dict(product_id=10, min_qty=1000, price=39.00),
    dict(product_id=11, min_qty=25, price=295.00), dict(product_id=11, min_qty=100, price=280.00),
    dict(product_id=11, min_qty=500, price=265.00),
    dict(product_id=12, min_qty=5, price=1150.00), dict(product_id=12, min_qty=20, price=1080.00),
    dict(product_id=12, min_qty=40, price=990.00),
]

# Demo accounts. CHANGE THESE before any real deployment.
DEMO_ADMIN = dict(email="admin@b2e.uz", password="admin123")
DEMO_VENDOR = dict(email="vendor@zarafshon.uz", password="vendor123", company_id=1)


def run_seed(db: Session) -> None:
    if db.query(models.Category).first():
        return  # already seeded

    for row in CATEGORIES:
        db.add(models.Category(**row))

    admin_user = models.User(
        email=DEMO_ADMIN["email"], role="admin",
        password_hash=auth.hash_password(DEMO_ADMIN["password"]),
    )
    db.add(admin_user)

    vendor_user = models.User(
        email=DEMO_VENDOR["email"], role="vendor",
        password_hash=auth.hash_password(DEMO_VENDOR["password"]),
    )
    db.add(vendor_user)
    db.flush()  # get vendor_user.id

    for row in COMPANIES:
        company_kwargs = dict(row)
        if company_kwargs["id"] == DEMO_VENDOR["company_id"]:
            company_kwargs["user_id"] = vendor_user.id
        db.add(models.Company(**company_kwargs))

    for row in PRODUCTS:
        db.add(models.Product(status="approved", **row))

    for row in PRICE_TIERS:
        db.add(models.PriceTier(**row))

    db.commit()
