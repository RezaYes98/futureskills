import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'jt';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'rb';
  }
  return num.toString();
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date);
}

export function getContentTypeLabel(type: string): string {
  const labels: Record<string, string> = {
    perkuliahan: 'Perkuliahan',
    kelas: 'Kelas',
    event: 'Event',
    all: 'Semua',
  };
  return labels[type] || type;
}

export function getContentTypeDescription(type: string): string {
  const descriptions: Record<string, string> = {
    perkuliahan: 'Kelas live dengan instruktur profesional',
    kelas: 'Belajar mandiri dengan video dan materi',
    event: 'Webinar dan workshop satu kali',
  };
  return descriptions[type] || '';
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    upcoming: 'Akan Datang',
    ongoing: 'Sedang Berlangsung',
    completed: 'Selesai',
    open: 'Pendaftaran Dibuka',
    closed: 'Pendaftaran Ditutup',
    full: 'Kelas Penuh',
  };
  return labels[status] || status;
}

export function getEnrollmentButtonState(
  canEnroll: boolean,
  blockReason: string | null,
  contentType: string
): { text: string; disabled: boolean; variant: 'primary' | 'secondary' | 'disabled' } {
  if (canEnroll) {
    return { text: 'Daftar Sekarang', disabled: false, variant: 'primary' };
  }

  if (blockReason === 'prerequisites') {
    return { text: 'Prasyarat Belum Terpenuhi', disabled: true, variant: 'disabled' };
  }

  if (blockReason === 'profile') {
    return { text: 'Profil Belum Lengkap', disabled: true, variant: 'disabled' };
  }

  if (blockReason === 'closed') {
    return { text: 'Pendaftaran Ditutup', disabled: true, variant: 'disabled' };
  }

  return { text: 'Daftar', disabled: true, variant: 'disabled' };
}
