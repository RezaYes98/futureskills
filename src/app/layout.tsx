import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Future Skills - Online Courses',
  description: 'Learn without limits. Build skills with courses from top universities.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-white">
        {children}
      </body>
    </html>
  );
}
