# 💰 Bill Gates'in Parasını Harca

> Bill Gates'in 100 milyar dolarını hayali ürünlerle harcayın! Modern, responsive ve eğlenceli bir React uygulaması.


🏠 Ana Sayfa: Ürün kartları ve bakiye gösterimi
🛒 Sepet: Satın alınan ürünlerin detaylı listesi
📱 Mobil: Responsive tasarım


## ✨ Özellikler

### 🎨 Tasarım
- **Dark Theme** - Modern koyu tema
- **Glassmorphism** - Cam efektli kartlar
- **Pure CSS** - Tailwind kullanmadan, tamamen normal CSS
- **Responsive Design** - Tüm cihazlarda mükemmel görünüm
- **Smooth Animations** - Akıcı geçişler ve animasyonlar
- **Custom Scrollbar** - Özel tasarlanmış kaydırma çubuğu

### 🚀 İşlevsellik
- ✅ $100,000,000,000 başlangıç bakiyesi
- ✅ 39 farklı ürün (Big Mac'ten NBA takımına)
- ✅ Anlık bakiye güncellemesi
- ✅ Ürün satın alma/satma işlemleri
- ✅ Dinamik buton durumları (aktif/pasif)
- ✅ Alışveriş sepeti özeti
- ✅ İstatistikler (harcanan miktar, yüzde)
- ✅ Kategori bazlı ürün renkleri

### 🎯 Gereksinimler (Ödev)
- [x] Hayali ürünler fiyatlarıyla listeleniyor
- [x] $100,000,000,000 başlangıç bakiyesi tanımlı
- [x] Satın alma ile bakiye azalıyor
- [x] Satış ile bakiye artıyor
- [x] Hiç alınmamış üründe "Sell" butonu pasif
- [x] Bakiyeden yüksek fiyatlı üründe "Buy" butonu pasif
- [x] Satın alınan ürünler adet ve toplam bedel ile listeleniyor

## 🛠️ Teknolojiler

- **React 18.2** - UI Framework
- **Vite 4.4** - Build Tool
- **Lucide React** - İkon kütüphanesi
- **Pure CSS** - Styling (CSS Variables, Grid, Flexbox, Animations)
- **JavaScript ES6+** - Modern JavaScript

## 📦 Kurulum

### Gereksinimler
- Node.js v16.0 veya üzeri
- npm v7.0 veya üzeri

### Adım Adım Kurulum

```bash
# 1. Proje klasörünü oluşturun
mkdir bill-gates-spend
cd bill-gates-spend

# 2. Vite ile React projesi oluşturun
npm create vite@latest . -- --template react

# 3. Bağımlılıkları yükleyin
npm install

# 4. İkon kütüphanesini yükleyin
npm install lucide-react

# 5. Klasör yapısını oluşturun
mkdir src/components
mkdir src/data

# 6. Dosyaları kopyalayın (proje dosyalarını)

# 7. Development server'ı başlatın
npm run dev
```

Tarayıcınızda otomatik olarak **http://localhost:5173/** açılacaktır.

## 📁 Proje Yapısı

```
bill-gates-spend/
│
├── public/                      # Statik dosyalar
│
├── src/
│   ├── components/              # React componentleri
│   │   ├── Header.jsx          # Üst başlık ve bakiye gösterimi
│   │   ├── Header.css          # Header stilleri
│   │   ├── ProductCard.jsx     # Ürün kartı componenti
│   │   ├── ProductCard.css     # ProductCard stilleri
│   │   ├── Receipt.jsx         # Alışveriş sepeti
│   │   └── Receipt.css         # Receipt stilleri
│   │
│   ├── data/
│   │   └── products.js         # Ürün verileri (39 ürün)
│   │
│   ├── App.jsx                 # Ana uygulama componenti
│   ├── App.css                 # Ana uygulama stilleri
│   ├── index.css               # Global stiller + CSS Variables
│   └── main.jsx                # React giriş noktası
│
├── index.html                   # HTML şablonu
├── package.json                 # Proje bağımlılıkları
├── vite.config.js              # Vite yapılandırması
├── .gitignore                  # Git ignore dosyası
└── README.md                   # Bu dosya
```

## 🎮 Kullanım

### Temel Kullanım

1. **Ürün Satın Alma**: Yeşil "Al" butonuna tıklayın
2. **Ürün Satma**: Kırmızı "Sat" butonuna tıklayın
3. **Bakiye Takibi**: Üst kısımda anlık bakiyenizi görün
4. **Sepet İnceleme**: Sayfa altında satın aldığınız ürünleri görün

### Buton Durumları

- **Buy Butonu Pasif**: Bakiyeniz ürün fiyatından düşükse
- **Sell Butonu Pasif**: Üründen hiç satın almadıysanız
- **Buy Butonu Aktif**: Yeşil, hover efektli
- **Sell Butonu Aktif**: Kırmızı, hover efektli

## 🎨 Özelleştirme

### Renk Temasını Değiştirme

`src/index.css` dosyasını açın ve CSS variables'ı değiştirin:

```css
:root {
  /* Ana Renkler */
  --primary: #667eea;        /* Mor */
  --secondary: #764ba2;      /* Koyu mor */
  --accent: #10b981;         /* Yeşil */
  --danger: #ef4444;         /* Kırmızı */
  
  /* Arka Plan */
  --bg-primary: #0f172a;     /* Koyu lacivert */
  --bg-secondary: #1e293b;   /* Orta ton */
  
  /* Metin */
  --text-primary: #ffffff;   /* Beyaz */
  --text-secondary: #cbd5e1; /* Açık gri */
}
```

### Ürün Ekleme

`src/data/products.js` dosyasını düzenleyin:

```javascript
{
  id: 40,                    // Benzersiz ID
  name: 'Yeni Ürün',        // Ürün adı
  price: 1000000,           // Fiyat
  image: '🎁',              // Emoji ikonu
  category: 'luxury'        // Kategori (renge etki eder)
}
```

### Kategori Rengi Ekleme

`src/components/ProductCard.css` dosyasına yeni kategori rengi ekleyin:

```css
.product-image.yeni-kategori {
  background: linear-gradient(135deg, #renk1 0%, #renk2 100%);
}
```

### Başlangıç Bakiyesi Değiştirme

`src/App.jsx` dosyasında:

```javascript
const INITIAL_BALANCE = 500000000000; // $500 milyar
```

## 🎯 Kategoriler ve Renkleri

| Kategori | Renk Paleti | Ürün Sayısı |
|----------|-------------|-------------|
| 🍔 Food | Orange → Red | 3 |
| 👕 Fashion | Pink → Purple | 2 |
| 🎮 Entertainment | Blue → Cyan | 3 |
| 📚 Education | Green → Emerald | 1 |
| 💻 Tech | Indigo → Blue | 5 |
| 🚗 Vehicle | Slate → Zinc | 8 |
| 🐾 Pet | Yellow → Orange | 2 |
| 💎 Luxury | Purple → Pink | 3 |
| 🏠 Real Estate | Teal → Green | 3 |
| 📊 Investment | Yellow → Amber | 1 |
| 💼 Business | Emerald → Teal | 3 |
| 🎖️ Military | Gray → Slate | 2 |
| 🎨 Art | Rose → Pink | 1 |

## 📱 Responsive Tasarım

Uygulama tüm cihazlarda mükemmel çalışır:

| Cihaz | Ekran Genişliği | Sütun Sayısı |
|-------|----------------|--------------|
| 📱 Mobil | 0 - 640px | 1 sütun |
| 📱 Tablet | 640px - 768px | 2 sütun |
| 💻 Laptop | 768px - 1024px | 3 sütun |
| 🖥️ Desktop | 1024px+ | 4 sütun |

## 🚀 Komutlar

```bash
# Development server başlat
npm run dev

# Production build al
npm run build

# Build'i önizle
npm run preview

# Kod kalitesi kontrolü
npm run lint
```

## 🎨 CSS Mimarisi

### CSS Variables
Merkezi değişken yönetimi ile kolay özelleştirme.

### Component-Based CSS
Her component kendi CSS dosyasına sahip, modüler yapı.

### Modern CSS Teknikleri
- CSS Grid & Flexbox (Layout)
- CSS Animations & Keyframes (Animasyonlar)
- CSS Variables (Özelleştirme)
- Media Queries (Responsive)
- Backdrop Filter (Glassmorphism)
- Custom Scrollbar
- Pseudo-classes (:hover, :disabled)

### Animasyonlar

```css
/* Yüzen hareket */
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

/* Yukarı kayma */
@keyframes slideUp {
  from { transform: translateY(20px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

/* Büyüme efekti */
@keyframes scaleIn {
  from { transform: scale(0.9); opacity: 0; }
  to { transform: scale(1); opacity: 1; }
}
```

## 🐛 Hata Giderme

### Port 5173 zaten kullanımda

```bash
# Başka bir port kullan
npm run dev -- --port 3000
```

### CSS stilleri yüklenmiyor

Her component dosyasında CSS import'u kontrol edin:
```javascript
import './ComponentName.css';
```

### Bağımlılık hataları

```bash
# node_modules'u temizle ve yeniden yükle
rm -rf node_modules package-lock.json
npm install
```

### Tarayıcıda beyaz ekran

1. Console'u açın (F12)
2. Hata mesajlarını kontrol edin
3. Tüm dosyaların doğru konumda olduğundan emin olun

## 📈 Performans İpuçları

1. **Production Build**: `npm run build` ile optimize edilmiş build alın
2. **Lazy Loading**: Büyük componentler için React.lazy kullanın
3. **Memoization**: Pahalı hesaplamalar için useMemo kullanın
4. **Image Optimization**: Emoji yerine optimize edilmiş görseller

## 🚢 Deployment (Yayınlama)

### Vercel (Önerilen)

```bash
npm install -g vercel
vercel
```

### Netlify

1. `npm run build` komutu ile build alın
2. [netlify.com](https://netlify.com) adresine gidin
3. `dist/` klasörünü sürükle-bırak yapın


## 🧪 Test Senaryoları

### Manuel Test Listesi

- [ ] Sayfa yüklendiğinde bakiye görünüyor mu?
- [ ] Buy butonuna tıklanınca bakiye azalıyor mu?
- [ ] Sell butonuna tıklanınca bakiye artıyor mu?
- [ ] Ürün alınmadığında Sell butonu pasif mi?
- [ ] Bakiye yetersiz olunca Buy butonu pasif mi?
- [ ] Sepet alanında ürünler görünüyor mu?
- [ ] Toplam harcama doğru hesaplanıyor mu?
- [ ] Responsive tasarım mobilde çalışıyor mu?
- [ ] Animasyonlar düzgün çalışıyor mu?
- [ ] Hover efektleri aktif mi?

## 🤝 Katkıda Bulunma

Katkılarınızı bekliyoruz! Pull request göndermekten çekinmeyin.

### Katkı Adımları

1. Projeyi fork edin
2. Feature branch oluşturun (`git checkout -b feature/YeniOzellik`)
3. Değişikliklerinizi commit edin (`git commit -m 'Yeni özellik eklendi'`)
4. Branch'inizi push edin (`git push origin feature/YeniOzellik`)
5. Pull Request oluşturun

## 📝 Lisans

Bu proje Patika+ Fronted eğitii kapsamında yapılmıştır.


**⭐ Projeyi beğendiyseniz yıldız vermeyi unutmayın! ⭐**

