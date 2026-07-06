import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://shotpal.com'),
  title: 'ShotPal — GLP-1 Shot Tracker for Ozempic, Wegovy, Zepbound & Mounjaro',
  description:
    'Track weekly GLP-1 shots, rotate injection sites, log weight and side effects, and watch your progress with photo time-lapses. Free on iOS.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site">
          <div className="container">
            <Link href="/" className="logo">💉 ShotPal</Link>
            <nav>
              <Link href="/#features" style={{ color: '#fff', marginRight: 20 }}>Features</Link>
              <Link href="/#guides" style={{ color: '#fff' }}>Guides</Link>
            </nav>
          </div>
        </header>
        {children}
        <footer>
          <div className="container">
            <p style={{ marginBottom: 12 }}>
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/disclaimer">Medical Disclaimer</Link>
            </p>
            <p>ShotPal is a tracking tool, not medical advice. Not affiliated with Novo Nordisk or Eli Lilly.</p>
            <p>© {new Date().getFullYear()} ShotPal</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
