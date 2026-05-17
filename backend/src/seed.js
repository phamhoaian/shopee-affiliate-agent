import db from './db.js'

const posts = [
  {
    product_name: 'Serum Vitamin C XYZ',
    category: 'lam dep',
    platform: 'facebook',
    status: 'pending_review',
    caption: `Dang tim serum duong trang ma khong muon bo ra ca trieu dong? 

Minh vua dung thu Serum Vitamin C nay duoc 3 tuan va that su bat ngo voi ket qua - da sang hon ro ret, may vet tham sau mun mo di han ma gia chi co 185,000d.

- Duong trang chuyen sau - thay ro sau 2 tuan
- Mo tham nam, vet toi
- Chong oxy hoa, bao ve da
- Khong paraben - an toan cho da nhay cam

Da co 8,500+ nguoi mua va danh gia 4.8/5 - kho ma sai duoc voi con so do.

Nhan vao link ben duoi de xem gia hien tai tren Shopee nhe
https://shp.ee/example`,
    hashtags: '#serum #duong_trang #skincare #mua_sam_shopee #ad',
    hook: 'Dang tim serum duong trang ma khong muon bo ra ca trieu dong?',
    script: null,
    notes: 'Anh: flat lay san pham + background trang',
    affiliate_link: 'https://shp.ee/example',
  },
  {
    product_name: 'Serum Vitamin C XYZ',
    category: 'lam dep',
    platform: 'instagram',
    status: 'pending_review',
    caption: `Toi da ton hon 1 trieu cho serum duong trang truoc khi tim ra cai nay

Ba tuan truoc da toi: tham, xin mau, dung du thu ma khong thay khac. Roi toi thu Serum Vitamin C nay - gia 185,000d.

Tuan dau: da mem hon.
Tuan hai: may vet tham sau mun bat dau mo.
Tuan ba: nguoi quen hoi toi dung gi

Cong thuc khong paraben, phu hop ca da nhay cam. 8,500+ nguoi mua - rating 4.8/5 tren Shopee.

Link mua trong bio nhe #ad`,
    hashtags: '#skincare #serum #duong_da #lam_dep #duong_trang #vitamincserum #skincareroutine #review_skincare_vn #shopeeVN #beautyVietnam #ad',
    hook: 'Toi da ton hon 1 trieu cho serum duong trang truoc khi tim ra cai nay',
    script: null,
    notes: 'Dang hashtag block vao comment dau tien ngay sau khi post.',
    affiliate_link: 'https://shp.ee/example',
  },
  {
    product_name: 'Serum Vitamin C XYZ',
    category: 'lam dep',
    platform: 'tiktok',
    status: 'pending_review',
    caption: 'Serum 185k rating 4.8/5, 8500+ nguoi mua - thu 3 tuan va day la ket qua that #shopee #skincare #fyp #ad',
    hashtags: '#shopee #fyp #xuhuong #skincare #serum #lam_dep #duong_trang #ad',
    hook: 'Toi tuong serum re thi khong the xin - cho den khi thu cai nay.',
    script: `0-3s: Hook - noi thang vao cam
3-8s: Da truoc: "Da toi luc do tham, xin, dung du thu khong khoi"
8-13s: Reveal san pham + gia: "Roi toi thu cai nay - 185k tren Shopee"
13-23s: Ket qua sau 3 tuan: show mat gan, chi vao vung tham mo di
23-28s: CTA: "Link mua trong bio, gia hom nay con sale"`,
    notes: 'Text overlay 8-13s: "185,000d | 4.8 sao | 8,500+ da mua". Dung trending audio nhe lam nen.',
    affiliate_link: 'https://shp.ee/example',
  },
]

const insert = db.prepare(`
  INSERT INTO posts (product_name, category, platform, status, caption, hashtags, hook, script, notes, affiliate_link)
  VALUES (@product_name, @category, @platform, @status, @caption, @hashtags, @hook, @script, @notes, @affiliate_link)
`)

db.transaction((rows) => { for (const row of rows) insert.run(row) })(posts)
console.log(`Seeded ${posts.length} posts.`)
