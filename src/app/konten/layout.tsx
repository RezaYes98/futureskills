import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Future Skills - Jelajahi Konten',
  description: 'Temukan kursus, perkuliahan, dan event untuk mengembangkan skill Anda',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}