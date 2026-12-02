import React, { useState, useMemo } from 'react';
import { StudentAnalytics, RiskLevel } from '../../types';
import {
  LayoutDashboard,
  Calendar,
  Filter,
  Search,
  AlertTriangle,
  CheckCircle,
  HelpCircle,
  TrendingDown,
  TrendingUp,
  FileText,
  Save,
  X,
  User,
  Clock,
  ArrowUpRight,
  ShieldAlert,
  ShieldCheck,
  Eye,
} from 'lucide-react';

interface TeacherDashboardProps {
  students: StudentAnalytics[];
  onUpdateStudent: (updatedStudent: StudentAnalytics) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  students,
  onUpdateStudent,
}) => {
  // Filter States
  const [dateRangePreset, setDateRangePreset] = useState<'7d' | '14d' | '30d' | 'all'>('7d');
  const [startDate, setStartDate] = useState<string>('2026-10-29');
  const [endDate, setEndDate] = useState<string>('2026-11-05');
  const [riskFilter, setRiskFilter] = useState<'Tất cả' | RiskLevel>('Tất cả');
  const [searchQuery, setSearchQuery] = useState('');

  // Selected Student for Detail Modal / Drawer
  const [selectedStudent, setSelectedStudent] = useState<StudentAnalytics | null>(null);
  const [editingNote, setEditingNote] = useState('');
  const [editingStatus, setEditingStatus] = useState<StudentAnalytics['interventionStatus']>('Chưa can thiệp');
  const [saveSuccessMsg, setSaveSuccessMsg] = useState(false);

  // Preset quick date filter handler
  const handleDatePresetChange = (preset: '7d' | '14d' | '30d' | 'all') => {
    setDateRangePreset(preset);
    const end = '2026-11-05';
    if (preset === '7d') {
      setStartDate('2026-10-29');
      setEndDate(end);
    } else if (preset === '14d') {
      setStartDate('2026-10-22');
      setEndDate(end);
    } else if (preset === '30d') {
      setStartDate('2026-10-06');
      setEndDate(end);
    } else {
      setStartDate('2026-09-01');
      setEndDate(end);
    }
  };

  // Filter students dynamically based on filters
  const filteredStudents = useMemo(() => {
    return students.filter((s) => {
      // Risk filter
      if (riskFilter !== 'Tất cả' && s.riskLevel !== riskFilter) {
        return false;
      }
      // Name search
      if (searchQuery.trim() && !s.name.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      // Date filter
      if (s.date < startDate || s.date > endDate) {
        return false;
      }
      return true;
    });
  }, [students, riskFilter, searchQuery, startDate, endDate]);

  // Aggregate Metrics based on filtered data
  const stats = useMemo(() => {
    const totalStudents = filteredStudents.length;
    if (totalStudents === 0) {
      return {
        total: 0,
        highRiskCount: 0,
        mediumRiskCount: 0,
        lowRiskCount: 0,
        totalHints: 0,
        totalFullAnswers: 0,
        avgAttemptRate: 0,
        avgCorrectRate: 0,
      };
    }

    const highRisk = filteredStudents.filter((s) => s.riskLevel === 'Cao').length;
    const mediumRisk = filteredStudents.filter((s) => s.riskLevel === 'Cần theo dõi').length;
    const lowRisk = filteredStudents.filter((s) => s.riskLevel === 'Thấp').length;

    const totalHints = filteredStudents.reduce((acc, curr) => acc + curr.hintsRequested, 0);
    const totalFullAnswers = filteredStudents.reduce((acc, curr) => acc + curr.fullAnswersRequested, 0);
    const avgAttemptRate = filteredStudents.reduce((acc, curr) => acc + curr.attemptRate, 0) / totalStudents;
    const avgCorrectRate = filteredStudents.reduce((acc, curr) => acc + curr.correctRate, 0) / totalStudents;

    return {
      total: totalStudents,
      highRiskCount: highRisk,
      mediumRiskCount: mediumRisk,
      lowRiskCount: lowRisk,
      totalHints,
      totalFullAnswers,
      avgAttemptRate: Math.round(avgAttemptRate * 10) / 10,
      avgCorrectRate: Math.round(avgCorrectRate * 10) / 10,
    };
  }, [filteredStudents]);

  // Open detail modal
  const handleOpenDetail = (student: StudentAnalytics) => {
    setSelectedStudent(student);
    setEditingNote(student.teacherNote || '');
    setEditingStatus(student.interventionStatus || 'Chưa can thiệp');
    setSaveSuccessMsg(false);
  };

  // Save teacher note & intervention
  const handleSaveIntervention = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudent) return;

    const updated: StudentAnalytics = {
      ...selectedStudent,
      teacherNote: editingNote,
      interventionStatus: editingStatus,
    };

    onUpdateStudent(updated);
    setSelectedStudent(updated);
    setSaveSuccessMsg(true);
    setTimeout(() => setSaveSuccessMsg(false), 3000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 rounded-[28px] bg-gradient-to-r from-cyan-950 via-cyan-900 to-teal-900 p-6 sm:p-7 text-white shadow-lg">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/20 px-3 py-1 text-xs font-bold text-cyan-300 border border-cyan-400/30 mb-2">
            <LayoutDashboard className="h-3.5 w-3.5" />
            Giám Sát Sư Phạm & Phòng Ngừa Lạm Dụng AI
          </div>
          <h1 className="text-xl sm:text-2xl font-black">
            Bảng Điều Khiển Giáo Viên: Lớp 10A1 👩‍🏫
          </h1>
          <p className="text-xs sm:text-sm text-cyan-100 mt-1">
            Theo dõi thời gian thực mức độ phụ thuộc AI và can thiệp kịp thời trước khi học sinh mất tính tự lập.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-white/10 p-2.5 rounded-2xl backdrop-blur-md border border-white/10 self-start md:self-auto text-xs font-semibold">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
          <span>Hệ thống giám sát: Đang hoạt động</span>
        </div>
      </div>

      {/* FILTER CONTROLS BAR */}
      <div className="mt-6 rounded-[26px] bg-white border border-cyan-100 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Date range filters */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mr-1">
              <Calendar className="h-4 w-4 text-cyan-800" />
              Khoảng ngày:
            </span>

            {/* Presets */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
              <button
                onClick={() => handleDatePresetChange('7d')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                  dateRangePreset === '7d' ? 'bg-cyan-800 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                7 ngày qua
              </button>
              <button
                onClick={() => handleDatePresetChange('14d')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                  dateRangePreset === '14d' ? 'bg-cyan-800 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                14 ngày
              </button>
              <button
                onClick={() => handleDatePresetChange('30d')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                  dateRangePreset === '30d' ? 'bg-cyan-800 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                30 ngày
              </button>
              <button
                onClick={() => handleDatePresetChange('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold transition ${
                  dateRangePreset === 'all' ? 'bg-cyan-800 text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tất cả
              </button>
            </div>

            {/* Date Pickers */}
            <div className="flex items-center gap-1.5 text-xs">
              <input
                type="date"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  setDateRangePreset('all');
                }}
                className="rounded-xl border border-slate-200 px-2.5 py-1 text-slate-700 focus:border-cyan-600 focus:outline-none"
              />
              <span className="text-slate-400">→</span>
              <input
                type="date"
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  setDateRangePreset('all');
                }}
                className="rounded-xl border border-slate-200 px-2.5 py-1 text-slate-700 focus:border-cyan-600 focus:outline-none"
              />
            </div>
          </div>

          {/* Search by Name */}
          <div className="relative min-w-[200px] sm:min-w-[260px]">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo tên học sinh..."
              className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-1.5 text-xs text-slate-800 focus:border-cyan-600 focus:outline-none"
            />
          </div>
        </div>

        {/* Risk Level Filter Chips */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100">
          <span className="text-xs font-bold text-slate-700 flex items-center gap-1 mr-1">
            <Filter className="h-3.5 w-3.5 text-cyan-800" />
            Mức rủi ro:
          </span>

          <button
            onClick={() => setRiskFilter('Tất cả')}
            className={`rounded-xl px-3 py-1 text-xs font-bold transition ${
              riskFilter === 'Tất cả'
                ? 'bg-cyan-800 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            Tất cả ({students.length})
          </button>

          <button
            onClick={() => setRiskFilter('Thấp')}
            className={`rounded-xl px-3 py-1 text-xs font-bold transition flex items-center gap-1 ${
              riskFilter === 'Thấp'
                ? 'bg-emerald-600 text-white'
                : 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
            }`}
          >
            <ShieldCheck className="h-3 w-3" />
            Thấp (An toàn)
          </button>

          <button
            onClick={() => setRiskFilter('Cần theo dõi')}
            className={`rounded-xl px-3 py-1 text-xs font-bold transition flex items-center gap-1 ${
              riskFilter === 'Cần theo dõi'
                ? 'bg-amber-600 text-white'
                : 'bg-amber-50 text-amber-800 hover:bg-amber-100'
            }`}
          >
            <HelpCircle className="h-3 w-3" />
            Cần theo dõi (Vàng)
          </button>

          <button
            onClick={() => setRiskFilter('Cao')}
            className={`rounded-xl px-3 py-1 text-xs font-bold transition flex items-center gap-1 ${
              riskFilter === 'Cao'
                ? 'bg-rose-600 text-white'
                : 'bg-rose-50 text-rose-800 hover:bg-rose-100'
            }`}
          >
            <AlertTriangle className="h-3 w-3" />
            Nguy cơ cao (Đỏ)
          </button>

          <div className="ml-auto text-xs text-slate-400 font-medium">
            Hiển thị: <strong className="text-slate-800">{filteredStudents.length}</strong> học sinh
          </div>
        </div>
      </div>

      {/* 6 DYNAMIC OVERVIEW STAT CARDS */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
        {/* Card 1: Total Students */}
        <div className="rounded-[22px] bg-white p-4 border border-cyan-100 shadow-2xs">
          <p className="text-[11px] font-bold text-slate-400 uppercase">Tổng Học Sinh</p>
          <p className="mt-1.5 text-2xl font-black text-slate-900">{stats.total}</p>
          <p className="mt-1 text-[11px] text-slate-500">Trong bộ lọc hiện tại</p>
        </div>

        {/* Card 2: Risk Breakdown */}
        <div className="rounded-[22px] bg-white p-4 border border-rose-100 shadow-2xs">
          <p className="text-[11px] font-bold text-rose-600 uppercase flex items-center gap-1">
            <AlertTriangle className="h-3.5 w-3.5" />
            Nguy Cơ Cao
          </p>
          <p className="mt-1.5 text-2xl font-black text-rose-600">{stats.highRiskCount} em</p>
          <p className="mt-1 text-[11px] text-slate-500">Cần ưu tiên can thiệp</p>
        </div>

        {/* Card 3: Hints Requested */}
        <div className="rounded-[22px] bg-white p-4 border border-cyan-100 shadow-2xs">
          <p className="text-[11px] font-bold text-cyan-800 uppercase">Lượt Xin Gợi Ý</p>
          <p className="mt-1.5 text-2xl font-black text-cyan-800">{stats.totalHints}</p>
          <p className="mt-1 text-[11px] text-teal-600 font-semibold">Tích cực tìm hiểu</p>
        </div>

        {/* Card 4: Full Answers */}
        <div className="rounded-[22px] bg-white p-4 border border-amber-100 shadow-2xs">
          <p className="text-[11px] font-bold text-amber-700 uppercase">Xin Lời Giải Ngay</p>
          <p className="mt-1.5 text-2xl font-black text-amber-700">{stats.totalFullAnswers}</p>
          <p className="mt-1 text-[11px] text-slate-500">Bỏ qua các bước</p>
        </div>

        {/* Card 5: Self-Attempt Rate */}
        <div className="rounded-[22px] bg-white p-4 border border-teal-100 shadow-2xs">
          <p className="text-[11px] font-bold text-teal-800 uppercase">Tỷ Lệ Tự Thử</p>
          <p className="mt-1.5 text-2xl font-black text-teal-700">{stats.avgAttemptRate}%</p>
          <p className="mt-1 text-[11px] text-slate-500">Mục tiêu lớp: &gt;75%</p>
        </div>

        {/* Card 6: Correct Rate */}
        <div className="rounded-[22px] bg-white p-4 border border-cyan-100 shadow-2xs">
          <p className="text-[11px] font-bold text-cyan-900 uppercase">Tỷ Lệ Hiểu Bài</p>
          <p className="mt-1.5 text-2xl font-black text-slate-900">{stats.avgCorrectRate}%</p>
          <p className="mt-1 text-[11px] text-emerald-600 font-semibold">Sau khi được gợi ý</p>
        </div>
      </div>

      {/* DYNAMIC VISUAL CHART: Comparison between Self-Attempt vs Direct Answer */}
      <div className="mt-6 rounded-[26px] bg-white border border-cyan-100 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900">
              Biểu Đồ Tương Quan Hành Vi Học Tập
            </h3>
            <p className="text-xs text-slate-500">
              So sánh mức độ chủ động (Gợi ý & Tự thử) so với mức thụ động (Mở đáp án giải hộ ngay).
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs font-semibold">
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-md bg-cyan-700" />
              Tự thử / Xin gợi ý
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-md bg-rose-500" />
              Đòi xem giải ngay
            </span>
          </div>
        </div>

        {/* Bar chart rows for students in current filter */}
        <div className="space-y-3 pt-2">
          {filteredStudents.slice(0, 6).map((st) => {
            const total = st.hintsRequested + st.fullAnswersRequested || 1;
            const hintPct = Math.round((st.hintsRequested / total) * 100);
            const ansPct = 100 - hintPct;

            return (
              <div key={st.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <span>{st.name}</span>
                    <span className={`px-1.5 py-0.2 rounded text-[10px] font-bold ${
                      st.riskLevel === 'Cao' ? 'bg-rose-100 text-rose-800' : st.riskLevel === 'Cần theo dõi' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {st.riskLevel}
                    </span>
                  </span>
                  <span className="text-slate-500 text-[11px]">
                    Tự thử: <strong className="text-cyan-800">{hintPct}%</strong> vs Thụ động: <strong className="text-rose-600">{ansPct}%</strong>
                  </span>
                </div>

                {/* Progress bar container */}
                <div className="h-4 w-full rounded-full bg-slate-100 overflow-hidden flex shadow-inner">
                  <div
                    style={{ width: `${hintPct}%` }}
                    className="h-full bg-gradient-to-r from-cyan-700 to-teal-600 transition-all duration-300"
                    title={`Gợi ý & Tự thử: ${st.hintsRequested} lượt (${hintPct}%)`}
                  />
                  <div
                    style={{ width: `${ansPct}%` }}
                    className="h-full bg-gradient-to-r from-rose-500 to-amber-500 transition-all duration-300"
                    title={`Xem giải ngay: ${st.fullAnswersRequested} lượt (${ansPct}%)`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* PRIORITY INTERVENTION STUDENT TABLE */}
      <div className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              Danh Sách Học Sinh Ưu Tiên Can Thiệp Sư Phạm
            </h3>
            <p className="text-xs text-slate-500">
              Nhấp "Chi tiết & Can thiệp" để xem lịch sử hành vi chi tiết và ghi chú kế hoạch hỗ trợ.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto rounded-[26px] bg-white border border-cyan-100 shadow-xs">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-cyan-100 bg-cyan-50/60 text-[11px] font-bold text-slate-600 uppercase tracking-wider">
                <th className="py-3.5 px-4">Học Sinh</th>
                <th className="py-3.5 px-4">Mức Rủi Ro</th>
                <th className="py-3.5 px-4">Xin Giải Ngay</th>
                <th className="py-3.5 px-4">Tự Thử / Gợi Ý</th>
                <th className="py-3.5 px-4">Tỷ Lệ Tự Lực</th>
                <th className="py-3.5 px-4">Trạng Thái Can Thiệp</th>
                <th className="py-3.5 px-4 text-right">Thao Tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((st) => (
                <tr key={st.id} className="hover:bg-slate-50/70 transition-colors">
                  {/* Name & Avatar */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2.5">
                      <img src={st.avatar} alt={st.name} className="h-9 w-9 rounded-xl border border-slate-200 bg-slate-50" />
                      <div>
                        <h5 className="font-bold text-slate-900 text-xs sm:text-sm">{st.name}</h5>
                        <p className="text-[11px] text-slate-400">Lớp {st.class}</p>
                      </div>
                    </div>
                  </td>

                  {/* Risk Badge */}
                  <td className="py-3.5 px-4">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold border ${
                        st.riskLevel === 'Cao'
                          ? 'bg-rose-50 text-rose-800 border-rose-200'
                          : st.riskLevel === 'Cần theo dõi'
                          ? 'bg-amber-50 text-amber-800 border-amber-200'
                          : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      }`}
                    >
                      {st.riskLevel === 'Cao' ? (
                        <AlertTriangle className="h-3 w-3 text-rose-600" />
                      ) : st.riskLevel === 'Cần theo dõi' ? (
                        <HelpCircle className="h-3 w-3 text-amber-600" />
                      ) : (
                        <ShieldCheck className="h-3 w-3 text-emerald-600" />
                      )}
                      {st.riskLevel}
                    </span>
                  </td>

                  {/* Direct Answers */}
                  <td className="py-3.5 px-4 font-bold text-rose-600">
                    {st.fullAnswersRequested} lần
                  </td>

                  {/* Hints */}
                  <td className="py-3.5 px-4 font-bold text-cyan-800">
                    {st.hintsRequested} lần
                  </td>

                  {/* Attempt Rate */}
                  <td className="py-3.5 px-4">
                    <div className="flex items-center gap-2">
                      <span className="font-black text-slate-800">{st.attemptRate}%</span>
                      <div className="h-2 w-16 rounded-full bg-slate-100 overflow-hidden hidden sm:block">
                        <div
                          style={{ width: `${st.attemptRate}%` }}
                          className={`h-full ${st.attemptRate > 70 ? 'bg-teal-500' : st.attemptRate > 40 ? 'bg-amber-500' : 'bg-rose-500'}`}
                        />
                      </div>
                    </div>
                  </td>

                  {/* Intervention Status */}
                  <td className="py-3.5 px-4">
                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700">
                      {st.interventionStatus || 'Chưa can thiệp'}
                    </span>
                  </td>

                  {/* Action Button */}
                  <td className="py-3.5 px-4 text-right">
                    <button
                      onClick={() => handleOpenDetail(st)}
                      className="inline-flex items-center gap-1 rounded-xl bg-cyan-50 hover:bg-cyan-100 text-cyan-900 border border-cyan-200 px-3 py-1.5 text-xs font-bold transition active:scale-95"
                    >
                      <Eye className="h-3.5 w-3.5 text-cyan-700" />
                      Chi tiết & Can thiệp
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* STUDENT DETAIL & INTERVENTION MODAL / DRAWER */}
      {selectedStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl max-h-[92vh] overflow-hidden rounded-[28px] bg-white p-6 shadow-2xl border border-cyan-100 flex flex-col">
            {/* Header */}
            <div className="flex items-start justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <img
                  src={selectedStudent.avatar}
                  alt={selectedStudent.name}
                  className="h-12 w-12 rounded-2xl border border-slate-200 bg-white"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-slate-900">
                      Hồ Sơ Can Thiệp: {selectedStudent.name}
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-bold border ${
                        selectedStudent.riskLevel === 'Cao'
                          ? 'bg-rose-50 text-rose-800 border-rose-200'
                          : selectedStudent.riskLevel === 'Cần theo dõi'
                          ? 'bg-amber-50 text-amber-800 border-amber-200'
                          : 'bg-emerald-50 text-emerald-800 border-emerald-200'
                      }`}
                    >
                      {selectedStudent.riskLevel}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Lớp {selectedStudent.class} • Hoạt động gần nhất: {selectedStudent.lastActive}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setSelectedStudent(null)}
                className="rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto py-4 space-y-5 flex-1 pr-1">
              {/* Stat summary pills */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-cyan-50/70 p-3 border border-cyan-100">
                  <p className="text-[10px] font-bold text-cyan-800 uppercase">Tỷ Lệ Tự Thử</p>
                  <p className="text-lg font-black text-cyan-950 mt-0.5">{selectedStudent.attemptRate}%</p>
                </div>
                <div className="rounded-2xl bg-rose-50/70 p-3 border border-rose-100">
                  <p className="text-[10px] font-bold text-rose-700 uppercase">Đòi Lời Giải Ngay</p>
                  <p className="text-lg font-black text-rose-950 mt-0.5">{selectedStudent.fullAnswersRequested} lần</p>
                </div>
                <div className="rounded-2xl bg-teal-50/70 p-3 border border-teal-100">
                  <p className="text-[10px] font-bold text-teal-800 uppercase">Gợi Ý Đã Nhận</p>
                  <p className="text-lg font-black text-teal-950 mt-0.5">{selectedStudent.hintsRequested} lần</p>
                </div>
              </div>

              {/* Behavior Logs Timeline */}
              <div>
                <h4 className="text-xs font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-cyan-800" />
                  Nhật Ký Hành Vi AI Gần Đây (Chi Tiết):
                </h4>
                <div className="rounded-2xl bg-slate-50 p-3.5 border border-slate-200/60 space-y-2">
                  {selectedStudent.behaviorLogs.map((log) => (
                    <div key={log.id} className="flex items-start gap-2.5 text-xs">
                      <span className="font-mono text-slate-400 text-[11px] flex-shrink-0 mt-0.5">
                        {log.time}
                      </span>
                      <span
                        className={`px-1.5 py-0.2 rounded font-bold text-[10px] flex-shrink-0 ${
                          log.type === 'positive'
                            ? 'bg-emerald-100 text-emerald-800'
                            : log.type === 'warning'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-slate-200 text-slate-700'
                        }`}
                      >
                        {log.action}
                      </span>
                      <span className="text-slate-600">{log.detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Teacher Intervention Form */}
              <form onSubmit={handleSaveIntervention} className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-slate-900">
                    Ghi Chú Sư Phạm & Kế Hoạch Can Thiệp:
                  </label>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[11px] text-slate-500 font-medium">Trạng thái:</span>
                    <select
                      value={editingStatus}
                      onChange={(e) => setEditingStatus(e.target.value as any)}
                      className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-xs text-slate-700 font-semibold focus:border-cyan-600 focus:outline-none"
                    >
                      <option value="Chưa can thiệp">Chưa can thiệp</option>
                      <option value="Đã nhắc nhở">Đã nhắc nhở</option>
                      <option value="Hẹn trao đổi">Hẹn trao đổi</option>
                      <option value="Đã cải thiện">Đã cải thiện</option>
                    </select>
                  </div>
                </div>

                <textarea
                  rows={3}
                  value={editingNote}
                  onChange={(e) => setEditingNote(e.target.value)}
                  placeholder="Nhập ghi chú cho học sinh này (ví dụ: Đã nhắc nhở em về thói quen giải nhanh; hẹn gặp riêng 15 phút giờ ra chơi...)"
                  className="w-full rounded-2xl border border-slate-200 p-3 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:border-cyan-600 focus:ring-2 focus:ring-cyan-100 focus:outline-none transition"
                />

                {saveSuccessMsg && (
                  <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600">
                    <CheckCircle className="h-3.5 w-3.5" />
                    Đã lưu ghi chú can thiệp thành công vào phiên làm việc!
                  </div>
                )}

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedStudent(null)}
                    className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                  >
                    Đóng
                  </button>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-cyan-800 hover:bg-cyan-900 text-white px-4 py-2 text-xs font-bold shadow-xs active:scale-95 transition"
                  >
                    <Save className="h-3.5 w-3.5" />
                    Lưu Ghi Chú Can Thiệp
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
