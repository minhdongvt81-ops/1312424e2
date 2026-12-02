import React from 'react';
import { UserRole } from '../../types';
import {
  MessageCircle,
  LayoutDashboard,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Gift,
  HelpCircle,
  Award,
  Zap,
} from 'lucide-react';

interface WelcomeHeroProps {
  role: UserRole;
  onGoToChat: () => void;
  onGoToTeacherDashboard: () => void;
  onOpenRoleModal: () => void;
}

export const WelcomeHero: React.FC<WelcomeHeroProps> = ({
  role,
  onGoToChat,
  onGoToTeacherDashboard,
  onOpenRoleModal,
}) => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* HERO SECTION */}
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-r from-cyan-900 via-cyan-800 to-teal-800 p-8 sm:p-12 text-white shadow-xl">
        {/* Glow ambient background elements */}
        <div className="absolute -right-12 -top-12 h-64 w-64 rounded-full bg-amber-500/20 blur-3xl pointer-events-none" />
        <div className="absolute -left-12 -bottom-12 h-64 w-64 rounded-full bg-cyan-400/20 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl">
          {/* Slogan Capsule */}
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1 text-xs font-semibold text-cyan-200 backdrop-blur-md mb-4 border border-white/15 shadow-2xs">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            <span>Hỏi AI thông minh – Tự nghĩ trước khi xem đáp án</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
            Nền Tảng AI Học Tập <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-200 to-teal-200">
              Có Trách Nhiệm & Tự Chủ
            </span>
          </h1>

          <p className="mt-4 text-sm sm:text-base text-cyan-100 leading-relaxed max-w-2xl">
            ThinkBridge trang bị trợ lý sư phạm <strong>Sóc Tri Thức 🐿️</strong> hướng dẫn từng bước thay vì giải hộ ngay, kết hợp bảng điều khiển theo dõi mức độ phụ thuộc AI cho giáo viên.
          </p>

          {/* 2 MAIN CTA BUTTONS */}
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <button
              onClick={onGoToChat}
              className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold px-6 py-3.5 text-sm shadow-lg shadow-amber-900/20 hover:shadow-xl active:scale-98 transition group"
            >
              <MessageCircle className="h-5 w-5" />
              <span>Vào Học Với AI Sóc Tri Thức</span>
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onGoToTeacherDashboard}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white/15 hover:bg-white/20 text-white font-bold px-5 py-3.5 text-sm backdrop-blur-md border border-white/20 active:scale-98 transition"
            >
              <LayoutDashboard className="h-4 w-4 text-cyan-200" />
              <span>Xem Dashboard Giáo Viên</span>
            </button>
          </div>

          {/* Live quick switcher note */}
          <div className="mt-6 flex items-center gap-2 text-xs text-cyan-200/90">
            <span>Đang đóng vai:</span>
            <button
              onClick={onOpenRoleModal}
              className="underline font-bold text-white hover:text-amber-300 transition"
            >
              {role === 'student' ? 'Học sinh (Nguyễn Hải Đăng)' : 'Giáo viên (Cô Hoàng Mai)'} • [Nhấn để đổi vai]
            </button>
          </div>
        </div>
      </div>

      {/* 3 STEPS: CÁCH DÙNG TRỰC QUAN */}
      <div className="mt-12">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="rounded-full bg-cyan-100 px-3 py-1 text-xs font-bold text-cyan-800">
            Quy Trình Sư Phạm 3 Bước
          </span>
          <h2 className="mt-2 text-xl sm:text-2xl font-black text-slate-900">
            Cách ThinkBridge Giúp Bạn Thông Minh Hơn Mỗi Ngày
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Step 1 */}
          <div className="relative rounded-[28px] bg-white border border-cyan-100 p-6 shadow-xs hover:shadow-md transition">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-800 font-black text-lg mb-4">
              1
            </div>
            <h3 className="text-base font-bold text-slate-900">
              1. Hỏi Bài Tập Bằng Chữ Hoặc Ảnh
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Gõ nội dung câu hỏi hoặc tải ảnh bài tập lên. AI nhận diện và tóm tắt dữ kiện quan trọng, không bao giờ "giải hộ một lèo".
            </p>
          </div>

          {/* Step 2 */}
          <div className="relative rounded-[28px] bg-white border border-cyan-100 p-6 shadow-xs hover:shadow-md transition">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-100 text-amber-800 font-black text-lg mb-4">
              2
            </div>
            <h3 className="text-base font-bold text-slate-900">
              2. Nhận Gợi Ý Nấc & Tự Thử
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Bấm <code>💡 Gợi ý thêm</code> để AI dẫn dắt công thức nền tảng. Khi muốn mở giải, bạn cần viết ít nhất 1 bước tự suy nghĩ qua <strong>Cổng Tự Thử</strong>.
            </p>
          </div>

          {/* Step 3 */}
          <div className="relative rounded-[28px] bg-white border border-cyan-100 p-6 shadow-xs hover:shadow-md transition">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-100 text-teal-800 font-black text-lg mb-4">
              3
            </div>
            <h3 className="text-base font-bold text-slate-900">
              3. Thưởng Hạt Dẻ 🌰 & Báo Cáo Giáo Viên
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
              Mỗi bước tự thử đem về <strong>+50 điểm & +3 hạt dẻ</strong> để đổi trà sữa hoặc dụng cụ học tập. Thầy cô nắm rõ học sinh nào tự chủ hay đang phụ thuộc AI.
            </p>
          </div>
        </div>
      </div>

      {/* QUICK VALUE PROPOSITION CARDS */}
      <div className="mt-12 rounded-[28px] bg-slate-100/70 p-6 sm:p-8 border border-slate-200/80">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-white text-cyan-800 shadow-2xs">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Không giải hộ</h4>
              <p className="text-[11px] text-slate-500">Kích thích tự lập</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-white text-amber-600 shadow-2xs">
              <Zap className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Tự thử trước khi mở</h4>
              <p className="text-[11px] text-slate-500">Cổng chặn thông minh</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-white text-teal-600 shadow-2xs">
              <Gift className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Đổi quà hạt dẻ</h4>
              <p className="text-[11px] text-slate-500">Động lực học tập tích cực</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-white text-cyan-800 shadow-2xs">
              <LayoutDashboard className="h-5 w-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-900">Giám sát giáo viên</h4>
              <p className="text-[11px] text-slate-500">Can thiệp sư phạm kịp thời</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
