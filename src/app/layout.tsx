import type { Metadata } from 'next'
import Navbar from '@/components/Navbar'
import './globals.css'

export const metadata: Metadata = {
  title: 'Airbnb Clone',
  description: 'Clon funcional de Airbnb con Next.js y Tailwind CSS',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className="bg-white text-neutral-900">
        <Navbar />
        {children}
      </body>
    </html>
  )
}
