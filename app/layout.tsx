import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Free Image & Video Compressor - Reduce File Size up to 90% | Compress Online',
  description: 'Compress images (PNG, JPG, WebP) and videos (MP4) online for free. Batch processing, no sign-up, instant download. Reduce file size up to 90% without quality loss!',
  keywords: 'image compressor, video compressor, compress image online, reduce file size, optimize images, batch compression, free compressor, webp converter',
  openGraph: {
    title: 'Free Image & Video Compressor - Reduce File Size Online',
    description: 'Compress images and videos up to 90% without quality loss. Batch processing, instant download, no sign-up!',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
