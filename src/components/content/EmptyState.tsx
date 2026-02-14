'use client';

import { SearchX, BookOpen, FilterX } from 'lucide-react';

interface EmptyStateProps {
  type: 'default' | 'search' | 'filter';
  searchQuery?: string;
}

export function EmptyState({ type, searchQuery }: EmptyStateProps) {
  const configs = {
    default: {
      icon: BookOpen,
      title: 'Belum Ada Konten',
      description: 'Saat ini belum ada konten yang tersedia. Silakan kembali lagi nanti.',
    },
    search: {
      icon: SearchX,
      title: 'Tidak Ditemukan',
      description: searchQuery
        ? `Tidak ada hasil untuk "${searchQuery}". Coba kata kunci lain.`
        : 'Tidak ada hasil yang sesuai dengan pencarian Anda.',
    },
    filter: {
      icon: FilterX,
      title: 'Tidak Ada Hasil Filter',
      description: 'Tidak ada konten yang sesuai dengan filter yang dipilih. Coba ubah filter Anda.',
    },
  };

  const config = configs[type];
  const Icon = config.icon;

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="w-24 h-24 rounded-full bg-primary-50 flex items-center justify-center mb-6">
        <Icon className="w-12 h-12 text-primary-300" />
      </div>
      <h3 className="text-xl font-semibold text-neutral-900 mb-2">{config.title}</h3>
      <p className="text-neutral-600 max-w-md">{config.description}</p>
    </div>
  );
}