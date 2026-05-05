import './globals.css';
export const metadata = { title: 'طقس سموعة', description: 'لوحة طقس عربية احترافية' };
export default function RootLayout({children}:{children:React.ReactNode}){
  return <html lang='ar' dir='rtl'><body>{children}</body></html>;
}
