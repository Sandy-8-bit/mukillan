import type { Metadata } from 'next';
import { Poppins, Inter, Caveat } from 'next/font/google';
import './globals.css';
const poppins = Poppins({ subsets: ['latin'], weight: ['600','700'], variable: '--font-poppins', display: 'swap' });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const caveat = Caveat({ subsets: ['latin'], variable: '--font-caveat', display: 'swap' });
export const metadata: Metadata = { title: 'Mukillan G — Digital Marketer & Graphic Designer', description: 'The portfolio of Mukillan G, a digital marketer and graphic designer based in Coimbatore, India.', openGraph: { title: 'Mukillan G — Digital Marketer & Graphic Designer', description: 'Creative work backed by numbers.' } };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en" suppressHydrationWarning><body className={`${poppins.variable} ${inter.variable} ${caveat.variable}`}><script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({'@context':'https://schema.org','@type':'Person',name:'Mukillan G',jobTitle:'Digital Marketer and Graphic Designer',address:{'@type':'PostalAddress',addressLocality:'Coimbatore',addressCountry:'IN'},email:'mailto:mukillan.g123@gmail.com'})}} />{children}</body></html>; }
