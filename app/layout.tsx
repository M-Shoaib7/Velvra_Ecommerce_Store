import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from 'next-themes';
import { Toaster } from 'react-hot-toast';
import { UIProvider } from '@/lib/store';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import AnnouncementBar from '@/components/layout/AnnouncementBar';
import CartDrawer from '@/components/cart/CartDrawer';
import SearchOverlay from '@/components/layout/SearchOverlay';

export const metadata: Metadata = {
  title: { default: 'Velvra — Wear Your Story', template: '%s | Velvra' },
  description: "Pakistan's most curated luxury fashion destination. Shop women's, men's, kids and accessories from 500+ premium brands.",
  keywords: ['luxury fashion', 'Pakistan fashion', 'Khaadi', 'Sana Safinaz', 'Gul Ahmed', 'online shopping'],
  openGraph: {
    title: 'Velvra — Wear Your Story',
    description: "Pakistan's most curated luxury fashion destination.",
    type: 'website',
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&h=630&fit=crop'],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,700&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="min-h-screen bg-[#080808] text-[#FAF7F2] antialiased" suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <UIProvider>
            <AnnouncementBar />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <CartDrawer />
            <SearchOverlay />
            <Toaster
              position="top-right"
              toastOptions={{
                style: { background: '#1A1A1A', color: '#FAF7F2', border: '1px solid #C9A84C', fontFamily: 'Inter, sans-serif' },
                success: { iconTheme: { primary: '#C9A84C', secondary: '#080808' } },
              }}
            />
          </UIProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
