import './globals.css';
import { CartProvider } from '@/lib/cart';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import BottomBar from '@/components/BottomBar';
import type { Metadata } from 'next';
export const metadata: Metadata = {
  title: 'Naturish Path — খাঁটি অর্গানিক ফুড স্টোর',
  description: 'দেশি ঘি, খাঁটি মধু, সরিষার তেল, বাদাম ও অর্গানিক খাবার — সারা দেশে হোম ডেলিভারি। ক্যাশ অন ডেলিভারি, bKash, Nagad।',
  icons: { icon: '/logo-round.svg', apple: '/logo-round.svg' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn"><head><link href="https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap" rel="stylesheet" /></head>
    <body><CartProvider><Header /><main className="min-h-screen pb-20 md:pb-0">{children}</main><Footer /><BottomBar /></CartProvider></body></html>
  );
}
