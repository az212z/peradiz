# IMAGE-NOTES — peradiz (Indian)

## Kept (8) → assets/img/
- **hero.jpg** ← r-11 — biryani bowl close-up, saffron rice + mint, beautifully lit. **HERO.**
- g1.jpg ← r-7 — biryani plated with poppadom/garnishes on dark slate.
- g2.jpg ← r-3 (4:5) — chicken lollipop / wings with dipping sauce.
- g3.jpg ← r-10 (4:5) — grilled tikka skewers with green chutney drizzle.
- g4.jpg ← r-4 — curry + biryani + steamed rice spread.
- g5.jpg ← r-9 — samosas lined up with chili dip.
- g6.jpg ← r-8 — purple-lit lounge dining interior.
- g7.jpg ← r-1 — moody candle-lit dining table (ambience).

## Excluded
- r-2 — "BEST SELLER" mixed-platter marketing graphic with price overlay.
- r-5 — printed receipt / tax invoice (Table 42, SAR 282.00).
- r-6 — low-res (478×850) flower-vase shot, not food/space focal.

## Note
Initial montage grid order was misleading (r-5 looked like biryani but is the receipt). Verified each raw by filename individually before final selection — hero is confirmed r-11 (biryani), no receipts/menus in the published set.

## Processing
- Smart-crop via `ImageOps.fit`: hero 16:9 (1600×900); landscape 4:3 (1200×900); portrait dishes 4:5 (960×1200).
- Grade (consistent): `autocontrast(0.4)`, brightness ×1.03, contrast ×1.06, color ×1.12, sharpness ×1.18, `UnsharpMask(1.4,72,2)`.
- Export: progressive JPEG q88, long edge ≤1600. Raws preserved in img_raw/.
