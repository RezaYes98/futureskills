'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, ChevronDown, SlidersHorizontal } from 'lucide-react';
import { FilterState, SORT_OPTIONS } from '@/types/content';
import { cn } from '@/lib/utils';

interface FilterBarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  totalResults: number;
}

const CATEGORIES = [
  'Digital Marketing',
  'Data Science',
  'UI/UX Design',
  'Programming',
  'Business',
  'Leadership',
  'Finance',
  'Entrepreneurship',
];

export function FilterBar({ filters, onFilterChange, totalResults }: FilterBarProps) {
  const [showMoreFilters, setShowMoreFilters] = useState(false);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const activeFiltersCount = [
    filters.freeOnly,
    filters.openOnly,
    filters.learningMethod !== null,
    filters.categories.length > 0,
    filters.dateRange.start !== null || filters.dateRange.end !== null,
  ].filter(Boolean).length;

  const updateFilter = <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
    onFilterChange({ ...filters, [key]: value });
  };

  const toggleCategory = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    updateFilter('categories', newCategories);
  };

  return (
    <div className="border-b border-neutral-200">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-4">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            <div className="flex items-center gap-3 flex-wrap">
              <button
                onClick={() => updateFilter('freeOnly', !filters.freeOnly)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200',
                  filters.freeOnly
                    ? 'bg-primary-800 text-white shadow-md'
                    : 'bg-card border border-neutral-200 text-neutral-700 hover:border-neutral-300'
                )}
              >
                <span className="w-2 h-2 rounded-full bg-success-500" />
                Hanya Kelas Gratis
              </button>

              <button
                onClick={() => updateFilter('openOnly', !filters.openOnly)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200',
                  filters.openOnly
                    ? 'bg-primary-800 text-white shadow-md'
                    : 'bg-card border border-neutral-200 text-neutral-700 hover:border-neutral-300'
                )}
              >
                <span className="w-2 h-2 rounded-full bg-accent-500 animate-pulse" />
                Pendaftaran Dibuka
              </button>

              <button
                onClick={() => setShowMoreFilters(!showMoreFilters)}
                className={cn(
                  'flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200',
                  activeFiltersCount > 0
                    ? 'bg-accent-50 border border-accent-200 text-accent-600'
                    : 'bg-card border border-neutral-200 text-neutral-700 hover:border-neutral-300'
                )}
              >
                <SlidersHorizontal className="w-4 h-4" />
                Filter Lainnya
                {activeFiltersCount > 0 && (
                  <span className="ml-1 px-1.5 py-0.5 bg-accent-500 text-white text-xs rounded-full">
                    {activeFiltersCount}
                  </span>
                )}
                <ChevronDown className={cn('w-4 h-4 transition-transform', showMoreFilters && 'rotate-180')} />
              </button>
            </div>

            <div className="flex items-center justify-between lg:justify-end gap-4 lg:ml-auto">
              <span className="text-sm text-neutral-500">
                Menampilkan <span className="font-semibold text-neutral-900">{totalResults}</span> konten
              </span>

              <div className="relative">
                <select
                  value={filters.sortBy}
                  onChange={(e) => updateFilter('sortBy', e.target.value as FilterState['sortBy'])}
                  className="appearance-none bg-card border border-neutral-200 rounded-lg px-4 py-2.5 pr-10 text-sm text-neutral-700 focus:outline-none focus:border-accent-500 focus:ring-2 focus:ring-accent-100 cursor-pointer"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      Urutkan: {option.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400 pointer-events-none" />
              </div>
            </div>
          </div>

          <AnimatePresence>
            {showMoreFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="pt-4 mt-4 border-t border-neutral-100">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <h4 className="text-sm font-semibold text-neutral-900 mb-3">Metode Pembelajaran</h4>
                      <div className="flex flex-wrap gap-2">
                        {['online', 'offline', 'hybrid'].map((method) => (
                          <button
                            key={method}
                            onClick={() => updateFilter('learningMethod', filters.learningMethod === method ? null : method as any)}
                            className={cn(
                              'px-3 py-1.5 rounded-lg text-sm capitalize transition-all',
                              filters.learningMethod === method
                                ? 'bg-primary-800 text-white'
                                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                            )}
                          >
                            {method}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-neutral-900 mb-3">Kategori</h4>
                      <div className="flex flex-wrap gap-2">
                        {CATEGORIES.slice(0, 5).map((category) => (
                          <button
                            key={category}
                            onClick={() => toggleCategory(category)}
                            className={cn(
                              'px-3 py-1.5 rounded-lg text-sm transition-all',
                              filters.categories.includes(category)
                                ? 'bg-primary-800 text-white'
                                : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                            )}
                          >
                            {category}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-neutral-900 mb-3">Periode</h4>
                      <div className="flex gap-3">
                        <input
                          type="date"
                          value={filters.dateRange.start || ''}
                          onChange={(e) => updateFilter('dateRange', { ...filters.dateRange, start: e.target.value || null })}
                          className="flex-1 px-3 py-1.5 bg-card border border-neutral-200 rounded-lg text-sm focus:outline-none focus:border-accent-500"
                          placeholder="Dari"
                        />
                        <span className="text-neutral-400 self-center">-</span>
                        <input
                          type="date"
                          value={filters.dateRange.end || ''}
                          onChange={(e) => updateFilter('dateRange', { ...filters.dateRange, end: e.target.value || null })}
                          className="flex-1 px-3 py-1.5 bg-card border border-neutral-200 rounded-lg text-sm focus:outline-none focus:border-accent-500"
                          placeholder="Sampai"
                        />
                      </div>
                    </div>
                  </div>

                  {activeFiltersCount > 0 && (
                    <div className="flex items-center justify-end gap-2 mt-4 pt-4 border-t border-neutral-100">
                      <button
                        onClick={() => {
                          onFilterChange({
                            ...filters,
                            freeOnly: false,
                            openOnly: false,
                            learningMethod: null,
                            categories: [],
                            dateRange: { start: null, end: null },
                          });
                        }}
                        className="flex items-center gap-2 px-4 py-2 text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
                      >
                        <X className="w-4 h-4" />
                        Reset Filter
                      </button>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}