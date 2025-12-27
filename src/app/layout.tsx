import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import './globals.css'

const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' })

export const metadata: Metadata = {
  title: 'StudyVerse AI - Your Personalized AI Tutor',
  description: 'AI-powered personalized tutor and research assistant for students and researchers',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} font-sans antialiased bg-background-dark text-gray-100`}>
        {children}
      </body>
    </html>
  )
}
