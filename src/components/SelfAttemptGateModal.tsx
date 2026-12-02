import React, { useState } from 'react';
import { ShieldCheck, Sparkles, X, ArrowRight, Lightbulb, AlertCircle } from 'lucide-react';

interface SelfAttemptGateModalProps {
  isOpen: boolean;
  questionTitle?: string;
  onClose: () => void;
  onSubmitAttempt: (attemptText: string) => void;
  onBypassWithoutReward: () => void;
}

export const SelfAttemptGateModal: React.FC<SelfAttemptGateModalProps> = ({
  isOpen,
  questionTitle = 'Bài tập hiện tại',
  onClose,
  onSubmitAttempt,
  onBypassWithoutReward,
}) => {
  const [attemptText, setAttemptText] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const quickChips = [
    'Em đã xác định được công thức nền tảng của bài',
    'Em biến đổi được bước đầu tiên của vế trái',
    'Em đã tìm ra điều kiện xác định của bài toán',
    'Em vẽ hình và xác định được các yếu tố vuông góc/song song',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!attemptText.trim() || attemptText.trim().length < 5) {
      setErrorMsg('Bạn hãy viết ít nhất một vài từ mô tả ý tưởng hoặc bước làm của bạn nhé!');
      return;
    }
    setErrorMsg('');
    onSubmitAttempt(attemptText.trim());
    setAttemptText('');
  };

  const handleChipClick = (chip: string) => {
    setAttemptText((prev) => (prev ? `${prev} - ${chip}` : chip));
    setErrorMsg('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-xl overflow-hidden rounded-[28px] bg-white p-6 shadow-2xl border border-cyan-100 sm:p-7">
        {/* Decorative Top Accent Bar */}
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-cyan-600 via-teal-500 to-amber-500" />

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header Badge & Title */}
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-800 text-2xl shadow-xs">
            🛡️
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-2.5 py-0.5 text-xs font-semibold text-cyan-800 border border-cyan-200 mb-1">
              <ShieldCheck className="h-3.5 w-3.5 text-cyan-700" />
              Cổng Tự Thử ThinkBridge
            </div>
            <h3 className="text-lg font-bold text-slate-900">
              Khoan đã! Bạn hãy thử tư duy một chút nhé!
            </h3>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              Để kiến thức thật sự là của bạn, hãy ghi lại ít nhất{' '}
              <strong className="text-cyan-800 font-semibold">1 bước làm hoặc hướng suy nghĩ ban đầu</strong>.
            </p>
          </div>
        </div>

        {/* Reward Motivation Banner */}
        <div className="mt-4 flex items-center justify-between rounded-2xl bg-amber-50 p-3 text-xs border border-amber-200">
          <div className="flex items-center gap-2 text-amber-900 font-medium">
            <span className="text-lg">🐿️</span>
            <span>Viết bước tự thử để nhận thưởng ngay:</span>
          </div>
          <div className="flex items-center gap-2 font-bold text-amber-900">
            <span className="rounded-md bg-white px-2 py-0.5 border border-amber-300 text-cyan-800">
              +50 Điểm
            </span>
            <span className="rounded-md bg-white px-2 py-0.5 border border-amber-300 text-amber-800 flex items-center gap-1">
              +3 🌰
            </span>
          </div>
        </div>

        {/* Problem context snippet */}
        {questionTitle && (
          <div className="mt-3 text-xs text-slate-500 italic bg-slate-50 p-2.5 rounded-xl border border-slate-100 line-clamp-1">
            📌 Đang giải bài: {questionTitle}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5 flex items-center justify-between">
              <span>Ý tưởng / Bước làm thử của bạn:</span>
              <span className="text-[11px] text-slate-400 font-normal">
                (Dù đúng hay sai đều được cộng điểm nỗ lực!)
              </span>
            </label>
            <textarea
              rows={3}
              value={attemptText}
              onChange={(e) => {
                setAttemptText(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              placeholder="Ví dụ: Em nghĩ bài này dùng định lý Sin, em tính được cạnh AB = 6cm nhưng chưa biết tính góc C..."
              className="w-full rounded-2xl border border-slate-200 p-3 text-sm text-slate-800 placeholder-slate-400 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100 focus:outline-none transition"
              autoFocus
            />
            {errorMsg && (
              <div className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                <AlertCircle className="h-3.5 w-3.5" />
                {errorMsg}
              </div>
            )}
          </div>

          {/* Quick Idea Chips */}
          <div>
            <p className="text-[11px] font-medium text-slate-500 mb-1.5 flex items-center gap-1">
              <Lightbulb className="h-3 w-3 text-amber-600" />
              Gợi ý chọn nhanh nếu đang bị nghẽn suy nghĩ:
            </p>
            <div className="flex flex-wrap gap-1.5">
              {quickChips.map((chip, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleChipClick(chip)}
                  className="rounded-lg bg-slate-100 hover:bg-cyan-50 hover:text-cyan-800 hover:border-cyan-200 border border-slate-200/60 px-2 py-1 text-[11px] text-slate-600 transition-colors text-left"
                >
                  + {chip}
                </button>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="mt-6 pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBypassWithoutReward}
              className="text-xs text-slate-400 hover:text-slate-600 underline transition order-2 sm:order-1"
            >
              Em thật sự chưa nghĩ ra (Mở lời giải - Không nhận hạt dẻ)
            </button>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-800 via-cyan-700 to-teal-700 hover:from-cyan-900 hover:to-teal-800 text-white font-semibold px-5 py-2.5 text-sm shadow-md shadow-cyan-900/10 transition-all hover:shadow-lg active:scale-98 order-1 sm:order-2"
            >
              <Sparkles className="h-4 w-4 text-amber-300" />
              <span>Gửi bước tự thử & Mở giải</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
