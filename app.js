{
const T = window.TT, V = document.getElementById('view');
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const up = s => s.toLocaleUpperCase('tr-TR');
const S = {
  get(k, d) { try { const v = localStorage.getItem('ttc-' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('ttc-' + k, JSON.stringify(v)); } catch (e) {} }
};
const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove('on'), 1800); };
const copy = async txt => { try { await navigator.clipboard.writeText(txt); toast('Kopyalandı'); } catch (e) { toast('Kopyalanamadı; metni seçip kopyalayın'); } };
const unit = (s, n) => T.units.find(u => u.s == s && u.n == n);
const uname = u => u.kisa || u.ad;
const band = (inner, cls = '') => `<section class="band ${cls}"><div class="wrap">${inner}</div></section>`;
const unitSelect = (id, all = true, val = '') => `<select id="${id}">${all ? '<option value="">Tüm üniteler (karışık)</option><option value="7">Yalnızca 7. sınıf</option><option value="8">Yalnızca 8. sınıf</option>' : ''}${T.units.map(u => `<option value="${u.s}-${u.n}" ${val == u.s + '-' + u.n ? 'selected' : ''}>${u.s}.${u.n} ${esc(uname(u))}</option>`).join('')}</select>`;
const pickUnits = v => !v ? T.units : (v.length == 1 ? T.units.filter(u => u.s == v) : [unit(...v.split('-'))]);
const classes = () => S.get('siniflar', { '7-A (örnek)': ['Ayşe', 'Mehmet', 'Elif', 'Can', 'Zeynep', 'Emir', 'Defne', 'Yusuf', 'Ecrin', 'Ali', 'Asel', 'Kerem'] });
const classSel = id => `<select id="${id}">${Object.keys(classes()).map(k => `<option>${esc(k)}</option>`).join('')}</select>`;
const back = (h, t) => `<a href="#${h}" class="small">← ${t}</a>`;


/* ---------- icon set (original line icons, 24x24) ---------- */
const IC = {
 'u7-1':'<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
 'u7-2':'<circle cx="7" cy="7" r="4"/><path d="M17 3l4.5 8h-9z"/><rect x="4" y="14" width="7" height="7"/><path d="M14 17.5h7M17.5 14v7"/>',
 'u7-3':'<path d="M20 12a8 8 0 0 1-14 5.3M4 12a8 8 0 0 1 14-5.3"/><path d="M18 2.5v4.2h-4.2M6 21.5v-4.2h4.2"/><circle cx="12" cy="12" r="2"/>',
 'u7-4':'<rect x="2" y="3" width="20" height="13" rx="2"/><path d="M8 21h8M12 16v5"/><path d="M12 6l4 2v4l-4 2-4-2V8zM12 10l4-2M12 10L8 8M12 10v4"/>',
 'u7-5':'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><rect x="10" y="14" width="4" height="6"/><path d="M16 4v3"/>',
 'u7-6':'<path d="M5 19C5 10 11 4 20 4c0 9-6 15-15 15z"/><path d="M5 19L14 10M10 14h-3M13 11V8"/>',
 'u7-7':'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
 'u7-8':'<circle cx="12" cy="12" r="1.8"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>',
 'u7-9':'<rect x="5" y="7" width="14" height="12" rx="3"/><path d="M12 3v4M9 12h.01M15 12h.01M9.5 16h5M2 12v3M22 12v3"/><circle cx="12" cy="3" r="1"/>',
 'u8-1':'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/><path d="M12 7v3l2 1"/>',
 'u8-2':'<path d="M3 10v4h4l8 5V5L7 10z"/><path d="M18 8.5a5 5 0 0 1 0 7M7 14l1.5 6h3L10 15"/>',
 'u8-3':'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 9v12M12 13h6M12 16h6M12 19h4"/>',
 'u8-4':'<path d="M7 11V5.5a1.5 1.5 0 0 1 3 0V10M10 9.5V4a1.5 1.5 0 0 1 3 0v6M13 9.5V5a1.5 1.5 0 0 1 3 0v6M16 10.5V8a1.5 1.5 0 0 1 3 0v6c0 4-3 7-7 7h-1c-3 0-5-2-6.5-4.5L3 14a1.5 1.5 0 0 1 2.5-1.6L7 14"/>',
 'u8-5':'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/><circle cx="12" cy="12" r="7"/>',
 'u8-6':'<path d="M12 2c3 2.5 4.5 6 4.5 10l-1.5 5h-6l-1.5-5C7.5 8 9 4.5 12 2z"/><circle cx="12" cy="10" r="1.8"/><path d="M7.5 13L4 17l4 1M16.5 13L20 17l-4 1M10.5 19.5L12 22l1.5-2.5"/>',
 'u8-7':'<path d="M15 4l5 5L9 20H4v-5z"/><path d="M13 6l5 5M3 3h6M3 3v6"/>',
 'u8-8':'<path d="M8 21l4-8 4 8M12 13V3"/><rect x="4" y="3" width="16" height="10" rx="1"/><path d="M8 10l3-3 2 2 3-3"/>',
 quiz:'<circle cx="12" cy="12" r="10"/><path d="M9.2 9a3 3 0 0 1 5.8 1c0 2-3 2.5-3 4.5M12 17.5h.01"/>',
 eslestir:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
 kelime:'<rect x="3" y="3" width="12" height="12"/><path d="M7 3v12M11 3v12M3 7h12M3 11h12"/><circle cx="17" cy="17" r="3.5"/><path d="M19.5 19.5L22 22"/>',
 avci:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/>',
 hafiza:'<rect x="3" y="5" width="10" height="14" rx="2"/><rect x="11" y="3" width="10" height="14" rx="2" transform="rotate(10 16 10)"/><path d="M8 10v4M6 12h4"/>',
 sirala:'<path d="M10 6h11M10 12h11M10 18h11"/><path d="M4 4.5l1.5-1V8M3.5 13.5c0-1 1-1.5 1.7-1.5s1.3.6 1.3 1.3c0 1.2-3 2-3 3.2h3M3.5 19a1.5 1.2 0 1 0 1.5-1.2 1.5 1.2 0 1 0-1.5-1.3"/>',
 siniflandir:'<rect x="2" y="13" width="9" height="8" rx="1"/><rect x="13" y="13" width="9" height="8" rx="1"/><rect x="8" y="2" width="8" height="6" rx="1"/><path d="M12 8v2.5M6.5 13v-2.5h11V13"/>',
 surec:'<circle cx="5" cy="18" r="2.5"/><circle cx="12" cy="6" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M6.3 15.8L10.7 8.2M13.3 8.2l4.4 7.6M7.5 18h9"/>',
 eskiz:'<path d="M3 21c3-1 4-4 6-4s1.5 3 4 3 3-3 3-3"/><path d="M14.5 3.5l3 3L9 15l-4 1 1-4z"/>',
 planlayici:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4M8 14l2.5 2.5L16 12"/>',
 renk:'<path d="M12 3a9 9 0 1 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.4-4-8-9-8z"/><circle cx="7.5" cy="11" r="1.3"/><circle cx="10.5" cy="7" r="1.3"/><circle cx="15.5" cy="7.5" r="1.3"/>',
 bio:'<path d="M12 22V11"/><path d="M12 11C12 6 8 3 3 3c0 5 3 8 9 8zM12 14c0-4 3-7 9-7 0 5-4 7-9 7z"/>',
 scamper:'<path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2z"/><path d="M19 2v4M17 4h4M5 18v4M3 20h4"/>',
 ergonomi:'<circle cx="12" cy="4" r="2"/><path d="M12 6v7M8 9h8M12 13l-3 8M12 13l3 8"/><path d="M4 2v20M3 6h2M3 10h2M3 14h2M3 18h2"/>',
 enerji:'<rect x="2" y="12" width="13" height="8" rx="1"/><path d="M2 16h13M6.5 12v8M11 12v8"/><circle cx="19" cy="5" r="2.5"/><path d="M19 0.5v1M19 8.5v1M23 5h-1M16 5h-1M21.8 2.2l-.7.7M16.9 7.1l-.7.7"/>',
 istem:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5l2 1.5-2 1.5M12 12.5h4"/>',
 logo:'<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/><path d="M9 12.5l2 2 4-4.5"/>',
 haklar:'<circle cx="12" cy="12" r="9.5"/><path d="M14.8 9.2a4 4 0 1 0 0 5.6"/>',
 degerlendir:'<path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/>',
 siniflar:'<circle cx="9" cy="8" r="3.5"/><path d="M2 21c0-4 3-6.5 7-6.5s7 2.5 7 6.5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17 14.5c3 .2 5 2.3 5 5.5"/>',
 secici:'<rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8" cy="8" r="1.3"/><circle cx="16" cy="8" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="8" cy="16" r="1.3"/><circle cx="16" cy="16" r="1.3"/>',
 gruplar:'<circle cx="6" cy="7" r="2.5"/><circle cx="18" cy="7" r="2.5"/><circle cx="12" cy="16" r="2.5"/><path d="M2 13c0-2 2-3 4-3s4 1 4 3M14 13c0-2 2-3 4-3s4 1 4 3M8 22c0-2 2-3 4-3s4 1 4 3"/>',
 sayac:'<circle cx="12" cy="13" r="8.5"/><path d="M12 8v5l3 2M9.5 2h5M12 2v2.5M19 5.5l1.5-1.5"/>',
 puan:'<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H3.5a3.5 3.5 0 0 0 3.8 4.5M17 6h3.5a3.5 3.5 0 0 1-3.8 4.5M12 14v4M8 21h8M9 18h6"/>',
 rubrik:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/><path d="M12.5 12l1.5 1.5L17 10.5"/>',
 yillik:'<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M3 9h18M8 2v4M16 2v4"/><path d="M7 13h2M11 13h2M15 13h2M7 17h2M11 17h2"/>',
 dersplani:'<path d="M6 2h9l5 5v15H6z"/><path d="M14 2v6h6M9 13h8M9 17h6"/>',
 takip:'<path d="M9 6h12M9 12h12M9 18h12"/><path d="M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18h4"/>',
 'atolye8':'<path d="M12 2l8 4.5v9L12 20l-8-4.5v-9z"/><path d="M4 6.5l8 4.5 8-4.5M12 11v9"/><circle cx="18.5" cy="19.5" r="2.5"/>',
 'turnuva7':'<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8M9 18h6"/>',
 'zeka':'<path d="M12 3a4 4 0 0 0-4 4 3.5 3.5 0 0 0-3 5.5A3.5 3.5 0 0 0 7 18a3 3 0 0 0 5 2 3 3 0 0 0 5-2 3.5 3.5 0 0 0 2-5.5A3.5 3.5 0 0 0 16 7a4 4 0 0 0-4-4z"/><path d="M12 3v18M8 10h2M14 10h2M8 15h2M14 15h2"/>',
 'eokul':'<rect x="3" y="4" width="12" height="9" rx="1"/><path d="M1 16h16"/><path d="M16 8a4 4 0 0 1 6 3.5A3 3 0 0 1 20 17h-3"/><path d="M19 11l-2 2 2 2"/><path d="M6 8h6M6 10.5h4"/>',
 'quiz-tahta':'<rect x="2" y="3" width="20" height="13" rx="1"/><path d="M12 16v3M7 22l5-3 5 3"/><path d="M10 7.5a2 2 0 0 1 4 .5c0 1.5-2 1.5-2 3M12 13h.01"/>',
 canta:'<rect x="3" y="8" width="18" height="13" rx="3"/><path d="M8.5 8V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V8M3 13h18M10.5 13v2h3v-2"/>',
 unite:'<path d="M3 5.5C5 4 8 4 12 6c4-2 7-2 9-.5V19c-2-1.5-5-1.5-9 .5-4-2-7-2-9-.5z"/><path d="M12 6v13.5"/>'
};
const ic = k => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${IC[k] || IC.canta}</svg>`;

/* ---------- HUD hero ---------- */
const ORBS = [['uniteler', 'unite', 'Üniteler'], ['oyunlar', 'quiz', 'Oyunlar'], ['ogrenci', 'eskiz', 'Öğrenci'], ['ogretmen', 'rubrik', 'Öğretmen'], ['sayac', 'sayac', 'Sayaç'], ['secici', 'secici', 'Seçici']];
const ring = (r, dash, w, op) => `<circle cx="200" cy="200" r="${r}" fill="none" stroke="#ff2a3a" stroke-width="${w}" stroke-dasharray="${dash}" opacity="${op}"/>`;
const heroHUD = () => `<div class="hud" aria-label="Çanta komuta halkası">
 <svg viewBox="0 0 400 400" aria-hidden="true">${ring(196, '2 6', 1, .5)}<g class="spin">${ring(182, '60 20 8 20', 3, .8)}</g><g class="spin r">${ring(160, '120 40', 1.5, .6)}${[...Array(36)].map((_, i) => `<line x1="200" y1="44" x2="200" y2="${i % 3 ? 50 : 56}" stroke="#ff2a3a" stroke-width="1.5" opacity=".7" transform="rotate(${i * 10} 200 200)"/>`).join('')}</g><g class="spin f">${ring(140, '4 10', 2, .9)}</g>${ring(120, '', 1, .35)}</svg>
 <div class="core"><div>${ic('canta')}<b>ÇANTA</b></div></div>
 ${ORBS.map((o, i) => { const t = (i / ORBS.length) * Math.PI * 2 - Math.PI / 2; return `<a class="orb" href="#${o[0]}" style="left:${50 + 42 * Math.cos(t)}%;top:${50 + 42 * Math.sin(t)}%">${ic(o[1])}<span>${o[2]}</span></a>`; }).join('')}
</div>`;
const norm = x => x.toLocaleLowerCase('tr-TR').replace(/[^a-zçğıöşü0-9 ]/g, ' ');
const greet = () => { const h = new Date().getHours(); return (h < 6 ? 'İyi geceler' : h < 12 ? 'Günaydın' : h < 18 ? 'İyi günler' : 'İyi akşamlar') + ' Levent Hocam. Bugün hangi dersi hazırlıyoruz?'; };

/* ---------- catalogue ---------- */
const GAMES = [
  ['quiz', 'Bilgi Yarışması', 'Ünite seçin; tek kişi, takım ya da tahta modunda dört seçenekli sorular.'],
  ['eslestir', 'Kavram Eşleştirme', 'Kavramı tanımıyla eşleştirin; hızlı, kısa turlar.'],
  ['kelime', 'Kelime Avı', 'Ünitenin anahtar kavramlarını harf tablosunda bulun.'],
  ['avci', 'Kavram Avcısı', 'Tanımı okuyun, harf harf kavramı tahmin edin.'],
  ['hafiza', 'Biyomimikri Hafıza', 'Ürünü, esinlendiği canlıyla eşleyen kart çevirme oyunu.'],
  ['sirala', 'Süreç Sıralama', 'Tasarım ve mühendislik süreç adımlarını doğru sıraya dizin.'],
  ['siniflandir', 'Sınıflandır', 'Enerji kaynakları, taşıtlar, eleman-ilke, fikrî haklar.'],
  ['turnuva7', 'Tasarım ve Teknoloji Turnuvası (7. sınıf)', '7. sınıf 1. ünite için takımlı turnuva oyunu; Levent Şanlı\'nın uygulaması.'],
  ['atolye8', 'Tasarım Atölyesi (8. sınıf)', '3B tasarım, akıllı ürünler, sensörler, inovatif ürün ve tanıtım bölümleriyle Levent Şanlı\'nın atölye oyunu.']
];
const APPS = [
  ['surec', 'Tasarım Süreci Rehberi', 'Problemden sunuma yedi adımda yönlendiren proje defteri.'],
  ['eskiz', 'Eskiz Tahtası', 'Kalem, çizgi, kutu, daire, ızgara ve simetri ile çizim.'],
  ['planlayici', 'Proje Planlayıcı', 'Görev, sorumlu, tarih ve ilerleme takibi.'],
  ['renk', 'Renk Uyumu Aracı', 'Tamamlayıcı, analog, üçlü ve tek renk paletleri.'],
  ['bio', 'Biyomimikri Fikir Kartı', 'Rastgele canlı + gündelik sorun = yeni tasarım fikri.'],
  ['scamper', 'SCAMPER İnovasyon', 'Yedi soruyla sıradan bir ürünü yeniden tasarlayın.'],
  ['ergonomi', 'Ergonomi Hesaplayıcı', 'Boydan yaklaşık sıra, sandalye ve göz hizası ölçüleri.'],
  ['enerji', 'Enerji Hesaplayıcı', 'Cihaz tüketimi, karbon salımı ve güneş paneli ihtiyacı.'],
  ['istem', 'İstem Atölyesi', 'Yapay zekâ için güçlü istem yazma ve güvenlik kontrolü.'],
  ['logo', 'Logo ve Marka Atölyesi', 'Ad, slogan, renk ve biçimle kurumsal kimlik kartı.'],
  ['haklar', 'Hangi Hak Korur?', 'Fikrin patent, tasarım, marka ya da telifle korunmasını bulun.'],
  ['degerlendir', 'Öz ve Akran Değerlendirme', 'Rubrikle kendinizi ya da arkadaşınızı değerlendirin.']
];
const TOOLS = [
  ['siniflar', 'Sınıf Listelerim', 'Şubeleri ve öğrenci adlarını bir kez girin, tüm araçlar kullansın.'],
  ['secici', 'Rastgele Öğrenci Seçici', 'Tekrarsız seçim, seçilenleri çıkarma ve geçmiş.'],
  ['gruplar', 'Grup Oluşturucu', 'Sınıfı rastgele, dengeli gruplara bölün.'],
  ['sayac', 'Sayaç ve Kronometre', 'Etkinlik süresi için büyük ekran geri sayım.'],
  ['puan', 'Takım Puan Tablosu', 'Yarışmalar için 2-6 takımlı skor tahtası.'],
  ['rubrik', 'Rubrik ve Not Çizelgesi', 'Hazır rubrikleri düzenleyin, öğrencileri puanlayın.'],
  ['yillik', 'Yıllık Plan', '2026-2027 takvimine göre hafta hafta ünite dağılımı.'],
  ['dersplani', 'Ders Planı Hazırlayıcı', 'Ünite, çıktı ve etkinlik seçin; plan metni hazır.'],
  ['takip', 'Öğrenme Çıktısı Takibi', 'Şube bazında işlenen çıktıları işaretleyin.'],
  ['quiz-tahta', 'Tahtada Yarışma', 'Bilgi yarışmasını akıllı tahtada büyük yazıyla açın.'],
  ['eokul', 'E-Okul Veri Aktarma', 'E-okul notlarını yapıştırın; proje ve ders içi katılım ölçekleri hazır, e-okula geri kopyalayın.']
];
const cards = list => `<div class="grid">${list.map(([h, t, d]) => `<a class="card" href="#${h}"><div class="icw">${ic(h)}</div><h3>${t}</h3><div class="mute small">${d}</div></a>`).join('')}</div>`;

/* ---------- pages ---------- */
const R = {};
/* ---------- this week's unit (2026-27 MEB calendar) ---------- */
const weekUnit = sn => {
  const st = S.get('yillik', null), bas = st?.bas || '2026-09-14', h = (st && st.s == sn ? st.h : 2) || 2, hol = st?.tatil || ['2026-11-16', '2027-01-25', '2027-02-01', '2027-03-08'];
  const [y, m, d0] = bas.split('-').map(Number), d = new Date(y, m - 1, d0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  const now = new Date(), key = x => `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
  let k = 0, onHol = false;
  while (d <= now) { const nx = new Date(d); nx.setDate(nx.getDate() + 7); const isH = hol.includes(key(d)); if (nx > now) { onHol = isH; break; } if (!isH) k++; d.setDate(d.getDate() + 7); }
  if (now < new Date(y, m - 1, d0)) return { pre: 1 };
  if (onHol) return { hol: 1 };
  let acc = 0; for (const u of T.units.filter(x => x.s == sn)) { const w = Math.ceil(u.saat / h); if (k < acc + w) return { u, wk: k - acc + 1, of: w }; acc += w; }
  return { rest: 1 };
};
/* Levent Şanlı'nın kendi uygulamaları (Çanta'ya gömülü) */
const MINE = [
  ['eokul', 'E-Okul Veri Aktarma', 'E-okul notlarını yapıştırın; proje ve ders içi katılım ölçekleri hazır, e-okula geri kopyalayın.', 'Öğretmen · ölçek ve not aktarma'],
  ['atolye8', 'Tasarım Atölyesi Oyunu', '3B tasarım, akıllı ürünler, sensörler, inovatif ürün ve tanıtım bölümleriyle atölye oyunu.', '8. sınıf · oyun'],
  ['turnuva7', 'Tasarım ve Teknoloji Turnuvası', '1. ünite için 2-4 oyunculu, süreye karşı takımlı turnuva.', '7. sınıf · oyun']
];
/* Zeka Oyunları: Levent Şanlı'nın ayrı yayındaki Akıl ve Zeka Oyunları uygulaması, Çanta içinde açılır */
const ZEKA_URL = 'https://leventsanlils-png.github.io/ak-l-ve-zeka-oyunlar-/';
const ZEKA = [
  ['zeka', 'Akıl ve Zeka Oyunları', 'Akıl ve zeka oyunları uygulaması. Çanta içinde ya da akıllı tahtada ayrı pencerede oynanır.', 'Zeka oyunları · tüm sınıflar']
];
R.uygulamalarim = () => V.innerHTML = band(`<h1>Benim Uygulamalarım</h1><p class="mute">Levent Şanlı'nın hazırladığı uygulamalar. Her biri Çanta'nın içinde açılır; akıllı tahta için "Ayrı pencerede aç" düğmesini kullanın.</p>${cards(MINE)}<h2 class="gold" id="zeka-oyunlari" style="margin-top:28px">Zeka Oyunları</h2><p class="mute">Levent Şanlı'nın zeka oyunları. Kart Çanta içinde açılır.</p>${cards(ZEKA)}`);
const SKILLS = [['eokul', 'E-Okul veri aktarma'], ['dersplani', 'Ders planı hazırla'], ['yillik', 'Yıllık plan'], ['quiz-tahta', 'Tahtada yarışma'], ['secici', 'Rastgele öğrenci seç'], ['gruplar', 'Grup oluştur'], ['sayac', 'Sayaç'], ['puan', 'Puan tablosu'], ['rubrik', 'Rubrik ve not'], ['takip', 'Çıktı takibi'], ['eskiz', 'Eskiz tahtası']];
/* ---------- JARVIS: Çanta'daki tüm bilgilerden soru-cevap (çevrimdışı, yapay zekâ servisi yok) ---------- */
let voice = S.get('ses', true);
const fold = x => String(x ?? '').toLocaleLowerCase('tr-TR').replace(/[çğıöşüâîû]/g, c => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' }[c])).replace(/[^a-z0-9]+/g, ' ').trim();
const STOP = new Set('ne nedir nelerdir neler nedr nasil nasildir hangi hangisi hangileri hangisidir bir ve ile mi mu misin musun midir mudur icin bana bize beni anlat anlatir anlatsana anlatin soyle soyler soyleyin goster gosterir gosterin kac tane var yok olan olarak de da ki bu su o en cok daha gibi ya veya yada ama hakkinda bilgi ver verir verin jarvis canta lutfen acikla aciklar aciklayin demek denir denilir kimdir sey seyi seyler hocam peki ise acaba neydi nerede ornek ornekler ornegi ornegin arasindaki farki fark nelerdir bul bulur ac acar acin baslat git nerde neresi nereden nereye nerdeydi sayfa sayfasi sayfasini bolum bolumu bolumde'.split(' '));
const NAV = /\b(ac|acar|acar misin|acin|acsana|aciver|baslat|baslatir misin|git|gotur|goster)\b/;
/* "E-okul nerede?" gibi yer soruları: sayfayı bulur, nerede olduğunu söyler ve açar */
const WHERE = /\b(nerede|nerde|neresi|nereden|nereye)\b|hangi (sayfa|bolum)/;
const yerOf = d => { if (d.kind == 'unite') return 'Üniteler'; const y = []; [[GAMES, 'Ders oyunları'], [APPS, 'Öğrenci uygulamaları'], [TOOLS, 'Öğretmen araçları'], [MINE, 'Benim Uygulamalarım'], [ZEKA, 'Benim Uygulamalarım · Zeka Oyunları']].forEach(([l, n]) => { if (l.some(x => x[0] == d.h)) y.push(n); }); return y.join(' ve '); };
const toks = x => fold(x).replace(/\be okul/g, 'eokul').split(' ').filter(w => w.length > 1);
const stem = w => w.length >= 6 ? w.slice(0, w.length - 2) : w.length == 5 ? w.slice(0, 4) : w;
let KB = null, KBX = null;
const mk = (kind, t, a, h, i, extra = '') => ({ kind, t, a, h, i: i || h, tt: new Set(toks(t)), bt: [...new Set(toks(`${t} ${a} ${extra}`))] });
const constLit = (src, name) => {
  const m = src.match(new RegExp(`(?:const|let|var)\\s+${name}\\s*=\\s*`)); if (!m) return null;
  let i = m.index + m[0].length, d = 0, q = null; const st = i;
  for (; i < src.length; i++) {
    const c = src[i];
    if (q) { if (c == '\\') i++; else if (c == q) q = null; continue; }
    if (c == '"' || c == "'" || c == '`') q = c; else if (c == '[' || c == '{') d++; else if (c == ']' || c == '}') { d--; if (!d) break; }
  }
  try { return Function('"use strict";return (' + src.slice(st, i + 1) + ')')(); } catch (e) { return null; }
};
const loadExtra = async () => {
  if (KBX) return KBX; const out = [];
  const get = async p => { try { const r = await fetch(p); return r.ok ? (await r.text()).match(/<script>([\s\S]*?)<\/script>/g)?.join('\n') || '' : ''; } catch (e) { return ''; } };
  const [t7, a8] = await Promise.all([get('turnuva7/index.html'), get('atolye8/index.html')]);
  const T7 = 'Turnuva (7. sınıf)', A8 = 'Tasarım Atölyesi (8. sınıf)';
  (constLit(t7, 'MC') || []).forEach(x => out.push(mk('soru', x[0], `${x[0]} Cevap: ${x[1][0]}. ${x[2] || ''}`, 'turnuva7', 'turnuva7', T7)));
  (constLit(t7, 'TF') || []).forEach(x => out.push(mk('soru', x[0], `"${x[0]}" ifadesi ${x[1] ? 'doğrudur' : 'yanlıştır'}. ${x[2] || ''}`, 'turnuva7', 'turnuva7', T7)));
  (constLit(t7, 'CARDS') || []).forEach(x => out.push(mk('tanim', x[0], `${x[0]}: ${x[1]}`, 'turnuva7', 'turnuva7', T7)));
  (constLit(a8, 'DEV') || []).forEach(d => {
    out.push(mk('bilgi', `${d.ad} nasıl çalışır?`, `${d.ad} şöyle çalışır: ${(d.a || []).join('. ')}. Parçaları: ${(d.p || []).map(p => p[0]).join(', ')}.`, 'atolye8', 'atolye8', A8));
    (d.p || []).forEach(p => out.push(mk('tanim', `${d.ad}: ${p[0]}`, `${d.ad} içindeki ${p[0]}: ${p[1]}`, 'atolye8', 'atolye8', A8)));
  });
  (constLit(a8, 'MIS') || []).forEach(d => out.push(mk('bilgi', `Akıllı ürün: ${d.ad}`, `${d.ad}: ${d.n} ${d.ac}`, 'atolye8', 'atolye8', A8)));
  (constLit(a8, 'SETS') || []).forEach(d => out.push(mk('surec', d.ad, `${d.ad} adımları: ${d.a.map((x, i) => `${i + 1}) ${x}`).join(' ')}`, 'atolye8', 'atolye8', A8)));
  (constLit(a8, 'CS') || []).forEach(d => out.push(mk('tanim', d.ad, `${d.ad}: ${d.ex}`, 'atolye8', 'atolye8', 'sensör ' + A8)));
  (constLit(a8, 'SQ') || []).forEach(d => out.push(mk('soru', d[1], `${d[1]} Burada ${d[2]} kullanılır. ${d[3]}`, 'atolye8', 'atolye8', 'hangi sensör ' + A8)));
  (constLit(a8, 'Q') || []).forEach(d => out.push(mk('soru', d[2], `${d[2]} Cevap: ${d[3][0]}. ${d[4] || ''}`, 'atolye8', 'atolye8', A8)));
  return KBX = out;
};
const buildKB = () => {
  if (KB) return KB; const out = [];
  T.units.forEach(u => {
    const h = `unite-${u.s}-${u.n}`, ii = `u${u.s}-${u.n}`, un = `${u.s}. sınıf ${u.n}. ünite`;
    out.push(mk('unite', `${un}: ${u.ad}`, `${u.s}. sınıf ${u.n}. ünite "${u.ad}", ${u.saat} ders saati. Öğrenme çıktıları: ${u.oc.map(o => o[1]).join('; ')}. İçerik: ${u.ic.join('; ')}. Anahtar kavramlar: ${u.kav.join(', ')}.`, h, ii, `${u.s} sinif ${u.n} unite kazanim ogrenme ciktisi kavram`));
    u.oc.forEach(o => out.push(mk('kazanim', `${o[0]} öğrenme çıktısı`, `${o[0]}: ${o[1]}. (${un}: ${uname(u)})`, h, ii, `kazanim ${o[1]} ${fold(o[0]).replace(/ /g, '')}`)));
    u.etk.forEach(e => out.push(mk('etkinlik', `Etkinlik: ${e.ad}`, `${e.ad} etkinliği, ${e.sure}, ${un}. Adımlar: ${e.adim.map((x, i) => `${i + 1}) ${x}`).join(' ')} Ürün: ${e.urun}.`, h, ii, 'etkinlik ders')));
    u.q.forEach(q => out.push(mk('soru', q[0], `${q[0]} Cevap: ${q[1]}.`, `quiz-${u.s}-${u.n}`, 'quiz', `${un} ${u.ad}`)));
  });
  T.sozluk.forEach(([k, d, un]) => { const [s, n] = String(un || '').split('.'); out.push(mk('tanim', k, `${k}: ${d}`, s && n ? `unite-${s}-${n}` : 'eslestir', s && n ? `u${s}-${n}` : 'eslestir', 'kavram tanim')); });
  Object.entries(T.sirala || {}).forEach(([k, a]) => out.push(mk('surec', k, `${k} adımları: ${a.map((x, i) => `${i + 1}) ${x}`).join(' ')}`, 'sirala', 'sirala', 'adim sira asama')));
  Object.entries(T.sinif || {}).forEach(([k, v]) => out.push(mk('bilgi', k, `${k}: ${v.gruplar.map((g, gi) => `${g}: ${v.ogeler.filter(o => o[1] == gi).map(o => o[0]).join(', ')}`).join('. ')}.`, 'siniflandir', 'siniflandir', 'cesitleri turleri gruplari')));
  (T.bio || []).forEach(([p, c]) => out.push(mk('bilgi', `Biyomimikri: ${p}`, `${p}, ${c} örnek alınarak tasarlanmıştır. Buna biyomimikri denir.`, 'hafiza', 'hafiza', `${c} esinlen doga`)));
  (T.scamper || []).forEach(([l, a, d]) => out.push(mk('tanim', `SCAMPER ${l}: ${a}`, `SCAMPER'da ${l} harfi "${a}" demektir: ${d}`, 'scamper', 'scamper')));
  if (T.scamper) out.push(mk('tanim', 'SCAMPER', `SCAMPER, ürünü yeniden tasarlamak için yedi soru tekniğidir: ${T.scamper.map(x => `${x[0]}, ${x[1]}`).join('; ')}.`, 'scamper', 'scamper', 'inovasyon'));
  Object.entries(T.rubrikler || {}).forEach(([k, a]) => out.push(mk('bilgi', `Rubrik: ${k}`, `${k} rubriğinin ölçütleri: ${a.join(', ')}. Düzeyler: ${(T.duzeyler || []).join(', ')}.`, 'rubrik', 'rubrik', 'olcut degerlendirme not')));
  [...GAMES.map(x => [...x, 'oyun']), ...APPS.map(x => [...x, 'öğrenci uygulaması']), ...TOOLS.map(x => [...x, 'öğretmen aracı']), ...MINE.map(x => [x[0], x[1], x[2], x[3]]), ...ZEKA.map(x => [x[0], x[1], x[2], x[3]])].forEach(([h, t, d, w]) => out.push(mk('arac', t, `${t} (${w}): ${d}`, h, h, h)));
  out.push(mk('bilgi', 'MEB 2026-2027 çalışma takvimi', 'MEB 2026-2027 takvimi: okullar 14 Eylül 2026\'da açılır. Birinci ara tatil 16-20 Kasım, yarıyıl tatili 25 Ocak-5 Şubat, ikinci ara tatil 8-12 Mart. Okullar 25 Haziran 2027\'de kapanır.', 'yillik', 'yillik', 'okul acilis kapanis tatil ara yariyil karne ne zaman tarih takvim'));
  out.push(mk('bilgi', 'Ders saatleri', 'Teknoloji ve Tasarım dersi 7. ve 8. sınıfta yılda 72 saattir: 70 saat ünitelere, 2 saat okul temelli planlamaya ayrılır. 7. sınıfta 9, 8. sınıfta 8 ünite vardır.', 'uniteler', 'unite', 'kac saat haftalik unite sayisi'));
  return KB = out;
};
const STATS = () => `Çanta'da 17 ünite (7. sınıf 9, 8. sınıf 8), ${T.units.reduce((a, u) => a + u.q.length, 0)} soruluk soru bankası, ${T.sozluk.length} kavram, ${GAMES.length} ders oyunu, ${APPS.length} öğrenci uygulaması ve ${TOOLS.length} öğretmen aracı var.`;
const jarvis = async q => {
  const f = fold(q), sn = S.get('sinif', 7);
  if (!f) return { a: 'Bir soru yaz ya da söyle.', r: [] };
  if (/^(merhaba|selam|selamlar|gunaydin|iyi (gunler|aksamlar|geceler)|hey|jarvis)$/.test(f)) return { a: greet(), r: [] };
  if (/(ne yapabilirsin|neler yapabilirsin|yardim|neler sorabilirim|ne sorabilirim|nasil kullan)/.test(f)) return { a: `Çanta'daki her bilgiyi sorabilirsin: kavramların tanımı, ünitelerin öğrenme çıktıları, etkinlikler, soru bankasındaki soruların cevapları, tasarım süreci adımları, akıllı ürünler ve sensörler, takvim ve araçlar. Örnek: "Keşif nedir?", "7. sınıf 3. ünite", "Akıllı saksı nasıl çalışır?", "Eskiz tahtasını aç". ${STATS()}`, r: [] };
  if (/saat kac/.test(f)) return { a: `Saat ${new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}.`, r: [] };
  if (/(bugun (gunlerden|ayin|tarih)|bugunun tarihi|tarih ne)/.test(f)) return { a: `Bugün ${new Date().toLocaleDateString('tr-TR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}.`, r: [] };
  if (/(bu hafta|bu haftanin|haftanin dersi|hangi unitedeyiz|ne isliyoruz|hangi unite islen)/.test(f)) {
    const one = s => { const r = weekUnit(s); return r.u ? [`${s}. sınıfta ${r.u.n}. ünite "${uname(r.u)}" işleniyor, ünitenin ${r.wk}. haftası (${r.of} haftalık).`, { t: `${s}. sınıf ${r.u.n}. ünite: ${uname(r.u)}`, h: `unite-${s}-${r.u.n}`, i: `u${s}-${r.u.n}` }] : [`${s}. sınıf: ${r.hol ? 'bu hafta tatil' : r.pre ? 'ders yılı henüz başlamadı' : 'tekrar, proje ve sergi haftası'}.`, null]; };
    const a7 = one(7), a8 = one(8); return { a: `Bu hafta ${a7[0]} ${a8[0]}`, r: [a7[1], a8[1]].filter(Boolean) };
  }
  if (/kac (soru|unite|oyun|arac|kavram|uygulama)/.test(f)) return { a: STATS(), r: [] };
  const um = f.match(/\b([1-9]) ?(?:inci|nci|uncu|ncu)? ?unite/);
  if (um) {
    const u = unit(+((f.match(/\b(7|8) ?sinif/) || [])[1] || sn), +um[1]);
    if (u) {
      const d = buildKB().find(x => x.kind == 'unite' && x.h == `unite-${u.s}-${u.n}`), qz = { t: `${uname(u)} testi`, h: `quiz-${u.s}-${u.n}`, i: 'quiz' };
      if (/etkinlik/.test(f)) return { a: `${u.s}. sınıf ${u.n}. ünitede ${u.etk.length} etkinlik var: ${u.etk.map(e => `${e.ad} (${e.sure})`).join('; ')}.`, r: [d] };
      if (/(soru|test|quiz|sinav)/.test(f)) { if (NAV.test(f)) setTimeout(() => location.hash = qz.h, 2500); return { a: `${uname(u)} ünitesinin testinde ${u.q.length} soru var. Testi açmak için aşağıdaki bağlantıya dokun.`, r: [qz, d] }; }
      if (/kavram/.test(f)) return { a: `${uname(u)} ünitesinin anahtar kavramları: ${u.kav.join(', ')}.`, r: [d] };
      if (NAV.test(f) || WHERE.test(f)) { setTimeout(() => location.hash = d.h, 2500); return { a: `${u.s}. sınıf ${u.n}. ünite "${uname(u)}", Üniteler bölümünde. Açıyorum.`, r: [d, qz] }; }
      return { a: d.a, r: [d, qz] };
    }
  }
  const tm = f.match(/\btt ?([78]) ?([1-9]) ?([1-9])\b/);
  if (tm) { const d = buildKB().find(x => x.kind == 'kazanim' && fold(x.t).startsWith(`tt ${tm[1]} ${tm[2]} ${tm[3]} `)); if (d) return { a: d.a, r: [d] }; }
  const all = [...buildKB(), ...(await loadExtra())];
  const qt = [...new Set(toks(q).filter(w => !STOP.has(w)))];
  if (!qt.length) return { a: 'Sorunu biraz daha açık yazar mısın? Örneğin "Endüstri 4.0 nedir?"', r: [] };
  const hit = (w, list) => { if (list.has ? list.has(w) : list.includes(w)) return 1; if (w.length < 4) return 0; const s = stem(w); for (const b of list) if (b.length >= 4 && (b.startsWith(s) || w.startsWith(stem(b)))) return .8; return 0; };
  const N = all.length, df = qt.map(w => all.reduce((a, d) => a + (hit(w, d.bt) ? 1 : 0), 0)), idf = df.map(n => Math.log(1 + N / (1 + n)));
  const defQ = /(nedir|ne demek|denir|tanim|kimdir|anlami)/.test(f), howQ = /(nasil|adim|asama|surec)/.test(f), isWhere = WHERE.test(f), isNav = NAV.test(f) || isWhere;
  const ph = qt.join(' ');
  const scored = all.map(d => {
    let s = 0, m = 0;
    qt.forEach((w, k) => { const b = hit(w, d.bt); if (b) { m++; s += idf[k] * b * (1 + 1.5 * hit(w, d.tt)); } });
    if (!m || m / qt.length < (qt.length <= 2 ? 1 : 0.6)) return null;
    s *= Math.pow(m / qt.length, 1.5);
    if (toks(d.t).filter(w => !STOP.has(w)).join(' ') == ph) s += 6;
    if (fold(d.t).includes(ph)) s += 4;
    if (fold(d.t) == ph) s += 4;
    if (defQ && d.kind == 'tanim') s *= 1.4;
    if (howQ && (d.kind == 'surec' || d.kind == 'etkinlik')) s *= 1.2;
    if (isNav && (d.kind == 'arac' || d.kind == 'unite')) s *= 1.8;
    if (d.kind == 'arac' && !isNav) s *= 0.9;
    s /= 1 + d.bt.length / 400;
    return { d, s };
  }).filter(Boolean).sort((a, b) => b.s - a.s);
  if (!scored.length || scored[0].s < 1) return { a: 'Bunu Çanta\'da bulamadım. Bir kavram, ünite, etkinlik ya da araç adıyla sormayı dene; örneğin "biyomimikri nedir" veya "yıllık plan".', r: [] };
  const top = scored[0].d, seen = new Set([fold(top.t)]), rel = [];
  for (const x of scored.slice(1)) { if (rel.length >= 4) break; const key = fold(x.d.t); if (seen.has(key) || x.s < scored[0].s * 0.35) continue; seen.add(key); rel.push(x.d); }
  if (isNav && (top.kind == 'arac' || top.kind == 'unite')) {
    setTimeout(() => location.hash = top.h, 2500);
    const yer = yerOf(top);
    if (isWhere) return { a: `${top.t}${yer ? `, ${yer} bölümünde` : ''}. Açıyorum.`, r: [top, ...rel] };
    return { a: `${top.t} açılıyor. ${top.a}`, r: [top, ...rel] };
  }
  return { a: top.a, r: [top, ...rel] };
};
const vTR = () => { try { const vs = speechSynthesis.getVoices(); return vs.find(v => /tr/i.test(v.lang) && /google/i.test(v.name)) || vs.find(v => /^tr/i.test(v.lang)); } catch (e) { return null; } };
const speak = (t, cb) => {
  if (!voice || !window.speechSynthesis) return cb && cb();
  try {
    speechSynthesis.cancel();
    const parts = String(t).replace(/\s+/g, ' ').match(/[^.!?]+[.!?]*/g)?.map(x => x.trim()).filter(Boolean).slice(0, 12) || [t];
    const v = vTR();
    parts.forEach((p, i) => { const u = new SpeechSynthesisUtterance(p); u.lang = 'tr-TR'; if (v) u.voice = v; if (i == parts.length - 1) { u.onend = cb; u.onerror = cb; } speechSynthesis.speak(u); });
  } catch (e) { cb && cb(); }
};
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const listen = (onText, onState) => {
  if (!SR) { onState && onState('yok'); return; }
  try {
    if (window.speechSynthesis) speechSynthesis.cancel();
    const r = new SR(); r.lang = 'tr-TR'; r.interimResults = false; r.maxAlternatives = 1;
    let got = false;
    r.onresult = e => { got = true; onText(e.results[0][0].transcript); };
    r.onerror = e => { got = true; onState && onState(e.error == 'not-allowed' || e.error == 'service-not-allowed' ? 'izin' : e.error == 'no-speech' ? 'sessiz' : e.error == 'audio-capture' ? 'mikyok' : e.error == 'network' ? 'ag' : 'hata'); };
    r.onend = () => { if (!got) onState && onState('bitti'); };
    r.start(); onState && onState('dinliyor');
  } catch (e) { onState && onState('hata'); }
};
let selamBekle = false, selamOk = false, selamKapat = () => {};
R.ana = () => {
  const w = T.sozluk[Math.floor(Math.random() * T.sozluk.length)];
  const nq = T.units.reduce((a, u) => a + u.q.length, 0);
  let sn = S.get('sinif', 7), tab = 'sohbet';
  const wk = s => { const r = weekUnit(s); return r.u ? { t: `${s}. sınıf · ${r.u.n}. ünite`, d: `${uname(r.u)} (${r.wk}/${r.of}. hafta)`, h: `unite-${s}-${r.u.n}` } : { t: `${s}. sınıf`, d: r.hol ? 'Bu hafta tatil' : r.pre ? 'Ders yılı henüz başlamadı' : 'Tekrar, proje ve sergi haftası', h: `uniteler` }; };
  const w7 = wk(7), w8 = wk(8);
  const DAY = [['Ders başı', 'Günün kavramı: ' + w[0], '#eslestir'], [w7.t, w7.d, '#' + w7.h], [w8.t, w8.d, '#' + w8.h], ['Ders sonu', 'Çıkış kartı ya da 5 soruluk test', '#quiz']];
  V.innerHTML = `<section class="dash"><div class="dl">
   <img class="lg" src="logo.webp" alt="LEVENT ŞANLI T.T ÇANTAM" width="600" height="577" style="max-width:260px;margin:-10px auto 0">
   ${A.user ? `<div class="pill">Giriş: ${esc(A.admin ? 'Yönetici' : (A.prof?.ad || A.user.email))}</div><div class="row">${A.admin ? '<a class="btn sm" href="#yonetim">Yönetim paneli</a>' : ''}<a class="btn sm alt" href="#cikis">Çıkış</a></div>` : `<div class="row" style="margin-bottom:6px"><a class="btn sm" href="#giris-yonetici">Yönetici Girişi</a><a class="btn sm alt" href="#giris-ogretmen">Öğretmen Girişi</a></div>`}
   <div class="pill">Müfredat: TYMM 2026-2027 · HAZIR</div><div class="pill">17 ünite · ${nq} soru · ${GAMES.length + APPS.length + TOOLS.length} araç</div>
   <button class="orb2" id="orb" aria-label="Küreye dokun ve Jarvis'e sesli soru sor"><span class="r1"></span><span class="r2"></span><span class="ball"><span class="wave">${[...Array(15)].map((_, i) => `<i style="animation-delay:${(i % 5) * .12}s;height:${8 + ((i * 7) % 18)}px"></i>`).join('')}</span><b id="ost">Hazır</b></span></button>
   <p class="note" style="text-align:center">Küreye dokun: Jarvis seni selamlar. Sonra küreye ya da 🎤'ye dokunup sorunu söyle, Çanta'daki bilgilerden sesli cevap verir.</p>
   <button class="btn alt" id="vt" style="width:100%">${voice ? 'Sesli yanıt: AÇIK' : 'Sesli yanıt: KAPALI'}</button>
   <label for="msel" style="margin-top:10px">Modül</label><select id="msel"><option value="7" ${sn == 7 ? 'selected' : ''}>7. sınıf kontrol merkezi</option><option value="8" ${sn == 8 ? 'selected' : ''}>8. sınıf kontrol merkezi</option></select>
  </div>
  <div class="dc"><div class="tabs" role="tablist">${[['sohbet', 'Sohbet'], ['uniteler', 'Üniteler'], ['araclar', 'Araçlar']].map(t => `<button role="tab" data-tab="${t[0]}" class="${t[0] == tab ? 'on' : ''}">${t[1]}</button>`).join('')}</div>
   <div class="panel" id="pnl"></div>
   <div class="row" style="margin-top:10px">${[['Bu haftanın dersi', 'hafta'], ['Quiz başlat', 'quiz'], ['Öğrenci seç', 'secici'], ['Sayaç 5 dk', 'sayac']].map(b => `<button class="btn sm alt qa" data-q="${b[1]}">${b[0]}</button>`).join('')}</div>
   <form class="cmd" id="cmd"><input id="aq" placeholder="Jarvis'e sor… örn. keşif nedir, 8. sınıf 4. ünite, akıllı saksı nasıl çalışır" aria-label="Jarvis'e soru" autocomplete="off"><button type="button" class="btn alt" id="mic" aria-label="Sesli soru sor" title="Sesli soru sor">🎤</button><button class="btn" aria-label="Gönder">→</button></form>
  </div>
  <div class="dr"><h2 class="gold">Benim Uygulamalarım</h2>
   ${[...MINE, ...ZEKA].map(k => `<a class="day" href="#${k[0]}"><span class="dot"></span><span><b>${esc(k[1])}</b><br><span class="small">${esc(k[3])}</span></span></a>`).join('')}
   <h2 class="gold" style="margin-top:18px">Günüm</h2><p class="note" style="margin-top:-6px">Bu haftanın üniteleri MEB 2026-27 takvimine göre.</p>
   ${DAY.map((d, i) => `<a class="day ${i == 1 + (sn == 8) ? 'on' : ''}" href="${d[2]}"><span class="dot"></span><span><b>${esc(d[0])}</b><br><span class="small">${esc(d[1])}</span></span></a>`).join('')}
   <h2 class="gold" style="margin-top:18px">Hızlı araçlar</h2>${SKILLS.map(k => `<a class="skill" href="#${k[0]}">▶ ${k[1]}</a>`).join('')}
  </div></section>`;
  const log = [['c', greet()], ['c', `Ünite modülü hazır: 7. sınıf 9, 8. sınıf 8 ünite yüklendi.\nSoru bankası aktif: ${nq} soru.\nOyun modülü hazır: ${GAMES.length} ders oyunu.\nÖğrenci uygulamaları hazır: ${APPS.length} araç.\nÖğretmen araçları hazır: ${TOOLS.length} araç.\n\nBu hafta ${sn}. sınıfta: ${(sn == 7 ? w7 : w8).d}.\nBana Çanta'daki her şeyi sorabilirsin: kavramlar, üniteler, öğrenme çıktıları, etkinlikler, soruların cevapları, akıllı ürünler, takvim ve araçlar. Yaz ya da 🎤 düğmesine veya küreye dokunup söyle.`]];
  const orbSt = (t, talk) => { if (!$('#orb')) return; $('#orb').classList.toggle('talk', !!talk); $('#ost').textContent = t; };
  const reply = async q => { log.push(['u', q]); log.push(['c', 'Düşünüyorum…']); tab = 'sohbet'; draw(); orbSt('Düşünüyor', 1); let r; try { r = await jarvis(q); } catch (e) { r = { a: 'Bir hata oldu, tekrar dener misin?', r: [] }; } log[log.length - 1] = ['c', r.a, r.r.length ? r.r : null]; if ($('#pnl')) draw(); if (voice) { orbSt('Konuşuyor', 1); speak(r.a, () => orbSt('Hazır')); } else orbSt('Hazır'); };
  const ear = () => listen(t => { $('#aq').value = ''; reply(t); }, st => { if (st == 'dinliyor') { orbSt('Dinliyorum…', 1); $('#mic').classList.add('on'); } else { $('#mic').classList.remove('on'); if (st == 'yok') { orbSt('Hazır'); toast('Bu tarayıcı sesli soruyu desteklemiyor; sorunu yazabilirsin.'); $('#aq').focus(); } else if (st == 'izin' || st == 'sessiz' || st == 'mikyok' || st == 'ag' || st == 'hata') { orbSt('Hazır'); const m = { izin: 'Mikrofon izni verilmemiş. Adres çubuğundaki kilit simgesine tıklayıp Mikrofon için "İzin ver"i seçin.', sessiz: 'Sesinizi duyamadım. Mikrofonunuz kapalı ya da sessize alınmış olabilir. Windows ses ayarlarından mikrofonu açıp 🎤 düğmesine dokunduktan hemen sonra konuşun.', mikyok: 'Mikrofon bulunamadı. Bir mikrofon takılı ve açık olmalı.', ag: 'Sesli soru için internet bağlantısı gerekiyor.', hata: 'Sesli soru başlatılamadı. Sorunuzu yazabilirsiniz.' }[st]; log.push(['c', m]); tab = 'sohbet'; draw(); toast(m.split('.')[0]); } else if (st != 'dinliyor' && $('#ost')?.textContent == 'Dinliyorum…') orbSt('Hazır'); } });
  const draw = () => {
    $$('.tabs button').forEach(b => b.classList.toggle('on', b.dataset.tab == tab));
    if (tab == 'sohbet') { $('#pnl').innerHTML = log.map(m => `<div class="msg ${m[0]}">${esc(m[1])}${m[2] ? `<div class="sug">${m[2].map(x => `<a href="#${x.h}">${ic(x.i)}<span>${esc(x.t)}</span></a>`).join('')}</div>` : ''}</div>`).join(''); $('#pnl').scrollTop = 1e6; }
    else if (tab == 'uniteler') $('#pnl').innerHTML = `<div class="ulist">${unitRows(sn)}</div>`;
    else $('#pnl').innerHTML = [['Ders oyunları', GAMES], ['Öğrenci uygulamaları', APPS], ['Öğretmen araçları', TOOLS]].map(([t, l]) => `<h3 class="gold">${t}</h3><div class="sug">${l.map(([h, n]) => `<a href="#${h}">${ic(h)}<span>${n}</span></a>`).join('')}</div>`).join('');
  };
  $$('.tabs button').forEach(b => b.onclick = () => { tab = b.dataset.tab; draw(); });
  $('#cmd').onsubmit = e => { e.preventDefault(); const q = $('#aq').value.trim(); if (!q) return; $('#aq').value = ''; reply(q); };
  $$('.qa').forEach(b => b.onclick = () => { const q = b.dataset.q; if (q == 'hafta') location.hash = (sn == 7 ? w7 : w8).h; else if (q == 'quiz') location.hash = `quiz`; else location.hash = q; });
  $('#msel').onchange = () => { sn = +$('#msel').value; S.set('sinif', sn); R.ana(); };
  $('#vt').onclick = () => { voice = !voice; if (!voice && window.speechSynthesis) speechSynthesis.cancel(); S.set('ses', voice); $('#vt').textContent = voice ? 'Sesli yanıt: AÇIK' : 'Sesli yanıt: KAPALI'; };
  draw();
  /* Açılış selamı: Çanta her açıldığında bir kez "… Levent Hocam" diye sesli selamlar.
     Önce açılışta denenir; tarayıcı dokunmadan sese izin vermezse küre "Dokun" der ve
     ilk dokunuşta (küre, 🎤 ya da sayfanın herhangi bir yeri) selam söylenir. 🎤 ile
     başlanırsa selamdan sonra soru dinlenir. */
  const selamVar = () => { if (selamOk) return true; try { return !!sessionStorage.getItem('ttc-selam'); } catch (e) { return false; } };
  const selamTamam = () => { selamOk = true; try { sessionStorage.setItem('ttc-selam', '1'); } catch (e) {} selamKapat(); };
  const selamla = then => {
    selamTamam();
    if (!voice || !window.speechSynthesis) { orbSt('Hazır'); return then && then(); }
    orbSt('Konuşuyor', 1); speak(greet(), () => { orbSt('Hazır'); then && then(); });
  };
  $('#orb').onclick = () => { if (!selamVar()) return selamla(); if (window.speechSynthesis && speechSynthesis.speaking) { speechSynthesis.cancel(); orbSt('Hazır'); return; } ear(); };
  $('#mic').onclick = () => { if (!selamVar()) return selamla(ear); ear(); };
  if (!selamVar() && voice && window.speechSynthesis) {
    orbSt('Dokun');
    if (!selamBekle) {
      const onG = e => { if (location.hash && !/^#(ana)?$/.test(location.hash)) return selamKapat(); const t = e.target; if (t?.closest?.('#orb,#mic')) return; if (t?.closest?.('#aq,#cmd,#vt,#msel')) return selamTamam(); if (!selamVar()) selamla(); };
      selamKapat = () => { selamBekle = false; ['pointerdown', 'keydown'].forEach(x => document.removeEventListener(x, onG, true)); window.removeEventListener('hashchange', selamKapat); if ($('#ost') && $('#ost').textContent == 'Dokun') orbSt('Hazır'); };
      selamBekle = true; ['pointerdown', 'keydown'].forEach(x => document.addEventListener(x, onG, true)); window.addEventListener('hashchange', selamKapat);
    }
    /* Açılışta dene: tarayıcı izin verirse selam hemen başlar */
    try {
      const u = new SpeechSynthesisUtterance(greet()); u.lang = 'tr-TR'; const v = vTR(); if (v) u.voice = v;
      u.onstart = () => { selamTamam(); orbSt('Konuşuyor', 1); };
      u.onend = () => orbSt('Hazır');
      speechSynthesis.cancel(); speechSynthesis.speak(u);
      setTimeout(() => { if (!selamOk && !speechSynthesis.speaking) { speechSynthesis.cancel(); if ($('#ost') && !selamVar()) orbSt('Dokun'); } }, 1500);
    } catch (e) {}
  }
};
const unitRows = s => T.units.filter(u => u.s == s).map(u => `<a class="urow" href="#unite-${u.s}-${u.n}"><div class="unum" title="${u.n}. ünite">${ic(`u${u.s}-${u.n}`)}</div><div><b>${u.n}. ${esc(uname(u))}</b><div class="mute small">${u.oc.length} öğrenme çıktısı · ${u.etk.length} etkinlik · ${u.q.length} soru</div></div><div class="hb"><div class="small mute">${u.saat} ders saati</div><div class="hbar"><i style="width:${u.saat * 10}%"></i></div></div></a>`).join('');

R.uniteler = () => {
  let s = S.get('sinif', 7);
  const draw = () => {
    V.innerHTML = band(`<h1>Üniteler</h1><p class="mute">Her ünitede öğrenme çıktıları, anahtar kavramlar, içerik çerçevesi, hazır etkinlikler ve ünite testi bulunur.</p>
    <div class="seg" style="margin:8px 0 20px"><button data-s="7" class="${s == 7 ? 'on' : ''}">7. sınıf · 72 saat</button><button data-s="8" class="${s == 8 ? 'on' : ''}">8. sınıf · 72 saat</button></div>
    ${s == 7 ? `<a class="card" href="#turnuva7" style="display:flex;gap:14px;align-items:center;margin-bottom:16px;border-color:var(--y)"><div class="icw">${ic('turnuva7')}</div><div><h3 style="margin:0">Tasarım ve Teknoloji Turnuvası</h3><div class="mute small">7. sınıf 1. ünite için takımlı turnuva oyunu.</div></div></a>` : ''}
    ${s == 8 ? `<a class="card" href="#atolye8" style="display:flex;gap:14px;align-items:center;margin-bottom:16px;border-color:var(--y)"><div class="icw">${ic('atolye8')}</div><div><h3 style="margin:0">Tasarım Atölyesi Oyunu</h3><div class="mute small">8. sınıflar için: 3B tasarım, akıllı ürünler, sensörler, inovatif ürün ve tanıtım.</div></div></a>` : ''}
    <div class="ulist">${unitRows(s)}</div><p class="note" style="margin-top:14px">Yıllık 72 saatin 70 saati ünitelere, 2 saati okul temelli planlamaya ayrılmıştır.</p>`);
    $$('.seg button').forEach(b => b.onclick = () => { s = +b.dataset.s; S.set('sinif', s); draw(); });
  };
  draw();
};
R.unite = (s, n) => {
  const u = unit(s, n); if (!u) return R.uniteler();
  const others = T.units.filter(x => x.s == u.s);
  V.innerHTML = `<section class="band uhead"><div class="wrap">${back('uniteler', 'Üniteler')}
   <div class="row" style="margin-top:12px"><span class="tag">${u.s}. sınıf · ${u.n}. ünite</span><span class="tag" style="background:transparent;color:var(--y);border:1px solid var(--y)">${u.saat} ders saati</span></div>
   <div class="row" style="flex-wrap:nowrap;gap:20px;margin-top:12px"><h1 style="flex:1">${esc(u.ad)}</h1>${ic(`u${u.s}-${u.n}`)}</div>
   <div class="row"><a class="btn" href="#quiz-${u.s}-${u.n}">Ünite testi</a><a class="btn alt" href="#kelime-${u.s}-${u.n}">Kelime avı</a><a class="btn alt" href="#dersplani-${u.s}-${u.n}">Ders planı yap</a></div>
  </div></section>
  ${band(`<div class="g2"><div><h2>Öğrenme çıktıları</h2>${u.oc.map(o => `<div class="oc"><code>${o[0]}</code><div>${esc(o[1])}</div></div>`).join('')}
   <p class="note">Kısaltılmış ifadelerdir. Resmî metin: <a href="https://tymm.meb.gov.tr/teknoloji-tasarim-dersi/unite/${u.id}">MEB ünite sayfası</a></p></div>
   <div><h2>Anahtar kavramlar</h2><div>${u.kav.map(k => `<span class="chip">${esc(k)}</span>`).join('')}</div>
   <h3 style="margin-top:20px">İçerik çerçevesi</h3><ul>${u.ic.map(i => `<li>${esc(i)}</li>`).join('')}</ul></div></div>`)}
  ${band(`<h2>Etkinlikler</h2><div class="g2">${u.etk.map((e, i) => `<div class="card etk"><div class="row" style="justify-content:space-between"><span class="tag">${e.sure}</span><button class="btn sm alt" data-c="${i}">Kopyala</button></div><h3 style="margin-top:10px">${esc(e.ad)}</h3><ol>${e.adim.map(a => `<li>${esc(a)}</li>`).join('')}</ol><div class="small"><b>Ürün:</b> ${esc(e.urun)}</div></div>`).join('')}</div>`)}
  ${band(`<h3>Bu sınıfın diğer üniteleri</h3><div class="row">${others.map(x => `<a class="chip" style="text-decoration:none;color:inherit;${x.n == u.n ? 'background:var(--y);color:#111' : ''}" href="#unite-${x.s}-${x.n}">${x.n}. ${esc(uname(x))}</a>`).join('')}</div>`)}`;
  $$('[data-c]').forEach(b => b.onclick = () => { const e = u.etk[b.dataset.c]; copy(`${e.ad} (${e.sure})\n${u.s}. sınıf ${u.n}. ünite: ${u.ad}\n\n${e.adim.map((a, i) => `${i + 1}. ${a}`).join('\n')}\n\nÜrün: ${e.urun}`); });
};
R.oyunlar = () => V.innerHTML = band(`<h1>Ders oyunları</h1><p class="mute">Tüm oyunlar ünite seçimine göre çalışır; akıllı tahtada ya da öğrenci cihazında açılabilir.</p>${cards(GAMES)}`);
R.ogrenci = () => V.innerHTML = band(`<h1>Öğrenci uygulamaları</h1><p class="mute">Derste ve proje sürecinde öğrencinin kullanacağı araçlar. Yazılanlar bu cihazda saklanır; “Kopyala” ile ödev dosyasına aktarılabilir.</p>${cards(APPS)}`);
R.ogretmen = () => V.innerHTML = band(`<h1>Öğretmen araçları</h1><p class="mute">Sınıf yönetimi, planlama ve değerlendirme için. Sınıf listelerini bir kez girmeniz yeterli.</p>${cards(TOOLS)}`);

/* ---------- GAME: quiz ---------- */
R.quiz = (s, n, board) => {
  const val = s ? `${s}-${n}` : '';
  V.innerHTML = band(`${back('oyunlar', 'Oyunlar')}<h1 style="margin-top:10px">Bilgi Yarışması</h1>
  <div class="g2" style="align-items:end"><div><label for="qu">Ünite</label>${unitSelect('qu', true, val)}</div>
  <div><label for="qm">Oyun biçimi</label><select id="qm"><option value="1">Tek oyuncu</option><option value="2">İki takım (sırayla)</option></select></div></div>
  <div class="row" style="margin-top:14px"><label class="row" style="margin:0;font-weight:600"><input type="checkbox" id="qb" ${board ? 'checked' : ''}> Tahta modu (büyük yazı)</label><button class="btn blue" id="qs">Başla</button></div>
  <div id="qa" style="margin-top:24px"></div>`);
  $('#qs').onclick = () => {
    const qs = shuf(pickUnits($('#qu').value).flatMap(u => u.q.map(q => ({ q, u })))).slice(0, 10);
    const teams = +$('#qm').value, sc = [0, 0], wrong = []; let i = 0;
    const box = $('#qa'); box.className = $('#qb').checked ? 'board' : '';
    const show = () => {
      if (i >= qs.length) {
        box.innerHTML = `<div class="qbox"><h2>${teams == 2 ? (sc[0] == sc[1] ? 'Berabere!' : (sc[0] > sc[1] ? 'A takımı kazandı!' : 'B takımı kazandı!')) : 'Tebrikler!'}</h2>
        <p class="qtext">${teams == 2 ? `A takımı ${sc[0]} · B takımı ${sc[1]}` : `${sc[0]} / ${qs.length} doğru`}</p>
        ${wrong.length ? `<h3>Tekrar edilecekler</h3><ul>${wrong.map(w => `<li>${esc(w.q[0])} <b>→ ${esc(w.q[1])}</b> <span class="mute small">(${w.u.s}.${w.u.n})</span></li>`).join('')}</ul>` : ''}
        <button class="btn blue" id="qr">Yeni tur</button></div>`;
        $('#qr').onclick = () => $('#qs').click(); return;
      }
      const { q, u } = qs[i], opts = shuf(q.slice(1)), t = teams == 2 ? i % 2 : 0;
      box.innerHTML = `<div class="qbox"><div class="row" style="justify-content:space-between"><span class="tag">${u.s}. sınıf · ${esc(uname(u))}</span><b>${teams == 2 ? `Sıra: ${t ? 'B' : 'A'} takımı · A ${sc[0]} – B ${sc[1]}` : `Soru ${i + 1}/${qs.length} · Puan ${sc[0]}`}</b></div>
       <div class="prog"><i style="width:${i / qs.length * 100}%"></i></div><div class="qtext">${esc(q[0])}</div>
       <div style="display:grid;gap:10px">${opts.map((o, k) => `<button class="opt" data-o="${esc(o)}"><b>${'ABCD'[k]}</b><span>${esc(o)}</span></button>`).join('')}</div>
       <div class="row" style="margin-top:16px;justify-content:flex-end"><button class="btn" id="qn" style="visibility:hidden">Sonraki soru</button></div></div>`;
      $$('.opt', box).forEach(b => b.onclick = () => {
        const ok = b.dataset.o == q[1];
        $$('.opt', box).forEach(x => { x.disabled = true; if (x.dataset.o == q[1]) x.classList.add('ok'); });
        if (ok) sc[t]++; else { b.classList.add('bad'); wrong.push({ q, u }); }
        $('#qn').style.visibility = 'visible'; $('#qn').focus();
      });
      $('#qn').onclick = () => { i++; show(); };
    };
    show();
  };
  if (s || board) $('#qs').click();
};

/* ---------- GAME: matching ---------- */
R.eslestir = () => {
  V.innerHTML = band(`${back('oyunlar', 'Oyunlar')}<h1 style="margin-top:10px">Kavram Eşleştirme</h1>
  <div class="row"><div style="flex:1 1 200px"><label for="es">Kavram havuzu</label><select id="es"><option value="">Tümü</option><option value="7">7. sınıf</option><option value="8">8. sınıf</option></select></div><button class="btn blue" id="eg" style="align-self:flex-end">Yeni tur</button></div>
  <p id="ei" class="mute" style="margin-top:14px">Önce soldan bir kavram, sonra sağdan tanımını seçin.</p><div class="g2" id="eb"></div>`);
  const go = () => {
    const f = $('#es').value, set = shuf(T.sozluk.filter(w => !f || w[2][0] == f)).slice(0, 6);
    let sel = null, done = 0, miss = 0; const t0 = Date.now();
    $('#eb').innerHTML = `<div class="tiles" style="grid-template-columns:1fr">${shuf(set).map(w => `<button class="tile" data-t="${esc(w[0])}"><b>${esc(w[0])}</b></button>`).join('')}</div>
     <div class="tiles" style="grid-template-columns:1fr">${shuf(set).map(w => `<button class="tile" data-d="${esc(w[0])}">${esc(w[1])}</button>`).join('')}</div>`;
    $$('[data-t]').forEach(b => b.onclick = () => { if (b.classList.contains('done')) return; $$('[data-t]').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b; });
    $$('[data-d]').forEach(b => b.onclick = () => {
      if (!sel || b.classList.contains('done')) return;
      if (b.dataset.d == sel.dataset.t) { b.classList.add('done'); sel.classList.add('done'); sel.classList.remove('sel'); sel = null; done++;
        if (done == set.length) $('#ei').innerHTML = `<b>Tamamlandı!</b> ${Math.round((Date.now() - t0) / 1000)} saniye, ${miss} hata.`;
      } else { miss++; b.classList.add('wrong'); setTimeout(() => b.classList.remove('wrong'), 600); }
    });
    $('#ei').textContent = 'Önce soldan bir kavram, sonra sağdan tanımını seçin.';
  };
  $('#eg').onclick = go; $('#es').onchange = go; go();
};

/* ---------- GAME: word search ---------- */
R.kelime = (s, n) => {
  V.innerHTML = band(`${back('oyunlar', 'Oyunlar')}<h1 style="margin-top:10px">Kelime Avı</h1>
  <div class="row"><div style="flex:1 1 260px"><label for="ku">Ünite</label>${unitSelect('ku', false, s ? `${s}-${n}` : '7-2')}</div><button class="btn blue" id="kg" style="align-self:flex-end">Yeni tablo</button></div>
  <p class="mute">Kelimenin ilk harfine, sonra son harfine dokunun. Kelimeler yatay, dikey ya da çapraz olabilir.</p>
  <div class="g2" style="align-items:start"><div id="kw" class="ws"></div><div><h3>Bulunacak kavramlar</h3><div class="words" id="kl"></div><p id="kr" class="qtext" style="margin-top:14px"></p></div></div>`);
  const N = 12;
  const go = () => {
    const u = unit(...$('#ku').value.split('-'));
    const pool = shuf([...new Set(u.kav.concat(T.sozluk.filter(w => w[2] == `${u.s}.${u.n}`).map(w => w[0])).map(k => up(k).replace(/[^A-ZÇĞİÖŞÜ]/g, '')).filter(k => k.length >= 3 && k.length <= N))]);
    const g = Array.from({ length: N }, () => Array(N).fill('')), placed = [];
    const dirs = [[0, 1], [1, 0], [1, 1], [-1, 1]];
    for (const w of pool) {
      if (placed.length >= 8) break;
      for (let t = 0; t < 200; t++) {
        const [dr, dc] = dirs[Math.floor(Math.random() * dirs.length)];
        const r0 = Math.floor(Math.random() * N), c0 = Math.floor(Math.random() * N), r1 = r0 + dr * (w.length - 1), c1 = c0 + dc * (w.length - 1);
        if (r1 < 0 || r1 >= N || c1 >= N) continue;
        let ok = true; for (let k = 0; k < w.length; k++) { const ch = g[r0 + dr * k][c0 + dc * k]; if (ch && ch != w[k]) { ok = false; break; } }
        if (!ok) continue;
        for (let k = 0; k < w.length; k++) g[r0 + dr * k][c0 + dc * k] = w[k];
        placed.push({ w, cells: [...Array(w.length)].map((_, k) => (r0 + dr * k) * N + c0 + dc * k), f: false }); break;
      }
    }
    const AB = 'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ';
    $('#kw').style.gridTemplateColumns = `repeat(${N},minmax(0,1fr))`;
    $('#kw').innerHTML = g.flat().map((c, i) => `<span data-i="${i}">${c || AB[Math.floor(Math.random() * AB.length)]}</span>`).join('');
    const drawWords = () => { $('#kl').innerHTML = placed.map(p => `<span class="${p.f ? 'f' : ''}">${p.w}</span>`).join(''); $('#kr').textContent = placed.every(p => p.f) ? 'Hepsini buldunuz!' : `${placed.filter(p => p.f).length} / ${placed.length}`; };
    drawWords();
    let a = null;
    $$('#kw span').forEach(sp => sp.onclick = () => {
      const i = +sp.dataset.i;
      if (a === null) { a = i; sp.classList.add('s'); return; }
      const hit = placed.find(p => !p.f && ((p.cells[0] == a && p.cells.at(-1) == i) || (p.cells[0] == i && p.cells.at(-1) == a)));
      $$('#kw span.s').forEach(x => x.classList.remove('s'));
      if (hit) { hit.f = true; hit.cells.forEach(c => $(`#kw [data-i="${c}"]`).classList.add('f')); drawWords(); }
      a = null;
    });
  };
  $('#kg').onclick = go; $('#ku').onchange = go; go();
};

/* ---------- GAME: hangman-like ---------- */
R.avci = () => {
  V.innerHTML = band(`${back('oyunlar', 'Oyunlar')}<h1 style="margin-top:10px">Kavram Avcısı</h1>
  <div class="row"><div style="flex:1 1 200px"><label for="as">Kavram havuzu</label><select id="as"><option value="">Tümü</option><option value="7">7. sınıf</option><option value="8">8. sınıf</option></select></div><button class="btn blue" id="ag" style="align-self:flex-end">Yeni kavram</button></div>
  <div class="qbox" style="margin-top:20px"><div class="row" style="justify-content:space-between"><span class="tag" id="au"></span><div class="lives" id="al"></div></div>
  <p class="qtext" id="ad" style="margin-top:14px"></p><div class="blank" id="ab"></div><div class="keys" id="ak"></div><p id="ar" class="qtext"></p></div>`);
  const go = () => {
    const f = $('#as').value, w = shuf(T.sozluk.filter(x => !f || x[2][0] == f))[0], W = up(w[0]);
    let life = 7; const got = new Set();
    $('#au').textContent = `Ünite ${w[2]}`; $('#ad').textContent = w[1]; $('#ar').textContent = '';
    const draw = () => {
      $('#ab').innerHTML = [...W].map(c => /[A-ZÇĞİÖŞÜ]/.test(c) ? `<span>${got.has(c) || life <= 0 ? c : ''}</span>` : `<span class="sp">${c == ' ' ? '' : esc(c)}</span>`).join('');
      $('#al').innerHTML = [...Array(7)].map((_, i) => `<i class="${i >= life ? 'x' : ''}"></i>`).join('');
      const win = [...W].every(c => !/[A-ZÇĞİÖŞÜ]/.test(c) || got.has(c));
      if (win) $('#ar').textContent = 'Bildiniz!'; else if (life <= 0) $('#ar').textContent = `Kavram: ${W}`;
      if (win || life <= 0) $$('#ak button').forEach(b => b.disabled = true);
    };
    $('#ak').innerHTML = [...'ABCÇDEFGĞHIİJKLMNOÖPRSŞTUÜVYZ'].map(c => `<button>${c}</button>`).join('');
    $$('#ak button').forEach(b => b.onclick = () => { b.disabled = true; const c = b.textContent; if (W.includes(c)) got.add(c); else life--; draw(); });
    draw();
  };
  $('#ag').onclick = go; go();
};

/* ---------- GAME: memory ---------- */
R.hafiza = () => {
  V.innerHTML = band(`${back('oyunlar', 'Oyunlar')}<h1 style="margin-top:10px">Biyomimikri Hafıza</h1>
  <div class="row" style="justify-content:space-between"><p class="mute" style="margin:0">Ürün kartını, esinlendiği canlı kartıyla eşleyin.</p><div class="row"><b id="hm"></b><button class="btn blue" id="hg">Yeniden karıştır</button></div></div>
  <div class="mem" id="hb" style="margin-top:16px"></div>`);
  const go = () => {
    const pairs = shuf(T.bio).slice(0, 8), deck = shuf(pairs.flatMap((p, i) => [{ t: p[0], i }, { t: p[1], i }]));
    let open = [], moves = 0, got = 0, lock = false;
    $('#hb').innerHTML = deck.map((c, k) => `<button data-k="${k}" aria-label="Kapalı kart">${esc(c.t)}</button>`).join('');
    $('#hm').textContent = '0 hamle';
    $$('#hb button').forEach(b => b.onclick = () => {
      if (lock || b.classList.contains('open') || b.classList.contains('got')) return;
      b.classList.add('open'); b.setAttribute('aria-label', deck[b.dataset.k].t); open.push(b);
      if (open.length == 2) {
        moves++; $('#hm').textContent = moves + ' hamle';
        const [x, y] = open;
        if (deck[x.dataset.k].i == deck[y.dataset.k].i) { x.classList.add('got'); y.classList.add('got'); open = []; if (++got == 8) $('#hm').textContent = `Bitti! ${moves} hamle`; }
        else { lock = true; setTimeout(() => { open.forEach(z => { z.classList.remove('open'); z.setAttribute('aria-label', 'Kapalı kart'); }); open = []; lock = false; }, 900); }
      }
    });
  };
  $('#hg').onclick = go; go();
};

/* ---------- GAME: ordering ---------- */
R.sirala = () => {
  const keys = Object.keys(T.sirala);
  V.innerHTML = band(`${back('oyunlar', 'Oyunlar')}<h1 style="margin-top:10px">Süreç Sıralama</h1>
  <div class="row"><div style="flex:1 1 220px"><label for="ss">Süreç</label><select id="ss">${keys.map(k => `<option>${k}</option>`).join('')}</select></div><button class="btn alt" id="sg" style="align-self:flex-end">Karıştır</button><button class="btn blue" id="sk" style="align-self:flex-end">Kontrol et</button></div>
  <p class="mute">Adımları sürükleyin ya da ok düğmeleriyle taşıyın.</p><ol class="sortl" id="sl"></ol><p id="sr" class="qtext" style="margin-top:14px"></p>`);
  let items = [];
  const draw = () => {
    $('#sl').innerHTML = items.map((t, i) => `<li draggable="true" data-i="${i}"><span>${esc(t)}</span><span class="row" style="gap:4px"><button class="tool" data-u="${i}" aria-label="Yukarı">↑</button><button class="tool" data-d="${i}" aria-label="Aşağı">↓</button></span></li>`).join('');
    const mv = (a, b) => { if (b < 0 || b >= items.length) return; const [x] = items.splice(a, 1); items.splice(b, 0, x); $('#sr').textContent = ''; draw(); };
    $$('[data-u]').forEach(b => b.onclick = () => mv(+b.dataset.u, +b.dataset.u - 1));
    $$('[data-d]').forEach(b => b.onclick = () => mv(+b.dataset.d, +b.dataset.d + 1));
    let from = null;
    $$('#sl li').forEach(li => { li.ondragstart = () => from = +li.dataset.i; li.ondragover = e => e.preventDefault(); li.ondrop = e => { e.preventDefault(); if (from !== null) mv(from, +li.dataset.i); from = null; }; });
  };
  const go = () => { const ans = T.sirala[$('#ss').value]; do { items = shuf(ans); } while (items.join() == ans.join()); $('#sr').textContent = ''; draw(); };
  $('#sk').onclick = () => {
    const ans = T.sirala[$('#ss').value]; let ok = 0;
    $$('#sl li').forEach((li, i) => { const g = items[i] == ans[i]; ok += g; li.classList.add(g ? 'ok' : 'bad'); });
    $('#sr').textContent = ok == ans.length ? 'Harika, sıralama doğru!' : `${ok} / ${ans.length} adım yerinde. Kırmızıları yeniden düşünün.`;
  };
  $('#sg').onclick = go; $('#ss').onchange = go; go();
};

/* ---------- GAME: classify ---------- */
R.siniflandir = () => {
  const keys = Object.keys(T.sinif);
  V.innerHTML = band(`${back('oyunlar', 'Oyunlar')}<h1 style="margin-top:10px">Sınıflandır</h1>
  <div class="row"><div style="flex:1 1 220px"><label for="cs">Konu</label><select id="cs">${keys.map(k => `<option>${k}</option>`).join('')}</select></div><button class="btn alt" id="cg" style="align-self:flex-end">Baştan</button><button class="btn blue" id="ck" style="align-self:flex-end">Kontrol et</button></div>
  <p class="mute">Bir kartı seçin, sonra ait olduğu kutuya dokunun (ya da sürükleyin). Kutudaki karta dokunursanız geri gelir.</p>
  <div class="tiles" id="cp" style="margin-bottom:16px"></div><div class="bins" id="cb"></div><p id="cr" class="qtext" style="margin-top:14px"></p>`);
  let set, place, sel = null;
  const draw = () => {
    $('#cp').innerHTML = set.ogeler.map((o, i) => place[i] == null ? `<button class="tile ${sel == i ? 'sel' : ''}" draggable="true" data-i="${i}">${esc(o[0])}</button>` : '').join('') || '<span class="mute">Tüm kartlar yerleşti. Kontrol edin.</span>';
    $('#cb').innerHTML = set.gruplar.map((g, k) => `<div class="bin" data-b="${k}"><h3>${esc(g)}</h3>${set.ogeler.map((o, i) => place[i] == k ? `<button class="tile" data-r="${i}">${esc(o[0])}</button>` : '').join('')}</div>`).join('');
    $$('#cp .tile').forEach(t => { t.onclick = () => { sel = +t.dataset.i; draw(); }; t.ondragstart = () => sel = +t.dataset.i; });
    $$('#cb .bin').forEach(b => { b.onclick = e => { if (e.target.closest('[data-r]')) return; if (sel != null) { place[sel] = +b.dataset.b; sel = null; $('#cr').textContent = ''; draw(); } }; b.ondragover = e => e.preventDefault(); b.ondrop = e => { e.preventDefault(); b.onclick(e); }; });
    $$('[data-r]').forEach(t => t.onclick = () => { place[+t.dataset.r] = null; draw(); });
  };
  const go = () => { set = T.sinif[$('#cs').value]; set = { ...set, ogeler: shuf(set.ogeler) }; place = set.ogeler.map(() => null); sel = null; $('#cr').textContent = ''; draw(); };
  $('#ck').onclick = () => {
    let ok = 0;
    $$('[data-r]').forEach(t => { const i = +t.dataset.r, g = set.ogeler[i][1] == place[i]; ok += g; t.classList.add(g ? 'done' : 'wrong'); });
    $('#cr').textContent = `${ok} / ${set.ogeler.length} doğru` + (ok == set.ogeler.length ? '. Mükemmel!' : '. Kırmızı kartlara dokunup yeniden yerleştirin.');
  };
  $('#cg').onclick = go; $('#cs').onchange = go; go();
};

/* ---------- APP: design process guide ---------- */
const STEPS = [
  ['Problemi tanımla', 'Kim, nerede, hangi sorunu yaşıyor? Problemini tek cümleyle yaz: “… için … nasıl tasarlayabiliriz?”'],
  ['Araştır', 'Benzer ürünler neler? Kullanıcıya hangi soruları sordun? Bulduğun üç önemli bilgi nedir? Kaynaklarını yaz.'],
  ['Ölçütleri belirle', 'Tasarımın mutlaka karşılaması gereken şartlar (boyut, maliyet, malzeme, güvenlik, estetik) neler? Kısıtların neler?'],
  ['Fikir üret', 'En az üç farklı fikir yaz ve eskizle (Eskiz Tahtası’nı kullanabilirsin). Her fikrin artısı ve eksisi ne?'],
  ['Seç ve planla', 'Hangi fikri seçtin, neden? Malzeme listesi, ölçüler ve iş adımları neler?'],
  ['Prototip ve test', 'Prototipi nasıl yaptın? Nasıl test ettin, sonuç ne oldu? Aldığın geri bildirimler neler?'],
  ['Geliştir ve sun', 'Neyi değiştirdin? Ürününü tanıtan üç cümle yaz. Bir dahaki sefere neyi farklı yapardın?']
];
R.surec = () => {
  const d = S.get('surec', { ad: '', a: [] }); let k = 0;
  V.innerHTML = band(`${back('ogrenci', 'Öğrenci uygulamaları')}<h1 style="margin-top:10px">Tasarım Süreci Rehberi</h1>
  <label for="pa">Proje adı</label><input id="pa" value="${esc(d.ad)}" placeholder="Ör. Kolay taşınan okul çantası">
  <div class="prog"><i id="pp"></i></div><div class="steps" id="pst"></div><div class="qbox" id="pb"></div>
  <div class="row" style="margin-top:14px"><button class="btn blue" id="pc">Tümünü kopyala</button><button class="btn alt" id="px">Temizle</button></div>`);
  const save = () => { d.ad = $('#pa').value; S.set('surec', d); };
  const draw = () => {
    $('#pst').innerHTML = STEPS.map((s, i) => `<button class="${i == k ? 'on' : (d.a[i] ? 'dn' : '')}" data-k="${i}">${i + 1}. ${s[0]}</button>`).join('');
    $('#pp').style.width = (d.a.filter(Boolean).length / STEPS.length * 100) + '%';
    $('#pb').innerHTML = `<h2>${k + 1}. ${STEPS[k][0]}</h2><p>${STEPS[k][1]}</p><textarea id="pt" rows="7" aria-label="${STEPS[k][0]}">${esc(d.a[k] || '')}</textarea>
     <div class="row" style="justify-content:space-between;margin-top:10px"><button class="btn alt" id="pv" ${k ? '' : 'disabled'}>Önceki</button><button class="btn" id="pn">${k < 6 ? 'Sonraki adım' : 'Bitir'}</button></div>`;
    $$('#pst button').forEach(b => b.onclick = () => { k = +b.dataset.k; draw(); });
    $('#pt').oninput = e => { d.a[k] = e.target.value; save(); $('#pp').style.width = (d.a.filter(Boolean).length / 7 * 100) + '%'; };
    $('#pv').onclick = () => { k--; draw(); }; $('#pn').onclick = () => { if (k < 6) { k++; draw(); } else toast('Süreç dosyan hazır. Kopyalayıp teslim edebilirsin.'); };
  };
  $('#pa').oninput = save;
  $('#pc').onclick = () => copy(`TASARIM SÜRECİ DOSYASI\nProje: ${$('#pa').value}\n\n` + STEPS.map((s, i) => `${i + 1}. ${s[0]}\n${d.a[i] || '-'}`).join('\n\n'));
  $('#px').onclick = () => { if ($('#px').dataset.c) { d.ad = ''; d.a = []; S.set('surec', d); R.surec(); } else { $('#px').dataset.c = 1; $('#px').textContent = 'Emin misin? Tekrar bas'; } };
  draw();
};

/* ---------- APP: sketch board ---------- */
R.eskiz = () => {
  const cols = ['#15171c', '#c8102e', '#d1302f', '#0c8a4a', '#ff7a59', '#ffd23f', '#8a8f99'];
  V.innerHTML = band(`${back('ogrenci', 'Öğrenci uygulamaları')}<h1 style="margin-top:10px">Eskiz Tahtası</h1>
  <div class="row" style="margin-bottom:10px">${['kalem:Kalem', 'cizgi:Çizgi', 'kutu:Kutu', 'daire:Daire', 'silgi:Silgi'].map((t, i) => { const [k, l] = t.split(':'); return `<button class="tool ${i ? '' : 'on'}" data-t="${k}">${l}</button>`; }).join('')}
   <span class="row" style="gap:6px">${cols.map((c, i) => `<button class="swc ${i ? '' : 'on'}" data-c="${c}" style="background:${c}" aria-label="Renk ${c}"></button>`).join('')}</span></div>
  <div class="row" style="margin-bottom:10px"><label for="ek" style="margin:0">Kalınlık</label><input type="range" id="ek" min="1" max="30" value="4" style="width:140px;min-height:0">
   <select id="eg" style="width:auto"><option value="">Izgara yok</option><option value="kare">Kare ızgara</option><option value="nokta">Noktalı</option><option value="izo">İzometrik</option></select>
   <label class="row" style="margin:0;font-weight:600"><input type="checkbox" id="es"> Simetri</label>
   <button class="tool" id="eu">Geri al</button><button class="tool" id="ec">Temizle</button><button class="btn sm blue" id="ei">Resim olarak göster</button></div>
  <canvas class="sk" id="cv"></canvas><div id="eo" style="margin-top:14px"></div>`);
  const cv = $('#cv'), cx = cv.getContext('2d'); let tool = 'kalem', col = cols[0], hist = [], drawing = false, p0, snap;
  const fit = () => { const w = cv.clientWidth, h = Math.round(w * .62), keep = cv.width ? cv.toDataURL() : null; cv.width = w * 2; cv.height = h * 2; cv.style.height = h + 'px'; cx.setTransform(2, 0, 0, 2, 0, 0); cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, h); grid(); if (keep && hist.length) { const im = new Image(); im.onload = () => cx.drawImage(im, 0, 0, w, h); im.src = keep; } };
  const grid = () => {
    const g = $('#eg').value, w = cv.clientWidth, h = cv.height / 2; if (!g) return;
    cx.save(); cx.strokeStyle = '#c9ccd6'; cx.fillStyle = '#9aa0ad'; cx.lineWidth = .7; const s = 24;
    if (g == 'kare') { for (let x = 0; x < w; x += s) { cx.beginPath(); cx.moveTo(x, 0); cx.lineTo(x, h); cx.stroke(); } for (let y = 0; y < h; y += s) { cx.beginPath(); cx.moveTo(0, y); cx.lineTo(w, y); cx.stroke(); } }
    if (g == 'nokta') for (let x = s; x < w; x += s) for (let y = s; y < h; y += s) { cx.beginPath(); cx.arc(x, y, 1.3, 0, 7); cx.fill(); }
    if (g == 'izo') { const t = Math.tan(Math.PI / 6); for (let x = -h * 2; x < w + h * 2; x += s * 1.15) { cx.beginPath(); cx.moveTo(x, 0); cx.lineTo(x + h / t, h); cx.stroke(); cx.beginPath(); cx.moveTo(x, 0); cx.lineTo(x - h / t, h); cx.stroke(); } for (let x = 0; x < w; x += s * 1.15) { cx.beginPath(); cx.moveTo(x, 0); cx.lineTo(x, h); cx.stroke(); } }
    cx.restore();
  };
  const pos = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  const stroke = (f) => { const w = cv.clientWidth; f(x => x); if ($('#es').checked) f(x => w - x); };
  const shape = (a, b) => stroke(m => { cx.beginPath(); if (tool == 'cizgi') { cx.moveTo(m(a[0]), a[1]); cx.lineTo(m(b[0]), b[1]); } else if (tool == 'kutu') { cx.rect(Math.min(m(a[0]), m(b[0])), a[1], Math.abs(b[0] - a[0]), b[1] - a[1]); } else { cx.ellipse((m(a[0]) + m(b[0])) / 2, (a[1] + b[1]) / 2, Math.abs(b[0] - a[0]) / 2, Math.abs(b[1] - a[1]) / 2, 0, 0, 7); } cx.stroke(); });
  cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); drawing = true; p0 = pos(e); hist.push(cx.getImageData(0, 0, cv.width, cv.height)); if (hist.length > 30) hist.shift(); snap = hist.at(-1);
    cx.lineCap = cx.lineJoin = 'round'; cx.lineWidth = +$('#ek').value * (tool == 'silgi' ? 3 : 1); cx.strokeStyle = tool == 'silgi' ? '#fff' : col; };
  cv.onpointermove = e => { if (!drawing) return; const p = pos(e);
    if (tool == 'kalem' || tool == 'silgi') { const a = p0; stroke(m => { cx.beginPath(); cx.moveTo(m(a[0]), a[1]); cx.lineTo(m(p[0]), p[1]); cx.stroke(); }); p0 = p; }
    else { cx.putImageData(snap, 0, 0); shape(p0, p); } };
  cv.onpointerup = cv.onpointercancel = () => drawing = false;
  $$('[data-t]').forEach(b => b.onclick = () => { tool = b.dataset.t; $$('[data-t]').forEach(x => x.classList.toggle('on', x == b)); });
  $$('.swc').forEach(b => b.onclick = () => { col = b.dataset.c; $$('.swc').forEach(x => x.classList.toggle('on', x == b)); });
  $('#eu').onclick = () => { const h = hist.pop(); if (h) cx.putImageData(h, 0, 0); };
  $('#ec').onclick = () => { hist.push(cx.getImageData(0, 0, cv.width, cv.height)); cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.clientWidth, cv.height / 2); grid(); };
  $('#eg').onchange = () => { hist.push(cx.getImageData(0, 0, cv.width, cv.height)); grid(); };
  $('#ei').onclick = () => { $('#eo').innerHTML = `<p class="note">Görsele uzun basın ya da sağ tıklayıp “Resmi kaydet” deyin.</p><img alt="Eskiz" style="max-width:100%;border-radius:14px;border:2px solid var(--line)" src="${cv.toDataURL('image/png')}">`; };
  cv.width = 0; fit();
};

/* ---------- APP: project planner ---------- */
R.planlayici = () => {
  const d = S.get('plan', { ad: 'Okul bahçesi için güneşli sulama düzeneği (örnek)', g: [['Problemi ve ölçütleri yaz', 'Zeynep', '', 1], ['Benzer ürünleri araştır', 'Can', '', 1], ['Üç fikir eskizle', 'Herkes', '', 0], ['Malzeme listesi ve bütçe', 'Elif', '', 0], ['Prototip yap', 'Herkes', '', 0], ['Test et ve geliştir', 'Emir', '', 0], ['Sunum hazırla', 'Defne', '', 0]] });
  V.innerHTML = band(`${back('ogrenci', 'Öğrenci uygulamaları')}<h1 style="margin-top:10px">Proje Planlayıcı</h1>
  <label for="la">Proje adı</label><input id="la" value="${esc(d.ad)}"><div class="prog"><i id="lp"></i></div><p id="lt" class="small mute"></p>
  <div class="scroll"><table class="stack"><thead><tr><th>Tamam</th><th>Görev</th><th>Sorumlu</th><th>Bitiş tarihi</th><th></th></tr></thead><tbody id="lb"></tbody></table></div>
  <div class="row" style="margin-top:12px"><button class="btn" id="ln">Görev ekle</button><button class="btn blue" id="lc">Planı kopyala</button></div>`);
  const save = () => { S.set('plan', d); const k = d.g.filter(x => x[3]).length; $('#lp').style.width = (d.g.length ? k / d.g.length * 100 : 0) + '%'; $('#lt').textContent = `${k} / ${d.g.length} görev tamamlandı`; };
  const draw = () => {
    $('#lb').innerHTML = d.g.map((g, i) => `<tr><td><input type="checkbox" data-i="${i}" data-f="3" ${g[3] ? 'checked' : ''} aria-label="Tamamlandı"></td><td><input data-i="${i}" data-f="0" value="${esc(g[0])}" aria-label="Görev"></td><td><input data-i="${i}" data-f="1" value="${esc(g[1])}" aria-label="Sorumlu"></td><td><input type="date" data-i="${i}" data-f="2" value="${esc(g[2])}" aria-label="Tarih"></td><td><button class="tool" data-x="${i}" aria-label="Sil">Sil</button></td></tr>`).join('');
    $$('#lb input').forEach(inp => inp.oninput = inp.onchange = () => { d.g[inp.dataset.i][inp.dataset.f] = inp.type == 'checkbox' ? (inp.checked ? 1 : 0) : inp.value; save(); });
    $$('[data-x]').forEach(b => b.onclick = () => { d.g.splice(+b.dataset.x, 1); draw(); save(); });
    save();
  };
  $('#la').oninput = () => { d.ad = $('#la').value; save(); };
  $('#ln').onclick = () => { d.g.push(['', '', '', 0]); draw(); $$('#lb tr').at(-1).querySelector('input[data-f="0"]').focus(); };
  $('#lc').onclick = () => copy(`PROJE PLANI: ${d.ad}\n` + d.g.map((g, i) => `${i + 1}. [${g[3] ? 'x' : ' '}] ${g[0]} – ${g[1] || '-'} – ${g[2] || 'tarih yok'}`).join('\n'));
  draw();
};

/* ---------- APP: colour harmony ---------- */
const hsl2hex = (h, s, l) => { s /= 100; l /= 100; const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l), f = n => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1))); return '#' + [f(0), f(8), f(4)].map(x => Math.round(x * 255).toString(16).padStart(2, '0')).join(''); };
const hex2hsl = hex => { let [r, g, b] = [1, 3, 5].map(i => parseInt(hex.substr(i, 2), 16) / 255); const mx = Math.max(r, g, b), mn = Math.min(r, g, b); let h = 0, s = 0, l = (mx + mn) / 2; if (mx != mn) { const d = mx - mn; s = l > .5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx == r ? (g - b) / d + (g < b ? 6 : 0) : mx == g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; } return [h, s * 100, l * 100]; };
R.renk = () => {
  V.innerHTML = band(`${back('ogrenci', 'Öğrenci uygulamaları')}<h1 style="margin-top:10px">Renk Uyumu Aracı</h1>
  <div class="row"><div><label for="rc">Ana renk</label><input type="color" id="rc" value="#c8102e"></div><div style="flex:1 1 220px"><label for="rs">Uyum türü</label><select id="rs"><option value="t">Tamamlayıcı (karşıt)</option><option value="a">Analog (komşu)</option><option value="u">Üçlü</option><option value="m">Tek renk (valör)</option><option value="b">Bölünmüş tamamlayıcı</option></select></div><button class="btn alt" id="rr" style="align-self:flex-end">Rastgele</button></div>
  <div class="sw" id="rw" style="margin-top:16px"></div><p id="rn" class="mute" style="margin-top:10px"></p>
  <h3 style="margin-top:20px">Önizleme: afiş</h3><div id="rv" style="border-radius:18px;padding:28px;min-height:200px"></div>`);
  const notes = { t: 'Renk çemberinde karşı karşıya duran renkler. Güçlü zıtlık ve vurgu sağlar.', a: 'Çemberde yan yana duran renkler. Sakin, uyumlu bir etki verir.', u: 'Çemberde eşit aralıklı üç renk. Canlı ama dengeli.', m: 'Tek rengin farklı valörleri. Sade ve bütünlüklü.', b: 'Ana renk ile karşıt rengin iki komşusu. Zıtlık daha yumuşak.' };
  const go = () => {
    const [h, s, l] = hex2hsl($('#rc').value), t = $('#rs').value;
    const hs = { t: [h, h, h + 180, h + 180, h], a: [h - 30, h - 15, h, h + 15, h + 30], u: [h, h + 120, h + 240, h, h + 120], m: [h, h, h, h, h], b: [h, h + 150, h + 210, h, h + 150] }[t];
    const ls = t == 'm' ? [20, 35, 50, 68, 85] : [l, Math.max(l - 18, 15), l, Math.min(l + 25, 88), 92];
    const pal = hs.map((x, i) => hsl2hex(((x % 360) + 360) % 360, t == 'm' ? s : Math.max(s, 45), ls[i]));
    $('#rw').innerHTML = pal.map(c => `<div style="background:${c}">${c}</div>`).join('');
    $('#rn').textContent = notes[t];
    $('#rv').style.background = pal[3]; $('#rv').innerHTML = `<div style="color:${pal[1]};font-weight:900;font-size:clamp(28px,5vw,48px);line-height:1">Bilim Şenliği</div><p style="color:${pal[0]};font-weight:700;font-size:18px">Okul bahçesi · Cuma 14.00</p><span style="display:inline-block;background:${pal[2]};color:#fff;padding:10px 18px;border-radius:999px;font-weight:700">Katıl</span>`;
  };
  $('#rc').oninput = go; $('#rs').onchange = go; $('#rr').onclick = () => { $('#rc').value = hsl2hex(Math.random() * 360, 70, 50); go(); };
  $('#rw').onclick = e => { const c = e.target.textContent; if (c && c.startsWith('#')) copy(c); };
  go();
};

/* ---------- APP: biomimicry card ---------- */
R.bio = () => {
  const list = S.get('bio', []);
  V.innerHTML = band(`${back('ogrenci', 'Öğrenci uygulamaları')}<h1 style="margin-top:10px">Biyomimikri Fikir Kartı</h1>
  <div class="g2"><div class="pick" id="bc" style="font-size:clamp(24px,4vw,40px)"></div>
  <div><button class="btn blue" id="bn">Yeni kart çek</button>
   <label for="bo">Bu canlının hangi özelliği işe yarar?</label><textarea id="bo" placeholder="Ör. Kirpinin dikenleri esnek ve darbeyi dağıtıyor."></textarea>
   <label for="bf">Tasarım fikrim</label><textarea id="bf" placeholder="Ör. Telefon kılıfının köşelerine esnek diken biçimli tamponlar."></textarea>
   <button class="btn" id="bk" style="margin-top:10px">Fikri kaydet</button></div></div>
  <h2 style="margin-top:28px">Fikir defterim</h2><div id="bl" class="grid"></div>`);
  let cur;
  const go = () => { cur = [shuf(T.bioCanli)[0], shuf(T.bioSorun)[0]]; $('#bc').innerHTML = `<div><div class="small" style="font-weight:700">CANLI</div>${esc(cur[0])}<div class="small" style="font-weight:700;margin-top:14px">SORUN</div>${esc(cur[1])}</div>`; };
  const draw = () => $('#bl').innerHTML = list.length ? list.map((x, i) => `<div class="card"><span class="tag">${esc(x[0])} → ${esc(x[1])}</span><p style="margin-top:8px"><b>Özellik:</b> ${esc(x[2])}</p><p><b>Fikir:</b> ${esc(x[3])}</p><button class="tool" data-x="${i}">Sil</button></div>`).join('') : '<p class="mute">Henüz kayıtlı fikir yok.</p>';
  $('#bn').onclick = go;
  $('#bk').onclick = () => { if (!$('#bf').value.trim()) return toast('Önce fikrini yaz'); list.unshift([...cur, $('#bo').value, $('#bf').value]); S.set('bio', list); $('#bo').value = $('#bf').value = ''; draw(); go(); };
  $('#bl').onclick = e => { const x = e.target.dataset.x; if (x != null) { list.splice(+x, 1); S.set('bio', list); draw(); } };
  go(); draw();
};

/* ---------- APP: SCAMPER ---------- */
R.scamper = () => {
  const d = S.get('scamper', { u: 'Su şişesi', a: [] });
  V.innerHTML = band(`${back('ogrenci', 'Öğrenci uygulamaları')}<h1 style="margin-top:10px">SCAMPER İnovasyon</h1>
  <label for="su">Geliştireceğin ürün</label><input id="su" value="${esc(d.u)}">
  <div class="g2" style="margin-top:16px">${T.scamper.map((s, i) => `<div class="card"><div class="row"><span class="unum" style="width:44px;height:44px">${s[0]}</span><h3 style="margin:0">${s[1]}</h3></div><p class="small">${s[2]}</p><textarea data-i="${i}" aria-label="${s[1]}">${esc(d.a[i] || '')}</textarea></div>`).join('')}</div>
  <label for="sb" style="margin-top:20px">En iyi fikrim ve neden</label><textarea id="sb">${esc(d.b || '')}</textarea>
  <div class="row" style="margin-top:12px"><button class="btn blue" id="sc">Kopyala</button><a class="btn alt" href="#eskiz">Fikrimi eskizle</a></div>`);
  const save = () => { d.u = $('#su').value; d.b = $('#sb').value; $$('textarea[data-i]').forEach(t => d.a[t.dataset.i] = t.value); S.set('scamper', d); };
  V.oninput = save;
  $('#sc').onclick = () => copy(`SCAMPER: ${d.u}\n` + T.scamper.map((s, i) => `${s[0]} – ${s[1]}: ${d.a[i] || '-'}`).join('\n') + `\n\nEn iyi fikir: ${d.b || '-'}`);
};

/* ---------- APP: ergonomics ---------- */
R.ergonomi = () => {
  V.innerHTML = band(`${back('ogrenci', 'Öğrenci uygulamaları')}<h1 style="margin-top:10px">Ergonomi Hesaplayıcı</h1>
  <p class="mute">Boyunu yaz; vücut ölçüleri boyun yaklaşık oranları ile tahmin edilir. Gerçek ölçüm her zaman daha doğrudur.</p>
  <div class="row"><div style="width:200px"><label for="eb">Boy (cm)</label><input type="number" id="eb" value="158" min="100" max="210"></div></div>
  <div class="bars" id="eo" style="margin-top:20px"></div>
  <div class="card" style="margin-top:20px"><h3>Sıra ve sandalye önerisi</h3><div id="es"></div></div>
  <p class="note">Oranlar Drillis ve Contini’nin vücut oranı çalışmasına dayanan yaklaşık değerlerdir; sınıf etkinliği içindir.</p>`);
  const R0 = [['Göz yüksekliği (ayakta)', .936], ['Omuz yüksekliği', .818], ['Dirsek yüksekliği (ayakta)', .63], ['Kalça genişliği (oturma)', .191], ['Diz arkası yüksekliği', .25], ['El uzunluğu', .108], ['Kol açıklığı', 1]];
  const go = () => {
    const H = Math.max(80, Math.min(230, +$('#eb').value || 0));
    $('#eo').innerHTML = R0.map(([n, r]) => `<div class="b"><span>${n}</span><i style="width:${Math.min(100, r * 100)}%"></i><b>${Math.round(H * r)} cm</b></div>`).join('');
    const seat = Math.round(H * .25), desk = Math.round(H * .25 + H * .15), eye = Math.round(H * .25 + H * .45);
    $('#es').innerHTML = `<p>Sandalye oturma yüksekliği ≈ <b>${seat} cm</b> (ayak tabanı yere tam basmalı).</p><p>Sıra / masa yüksekliği ≈ <b>${desk} cm</b> (dirsekler masaya rahatça yaslanmalı).</p><p>Oturur göz hizası ≈ <b>${eye} cm</b>: ekranın üst kenarı bu hizada ya da biraz altında olmalı.</p><p>Ayakta çalışma tezgâhı ≈ <b>${Math.round(H * .63) - 8} cm</b> (dirseğin 5-10 cm altı).</p>`;
  };
  $('#eb').oninput = go; go();
};

/* ---------- APP: energy ---------- */
R.enerji = () => {
  const d = S.get('enerji', { f: 3, c: [['Buzdolabı', 150, 24], ['LED ampul (5 adet)', 50, 5], ['Televizyon', 100, 4], ['Çamaşır makinesi', 2000, .5], ['Telefon şarjı', 15, 2]] });
  V.innerHTML = band(`${back('ogrenci', 'Öğrenci uygulamaları')}<h1 style="margin-top:10px">Enerji Hesaplayıcı</h1>
  <p class="mute">Cihazın güç değerini etiketinden (W) ve günde kaç saat çalıştığını yaz.</p>
  <div class="scroll"><table class="stack"><thead><tr><th>Cihaz</th><th>Güç (W)</th><th>Saat / gün</th><th>Aylık kWh</th><th></th></tr></thead><tbody id="nb"></tbody></table></div>
  <button class="btn" id="na" style="margin-top:10px">Cihaz ekle</button>
  <div class="g2" style="margin-top:20px"><div class="card"><h3>Aylık toplam</h3><div class="big" style="font-size:64px;text-align:left" id="nt"></div><div id="nx"></div>
   <label for="nf">Elektrik birim fiyatı (TL/kWh, faturanızdan)</label><input type="number" step=".01" id="nf" value="${d.f}"></div>
  <div class="card"><h3>Güneş paneli ile karşılamak için</h3><label for="np">Panel gücü (W)</label><input type="number" id="np" value="400"><label for="ns">Günlük tam güneş süresi (saat)</label><input type="number" step=".1" id="ns" value="4.5"><p id="nr" style="margin-top:12px"></p></div></div>
  <p class="note">Karbon salımı için yaklaşık 0,45 kg CO₂/kWh kullanılmıştır; gerçek değer elektrik üretim karışımına göre değişir.</p>`);
  const calc = () => {
    const k = d.c.map(c => c[1] * c[2] * 30 / 1000), T0 = k.reduce((a, b) => a + b, 0);
    $$('#nb tr').forEach((tr, i) => tr.querySelector('[data-k]').textContent = k[i].toFixed(1));
    $('#nt').textContent = T0.toFixed(0) + ' kWh';
    d.f = +$('#nf').value; S.set('enerji', d);
    $('#nx').innerHTML = `<p>Yaklaşık maliyet: <b>${(T0 * d.f).toFixed(0)} TL</b> · karbon: <b>${(T0 * .45).toFixed(0)} kg CO₂</b></p>`;
    const per = (+$('#np').value || 0) * (+$('#ns').value || 0) * 30 / 1000;
    $('#nr').innerHTML = per ? `Bir panel ayda yaklaşık <b>${per.toFixed(0)} kWh</b> üretir. Gerekli panel: <b>${Math.ceil(T0 / per)} adet</b>.` : '';
  };
  const draw = () => {
    $('#nb').innerHTML = d.c.map((c, i) => `<tr><td><input data-i="${i}" data-f="0" value="${esc(c[0])}" aria-label="Cihaz"></td><td><input type="number" data-i="${i}" data-f="1" value="${c[1]}" aria-label="Güç"></td><td><input type="number" step=".1" data-i="${i}" data-f="2" value="${c[2]}" aria-label="Saat"></td><td data-k></td><td><button class="tool" data-x="${i}">Sil</button></td></tr>`).join('');
    $$('#nb input').forEach(inp => inp.oninput = () => { d.c[inp.dataset.i][inp.dataset.f] = inp.dataset.f == '0' ? inp.value : +inp.value; calc(); });
    $$('[data-x]').forEach(b => b.onclick = () => { d.c.splice(+b.dataset.x, 1); draw(); });
    calc();
  };
  $('#na').onclick = () => { d.c.push(['Yeni cihaz', 100, 1]); draw(); };
  ['#nf', '#np', '#ns'].forEach(s => $(s).oninput = calc);
  draw();
};

/* ---------- APP: prompt workshop ---------- */
R.istem = () => {
  const F = [['rol', 'Rol', 'Yapay zekâ kim gibi davransın?', 'Bir ortaokul fen öğretmeni gibi'], ['gorev', 'Görev', 'Ne yapmasını istiyorsun?', 'rüzgâr enerjisinin nasıl elektriğe dönüştüğünü açıkla'], ['baglam', 'Bağlam', 'Hangi durum, kim için?', '7. sınıf öğrencisiyim, sınıfta sunum yapacağım'], ['bicim', 'Çıktı biçimi', 'Liste mi, tablo mu, kaç cümle?', '5 maddelik kısa liste ve bir benzetme'], ['kisit', 'Sınırlar', 'Nelerden kaçınsın?', 'zor terimler kullanma, kaynak öner']];
  V.innerHTML = band(`${back('ogrenci', 'Öğrenci uygulamaları')}<h1 style="margin-top:10px">İstem Atölyesi</h1>
  <div class="g2"><div>${F.map(f => `<label for="i-${f[0]}">${f[1]} <span class="mute" style="font-weight:400">· ${f[2]}</span></label><input id="i-${f[0]}" value="${f[3]}">`).join('')}</div>
  <div><h3>Oluşan istem</h3><div class="out" id="io"></div><div class="row" style="margin-top:10px"><button class="btn blue" id="ic">Kopyala</button></div>
  <h3 style="margin-top:20px">İstem kalitesi</h3><div class="prog"><i id="ip"></i></div><ul id="il"></ul></div></div>
  <div class="card" style="margin-top:20px"><h3>Güvenli kullanım kuralları</h3><ul><li>Ad, adres, telefon, okul numarası, fotoğraf gibi kişisel bilgileri yazma.</li><li>Yapay zekânın cevabını ders kitabı ya da güvenilir bir kaynakla doğrula.</li><li>Ödevini kopyalamak için değil, anlamak ve fikir üretmek için kullan; kullandığını belirt.</li><li>Başkasına ait görsel, ses ve metni izinsiz yükleme.</li></ul></div>`);
  const go = () => {
    const v = Object.fromEntries(F.map(f => [f[0], $('#i-' + f[0]).value.trim()]));
    $('#io').textContent = [v.rol && `${v.rol} davran.`, v.baglam && `Bağlam: ${v.baglam}.`, v.gorev && `Görev: ${v.gorev}.`, v.bicim && `Cevabı şu biçimde ver: ${v.bicim}.`, v.kisit && `Dikkat et: ${v.kisit}.`].filter(Boolean).join(' ');
    const priv = /\b\d{10,11}\b|@|adresim|numaram|şifre/i.test(Object.values(v).join(' '));
    const ch = [[v.rol, 'Rol belirtilmiş'], [v.gorev.length > 10, 'Görev açık'], [v.baglam, 'Bağlam var'], [v.bicim, 'Çıktı biçimi belli'], [v.kisit, 'Sınırlar konmuş'], [!priv, 'Kişisel bilgi yok']];
    $('#ip').style.width = ch.filter(c => c[0]).length / ch.length * 100 + '%';
    $('#il').innerHTML = ch.map(c => `<li style="color:${c[0] ? 'var(--ok)' : 'var(--bad)'}">${c[0] ? '✓' : '✗'} ${c[1]}</li>`).join('');
  };
  V.oninput = go; $('#ic').onclick = () => copy($('#io').textContent); go();
};

/* ---------- APP: logo & brand ---------- */
R.logo = () => {
  const d = S.get('logo', { ad: 'Yeşilçanta', sl: 'Doğadan gelen tasarım', c1: '#0c8a4a', c2: '#ffd23f', b: 'daire', f: 'sans-serif' });
  V.innerHTML = band(`${back('ogrenci', 'Öğrenci uygulamaları')}<h1 style="margin-top:10px">Logo ve Marka Atölyesi</h1>
  <div class="g2"><div><label for="ga">Marka adı</label><input id="ga" value="${esc(d.ad)}"><label for="gs">Slogan</label><input id="gs" value="${esc(d.sl)}">
   <div class="row"><div><label for="g1">Ana renk</label><input type="color" id="g1" value="${d.c1}"></div><div><label for="g2">Vurgu rengi</label><input type="color" id="g2" value="${d.c2}"></div>
   <div style="flex:1 1 140px"><label for="gb">Biçim</label><select id="gb">${['daire', 'kare', 'altıgen', 'kalkan', 'yaprak'].map(x => `<option ${d.b == x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
   <div style="flex:1 1 140px"><label for="gf">Yazı karakteri</label><select id="gf">${[['sans-serif', 'Yalın'], ['serif', 'Tırnaklı'], ['monospace', 'Teknik'], ['cursive', 'El yazısı']].map(x => `<option value="${x[0]}" ${d.f == x[0] ? 'selected' : ''}>${x[1]}</option>`).join('')}</select></div></div>
   <p class="note">Renk uyumu için Renk Uyumu Aracı’nı kullanabilirsin. Başka markaların logosunu taklit etmemeye dikkat et.</p></div>
  <div class="card" id="gv" style="background:#fff;color:#15171c"></div></div>`);
  const shapes = { daire: '<circle cx="60" cy="60" r="54"/>', kare: '<rect x="8" y="8" width="104" height="104" rx="22"/>', altıgen: '<path d="M60 4 108 32v56L60 116 12 88V32z"/>', kalkan: '<path d="M60 6 108 22v36c0 30-22 50-48 58C34 108 12 88 12 58V22z"/>', yaprak: '<path d="M12 108C12 50 50 12 108 12c0 58-38 96-96 96z"/>' };
  const go = () => {
    Object.assign(d, { ad: $('#ga').value, sl: $('#gs').value, c1: $('#g1').value, c2: $('#g2').value, b: $('#gb').value, f: $('#gf').value }); S.set('logo', d);
    const ini = up(d.ad.trim().split(/\s+/).map(w => w[0] || '').join('').slice(0, 2) || '?');
    const svg = `<svg viewBox="0 0 120 120" width="140" height="140" role="img" aria-label="Logo"><g fill="${d.c1}">${shapes[d.b]}</g><text x="60" y="${d.b == 'yaprak' ? 70 : 76}" text-anchor="middle" font-family="${d.f}" font-weight="800" font-size="44" fill="${d.c2}">${esc(ini)}</text></svg>`;
    $('#gv').innerHTML = `<h3>Kurumsal kimlik kartı</h3><div class="row" style="gap:20px">${svg}<div><div style="font:800 32px ${d.f};color:${d.c1};line-height:1">${esc(d.ad)}</div><div style="font:600 16px ${d.f};margin-top:6px">${esc(d.sl)}</div></div></div>
     <div class="row" style="margin-top:16px"><span class="chip" style="background:${d.c1};color:#fff">${d.c1}</span><span class="chip" style="background:${d.c2}">${d.c2}</span><span class="chip">${$('#gf').selectedOptions[0].textContent} yazı</span></div>
     <div style="margin-top:14px;background:${d.c1};border-radius:12px;padding:14px;display:flex;gap:12px;align-items:center;color:#fff">${svg.replace('width="140" height="140"', 'width="44" height="44"')}<b>${esc(d.ad)}</b><span style="margin-left:auto;background:${d.c2};color:#15171c;padding:6px 12px;border-radius:999px;font-weight:700">Satın al</span></div>`;
  };
  V.oninput = go; go();
};

/* ---------- APP: IP rights ---------- */
R.haklar = () => {
  const Q = [['Fikrin bir teknik sorunu çözen yeni bir düzenek ya da yöntem mi?', 'Patent veya faydalı model', 'Teknik buluşları korur. Faydalı model daha basit buluşlar için daha kısa süreli korumadır.'], ['Korumak istediğin şey ürünün dış görünüşü mü (biçim, desen, renk)?', 'Endüstriyel tasarım tescili', 'Ürünün görünümünü korur; işleyişini değil.'], ['Ürününü ya da firmanı diğerlerinden ayıran bir ad, logo veya işaret mi?', 'Marka tescili', 'Ad, logo, slogan gibi ayırt edici işaretleri korur.'], ['Kitap, müzik, resim, fotoğraf, film ya da bilgisayar programı gibi bir eser mi?', 'Telif hakkı', 'Eser ortaya çıktığı anda doğar; tescil zorunlu değildir.']];
  let i = 0;
  V.innerHTML = band(`${back('ogrenci', 'Öğrenci uygulamaları')}<h1 style="margin-top:10px">Hangi Hak Korur?</h1><div class="qbox" id="hq"></div>
  <p class="note" style="margin-top:12px">Türkiye’de patent, marka ve tasarım başvuruları Türk Patent ve Marka Kurumu’na (TÜRKPATENT) yapılır.</p>
  <h2 style="margin-top:24px">Özet tablo</h2><div class="scroll"><table class="stack"><thead><tr><th>Hak</th><th>Neyi korur?</th><th>Örnek</th></tr></thead><tbody>
  <tr><td>Patent / faydalı model</td><td>Teknik buluş</td><td>Daha az su harcayan musluk düzeneği</td></tr><tr><td>Endüstriyel tasarım</td><td>Görünüm</td><td>Özgün biçimli bir su şişesi</td></tr><tr><td>Marka</td><td>Ad, logo, işaret</td><td>Bir firmanın logosu</td></tr><tr><td>Telif hakkı</td><td>Fikir ve sanat eseri, yazılım</td><td>Roman, şarkı, oyun kodu</td></tr></tbody></table></div>`);
  const draw = () => {
    if (i >= Q.length) { $('#hq').innerHTML = `<p class="qtext">Bu dört hakka uymuyor gibi görünüyor. Fikir tek başına korunmaz; somut bir ürüne ya da esere dönüşmesi gerekir.</p><button class="btn" id="hr">Baştan</button>`; $('#hr').onclick = () => { i = 0; draw(); }; return; }
    $('#hq').innerHTML = `<span class="tag">Soru ${i + 1}</span><p class="qtext" style="margin-top:12px">${Q[i][0]}</p><div class="row"><button class="btn blue" id="hy">Evet</button><button class="btn alt" id="hn">Hayır</button></div>`;
    $('#hy').onclick = () => { $('#hq').innerHTML = `<span class="tag">Sonuç</span><h2 style="margin-top:12px">${Q[i][1]}</h2><p>${Q[i][2]}</p><button class="btn" id="hr">Başka bir fikir dene</button>`; $('#hr').onclick = () => { i = 0; draw(); }; };
    $('#hn').onclick = () => { i++; draw(); };
  };
  draw();
};

/* ---------- APP: self/peer assessment ---------- */
R.degerlendir = () => {
  V.innerHTML = band(`${back('ogrenci', 'Öğrenci uygulamaları')}<h1 style="margin-top:10px">Öz ve Akran Değerlendirme</h1>
  <div class="g2"><div><label for="dr">Değerlendirme türü</label><select id="dr">${Object.keys(T.rubrikler).map(k => `<option>${k}</option>`).join('')}</select></div>
  <div><label for="dk">Kim değerlendiriliyor?</label><select id="dk"><option>Kendimi değerlendiriyorum</option><option>Arkadaşımı değerlendiriyorum</option></select></div></div>
  <div id="dl" style="margin-top:16px"></div><label for="dy">Güçlü yön ve bir öneri</label><textarea id="dy" placeholder="En beğendiğim… Geliştirilebilir…"></textarea>
  <div class="row" style="margin-top:12px"><b id="dt" class="qtext" style="margin:0"></b><button class="btn blue" id="dc">Kopyala</button></div>`);
  const sc = {};
  const draw = () => {
    const cr = T.rubrikler[$('#dr').value];
    $('#dl').innerHTML = cr.map((c, i) => `<div class="oc" style="grid-template-columns:minmax(0,1fr)"><b>${esc(c)}</b><div class="row" style="gap:6px">${T.duzeyler.map((l, k) => `<button class="tool ${sc[i] == k + 1 ? 'on' : ''}" data-i="${i}" data-v="${k + 1}">${k + 1} · ${l}</button>`).join('')}</div></div>`).join('');
    $$('#dl [data-v]').forEach(b => b.onclick = () => { sc[b.dataset.i] = +b.dataset.v; draw(); });
    const t = cr.reduce((a, _, i) => a + (sc[i] || 0), 0); $('#dt').textContent = `Toplam ${t} / ${cr.length * 4}`;
  };
  $('#dr').onchange = () => { for (const k in sc) delete sc[k]; draw(); };
  $('#dc').onclick = () => { const cr = T.rubrikler[$('#dr').value]; copy(`${$('#dr').value} – ${$('#dk').value}\n` + cr.map((c, i) => `${c}: ${sc[i] ? sc[i] + ' (' + T.duzeyler[sc[i] - 1] + ')' : '-'}`).join('\n') + `\n${$('#dt').textContent}\nNot: ${$('#dy').value}`); };
  draw();
};

/* ---------- TOOL: class lists ---------- */
R.siniflar = () => {
  const c = classes();
  V.innerHTML = band(`${back('ogretmen', 'Öğretmen araçları')}<h1 style="margin-top:10px">Sınıf Listelerim</h1>
  <p class="mute">Her satıra bir öğrenci yazın. Listeler yalnızca bu tarayıcıda saklanır, hiçbir yere gönderilmez.</p>
  <div class="row"><input id="ya" placeholder="Şube adı, ör. 8-B" style="max-width:260px"><button class="btn" id="yn">Şube ekle</button></div>
  <div class="grid" id="yl" style="margin-top:16px"></div>`);
  const draw = () => {
    $('#yl').innerHTML = Object.entries(c).map(([k, v]) => `<div class="card"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${esc(k)}</h3><span class="tag">${v.length} öğrenci</span></div><textarea data-k="${esc(k)}" rows="8" aria-label="${esc(k)} listesi">${esc(v.join('\n'))}</textarea><button class="tool" data-x="${esc(k)}" style="margin-top:8px">Şubeyi sil</button></div>`).join('');
    $$('#yl textarea').forEach(t => t.oninput = () => { c[t.dataset.k] = t.value.split('\n').map(x => x.trim()).filter(Boolean); S.set('siniflar', c); });
    $$('#yl [data-x]').forEach(b => b.onclick = () => { if (b.dataset.c) { delete c[b.dataset.x]; S.set('siniflar', c); draw(); } else { b.dataset.c = 1; b.textContent = 'Silmek için tekrar bas'; } });
  };
  $('#yn').onclick = () => { const k = $('#ya').value.trim(); if (!k) return; c[k] = c[k] || []; S.set('siniflar', c); $('#ya').value = ''; draw(); };
  draw();
};

/* ---------- TOOL: random picker ---------- */
R.secici = () => {
  V.innerHTML = band(`${back('ogretmen', 'Öğretmen araçları')}<h1 style="margin-top:10px">Rastgele Öğrenci Seçici</h1>
  <div class="row"><div style="flex:1 1 200px"><label for="rk">Şube</label>${classSel('rk')}</div><label class="row" style="margin:0;font-weight:600;align-self:flex-end"><input type="checkbox" id="rx" checked> Seçileni listeden çıkar</label><a href="#siniflar" class="small" style="align-self:flex-end">Listeyi düzenle</a></div>
  <div class="pick" id="rp" style="margin-top:16px">Hazır</div>
  <div class="row" style="margin-top:14px;justify-content:center"><button class="btn blue" id="rg" style="font-size:20px;padding:14px 36px">Seç</button><button class="btn alt" id="rs">Listeyi sıfırla</button></div>
  <p class="mute" id="rl" style="text-align:center"></p><h3>Seçilenler</h3><div id="rh"></div>`);
  let left, hist = [];
  const reset = () => { left = [...(classes()[$('#rk').value] || [])]; hist = []; info(); $('#rh').innerHTML = ''; $('#rp').textContent = 'Hazır'; };
  const info = () => $('#rl').textContent = `${left.length} öğrenci seçilmeyi bekliyor`;
  $('#rg').onclick = () => {
    if (!left.length) { $('#rp').textContent = 'Herkes seçildi'; return; }
    const red = matchMedia('(prefers-reduced-motion: reduce)').matches; let t = 0; $('#rg').disabled = true;
    const spin = () => { if (!$('#rp')) return; $('#rp').textContent = left[Math.floor(Math.random() * left.length)]; if (!red && ++t < 10) setTimeout(spin, 30 + t * 8); else done(); };
    const done = () => { const i = Math.floor(Math.random() * left.length), n = left[i]; $('#rp').textContent = n; hist.unshift(n); if ($('#rx').checked) left.splice(i, 1); info(); $('#rh').innerHTML = hist.map(h => `<span class="chip">${esc(h)}</span>`).join(''); $('#rg').disabled = false; };
    spin();
  };
  $('#rs').onclick = reset; $('#rk').onchange = reset; reset();
};

/* ---------- TOOL: groups ---------- */
R.gruplar = () => {
  V.innerHTML = band(`${back('ogretmen', 'Öğretmen araçları')}<h1 style="margin-top:10px">Grup Oluşturucu</h1>
  <div class="row"><div style="flex:1 1 200px"><label for="gk">Şube</label>${classSel('gk')}</div><div style="width:150px"><label for="gm">Bölme şekli</label><select id="gm"><option value="n">Grup sayısı</option><option value="s">Grup başına kişi</option></select></div><div style="width:110px"><label for="gn">Sayı</label><input type="number" id="gn" value="4" min="1"></div><button class="btn blue" id="gg" style="align-self:flex-end">Grupları oluştur</button><button class="btn alt" id="gc" style="align-self:flex-end">Kopyala</button></div>
  <div class="grid" id="go" style="margin-top:18px"></div>`);
  let gs = [];
  $('#gg').onclick = () => {
    const l = shuf(classes()[$('#gk').value] || []), v = Math.max(1, +$('#gn').value || 1), n = Math.max(1, Math.min(l.length, $('#gm').value == 'n' ? v : Math.ceil(l.length / v)));
    gs = [...Array(n)].map(() => []); l.forEach((x, i) => gs[i % n].push(x));
    $('#go').innerHTML = gs.map((g, i) => `<div class="card"><h3>${i + 1}. grup</h3>${g.map(x => `<div>${esc(x)}</div>`).join('')}</div>`).join('');
  };
  $('#gc').onclick = () => copy(gs.map((g, i) => `${i + 1}. grup: ${g.join(', ')}`).join('\n'));
  $('#gg').click();
};

/* ---------- TOOL: timer ---------- */
R.sayac = () => {
  V.innerHTML = band(`${back('ogretmen', 'Öğretmen araçları')}<h1 style="margin-top:10px">Sayaç ve Kronometre</h1>
  <div class="seg" style="margin-bottom:14px"><button class="on" data-m="g">Geri sayım</button><button data-m="k">Kronometre</button></div>
  <div id="tb" class="qbox"><div class="big" id="td">05:00</div><div class="prog"><i id="tp" style="width:100%"></i></div>
  <div class="row" id="tpz" style="justify-content:center">${[1, 3, 5, 10, 15, 20].map(m => `<button class="tool" data-p="${m}">${m} dk</button>`).join('')}<input type="number" id="tm" min="1" max="180" value="5" style="width:90px" aria-label="Dakika"></div>
  <div class="row" style="justify-content:center;margin-top:14px"><button class="btn blue" id="ts">Başlat</button><button class="btn alt" id="tr">Sıfırla</button><button class="btn alt" id="tf">Tam ekran</button></div></div>`);
  let mode = 'g', total = 300, left = 300, run = false, h, t0, el = 0;
  const fmt = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const show = () => { $('#td').textContent = mode == 'g' ? fmt(Math.ceil(left)) : fmt(el); $('#tp').style.width = mode == 'g' ? (left / total * 100) + '%' : '0'; $('#td').style.color = mode == 'g' && left <= 10 && left > 0 ? 'var(--bad)' : ''; };
  const beep = () => { try { const a = new (window.AudioContext || window.webkitAudioContext)(); [0, .35, .7].forEach(d => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; o.connect(g); g.connect(a.destination); g.gain.setValueAtTime(.3, a.currentTime + d); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + d + .3); o.start(a.currentTime + d); o.stop(a.currentTime + d + .3); }); } catch (e) {} };
  const tick = () => { const now = Date.now(), dt = (now - t0) / 1000; t0 = now; if (mode == 'g') { left -= dt; if (left <= 0) { left = 0; stop(); beep(); $('#td').textContent = 'Süre doldu'; return; } } else el += dt; show(); };
  const stop = () => { run = false; clearInterval(h); $('#ts').textContent = 'Başlat'; };
  $('#ts').onclick = () => { if (run) return stop(); run = true; t0 = Date.now(); h = setInterval(tick, 200); $('#ts').textContent = 'Duraklat'; };
  $('#tr').onclick = () => { stop(); left = total; el = 0; show(); };
  $$('[data-p]').forEach(b => b.onclick = () => { stop(); total = left = +b.dataset.p * 60; $('#tm').value = b.dataset.p; show(); });
  $('#tm').onchange = () => { stop(); total = left = Math.max(1, +$('#tm').value) * 60; show(); };
  $$('[data-m]').forEach(b => b.onclick = () => { stop(); mode = b.dataset.m; $$('[data-m]').forEach(x => x.classList.toggle('on', x == b)); $('#tpz').style.display = mode == 'g' ? '' : 'none'; el = 0; left = total; show(); });
  $('#tf').onclick = async () => { try { await $('#tb').requestFullscreen(); } catch (e) { toast('Tam ekran bu görünümde açılamıyor'); } };
  R._clean = stop; show();
};

/* ---------- TOOL: scoreboard ---------- */
R.puan = () => {
  const d = S.get('puan', [['Kırmızı takım', 0], ['Mavi takım', 0]]);
  V.innerHTML = band(`${back('ogretmen', 'Öğretmen araçları')}<h1 style="margin-top:10px">Takım Puan Tablosu</h1>
  <div class="row" style="margin-bottom:14px"><button class="btn" id="pa">Takım ekle</button><button class="btn alt" id="pz">Puanları sıfırla</button></div><div class="teams" id="pt"></div>`);
  const draw = () => {
    S.set('puan', d); const mx = Math.max(...d.map(x => x[1]));
    $('#pt').innerHTML = d.map((t, i) => `<div class="team" style="${t[1] == mx && mx > 0 ? 'background:var(--y);color:#111' : ''}"><input value="${esc(t[0])}" data-n="${i}" aria-label="Takım adı" style="text-align:center;font-weight:700;background:transparent"><div class="big">${t[1]}</div><div class="row" style="justify-content:center"><button class="btn" data-a="${i}" data-v="-1">−1</button><button class="btn blue" data-a="${i}" data-v="1">+1</button><button class="btn blue" data-a="${i}" data-v="5">+5</button></div>${d.length > 2 ? `<button class="tool" data-x="${i}" style="margin-top:8px">Kaldır</button>` : ''}</div>`).join('');
    $$('[data-a]').forEach(b => b.onclick = () => { d[b.dataset.a][1] += +b.dataset.v; draw(); });
    $$('[data-n]').forEach(n => n.onchange = () => { d[n.dataset.n][0] = n.value; S.set('puan', d); });
    $$('[data-x]').forEach(b => b.onclick = () => { d.splice(+b.dataset.x, 1); draw(); });
  };
  $('#pa').onclick = () => { if (d.length < 6) { d.push([`${d.length + 1}. takım`, 0]); draw(); } };
  $('#pz').onclick = () => { d.forEach(x => x[1] = 0); draw(); };
  draw();
};

/* ---------- TOOL: rubric & grading ---------- */
R.rubrik = () => {
  const desc = ['Ölçüt henüz karşılanmıyor; yönlendirme gerekiyor.', 'Ölçüt kısmen karşılanıyor; eksikler var.', 'Ölçüt beklendiği gibi karşılanıyor.', 'Ölçüt beklenenin üzerinde, özgün biçimde karşılanıyor.'];
  V.innerHTML = band(`${back('ogretmen', 'Öğretmen araçları')}<h1 style="margin-top:10px">Rubrik ve Not Çizelgesi</h1>
  <div class="g2"><div><label for="ru">Rubrik şablonu</label><select id="ru">${Object.keys(T.rubrikler).map(k => `<option>${k}</option>`).join('')}</select></div><div><label for="rk2">Şube</label>${classSel('rk2')}</div></div>
  <label for="rc2">Ölçütler (her satıra bir ölçüt; düzenleyebilirsiniz)</label><textarea id="rc2" rows="6"></textarea>
  <h2 style="margin-top:22px">Rubrik</h2><div class="scroll"><table id="rt"></table></div>
  <div class="row" style="margin-top:10px"><button class="btn alt" id="rcp">Rubriği kopyala</button></div>
  <h2 style="margin-top:28px">Not çizelgesi</h2><p class="mute small">Her ölçüt 1-4 puan. 100’lük not = toplam / en yüksek toplam × 100.</p><div class="scroll"><table id="rg2"></table></div>
  <div class="row" style="margin-top:10px"><button class="btn blue" id="rgc">Çizelgeyi kopyala (Excel’e yapıştırılabilir)</button></div>`);
  const key = () => 'not-' + $('#ru').value + '-' + $('#rk2').value;
  const crit = () => $('#rc2').value.split('\n').map(x => x.trim()).filter(Boolean);
  const draw = () => {
    const c = crit(), st = classes()[$('#rk2').value] || [], sc = S.get(key(), {});
    $('#rt').innerHTML = `<thead><tr><th>Ölçüt</th>${T.duzeyler.map((l, i) => `<th>${i + 1} · ${l}</th>`).join('')}</tr></thead><tbody>${c.map(x => `<tr><td><b>${esc(x)}</b></td>${desc.map(d => `<td class="small">${d}</td>`).join('')}</tr>`).join('')}</tbody>`;
    $('#rg2').innerHTML = `<thead><tr><th>Öğrenci</th>${c.map(x => `<th>${esc(x)}</th>`).join('')}<th>Not</th></tr></thead><tbody>${st.map(s => `<tr><td><b>${esc(s)}</b></td>${c.map((_, j) => `<td><select data-s="${esc(s)}" data-j="${j}" style="min-width:64px"><option value="">–</option>${[1, 2, 3, 4].map(v => `<option ${sc[s]?.[j] == v ? 'selected' : ''}>${v}</option>`).join('')}</select></td>`).join('')}<td data-t="${esc(s)}"></td></tr>`).join('')}</tbody>`;
    const tot = () => st.forEach(s => { const a = sc[s] || [], f = c.map((_, j) => +a[j] || 0); $(`[data-t="${CSS.escape(s)}"]`).textContent = f.some(Boolean) ? Math.round(f.reduce((x, y) => x + y, 0) / (c.length * 4) * 100) : ''; });
    $$('#rg2 select').forEach(s => s.onchange = () => { (sc[s.dataset.s] = sc[s.dataset.s] || [])[s.dataset.j] = s.value; S.set(key(), sc); tot(); });
    tot();
  };
  const load = () => { $('#rc2').value = (S.get('rub-' + $('#ru').value) || T.rubrikler[$('#ru').value]).join('\n'); draw(); };
  $('#rc2').oninput = () => { S.set('rub-' + $('#ru').value, crit()); draw(); };
  $('#ru').onchange = load; $('#rk2').onchange = draw;
  $('#rcp').onclick = () => copy(`${$('#ru').value} rubriği\nÖlçüt\t${T.duzeyler.join('\t')}\n` + crit().map(c => `${c}\t${desc.join('\t')}`).join('\n'));
  $('#rgc').onclick = () => copy([['Öğrenci', ...crit(), 'Not'].join('\t'), ...$$('#rg2 tbody tr').map(tr => [tr.cells[0].textContent, ...$$('select', tr).map(s => s.value), tr.lastElementChild.textContent].join('\t'))].join('\n'));
  load();
};

/* ---------- TOOL: yearly plan ---------- */
/* E-Okul Veri Aktarma: Levent Şanlı'nın ayrı aracı, Çanta içinde tam ekran çalışır (eokul/index.html) */
const embed = (src, title, back, backLabel) => {
  if (!/^https?:/.test(src)) src += '?v=202612150556';
  V.innerHTML = `<section style="max-width:1240px;margin:0 auto;padding:10px 16px"><div class="row" style="justify-content:space-between;align-items:center;margin-bottom:8px"><a class="btn sm alt" href="#${back}">‹ ${backLabel}</a><a class="btn sm alt" href="${src}" target="_blank" rel="noopener">Ayrı pencerede aç ↗</a></div>
  <iframe src="${src}" title="${title}" allow="fullscreen" style="width:100%;height:calc(100vh - 150px);min-height:560px;border:1px solid var(--line);border-radius:14px;background:#0b0b0c;display:block"></iframe></section>`;
};
R.eokul = () => embed('eokul/index.html', 'E-Okul Veri Aktarma Sistemi', 'uygulamalarim', 'Benim Uygulamalarım');
R.turnuva7 = () => embed('turnuva7/index.html', 'Tasarım ve Teknoloji Turnuvası', 'uygulamalarim', 'Benim Uygulamalarım');
R.atolye8 = () => embed('atolye8/index.html', 'Tasarım Atölyesi Oyunu', 'uygulamalarim', 'Benim Uygulamalarım');
R.zeka = () => embed(ZEKA_URL, 'Akıl ve Zeka Oyunları', 'uygulamalarim', 'Benim Uygulamalarım');
R.yillik = () => {
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const par = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const tr = d => d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'short' });
  const st = S.get('yillik', { s: 7, bas: '2026-09-14', son: '2027-06-25', h: 2, tatil: ['2026-11-16', '2027-01-25', '2027-02-01', '2027-03-08'] });
  V.innerHTML = band(`${back('ogretmen', 'Öğretmen araçları')}<h1 style="margin-top:10px">Yıllık Plan</h1>
  <p class="mute">Varsayılanlar MEB 2026-2027 çalışma takvimidir: açılış 14 Eylül 2026, ara tatiller 16-20 Kasım ve 8-12 Mart, yarıyıl 25 Ocak-5 Şubat, kapanış 25 Haziran 2027. Bir haftaya dokunarak tatil (ders yok) olarak işaretleyebilirsiniz.</p>
  <div class="row"><div style="width:150px"><label for="ys">Sınıf</label><select id="ys"><option ${st.s == 7 ? 'selected' : ''} value="7">7. sınıf</option><option ${st.s == 8 ? 'selected' : ''} value="8">8. sınıf</option></select></div>
  <div style="width:180px"><label for="yb">İlk hafta</label><input type="date" id="yb" value="${st.bas}"></div><div style="width:180px"><label for="ye">Son gün</label><input type="date" id="ye" value="${st.son}"></div>
  <div style="width:130px"><label for="yh">Haftalık saat</label><input type="number" id="yh" value="${st.h}" min="1" max="6"></div></div>
  <p id="yi" class="small" style="margin-top:12px"></p><div class="scroll"><table class="stack" id="yt"></table></div>
  <div class="row" style="margin-top:12px"><button class="btn blue" id="yc">Planı kopyala (Excel / Word)</button></div>`);
  let rows = [];
  const go = () => {
    Object.assign(st, { s: +$('#ys').value, bas: $('#yb').value, son: $('#ye').value, h: Math.max(1, +$('#yh').value || 2) }); S.set('yillik', st);
    const us = T.units.filter(u => u.s == st.s), queue = [];
    us.forEach(u => { const wk = Math.ceil(u.saat / st.h); for (let k = 0; k < wk; k++) queue.push({ u, k, wk, h: Math.min(st.h, u.saat - k * st.h) }); });
    queue.push({ otp: 1 });
    let d = par(st.bas); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); const end = par(st.son); rows = []; let q = 0, w = 0;
    while (d <= end) {
      const key = iso(d), hol = st.tatil.includes(key), f = new Date(d); f.setDate(f.getDate() + 4); w++;
      let r = { w, key, date: `${tr(d)} – ${tr(f)}`, hol };
      if (!hol && q < queue.length) { const it = queue[q++]; if (it.otp) r.otp = 1; else { const per = Math.ceil(it.u.oc.length / it.wk); r.u = it.u; r.h = it.h; r.oc = it.u.oc.slice(it.k * per, it.k * per + per); if (!r.oc.length) r.oc = it.u.oc.slice(-1); } }
      rows.push(r); d.setDate(d.getDate() + 7);
    }
    const need = queue.length, have = rows.filter(r => !r.hol).length;
    $('#yi').innerHTML = `${have} ders haftası var, plan ${need} hafta gerektiriyor. ${have >= need ? `Kalan <b>${have - need}</b> hafta tekrar, proje ve sergi için boş bırakıldı.` : '<b style="color:var(--bad)">Haftalar yetmiyor; haftalık saati artırın ya da tatil işaretlerini gözden geçirin.</b>'}`;
    $('#yt').innerHTML = `<thead><tr><th>Hafta</th><th>Tarih</th><th>Ünite</th><th>Öğrenme çıktıları</th><th>Saat</th></tr></thead><tbody>${rows.map(r => `<tr data-k="${r.key}" style="cursor:pointer;${r.hol ? 'opacity:.5' : ''}"><td>${r.w}</td><td>${r.date}</td><td>${r.hol ? '<b>Tatil</b>' : r.u ? `<b>${r.u.n}. ${esc(uname(r.u))}</b>` : r.otp ? '<b>Okul temelli planlama</b>' : '<span class="mute">Tekrar / proje / sergi</span>'}</td><td class="small">${r.oc ? r.oc.map(o => `${o[0]} ${esc(o[1])}`).join('<br>') : ''}</td><td>${r.hol ? '' : r.h || (r.otp ? st.h : '')}</td></tr>`).join('')}</tbody>`;
    $$('#yt tbody tr').forEach(tr => tr.onclick = () => { const k = tr.dataset.k, i = st.tatil.indexOf(k); i < 0 ? st.tatil.push(k) : st.tatil.splice(i, 1); go(); });
  };
  $$('#ys,#yb,#ye,#yh').forEach(x => x.onchange = go);
  $('#yc').onclick = () => copy(`${st.s}. Sınıf Teknoloji ve Tasarım Yıllık Planı\nHafta\tTarih\tÜnite\tÖğrenme çıktıları\tSaat\n` + rows.map(r => [r.w, r.date, r.hol ? 'Tatil' : r.u ? `${r.u.n}. ${r.u.ad}` : r.otp ? 'Okul temelli planlama' : 'Tekrar / proje', r.oc ? r.oc.map(o => o.join(' ')).join(' | ') : '', r.hol ? '' : (r.h || '')].join('\t')).join('\n'));
  go();
};

/* ---------- TOOL: lesson plan ---------- */
R.dersplani = (s, n) => {
  V.innerHTML = band(`${back('ogretmen', 'Öğretmen araçları')}<h1 style="margin-top:10px">Ders Planı Hazırlayıcı</h1>
  <div class="g2"><div><label for="du">Ünite</label>${unitSelect('du', false, s ? `${s}-${n}` : '7-3')}</div><div><label for="do">Öğrenme çıktısı</label><select id="do"></select></div>
  <div><label for="de">Etkinlik</label><select id="de"></select></div><div class="row"><div style="flex:1"><label for="dt2">Tarih</label><input type="date" id="dt2"></div><div style="flex:1"><label for="ds">Şube</label><input id="ds" placeholder="ör. 7-A"></div><div style="width:110px"><label for="dd">Süre (dk)</label><input type="number" id="dd" value="80"></div></div></div>
  <h2 style="margin-top:22px">Plan</h2><div class="out" id="dpo"></div><div class="row" style="margin-top:12px"><button class="btn blue" id="dpc">Kopyala</button></div>`);
  const fill = () => { const u = unit(...$('#du').value.split('-')); $('#do').innerHTML = u.oc.map((o, i) => `<option value="${i}">${o[0]} ${esc(o[1])}</option>`).join(''); $('#de').innerHTML = u.etk.map((e, i) => `<option value="${i}">${esc(e.ad)} (${e.sure})</option>`).join(''); go(); };
  const go = () => {
    const u = unit(...$('#du').value.split('-')), o = u.oc[+$('#do').value || 0], e = u.etk[+$('#de').value || 0], m = +$('#dd').value || 40;
    const p = x => Math.round(m * x);
    $('#dpo').textContent = `DERS PLANI – Teknoloji ve Tasarım
Sınıf / şube: ${$('#ds').value || u.s + '. sınıf'}    Tarih: ${$('#dt2').value ? par2($('#dt2').value) : '-'}    Süre: ${m} dk
Ünite: ${u.n}. ${u.ad}
Öğrenme çıktısı: ${o[0]} ${o[1]}
Anahtar kavramlar: ${u.kav.slice(0, 6).join(', ')}
Araç-gereç: akıllı tahta, Teknoloji ve Tasarım Çantam, etkinlik malzemeleri

1. GİRİŞ (${p(.15)} dk)
 – Dikkat çekme: günlük hayattan bir ürün ya da soru ile başlanır.
 – Ön bilgi yoklaması: “Kavram Eşleştirme” ya da 3 soruluk hızlı quiz.
 – Dersin amacı öğrencilerle paylaşılır.

2. KEŞFETME VE ETKİNLİK (${p(.55)} dk) – ${e.ad}
${e.adim.map((a, i) => ` ${i + 1}. ${a}`).join('\n')}
 Ürün: ${e.urun}

3. PAYLAŞMA VE TARTIŞMA (${p(.15)} dk)
 – Gruplar çalışmalarını sunar; akranlar “beğendim / soruyorum / öneririm” ile geri bildirim verir.

4. DEĞERLENDİRME (${p(.15)} dk)
 – Ünite testi (Çantam > Bilgi Yarışması) veya çıkış kartı: “Bugün öğrendiğim bir kavram, merak ettiğim bir soru.”
 – Ürün, rubrikle değerlendirilir.

FARKLILAŞTIRMA
 – Destek: adım kartları, eşli çalışma, görsel örnekler.
 – Zenginleştirme: ürünün ikinci sürümünü tasarlama, BDT ile modelleme.

Öğretmen: Levent Şanlı`;
  };
  const par2 = s => { const [y, mo, d] = s.split('-').map(Number); return new Date(y, mo - 1, d).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' }); };
  $('#du').onchange = fill; V.oninput = go; V.onchange = e => { if (e.target.id != 'du') go(); };
  $('#dpc').onclick = () => copy($('#dpo').textContent);
  fill();
};

/* ---------- TOOL: outcome tracker ---------- */
R.takip = () => {
  V.innerHTML = band(`${back('ogretmen', 'Öğretmen araçları')}<h1 style="margin-top:10px">Öğrenme Çıktısı Takibi</h1>
  <div class="row"><div style="flex:1 1 200px"><label for="tk">Şube</label>${classSel('tk')}</div><div style="width:150px"><label for="ts2">Sınıf düzeyi</label><select id="ts2"><option value="7">7. sınıf</option><option value="8">8. sınıf</option></select></div></div>
  <div class="prog" style="margin-top:16px"><i id="tp2"></i></div><p id="ti" class="small"></p><div id="tl"></div>`);
  const draw = () => {
    const key = 'takip-' + $('#tk').value, d = S.get(key, {}), us = T.units.filter(u => u.s == $('#ts2').value);
    const all = us.flatMap(u => u.oc), done = all.filter(o => d[o[0]]).length;
    $('#tp2').style.width = (done / all.length * 100) + '%'; $('#ti').textContent = `${done} / ${all.length} öğrenme çıktısı işlendi`;
    $('#tl').innerHTML = us.map(u => `<div class="card" style="margin-top:12px"><div class="row" style="justify-content:space-between"><h3 style="margin:0">${u.n}. ${esc(uname(u))}</h3><span class="tag">${u.oc.filter(o => d[o[0]]).length}/${u.oc.length}</span></div>${u.oc.map(o => `<label class="row" style="font-weight:400;gap:10px;margin:8px 0"><input type="checkbox" data-o="${o[0]}" ${d[o[0]] ? 'checked' : ''}><span><b>${o[0]}</b> ${esc(o[1])}${d[o[0]] ? ` <span class="mute small">· ${d[o[0]]}</span>` : ''}</span></label>`).join('')}</div>`).join('');
    $$('#tl input').forEach(c => c.onchange = () => { const t = new Date(); d[c.dataset.o] = c.checked ? t.toLocaleDateString('tr-TR') : undefined; if (!c.checked) delete d[c.dataset.o]; S.set(key, d); draw(); });
  };
  $('#tk').onchange = $('#ts2').onchange = draw; draw();
};

/* ---------- accounts: Firebase Authentication + Firestore ---------- */
/* Yönetici hesabı Firebase konsolunda oluşturulur; şifre kodda tutulmaz. */
/* Yönetici, Firestore'da yoneticiler/{uid} kaydı olan hesaptır (kayıt konsoldan elle açılır). */
const isAdmin = async u => { try { return (await A.fb.db.doc('yoneticiler/' + u.uid).get()).exists; } catch (e) { return false; } };
const A = { mode: 'yukleniyor', user: null, prof: null, admin: false, fb: null };
const loadJS = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
const FBV = '10.12.2';
const initAuth = async () => {
  let cfg = window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey ? window.FIREBASE_CONFIG : null;
  if (!cfg && location.protocol == 'https:' && !/claude\.ai|claudeusercontent/.test(location.host)) { try { const r = await fetch('/__/firebase/init.json'); if (r.ok) cfg = await r.json(); } catch (e) {} }
  if (!cfg) { A.mode = 'onizleme'; return; }
  /* claude.ai önizlemesi gibi dış bağlantıların kapalı olduğu yerlerde önizleme modunda kal */
  try { await fetch(`https://${cfg.authDomain}/__/firebase/init.json`, { mode: 'no-cors', cache: 'no-store' }); } catch (e) { A.mode = 'onizleme'; return; }
  try {
    for (const m of ['app', 'auth', 'firestore']) await loadJS(`https://cdn.jsdelivr.net/npm/firebase@${FBV}/firebase-${m}-compat.js`);
    const app = firebase.initializeApp(cfg); A.fb = { auth: app.auth(), db: app.firestore() }; window.TTC_FB = { db: A.fb.db, user: null };
    A.fb.auth.languageCode = 'tr';
    await new Promise(res => A.fb.auth.onAuthStateChanged(async u => {
      A.user = u; if (window.TTC_FB) window.TTC_FB.user = u; A.admin = !!u && await isAdmin(u); A.prof = null;
      if (u && !A.admin) { try { const d = await A.fb.db.doc('ogretmenler/' + u.uid).get(); A.prof = d.exists ? d.data() : A.prof; } catch (e) {} }
      A.mode = 'firebase'; navUser(); res(); route();
    }));
  } catch (e) { A.mode = 'hata'; }
};
const navUser = () => {
  const n = $('#nav'); $$('#nav .au').forEach(x => x.remove());
  if (A.mode != 'firebase' || !A.user) return;
  if (A.admin) n.insertAdjacentHTML('beforeend', '<a class="au" href="#yonetim" data-s="yonetim">Yönetim</a>');
  n.insertAdjacentHTML('beforeend', `<a class="au" href="#cikis">Çıkış (${esc(A.admin ? 'Yönetici' : (A.prof?.ad || 'Öğretmen').split(' ')[0])})</a>`);
};
const fbErr = e => ({ 'auth/invalid-credential': 'E-posta ya da şifre hatalı.', 'auth/wrong-password': 'Şifre hatalı.', 'auth/user-not-found': 'Bu e-postayla kayıtlı hesap yok.', 'auth/email-already-in-use': 'Bu e-postayla zaten bir hesap var. Giriş yapın.', 'auth/weak-password': 'Şifre en az 6 karakter olmalı.', 'auth/invalid-email': 'E-posta adresi geçersiz.', 'auth/too-many-requests': 'Çok fazla deneme yapıldı. Biraz sonra tekrar deneyin.', 'auth/network-request-failed': 'İnternet bağlantısı kurulamadı.', 'auth/popup-blocked': 'Tarayıcı Google penceresini engelledi. Açılır pencerelere izin verip tekrar deneyin.', 'auth/operation-not-allowed': 'Google ile giriş henüz açılmadı. Yönetici Firebase\'de Google sağlayıcısını açmalı.', 'auth/unauthorized-domain': 'Bu adres Firebase\'de yetkili değil.', 'auth/account-exists-with-different-credential': 'Bu e-postayla şifreli bir hesap var. E-posta ve şifreyle girin.' }[e?.code] || 'Bir sorun oluştu: ' + (e?.message || e));
R.giris = (tip) => {
  tip = tip || 'ogretmen';
  const pre = A.mode != 'firebase';
  V.innerHTML = `<section class="dash" style="grid-template-columns:minmax(0,1fr) minmax(0,440px);align-items:center">
  <div class="dl" style="align-items:center;text-align:center"><img class="lg" src="logo.webp" alt="LEVENT ŞANLI T.T ÇANTAM" width="600" height="577" style="max-width:min(460px,90vw)">
   <h1 class="sr" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">LEVENT ŞANLI T.T ÇANTAM</h1>
   <p style="max-width:34em">Üniteler, ders oyunları, öğrenci uygulamaları ve öğretmen araçları. Öğretmenler kendi hesabını oluşturup giriş yapar.</p></div>
  <div class="card" style="padding:24px">
   <div class="tabs" role="tablist"><button data-g="yonetici" class="${tip == 'yonetici' ? 'on' : ''}">Yönetici Girişi</button><button data-g="ogretmen" class="${tip == 'ogretmen' ? 'on' : ''}">Öğretmen Girişi</button><button data-g="kayit" class="${tip == 'kayit' ? 'on' : ''}">Hesap Oluştur</button></div>
   ${pre ? `<p class="out" style="margin-top:12px">Hesap sistemi Çanta'nın web sitesinde (Firebase) çalışır. Bu önizlemede giriş kapalıdır.</p><a class="btn" style="width:100%;margin-top:10px" href="#ana">Önizlemeye devam et</a>` :
   `<form id="gf" style="margin-top:6px">
   <button type="button" class="btn alt" id="gg" style="width:100%;margin:8px 0 6px;display:flex;align-items:center;justify-content:center;gap:8px"><svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>Google ile ${tip == 'yonetici' ? 'yönetici girişi' : tip == 'kayit' ? 'hesap oluştur' : 'giriş yap'}</button>
   <p class="small" style="text-align:center;margin:0 0 2px;color:var(--mute)">ya da e-posta ve şifreyle</p>
${tip == 'kayit' ? `<label for="g-ad">Ad soyad</label><input id="g-ad" required autocomplete="name"><label for="g-okul">Okul</label><input id="g-okul" required>` : ''}
   <label for="g-ep">E-posta</label><input id="g-ep" type="email" required autocomplete="email">
   <label for="g-sf">Şifre</label><input id="g-sf" type="password" required minlength="6" autocomplete="${tip == 'kayit' ? 'new-password' : 'current-password'}">
   <p id="gm" class="small" style="color:var(--bad);min-height:1.4em;margin:8px 0"></p>
   <button class="btn" id="gs" style="width:100%">${tip == 'yonetici' ? 'Yönetici olarak gir' : tip == 'kayit' ? 'Hesabımı oluştur' : 'Giriş yap'}</button>
   ${tip != 'kayit' ? '<button type="button" class="btn alt sm" id="gr" style="margin-top:10px">Şifremi unuttum</button>' : ''}</form>`}
  </div></section>`;
  $$('[data-g]').forEach(b => b.onclick = () => R.giris(b.dataset.g));
  if (pre) return;
  const m = t => $('#gm').textContent = t;
  $('#gf').onsubmit = async e => {
    e.preventDefault(); m(''); const sf = $('#g-sf').value, btn = $('#gs'); btn.disabled = true;
    try {
      if (tip == 'yonetici') {
        const c = await A.fb.auth.signInWithEmailAndPassword($('#g-ep').value.trim(), sf);
        if (!(await isAdmin(c.user))) { await A.fb.auth.signOut(); history.replaceState(null, '', '#giris-yonetici'); R.giris('yonetici'); $('#gm').textContent = 'Bu hesap yönetici değil. Öğretmen hesabıysa Öğretmen Girişi sekmesini kullanın.'; return; }
        A.admin = true; navUser();
      }
      else if (tip == 'ogretmen') await A.fb.auth.signInWithEmailAndPassword($('#g-ep').value.trim(), sf);
      else {
        const ad = $('#g-ad').value.trim(), okul = $('#g-okul').value.trim(), ep = $('#g-ep').value.trim();
        const c = await A.fb.auth.createUserWithEmailAndPassword(ep, sf);
        const prof = { ad, okul, eposta: ep, aktif: true, kayit: firebase.firestore.FieldValue.serverTimestamp() };
        await A.fb.db.doc('ogretmenler/' + c.user.uid).set(prof); A.prof = { ...prof, kayit: null }; navUser();
      }
      location.hash = 'ana'; route();
    } catch (er) { m(fbErr(er)); btn.disabled = false; }
  };
  $('#gg').onclick = async () => {
    m(''); const b = $('#gg'); b.disabled = true;
    try {
      const c = await A.fb.auth.signInWithPopup(new firebase.auth.GoogleAuthProvider()); const u = c.user;
      const adm = await isAdmin(u);
      if (tip == 'yonetici' && !adm) { await A.fb.auth.signOut(); history.replaceState(null, '', '#giris-yonetici'); R.giris('yonetici'); $('#gm').textContent = 'Bu Google hesabı yönetici değil. Öğretmen hesabıysa Öğretmen Girişi sekmesini kullanın.'; return; }
      if (adm) { A.admin = true; }
      else {
        const ref = A.fb.db.doc('ogretmenler/' + u.uid), d = await ref.get();
        if (d.exists) A.prof = d.data();
        else { const prof = { ad: u.displayName || u.email, okul: '', eposta: u.email, aktif: true, kayit: firebase.firestore.FieldValue.serverTimestamp() }; await ref.set(prof); A.prof = { ...prof, kayit: null }; }
      }
      navUser(); location.hash = 'ana'; route();
    } catch (er) { b.disabled = false; if (er && er.code == 'auth/popup-closed-by-user') return; m(fbErr(er)); }
  };
  if ($('#gr')) $('#gr').onclick = async () => { const ep = $('#g-ep').value.trim(); if (!ep) return m('Önce e-posta adresinizi yazın.'); try { await A.fb.auth.sendPasswordResetEmail(ep); toast('Şifre sıfırlama e-postası gönderildi'); } catch (er) { m(fbErr(er)); } };
};
R.cikis = () => { history.replaceState(null, '', '#giris'); if (A.fb && A.user) A.fb.auth.signOut(); else route(); };
R.yonetim = async () => {
  if (!A.admin) return R.giris('yonetici');
  V.innerHTML = band(`<h1>Yönetim paneli</h1><p class="mute">Kayıtlı öğretmen hesapları. Kapalı hesaplar Çanta'yı açamaz.</p>
   <div class="row" style="margin:10px 0 16px"><input id="ya2" placeholder="Ad, okul ya da e-posta ara" style="max-width:340px"><b id="yn2"></b></div>
   <div class="scroll"><table class="stack"><thead><tr><th>Ad soyad</th><th>Okul</th><th>E-posta</th><th>Kayıt</th><th>Durum</th></tr></thead><tbody id="yl2"><tr><td colspan="5">Yükleniyor…</td></tr></tbody></table></div>`);
  let rows = [];
  const draw = () => {
    const q = norm($('#ya2').value), list = rows.filter(r => !q.trim() || norm(`${r.d.ad} ${r.d.okul} ${r.d.eposta}`).includes(q.trim()));
    $('#yn2').textContent = `${rows.length} öğretmen · ${rows.filter(r => r.d.aktif !== false).length} aktif`;
    $('#yl2').innerHTML = list.map(r => `<tr><td><b>${esc(r.d.ad)}</b></td><td>${esc(r.d.okul)}</td><td>${esc(r.d.eposta)}</td><td>${r.d.kayit?.toDate ? esc(r.d.kayit.toDate().toLocaleDateString('tr-TR')) : ''}</td><td><button class="tool ${r.d.aktif !== false ? 'on' : ''}" data-u="${esc(r.id)}">${r.d.aktif !== false ? 'Aktif' : 'Kapalı'}</button></td></tr>`).join('') || '<tr><td colspan="5" class="mute">Henüz kayıtlı öğretmen yok.</td></tr>';
    $$('#yl2 [data-u]').forEach(b => b.onclick = async () => { const r = rows.find(x => x.id == b.dataset.u), v = r.d.aktif === false; b.disabled = true; try { await A.fb.db.doc('ogretmenler/' + r.id).update({ aktif: v }); r.d = { ...r.d, aktif: v }; draw(); } catch (e) { toast('Değiştirilemedi'); b.disabled = false; } });
  };
  try { const snap = await A.fb.db.collection('ogretmenler').orderBy('kayit', 'desc').get(); rows = snap.docs.map(d => ({ id: d.id, d: d.data() })); }
  catch (e) { if ($('#yl2')) $('#yl2').innerHTML = `<tr><td colspan="5">Liste okunamadı: ${esc(e.message)}</td></tr>`; return; }
  if (!$('#ya2')) return; $('#ya2').oninput = draw; draw();
};
/* returns true when it rendered a gate screen instead of the page */
const GATE = p => {
  if (A.mode == 'yukleniyor') { V.innerHTML = band('<h1>LEVENT ŞANLI T.T ÇANTAM</h1><p class="mute">Bağlanıyor…</p>'); return true; }
  if (A.mode != 'firebase') return false;
  if (p == 'giris' || p == 'cikis') return false;
  if (!A.user) { R.giris(p == 'yonetim' ? 'yonetici' : 'ogretmen'); return true; }
  if (!A.admin && A.prof && A.prof.aktif === false) { V.innerHTML = band('<h1>Hesabınız kapalı</h1><p>Hesabınız yönetici tarafından kapatılmış. Açılması için Levent Şanlı ile iletişime geçin.</p><a class="btn" href="#cikis">Çıkış yap</a>'); return true; }
  return false;
};

/* ---------- router ---------- */
const route = () => {
  if (R._clean) { R._clean(); R._clean = null; }
  V.oninput = V.onchange = null;
  const h = (location.hash || '#ana').slice(1), [p, a, b] = h.split('-');
  if (GATE(p)) { $$('#nav a').forEach(x => x.classList.remove('on')); return; }
  const sec = { giris: 'x', cikis: 'x', yonetim: 'yonetim', ana: 'ana', uniteler: 'unite', unite: 'unite', oyunlar: 'oyun', ogrenci: 'ogrenci', ogretmen: 'ogretmen', uygulamalarim: 'benim', eokul: 'benim', atolye8: 'benim', turnuva7: 'benim', zeka: 'benim' }[p] || (GAMES.some(g => g[0] == p) ? 'oyun' : APPS.some(g => g[0] == p) ? 'ogrenci' : 'ogretmen');
  $$('#nav a').forEach(x => x.classList.toggle('on', x.dataset.s == sec));
  if (p == 'quiz' && a == 'tahta') R.quiz(null, null, true);
  else if (R[p] && p[0] != '_') R[p](a, b); else R.ana();
  window.scrollTo(0, 0);
};
/* Uygulama olarak yüklenebilsin (PWA); claude.ai önizlemesinde kapalı */
if ('serviceWorker' in navigator && location.protocol == 'https:' && !/claude/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
addEventListener('hashchange', route); route();
initAuth().then(() => { if (A.mode != 'firebase') route(); });
}
