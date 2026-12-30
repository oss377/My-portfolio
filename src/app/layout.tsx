import './globals.css';
import type { Metadata } from 'next';
import Navbar from '../../components/Navbar';
import Footer from '../../components/footer';
import MotionProvider from '../../components/MotionProvider';
import { LanguageProvider } from '@/context/LanguageContext';
import { ThemeProvider } from '@/context/ThemeContext';
import { ReactNode } from 'react';

export const metadata: Metadata = {
  title: {
    default: 'Aweke Adisie — Web & Mobile Developer',
    template: '%s | Aweke Adisie',
  },
  description:
    'Portfolio of Aweke Adisie — web and mobile app developer crafting innovative digital experiences with Next.js, React Native and modern technologies.',
  keywords: [
    'Aweke Adisie',
    'Portfolio',
    'Web Developer',
    'Mobile Developer',
    'React Native',
    'Next.js',
    'Ethiopia',
  ],
  authors: [{ name: 'Aweke Adisie' }],
  openGraph: {
    title: 'Aweke Adisie — Web & Mobile Developer',
    description:
      'Web and mobile app developer crafting innovative digital experiences with modern technologies.',
    type: 'website',
  },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600&family=Noto+Serif+Ethiopic:wght@400;600;700&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&family=Sora:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen font-sans antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <MotionProvider>
              <Navbar />
              <main className="flex-1">{children}</main>
              <Footer />
            </MotionProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
