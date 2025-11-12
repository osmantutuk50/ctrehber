# Supabase Yapılandırması

Bu uygulama Supabase veritabanı kullanıyor. APK build etmeden önce Supabase bağlantı bilgilerini yapılandırmanız gerekiyor.

## Yöntem 1: Environment Variables (Önerilen)

Build zamanında environment variable'lar bundle'a dahil edilir. Bu yöntem en güvenli ve önerilen yöntemdir.

### Adımlar:

1. Proje kök dizininde `.env.local` dosyası oluşturun:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

2. Supabase bilgilerinizi almak için:
   - Supabase Dashboard'a gidin: https://supabase.com/dashboard
   - Projenizi seçin
   - Settings > API bölümünden:
     - `URL` → `NEXT_PUBLIC_SUPABASE_URL`
     - `anon public` key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

3. APK build edin:
```bash
npm run export
npx cap sync android
cd android && ./gradlew assembleDebug
```

## Yöntem 2: Runtime Config (Alternatif)

Eğer environment variable kullanmak istemiyorsanız, `public/config.json` dosyasını düzenleyebilirsiniz:

```json
{
  "supabaseUrl": "https://your-project.supabase.co",
  "supabaseAnonKey": "your-anon-key-here"
}
```

**Not:** Bu yöntem daha az güvenlidir çünkü config dosyası APK içinde açık olarak bulunur.

## Önemli Notlar

- `NEXT_PUBLIC_` prefix'li environment variable'lar build zamanında JavaScript bundle'ına dahil edilir
- APK içinde bu değerler açık olarak görünebilir (client-side kod olduğu için)
- Supabase Anon Key zaten public olması gereken bir key'dir, bu normaldir
- Row Level Security (RLS) politikalarınızı doğru yapılandırdığınızdan emin olun

## Sorun Giderme

### "Supabase yapılandırması eksik" hatası alıyorsanız:

1. `.env.local` dosyasının proje kök dizininde olduğundan emin olun
2. Environment variable'ların `NEXT_PUBLIC_` ile başladığından emin olun
3. Build'i temizleyip yeniden deneyin:
```bash
rm -rf .next out
npm run export
```

### APK'da bağlantı çalışmıyorsa:

1. `public/config.json` dosyasını kontrol edin
2. Browser console'da hata mesajlarını kontrol edin
3. Network tab'ında Supabase isteklerini kontrol edin

