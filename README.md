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
| `data.js` | Tüm müfredat, etkinlik, soru ve oyun verisi |
| `app.js` | Uygulama ve araçların kodu |

Kurulum gerekmez: `index.html` dosyasını tarayıcıda açmak yeterlidir. Kaydedilen listeler ve notlar yalnızca o tarayıcıda (localStorage) tutulur.

## Yayınlama
**GitHub Pages:** Depo herkese açıksa Settings → Pages → Branch: `main`, klasör `/ (root)`.

**Firebase Hosting:**
```bash
npm install -g firebase-tools
firebase login
firebase deploy --only hosting --project PROJE_KIMLIGI
```
