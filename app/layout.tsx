import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PeerShare - Secure P2P Rental Marketplace',
  description: 'Rent Anything. Locally. Securely.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}

