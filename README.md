# Levent Şanlı – Teknoloji ve Tasarım Çantam

7. ve 8. sınıf Teknoloji ve Tasarım dersi için etkileşimli ders çantası. Türkiye Yüzyılı Maarif Modeli Teknoloji ve Tasarım Dersi Öğretim Programı (2026-2027) esas alınmıştır.

**Canlı sürüm:** https://claude.ai/artifact/X8FYynZg3foCxP9RP6Fs4w

## İçerik
- **Üniteler:** 7. sınıf 9, 8. sınıf 8 ünite; 53 öğrenme çıktısı, anahtar kavramlar, içerik çerçevesi ve 46 hazır etkinlik.
- **Ders oyunları (7):** Bilgi yarışması (77 soru; tek kişi, takım ve tahta modu), kavram eşleştirme, kelime avı, kavram avcısı, biyomimikri hafıza, süreç sıralama, sınıflandırma.
- **Öğrenci uygulamaları (12):** Tasarım süreci rehberi, eskiz tahtası, proje planlayıcı, renk uyumu, biyomimikri fikir kartı, SCAMPER, ergonomi ve enerji hesaplayıcıları, istem atölyesi, logo atölyesi, fikrî haklar rehberi, öz/akran değerlendirme.
- **Öğretmen araçları (10):** Sınıf listeleri, rastgele seçici, grup oluşturucu, sayaç, puan tablosu, rubrik ve not çizelgesi, MEB 2026-27 takvimli yıllık plan, ders planı, öğrenme çıktısı takibi, tahtada yarışma.

## Dosyalar
| Dosya | İçerik |
|---|---|
| `index.html` | Sayfa yapısı ve tasarım (sarı-siyah asistan paneli) |
| `logo.webp`, `favicon.png` | Levent Şanlı T.T Çantam logosu ve sekme simgesi |
| `data.js` | Tüm müfredat, etkinlik, soru ve oyun verisi |
| `app.js` | Uygulama, araçlar, giriş ve yönetim paneli |
| `firebase-config.js` | Firebase web ayarları (Firebase Hosting'de boş kalabilir) |
| `firestore.rules` | Veritabanı erişim kuralları |
| `firebase.json` | Firebase Hosting ve Firestore ayarı |

Kurulum gerekmez: `index.html` dosyasını tarayıcıda açmak yeterlidir. Kaydedilen listeler ve notlar yalnızca o tarayıcıda (localStorage) tutulur.

## Hesaplar (Firebase)
- **Öğretmen girişi:** Öğretmenler "Hesap Oluştur" ile ad, okul, e-posta ve şifreyle kendi hesabını açar; sonra e-posta ve şifreyle girer. "Şifremi unuttum" sıfırlama e-postası gönderir.
- **Google ile giriş:** Üç sekmede de "Google ile" düğmesi var (Firebase'de Authentication → Sign-in method → Google açık olmalı). Öğretmen ilk Google girişinde kaydı kendiliğinden açılır.
- **Yönetici girişi:** Google hesabıyla ya da e-posta ve şifreyle. Yönetici hesabı Firebase konsolunda bir kez oluşturulur: Authentication → Users → Add user ile kendi e-postanız ve şifreniz, ardından Firestore'da `yoneticiler` koleksiyonunda belge kimliği o kullanıcının **User UID** değeri olan bir belge (içine `rol: "yonetici"` alanı yeterli). E-posta ve şifre kodda ya da depoda tutulmaz.
- **Yönetim paneli:** Kayıtlı öğretmenleri listeler, hesapları açar veya kapatır.
- Firebase konsolunda Authentication → Sign-in method bölümünden **E-posta/Şifre** açılmalı ve bir **Firestore** veritabanı oluşturulmalıdır. Erişim kuralları `firestore.rules` dosyasındadır.
- Firebase Hosting'de ayarlar otomatik okunur. Başka bir yerde (ör. GitHub Pages) yayınlarken `firebase-config.js` dosyasına web uygulaması ayarlarını yazın.
- claude.ai önizlemesinde giriş kapalıdır; uygulama açık önizleme olarak çalışır.

## Yayınlama
**GitHub Pages:** Depo herkese açıksa Settings → Pages → Branch: `main`, klasör `/ (root)`.

**Firebase Hosting:**
```bash
npm install -g firebase-tools
firebase login
firebase deploy --only hosting,firestore
```

## Çanta'ya gömülü uygulamalar

- `eokul/` E-Okul Veri Aktarma Sistemi (Öğretmen araçları → E-Okul Veri Aktarma, `#eokul`). Çanta'da giriş yapan öğretmenin verisi Firestore `olcek/{uid}` belgesine kaydedilir; tek başına açılınca tarayıcıda saklanır.
- `turnuva7/` Tasarım ve Teknoloji Turnuvası, 7. sınıf 1. ünite (Ders oyunları ve Üniteler → 7. sınıf, `#turnuva7`).
- `atolye8/` Tasarım Atölyesi Oyunu, 8. sınıf (Ders oyunları ve Üniteler → 8. sınıf, `#atolye8`).
- Zeka Oyunları (Benim Uygulamalarım → Zeka Oyunları, `#zeka`): ayrı depodaki https://leventsanlils-png.github.io/ak-l-ve-zeka-oyunlar-/ uygulaması Çanta içinde iframe ile açılır.

## Uygulama olarak kurma

- **PWA (Android, iPhone, bilgisayar):** Site `manifest.webmanifest` ve `sw.js` ile yüklenebilir. Chrome'da "Uygulamayı yükle / Ana ekrana ekle", iPhone Safari'de Paylaş → "Ana Ekrana Ekle".
- **Android APK:** `android/` klasörü siteyi açan bir Trusted Web Activity (paket `tr.ttcantam.app`). `android/` değişince GitHub Actions APK'yı derler ve "apk" adlı sürüme (Releases) `TT-CANTAM.apk` olarak koyar. Site içeriği güncellendiğinde APK'yı yeniden kurmak gerekmez.
