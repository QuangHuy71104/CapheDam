# Google Sheets Contact Setup

## 1. Create the spreadsheet

1. Create a new Google Sheet to receive contact form entries.
2. Open `Extensions` -> `Apps Script`.
3. Replace the default script with the code from [contact-sheet-webapp.gs](./contact-sheet-webapp.gs).

## 2. Deploy the Apps Script as a web app

1. Click `Deploy` -> `New deployment`.
2. Choose type `Web app`.
3. Set `Execute as` to your account.
4. Set `Who has access` to `Anyone`.
5. Deploy and copy the `Web app URL`.

Google's official Apps Script web app docs:
- https://developers.google.com/apps-script/guides/web
- https://developers.google.com/apps-script/guides/content

## 3. Connect the website

1. Create a local env file at `.env.local`.
2. Add this line:

```env
VITE_CONTACT_WEBHOOK_URL=https://script.google.com/macros/s/your-deployment-id/exec
```

3. Restart the Vite dev server after saving `.env.local`.

## 4. What gets written to the sheet

Each submission stores:

- thời gian ghi nhận trên Apps Script
- thời gian khách gửi từ trình duyệt
- ngôn ngữ biểu mẫu
- họ và tên
- số điện thoại
- email
- nhóm nội dung
- nội dung khác
- chi nhánh liên quan
- lời nhắn
- trang gửi
- thiết bị / trình duyệt
- nguồn gửi

## 5. Important note

The frontend uses a direct browser POST to the Apps Script web app. This keeps setup simple and avoids needing a custom backend, but the Apps Script deployment URL must stay configured in `.env.local`.
