'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ContentItem } from '@/types/content';
import { Star, Users, Clock, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { cn, getContentTypeLabel } from '@/lib/utils';

interface ContentCardProps {
  content: ContentItem;
  index?: number;
  viewMode?: 'grid' | 'list';
}

export function ContentCard({ content, index = 0, viewMode = 'grid' }: ContentCardProps) {
  const getTypeBadgeColor = (type: string) => {
    switch (type) {
      case 'perkuliahan':
        return 'bg-[#0056D2]';
      case 'kelas':
        return 'bg-emerald-500';
      case 'event':
        return 'bg-amber-400';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusBadge = () => {
    if (content.enrollmentStatus === 'open') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 text-emerald-700 text-xs font-medium rounded-full border border-emerald-100">
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
          Pendaftaran Dibuka
        </span>
      );
    } else if (content.enrollmentStatus === 'full') {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-red-50 text-red-700 text-xs font-medium rounded-full border border-red-100">
          <XCircle className="w-3 h-3" />
          Kelas Penuh
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full border border-gray-200">
          <AlertCircle className="w-3 h-3" />
          Pendaftaran Ditutup
        </span>
      );
    }
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(1) + 'jt';
    }
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'rb';
    }
    return num.toString();
  };

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  // List View
  if (viewMode === 'list') {
    return (
      <Link href={`/konten/${content.slug}`} passHref legacyBehavior>
        <a className="block group">
          <article className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5">
          <div className="flex">
            {/* Thumbnail */}
            <div className="relative w-64 h-40 flex-shrink-0 overflow-hidden">
              <Image
                src={content.thumbnail}
                alt={content.title}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute top-3 left-3">
                <span className={cn("px-2.5 py-1 text-xs font-semibold rounded-full shadow-lg text-white", getTypeBadgeColor(content.type))}>
                  {getContentTypeLabel(content.type)}
                </span>
              </div>
              {content.isFree && (
                <div className="absolute top-3 right-3">
                  <span className="px-2.5 py-1 bg-emerald-500 text-white text-xs font-bold rounded-full shadow-lg">
                    GRATIS
                  </span>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="flex-1 p-5 flex flex-col justify-between">
              <div>
                {/* Partner */}
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#0056D2] to-[#00419E] flex items-center justify-center text-white text-xs font-bold">
                    {content.partner.name.charAt(0)}
                  </div>
                  <span className="text-xs text-gray-500 font-medium">
                    {content.partner.name}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1 group-hover:text-[#0056D2] transition-colors text-lg">
                  {content.title}
                </h3>

                {/* Meta */}
                <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <span className="font-medium text-gray-900">4.6</span>
                    <span>({formatNumber(content.enrolledCount)})</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {content.duration}
                  </span>
                  <span className="capitalize">{content.learningMethod}</span>
                </div>

                {/* Status */}
                <div className="mb-3">
                  {getStatusBadge()}
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-1.5">
                  {content.categoryTags.slice(0, 3).map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2.5 py-1 bg-gray-50 text-gray-600 text-xs rounded-lg border border-gray-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Price */}
              <div className="mt-4 pt-4 border-t border-gray-50 flex items-center justify-between">
                {content.isFree ? (
                  <span className="text-lg font-bold text-emerald-600">Gratis</span>
                ) : (
                  <span className="text-lg font-bold text-gray-900">
                    {content.price ? formatPrice(content.price) : 'Berbayar'}
                  </span>
                )}
                {content.maxCapacity && (
                  <span className="text-sm text-gray-400">
                    {content.enrolledCount}/{content.maxCapacity} terisi
                  </span>
                )}
              </div>
            </div>
          </div>
          </article>
        </a>
      </Link>
    );
  }

  // Grid View (Default)
  return (
    <Link href={`/konten/${content.slug}`} passHref legacyBehavior>
      <a className="block group">
        <article 
          className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
          style={{ animationDelay: `${index * 50}ms` }}
        >
        {/* Thumbnail */}
        <div className="relative aspect-[16/9] overflow-hidden bg-gray-100">
          <Image
            src={content.thumbnail}
            alt={content.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          
          {/* Type Badge */}
          <div className="absolute top-3 left-3">
            <span className={cn("px-2.5 py-1 text-xs font-semibold rounded-full shadow-lg text-white", getTypeBadgeColor(content.type))}>
              {getContentTypeLabel(content.type)}
            </span>
          </div>

          {/* Free Badge */}
          {content.isFree && (
            <div className="absolute top-3 right-3">
              <span className="px-2.5 py-1 bg-emerald-500 text-white text-xs font-bold rounded-full shadow-lg">
                GRATIS
              </span>
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-5">
          {/* Partner */}
          <div className="flex items-center gap-2 mb-3">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-[#0056D2] to-[#00419E] flex items-center justify-center text-white text-xs font-bold">
              {content.partner.name.charAt(0)}
            </div>
            <span className="text-xs text-gray-500 font-medium truncate">
              {content.partner.name}
            </span>
          </div>

          {/* Title */}
          <h3 className="font-semibold text-gray-900 mb-3 line-clamp-2 group-hover:text-[#0056D2] transition-colors text-[15px] leading-snug">
            {content.title}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-sm font-semibold text-gray-900">4.6</span>
            </div>
            <span className="text-xs text-gray-400">({formatNumber(content.enrolledCount)})</span>
          </div>

          {/* Meta Info */}
          <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {content.duration}
            </span>
            <span className="capitalize">{content.learningMethod}</span>
          </div>

          {/* Status */}
          <div className="mb-3">
            {getStatusBadge()}
          </div>

          {/* Skills */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {content.categoryTags.slice(0, 2).map((tag, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-gray-50 text-gray-600 text-[11px] rounded-lg border border-gray-100"
              >
                {tag}
              </span>
            ))}
            {content.categoryTags.length > 2 && (
              <span className="px-2 py-1 text-gray-400 text-[11px]">
                +{content.categoryTags.length - 2}
              </span>
            )}
          </div>

          {/* Price */}
          <div className="pt-4 border-t border-gray-50 flex items-center justify-between">
            {content.isFree ? (
              <span className="text-sm font-bold text-emerald-600">Gratis</span>
            ) : (
              <span className="text-sm font-bold text-gray-900">
                {content.price ? formatPrice(content.price) : 'Berbayar'}
              </span>
            )}
            
            {content.maxCapacity && (
              <span className="text-xs text-gray-400">
                {content.enrolledCount}/{content.maxCapacity}
              </span>
            )}
          </div>
        </div>
        </article>
      </a>
    </Link>
  );
}
