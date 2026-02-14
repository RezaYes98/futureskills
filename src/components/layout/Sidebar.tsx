'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  BookOpen,
  GraduationCap,
  Calendar,
  Award,
  Settings,
  ChevronLeft,
  ChevronRight,
  User,
  FileText,
  Sparkles,
  LogOut,
} from 'lucide-react';

interface SidebarItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  badge?: number;
  subItems?: { label: string; href: string }[];
}

const mainMenuItems: SidebarItem[] = [
  {
    label: 'Dashboard',
    href: '/dashboard',
    icon: <LayoutDashboard className="w-5 h-5" />,
  },
  {
    label: 'Aktivitas Saya',
    href: '/aktivitas',
    icon: <BookOpen className="w-5 h-5" />,
  },
  {
    label: 'Konten',
    href: '/konten',
    icon: <GraduationCap className="w-5 h-5" />,
    subItems: [
      { label: 'Semua Konten', href: '/konten' },
      { label: 'Perkuliahan', href: '/konten?type=perkuliahan' },
      { label: 'Kelas', href: '/konten?type=kelas' },
      { label: 'Event', href: '/konten?type=event' },
    ],
  },
  {
    label: 'Sertifikat',
    href: '/sertifikat',
    icon: <Award className="w-5 h-5" />,
    badge: 2,
  },
];

const secondaryMenuItems: SidebarItem[] = [
  {
    label: 'Pembelajaran',
    href: '/pembelajaran',
    icon: <FileText className="w-5 h-5" />,
  },
  {
    label: 'Tes & Assessmen',
    href: '/tes',
    icon: <Sparkles className="w-5 h-5" />,
  },
  {
    label: 'Jadwal',
    href: '/jadwal',
    icon: <Calendar className="w-5 h-5" />,
  },
];

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const [expandedItems, setExpandedItems] = useState<string[]>(['/konten']);

  const toggleExpand = (href: string) => {
    setExpandedItems((prev) =>
      prev.includes(href)
        ? prev.filter((item) => item !== href)
        : [...prev, href]
    );
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href);

  const renderMenuItem = (item: SidebarItem) => {
    const hasSubItems = item.subItems && item.subItems.length > 0;
    const isExpanded = expandedItems.includes(item.href);
    const isItemActive = isActive(item.href);

    return (
      <div key={item.href} className="mb-1">
        {hasSubItems ? (
          <>
            <button
              onClick={() => toggleExpand(item.href)}
              className={cn(
                'w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200',
                isItemActive
                  ? 'bg-[#0056D2]/10 text-[#0056D2]'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
              )}
            >
              <div className="flex items-center gap-3">
                <span className={cn(
                  "p-1.5 rounded-lg transition-colors",
                  isItemActive ? 'bg-[#0056D2]/20 text-[#0056D2]' : 'bg-gray-100 text-gray-500'
                )}>
                  {item.icon}
                </span>
                {!isCollapsed && <span>{item.label}</span>}
              </div>
              {!isCollapsed && (
                <ChevronRight
                  className={cn(
                    'w-4 h-4 transition-transform duration-200',
                    isExpanded && 'rotate-90'
                  )}
                />
              )}
            </button>

            {!isCollapsed && isExpanded && hasSubItems && item.subItems && (
              <div className="ml-4 mt-1 space-y-1">
                {item.subItems.map((subItem) => (
                  <Link
                    key={subItem.href}
                    href={subItem.href}
                    className={cn(
                      'block px-3 py-2 text-sm rounded-xl transition-all duration-200',
                      pathname === subItem.href
                        ? 'bg-[#0056D2]/10 text-[#0056D2] font-medium'
                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                    )}
                  >
                    {subItem.label}
                  </Link>
                ))}
              </div>
            )}
          </>
        ) : (
          <Link
            href={item.href}
            className={cn(
              'flex items-center gap-3 px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200',
              isItemActive
                ? 'bg-[#0056D2]/10 text-[#0056D2]'
                : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
            )}
          >
            <span className={cn(
              "p-1.5 rounded-lg transition-colors",
              isItemActive ? 'bg-[#0056D2]/20 text-[#0056D2]' : 'bg-gray-100 text-gray-500'
            )}>
              {item.icon}
            </span>
            {!isCollapsed && (
              <>
                <span className="flex-1">{item.label}</span>
                {item.badge && (
                  <span className="px-2 py-0.5 text-xs bg-[#F2D049] text-gray-900 rounded-full font-semibold">
                    {item.badge}
                  </span>
                )}
              </>
            )}
          </Link>
        )}
      </div>
    );
  };

  return (
    <aside
      className={cn(
        'fixed left-0 top-0 h-screen bg-white border-r border-gray-100 z-40 transition-all duration-300 ease-in-out shadow-sm',
        isCollapsed ? 'w-20' : 'w-64'
      )}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-100">
          {!isCollapsed && (
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-[#0056D2] to-[#00419E] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">FS</span>
              </div>
              <span className="text-lg font-bold bg-gradient-to-r from-[#0056D2] to-[#00419E] bg-clip-text text-transparent">
                Future Skills
              </span>
            </Link>
          )}
          <button
            onClick={onToggle}
            className={cn(
              "p-2 rounded-xl hover:bg-gray-100 transition-colors",
              isCollapsed && "mx-auto"
            )}
          >
            {isCollapsed ? (
              <ChevronRight className="w-5 h-5 text-gray-500" />
            ) : (
              <ChevronLeft className="w-5 h-5 text-gray-500" />
            )}
          </button>
        </div>

        {/* Menu */}
        <div className="flex-1 overflow-y-auto py-4 px-3">
          {!isCollapsed && (
            <div className="px-3 mb-2">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Menu
              </span>
            </div>
          )}
          <nav className="space-y-1">
            {mainMenuItems.map(renderMenuItem)}
          </nav>

          {!isCollapsed && (
            <div className="px-3 mt-6 mb-2">
              <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Lainnya
              </span>
            </div>
          )}
          <nav className="space-y-1 mt-2">
            {secondaryMenuItems.map(renderMenuItem)}
          </nav>
        </div>

        {/* User Profile */}
        <div className="p-3 border-t border-gray-100">
          {!isCollapsed ? (
            <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 transition-colors cursor-pointer">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold">
                BS
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-900 truncate">Budi Santoso</p>
                <p className="text-xs text-gray-500 truncate">ITB - Computer Science</p>
              </div>
              <Settings className="w-4 h-4 text-gray-400" />
            </div>
          ) : (
            <div className="flex justify-center">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-semibold cursor-pointer">
                BS
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
