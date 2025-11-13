import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Farewell - Pixar Style Animation',
  description: 'A touching farewell scene between a child and a parrot',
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
