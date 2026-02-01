import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'X Diary - 你的私人時光膠囊',
  description: 'X 風格的私人日記應用，記錄你的每一天',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="zh-TW">
      <body className={inter.className}>
        <div className="min-h-screen bg-white dark:bg-x-darker">
          {children}
        </div>
      </body>
    </html>
  )
}
