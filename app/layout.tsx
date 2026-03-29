import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import WhatsAppButton from '@/components/WhatsAppButton'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Down South Travel & Tours | Sri Lanka #1 Travel Experience',
  description: 'Explore Sri Lanka with Down South Travel & Tours. Yala Safari, Udawalawa Safari, island-wide tours and 15+ vehicles. Book instantly via WhatsApp.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        {children}
        <WhatsAppButton />
      </body>
    </html>
  )
}