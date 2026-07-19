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

Chatbot goi Supabase Edge Function `customer-support-ai`. Function nay goi Gemini bang secret `GEMINI_API_KEY` tren Supabase, nen Gemini key khong nam trong frontend bundle.

Chay frontend:

```bash
npm run dev
```

Frontend chi can cac bien Supabase public trong `.env.local`:

```bash
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_ANON_KEY=<your_supabase_anon_or_publishable_key>
VITE_SUPABASE_FUNCTION_NAME=customer-support-ai
VITE_SUPABASE_FUNCTION_TIMEOUT_MS=12000
```

Ghi chu:

- Secret AI nam trong Supabase, set bang `supabase secrets set GEMINI_API_KEY=...`.
- Model mac dinh trong function la `gemini-2.5-flash-lite`. Co the doi bang secret `GEMINI_MODEL`.
- Khi deploy domain that, nen set them `ALLOWED_ORIGIN=https://tenmiencuaban.com` va `EXPECTED_PUBLISHABLE_KEY=<your_supabase_anon_or_publishable_key>`.
- Chatbot van giu system prompt va JSON context cua Kapi: chi tra loi trong pham vi quan, menu, chi nhanh, giao nuoc, gio mo cua, tuyen dung, thong tin lien he; khong tu tao gia, khuyen mai, gio mo cua hay chi nhanh.
- Dat `VITE_AI_DISABLED=true` neu muon tat AI va quay ve logic chatbot rule-based local.

## Ghi chú nội dung

Một số dữ liệu liên hệ hiện vẫn là dữ liệu mẫu như địa chỉ, số điện thoại và email trong `src/siteContent.js`. Trước khi đưa lên production, nên thay các giá trị này bằng thông tin thật của quán.

## Deploy

Nếu deploy lên static hosting, dự án đã có `public/404.html` để hỗ trợ điều hướng lại SPA trong trường hợp người dùng truy cập trực tiếp vào route con như `/menu` hoặc `/lien-he`.
