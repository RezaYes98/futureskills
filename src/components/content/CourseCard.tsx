'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ContentItem } from '@/types/content';
import { Star, Globe, BarChart3 } from 'lucide-react';

interface CourseCardProps {
  content: ContentItem;
}

export function CourseCard({ content }: CourseCardProps) {
  return (
    <Link href={`/konten/${content.slug}`}>
      <div className="group bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-200">
        <div className="relative aspect-[16/9] bg-gray-100">
          <Image
            src={content.thumbnail}
            alt={content.title}
            fill
            className="object-cover"
          />
          <div className="absolute top-3 left-3">
            <span className="px-2 py-1 bg-white text-xs font-semibold text-gray-800 rounded shadow-sm">
              {content.type === 'perkuliahan' ? 'Professional Certificate' : content.type === 'event' ? 'Event' : 'Course'}
            </span>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 rounded bg-[#0056D2] flex items-center justify-center text-white text-xs font-bold">
              {content.partner.name.charAt(0)}
            </div>
            <span className="text-xs text-gray-600">{content.partner.name}</span>
          </div>

          <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-[#0056D2] transition-colors">
            {content.title}
          </h3>

          <div className="flex items-center gap-1 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${i < 4 ? 'fill-[#F2D049] text-[#F2D049]' : 'fill-gray-300 text-gray-300'}`}
                />
              ))}
            </div>
            <span className="text-xs text-gray-600">4.6</span>
            <span className="text-xs text-gray-500">({formatNumber(content.enrolledCount)})</span>
          </div>

          <div className="flex items-center gap-3 text-xs text-gray-600 mb-3">
            <span className="flex items-center gap-1">
              <BarChart3 className="w-3.5 h-3.5" />
              Beginner
            </span>
            <span className="flex items-center gap-1">
              <Globe className="w-3.5 h-3.5" />
              {content.learningMethod === 'online' ? 'Online' : 'Hybrid'}
            </span>
          </div>

          <div className="flex flex-wrap gap-1 mb-3">
            {content.categoryTags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-0.5 bg-gray-100 text-gray-700 text-xs rounded"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between pt-3 border-t border-gray-100">
            {content.isFree ? (
              <span className="text-sm font-semibold text-[#0056D2]">Free</span>
            ) : (
              <span className="text-sm font-semibold text-gray-900">
                {content.price ? formatPrice(content.price) : 'Paid'}
              </span>
            )}
            <span className="text-xs text-gray-500">{content.duration}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}

function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}
