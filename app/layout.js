import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'jikri.learn - Belajar Bahasa Jepang',
  description: 'Platform pembelajaran bahasa Jepang lengkap dan interaktif dengan Hiragana, Katakana, Kanji, Tata Bahasa, dan Kosakata',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className={inter.className}>{children}</body>
    </html>
  )
}