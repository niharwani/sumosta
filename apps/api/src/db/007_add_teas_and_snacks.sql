-- ============================================================
-- SUMOSTA D1 — add Botanical Teas + Super Snacks (Edamame)
-- Source of truth: apps/web/src/lib/content.ts (STATIC_PRODUCTS)
-- Images: already copied to apps/web/public/images/products/
--         and uploaded to R2 bucket sumosta-assets/products/
-- Run: npx wrangler d1 execute sumosta-db --remote --file=src/db/007_add_teas_and_snacks.sql
--
-- Idempotent: safe to re-run. All inserts use ON CONFLICT DO UPDATE.
-- ============================================================

-- 1) Two new categories (sort_order 2 & 3, keeping gift-boxes at 4).
INSERT INTO categories (id, name, slug, description, sort_order) VALUES
  ('cat_botanical_teas', 'Botanical Teas', 'botanical-teas',
   '100% natural, single-ingredient botanical flower teas. Caffeine-free, no added colors or preservatives, lab tested for purity.', 2),
  ('cat_super_snacks',   'Super Snacks',   'super-snacks',
   'High-protein, fibre-rich plant-based super snacks for your 5 PM cravings. Launching soon.', 3)
ON CONFLICT(id) DO UPDATE SET
  name        = excluded.name,
  slug        = excluded.slug,
  description = excluded.description,
  sort_order  = excluded.sort_order;

-- Keep gift-boxes sort_order aligned with site (it was 2, now 4).
UPDATE categories SET sort_order = 4 WHERE id = 'cat_gift_boxes';

-- 2) Six products — 3 Botanical Teas (live) + 3 Edamame Super Snacks (stock=0 "coming soon").
--    weight stored as kg (Shiprocket unit). 100g pouch → 0.11 kg packaged.
--    length/width/height in cm — flat 100g pouch standard: 17 × 11 × 3.
INSERT INTO products (
  id, name, slug, sku, category_id,
  short_description, description,
  price, compare_at_price, cost_price,
  stock, low_stock_threshold,
  weight, length_cm, width_cm, height_cm,
  tags, is_featured, is_active,
  meta_title, meta_description
) VALUES
-- ─── Botanical Teas ────────────────────────────────────────
(
  'prod_hibiscus_100',
  'Hibiscus Flower Tea',
  'hibiscus-flower-tea',
  'SM-BT-HIB-100',
  'cat_botanical_teas',
  '100% dried Roselle Hibiscus petals. Vibrant ruby brew, naturally tart, caffeine-free. No added colors, no preservatives.',
  'A vibrant, ruby-red brew made from 100% dried Roselle Hibiscus petals — nothing else. Known across the world as the "sour tea," hibiscus is prized for its naturally tart, cranberry-like taste and its rich pool of anthocyanins, vitamin C and polyphenols. Our petals are carefully sun-dried and sealed into resealable pouches to protect their color, aroma and antioxidant potency. Brew it hot for a cozy ruby cup, or cold-brew for a refreshing summer iced tea — one pouch, dozens of rituals, zero compromises.',
  399, 449, NULL,
  100, 10,
  0.11, 17, 11, 3,
  '["botanical-tea","hibiscus","caffeine-free","herbal","antioxidant"]',
  1, 1,
  'Hibiscus Flower Tea | 100% Natural Roselle Petals | SUMOSTA',
  'Buy SUMOSTA Hibiscus Flower Tea — 100% dried Roselle Hibiscus petals. Caffeine-free, antioxidant-rich, naturally tart. No preservatives, no added colors.'
),
(
  'prod_chamomile_100',
  'Chamomile Flower Tea',
  'chamomile-flower-tea',
  'SM-BT-CHA-100',
  'cat_botanical_teas',
  '100% dried whole Chamomile flowers. Gentle floral aroma, naturally calming, caffeine-free. No added flavors or colors.',
  'A classic calming brew made from 100% whole dried Chamomile flowers — nothing else. Chamomile has been loved for centuries for its soft apple-honey aroma, gentle floral sweetness and naturally soothing effect. Our flowers are harvested at full bloom, sun-dried whole (not crushed powder) and sealed into resealable pouches so you can smell the difference in every scoop. A perfect end-of-day cup — or an anytime cup if you simply love floral teas.',
  499, 549, NULL,
  100, 10,
  0.11, 17, 11, 3,
  '["botanical-tea","chamomile","caffeine-free","calming","sleep"]',
  1, 1,
  'Chamomile Flower Tea | Whole Dried Flowers | SUMOSTA',
  'Buy SUMOSTA Chamomile Flower Tea — 100% whole dried chamomile flowers. Naturally calming, caffeine-free, no added flavors or colors.'
),
(
  'prod_bluepea_100',
  'Blue Pea Flower Tea',
  'blue-pea-flower-tea',
  'SM-BT-BPF-100',
  'cat_botanical_teas',
  '100% dried Butterfly Blue Pea flowers. Naturally deep-indigo brew that turns purple with lemon. Caffeine-free, no additives.',
  'A stunning, naturally indigo-blue brew made from 100% whole dried Butterfly Blue Pea (Clitoria ternatea) flowers. Known across South-East Asian wellness traditions for their ornamental beauty and rich anthocyanin content, these flowers transform into a vivid blue tea that shifts to deep purple the moment you add lemon — pure natural chemistry, no colorants, no gimmicks. Delicate, earthy and faintly floral, Blue Pea is the most Instagrammable (and most antioxidant-rich) cup in the botanical tea world.',
  449, 499, NULL,
  100, 10,
  0.11, 17, 11, 3,
  '["botanical-tea","blue-pea","butterfly-pea","caffeine-free","antioxidant","natural-color"]',
  1, 1,
  'Blue Pea Flower Tea | Butterfly Pea | SUMOSTA',
  'Buy SUMOSTA Blue Pea Flower Tea — 100% whole dried Butterfly Blue Pea flowers. Naturally caffeine-free, antioxidant-rich, colour-changing herbal brew.'
),
-- ─── Super Snacks (Edamame) — stock=0 since "Launching Soon" ────
(
  'prod_edamame_cheese_100',
  'Edamame Beans — Cheese',
  'edamame-cheese',
  'SM-SS-EDM-CH-100',
  'cat_super_snacks',
  'High-protein, fibre-rich roasted Edamame beans tossed in a mellow, cheesy coating. Launching soon.',
  'A crunchy, savoury super-snack made from roasted whole Edamame beans dusted with a mellow, cheesy seasoning. Each 100g pouch packs real plant-protein and dietary fibre — guilt-free fuel for your 5 PM hunger pangs. No palm oil. No MRPL additives. Just thoughtfully roasted beans and real seasoning. Full nutrition panel and launch details coming soon.',
  199, NULL, NULL,
  0, 0,
  0.11, 17, 11, 3,
  '["super-snack","edamame","high-protein","fibre-rich","coming-soon"]',
  0, 1,
  'Edamame Beans — Cheese | SUMOSTA Super Snacks',
  'High-protein, fibre-rich roasted Edamame beans in a mellow cheesy coating. Launching soon on SUMOSTA.'
),
(
  'prod_edamame_saltpepper_100',
  'Edamame Beans — Salt & Pepper',
  'edamame-salt-pepper',
  'SM-SS-EDM-SP-100',
  'cat_super_snacks',
  'High-protein, fibre-rich roasted Edamame beans with cracked black pepper and sea salt. Launching soon.',
  'A clean, grown-up super-snack made from roasted whole Edamame beans with just two headline flavors — sea salt and cracked black pepper. Each 100g pouch packs real plant-protein and dietary fibre for your 5 PM cravings. No palm oil. No artificial flavors. Just the bean, the seasoning, and the crunch. Full nutrition panel and launch details coming soon.',
  199, NULL, NULL,
  0, 0,
  0.11, 17, 11, 3,
  '["super-snack","edamame","high-protein","fibre-rich","coming-soon"]',
  0, 1,
  'Edamame Beans — Salt & Pepper | SUMOSTA Super Snacks',
  'High-protein, fibre-rich roasted Edamame beans with sea salt and cracked pepper. Launching soon on SUMOSTA.'
),
(
  'prod_edamame_masalamagic_100',
  'Edamame Beans — Masala Magic',
  'edamame-masala-magic',
  'SM-SS-EDM-MM-100',
  'cat_super_snacks',
  'High-protein, fibre-rich roasted Edamame beans with a bold Indian masala blend. Launching soon.',
  'A desi-style super-snack made from roasted whole Edamame beans tossed in a bold, nostalgic Indian masala blend. Each 100g pouch packs real plant-protein and dietary fibre — the kind of flavour-first namkeen your chai deserves. No palm oil. No artificial flavors. Just the bean, the masala, and the crunch. Full nutrition panel and launch details coming soon.',
  199, NULL, NULL,
  0, 0,
  0.11, 17, 11, 3,
  '["super-snack","edamame","high-protein","fibre-rich","masala","coming-soon"]',
  0, 1,
  'Edamame Beans — Masala Magic | SUMOSTA Super Snacks',
  'High-protein, fibre-rich roasted Edamame beans tossed in a bold Indian masala. Launching soon on SUMOSTA.'
)
ON CONFLICT(id) DO UPDATE SET
  name                = excluded.name,
  slug                = excluded.slug,
  sku                 = excluded.sku,
  category_id         = excluded.category_id,
  short_description   = excluded.short_description,
  description         = excluded.description,
  price               = excluded.price,
  compare_at_price    = excluded.compare_at_price,
  cost_price          = excluded.cost_price,
  stock               = excluded.stock,
  low_stock_threshold = excluded.low_stock_threshold,
  weight              = excluded.weight,
  length_cm           = excluded.length_cm,
  width_cm            = excluded.width_cm,
  height_cm           = excluded.height_cm,
  tags                = excluded.tags,
  is_featured         = excluded.is_featured,
  is_active           = excluded.is_active,
  meta_title          = excluded.meta_title,
  meta_description    = excluded.meta_description,
  updated_at          = datetime('now');

-- 3) Product images.
--    url format matches existing rows (003_sync_site_products.sql line 173+):
--    local Next.js public path. Same files also live in R2 under
--    sumosta-assets/products/<slug>-hero.jpg for future admin-managed uploads.
INSERT INTO product_images (id, product_id, url, alt_text, sort_order, is_primary) VALUES
('img_hib_1',    'prod_hibiscus_100',           '/images/products/hibiscus-tea-hero.jpg',         'SUMOSTA Hibiscus Flower Tea — 100g resealable pouch',       1, 1),
('img_cha_1',    'prod_chamomile_100',          '/images/products/chamomile-tea-hero.jpg',        'SUMOSTA Chamomile Flower Tea — 100g resealable pouch',      1, 1),
('img_bpf_1',    'prod_bluepea_100',            '/images/products/bluepea-tea-hero.jpg',          'SUMOSTA Blue Pea Flower Tea — 100g resealable pouch',       1, 1),
('img_edm_ch_1', 'prod_edamame_cheese_100',     '/images/products/edamame-cheese-hero.jpg',       'SUMOSTA Edamame Beans — Cheese 100g pouch',                 1, 1),
('img_edm_sp_1', 'prod_edamame_saltpepper_100', '/images/products/edamame-saltpepper-hero.jpg',   'SUMOSTA Edamame Beans — Salt & Pepper 100g pouch',          1, 1),
('img_edm_mm_1', 'prod_edamame_masalamagic_100','/images/products/edamame-masalamagic-hero.jpg',  'SUMOSTA Edamame Beans — Masala Magic 100g pouch',           1, 1)
ON CONFLICT(id) DO UPDATE SET
  product_id = excluded.product_id,
  url        = excluded.url,
  alt_text   = excluded.alt_text,
  sort_order = excluded.sort_order,
  is_primary = excluded.is_primary;
