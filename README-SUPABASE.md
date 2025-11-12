# Supabase Veritabanı Kurulumu

Bu proje Supabase kullanarak veritabanı yönetimi yapmaktadır. Aşağıdaki adımları takip ederek veritabanınızı başlatabilirsiniz.

## Kurulum Adımları

### 1. Supabase Bağlantısını Kontrol Edin
- Supabase entegrasyonunun doğru şekilde yapılandırıldığından emin olun
- Environment variables'ların (SUPABASE_URL, SUPABASE_ANON_KEY) tanımlı olduğunu kontrol edin

### 2. SQL Scriptlerini Çalıştırın
Aşağıdaki scriptleri sırayla çalıştırın:

1. **scripts/01-create-schema.sql** - Ana veritabanı şeması
2. **scripts/02-add-okul-gunlugu.sql** - Okul günlüğü tablosu
3. **scripts/03-final-schema.sql** - Aktiviteler ve kitap yönetimi

v0 içinde "Run SQL" butonuna tıklayarak bu scriptleri direkt çalıştırabilirsiniz.

### 3. Tablolar Oluşturulduktan Sonra
Tüm scriptler başarıyla çalıştırıldıktan sonra aşağıdaki tablolar oluşturulmuş olacak:

- **profiles** - Kullanıcı profilleri
- **okulun_dersleri** - Ders listesi
- **sinavlar** - Sınavlar
- **notlar** - Notlar
- **odevler** - Ödevler
- **haftalik_programlar** - Haftalık program
- **gorevler** - Görevler
- **aktiviteler** - Aktiviteler
- **aktivite_sablonlari** - Aktivite şablonları (Admin)
- **ogrenci_aktiviteler** - Öğrenci aktivite tamamlamaları
- **etkinlikler** - Etkinlikler
- **kitap_ozetleri** - Kitap özetleri
- **kitap_kategorileri** - Kitap kategorileri
- **kitap_icerik** - Kitap içerikleri
- **kitap_yorumlar** - Kitap yorumları
- **okul_gunlugu** - Okul günlüğü
- **gruplar** - Gruplar
- **grup_uyeleri** - Grup üyeleri
- **grup_programlari** - Grup programları
- **ayarlar** - Kullanıcı ayarları

## Row Level Security (RLS)

Tüm tablolarda RLS politikaları aktif. Her kullanıcı sadece kendi verilerine erişebilir. Admin ve öğretmenler öğrenci verilerini de görüntüleyebilir.

## Migration Durumu

Şu an Supabase'e taşınan özellikler:
- ✅ Kullanıcı Yönetimi (Profiles)
- ✅ Okul Günlüğü (Okul Yaşamım)
- 🔄 Aktiviteler (Devam ediyor)
- 🔄 Kitap Özetleri (Devam ediyor)
- ⏳ Zaman Yönetimi
- ⏳ Mesajlaşma
- ⏳ Grup Yönetimi

LocalStorage'dan Supabase'e geçiş kademeli olarak yapılmaktadır.
