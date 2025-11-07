import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Cách Mạng Tháng Tám 1945 - Trải Nghiệm Lịch Sử',
  description: 'Trải nghiệm tương tác về Cách mạng Tháng Tám - cuộc khởi nghĩa giành độc lập vĩ đại của dân tộc Việt Nam năm 1945',
  icons: {
    icon: '/placeholder-logo.svg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
