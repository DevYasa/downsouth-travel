import type { Metadata } from 'next'
import { Spinnaker, Open_Sans } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import WhatsAppButton from '@/components/WhatsAppButton'
import Footer from '@/components/Footer'

const spinnaker = Spinnaker({
  subsets: ['latin'],
  variable: '--font-spinnaker',
  weight: ['400'],
  display: 'swap',
})

const openSans = Open_Sans({
  subsets: ['latin'],
  variable: '--font-open-sans',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
})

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
      <body className={`${spinnaker.variable} ${openSans.variable}`}>
        <Navbar />
        {children}
        <WhatsAppButton />
        <Footer />
      </body>
    </html>
  )
}