# Android APK Build Talimatları

Bu Next.js uygulamasını Android APK'ya dönüştürmek için aşağıdaki adımları takip edin.

## Gereksinimler

1. **Node.js** (v18 veya üzeri)
2. **Android Studio** (en son versiyon)
3. **Java JDK** (11 veya üzeri)

## Adım 1: Bağımlılıkları Yükleyin

\`\`\`bash
npm install
\`\`\`

## Adım 2: Capacitor'ı Başlatın

\`\`\`bash
npm run cap:init
\`\`\`

Bu komut Capacitor'ı başlatır ve uygulama bilgilerini sorar.

## Adım 3: Android Platform Ekleyin

\`\`\`bash
npm run cap:add
\`\`\`

Bu komut Android platformunu projeye ekler.

## Adım 4: Uygulamayı Build Edin

\`\`\`bash
npm run build:apk
\`\`\`

Bu komut:
1. Next.js uygulamasını build eder
2. Capacitor'ı senkronize eder
3. Android Studio'yu açar

## Adım 5: APK Oluşturun

Android Studio açıldıktan sonra:

1. **Build > Build Bundle(s) / APK(s) > Build APK(s)** seçeneğine tıklayın
2. Build tamamlandığında "locate" linkine tıklayın
3. APK dosyası `android/app/build/outputs/apk/debug/app-debug.apk` konumunda olacak

## Adım 6: Release APK (Yayın için)

Yayın için imzalı APK oluşturmak için:

1. Android Studio'da **Build > Generate Signed Bundle / APK** seçin
2. **APK** seçeneğini seçin
3. Keystore oluşturun veya mevcut keystore'u kullanın
4. Release variant'ını seçin
5. APK'yı build edin

## Push Notification Kurulumu

### Firebase Cloud Messaging (FCM) Entegrasyonu

1. Firebase Console'a gidin (https://console.firebase.google.com)
2. Yeni proje oluşturun veya mevcut projeyi seçin
3. Android uygulaması ekleyin
4. `google-services.json` dosyasını indirin
5. Dosyayı `android/app/` klasörüne kopyalayın

### Android Manifest Yapılandırması

`android/app/src/main/AndroidManifest.xml` dosyasına push notification izinlerini ekleyin:

\`\`\`xml
<uses-permission android:name="android.permission.POST_NOTIFICATIONS"/>
<uses-permission android:name="android.permission.INTERNET"/>
\`\`\`

## Test Etme

### Emulator'da Test

\`\`\`bash
npm run cap:open
\`\`\`

Android Studio'da emulator seçin ve Run düğmesine basın.

### Gerçek Cihazda Test

1. Android cihazınızda Geliştirici Seçeneklerini açın
2. USB Debugging'i etkinleştirin
3. Cihazı bilgisayara bağlayın
4. Android Studio'da cihazınızı seçin ve Run'a basın

## Sorun Giderme

### Gradle Sync Hatası

\`\`\`bash
cd android
./gradlew clean
cd ..
npm run cap:sync
\`\`\`

### Build Hatası

Android Studio'da **File > Invalidate Caches / Restart** yapın.

## Önemli Notlar

- Push notification'lar sadece native platform'da (gerçek cihaz veya emulator) çalışır
- Web versiyonunda browser notification API kullanılır
- Release APK için mutlaka keystore oluşturun ve güvenli bir yerde saklayın
- Google Play Store'a yüklemeden önce bundle (AAB) formatını kullanmanız önerilir

## Yardım

Daha fazla bilgi için Capacitor dokümantasyonuna bakın:
https://capacitorjs.com/docs/android
