# iCareHIS Mobile (Capacitor)

App mobile cho ProSkin — đóng gói toàn bộ website `clinic_management` (đã chạy ở
`https://icarehis.proskin.vn`) thành app iOS/Android qua Capacitor (remote mode).
**Không có UI/tính năng riêng cho mobile** — mọi màn hình tải trực tiếp từ website.

## Cấu trúc

- `capacitor.config.ts` — `server.url` trỏ tới `https://icarehis.proskin.vn`.
- `www/` — chỉ chứa 1 trang fallback tĩnh (`index.html`) hiển thị khi mất mạng/server lỗi.
  Không phải nơi chứa UI thật của app.
- `ios/`, `android/` — project native sinh ra bởi `npx cap add ios|android`. Có thể mở
  trực tiếp bằng Xcode (`ios/App/App.xcworkspace`) / Android Studio (`android/`).
- `assets/icon.png` (1024×1024), `assets/splash.png` (2732×2732) — ảnh gốc dùng để
  sinh icon/splash cho mọi kích thước. **Hiện đang là ảnh placeholder** (nền xanh, chữ
  "iCH") — cần thay bằng logo thật của ProSkin trước khi nộp store.

## Thay logo thật

1. Đặt logo vuông độ phân giải cao (khuyến nghị ≥1024×1024, PNG nền trong suốt hoặc
   trắng) đè lên `assets/icon.png`.
2. Đặt ảnh splash (khuyến nghị 2732×2732, logo căn giữa trên nền trắng/màu thương hiệu)
   đè lên `assets/splash.png`.
3. Chạy lại:
   ```bash
   cd mobile
   npm run assets   # = npx capacitor-assets generate
   npx cap sync
   ```

## Lệnh thường dùng

```bash
npm install            # cài dependency lần đầu
npx cap sync           # đồng bộ config + plugin vào project native sau khi đổi capacitor.config.ts
npm run open:ios        # mở Xcode
npm run open:android    # mở Android Studio
```

## Build & test

- **iOS**: cần máy Mac + Xcode. Mở `ios/App/App.xcworkspace`, chọn simulator hoặc
  thiết bị thật, Run. Cần tài khoản Apple Developer để build cho thiết bị thật/TestFlight.
- **Android**: cần Android Studio + Android SDK (chưa cài trên máy này — xem
  `docs/`/kế hoạch gốc). Mở thư mục `android/` bằng Android Studio, Run.

## Push notification (Firebase)

1. Tạo Firebase project, thêm app Android (package `vn.proskin.icarehis`) và app iOS
   (bundle ID giống) → tải `google-services.json` (Android) và `GoogleService-Info.plist`
   (iOS). **Không commit 2 file này** (đã có trong `.gitignore`) — đặt vào:
   - `android/app/google-services.json`
   - `ios/App/App/GoogleService-Info.plist`
2. Trên Apple Developer portal: tạo APNs Auth Key (.p8), upload vào Firebase Console
   (Project settings → Cloud Messaging → Apple app configuration).
3. Backend Django (`clinic_management`) đã sẵn sàng nhận token & gửi push — chỉ cần set
   biến môi trường `FCM_CREDENTIALS_PATH` trỏ tới file service-account JSON (Firebase
   Console → Project settings → Service accounts → Generate new private key).

## Bundle ID / App ID

`vn.proskin.icarehis` — đã chốt trong `capacitor.config.ts`. **Đổi sau khi đã tạo app
trên store sẽ phải tạo app mới** — chỉ đổi nếu chưa nộp store lần nào.
