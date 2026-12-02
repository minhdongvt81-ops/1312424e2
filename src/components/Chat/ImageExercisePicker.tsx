import React, { useRef } from 'react';
import { SAMPLE_EXERCISE_PRESETS } from '../../data/mockData';
import { Camera, Upload, X, Check, Image as ImageIcon } from 'lucide-react';

interface ImageExercisePickerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectExercise: (exercise: { title: string; content: string; imageBase64?: string }) => void;
}

export const ImageExercisePicker: React.FC<ImageExercisePickerProps> = ({
  isOpen,
  onClose,
  onSelectExercise,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // Preset SVG placeholder generators for realistic school exercises
  const getPresetSvgDataUrl = (subject: string, title: string) => {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="240" viewBox="0 0 400 240">
        <rect width="400" height="240" fill="#f8fafc" rx="16"/>
        <rect x="10" y="10" width="380" height="220" fill="#ffffff" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4" rx="12"/>
        <rect x="24" y="24" width="80" height="26" fill="#0891b2" rx="6"/>
        <text x="64" y="42" fill="#ffffff" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">${subject}</text>
        <text x="24" y="80" fill="#1e293b" font-family="sans-serif" font-size="15" font-weight="bold">${title}</text>
        <circle cx="200" cy="150" r="45" fill="#ecfeff" stroke="#0891b2" stroke-width="2"/>
        <line x1="160" y1="150" x2="240" y2="150" stroke="#0e7490" stroke-width="2"/>
        <line x1="200" y1="105" x2="200" y2="195" stroke="#0e7490" stroke-width="2"/>
        <text x="200" y="215" fill="#64748b" font-family="sans-serif" font-size="11" text-anchor="middle">Hình vẽ minh họa bài toán mẫu</text>
      </svg>
    `;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const base64 = reader.result as string;
      onSelectExercise({
        title: file.name.replace(/\.[^/.]+$/, ''),
        content: `Đề bài từ ảnh chụp: ${file.name}. Em nhờ Sóc Tri Thức hướng dẫn cách làm từng bước giúp em với ạ!`,
        imageBase64: base64,
      });
      onClose();
    };
    reader.readAsDataURL(file);
  };

  const handleSelectPreset = (preset: typeof SAMPLE_EXERCISE_PRESETS[0]) => {
    const sampleImage = getPresetSvgDataUrl(preset.subject, preset.title);
    onSelectExercise({
      title: preset.title,
      content: `[${preset.subject}] ${preset.title}:\n${preset.content}`,
      imageBase64: sampleImage,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-2xl overflow-hidden rounded-[28px] bg-white p-6 shadow-2xl border border-cyan-100 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-800">
              <Camera className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Gửi Ảnh Bài Tập Cho Sóc Tri Thức
              </h3>
              <p className="text-xs text-slate-500">
                Tải ảnh bài tập thật từ máy hoặc chọn nhanh bài toán mẫu để thử nghiệm.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto py-4 space-y-4 flex-1 pr-1">
          {/* Real Upload Box */}
          <div
            onClick={() => fileInputRef.current?.click()}
            className="group cursor-pointer rounded-2xl border-2 border-dashed border-cyan-200 bg-cyan-50/40 p-5 text-center transition hover:border-cyan-500 hover:bg-cyan-50"
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept="image/*"
              className="hidden"
            />
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-600 text-white shadow-sm group-hover:scale-105 transition-transform">
              <Upload className="h-6 w-6" />
            </div>
            <h4 className="mt-2 text-sm font-bold text-slate-800">
              Tải ảnh bài tập từ máy tính hoặc điện thoại
            </h4>
            <p className="mt-1 text-xs text-slate-500">
              Hỗ trợ PNG, JPG, JPEG, WEBP. Ảnh rõ nét chữ viết hoặc hình học.
            </p>
          </div>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="border-t border-slate-200 w-full" />
            <span className="bg-white px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Hoặc chọn bài toán mẫu thử nhanh
            </span>
          </div>

          {/* Preset Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SAMPLE_EXERCISE_PRESETS.map((preset) => (
              <div
                key={preset.id}
                onClick={() => handleSelectPreset(preset)}
                className="group cursor-pointer rounded-2xl border border-slate-200 bg-slate-50/50 p-3.5 hover:border-cyan-400 hover:bg-cyan-50/30 transition-all shadow-xs hover:shadow-md flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="rounded-md bg-cyan-100 px-2 py-0.5 text-[10px] font-bold text-cyan-800">
                      {preset.subject}
                    </span>
                    <span className="text-[10px] text-slate-400 group-hover:text-cyan-800 flex items-center gap-1 font-medium">
                      <ImageIcon className="h-3 w-3" /> Ảnh mẫu
                    </span>
                  </div>
                  <h5 className="text-xs font-bold text-slate-800 group-hover:text-cyan-800 transition line-clamp-1">
                    {preset.title}
                  </h5>
                  <p className="mt-1 text-[11px] text-slate-600 line-clamp-2">
                    {preset.content}
                  </p>
                </div>

                <div className="mt-3 flex items-center justify-between pt-2 border-t border-slate-200/60 text-[11px] text-cyan-800 font-semibold">
                  <span>Dùng bài mẫu này</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-slate-100 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
};
