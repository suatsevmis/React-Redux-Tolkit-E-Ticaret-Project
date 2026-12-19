# 🛒 React & Redux Toolkit E-Ticaret Uygulaması

Modern web teknolojileri kullanılarak geliştirilmiş; dinamik ürün listeleme, kategori filtreleme, sayfalama, canlı arama, favori sistemi ve sepet yönetimine sahip tam kapsamlı bir e-ticaret arayüzü projesidir.

---

## 🛠️ Kullanılan Teknolojiler

![React](https://shields.io)
![Redux Toolkit](https://shields.io)
![Tailwind CSS](https://shields.io)
![React Router](https://shields.io)
![Vite](https://shields.io)

- **React & Vite:** Hızlı geliştirme ortamı ve bileşen tabanlı mimari
- **Redux Toolkit (`createSlice` & `createAsyncThunk`):** Global state ve asenkron API yönetimi
- **React Router DOM:** Dinamik sayfa yönlendirmeleri (`/`, `/products/:id`, `/cart`, `/search/:keyword`)
- **Tailwind CSS:** Modern, esnek ve duyarlı (responsive) arayüz tasarımı
- **React Slick & React Paginate:** Ana sayfa vitrin slider'ı ve sayfalama bileşenleri
- **React Icons:** Arayüz ikon seti
- **LocalStorage API:** Sepet ve favori verilerinin kalıcı olarak saklanması
- **FakeStoreAPI:** Ürün ve kategori veri kaynağı

---

## 📂 Proje Klasör Şeması

```text
React-Redux-Toolkit-E-ticaret/
├── src/
│   ├── component/
│   │   ├── cart/          # Sepet ürün kartları (CartComp)
│   │   ├── detail/        # Ürün detay bileşenleri (DetailComp)
│   │   ├── home/          # Ana sayfa bileşenleri (Slider, Category, Products, Sorting)
│   │   └── Navbar/        # Üst menü (NavbarLeft, NavbarRight)
│   ├── containers/        # Sayfa kapsayıcı düzeni (PageContainer)
│   ├── pages/             # Ana sayfalar (Home, Detail, Cart, Search)
│   ├── redux/             # Store ve Slice yapıları (ProductSlice, cartSlice, categorySlice)
│   ├── utils/             # Sabitler ve durum tanımları (status.js)
│   ├── App.jsx            # Rota (Route) yapılandırması
│   └── main.jsx           # Uygulama giriş noktası ve Provider
├── index.html
├── package.json
└── README.md
```

---

## 🔄 Uygulama Akış Şeması

```text
[ FakeStoreAPI ] ──(createAsyncThunk)──> [ Redux Store ]
                                               │
                 ┌─────────────────────────────┼─────────────────────────────┐
                 ▼                             ▼                             ▼
        [ Ana Sayfa (Home) ]         [ Arama (Search) ]           [ Sepet  ]
        • Kategori Filtreleme        • Kelime Bazlı Filtre        • Adet & Tutar Hesabı
        • Sıralama & Sayfalama       • Anlık Sonuç Listesi        • LocalStorage Kaydı
```

---

