import { useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Download, X, Share2 } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { downloadVCard } from '../utils/vcard';

interface QrCardModalProps {
  open: boolean;
  onClose: () => void;
  isDark: boolean;
}

export function QrCardModal({ open, onClose, isDark }: QrCardModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const shareUrl = typeof window !== 'undefined' ? window.location.href : PROFILE.websiteUrl;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="디지털 QR 명함"
        className={`relative w-full max-w-sm rounded-3xl border p-6 shadow-2xl transition-all ${
          isDark
            ? 'border-zinc-800 bg-zinc-900 text-zinc-100'
            : 'border-zinc-200 bg-white text-zinc-900'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="닫기"
          className={`absolute right-4 top-4 rounded-full p-2 transition ${
            isDark ? 'text-zinc-400 hover:bg-zinc-800 hover:text-white' : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
          }`}
        >
          <X className="h-5 w-5" />
        </button>

        <div className="flex flex-col items-center text-center">
          <div className="mb-2 inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-400">
            <Share2 className="h-3.5 w-3.5" />
            Digital Business Card
          </div>
          <h3 className="text-xl font-bold tracking-tight">
            {PROFILE.nameKo} <span className="font-normal text-zinc-400">/ {PROFILE.nameEn}</span>
          </h3>
          <p className={`mt-1 text-xs ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
            {PROFILE.title}
          </p>

          <div className="my-6 rounded-2xl bg-white p-4 shadow-inner ring-1 ring-zinc-200">
            <QRCodeSVG
              value={shareUrl}
              size={184}
              bgColor="#ffffff"
              fgColor="#09090b"
              level="M"
            />
          </div>

          <p className={`mb-5 text-xs leading-relaxed ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>
            스마트폰 카메라로 QR 코드를 스캔하면<br />현재 포트폴리오 명함 페이지로 바로 연결됩니다.
          </p>

          <button
            onClick={downloadVCard}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            <Download className="h-4 w-4" />
            연락처에 바로 저장 (.vcf)
          </button>
        </div>
      </div>
    </div>
  );
}
