# APK Kurulum Rehberi

## APK Dosyası

APK dosyanız başarıyla oluşturuldu!

**Konum:** `android/app/build/outputs/apk/debug/app-debug.apk`  
**Boyut:** 5.4 MB  
**Tam Yol:** `/Users/uygulamalar/code/android/app/build/outputs/apk/debug/app-debug.apk`

## Android Cihaza Kurulum

### Yöntem 1: USB ile Kurulum (Önerilen)

1. **Android cihazınızda Developer Options'ı açın:**
   - Ayarlar > Telefon Hakkında > Yapı Numarası'na 7 kez tıklayın
   - Ayarlar > Geliştirici Seçenekleri > USB Debugging'i açın

2. **Cihazı bilgisayara bağlayın:**
   - USB kablosu ile cihazınızı Mac'e bağlayın
   - Cihazda "USB Debugging" izni isteyecek, "İzin Ver"i seçin

3. **ADB ile kurulum:**
   ```bash
   cd /Users/uygulamalar/code
   adb install android/app/build/outputs/apk/debug/app-debug.apk
   ```

### Yöntem 2: Dosya Transferi ile Kurulum

1. **APK'yı cihaza aktarın:**
   - APK dosyasını email, Google Drive, veya USB ile cihaza kopyalayın
   - Dosya yöneticisinde APK dosyasını bulun

2. **Bilinmeyen kaynaklardan kuruluma izin verin:**
   - Ayarlar > Güvenlik > Bilinmeyen Kaynaklar'ı açın
   - Veya APK'yı açmaya çalıştığınızda izin isteyecek

3. **APK'yı kurun:**
   - APK dosyasına dokunun
   - "Kur" butonuna tıklayın
   - Kurulum tamamlandığında "Aç" butonuna tıklayın

### Yöntem 3: AirDrop (Mac'ten iPhone/iPad yerine Android)

Mac'ten Android cihaza doğrudan AirDrop yapılamaz. Email veya Google Drive kullanın.

## İlk Kurulum Sonrası

1. **Uygulamayı açın**
2. **Supabase bağlantısını test edin:**
   - Login sayfası görünmeli
   - Giriş yapmayı deneyin
   - Veritabanı bağlantısı çalışmalı

3. **Push Notification izni:**
   - Uygulama ilk açıldığında bildirim izni isteyecek
   - "İzin Ver"i seçin

## Sorun Giderme

### "Kurulum engellendi" hatası:
- Ayarlar > Güvenlik > Bilinmeyen Kaynaklar'ı açın
- Veya APK'yı açarken izin verin

### "Uygulama kurulmadı" hatası:
- Eski versiyonu kaldırın: `adb uninstall com.lms.app`
- Yeniden kurmayı deneyin

### "Supabase bağlantı hatası":
- `.env.local` dosyasının doğru olduğundan emin olun
- APK'yı yeniden build edin:
  ```bash
  npm run export
  npx cap sync android
  cd android && ./gradlew assembleDebug
  ```

### ADB komutu bulunamıyor:
- Android Studio'yu kurun
- Veya Homebrew ile: `brew install android-platform-tools`

## Release APK (Play Store için)

Play Store'a yüklemek için release APK oluşturmanız gerekiyor:

1. **Keystore oluşturun:**
   ```bash
   keytool -genkey -v -keystore release-key.keystore -alias lms-key -keyalg RSA -keysize 2048 -validity 10000
   ```

2. **Release APK build edin:**
   ```bash
   cd android
   ./gradlew assembleRelease
   ```

3. **APK bulunur:**
   `android/app/build/outputs/apk/release/app-release.apk`

## Yardım

Daha fazla bilgi için:
- [Capacitor Dokümantasyonu](https://capacitorjs.com/docs/android)
- [Android Developer Guide](https://developer.android.com/studio/build)

