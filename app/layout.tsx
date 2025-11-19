import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'
import { CartProvider } from '@/components/cart-context'

export const metadata: Metadata = {
  title: 'SneakPeak - Pre-loved sneakers marketplace',
  description: 'Buy and sell pre-loved sneakers with ease on SneakPeak, your trusted marketplace for authentic kicks.',
  generator: 'NEXT EDGE DEVELOPERS',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <CartProvider>
          {children}
        </CartProvider>
        <Analytics />
      </body>
    </html>
  )
}
