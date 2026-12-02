import React, { useEffect } from 'react';
import { Sparkles, Trophy, CheckCircle, X } from 'lucide-react';

interface MascotToastProps {
  show: boolean;
  pointsAdded: number;
  chestnutsAdded: number;
  title?: string;
  message?: string;
  onClose: () => void;
}

export const MascotToast: React.FC<MascotToastProps> = ({
  show,
  pointsAdded,
  chestnutsAdded,
  title = 'Tuyệt vời! Tinh thần tự học đáng khen!',
  message = 'Bạn đã tự mình suy nghĩ và viết bước giải trước khi xem đáp án.',
  onClose,
}) => {
  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [show, onClose]);

  if (!show) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md w-[calc(100vw-3rem)] animate-bounce-short">
      <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-r from-cyan-900 via-cyan-800 to-teal-800 p-0.5 shadow-xl shadow-cyan-950/20">
        <div className="relative rounded-[25px] bg-slate-900/95 p-4 sm:p-5 text-white backdrop-blur-md">
          {/* Decorative background glow */}
          <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-amber-500/20 blur-xl pointer-events-none" />
          <div className="absolute -left-8 -bottom-8 h-24 w-24 rounded-full bg-cyan-500/20 blur-xl pointer-events-none" />

          <div className="flex items-start gap-3.5 relative z-10">
            {/* Mascot Avatar with chestnut */}
            <div className="relative flex-shrink-0">
              <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-amber-500 to-amber-300 p-1 shadow-md shadow-amber-500/30 flex items-center justify-center text-3xl">
                🐿️
              </div>
              <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full bg-cyan-500 text-xs shadow">
                🌰
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/20 px-2 py-0.5 text-xs font-semibold text-amber-300 border border-amber-500/30">
                    <Sparkles className="h-3 w-3" />
                    Thưởng Tự Thử
                  </span>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <h4 className="mt-1 text-sm font-bold text-white leading-snug">
                {title}
              </h4>
              <p className="mt-0.5 text-xs text-slate-300 line-clamp-2">
                {message}
              </p>

              {/* Bonus Rewards Pills */}
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {pointsAdded > 0 && (
                  <div className="inline-flex items-center gap-1 rounded-full bg-cyan-500/20 px-2.5 py-1 text-xs font-bold text-cyan-300 border border-cyan-400/30">
                    <Trophy className="h-3.5 w-3.5 text-cyan-400" />
                    +{pointsAdded} Điểm Tư Duy
                  </div>
                )}
                {chestnutsAdded > 0 && (
                  <div className="inline-flex items-center gap-1 rounded-full bg-amber-500/25 px-2.5 py-1 text-xs font-bold text-amber-300 border border-amber-400/40 animate-pulse">
                    <span className="text-sm">🌰</span>
                    +{chestnutsAdded} Hạt Dẻ
                  </div>
                )}
                <div className="inline-flex items-center gap-1 text-[11px] text-teal-300 ml-auto">
                  <CheckCircle className="h-3.5 w-3.5" />
                  Đã ghi vào sổ tư duy
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
