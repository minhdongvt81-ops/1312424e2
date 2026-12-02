import React, { useState } from 'react';
import { RewardItem, RedemptionRecord } from '../../types';
import { SAMPLE_REWARDS } from '../../data/mockData';
import { Trophy, Gift, Sparkles, Check, Clock, AlertCircle, ShoppingBag, ArrowRight } from 'lucide-react';

interface LeaderboardAndShopProps {
  currentStudentId: string;
  studentPoints: number;
  studentChestnuts: number;
  redemptions: RedemptionRecord[];
  onRedeemReward: (reward: RewardItem) => boolean;
  onGoToChat: () => void;
}

export const LeaderboardAndShop: React.FC<LeaderboardAndShopProps> = ({
  currentStudentId,
  studentPoints,
  studentChestnuts,
  redemptions,
  onRedeemReward,
  onGoToChat,
}) => {
  const [activeTab, setActiveTab] = useState<'leaderboard' | 'shop' | 'history'>('shop');
  const [redeemSuccessMsg, setRedeemSuccessMsg] = useState<string | null>(null);
  const [redeemErrorMsg, setRedeemErrorMsg] = useState<string | null>(null);

  // 7 Sample Students for the Leaderboard
  const leaderboardStudents = [
    {
      id: 'stu-5',
      name: 'Trần Gia Bảo',
      class: '10A1',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=BaoTran&backgroundColor=dcfce7',
      points: 2450,
      chestnuts: 36,
      rank: 'Bạch kim',
      rankIcon: '💎',
      selfReliance: '95.0%',
      isMe: false,
    },
    {
      id: 'stu-8',
      name: 'Lê Thảo Linh',
      class: '10A1',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=LinhLe&backgroundColor=dcfce7',
      points: 2100,
      chestnuts: 31,
      rank: 'Bạch kim',
      rankIcon: '💎',
      selfReliance: '91.4%',
      isMe: false,
    },
    {
      id: currentStudentId,
      name: 'Nguyễn Hải Đăng (Bạn)',
      class: '10A1',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=DangStudent&backgroundColor=b6e3f4',
      points: studentPoints,
      chestnuts: studentChestnuts,
      rank: 'Vàng',
      rankIcon: '🌟',
      selfReliance: '87.5%',
      isMe: true,
    },
    {
      id: 'stu-3-other',
      name: 'Phạm Quốc Huy',
      class: '10A1',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=HuyPham&backgroundColor=fef3c7',
      points: 1180,
      chestnuts: 16,
      rank: 'Vàng',
      rankIcon: '🌟',
      selfReliance: '82.0%',
      isMe: false,
    },
    {
      id: 'stu-6',
      name: 'Vũ Minh Trang',
      class: '10A1',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=TrangVu&backgroundColor=fef3c7',
      points: 950,
      chestnuts: 12,
      rank: 'Bạc',
      rankIcon: '🥈',
      selfReliance: '53.3%',
      isMe: false,
    },
    {
      id: 'stu-2',
      name: 'Trần Thị Thu Hà',
      class: '10A1',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=HaTran&backgroundColor=fef3c7',
      points: 820,
      chestnuts: 10,
      rank: 'Bạc',
      rankIcon: '🥈',
      selfReliance: '58.5%',
      isMe: false,
    },
    {
      id: 'stu-1',
      name: 'Nguyễn Văn An',
      class: '10A1',
      avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=AnNguyen&backgroundColor=ffd5dc',
      points: 520,
      chestnuts: 4,
      rank: 'Đồng',
      rankIcon: '🥉',
      selfReliance: '25.0%',
      isMe: false,
    },
  ];

  const handleRedeem = (reward: RewardItem) => {
    setRedeemSuccessMsg(null);
    setRedeemErrorMsg(null);

    if (studentChestnuts < reward.cost) {
      setRedeemErrorMsg(`Bạn cần ${reward.cost} hạt dẻ nhưng hiện chỉ có ${studentChestnuts} hạt dẻ. Hãy tự giải thêm bài tập để kiếm hạt dẻ nhé!`);
      return;
    }

    const success = onRedeemReward(reward);
    if (success) {
      setRedeemSuccessMsg(`Chúc mừng! Bạn đã đổi thành công "${reward.title}". Hãy mang mã nhận quà đến Căng-tin hoặc Cô giáo nhé!`);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[28px] bg-gradient-to-r from-cyan-900 via-cyan-800 to-teal-800 p-6 text-white shadow-lg">
        <div>
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-cyan-200 backdrop-blur-xs mb-2">
            <Trophy className="h-3.5 w-3.5 text-amber-300" />
            Vinh Danh Tinh Thần Tự Học
          </div>
          <h2 className="text-xl sm:text-2xl font-black">
            Bảng Xếp Hạng & Cửa Hàng Hạt Dẻ 🌰
          </h2>
          <p className="text-xs sm:text-sm text-cyan-100 mt-1">
            Mỗi lần kiên trì tự thử trước khi xem đáp án, bạn sẽ nhận được Hạt Dẻ để đổi quà thật!
          </p>
        </div>

        <div className="flex items-center gap-3 bg-white/10 p-3.5 rounded-2xl backdrop-blur-md border border-white/15 flex-shrink-0">
          <div className="text-3xl">🐿️</div>
          <div>
            <p className="text-[11px] font-medium text-cyan-200">Ví hạt dẻ của bạn</p>
            <p className="text-2xl font-black text-amber-300 flex items-center gap-1">
              <span>{studentChestnuts}</span>
              <span className="text-lg">🌰</span>
            </p>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="mt-6 flex items-center gap-2 border-b border-cyan-100 pb-3">
        <button
          onClick={() => setActiveTab('shop')}
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition ${
            activeTab === 'shop'
              ? 'bg-cyan-800 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Gift className="h-4 w-4" />
          Cửa Hàng Đổi Quà ({SAMPLE_REWARDS.length})
        </button>

        <button
          onClick={() => setActiveTab('leaderboard')}
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition ${
            activeTab === 'leaderboard'
              ? 'bg-cyan-800 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Trophy className="h-4 w-4" />
          Bảng Xếp Hạng Tư Duy
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`flex items-center gap-2 px-4 py-2 rounded-2xl text-xs sm:text-sm font-bold transition ${
            activeTab === 'history'
              ? 'bg-cyan-800 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          <Clock className="h-4 w-4" />
          Lịch Sử Đổi ({redemptions.length})
        </button>
      </div>

      {/* FEEDBACK MESSAGES */}
      {redeemSuccessMsg && (
        <div className="mt-4 rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-xs font-semibold text-emerald-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Check className="h-4 w-4 text-emerald-600" />
            <span>{redeemSuccessMsg}</span>
          </div>
          <button
            onClick={() => setActiveTab('history')}
            className="rounded-lg bg-emerald-600 text-white px-2.5 py-1 text-[11px] hover:bg-emerald-700"
          >
            Xem mã quà
          </button>
        </div>
      )}

      {redeemErrorMsg && (
        <div className="mt-4 rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs font-semibold text-amber-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 text-amber-600" />
            <span>{redeemErrorMsg}</span>
          </div>
          <button
            onClick={onGoToChat}
            className="rounded-lg bg-amber-600 text-white px-2.5 py-1 text-[11px] hover:bg-amber-700"
          >
            Vào Chat học bài
          </button>
        </div>
      )}

      {/* TAB 1: REWARD STORE */}
      {activeTab === 'shop' && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Danh Mục Quà Đổi Bằng Hạt Dẻ
              </h3>
              <p className="text-xs text-slate-500">
                Đổi quà ngay bằng số hạt dẻ kiếm được từ việc tự thử tư duy.
              </p>
            </div>
            <span className="text-xs font-semibold text-cyan-800 bg-cyan-50 px-3 py-1 rounded-xl border border-cyan-100">
              Số dư: {studentChestnuts} 🌰
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SAMPLE_REWARDS.map((item) => {
              const canAfford = studentChestnuts >= item.cost;

              return (
                <div
                  key={item.id}
                  className="rounded-[26px] bg-white border border-cyan-100 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 border border-amber-100 text-2xl shadow-inner">
                        {item.icon}
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="rounded-full bg-amber-500/15 px-2.5 py-1 text-xs font-black text-amber-800 border border-amber-500/20">
                          {item.cost} 🌰 Hạt dẻ
                        </span>
                        {item.popular && (
                          <span className="text-[10px] font-bold text-rose-500 mt-1">
                            🔥 Phổ biến nhất
                          </span>
                        )}
                      </div>
                    </div>

                    <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600">
                      {item.category}
                    </span>
                    <h4 className="mt-2 text-sm font-bold text-slate-900 leading-snug">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs text-slate-500 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] text-slate-400">
                      Còn lại: {item.stock} suất
                    </span>
                    <button
                      onClick={() => handleRedeem(item)}
                      disabled={!canAfford}
                      className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition active:scale-95 ${
                        canAfford
                          ? 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>{canAfford ? 'Đổi Quà Ngay' : 'Chưa đủ hạt dẻ'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: LEADERBOARD */}
      {activeTab === 'leaderboard' && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Bảng Vinh Danh Học Sinh Lớp 10A1
              </h3>
              <p className="text-xs text-slate-500">
                Xếp hạng dựa trên Điểm Tư Duy & Chỉ số Tự Thử (Không chỉ điểm số bài làm).
              </p>
            </div>
            <span className="text-xs font-semibold text-cyan-800">Cập nhật theo tuần</span>
          </div>

          <div className="overflow-hidden rounded-[26px] bg-white border border-cyan-100 shadow-xs">
            <div className="divide-y divide-slate-100">
              {leaderboardStudents.map((st, idx) => {
                const rankNumber = idx + 1;
                return (
                  <div
                    key={st.id}
                    className={`flex items-center justify-between p-4 sm:p-5 transition-colors ${
                      st.isMe
                        ? 'bg-cyan-50/70 border-l-4 border-cyan-700'
                        : 'hover:bg-slate-50/70'
                    }`}
                  >
                    <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                      {/* Rank Position */}
                      <div
                        className={`flex h-8 w-8 sm:h-9 sm:w-9 flex-shrink-0 items-center justify-center rounded-xl font-black text-xs sm:text-sm ${
                          rankNumber === 1
                            ? 'bg-amber-400 text-amber-950 shadow-sm'
                            : rankNumber === 2
                            ? 'bg-slate-300 text-slate-900 shadow-xs'
                            : rankNumber === 3
                            ? 'bg-amber-600 text-white shadow-xs'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        #{rankNumber}
                      </div>

                      {/* Avatar */}
                      <img
                        src={st.avatar}
                        alt={st.name}
                        className="h-10 w-10 sm:h-11 sm:w-11 rounded-2xl border border-slate-200 bg-white"
                      />

                      {/* Name & Class */}
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                            {st.name}
                          </h4>
                          {st.isMe && (
                            <span className="rounded-full bg-cyan-800 text-white px-2 py-0.2 text-[10px] font-bold">
                              Bạn
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-slate-500 mt-0.5">
                          {st.class} • Hạng {st.rank} {st.rankIcon}
                        </p>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 sm:gap-6 text-right">
                      <div className="hidden sm:block">
                        <p className="text-[10px] text-slate-400 font-medium">Chỉ số tự lập</p>
                        <p className="text-xs font-bold text-teal-700">{st.selfReliance}</p>
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-400 font-medium">Điểm tư duy</p>
                        <p className="text-xs sm:text-sm font-black text-slate-900">
                          {st.points.toLocaleString()} đ
                        </p>
                      </div>
                      <div className="flex items-center gap-1 font-bold text-amber-700 text-xs sm:text-sm bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200">
                        <span>{st.chestnuts}</span>
                        <span>🌰</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: REDEMPTION HISTORY */}
      {activeTab === 'history' && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Lịch Sử Đổi Quà Của Bạn
              </h3>
              <p className="text-xs text-slate-500">
                Mang mã nhận quà bên dưới đến căng-tin trường hoặc gặp cô giáo để nhận quà.
              </p>
            </div>
          </div>

          {redemptions.length === 0 ? (
            <div className="rounded-[26px] bg-white border border-cyan-100 p-8 text-center text-slate-500">
              <ShoppingBag className="mx-auto h-12 w-12 text-slate-300 mb-2" />
              <p className="text-sm font-semibold">Bạn chưa đổi món quà nào.</p>
              <button
                onClick={() => setActiveTab('shop')}
                className="mt-3 text-xs font-bold text-cyan-800 hover:underline"
              >
                Khám phá cửa hàng ngay →
              </button>
            </div>
          ) : (
            <div className="overflow-hidden rounded-[26px] bg-white border border-cyan-100 shadow-xs">
              <div className="divide-y divide-slate-100">
                {redemptions.map((red) => (
                  <div
                    key={red.id}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/50"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                          {red.rewardTitle}
                        </h4>
                        <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                          -{red.cost} 🌰
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-1">
                        Thời gian đổi: {red.timestamp}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="rounded-xl bg-slate-100 px-3 py-1.5 font-mono text-xs font-bold text-slate-700 border border-slate-200">
                        Mã: {red.code}
                      </div>
                      <span className="rounded-full bg-amber-50 px-2.5 py-1 text-xs font-bold text-amber-800 border border-amber-200 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {red.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
