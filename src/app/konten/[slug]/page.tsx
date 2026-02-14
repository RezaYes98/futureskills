'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { mockContentItems, mockPrerequisites, mockUserProfile } from '@/lib/mock-data';
import { CONTENT_TYPE_CONFIG, ContentType } from '@/types/content';
import { cn, getContentTypeLabel } from '@/lib/utils';
import {
  Star, Clock, Users, BookOpen, PlayCircle, CheckCircle2, XCircle, 
  AlertCircle, Lock, ChevronRight, MapPin, GraduationCap, 
  Award, User, FileText, ChevronDown, ChevronUp, Heart, Sparkles,
  Zap, Target, TrendingUp, Bookmark, Loader2, Check, ArrowRight,
  Calendar, Clock3, FileCheck, X
} from 'lucide-react';

const mockCurriculum = [
  {
    week: 1,
    title: 'Foundations of ML',
    description: 'Understanding the basics and real-world applications',
    items: [
      { type: 'video', title: 'Welcome to Machine Learning', duration: '8:00', isPreview: true },
      { type: 'video', title: 'How Machines Learn: The Intuition', duration: '18:00', isPreview: true },
      { type: 'reading', title: 'Industry Case Studies', duration: '12 menit' },
      { type: 'quiz', title: 'Check Your Understanding', duration: '5 soal' },
    ]
  },
  {
    week: 2,
    title: 'Data Preprocessing Mastery',
    description: 'Cleaning and preparing data like a pro',
    items: [
      { type: 'video', title: 'The Art of Data Cleaning', duration: '22:00' },
      { type: 'video', title: 'Feature Engineering Fundamentals', duration: '25:00' },
      { type: 'assignment', title: 'Hands-on: Clean a Real Dataset', duration: '3 jam' },
    ]
  },
  {
    week: 3,
    title: 'Supervised Learning Deep Dive',
    description: 'Teaching machines with labeled data',
    items: [
      { type: 'video', title: 'Linear & Logistic Regression', duration: '35:00' },
      { type: 'video', title: 'Decision Trees Explained Visually', duration: '28:00' },
      { type: 'video', title: 'Avoiding Overfitting', duration: '20:00' },
      { type: 'assignment', title: 'Build Your First Predictor', duration: '5 jam' },
    ]
  },
  {
    week: 4,
    title: 'Unsupervised & Neural Networks',
    description: 'Finding patterns and building neural nets',
    items: [
      { type: 'video', title: 'Clustering Techniques', duration: '24:00' },
      { type: 'video', title: 'Neural Networks from Scratch', duration: '40:00' },
      { type: 'assignment', title: 'Final Project: End-to-End ML Pipeline', duration: '10 jam' },
    ]
  },
];

const learningOutcomes = [
  { icon: Target, text: 'Build production-ready ML models from scratch', color: 'rose' },
  { icon: Zap, text: 'Process and analyze complex datasets confidently', color: 'amber' },
  { icon: TrendingUp, text: 'Deploy models to solve real business problems', color: 'emerald' },
  { icon: Sparkles, text: 'Think like a data scientist', color: 'violet' },
];

const skills = [
  'Python', 'TensorFlow', 'Pandas', 'Scikit-learn', 
  'Data Visualization', 'Model Deployment', 'Neural Networks'
];

export default function KontenDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  const course = mockContentItems.find(c => c.slug === slug) || mockContentItems.find(c => c.slug === 'machine-learning-fundamentals')!;
  
  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum'>('overview');
  const [expandedWeeks, setExpandedWeeks] = useState<number[]>([1]);
  const [isLiked, setIsLiked] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showPrereqModal, setShowPrereqModal] = useState(false);
  const [showEnrollmentModal, setShowEnrollmentModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [isEnrolling, setIsEnrolling] = useState(false);
  const [isEnrolled, setIsEnrolled] = useState(false);
  const [enrollmentStatus, setEnrollmentStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [paymentMethod, setPaymentMethod] = useState<'qris' | 'transfer' | 'ewallet'>('qris');
  
  const typeConfig = CONTENT_TYPE_CONFIG[course.type as Exclude<ContentType, 'all'>];
  const profileCompletion = mockUserProfile.profileCompletionPercentage;
  const profileRequired = typeConfig.profileRequirement;
  const isProfileComplete = profileCompletion >= profileRequired;
  
  const prerequisites = mockPrerequisites;
  const completedPrereqs = prerequisites.filter(p => p.completed).length;
  const allPrereqsMet = typeConfig.strictPrerequisites 
    ? completedPrereqs === prerequisites.length 
    : completedPrereqs >= 2;
  
  const canEnroll = allPrereqsMet && isProfileComplete && course.enrollmentStatus === 'open' && !isEnrolled;
  
  const toggleWeek = (week: number) => {
    setExpandedWeeks(prev => 
      prev.includes(week) ? prev.filter(w => w !== week) : [...prev, week]
    );
  };

  const handleEnrollClick = () => {
    if (!isProfileComplete) {
      setShowProfileModal(true);
      return;
    }
    if (!allPrereqsMet) {
      setShowPrereqModal(true);
      return;
    }
    if (course.isFree) {
      setShowEnrollmentModal(true);
    } else {
      setShowPaymentModal(true);
    }
  };

  const handleConfirmEnrollment = async () => {
    setIsEnrolling(true);
    setEnrollmentStatus('loading');
    
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsEnrolling(false);
    setEnrollmentStatus('success');
    setIsEnrolled(true);
    setShowEnrollmentModal(false);
    setShowSuccessModal(true);
  };

  const handlePayment = async () => {
    setIsEnrolling(true);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsEnrolling(false);
    setShowPaymentModal(false);
    setIsEnrolled(true);
    setShowSuccessModal(true);
  };

  const formatNumber = (num: number): string => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'jt';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'rb';
    return num.toString();
  };

  const getThemeColors = (type: string) => {
    switch (type) {
      case 'perkuliahan': 
        return {
          primary: 'violet',
          gradient: 'from-violet-500 via-purple-500 to-fuchsia-600',
          light: 'violet-50',
          text: 'violet-700',
          accent: 'violet-100'
        };
      case 'kelas': 
        return {
          primary: 'teal',
          gradient: 'from-teal-500 via-emerald-500 to-cyan-600',
          light: 'teal-50',
          text: 'teal-700',
          accent: 'teal-100'
        };
      case 'event': 
        return {
          primary: 'amber',
          gradient: 'from-amber-400 via-orange-500 to-rose-500',
          light: 'amber-50',
          text: 'amber-700',
          accent: 'amber-100'
        };
      default: 
        return {
          primary: 'blue',
          gradient: 'from-blue-500 via-indigo-500 to-violet-600',
          light: 'blue-50',
          text: 'blue-700',
          accent: 'blue-100'
        };
    }
  };

  const theme = getThemeColors(course.type);

  const getEnrollmentButtonState = () => {
    if (isEnrolled) {
      return {
        text: 'Sudah Terdaftar',
        disabled: false,
        variant: 'success',
        onClick: () => router.push('/learning')
      };
    }
    if (course.enrollmentStatus === 'full') {
      return {
        text: 'Kelas Penuh',
        disabled: true,
        variant: 'disabled'
      };
    }
    if (course.enrollmentStatus === 'closed') {
      return {
        text: 'Pendaftaran Ditutup',
        disabled: true,
        variant: 'disabled'
      };
    }
    if (!isProfileComplete) {
      return {
        text: 'Profil Belum Lengkap',
        disabled: true,
        variant: 'disabled'
      };
    }
    if (!allPrereqsMet) {
      return {
        text: 'Prasyarat Belum Terpenuhi',
        disabled: true,
        variant: 'disabled'
      };
    }
    if (course.isFree) {
      return {
        text: 'Daftar Sekarang',
        disabled: false,
        variant: 'primary',
        onClick: handleEnrollClick
      };
    }
    return {
      text: `Daftar - Rp ${course.price?.toLocaleString('id-ID')}`,
      disabled: false,
      variant: 'primary',
      onClick: handleEnrollClick
    };
  };

  const buttonState = getEnrollmentButtonState();

  return (
    <DashboardLayout>
      <div className="min-h-screen bg-stone-50">
        
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsLiked(!isLiked)}
          className="fixed top-24 right-6 z-50 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center border border-stone-100"
        >
          <Heart className={cn("w-5 h-5 transition-colors", isLiked ? "fill-rose-500 text-rose-500" : "text-stone-400")} />
        </motion.button>

        <div className="relative overflow-hidden">
          <div className={cn("absolute inset-0 bg-gradient-to-br", theme.gradient)}>
            <svg className="absolute top-0 left-0 w-full h-full opacity-30" viewBox="0 0 1000 800" preserveAspectRatio="xMidYMid slice">
              <circle cx="200" cy="200" r="300" fill="white" opacity="0.1" />
              <circle cx="800" cy="600" r="400" fill="white" opacity="0.08" />
              <ellipse cx="500" cy="400" rx="600" ry="300" fill="white" opacity="0.05" />
            </svg>
          </div>
          
          <div className="relative px-6 py-16 lg:py-24">
            <div className="max-w-6xl mx-auto">
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
              >
                <p className="text-white/80 text-lg mb-2">
                  Halo, {mockUserProfile.fullName.split(' ')[0]}! 👋
                </p>
                <p className="text-white/60 text-sm">
                  Kelas ini cocok untuk kamu yang tertarik dengan {course.categoryTags[0]}
                </p>
              </motion.div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                >
                  <nav className="flex items-center gap-2 text-sm text-white/70 mb-6">
                    <Link href="/konten" className="hover:text-white transition-colors">Jelajahi</Link>
                    <ChevronRight className="w-4 h-4" />
                    <span className="capitalize">{course.type}</span>
                  </nav>

                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                    {course.title}
                  </h1>

                  <p className="text-xl text-white/90 mb-8 leading-relaxed max-w-xl">
                    {course.description}
                  </p>

                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-2xl font-bold shadow-lg">
                      {course.partner.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white/70 text-sm">Dibuat dengan ❤️ oleh</p>
                      <p className="text-white font-semibold text-lg">{course.partner.name}</p>
                    </div>
                    {course.instructor && (
                      <>
                        <div className="w-px h-12 bg-white/30" />
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <p className="text-white/70 text-xs">Instruktur</p>
                            <p className="text-white font-medium">{course.instructor}</p>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <div className="flex items-center gap-6">
                    <div className="flex -space-x-3">
                      {[1, 2, 3, 4].map((i) => (
                        <div 
                          key={i}
                          className="w-10 h-10 rounded-full bg-white/20 border-2 border-white/30 flex items-center justify-center text-white text-xs font-bold"
                        >
                          {String.fromCharCode(64 + i)}
                        </div>
                      ))}
                    </div>
                    <div>
                      <div className="flex items-center gap-1 mb-1">
                        {[1, 2, 3, 4, 5].map((i) => (
                          <Star key={i} className="w-4 h-4 fill-yellow-300 text-yellow-300" />
                        ))}
                      </div>
                      <p className="text-white/80 text-sm">
                        <span className="font-semibold text-white">{formatNumber(course.enrolledCount)}</span> peserta sudah bergabung
                      </p>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="hidden lg:block"
                >
                  <div className="bg-white rounded-3xl shadow-2xl overflow-hidden transform rotate-1 hover:rotate-0 transition-transform duration-500">
                    <div className="relative aspect-video">
                      <Image 
                        src={course.thumbnail} 
                        alt={course.title} 
                        fill 
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                      
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.button 
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl"
                        >
                          <PlayCircle className="w-10 h-10 text-stone-800 ml-1" />
                        </motion.button>
                      </div>
                      
                      <div className="absolute bottom-4 left-4 right-4">
                        <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur rounded-full text-sm font-medium text-stone-800">
                          Preview Gratis
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          {course.isFree ? (
                            <span className="text-3xl font-bold text-emerald-600">Gratis</span>
                          ) : (
                            <span className="text-3xl font-bold text-stone-800">
                              Rp {course.price?.toLocaleString('id-ID')}
                            </span>
                          )}
                          <p className="text-stone-500 text-sm mt-1">Akses seumur hidup</p>
                        </div>
                        <div className="text-right">
                          {course.enrollmentStatus === 'open' ? (
                            <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                              Buka
                            </span>
                          ) : course.enrollmentStatus === 'full' ? (
                            <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-sm font-medium">
                              Penuh
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium">
                              Tutup
                            </span>
                          )}
                        </div>
                      </div>

                      {buttonState.variant === 'success' ? (
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={buttonState.onClick}
                          className="w-full py-4 bg-emerald-500 text-white font-bold rounded-2xl shadow-lg transition-all mb-3 flex items-center justify-center gap-2"
                        >
                          <Check className="w-5 h-5" />
                          {buttonState.text}
                        </motion.button>
                      ) : buttonState.variant === 'disabled' ? (
                        <button disabled className="w-full py-4 bg-stone-200 text-stone-500 font-bold rounded-2xl cursor-not-allowed mb-3">
                          {buttonState.text}
                        </button>
                      ) : (
                        <motion.button
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          onClick={buttonState.onClick}
                          className={cn(
                            "w-full py-4 text-white font-bold rounded-2xl shadow-lg transition-all mb-3",
                            "bg-gradient-to-r",
                            theme.gradient
                          )}
                        >
                          {buttonState.text}
                        </motion.button>
                      )}

                      {course.isFree && (
                        <p className="text-center text-stone-500 text-sm">
                          Jaminan 30 hari uang kembali
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white border-b border-stone-200">
          <div className="max-w-6xl mx-auto px-6 py-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: 'Durasi', value: course.duration, icon: Clock },
                { label: 'Tingkat', value: 'Pemula', icon: TrendingUp },
                { label: 'Metode', value: course.learningMethod, icon: MapPin },
                { label: 'Sertifikat', value: 'Ya', icon: Award },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-stone-100 rounded-xl flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-stone-600" />
                  </div>
                  <div>
                    <p className="text-stone-500 text-xs uppercase tracking-wide">{stat.label}</p>
                    <p className="font-semibold text-stone-800 capitalize">{stat.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 py-12">
          <div className="flex gap-2 mb-8 p-1 bg-stone-100 rounded-2xl w-fit">
            {[
              { id: 'overview', label: 'Ikhtisar' },
              { id: 'curriculum', label: 'Kurikulum' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "px-6 py-3 rounded-xl font-medium transition-all",
                  activeTab === tab.id 
                    ? "bg-white text-stone-800 shadow-sm" 
                    : "text-stone-500 hover:text-stone-700"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <AnimatePresence mode="wait">
                {activeTab === 'overview' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-8"
                  >
                    <section>
                      <h2 className="text-2xl font-bold text-stone-800 mb-6">
                        Apa yang akan kamu pelajari? 🎯
                      </h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {learningOutcomes.map((outcome, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white rounded-2xl p-6 border border-stone-100 hover:shadow-lg transition-shadow"
                          >
                            <div className={cn(
                              "w-12 h-12 rounded-2xl flex items-center justify-center mb-4",
                              `bg-${outcome.color}-100`
                            )}>
                              <outcome.icon className={cn("w-6 h-6", `text-${outcome.color}-600`)} />
                            </div>
                            <p className="text-stone-700 font-medium leading-relaxed">{outcome.text}</p>
                          </motion.div>
                        ))}
                      </div>
                    </section>

                    <section className="bg-white rounded-3xl p-8 border border-stone-100">
                      <h2 className="text-xl font-bold text-stone-800 mb-6">Skill yang akan kamu kuasai</h2>
                      <div className="flex flex-wrap gap-3">
                        {skills.map((skill, index) => (
                          <motion.span
                            key={index}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            className="px-4 py-2 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-full text-sm font-medium transition-colors cursor-default"
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </section>

                    <section className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-3xl p-8 border border-amber-100">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                          <Sparkles className="w-6 h-6 text-amber-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-stone-800 mb-2">
                            Sebelum mendaftar, pastikan kamu:
                          </h3>
                          <ul className="space-y-3 mt-4">
                            <li className="flex items-center gap-3">
                              {isProfileComplete ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                              ) : (
                                <div className="w-5 h-5 rounded-full border-2 border-amber-400 flex-shrink-0" />
                              )}
                              <span className={isProfileComplete ? "text-stone-600" : "text-stone-700 font-medium"}>
                                Profil lengkap {profileRequired}% (kamu: {profileCompletion}%)
                              </span>
                            </li>
                            <li className="flex items-center gap-3">
                              {allPrereqsMet ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                              ) : (
                                <div className="w-5 h-5 rounded-full border-2 border-amber-400 flex-shrink-0" />
                              )}
                              <span className={allPrereqsMet ? "text-stone-600" : "text-stone-700 font-medium"}>
                                {completedPrereqs} dari {prerequisites.length} prasyarat selesai
                              </span>
                            </li>
                          </ul>
                          
                          {!canEnroll && !isEnrolled && (
                            <div className="mt-6 flex gap-3">
                              {!isProfileComplete && (
                                <button 
                                  onClick={() => setShowProfileModal(true)}
                                  className="px-4 py-2 bg-white text-amber-700 font-medium rounded-xl border border-amber-200 hover:bg-amber-50 transition-colors"
                                >
                                  Lengkapi Profil
                                </button>
                              )}
                              {!allPrereqsMet && (
                                <button 
                                  onClick={() => setShowPrereqModal(true)}
                                  className="px-4 py-2 bg-amber-600 text-white font-medium rounded-xl hover:bg-amber-700 transition-colors"
                                >
                                  Lihat Prasyarat
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </section>
                  </motion.div>
                )}

                {activeTab === 'curriculum' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <div className="bg-white rounded-3xl p-8 border border-stone-100">
                      <h2 className="text-2xl font-bold text-stone-800 mb-2">Perjalanan Belajarmu</h2>
                      <p className="text-stone-500 mb-8">{mockCurriculum.length} minggu intensive learning</p>

                      <div className="space-y-4">
                        {mockCurriculum.map((module) => (
                          <div 
                            key={module.week}
                            className="border border-stone-200 rounded-2xl overflow-hidden"
                          >
                            <button
                              onClick={() => toggleWeek(module.week)}
                              className="w-full flex items-center gap-4 p-5 bg-stone-50 hover:bg-stone-100 transition-colors text-left"
                            >
                              <div className={cn(
                                "w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-bold",
                                `bg-${theme.primary}-100 text-${theme.primary}-700`
                              )}>
                                {module.week}
                              </div>
                              <div className="flex-1">
                                <h3 className="font-semibold text-stone-800">{module.title}</h3>
                                <p className="text-sm text-stone-500">{module.description}</p>
                              </div>
                              <div className="text-right">
                                <p className="text-sm text-stone-400">{module.items.length} aktivitas</p>
                                {expandedWeeks.includes(module.week) ? (
                                  <ChevronUp className="w-5 h-5 text-stone-400 mt-1" />
                                ) : (
                                  <ChevronDown className="w-5 h-5 text-stone-400 mt-1" />
                                )}
                              </div>
                            </button>
                            
                            <AnimatePresence>
                              {expandedWeeks.includes(module.week) && (
                                <motion.div
                                  initial={{ height: 0 }}
                                  animate={{ height: 'auto' }}
                                  exit={{ height: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className="p-5 space-y-3">
                                    {module.items.map((item, idx) => (
                                      <div 
                                        key={idx}
                                        className="flex items-center justify-between p-3 rounded-xl hover:bg-stone-50 transition-colors"
                                      >
                                        <div className="flex items-center gap-3">
                                          {item.type === 'video' && <PlayCircle className="w-5 h-5 text-rose-500" />}
                                          {item.type === 'reading' && <FileText className="w-5 h-5 text-amber-500" />}
                                          {item.type === 'quiz' && <Award className="w-5 h-5 text-violet-500" />}
                                          {item.type === 'assignment' && <BookOpen className="w-5 h-5 text-emerald-500" />}
                                          <div>
                                            <p className="font-medium text-stone-700">{item.title}</p>
                                            <p className="text-xs text-stone-400">{item.duration}</p>
                                          </div>
                                        </div>
                                        {item.isPreview && (
                                          <span className="px-3 py-1 bg-stone-100 text-stone-600 text-xs font-medium rounded-full">
                                            Gratis
                                          </span>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="space-y-6">
              <div className="bg-white rounded-3xl p-6 border border-stone-100 shadow-sm">
                <h3 className="font-bold text-stone-800 mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-rose-500" />
                  Progress Kamu
                </h3>
                
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-stone-500">Profil</span>
                      <span className="font-medium">{profileCompletion}%</span>
                    </div>
                    <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                      <div 
                        className={cn("h-full rounded-full transition-all", isProfileComplete ? "bg-emerald-500" : "bg-rose-500")}
                        style={{ width: `${profileCompletion}%` }}
                      />
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-stone-500">Prasyarat</span>
                      <span className="font-medium">{completedPrereqs}/{prerequisites.length}</span>
                    </div>
                    <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                      <div 
                        className={cn("h-full rounded-full transition-all", allPrereqsMet ? "bg-emerald-500" : "bg-amber-500")}
                        style={{ width: `${(completedPrereqs / prerequisites.length) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-stone-100 rounded-3xl p-6">
                <h3 className="font-bold text-stone-800 mb-4">Kamu mungkin juga suka</h3>
                <div className="space-y-3">
                  {mockContentItems.filter(c => c.id !== course.id).slice(0, 3).map((item) => (
                    <Link 
                      key={item.id}
                      href={`/konten/${item.slug}`}
                      className="block bg-white rounded-2xl p-4 hover:shadow-md transition-shadow"
                    >
                      <p className="font-medium text-stone-800 text-sm mb-1 line-clamp-1">{item.title}</p>
                      <p className="text-xs text-stone-500">{item.partner.name}</p>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-stone-200 p-4 z-40">
          {buttonState.variant === 'success' ? (
            <button 
              onClick={buttonState.onClick}
              className="w-full py-4 bg-emerald-500 text-white font-bold rounded-2xl flex items-center justify-center gap-2"
            >
              <Check className="w-5 h-5" />
              {buttonState.text}
            </button>
          ) : buttonState.variant === 'disabled' ? (
            <button disabled className="w-full py-4 bg-stone-200 text-stone-500 font-bold rounded-2xl">
              {buttonState.text}
            </button>
          ) : (
            <button 
              onClick={buttonState.onClick}
              className={cn("w-full py-4 text-white font-bold rounded-2xl bg-gradient-to-r", theme.gradient)}
            >
              {buttonState.text}
            </button>
          )}
        </div>

        {showEnrollmentModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-stone-800 mb-2">Konfirmasi Pendaftaran</h3>
                <p className="text-stone-600">
                  Kamu akan mendaftar di <span className="font-semibold">{course.title}</span>
                </p>
              </div>
              
              <div className="bg-stone-50 rounded-2xl p-4 mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-stone-600">Tipe</span>
                  <span className="font-medium capitalize">{course.type}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-stone-600">Durasi</span>
                  <span className="font-medium">{course.duration}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-stone-600">Biaya</span>
                  <span className="font-medium text-emerald-600">Gratis</span>
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setShowEnrollmentModal(false)}
                  className="flex-1 py-3 border border-stone-300 rounded-xl font-medium text-stone-700 hover:bg-stone-50"
                >
                  Batal
                </button>
                <button 
                  onClick={handleConfirmEnrollment}
                  disabled={isEnrolling}
                  className="flex-1 py-3 bg-teal-500 text-white rounded-xl font-medium hover:bg-teal-600 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isEnrolling ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Mendaftar...
                    </>
                  ) : (
                    'Konfirmasi'
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {showPaymentModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
            >
              <div className="text-center mb-6">
                <h3 className="text-2xl font-bold text-stone-800 mb-2">Pembayaran</h3>
                <p className="text-stone-600">Pilih metode pembayaran</p>
              </div>
              
              <div className="bg-stone-50 rounded-2xl p-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-stone-600">Total</span>
                  <span className="text-2xl font-bold text-stone-800">
                    Rp {course.price?.toLocaleString('id-ID')}
                  </span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {[
                  { id: 'qris', label: 'QRIS', icon: '💳' },
                  { id: 'transfer', label: 'Transfer Bank', icon: '🏦' },
                  { id: 'ewallet', label: 'E-Wallet', icon: '📱' },
                ].map((method) => (
                  <button
                    key={method.id}
                    onClick={() => setPaymentMethod(method.id as any)}
                    className={cn(
                      "w-full flex items-center gap-3 p-4 rounded-xl border-2 transition-all",
                      paymentMethod === method.id 
                        ? "border-teal-500 bg-teal-50" 
                        : "border-stone-200 hover:border-stone-300"
                    )}
                  >
                    <span className="text-2xl">{method.icon}</span>
                    <span className="font-medium">{method.label}</span>
                    {paymentMethod === method.id && (
                      <Check className="w-5 h-5 text-teal-500 ml-auto" />
                    )}
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setShowPaymentModal(false)}
                  className="flex-1 py-3 border border-stone-300 rounded-xl font-medium text-stone-700 hover:bg-stone-50"
                >
                  Batal
                </button>
                <button 
                  onClick={handlePayment}
                  disabled={isEnrolling}
                  className="flex-1 py-3 bg-teal-500 text-white rounded-xl font-medium hover:bg-teal-600 disabled:opacity-50 flex items-center justify-center gap-2"
                >
                  {isEnrolling ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Memproses...
                    </>
                  ) : (
                    'Bayar Sekarang'
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {showSuccessModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl text-center"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-stone-800 mb-2">
                Selamat! 🎉
              </h3>
              <p className="text-stone-600 mb-6">
                Kamu berhasil terdaftar di <span className="font-semibold">{course.title}</span>
              </p>
              
              <div className="bg-emerald-50 rounded-2xl p-4 mb-6 text-left">
                <p className="text-sm text-emerald-800 mb-2">Detail Pendaftaran:</p>
                <p className="text-stone-700">Kelas: {course.title}</p>
                <p className="text-stone-700">Status: Aktif</p>
                <p className="text-stone-700">Akses: Seumur hidup</p>
              </div>

              <div className="space-y-3">
                <button 
                  onClick={() => router.push('/learning')}
                  className="w-full py-4 bg-emerald-500 text-white font-bold rounded-2xl hover:bg-emerald-600 transition-colors"
                >
                  Mulai Belajar
                </button>
                <button 
                  onClick={() => setShowSuccessModal(false)}
                  className="w-full py-3 text-stone-600 font-medium hover:text-stone-800"
                >
                  Kembali ke Detail
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {showProfileModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-3xl p-6 max-w-md w-full">
              <h3 className="text-xl font-bold text-stone-800 mb-4">Lengkapi Profilmu ✨</h3>
              <p className="text-stone-600 mb-6">Kamu perlu melengkapi profil minimal {profileRequired}% untuk mendaftar.</p>
              <div className="bg-stone-50 rounded-xl p-4 mb-6">
                <p className="text-sm text-stone-600 mb-2">Yang perlu dilengkapi:</p>
                <ul className="text-sm text-stone-700 space-y-1">
                  <li>• Tanggal Lahir</li>
                  <li>• Alamat Domisili</li>
                  <li>• Universitas & Fakultas</li>
                  <li>• Jurusan & Tahun Masuk</li>
                </ul>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setShowProfileModal(false)} className="flex-1 py-3 border border-stone-300 rounded-xl font-medium">Nanti</button>
                <Link href="/profil" className="flex-1 py-3 bg-stone-800 text-white rounded-xl font-medium text-center">Lengkapi</Link>
              </div>
            </motion.div>
          </div>
        )}

        {showPrereqModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} className="bg-white rounded-3xl p-6 max-w-md w-full max-h-[80vh] overflow-y-auto">
              <h3 className="text-xl font-bold text-stone-800 mb-4">Prasyarat</h3>
              <div className="space-y-3 mb-6">
                {prerequisites.map((p) => (
                  <div key={p.id} className={cn("flex items-center justify-between p-4 rounded-xl", p.completed ? "bg-emerald-50" : "bg-stone-50")}>
                    <div className="flex items-center gap-3">
                      {p.completed ? <CheckCircle2 className="w-5 h-5 text-emerald-500" /> : <Lock className="w-5 h-5 text-stone-400" />}
                      <span className={p.completed ? "text-stone-700" : "text-stone-500"}>{p.name}</span>
                    </div>
                    {!p.completed && <Link href="#" className="text-sm text-teal-500 font-medium">Ambil</Link>}
                  </div>
                ))}
              </div>
              <button onClick={() => setShowPrereqModal(false)} className="w-full py-3 bg-stone-800 text-white rounded-xl font-medium">Mengerti</button>
            </motion.div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export const dynamic = 'force-dynamic';
export const dynamicParams = true;
