import React, { useState } from 'react';
import { UserRole, UserProfile } from '../types';
import {
  MessageCircle,
  BookOpen,
  Trophy,
  LayoutDashboard,
  Sparkles,
  ChevronDown,
  UserCheck,
  Menu,
  X,
  Home,
  LogOut,
  RefreshCw,
} from 'lucide-react';

interface HeaderProps {
  currentTab: 'home' | 'chat' | 'journal' | 'rewards' | 'teacher';
  onSelectTab: (tab: 'home' | 'chat' | 'journal' | 'rewards' | 'teacher') => void;
  role: UserRole;
  profile: UserProfile;
  onOpenRoleModal: () => void;
  onQuickToggleRole: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onSelectTab,
  role,
  profile,
  onOpenRoleModal,
  onQuickToggleRole,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (tab: 'home' | 'chat' | 'journal' | 'rewards' | 'teacher') => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-cyan-100 bg-white/95 backdrop-blur-md shadow-xs transition-all">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6">
        {/* Brand & Mascot */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-2.5 group text-left focus:outline-none"
          >
            <div className="relative flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-cyan-800 to-cyan-600 text-2xl shadow-md shadow-cyan-800/20 group-hover:scale-105 transition-transform">
              🐿️
              <div className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[10px] text-white font-bold ring-2 ring-white">
                🌰
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg sm:text-xl font-black tracking-tight text-slate-900 group-hover:text-cyan-800 transition-colors">
                  Think<span className="text-cyan-700">Bridge</span>
                </span>
                <span className="hidden md:inline-flex items-center rounded-full bg-cyan-50 px-2 py-0.5 text-[10px] font-bold text-cyan-800 border border-cyan-200">
                  AI Sư Phạm
                </span>
              </div>
              <p className="hidden lg:block text-[11px] font-medium text-slate-500 line-clamp-1">
                "Hỏi AI thông minh – Tự nghĩ trước khi xem đáp án"
              </p>
            </div>
          </button>
        </div>

        {/* Center Navigation Links (Desktop) */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-100/80 p-1 rounded-2xl border border-slate-200/60">
          <button
            onClick={() => handleNavClick('home')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              currentTab === 'home'
                ? 'bg-white text-cyan-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Home className="h-3.5 w-3.5" />
            Trang Chủ
          </button>

          <button
            onClick={() => handleNavClick('chat')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              currentTab === 'chat'
                ? 'bg-white text-cyan-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <MessageCircle className="h-3.5 w-3.5" />
            AI Chat
          </button>

          <button
            onClick={() => handleNavClick('journal')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              currentTab === 'journal'
                ? 'bg-white text-cyan-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" />
            Nhật Ký Tư Duy
          </button>

          <button
            onClick={() => handleNavClick('rewards')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              currentTab === 'rewards'
                ? 'bg-white text-cyan-800 shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <Trophy className="h-3.5 w-3.5" />
            Xếp Hạng & Thưởng
          </button>

          <button
            onClick={() => {
              if (role !== 'teacher') {
                // If student clicks teacher dashboard, switch or notify
                onQuickToggleRole();
              }
              handleNavClick('teacher');
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
              currentTab === 'teacher'
                ? 'bg-cyan-800 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
            }`}
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            Dashboard Giáo Viên
            {role !== 'teacher' && (
              <span className="rounded-full bg-amber-500/20 text-amber-700 px-1.5 py-0.2 text-[9px] font-bold">
                Demo
              </span>
            )}
          </button>
        </nav>

        {/* Right Section: Student Stats & Role Pill */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Student Stats (Visible on desktop/tablet) */}
          {role === 'student' && (
            <div className="hidden sm:flex items-center gap-2 rounded-2xl bg-cyan-50/70 border border-cyan-100 px-3 py-1">
              <div className="flex items-center gap-1 text-xs font-bold text-cyan-800" title="Điểm tư duy tích lũy">
                <Sparkles className="h-3.5 w-3.5 text-cyan-700" />
                <span>{profile.points.toLocaleString()} đ</span>
              </div>
              <span className="text-cyan-200">|</span>
              <div className="flex items-center gap-1 text-xs font-bold text-amber-600" title="Số hạt dẻ có thể đổi quà">
                <span className="text-sm">🌰</span>
                <span>{profile.chestnuts}</span>
              </div>
            </div>
          )}

          {/* Quick Role Switcher Pill */}
          <div className="flex items-center gap-1 bg-slate-100 rounded-2xl p-1 border border-slate-200">
            <button
              onClick={onOpenRoleModal}
              className="flex items-center gap-2 px-2.5 py-1 rounded-xl text-xs font-bold text-slate-700 hover:bg-white transition-all shadow-xs"
              title="Nhấn để đổi vai trò Học sinh / Giáo viên"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="max-w-[110px] sm:max-w-none truncate">
                {role === 'student' ? '🎓 Học sinh: Hải Đăng' : '👩‍🏫 Giáo viên: Cô Mai'}
              </span>
              <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
            </button>

            <button
              onClick={onQuickToggleRole}
              className="p-1.5 rounded-xl text-slate-500 hover:text-cyan-800 hover:bg-white transition"
              title={`Chuyển nhanh sang vai trò ${role === 'student' ? 'Giáo viên' : 'Học sinh'}`}
            >
              <RefreshCw className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden rounded-xl p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-cyan-100 bg-white px-4 py-3 shadow-lg animate-fade-in">
          {/* Mobile Stats */}
          {role === 'student' && (
            <div className="mb-3 flex items-center justify-around rounded-xl bg-cyan-50 p-2 text-xs font-bold border border-cyan-100">
              <span className="flex items-center gap-1 text-cyan-800">
                <Sparkles className="h-3.5 w-3.5 text-cyan-700" />
                {profile.points.toLocaleString()} Điểm Tư Duy
              </span>
              <span className="text-cyan-200">•</span>
              <span className="flex items-center gap-1 text-amber-600">
                🌰 {profile.chestnuts} Hạt Dẻ Đổi Quà
              </span>
            </div>
          )}

          <div className="space-y-1">
            <button
              onClick={() => handleNavClick('home')}
              className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                currentTab === 'home' ? 'bg-cyan-50 text-cyan-800' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Home className="h-4 w-4" />
              Trang Chủ
            </button>

            <button
              onClick={() => handleNavClick('chat')}
              className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                currentTab === 'chat' ? 'bg-cyan-50 text-cyan-800' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <MessageCircle className="h-4 w-4" />
              AI Chat Học Tập
            </button>

            <button
              onClick={() => handleNavClick('journal')}
              className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                currentTab === 'journal' ? 'bg-cyan-50 text-cyan-800' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <BookOpen className="h-4 w-4" />
              Nhật Ký Tư Duy
            </button>

            <button
              onClick={() => handleNavClick('rewards')}
              className={`w-full flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                currentTab === 'rewards' ? 'bg-cyan-50 text-cyan-800' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <Trophy className="h-4 w-4" />
              Xếp Hạng & Cửa Hàng Quà
            </button>

            <button
              onClick={() => {
                if (role !== 'teacher') onQuickToggleRole();
                handleNavClick('teacher');
              }}
              className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold transition ${
                currentTab === 'teacher' ? 'bg-cyan-800 text-white' : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <LayoutDashboard className="h-4 w-4" />
                Dashboard Giáo Viên
              </span>
              {role !== 'teacher' && (
                <span className="rounded-full bg-amber-500/20 text-amber-700 px-2 py-0.5 text-[10px] font-bold">
                  Demo
                </span>
              )}
            </button>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
            <button
              onClick={onOpenRoleModal}
              className="flex items-center gap-1.5 text-cyan-800 font-bold hover:underline"
            >
              <UserCheck className="h-4 w-4" />
              Đổi vai trò đang dùng
            </button>
            <span className="text-slate-400">ThinkBridge v1.0</span>
          </div>
        </div>
      )}
    </header>
  );
};
