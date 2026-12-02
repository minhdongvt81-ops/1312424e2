import React from 'react';
import { BookOpen, Sparkles, CheckCircle, Flame, Target, TrendingUp, Award, Calendar, Lightbulb } from 'lucide-react';

interface ThinkingJournalProps {
  studentName: string;
  points: number;
  chestnuts: number;
  onGoToChat: () => void;
}

export const ThinkingJournal: React.FC<ThinkingJournalProps> = ({
  studentName,
  points,
  chestnuts,
  onGoToChat,
}) => {
  // 3 Weekly Metrics
  const weeklyMetrics = [
    {
      title: 'Tự thử trước khi hỏi',
      value: '87.5%',
      subtext: '+12.5% so với tuần trước',
      icon: CheckCircle,
      color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
      badge: 'Xuất sắc',
    },
    {
      title: 'Tỷ lệ chủ động tư duy',
      value: '92.0%',
      subtext: 'Chỉ mở giải sau ít nhất 2 nấc gợi ý',
      icon: Sparkles,
      color: 'text-cyan-700 bg-cyan-50 border-cyan-200',
      badge: 'Rất tích cực',
    },
    {
      title: 'Số bước làm đã gửi',
      value: '28 bước',
      subtext: 'Đóng góp tự viết vào cổng tự thử',
      icon: TrendingUp,
      color: 'text-amber-700 bg-amber-50 border-amber-200',
      badge: '+9 hạt dẻ',
    },
  ];

  // Daily entries in the thinking log
  const dailyLogs = [
    {
      date: 'Hôm nay, Thứ Năm (05/11)',
      subject: 'Toán học 10',
      problem: 'Hệ phương trình đối xứng loại 1 & Định lý Vi-ét',
      attemptMade: 'Đã tự biến đổi hằng đẳng thức (x + y)² - 2xy',
      result: 'Chính xác • Thưởng +50đ & +3 🌰',
      badgeColor: 'bg-emerald-100 text-emerald-800',
    },
    {
      date: 'Hôm qua, Thứ Tư (04/11)',
      subject: 'Vật lý 10',
      problem: 'Bảo toàn cơ năng con lắc đơn thả từ góc 60 độ',
      attemptMade: 'Viết phương trình mgl(1 - cosα) = 1/2 mv²',
      result: 'Chính xác • Thưởng +50đ & +3 🌰',
      badgeColor: 'bg-emerald-100 text-emerald-800',
    },
    {
      date: 'Thứ Ba (03/11)',
      subject: 'Hóa học 10',
      problem: 'Cân bằng oxi hóa khử kim loại Cu và HNO3',
      attemptMade: 'Tìm số oxi hóa Cu(0) lên Cu(+2) và N(+5) về N(+2)',
      result: 'Thành công • Thưởng +50đ & +3 🌰',
      badgeColor: 'bg-emerald-100 text-emerald-800',
    },
    {
      date: 'Thứ Hai (02/11)',
      subject: 'Toán học 10',
      problem: 'Giải bất phương trình chứa dấu căn thức',
      attemptMade: 'Đặt điều kiện xác định chặt chẽ trước khi bình phương',
      result: 'Hoàn thành • Thưởng +50đ & +3 🌰',
      badgeColor: 'bg-emerald-100 text-emerald-800',
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-r from-cyan-900 via-cyan-800 to-teal-800 p-6 sm:p-8 text-white shadow-lg">
        {/* Glow circles */}
        <div className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-amber-500/15 blur-2xl pointer-events-none" />
        <div className="absolute -left-10 -bottom-10 h-48 w-48 rounded-full bg-cyan-400/20 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-cyan-200 backdrop-blur-xs mb-3 border border-white/10">
              <BookOpen className="h-3.5 w-3.5" />
              Sổ Tay Trưởng Thành Trí Tuệ
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
              Nhật Ký Tư Duy: {studentName} 🎓
            </h1>
            <p className="mt-2 text-xs sm:text-sm text-cyan-100 leading-relaxed">
              "Tư duy là một cơ bắp! Càng nỗ lực tự thử trước khi mở đáp án, bạn càng làm chủ được kiến thức thật sự."
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold">
              <span className="flex items-center gap-1.5 rounded-xl bg-amber-500/25 px-3 py-1.5 text-amber-300 border border-amber-400/30">
                <Flame className="h-4 w-4 text-amber-400 fill-amber-400" />
                Chuỗi 5 ngày kiên trì tự học
              </span>
              <span className="flex items-center gap-1.5 rounded-xl bg-cyan-500/25 px-3 py-1.5 text-cyan-200 border border-cyan-400/30">
                <Sparkles className="h-4 w-4 text-cyan-300" />
                Hạng Vàng lớp 10A1
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-3 flex-shrink-0">
            <div className="rounded-2xl bg-white/10 p-3.5 backdrop-blur-md border border-white/15 text-left md:text-right">
              <p className="text-[11px] text-cyan-200 font-medium">Kho tài sản trí tuệ</p>
              <p className="text-xl font-black text-white">{points.toLocaleString()} Điểm</p>
              <p className="text-xs font-bold text-amber-300 mt-0.5">🌰 {chestnuts} Hạt Dẻ Khả Dụng</p>
            </div>
            <button
              onClick={onGoToChat}
              className="rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-bold px-4 py-2 text-xs shadow-md shadow-amber-900/20 active:scale-98 transition"
            >
              + Tiếp tục tự thử bài mới
            </button>
          </div>
        </div>
      </div>

      {/* 3 CORE WEEKLY METRICS */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Target className="h-4 w-4 text-cyan-800" />
            3 Chỉ Số Tư Duy Trọng Tâm Của Tuần
          </h3>
          <span className="text-xs font-medium text-slate-400">Cập nhật lúc 20:00 hôm nay</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {weeklyMetrics.map((m, idx) => {
            const Icon = m.icon;
            return (
              <div
                key={idx}
                className="rounded-[24px] bg-white p-5 border border-cyan-100 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <div className={`p-2.5 rounded-2xl border ${m.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-bold text-slate-700">
                    {m.badge}
                  </span>
                </div>
                <h4 className="mt-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">
                  {m.title}
                </h4>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-2xl font-black text-slate-900">{m.value}</span>
                </div>
                <p className="mt-1 text-xs text-slate-500">{m.subtext}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* WEEKLY GOAL & PROGRESS BAR */}
      <div className="mt-6 rounded-[26px] bg-gradient-to-br from-amber-50/60 to-cyan-50/40 p-5 sm:p-6 border border-amber-200/80 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 mb-1">
              <Award className="h-4 w-4 text-amber-600" />
              Mục Tiêu Tuần Này Của Bạn
            </div>
            <h4 className="text-sm sm:text-base font-bold text-slate-900">
              Tự giải ít nhất 15 bước bài tập khó trước khi mở lời giải
            </h4>
            <p className="text-xs text-slate-600 mt-0.5">
              Bạn đã hoàn thành <strong className="text-amber-800">12 / 15 bước</strong> (Đạt 80% tiến độ). Chỉ còn 3 bước nữa thôi!
            </p>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-lg font-black text-amber-800">80%</span>
          </div>
        </div>

        {/* Progress bar */}
        <div className="mt-3 h-3 w-full rounded-full bg-slate-200 overflow-hidden">
          <div
            className="h-full rounded-full bg-gradient-to-r from-amber-500 to-amber-600 transition-all duration-500"
            style={{ width: '80%' }}
          />
        </div>
      </div>

      {/* RECENT THINKING SESSIONS TABLE / LOG */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Calendar className="h-4 w-4 text-cyan-800" />
            Nhật Ký Hành Trình Tự Thử Gần Đây
          </h3>
          <span className="text-xs text-slate-500">Ghi nhận tự động từ các buổi trò chuyện AI</span>
        </div>

        <div className="overflow-hidden rounded-[26px] bg-white border border-cyan-100 shadow-xs">
          <div className="divide-y divide-slate-100">
            {dailyLogs.map((log, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 hover:bg-slate-50/60 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-700">{log.date}</span>
                    <span className="rounded-md bg-cyan-100 px-2 py-0.2 text-[10px] font-bold text-cyan-800">
                      {log.subject}
                    </span>
                  </div>
                  <h5 className="text-xs sm:text-sm font-semibold text-slate-900">
                    {log.problem}
                  </h5>
                  <p className="text-xs text-slate-500 italic">
                    💡 Bước bạn tự nghĩ: "{log.attemptMade}"
                  </p>
                </div>

                <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-1.5">
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${log.badgeColor}`}>
                    <CheckCircle className="h-3 w-3" />
                    {log.result}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* TEACHER'S ENCOURAGING NOTE */}
      <div className="mt-6 rounded-[24px] bg-cyan-50 p-4 sm:p-5 border border-cyan-200/80 flex items-start gap-3.5">
        <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl bg-cyan-800 text-white font-bold text-sm">
          Cô
        </div>
        <div>
          <h4 className="text-xs font-bold text-cyan-900">
            Lời Nhắn Khích Lệ Từ Cô Hoàng Mai (GV Toán & Chủ Nhiệm):
          </h4>
          <p className="mt-1 text-xs sm:text-sm text-cyan-800 leading-relaxed">
            "Chào Hải Đăng, cô rất mừng khi thấy em đã chuyển từ thói quen 'bấm xem đáp án ngay' sang 'tận dụng gợi ý nấc 1 và nấc 2 để tự thử'. Khi tự tay viết được bước biến đổi phương trình, em sẽ nhớ bài rất lâu. Hãy tiếp tục phát huy nhé!"
          </p>
        </div>
      </div>
    </div>
  );
};
