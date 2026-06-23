import type { CapacitorConfig } from '@capacitor/cli';

// App mobile iCareHIS (ProSkin) — "remote mode": toàn bộ UI tải trực tiếp từ
// website Django đang chạy ở icarehis.proskin.vn, không bundle HTML/JS riêng.
// Mọi tính năng (lịch hẹn, bệnh nhân, billing, báo cáo…) dùng chung 1 backend —
// không tách tính năng riêng cho mobile theo đúng yêu cầu của ProSkin.
const config: CapacitorConfig = {
  appId: 'vn.proskin.icarehis',
  appName: 'iCareHIS',
  webDir: 'www',
  server: {
    url: 'https://icarehis.proskin.vn',
    cleartext: false,
  },
  android: {
    allowMixedContent: false,
  },
  plugins: {
    SplashScreen: {
      launchAutoHide: true,
      launchShowDuration: 1200,
      backgroundColor: '#ffffff',
      androidSplashResourceName: 'splash',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
    },
    StatusBar: {
      style: 'DEFAULT',
    },
    PushNotifications: {
      presentationOptions: ['badge', 'sound', 'alert'],
    },
  },
};

export default config;
