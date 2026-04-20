# Cà phê Đạm

Landing page React + Vite cho một quán cà phê chỉ phục vụ mang về. Dự án hiện có điều hướng SPA nhiều trang, hỗ trợ song ngữ `vi/en`, tối ưu hiển thị mobile và có metadata cơ bản để sẵn sàng hơn cho việc deploy.

## Điểm nổi bật

- Giao diện landing page hoàn chỉnh cho mô hình takeaway coffee.
- Điều hướng SPA tự viết, có fallback `404.html` cho host tĩnh.
- Metadata động theo từng page: `title`, `description`, Open Graph, Twitter Card, canonical.
- Hỗ trợ song ngữ Việt/Anh, lưu ngôn ngữ người dùng bằng `localStorage`.
- Bổ sung các section vận hành thực tế hơn: FAQ, ghi chú gọi món, hỗ trợ liên hệ.

## Cấu trúc chính

- `src/SiteApp.jsx`: app shell hiện đang được dùng ở runtime.
- `src/siteContent.js`: toàn bộ nội dung song ngữ và cấu hình route.
- `src/styles.css`: style chính của dự án.
- `public/site.webmanifest`: manifest cơ bản cho web app.
- `public/404.html`: fallback cho SPA khi deploy trên static host.

## Chạy dự án

```bash
npm install
npm run dev
```

## Lệnh hữu ích

```bash
npm run lint
npm run build
npm run preview
```

## Bat AI cho chatbot ho tro

Chatbot hien tai da ho tro goi AI API (OpenAI-compatible) neu co cau hinh env.

Them cac bien sau vao `.env.local`:

```bash
VITE_AI_API_KEY=<your_api_key>
VITE_AI_MODEL=gpt-4o-mini
VITE_AI_API_BASE_URL=https://api.openai.com/v1
VITE_AI_REQUEST_TIMEOUT_MS=12000
```

Ghi chu:

- Neu khong cau hinh cac bien tren, chatbot van hoat dong bang rule-based logic nhu truoc.
- `VITE_AI_API_BASE_URL` co the doi sang endpoint OpenAI-compatible khac (OpenRouter, Groq, v.v.) neu can.
- Bien bat dau bang `VITE_` se duoc expose ra client, vi vay khong nen dung production key co quyen cao.

## Ghi chú nội dung

Một số dữ liệu liên hệ hiện vẫn là dữ liệu mẫu như địa chỉ, số điện thoại và email trong `src/siteContent.js`. Trước khi đưa lên production, nên thay các giá trị này bằng thông tin thật của quán.

## Deploy

Nếu deploy lên static hosting, dự án đã có `public/404.html` để hỗ trợ điều hướng lại SPA trong trường hợp người dùng truy cập trực tiếp vào route con như `/menu` hoặc `/lien-he`.
