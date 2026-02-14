'use client';

import { FilterState, ContentType } from '@/types/content';
import { cn } from '@/lib/utils';
import { X, SlidersHorizontal } from 'lucide-react';

interface FilterPanelProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  isOpen: boolean;
  onClose: () => void;
}

const categories = [
  'Digital Marketing',
  'Data Science',
  'UI/UX Design',
  'Programming',
  'Business',
  'Leadership',
  'Finance',
  'AI & Machine Learning',
];

const learningMethods = [
  { value: 'online', label: 'Online' },
  { value: 'offline', label: 'Offline' },
  { value: 'hybrid', label: 'Hybrid' },
];

export function FilterPanel({ filters, onFilterChange, isOpen, onClose }: FilterPanelProps) {
  const toggleCategory = (category: string) => {
    const newCategories = filters.categories.includes(category)
      ? filters.categories.filter((c) => c !== category)
      : [...filters.categories, category];
    onFilterChange({ ...filters, categories: newCategories });
  };

  const clearAllFilters = () => {
    onFilterChange({
      ...filters,
      categories: [],
      learningMethod: null,
      freeOnly: false,
      openOnly: false,
    });
  };

  const activeFiltersCount = 
    filters.categories.length + 
    (filters.learningMethod ? 1 : 0) + 
    (filters.freeOnly ? 1 : 0) + 
    (filters.openOnly ? 1 : 0);

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Filter Panel */}
      <aside
        className={cn(
          'fixed right-0 top-0 h-screen w-80 bg-white shadow-2xl z-50 transition-transform duration-300 ease-in-out overflow-y-auto',
          isOpen ? 'translate-x-0' : 'translate-x-full'
        )}
      >
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-[#0056D2]" />
              <h2 className="text-lg font-bold text-gray-900">Filter</h2>
              {activeFiltersCount > 0 && (
                <span className="px-2 py-0.5 bg-[#0056D2] text-white text-xs font-semibold rounded-full">
                  {activeFiltersCount}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="text-sm text-[#0056D2] hover:underline"
                >
                  Reset
                </button>
              )}
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
          </div>

          {/* Quick Toggles */}
          <div className="space-y-3 mb-8">
            <label className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:border-[#0056D2] hover:bg-[#0056D2]/5 transition-all cursor-pointer">
              <input
                type="checkbox"
                checked={filters.freeOnly}
                onChange={(e) => onFilterChange({ ...filters, freeOnly: e.target.checked })}
                className="w-5 h-5 rounded-lg border-gray-300 text-[#0056D2] focus:ring-[#0056D2]"
              />
              <div className="flex-1">
                <p className="font-medium text-gray-900">Gratis Saja</p>
                <p className="text-xs text-gray-500">Hanya tampilkan konten gratis</p>
              </div>
            </label>

            <label className="flex items-center gap-3 p-3 rounded-xl border border-gray-200 hover:border-[#0056D2] hover:bg-[#0056D2]/5 transition-all cursor-pointer">
              <input
                type="checkbox"
                checked={filters.openOnly}
                onChange={(e) => onFilterChange({ ...filters, openOnly: e.target.checked })}
                className="w-5 h-5 rounded-lg border-gray-300 text-[#0056D2] focus:ring-[#0056D2]"
              />
              <div className="flex-1">
                <p className="font-medium text-gray-900">Pendaftaran Dibuka</p>
                <p className="text-xs text-gray-500">Hanya yang masih bisa didaftar</p>
              </div>
            </label>
          </div>

          {/* Learning Method */}
          <div className="mb-8">
            <h3 className="font-semibold text-gray-900 mb-3">Metode Pembelajaran</h3>
            <div className="space-y-2">
              {learningMethods.map((method) => (
                <label
                  key={method.value}
                  className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <input
                    type="radio"
                    name="learningMethod"
                    checked={filters.learningMethod === method.value}
                    onChange={() => onFilterChange({ ...filters, learningMethod: method.value as any })}
                    className="w-4 h-4 border-gray-300 text-[#0056D2] focus:ring-[#0056D2]"
                  />
                  <span className="text-gray-700 capitalize">{method.label}</span>
                </label>
              ))}
              {filters.learningMethod && (
                <button
                  onClick={() => onFilterChange({ ...filters, learningMethod: null })}
                  className="text-sm text-[#0056D2] hover:underline ml-7"
                >
                  Hapus filter
                </button>
              )}
            </div>
          </div>

          {/* Categories */}
          <div className="mb-8">
            <h3 className="font-semibold text-gray-900 mb-3">Kategori</h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => toggleCategory(category)}
                  className={cn(
                    "px-3 py-1.5 text-sm rounded-full transition-all",
                    filters.categories.includes(category)
                      ? "bg-[#0056D2] text-white"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  )}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Date Range */}
          <div className="mb-8">
            <h3 className="font-semibold text-gray-900 mb-3">Periode</h3>
            <div className="space-y-3">
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Dari Tanggal</label>
                <input
                  type="date"
                  value={filters.dateRange.start || ''}
                  onChange={(e) => onFilterChange({
                    ...filters,
                    dateRange: { ...filters.dateRange, start: e.target.value || null }
                  })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20"
                />
              </div>
              <div>
                <label className="text-sm text-gray-600 mb-1 block">Sampai Tanggal</label>
                <input
                  type="date"
                  value={filters.dateRange.end || ''}
                  onChange={(e) => onFilterChange({
                    ...filters,
                    dateRange: { ...filters.dateRange, end: e.target.value || null }
                  })}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#0056D2] focus:ring-2 focus:ring-[#0056D2]/20"
                />
              </div>
            </div>
          </div>

          {/* Apply Button (Mobile) */}
          <button
            onClick={onClose}
            className="lg:hidden w-full py-3 bg-[#0056D2] text-white font-semibold rounded-xl hover:bg-[#00419E] transition-colors"
          >
            Terapkan Filter
          </button>
        </div>
      </aside>
    </>
  );
}
