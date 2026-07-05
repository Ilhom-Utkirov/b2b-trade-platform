# B2B Global Trade Platform — Frontend MVP

## Loyiha maqsadi

Ushbu loyiha xalqaro xaridorlar va ishlab chiqaruvchi/supplier kompaniyalarni bog‘laydigan **B2B marketplace** frontend MVP hisoblanadi. Platforma Alibaba uslubidagi sourcing tajribasidan ilhomlanadi, lekin to‘g‘ridan-to‘g‘ri nusxa emas. Asosiy farqi — platformada mahsulot topish, supplier bilan bog‘lanish va **bojxona/eksport-import hujjatlari workflow**ni boshlash imkoniyati bo‘ladi.

## Asosiy g‘oya

Buyer quyidagi flow orqali yuradi:

```text
Homepage → Product Detail → Supplier Profile → RFQ / Inquiry → Order → Customs Workflow
```

Platforma quyidagilarni ta’minlashi kerak:

- Mahsulot qidirish
- Manufacturer/supplier qidirish
- Supplier profilini ko‘rish
- Product detail sahifasida narx, MOQ, variantlar va specification ko‘rish
- Quote/RFQ yuborish
- Chat yoki inquiry orqali supplier bilan bog‘lanish
- Invoice, contract, packing list va boshqa hujjatlar workflowini boshlash
- Buyer protection va supplier verification signalini ko‘rsatish

## MVP sahifalari

1. **Homepage**
2. **Product Detail Page**
3. **Supplier Profile Page**
4. **RFQ / Inquiry Page**
5. **Customs Workflow Page**
6. **Buyer Center / Orders Preview**
7. **Supplier Join CTA**

## Tavsiya etilgan frontend stack

- React
- TypeScript
- Tailwind CSS
- Vite
- React Router
- Lucide React icons
- Dummy JSON data

## Muhim cheklov

Alibaba logosi, nomi, ikonkalari, ranglarini aynan copy qilish mumkin emas. Dizayn faqat umumiy B2B marketplace UX prinsiplaridan ilhomlangan bo‘lishi kerak.

## Natija

Agent quyidagilarni yaratishi kerak:

- Ishlaydigan React frontend
- Responsive desktop + mobile dizayn
- Reusable componentlar
- Dummy data
- Clean project structure
- Navigation flow
- Product detail va supplier profile sahifalari
- Customs automation section
