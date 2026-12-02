import React from 'react';
import { UserRole } from '../types';
import { GraduationCap, BookOpen, Check, X, Shield, ArrowRight } from 'lucide-react';

interface RoleLoginModalProps {
  isOpen: boolean;
  currentRole: UserRole;
  onClose: () => void;
  onSelectRole: (role: UserRole) => void;
}

export const RoleLoginModal: React.FC<RoleLoginModalProps> = ({
  isOpen,
  currentRole,
  onClose,
  onSelectRole,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg overflow-hidden rounded-[28px] bg-white p-6 shadow-2xl border border-cyan-100 sm:p-7">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="text-center">
          <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-100 text-3xl mb-3 shadow-inner">
            🐿️
          </div>
          <h3 className="text-xl font-bold text-slate-900">
            Chọn Vai Trò Trải Nghiệm Demo
          </h3>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">
            Hệ thống ThinkBridge hỗ trợ phân quyền 2 góc nhìn thực tế: Học sinh tự học & Giáo viên theo dõi.
          </p>
        </div>

        {/* 2 Role Cards */}
        <div className="mt-6 space-y-3.5">
          {/* Student Card */}
          <div
            onClick={() => {
              onSelectRole('student');
              onClose();
            }}
            className={`group cursor-pointer rounded-2xl border-2 p-4 transition-all duration-200 ${
              currentRole === 'student'
                ? 'border-cyan-600 bg-cyan-50/50 shadow-md ring-2 ring-cyan-100'
                : 'border-slate-200 hover:border-cyan-300 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-cyan-600 text-white shadow-sm">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    Học Sinh Demo (Nguyễn Hải Đăng)
                    {currentRole === 'student' && (
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-cyan-100 px-2 py-0.5 text-[10px] font-semibold text-cyan-800">
                        <Check className="h-3 w-3" /> Đang chọn
                      </span>
                    )}
                  </h4>
                  <span className="text-xs font-semibold text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200">
                    18 🌰 Hạt Dẻ
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  Lớp 10A1 • Hỏi bài qua AI Sóc Tri Thức, nhận gợi ý theo nấc, tự thử nhận thưởng, đổi quà.
                </p>
              </div>
            </div>
          </div>

          {/* Teacher Card */}
          <div
            onClick={() => {
              onSelectRole('teacher');
              onClose();
            }}
            className={`group cursor-pointer rounded-2xl border-2 p-4 transition-all duration-200 ${
              currentRole === 'teacher'
                ? 'border-cyan-600 bg-cyan-50/50 shadow-md ring-2 ring-cyan-100'
                : 'border-slate-200 hover:border-cyan-300 hover:bg-slate-50'
            }`}
          >
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-amber-600 text-white shadow-sm">
                <BookOpen className="h-6 w-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                    Giáo Viên Demo (Cô Hoàng Mai)
                    {currentRole === 'teacher' && (
                      <span className="inline-flex items-center gap-0.5 rounded-full bg-cyan-100 px-2 py-0.5 text-[10px] font-semibold text-cyan-800">
                        <Check className="h-3 w-3" /> Đang chọn
                      </span>
                    )}
                  </h4>
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-cyan-800 bg-cyan-50 px-2 py-0.5 rounded-md border border-cyan-200">
                    <Shield className="h-3 w-3 text-cyan-700" /> Quản Trị
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-600">
                  GV Toán & Chủ nhiệm 10A1 • Xem Dashboard phân tích nguy cơ phụ thuộc AI, lọc ngày, ghi chú can thiệp.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-6 rounded-2xl bg-slate-50 p-3 text-center text-xs text-slate-500 border border-slate-100">
          💡 Bạn có thể chuyển đổi vai trò bất kỳ lúc nào ngay trên thanh Header.
        </div>
      </div>
    </div>
  );
};
