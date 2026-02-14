'use client';

import { motion } from 'framer-motion';
import { ContentItem } from '@/types/content';
import { ContentCard } from './ContentCard';
import { ContentCardSkeleton } from './ContentCardSkeleton';
import { EmptyState } from './EmptyState';
import { BookOpen, SearchX } from 'lucide-react';

interface ContentGridProps {
  items: ContentItem[];
  isLoading?: boolean;
  emptyStateType?: 'default' | 'search' | 'filter';
  searchQuery?: string;
}

export function ContentGrid({
  items,
  isLoading = false,
  emptyStateType = 'default',
  searchQuery = '',
}: ContentGridProps) {
  if (isLoading) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, index) => (
            <ContentCardSkeleton key={index} />
          ))}
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <EmptyState
          type={emptyStateType}
          searchQuery={searchQuery}
        />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {items.map((item, index) => (
          <ContentCard
            key={item.id}
            content={item}
            index={index}
          />
        ))}
      </div>

      {items.length >= 20 && (
        <div className="flex justify-center mt-12">
          <button className="px-6 py-3 bg-card border border-neutral-200 rounded-full text-sm font-medium text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50 transition-all">
            Muat Lebih Banyak
          </button>
        </div>
      )}
    </motion.div>
  );
}

export function RecommendationGrid({
  items,
  title,
  subtitle,
}: {
  items: ContentItem[];
  title: string;
  subtitle?: string;
}) {
  if (items.length === 0) return null;

  return (
    <section className="border-b border-neutral-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-primary-900">{title}</h2>
          {subtitle && (
            <p className="mt-1 text-neutral-600">{subtitle}</p>
          )}
        </div>

        <div className="flex gap-5 overflow-x-auto pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide snap-x snap-mandatory">
          {items.map((item, index) => (
            <div key={item.id} className="snap-start">
              <ContentCard
                content={item}
                index={index}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}