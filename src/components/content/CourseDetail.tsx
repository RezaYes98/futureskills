'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ContentItem } from '@/types/content';
import { 
  Star, Globe, Clock, BarChart3, CheckCircle, XCircle, AlertCircle,
  ChevronRight, Award, BookOpen, Users, FileText, CheckCircle2, Lock,
  Calendar, ArrowLeft
} from 'lucide-react';
import { cn, getContentTypeLabel, formatPrice } from '@/lib/utils';
import { DashboardLayout } from '@/components/layout/DashboardLayout';

interface CourseDetailProps {
  course: ContentItem;
}

const tabs = [
  { id: 'overview', label: 'Informasi Umum' },
  { id: 'details', label: 'Informasi Detail' },
  { id: 'partner', label: 'Tentang Mitra' },
];

export function CourseDetail({ course }: CourseDetailProps) {
  const [activeTab, setActiveTab] = useState('overview');
  
  const prerequisites = [
    { id: '1', name: 'Reviewing Concept', type: 'course', completed: true },
    { id: '2', name: 'Mengenalkan Konsep AI dan Aplikasi', type: 'course', completed: true },
    { id: '3', name: 'Strategi Mempersiapkan Diri dalam Dunia Kerja', type: 'course', completed: false },
    { id: '4', name: 'Analisa Kredit Mandiri', type: 'course', completed: false },
    { id: '5', name: 'Tips Wawancara Kerja', type: 'course', completed: false },
    { id: '6', name: 'Personality Career Test', type: 'test', completed: false },
  ];

  const profileFields = [
    { name: 'Nama Lengkap', completed: true },
    { name: 'Email', completed: true },
    { name: 'Nomor Telepon', completed: true },
    { name: 'Tanggal Lahir', completed: false },
    { name: 'Alamat Domisili', completed: false },
    { name: 'Alamat KTP', completed: false },
    { name: 'Universitas', completed: false },
    { name: 'Fakultas', completed: false },
    { name: 'Jurusan', completed: false },
    { name: 'Tahun Masuk', completed: false },
  ];

  const completedPrerequisites = prerequisites.filter((p) => p.completed).length;
  const completedProfileFields = profileFields.filter((f) => f.completed).length;
  const profilePercentage = Math.round((completedProfileFields / profileFields.length) * 100);
  
  const isKelas = course.type === 'kelas';
  const profileRequiredPercentage = isKelas ? 30 : 100;
  const isProfileCompleteEnough = profilePercentage >= profileRequiredPercentage;
  const allPrerequisitesMet = completedPrerequisites === prerequisites.length;
  const canEnroll = allPrerequisitesMet && isProfileCompleteEnough && course.enrollmentStatus === 'open';
  
  const getBlockReason = () => {
    if (!allPrerequisitesMet) return 'prerequisites';
    if (!isProfileCompleteEnough) return 'profile';
    if (course.enrollmentStatus !== 'open') return 'closed';
    return null;
  };

  const blockReason = getBlockReason();

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-gray-50/50">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-[#1F2937] via-[#374151] to-[#4B5563] text-white">
          <div className="px-6 py-10">
            {/* Back Button */}
            <Link 
              href="/konten"
              className="inline-flex items-center gap-2 text-gray-300 hover:text-white mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="text-sm">Kembali ke Konten</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                {/* Partner */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
                    <span className="text-2xl font-bold text-[#0056D2]">
                      {course.partner.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm text-gray-400">Ditawarkan oleh</p>
                    <p className="font-semibold">{course.partner.name}</p>
                  </div>
                </div>

                {/* Title */}
                <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
                  {course.title}
                </h1>

                <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                  {course.description}
                </p>

                {/* CTA */}
                <div className="flex flex-wrap items-center gap-4 mb-4">
                  {canEnroll ? (
                    <button className="px-8 py-3.5 bg-[#0056D2] text-white font-semibold rounded-xl hover:bg-[#00419E] transition-all shadow-lg shadow-[#0056D2]/25 hover:shadow-xl hover:shadow-[#0056D2]/30">
                      Daftar Sekarang
                    </button>
                  ) : (
                    <button 
                      disabled
                      className="px-8 py-3.5 bg-gray-600 text-gray-300 font-semibold rounded-xl cursor-not-allowed"
                    >
                      {blockReason === 'prerequisites' && 'Prasyarat Belum Terpenuhi'}
                      {blockReason === 'profile' && 'Profil Belum Lengkap'}
                      {blockReason === 'closed' && 'Pendaftaran Ditutup'}
                    </button>
                  )}
                  
                  <div className="text-sm text-gray-400">
                    <span className="font-semibold text-white">{course.enrolledCount.toLocaleString()}</span> peserta
                  </div>
                </div>

                {/* Alert */}
                {!canEnroll && blockReason && (
                  <div className="mt-4 p-4 bg-amber-500/20 border border-amber-500/30 rounded-xl">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-amber-100">
                        {blockReason === 'prerequisites' && 'Selesaikan semua prasyarat untuk dapat mendaftar'}
                        {blockReason === 'profile' && `Lengkapi profil Anda (${profilePercentage}%). Minimal ${profileRequiredPercentage}% untuk ${isKelas ? 'kelas' : 'perkuliahan'}.`}
                        {blockReason === 'closed' && 'Pendaftaran sudah ditutup'}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Image */}
              <div className="hidden lg:block">
                <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
                  <Image
                    src={course.thumbnail}
                    alt={course.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={cn(
                      "px-3 py-1.5 text-xs font-bold rounded-full shadow-lg text-white",
                      course.type === 'perkuliahan' && "bg-[#0056D2]",
                      course.type === 'kelas' && "bg-emerald-500",
                      course.type === 'event' && "bg-amber-400 text-gray-900"
                    )}>
                      {getContentTypeLabel(course.type)}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-6 mt-8 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="font-semibold">4.6</span>
                <span className="text-gray-400">({Math.round(course.enrolledCount / 20).toLocaleString()} ulasan)</span>
              </div>
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-gray-400" />
                <span>Level: Pemula</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-400" />
                <span>{course.duration}</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-gray-400" />
                <span className="capitalize">{course.learningMethod}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="sticky top-0 bg-white z-10 border-b border-gray-200 shadow-sm">
          <div className="px-6">
            <div className="flex gap-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    "py-4 text-sm font-medium border-b-2 transition-colors",
                    activeTab === tab.id
                      ? "border-[#0056D2] text-[#0056D2]"
                      : "border-transparent text-gray-600 hover:text-gray-900"
                  )}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-8">
          <div className="flex gap-8">
            {/* Left */}
            <div className="lg:col-span-2 flex-1">
              {activeTab === 'overview' && (
                <div className="space-y-8">
                  {/* What You'll Learn */}
                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Apa yang Akan Anda Pelajari</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        'Memahami konsep dasar dan fundamental',
                        'Mengaplikasikan skill melalui proyek hands-on',
                        'Mendapatkan sertifikat karir',
                        'Membangun skill yang relevan dengan industri',
                      ].map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                          <CheckCircle2 className="w-5 h-5 text-[#0056D2] flex-shrink-0 mt-0.5" />
                          <span className="text-gray-700">{item}</span>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* Prerequisites */}
                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-bold text-gray-900">Prasyarat</h2>
                      <span className="text-sm text-gray-500">{completedPrerequisites}/{prerequisites.length} selesai</span>
                    </div>
                    
                    <div className="space-y-2">
                      {prerequisites.map((prereq, index) => (
                        <div
                          key={prereq.id}
                          className="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            {prereq.completed ? (
                              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                            ) : (
                              <Lock className="w-5 h-5 text-gray-400" />
                            )}
                            <div>
                              <p className={cn("font-medium", prereq.completed ? "text-gray-900" : "text-gray-500")}>
                                {prereq.name}
                              </p>
                            </div>
                          </div>
                          {!prereq.completed && (
                            <Link 
                              href="#"
                              className="px-3 py-1.5 text-sm font-medium text-[#0056D2] hover:bg-[#0056D2]/10 rounded-lg transition-colors"
                            >
                              {prereq.type === 'test' ? 'Ikuti Tes' : 'Ambil Kursus'}
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Progress */}
                    <div className="mt-4 p-4 bg-[#0056D2]/5 rounded-xl">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-900">Progress Prasyarat</span>
                        <span className="text-sm font-bold text-[#0056D2]">
                          {Math.round((completedPrerequisites / prerequisites.length) * 100)}%
                        </span>
                      </div>
                      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#0056D2] rounded-full transition-all duration-500"
                          style={{ width: `${(completedPrerequisites / prerequisites.length) * 100}%` }}
                        />
                      </div>
                    </div>
                  </section>

                  {/* Skills */}
                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h2 className="text-xl font-bold text-gray-900 mb-4">Skill yang Akan Didapat</h2>
                    <div className="flex flex-wrap gap-2">
                      {course.categoryTags.map((tag, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 bg-gray-100 text-gray-700 text-sm rounded-xl hover:bg-gray-200 transition-colors cursor-pointer"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </section>
                </div>
              )}
            </div>

            {/* Right Sidebar */}
            <div className="w-80 flex-shrink-0">
              <div className="sticky top-24 space-y-4">
                {/* Enroll Card */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <div className="mb-4">
                    {course.isFree ? (
                      <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-sm font-semibold rounded-full">
                        GRATIS
                      </span>
                    ) : (
                      <p className="text-3xl font-bold text-gray-900">
                        {course.price ? formatPrice(course.price) : 'Berbayar'}
                      </p>
                    )}
                  </div>

                  {canEnroll ? (
                    <button className="w-full py-3.5 bg-[#0056D2] text-white font-semibold rounded-xl hover:bg-[#00419E] transition-all shadow-lg shadow-[#0056D2]/25 mb-3">
                      Daftar Sekarang
                    </button>
                  ) : (
                    <button 
                      disabled
                      className="w-full py-3.5 bg-gray-200 text-gray-500 font-semibold rounded-xl cursor-not-allowed mb-3"
                    >
                      {blockReason === 'prerequisites' && 'Prasyarat Belum Terpenuhi'}
                      {blockReason === 'profile' && 'Profil Belum Lengkap'}
                      {blockReason === 'closed' && 'Pendaftaran Ditutup'}
                    </button>
                  )}

                  {!canEnroll && blockReason === 'profile' && (
                    <Link 
                      href="/profil"
                      className="block w-full py-2.5 text-center text-[#0056D2] font-medium border-2 border-[#0056D2] rounded-xl hover:bg-[#0056D2]/5 transition-colors mb-3"
                    >
                      Lengkapi Profil
                    </Link>
                  )}

                  <div className="mt-6 pt-6 border-t border-gray-100">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3">Termasuk:</h4>
                    <ul className="space-y-2">
                      {[
                        { icon: Award, text: 'Sertifikat resmi' },
                        { icon: BookOpen, text: 'Akses materi seumur hidup' },
                        { icon: Users, text: 'Grup diskusi' },
                        { icon: FileText, text: 'Konsultasi mentor' },
                      ].map((item, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                          <item.icon className="w-4 h-4 text-gray-400" />
                          {item.text}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Profile Card */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                  <h4 className="text-sm font-semibold text-gray-900 mb-3">Kelengkapan Profil</h4>
                  <div className="mb-3">
                    <div className="flex items-center justify-between text-sm mb-1">
                      <span className="text-gray-600">Progress</span>
                      <span className={cn("font-bold", isProfileCompleteEnough ? "text-emerald-600" : "text-[#0056D2]")}>
                        {profilePercentage}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={cn("h-full rounded-full transition-all duration-500", isProfileCompleteEnough ? "bg-emerald-500" : "bg-[#0056D2]")}
                        style={{ width: `${profilePercentage}%` }}
                      />
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mb-3">
                    {isKelas ? 'Minimal 30% untuk mendaftar' : 'Harus 100% untuk perkuliahan'}
                  </p>
                </div>

                {/* Certificate Card */}
                <div className="bg-gradient-to-br from-[#0056D2] to-[#00419E] rounded-2xl p-6 text-white">
                  <div className="flex items-center gap-3 mb-3">
                    <Award className="w-8 h-8" />
                    <h3 className="font-semibold">Dapatkan Sertifikat</h3>
                  </div>
                  <p className="text-sm text-white/90 mb-4">
                    Tambahkan ke LinkedIn profile Anda
                  </p>
                  <div className="flex items-center gap-2 text-sm">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Sertifikat dapat dibagikan</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
