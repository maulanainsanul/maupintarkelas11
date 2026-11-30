import { BookOpen, FileDown, Home, ShieldCheck } from 'lucide-react';
import type { AppRoute } from '../types';
import { mcSound } from '../utils/sound';

interface HeaderProps {
  route: AppRoute;
  examLocked: boolean;
  onNavigate: (route: AppRoute) => void;
  onDownloadAllPdf: () => void;
}

export function Header({
  route,
  examLocked,
  onNavigate,
  onDownloadAllPdf,
}: HeaderProps) {
  const handleNav = (target: AppRoute) => {
    if (examLocked) return;
    mcSound.click();
    onNavigate(target);
  };

  return (
    <header className="sticky top-0 z-40 no-print">
      <div className="bg-[#181a1f] border-b-2 border-[#0e1014] text-[#f8f6f0]">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 sm:gap-4">
          {/* Left Zone: Logo + Brand */}
          <button
            type="button"
            disabled={examLocked}
            onClick={() => handleNav('home')}
            className="flex items-center gap-2.5 text-left group disabled:opacity-60 cursor-pointer shrink-0"
          >
            <div className="w-10 h-10 bg-[#f4f1ea] border-2 border-[#ffd84d] p-0.5 shrink-0 mc-logo-float">
              <img
                src="/assets/aistudio/logo_maupintar_282e2273.png"
                alt="Logo MauPintar Bimbingan Belajar"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="leading-tight">
              <div className="font-display font-extrabold text-sm sm:text-base text-[#ffd84d] tracking-tight">
                SAS Pintar · MauPintar
              </div>
              <div className="font-mono text-[10px] sm:text-[11px] text-[#c4cbd6]">
                KELAS 11 SMA IPS · SEMESTER GANJIL
              </div>
            </div>
          </button>

          {/* Center Zone: Primary Actions */}
          <nav className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              disabled={examLocked}
              onClick={() => handleNav('home')}
              className={`mc-btn px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm ${
                route === 'home' ? 'mc-btn-gold' : 'mc-btn-dark'
              }`}
            >
              <Home className="w-4 h-4 shrink-0" />
              <span>Beranda</span>
            </button>
            <button
              type="button"
              disabled={examLocked}
              onClick={() => handleNav('study')}
              className={`mc-btn px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm ${
                route === 'study' ? 'mc-btn-gold' : 'mc-btn-dark'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>Materi Inti</span>
            </button>
            <button
              type="button"
              disabled={examLocked}
              onClick={() => {
                if (examLocked) return;
                mcSound.click();
                onDownloadAllPdf();
              }}
              className="mc-btn mc-btn-emerald px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm"
            >
              <FileDown className="w-4 h-4 shrink-0" />
              <span>Print Out Materi</span>
            </button>
          </nav>

          {/* Right Zone: Teacher Panel */}
          <div className="shrink-0">
            <button
              type="button"
              disabled={examLocked}
              onClick={() => handleNav('teacher')}
              className={`mc-btn px-3 py-1.5 text-xs sm:text-sm ${
                route === 'teacher' ? 'mc-btn-gold' : 'mc-btn-stone'
              }`}
            >
              <ShieldCheck className="w-4 h-4 shrink-0" />
              <span>Panel Guru</span>
            </button>
          </div>
        </div>
      </div>
      <div className="mc-grass-strip" />
      <div className="mc-dirt-strip" />
    </header>
  );
}
