'use client';

import { ContentItem } from '@/types/content';
import { ContentCard } from './ContentCard';
import { Sparkles, ChevronRight } from 'lucide-react';
import Link from 'next/link';

interface RecommendationSectionProps {
  items: ContentItem[];
  userInterests: string[];
}

export function RecommendationSection({ items, userInterests }: RecommendationSectionProps) {
  if (items.length === 0) return null;

  return (
    <div className="bg-gradient-to-br from-[#F0F9FF] via-white to-[#FEF3C7] border-b border-gray-100">
      <div className="px-6 py-10">
        {/* Section Header */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="p-1.5 bg-[#0056D2]/10 rounded-lg">
                <Sparkles className="w-4 h-4 text-[#0056D2]" />
              </div>
              <span className="text-sm font-semibold text-[#0056D2]">Personalized For You</span>
            </div>
            <h2 className="text-2xl font-bold text-gray-900">Rekomendasi Untuk Anda</h2>
            <p className="text-gray-500 mt-1">
              Berdasarkan minat Anda: {userInterests.join(', ')}
            </p>
          </div>
          <Link 
            href="/konten?personalized=true"
            className="flex items-center gap-1 px-4 py-2 text-[#0056D2] font-medium bg-[#0056D2]/5 rounded-xl hover:bg-[#0056D2]/10 transition-colors"
          >
            Lihat Semua
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Horizontal Scroll */}
        <div className="flex gap-5 overflow-x-auto pb-4 -mx-6 px-6 scrollbar-hide snap-x snap-mandatory">
          {items.map((item, index) => (
            <div 
              key={item.id} 
              className="flex-shrink-0 w-[320px] snap-start"
            >
              <ContentCard content={item} index={index} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
