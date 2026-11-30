import { useEffect, useMemo, useRef, useState } from 'react';
import { Bot, Send, Volume2, VolumeX, X } from 'lucide-react';
import type { AppRoute } from '../types';
import { mcSound } from '../utils/sound';
import { speakText, stopSpeaking } from '../utils/speech';

interface LearningAssistantProps {
  route: AppRoute;
  subjectName?: string;
  chapterTitle?: string;
  questionPrompt?: string;
}

interface ChatMessage {
  id: string;
  role: 'assistant' | 'user';
  text: string;
}

export function LearningAssistant({
  route,
  subjectName,
  chapterTitle,
  questionPrompt,
}: LearningAssistantProps) {
  const [open, setOpen] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [pendingSpeech, setPendingSpeech] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const stageGreeting = useMemo(() => {
    if (route === 'exam') {
      return `Mode pengawas ujian aktif untuk ${subjectName || 'mapel ini'}. Kak Pintar tidak boleh memberikan jawaban soal selama ujian berlangsung. Fokus dan kerjakan dengan jujur ya!`;
    }
    if (route === 'study') {
      return `Kamu sedang membuka Materi Inti ${subjectName || ''}${chapterTitle ? `, bagian ${chapterTitle}` : ''}. Tanyakan konsep atau rumus apa saja yang masih membingungkan sebelum mulai ujian.`;
    }
    if (route === 'result') {
      return `Simulasi selesai! Gunakan tab Yang Salah Saja pada hasil ujian untuk meninjau kekeliruanmu sebelum mengulang latihan.`;
    }
    if (route === 'teacher') {
      return `Kamu berada di Panel Guru. Gunakan tab Rekap Nilai untuk memverifikasi kode segel SHA-256 pada kartu bukti PNG siswa atau menyinkronkan data ke Google Drive.`;
    }
    return `Halo! Saya Kak Pintar dari MauPintar Bimbingan Belajar. Masukkan namamu di beranda, pelajari Materi Inti, lalu uji kesiapan SAS Kelas 11 IPS.`;
  }, [route, subjectName, chapterTitle]);

  useEffect(() => {
    if (!open) return;
    setMessages([{ id: `greet-${Date.now()}`, role: 'assistant', text: stageGreeting }]);
    if (voiceEnabled) {
      const ok = speakText(stageGreeting, 'id-ID', {
        onError: () => setPendingSpeech(stageGreeting),
      });
      if (!ok) {
        setPendingSpeech(stageGreeting);
      }
    }
  }, [open, stageGreeting, voiceEnabled]);

  useEffect(() => {
    if (!pendingSpeech || !voiceEnabled) return;
    const unlock = () => {
      speakText(pendingSpeech, 'id-ID');
      setPendingSpeech(null);
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('pointerdown', unlock, { once: true });
    window.addEventListener('keydown', unlock, { once: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
  }, [pendingSpeech, voiceEnabled]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async (customText?: string) => {
    const query = (customText ?? input).trim();
    if (!query || loading) return;

    mcSound.click();
    if (!customText) setInput('');
    setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', text: query }]);
    setLoading(true);

    try {
      const res = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          route,
          subjectName,
          chapterTitle,
          questionPrompt,
          message: query,
        }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      const replyText =
        data.reply ||
        data.error ||
        'Maaf, asisten belajar sedang sibuk. Silakan baca kembali rangkuman bab pada Materi Inti.';
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', text: replyText },
      ]);
      if (voiceEnabled) {
        speakText(replyText, 'id-ID');
      }
    } catch {
      const fallback =
        'Koneksi ke server asisten terputus sementara. Coba ulangi beberapa saat lagi atau cek kembali Materi Inti.';
      setMessages((prev) => [
        ...prev,
        { id: `e-${Date.now()}`, role: 'assistant', text: fallback },
      ]);
    } finally {
      setLoading(false);
    }
  };

  if (!open) {
    return (
      <div className="fixed bottom-4 right-4 z-40 no-print">
        <button
          type="button"
          onClick={() => {
            mcSound.click();
            setOpen(true);
          }}
          className="mc-btn mc-btn-gold px-4 py-2.5 text-xs sm:text-sm"
        >
          <Bot className="w-4 h-4 shrink-0" />
          <span>Asisten Belajar · Kak Pintar</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 w-[calc(100vw-1.5rem)] max-w-sm mc-panel flex flex-col overflow-hidden no-print">
      {/* Drawer Header */}
      <div className="bg-[#181a1f] text-white px-3.5 py-2.5 border-b-2 border-[#0e1014] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Bot className="w-4 h-4 text-[#ffd84d]" />
          <div>
            <div className="font-display font-bold text-xs text-[#ffd84d]">
              Kak Pintar · Tutor Kelas 11 IPS
            </div>
            <div className="font-mono text-[10px] text-[#9ea7b8]">
              {route === 'exam' ? 'MODE PENGAWAS (ANTI-BOCORAN)' : 'PANDUAN & TANYA KONSEP'}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              mcSound.click();
              if (voiceEnabled) stopSpeaking();
              setVoiceEnabled((v) => !v);
            }}
            className="mc-btn mc-btn-dark p-1.5"
            title={voiceEnabled ? 'Matikan suara panduan' : 'Nyalakan suara panduan'}
          >
            {voiceEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => {
              mcSound.click();
              stopSpeaking();
              setOpen(false);
            }}
            className="mc-btn mc-btn-dark p-1.5"
            aria-label="Tutup asisten"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Chat Body */}
      <div
        ref={scrollRef}
        className="p-3 bg-[#f4f1ea] space-y-2.5 max-h-72 overflow-y-auto"
      >
        {messages.map((m) => (
          <div
            key={m.id}
            className={`p-2.5 text-xs leading-relaxed border-2 ${
              m.role === 'assistant'
                ? 'bg-[#ffffff] border-[#b8ae97] text-[#181a1f]'
                : 'bg-[#d9f0d2] border-[#2f6c1e] text-[#181a1f] ml-6'
            }`}
          >
            <div className="font-mono text-[10px] font-bold mb-0.5 text-[#524d42]">
              {m.role === 'assistant' ? 'KAK PINTAR' : 'KAMU'}
            </div>
            <div className="whitespace-pre-wrap">{m.text}</div>
          </div>
        ))}
        {loading && (
          <div className="text-xs font-mono text-[#524d42] px-2">
            Kak Pintar sedang menyusun penjelasan...
          </div>
        )}
      </div>

      {/* Quick Prompts */}
      {route !== 'exam' && (
        <div className="px-3 py-1.5 bg-[#eae4d6] border-t border-[#c8beaa] flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() =>
              handleSend(
                `Jelaskan konsep paling penting pada ${subjectName || 'persiapan SAS Kelas 11 IPS'} dengan bahasa singkat.`
              )
            }
            className="mc-btn mc-btn-stone px-2 py-1 text-[10px]"
          >
            Ringkas Konsep Inti
          </button>
          <button
            type="button"
            onClick={() =>
              handleSend('Apa trik paling efektif agar tidak terjebak pengecoh soal SAS?')
            }
            className="mc-btn mc-btn-stone px-2 py-1 text-[10px]"
          >
            Trik Anti-Pengecoh
          </button>
        </div>
      )}

      {/* Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-2.5 bg-[#eae4d6] border-t-2 border-[#b8ae97] flex gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={loading}
          placeholder={
            route === 'exam'
              ? 'Selama ujian hanya pengingat fokus...'
              : 'Tanya rumus, konsep, atau cara belajar...'
          }
          className="mc-input flex-1 text-xs py-1.5 px-2.5"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="mc-btn mc-btn-emerald px-3 py-1.5 text-xs"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  );
}
