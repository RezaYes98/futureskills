'use client';

import { useState, useEffect } from 'react';
import { Search, Bell, User, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

interface NavbarProps {
  onSearch?: (query: string) => void;
  searchQuery?: string;
}

export function Navbar({ onSearch, searchQuery = '' }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch?.(localSearchQuery);
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-background/90 backdrop-blur-xl border-b border-neutral-200 shadow-sm'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[72px]">
          <div className="flex items-center gap-8">
            <a href="/" className="flex items-center gap-2">
              <span className="font-display text-2xl text-primary-900">
                Future Skills
              </span>
            </a>

            <form
              onSubmit={handleSearchSubmit}
              className="hidden md:block relative"
            >
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Cari kursus, topik, atau instruktur..."
                  value={localSearchQuery}
                  onChange={(e) => setLocalSearchQuery(e.target.value)}
                  className="w-[400px] lg:w-[480px] h-12 pl-12 pr-4 bg-card border border-neutral-200 rounded-full text-sm placeholder:text-neutral-400 focus:outline-none focus:border-accent-500 focus:ring-4 focus:ring-accent-100 transition-all"
                />
              </div>
            </form>
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-neutral-600 hover:text-primary-800 transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-accent-500 rounded-full" />
            </button>

            <div className="hidden sm:flex items-center gap-3 pl-4 border-l border-neutral-200">
              <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                <User className="w-5 h-5 text-primary-700" />
              </div>
              <div className="hidden lg:block">
                <p className="text-sm font-semibold text-neutral-900">Budi Santoso</p>
                <p className="text-xs text-neutral-500">ITB - Computer Science</p>
              </div>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-neutral-600"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-card border-t border-neutral-200 shadow-lg"
          >
            <div className="px-4 py-4 space-y-4">
              <form onSubmit={handleSearchSubmit}>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
                  <input
                    type="text"
                    placeholder="Cari kursus..."
                    value={localSearchQuery}
                    onChange={(e) => setLocalSearchQuery(e.target.value)}
                    className="w-full h-12 pl-12 pr-4 bg-neutral-50 border border-neutral-200 rounded-full text-sm"
                  />
                </div>
              </form>

              <div className="flex items-center gap-3 py-2">
                <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center">
                  <User className="w-5 h-5 text-primary-700" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-900">Budi Santoso</p>
                  <p className="text-xs text-neutral-500">ITB - Computer Science</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}