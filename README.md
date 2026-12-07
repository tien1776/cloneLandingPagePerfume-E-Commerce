# Sylvane — Perfume E-Commerce Landing Page

Clone landing page React + Vite, dựng theo shot Dribbble
[Sylvane](https://dribbble.com/shots/27953467-Sylvane-Perfume-E-Commerce-Landing-Page).

## Chạy

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
```

## Trang

- `/` — landing page.
- `/cart` — giỏ hàng (thêm/bớt số lượng, xóa, tạm tính, phí ship); giỏ lưu ở
  `localStorage` khóa `sylvane-cart` nên không mất khi tải lại trang.
- `/checkout` — thanh toán COD dạng demo, không có giao dịch thật; đặt xong
  sẽ xóa giỏ và hiện mã đơn. Thuế VAT 10% tính trên tiền hàng (không tính phí
  ship), làm tròn tới cent; đổi tỉ lệ ở `TAX_RATE` trong `src/data/perfumes.js`.
- `/admin` — quản trị sản phẩm: thêm, sửa, xóa, khôi phục dữ liệu gốc. Dữ liệu
  lưu ở `localStorage` khóa `sylvane-products`, dùng chung với trang chủ, giỏ
  hàng và thanh toán. **Không có đăng nhập hay back-end** — chỉ phù hợp để demo
  hoặc chạy nội bộ. Link vào trang nằm ở footer ("Quản trị").

Định tuyến bằng History API (`src/router.js`), không thêm thư viện. Khi deploy
static host cần cấu hình SPA fallback (mọi đường dẫn trả về `index.html`).

## Tùy biến

- Màu, font, nút, nhịp section: `src/styles/global.css` (biến `:root`).
- Font có sẵn bộ dấu tiếng Việt: **Newsreader** (serif, `--serif`) và
  **Inter Tight** (sans, `--sans`), nạp từ Google Fonts trong `index.html`.
  Đổi font thì cần chọn font có subset `vietnamese` để không bị fallback.
- Mỗi section có component + CSS riêng trong `src/components/`
  (`Hero`, `Guide`, `Manifesto`, `Collection`, `Products`, `Reviews`, `Steps`,
  `Discovery`, `Footer`).
- Nội dung (sản phẩm, review, collection, bước): mảng dữ liệu ở đầu mỗi file JSX.
- Ảnh: `public/images/`. Ảnh hero/collection là ảnh Pexels free-license,
  còn lại crop từ shot gốc (chỉ dùng để tham khảo thiết kế).
- Mốc responsive: 900px (nav, collection, reviews), 860px (guide, steps),
  760px (manifesto, footer), 640px (hero), 460px (products).
