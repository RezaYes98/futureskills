'use client';

import { motion } from 'framer-motion';
import { ContentType } from '@/types/content';
import { cn, getContentTypeLabel } from '@/lib/utils';

interface TypeTabsProps {
  activeType: ContentType;
  onTypeChange: (type: ContentType) => void;
  counts?: Record<ContentType, number>;
}

const tabs: ContentType[] = ['all', 'perkuliahan', 'kelas', 'event'];

export function TypeTabs({ activeType, onTypeChange, counts }: TypeTabsProps) {
  return (
    <div className="sticky top-[72px] z-40 bg-background/95 backdrop-blur-sm border-b border-neutral-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 py-4 overflow-x-auto scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
          {tabs.map((type) => (
            <button
              key={type}
              onClick={() => onTypeChange(type)}
              className={cn(
                'relative flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-200',
                activeType === type
                  ? 'text-white'
                  : 'text-neutral-600 hover:text-primary-700 hover:bg-primary-50'
              )}
            >
              {activeType === type && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-primary-800 rounded-full shadow-md"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {getContentTypeLabel(type)}
                {counts && counts[type] > 0 && (
                  <span className={cn(
                    'text-xs px-1.5 py-0.5 rounded-full',
                    activeType === type ? 'bg-white/20' : 'bg-neutral-100 text-neutral-500'
                  )}>
                    {counts[type]}
                  </span>
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}