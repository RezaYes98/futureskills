'use client';

import { useState, useMemo } from 'react';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { FilterPanel } from '@/components/filters/FilterPanel';
import { ContentCard } from '@/components/content/ContentCard';
import { RecommendationSection } from '@/components/content/RecommendationSection';
import { FilterState, ContentType } from '@/types/content';
import { mockContentItems, mockRecommendations } from '@/lib/mock-data';
import { cn } from '@/lib/utils';
import { Search, SlidersHorizontal, Sparkles, LayoutGrid, List } from 'lucide-react';

export default function KontenPage() {
  const [filters, setFilters] = useState<FilterState>({
    searchQuery: '',
    contentType: 'all',
    freeOnly: false,
    openOnly: false,
    learningMethod: null,
    categories: [],
    dateRange: { start: null, end: null },
    sortBy: 'recommended',
  });
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredItems = useMemo(() => {
    let result = [...mockContentItems];

    if (filters.contentType !== 'all') {
      result = result.filter((item) => item.type === filters.contentType);
    }

    if (filters.freeOnly) {
      result = result.filter((item) => item.isFree);
    }

    if (filters.openOnly) {
      result = result.filter((item) => item.enrollmentStatus === 'open');
    }

    if (filters.learningMethod) {
      result = result.filter((item) => item.learningMethod === filters.learningMethod);
    }

    if (filters.categories.length > 0) {
      result = result.filter((item) =>
        item.categoryTags.some((tag) => filters.categories.includes(tag))
      );
    }

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(
        (item) =>
          item.title.toLowerCase().includes(query) ||
          item.partner.name.toLowerCase().includes(query) ||
          item.categoryTags.some((tag) => tag.toLowerCase().includes(query))
      );
    }

    return result;
  }, [filters]);

  const typeTabs = [
    { id: 'all' as ContentType, label: 'Semua', count: mockContentItems.length },
    { id: 'perkuliahan' as ContentType, label: 'Perkuliahan', count: mockContentItems.filter(i => i.type === 'perkuliahan').length },
    { id: 'kelas' as ContentType, label: 'Kelas', count: mockContentItems.filter(i => i.type === 'kelas').length },
    { id: 'event' as ContentType, label: 'Event', count: mockContentItems.filter(i => i.type === 'event').length },
  ];

  const activeFiltersCount = 
    filters.categories.length + 
    (filters.learningMethod ? 1 : 0) + 
    (filters.freeOnly ? 1 : 0) + 
    (filters.openOnly ? 1 : 0);

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50/50">
        {/* Hero Section - Modern rounded styling */}
        <div className="bg-gradient-to-br from-[#1F2937] via-[#374151] to-[#4B5563] text-white">
          <div className="px-6 py-12">
            <div className="max-w-5xl">
              <div className="flex items-center gap-2 mb-4">
                <div className="px-3 py-1 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                  <span className="text-sm font-medium text-[#F2D049] flex items-center gap-1">
                    <Sparkles className="w-4 h-4" />
                    Platform #1 di Indonesia
                  </span>
                </div>
              </div>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
                Jelajahi Konten
              </h1>
              
              <p className="text-lg text-gray-300 mb-8 max-w-2xl">
                Temukan kursus, perkuliahan live, dan event dari mitra terbaik. 
                Belajar gratis dan dapatkan sertifikat resmi.
              </p>

              {/* Modern Search Bar */}
              <div className="relative max-w-2xl">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Cari kursus, topik, atau instruktur..."
                  value={filters.searchQuery}
                  onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
                  className="block w-full pl-11 pr-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#0056D2] focus:border-transparent transition-all"
                />
              </div>

              {/* Stats */}
              <div className="flex flex-wrap items-center gap-6 mt-8">
                {[
                  { value: '100+', label: 'Kursus' },
                  { value: '75rb+', label: 'Peserta' },
                  { value: '50+', label: 'Mitra' },
                ].map((stat, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <span className="text-2xl font-bold">{stat.value}</span>
                    <span className="text-gray-400">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Personalized Recommendations */}
        {mockRecommendations.length > 0 && !filters.searchQuery && activeFiltersCount === 0 && (
          <RecommendationSection 
            items={mockRecommendations}
            userInterests={['Data Science', 'Digital Marketing', 'Leadership']}
          />
        )}

        {/* Main Content Area */}
        <div className="px-6 py-8">
          <div className="flex gap-8">
            {/* Left Content */}
            <div className="flex-1">
              {/* Filter Bar */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* Type Tabs */}
                  <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-2 lg:pb-0">
                    {typeTabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setFilters({ ...filters, contentType: tab.id })}
                        className={cn(
                          "px-4 py-2 text-sm font-medium rounded-full whitespace-nowrap transition-all",
                          filters.contentType === tab.id
                            ? "bg-[#0056D2] text-white shadow-md shadow-[#0056D2]/20"
                            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                        )}
                      >
                        {tab.label}
                        <span className="ml-2 text-xs opacity-80">({tab.count})</span>
                      </button>
                    ))}
                  </div>

                  {/* Right Side Actions */}
                  <div className="flex items-center gap-3">
                    {/* Sort Dropdown */}
                    <select
                      value={filters.sortBy}
                      onChange={(e) => setFilters({ ...filters, sortBy: e.target.value as any })}
                      className="px-3 py-2 bg-gray-100 rounded-xl text-sm text-gray-700 border-none focus:ring-2 focus:ring-[#0056D2] cursor-pointer"
                    >
                      <option value="recommended">Rekomendasi</option>
                      <option value="newest">Terbaru</option>
                      <option value="mostPopular">Paling Populer</option>
                      <option value="startingSoon">Segera Dimulai</option>
                    </select>

                    {/* View Toggle */}
                    <div className="flex items-center bg-gray-100 rounded-xl p-1">
                      <button
                        onClick={() => setViewMode('grid')}
                        className={cn(
                          "p-2 rounded-lg transition-all",
                          viewMode === 'grid' ? "bg-white shadow-sm text-[#0056D2]" : "text-gray-500"
                        )}
                      >
                        <LayoutGrid className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setViewMode('list')}
                        className={cn(
                          "p-2 rounded-lg transition-all",
                          viewMode === 'list' ? "bg-white shadow-sm text-[#0056D2]" : "text-gray-500"
                        )}
                      >
                        <List className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Filter Button */}
                    <button
                      onClick={() => setIsFilterOpen(true)}
                      className={cn(
                        "flex items-center gap-2 px-4 py-2 rounded-xl font-medium text-sm transition-all",
                        activeFiltersCount > 0
                          ? "bg-[#0056D2] text-white shadow-md shadow-[#0056D2]/20"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      )}
                    >
                      <SlidersHorizontal className="w-4 h-4" />
                      Filter
                      {activeFiltersCount > 0 && (
                        <span className="px-1.5 py-0.5 bg-white/20 rounded-full text-xs">
                          {activeFiltersCount}
                        </span>
                      )}
                    </button>
                  </div>
                </div>

                {/* Active Filter Chips */}
                {activeFiltersCount > 0 && (
                  <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-gray-100">
                    <span className="text-sm text-gray-500">Filter aktif:</span>
                    {filters.freeOnly && (
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full flex items-center gap-1">
                        Gratis
                        <button onClick={() => setFilters({ ...filters, freeOnly: false })} className="hover:text-green-900">×</button>
                      </span>
                    )}
                    {filters.openOnly && (
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full flex items-center gap-1">
                        Pendaftaran Dibuka
                        <button onClick={() => setFilters({ ...filters, openOnly: false })} className="hover:text-blue-900">×</button>
                      </span>
                    )}
                    {filters.learningMethod && (
                      <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full flex items-center gap-1">
                        {filters.learningMethod}
                        <button onClick={() => setFilters({ ...filters, learningMethod: null })} className="hover:text-purple-900">×</button>
                      </span>
                    )}
                    {filters.categories.map((cat) => (
                      <span key={cat} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded-full flex items-center gap-1">
                        {cat}
                        <button onClick={() => setFilters({ ...filters, categories: filters.categories.filter(c => c !== cat) })} className="hover:text-gray-900">×</button>
                      </span>
                    ))}
                    <button
                      onClick={() => setFilters({ ...filters, categories: [], learningMethod: null, freeOnly: false, openOnly: false })}
                      className="text-sm text-[#0056D2] hover:underline ml-2"
                    >
                      Reset semua
                    </button>
                  </div>
                )}
              </div>

              {/* Results Count */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  {filters.searchQuery ? `Hasil pencarian "${filters.searchQuery}"` : 'Semua Konten'}
                </h2>
                <span className="text-sm text-gray-500">
                  Menampilkan {filteredItems.length} konten
                </span>
              </div>

              {/* Content Grid */}
              <div className={cn(
                "grid gap-6",
                viewMode === 'grid' 
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3" 
                  : "grid-cols-1"
              )}>
                {filteredItems.map((item, index) => (
                  <ContentCard 
                    key={item.id} 
                    content={item}
                    index={index}
                    viewMode={viewMode}
                  />
                ))}
              </div>

              {filteredItems.length === 0 && (
                <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gray-50 rounded-2xl flex items-center justify-center">
                    <Search className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Tidak ada hasil
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Coba ubah kata kunci atau filter pencarian Anda
                  </p>
                  <button
                    onClick={() => setFilters({
                      ...filters,
                      searchQuery: '',
                      categories: [],
                      learningMethod: null,
                      freeOnly: false,
                      openOnly: false,
                    })}
                    className="px-4 py-2 bg-[#0056D2] text-white rounded-xl font-medium hover:bg-[#00419E] transition-colors"
                  >
                    Reset Filter
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Right Side Filter Panel */}
      <FilterPanel
        filters={filters}
        onFilterChange={setFilters}
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
      />
    </DashboardLayout>
  );
}
