import { useState } from 'react';
import { BookOpen, Maximize2, Play, ShieldAlert, X } from 'lucide-react';
import type { Subject } from '../types';
import { mcSound } from '../utils/sound';

interface HonestyModalProps {
  subject: Subject;
  studentName: string;
  onCancel: () => void;
  onOpenStudyFirst: () => void;
  onConfirmStart: (mode: 'full' | 'quick', useFullscreen: boolean) => void;
}

export function HonestyModal({
  subject,
  studentName,
  onCancel,
  onOpenStudyFirst,
  onConfirmStart,
}: HonestyModalProps) {
  const [check1, setCheck1] = useState(false);
  const [check2, setCheck2] = useState(false);
  const [check3, setCheck3] = useState(false);
  const [mode, setMode] = useState<'full' | 'quick'>('full');
  const [useFullscreen, setUseFullscreen] = useState(true);

  const allChecked = check1 && check2 && check3;

  return (
    <div className="fixed inset-0 z-50 bg-[#0d0f14]/80 flex items-center justify-center p-3 sm:p-5 overflow-y-auto">
      <div className="mc-panel max-w-2xl w-full p-5 sm:p-6 space-y-5 my-auto">
        <div className="flex items-start justify-between gap-3 border-b-2 border-[#b8ae97] pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-[#8f221d] border-2 border-[#181a1f] flex items-center justify-center text-[#ffd84d] shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="font-mono text-[11px] font-bold text-[#8f221d] uppercase">
                PAKTA KEJUJURAN &amp; PENGAWAS UJIAN AKTIF
              </div>
              <h2 className="font-display font-extrabold text-lg sm:text-xl text-[#181a1f]">
                {subject.name} · {studentName}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={() => {
              mcSound.click();
              onCancel();
            }}
            className="mc-btn mc-btn-stone p-1.5"
            aria-label="Tutup dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Selector */}
        <div className="space-y-2">
          <div className="font-display font-bold text-sm text-[#181a1f]">
            Pilih Mode Simulasi SAS
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                mcSound.click();
                setMode('full');
              }}
              className={`p-3.5 text-left border-3 transition-transform cursor-pointer ${
                mode === 'full'
                  ? 'bg-[#d9f0d2] border-[#2f6c1e] shadow-[4px_4px_0_#181a1f]'
                  : 'bg-[#eae4d6] border-[#7f7460]'
              }`}
            >
              <div className="font-display font-extrabold text-sm text-[#181a1f]">
                Simulasi Penuh (Rekomendasi)
              </div>
              <div className="font-mono text-xs text-[#2f6c1e] font-bold mt-1">
                30 Soal Lengkap · 45 Menit
              </div>
              <div className="text-xs text-[#3a352c] mt-1">
                Menguji seluruh bab sesuai standar SAS sebenarnya.
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                mcSound.click();
                setMode('quick');
              }}
              className={`p-3.5 text-left border-3 transition-transform cursor-pointer ${
                mode === 'quick'
                  ? 'bg-[#fff2be] border-[#c28e15] shadow-[4px_4px_0_#181a1f]'
                  : 'bg-[#eae4d6] border-[#7f7460]'
              }`}
            >
              <div className="font-display font-extrabold text-sm text-[#181a1f]">
                Latihan Cepat Acak
              </div>
              <div className="font-mono text-xs text-[#9c6f09] font-bold mt-1">
                10 Soal Acak · 15 Menit
              </div>
              <div className="text-xs text-[#3a352c] mt-1">
                Cocok untuk pemanasan singkat sebelum mengulang penuh.
              </div>
            </button>
          </div>
        </div>

        {/* 3 Mandatory Checkboxes */}
        <div className="mc-panel-subtle p-4 space-y-3">
          <div className="font-display font-bold text-sm text-[#181a1f]">
            Centang 3 Janji Kejujuran Sebelum Masuk Ruang Ujian:
          </div>

          <label className="flex items-start gap-2.5 cursor-pointer text-xs sm:text-sm text-[#181a1f]">
            <input
              type="checkbox"
              checked={check1}
              onChange={(e) => setCheck1(e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-[#3b8526]"
            />
            <span>
              Saya mengerjakan ujian SAS ini dengan usaha sendiri tanpa membuka buku, catatan, kalkulator curang, atau bantuan AI/orang lain.
            </span>
          </label>

          <label className="flex items-start gap-2.5 cursor-pointer text-xs sm:text-sm text-[#181a1f]">
            <input
              type="checkbox"
              checked={check2}
              onChange={(e) => setCheck2(e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-[#3b8526]"
            />
            <span>
              Saya memahami bahwa berpindah tab, meminimalkan jendela, layar terbelah (split-screen), menyalin soal, klik kanan, atau keluar layar penuh akan otomatis tercatat di log kejujuran guru.
            </span>
          </label>

          <label className="flex items-start gap-2.5 cursor-pointer text-xs sm:text-sm text-[#181a1f]">
            <input
              type="checkbox"
              checked={check3}
              onChange={(e) => setCheck3(e.target.checked)}
              className="mt-0.5 w-4 h-4 accent-[#3b8526]"
            />
            <span>
              Saya siap menerima hasil akhir beserta kartu bukti PNG berstempel SHA-256 apa adanya sebagai bahan evaluasi jujur untuk ujian besok.
            </span>
          </label>
        </div>

        {/* Fullscreen toggle */}
        <label className="mc-slot p-3 flex items-center justify-between gap-3 cursor-pointer">
          <div className="flex items-center gap-2.5">
            <Maximize2 className="w-4 h-4 text-[#ffd84d] shrink-0" />
            <div>
              <div className="text-xs font-bold text-[#f8f6f0]">
                Aktifkan Mode Layar Penuh (Fullscreen) Selama Ujian
              </div>
              <div className="text-[11px] text-[#9ea7b8]">
                Membantu mencegah perpindahan aplikasi tidak sengaja.
              </div>
            </div>
          </div>
          <input
            type="checkbox"
            checked={useFullscreen}
            onChange={(e) => setUseFullscreen(e.target.checked)}
            className="w-4 h-4 accent-[#4fa834]"
          />
        </label>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t-2 border-[#b8ae97]">
          <button
            type="button"
            onClick={() => {
              mcSound.click();
              onOpenStudyFirst();
            }}
            className="mc-btn mc-btn-stone px-3.5 py-2 text-xs sm:text-sm"
          >
            <BookOpen className="w-4 h-4" />
            <span>Baca Materi Inti Dulu</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                mcSound.click();
                onCancel();
              }}
              className="mc-btn mc-btn-dark px-3.5 py-2 text-xs sm:text-sm"
            >
              <span>Batal</span>
            </button>
            <button
              type="button"
              disabled={!allChecked}
              onClick={() => {
                mcSound.select();
                onConfirmStart(mode, useFullscreen);
              }}
              className="mc-btn mc-btn-emerald px-4 py-2 text-xs sm:text-sm"
            >
              <Play className="w-4 h-4" />
              <span>Siap, Mulai Ujian!</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
