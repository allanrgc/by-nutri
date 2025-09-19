import type { Metadata } from 'next'
import { Sora } from 'next/font/google' 
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer' 

const sora = Sora({ 
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'] 
})

export const metadata: Metadata = {
  title: 'Nutricionista | Bya',
  description: 'Nutrição com leveza e equilíbrio',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className={`${sora.className} bg-branco-gelo text-cinza-suave flex flex-col min-h-screen`}>
        <Navbar />
        <div className="flex-grow">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  )
}