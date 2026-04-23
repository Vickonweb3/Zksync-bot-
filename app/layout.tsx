import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Cyberpunk 3D Proof of Work',
  description: 'High-performance interactive futuristic showcase'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
