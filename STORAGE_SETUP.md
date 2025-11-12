# Supabase Storage Kurulumu

Mesajlaşma sisteminde dosya paylaşımı için Supabase Storage bucket'ı oluşturmanız gerekiyor.

## Adımlar:

### 1. Supabase Dashboard'a Gidin
https://supabase.com/dashboard adresinden projenize giriş yapın.

### 2. Storage Sayfasına Gidin
Sol menüden **Storage** sekmesine tıklayın.

### 3. Yeni Bucket Oluşturun
- **"New bucket"** butonuna tıklayın
- **Name:** `chat-files`
- **Public bucket:** ✅ İşaretleyin (dosyaların direkt URL ile erişilebilir olması için)
- **File size limit:** 50 MB (isteğe bağlı)
- **Allowed MIME types:** Boş bırakın (tüm dosya tiplerini kabul etmek için)

### 4. Bucket Policies Ayarlayın

Bucket oluşturduktan sonra **Policies** sekmesine gidin ve şu SQL komutlarını çalıştırın:

**Option A: SQL Editor'dan (Önerilen)**

Sol menüden **SQL Editor** → **New query** seçin ve aşağıdaki SQL'i çalıştırın:

\`\`\`sql
-- Chat files bucket için RLS politikaları

-- Kimlik doğrulaması yapmış kullanıcılar dosya yükleyebilir
DROP POLICY IF EXISTS "Authenticated users can upload" ON storage.objects;
CREATE POLICY "Authenticated users can upload"
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'chat-files');

-- Herkes dosyaları okuyabilir (public bucket)
DROP POLICY IF EXISTS "Public read access" ON storage.objects;
CREATE POLICY "Public read access"
ON storage.objects
FOR SELECT
TO public
USING (bucket_id = 'chat-files');

-- Kullanıcılar kendi yükledikleri dosyaları silebilir
DROP POLICY IF EXISTS "Users can delete own files" ON storage.objects;
CREATE POLICY "Users can delete own files"
ON storage.objects
FOR DELETE
TO authenticated
USING (bucket_id = 'chat-files' AND auth.uid()::text = owner);
\`\`\`

**Option B: Storage Policies UI'dan**

1. Storage → chat-files bucket → Policies
2. **New Policy** butonuna tıklayın
3. Şu politikaları ekleyin:
   - **Upload:** Authenticated users
   - **Select:** Public (everyone)
   - **Delete:** Owner only

### 5. Test Edin

Mesajlaşma sisteminde bir dosya yüklemeyi deneyin. Başarılı olursa kurulum tamamlanmıştır!

## Sorun Giderme

**Hata: "Bucket not found"**
- Bucket adının tam olarak `chat-files` olduğundan emin olun
- Bucket'ın public olarak işaretlendiğini kontrol edin

**Hata: "new row violates row-level security policy"**
- Yukarıdaki RLS politikalarını SQL Editor'dan çalıştırın
- Kullanıcının authenticated (giriş yapmış) olduğundan emin olun

**Dosya yüklenemiyor:**
- Browser console'da hata mesajını kontrol edin
- Dosya boyutunun 50 MB'den küçük olduğundan emin olun
