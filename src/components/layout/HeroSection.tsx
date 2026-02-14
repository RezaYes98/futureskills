'use client';

import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useState } from 'react';

interface HeroSectionProps {
  userName?: string;
  enrolledCount?: number;
  completedCount?: number;
  onSearch?: (query: string) => void;
}

export function HeroSection({
  userName = 'Budi',
  enrolledCount = 3,
  completedCount = 1,
  onSearch,
}: HeroSectionProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(searchQuery);
  };

  return (
    <section className="relative pt-8 pb-8 bg-white border-b border-neutral-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <h1 className="text-3xl font-bold text-neutral-900 mb-2">
            Jelajahi Konten
          </h1>
          
          <p className="text-neutral-600 mb-6">
            Halo, {userName}! Temukan kursus, perkuliahan live, dan event yang sesuai dengan minat Anda.
          </p>

          <form onSubmit={handleSearch} className="relative max-w-2xl">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <input
                type="text"
                placeholder="Cari kursus, topik, atau instruktur..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-12 pr-4 bg-white border border-neutral-300 rounded-lg text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:border-primary-950 focus:ring-1 focus:ring-primary-950 transition-all"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 bg-primary-950 text-white text-sm font-medium rounded hover:bg-primary-800 transition-colors"
              >
                Cari
              </button>
            </div>
          </form>

          <div className="flex items-center gap-6 mt-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-primary-100 flex items-center justify-center">
                <span className="text-sm font-bold text-primary-950">{enrolledCount}</span>
              </div>
              <div>
                <p className="text-sm font-medium text-neutral-900">Kursus Aktif</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-success-100 flex items-center justify-center">
                <span className="text-sm font-bold text-success-600">{completedCount}</span>
              </div>
              <div>
                <p className="text-sm font-medium text-neutral-900">Selesai</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}