# jikri.learn - Platform Pembelajaran Bahasa Jepang

Platform pembelajaran bahasa Jepang yang lengkap dan interaktif dibangun dengan Next.js.

## 🎌 Fitur

### Modul Pembelajaran:
- **Hiragana (あいうえお)** - 46 karakter dengan grid interaktif dan romaji
- **Katakana (アイウエオ)** - 46 karakter dengan grid interaktif
- **Kanji (漢字)** - 16 kanji dengan arti, onyomi, kunyomi, dan contoh
- **Tata Bahasa (文法)** - 6 pola grammar dengan penjelasan lengkap
- **Kosakata (語彙)** - Kategori Salam, Angka, Warna, dan Makanan

### Fitur Interaktif:
- ✅ Sistem Kuis dengan feedback langsung
- ✅ Latihan Menulis dengan Canvas
- ✅ Progress Tracking otomatis (localStorage)
- ✅ Sistem Pencapaian/Achievements

## 🚀 Cara Menjalankan

### Prerequisites
- Node.js (v18 atau lebih baru)
- Yarn package manager

### Instalasi

1. Extract file zip ini
2. Buka terminal di folder project
3. Install dependencies:
```bash
yarn install
```

4. Jalankan development server:
```bash
yarn dev
```

5. Buka browser dan akses: `http://localhost:3000`

## 📦 Teknologi

- **Next.js 14** - React framework dengan SSR/CSR
- **Shadcn/ui** - Component library
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

## 📁 Struktur Project

```
/app
├── app/
│   ├── page.js          # Main page dengan semua fitur
│   ├── layout.js        # Layout dan metadata
│   ├── globals.css      # Global styles
│   └── api/             # API routes
├── components/          # UI components (shadcn)
├── lib/                 # Utilities
├── package.json         # Dependencies
└── tailwind.config.js   # Tailwind configuration
```

## 🎨 Fitur Detail

### Progress Tracking
Progress pembelajaran disimpan otomatis di browser menggunakan localStorage.

### Quiz System
- Quiz interaktif untuk Hiragana, Katakana, dan Kanji
- Feedback langsung dengan jawaban benar/salah
- Score tracking

### Writing Practice
Canvas interaktif untuk latihan menulis karakter Jepang.

## 📄 License

© 2025 jikri.learn - Platform Pembelajaran Bahasa Jepang

## 🤝 Support

Untuk pertanyaan dan dukungan, silakan hubungi developer.
