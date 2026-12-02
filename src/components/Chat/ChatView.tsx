import React, { useState, useRef, useEffect } from 'react';
import { Conversation, ChatMessage } from '../../types';
import {
  MessageCircle,
  Plus,
  Send,
  Lightbulb,
  ArrowRight,
  BookOpen,
  Sparkles,
  Camera,
  Trash2,
  ChevronLeft,
  Clock,
  CheckCircle2,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';
import { ImageExercisePicker } from './ImageExercisePicker';
import { SelfAttemptGateModal } from '../SelfAttemptGateModal';

interface ChatViewProps {
  conversations: Conversation[];
  activeConversationId: string;
  onSelectConversation: (id: string) => void;
  onNewConversation: () => void;
  onDeleteConversation: (id: string) => void;
  onSendMessage: (
    convId: string,
    text: string,
    options?: {
      actionType?: 'question' | 'hint' | 'continue' | 'solution' | 'verify_attempt';
      imageUrl?: string;
      attemptText?: string;
      hintLevel?: number;
    }
  ) => Promise<void>;
  onRewardAttempt: (attemptText: string) => void;
  onBypassGateWithoutReward: () => void;
  isSending: boolean;
  studentPoints: number;
  studentChestnuts: number;
}

export const ChatView: React.FC<ChatViewProps> = ({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewConversation,
  onDeleteConversation,
  onSendMessage,
  onRewardAttempt,
  onBypassGateWithoutReward,
  isSending,
  studentPoints,
  studentChestnuts,
}) => {
  const [inputText, setInputText] = useState('');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [showGateModal, setShowGateModal] = useState(false);
  const [currentHintLevel, setCurrentHintLevel] = useState(1);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeConv = conversations.find((c) => c.id === activeConversationId) || conversations[0];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeConv?.messages, isSending]);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if ((!inputText.trim() && !selectedImage) || isSending || !activeConv) return;

    const text = inputText.trim() || 'Em gửi hình ảnh bài tập nhờ Sóc Tri Thức hướng dẫn gợi ý ạ!';
    const img = selectedImage || undefined;

    setInputText('');
    setSelectedImage(null);
    setCurrentHintLevel(1);

    await onSendMessage(activeConv.id, text, {
      actionType: 'question',
      imageUrl: img,
    });
  };

  // Action button: Gợi ý thêm (Hint level 1 -> 2 -> 3)
  const handleRequestHint = async () => {
    if (isSending || !activeConv) return;
    const nextLevel = currentHintLevel >= 3 ? 3 : currentHintLevel + 1;
    setCurrentHintLevel(nextLevel);

    const lastUserMsg = [...activeConv.messages].reverse().find((m) => m.sender === 'user');
    const promptRef = lastUserMsg ? lastUserMsg.content : activeConv.title;

    await onSendMessage(activeConv.id, `Sóc ơi, em cần gợi ý thêm Nấc ${nextLevel} để tự làm tiếp!`, {
      actionType: 'hint',
      hintLevel: nextLevel,
    });
  };

  // Action button: Tiếp tục
  const handleRequestContinue = async () => {
    if (isSending || !activeConv) return;
    await onSendMessage(activeConv.id, 'Sóc hướng dẫn em bước tiếp theo cần làm gì nhé!', {
      actionType: 'continue',
    });
  };

  // Action button: Xem lời giải (Kích hoạt cổng tự thử nếu chưa tự thử)
  const handleRequestSolution = () => {
    if (isSending || !activeConv) return;

    // Check if student has already made an attempt in this conversation
    if (activeConv.attemptCount === 0 && !activeConv.solutionUnlocked) {
      setShowGateModal(true);
    } else {
      // Unlocked or already attempted
      executeUnlockSolution();
    }
  };

  const executeUnlockSolution = async () => {
    if (!activeConv) return;
    await onSendMessage(activeConv.id, 'Em xin xem lời giải chi tiết mẫu để đối chiếu và rút kinh nghiệm ạ.', {
      actionType: 'solution',
    });
  };

  const handleGateAttemptSubmit = async (attemptText: string) => {
    setShowGateModal(false);
    onRewardAttempt(attemptText);

    if (activeConv) {
      // Send attempt message first
      await onSendMessage(activeConv.id, `Em đã tự thử bước làm: "${attemptText}". Nhờ Sóc nhận xét và mở lời giải giúp em!`, {
        actionType: 'verify_attempt',
        attemptText,
      });

      // Then unlock solution
      setTimeout(() => {
        executeUnlockSolution();
      }, 600);
    }
  };

  const handleGateBypass = () => {
    setShowGateModal(false);
    onBypassGateWithoutReward();
    executeUnlockSolution();
  };

  const formatTextWithMarkdown = (content: string) => {
    return content.split('\n').map((line, idx) => {
      // Bold rendering
      let formatted = line;
      // Handle list bullets
      const isBullet = line.trim().startsWith('- ') || line.trim().startsWith('• ');
      const isNumbered = /^\d+\.\s/.test(line.trim());

      return (
        <p
          key={idx}
          className={`${idx > 0 ? 'mt-1.5' : ''} ${
            isBullet || isNumbered ? 'pl-2 text-slate-800' : ''
          }`}
        >
          {formatted}
        </p>
      );
    });
  };

  return (
    <div className="flex h-[calc(100vh-4.25rem)] w-full overflow-hidden bg-slate-50">
      {/* LEFT SIDEBAR: Conversations History */}
      <aside
        className={`${
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } md:translate-x-0 fixed md:static inset-y-0 left-0 z-30 w-72 sm:w-80 border-r border-cyan-100 bg-white transition-transform duration-200 flex flex-col shadow-lg md:shadow-none`}
      >
        {/* New Chat Button */}
        <div className="p-4 border-b border-cyan-100">
          <button
            onClick={() => {
              onNewConversation();
              setMobileSidebarOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-800 to-cyan-700 hover:from-cyan-900 hover:to-cyan-800 text-white px-4 py-2.5 text-xs font-bold shadow-sm shadow-cyan-800/20 active:scale-98 transition"
          >
            <Plus className="h-4 w-4" />
            + Cuộc Trò Chuyện Mới
          </button>
        </div>

        {/* Conversation List */}
        <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
          <div className="px-2 py-1 text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
            <span>Lịch sử học tập gần đây</span>
            <span className="text-[10px] text-cyan-800 font-normal">{conversations.length} cuộc hội thoại</span>
          </div>

          {conversations.map((conv) => {
            const isActive = conv.id === activeConversationId;
            return (
              <div
                key={conv.id}
                onClick={() => {
                  onSelectConversation(conv.id);
                  setMobileSidebarOpen(false);
                }}
                className={`group relative flex items-start justify-between rounded-2xl p-3 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-cyan-50 border border-cyan-200 text-cyan-900 shadow-xs'
                    : 'hover:bg-slate-100 text-slate-700 border border-transparent'
                }`}
              >
                <div className="flex items-start gap-2.5 min-w-0 flex-1">
                  <div
                    className={`mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-xl text-xs font-bold ${
                      isActive ? 'bg-cyan-800 text-white' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {conv.subject === 'Toán' ? '∑' : conv.subject === 'Vật lý' ? '⚡' : conv.subject === 'Hóa học' ? '🧪' : '📝'}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h5 className="text-xs font-bold truncate leading-snug">
                      {conv.title}
                    </h5>
                    <div className="mt-1 flex items-center gap-2 text-[10px] text-slate-400">
                      <span className="flex items-center gap-0.5">
                        <Clock className="h-2.5 w-2.5" />
                        {conv.lastUpdated}
                      </span>
                      {conv.attemptCount > 0 && (
                        <span className="text-teal-600 font-semibold flex items-center gap-0.5">
                          • {conv.attemptCount} lần tự thử
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {conversations.length > 1 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteConversation(conv.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 p-1 rounded-lg text-slate-400 hover:text-rose-500 hover:bg-white transition"
                    title="Xóa cuộc trò chuyện này"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        {/* Motivational Sidebar Footer */}
        <div className="p-3 m-3 rounded-2xl bg-gradient-to-br from-cyan-50 to-teal-50 border border-cyan-100">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌰</span>
            <div>
              <p className="text-xs font-bold text-cyan-900">
                Kho Hạt Dẻ: {studentChestnuts} 🌰
              </p>
              <p className="text-[11px] text-cyan-700">
                Tự thử mỗi bài để nhận +3 hạt dẻ đổi trà sữa nhé!
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* BACKDROP for Mobile Sidebar */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-20 bg-slate-900/40 md:hidden backdrop-blur-xs"
        />
      )}

      {/* MAIN CHAT AREA */}
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Chat Header Bar */}
        <div className="flex items-center justify-between border-b border-cyan-100 bg-white/80 px-4 py-2.5 backdrop-blur-sm">
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setMobileSidebarOpen(true)}
              className="md:hidden rounded-xl p-1.5 text-slate-600 hover:bg-slate-100"
            >
              <MessageCircle className="h-5 w-5 text-cyan-800" />
            </button>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-100 text-lg">
              🐿️
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 truncate max-w-[200px] sm:max-w-md">
                  {activeConv?.title || 'Phòng học cùng Sóc Tri Thức'}
                </h3>
                <span className="rounded-full bg-cyan-100 px-2 py-0.2 text-[10px] font-bold text-cyan-800 border border-cyan-200">
                  {activeConv?.subject || 'Toán'}
                </span>
              </div>
              <p className="text-[10px] sm:text-xs text-slate-500 flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Sóc đang sẵn sàng gợi mở từng bước cho bạn
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700 border border-teal-200">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {activeConv?.attemptCount || 0} nỗ lực tự thử
            </span>
          </div>
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {activeConv?.messages.map((msg) => {
            const isUser = msg.sender === 'user';

            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isUser ? 'justify-end' : 'justify-start'} animate-fade-in`}
              >
                {/* AI Avatar */}
                {!isUser && (
                  <div className="flex-shrink-0">
                    <div className="relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-2xl bg-amber-100 text-xl shadow-xs border border-amber-200">
                      🐿️
                      <div className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-cyan-600 text-[9px] text-white font-bold">
                        AI
                      </div>
                    </div>
                  </div>
                )}

                {/* Message Content Bubble */}
                <div
                  className={`max-w-[88%] sm:max-w-[75%] rounded-[24px] p-4 text-xs sm:text-sm shadow-xs transition-all ${
                    isUser
                      ? 'bg-gradient-to-br from-cyan-800 to-cyan-700 text-white rounded-tr-xs'
                      : 'bg-white border border-cyan-100/80 text-slate-800 rounded-tl-xs'
                  }`}
                >
                  {/* Sender title */}
                  <div className="flex items-center justify-between gap-3 mb-1.5 pb-1 border-b border-black/5 dark:border-white/10 text-[11px]">
                    <span className={`font-bold ${isUser ? 'text-cyan-200' : 'text-cyan-800'}`}>
                      {isUser ? 'Bạn (Nguyễn Hải Đăng)' : 'Sóc Tri Thức (Gia sư sư phạm)'}
                    </span>
                    <span className={`${isUser ? 'text-cyan-200/80' : 'text-slate-400'}`}>
                      {msg.timestamp}
                    </span>
                  </div>

                  {/* Attached image if any */}
                  {msg.imageUrl && (
                    <div className="mb-2.5 overflow-hidden rounded-xl border border-slate-200/60 bg-slate-100">
                      <img
                        src={msg.imageUrl}
                        alt="Đề bài tập đính kèm"
                        className="max-h-56 w-full object-contain bg-white"
                      />
                    </div>
                  )}

                  {/* Body Text */}
                  <div className="space-y-1 font-normal leading-relaxed whitespace-pre-wrap">
                    {msg.content}
                  </div>

                  {/* Special indicator for Fallback or Pedagogical mode */}
                  {msg.isFallback && (
                    <div className="mt-2 pt-2 border-t border-slate-100 text-[10px] text-slate-400 flex items-center gap-1">
                      <span>💡 Gợi ý theo giáo trình chuẩn ThinkBridge</span>
                    </div>
                  )}
                </div>

                {/* User Avatar */}
                {isUser && (
                  <div className="flex-shrink-0">
                    <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-2xl bg-cyan-100 text-cyan-800 font-bold text-xs shadow-xs border border-cyan-200">
                      Đăng
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Thinking Animation */}
          {isSending && (
            <div className="flex gap-3 justify-start animate-fade-in">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-amber-100 text-xl border border-amber-200">
                🐿️
              </div>
              <div className="rounded-[24px] rounded-tl-xs bg-white border border-cyan-100 p-3.5 shadow-xs flex items-center gap-2">
                <span className="flex gap-1">
                  <span className="h-2 w-2 rounded-full bg-cyan-600 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="h-2 w-2 rounded-full bg-cyan-600 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="h-2 w-2 rounded-full bg-cyan-600 animate-bounce" style={{ animationDelay: '300ms' }} />
                </span>
                <span className="text-xs font-semibold text-cyan-800">
                  Sóc Tri Thức đang suy ngẫm gợi ý phù hợp cho bạn...
                </span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* PEDAGOGICAL ACTION BAR: 3 Buttons */}
        <div className="bg-gradient-to-r from-cyan-50/90 via-teal-50/70 to-amber-50/80 px-4 py-2 border-t border-cyan-100 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-[11px] font-bold text-cyan-900">
            <span>🛡️ Cơ chế học có trách nhiệm:</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* 1. Gợi ý thêm */}
            <button
              onClick={handleRequestHint}
              disabled={isSending}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-amber-50 border border-amber-300 px-3 py-1.5 text-xs font-bold text-amber-900 shadow-2xs hover:shadow-xs active:scale-98 transition disabled:opacity-50"
              title="Nhận gợi ý từng nấc mà không làm lộ đáp án"
            >
              <Lightbulb className="h-3.5 w-3.5 text-amber-500 fill-amber-400" />
              <span>💡 Gợi ý thêm (Nấc {currentHintLevel}/3)</span>
            </button>

            {/* 2. Tiếp tục */}
            <button
              onClick={handleRequestContinue}
              disabled={isSending}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white hover:bg-cyan-50 border border-cyan-300 px-3 py-1.5 text-xs font-bold text-cyan-900 shadow-2xs hover:shadow-xs active:scale-98 transition disabled:opacity-50"
              title="Hướng dẫn bước tiếp theo"
            >
              <ArrowRight className="h-3.5 w-3.5 text-cyan-600" />
              <span>➡️ Tiếp tục</span>
            </button>

            {/* 3. Xem lời giải (Gated) */}
            <button
              onClick={handleRequestSolution}
              disabled={isSending}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-teal-700 to-cyan-800 hover:from-teal-800 hover:to-cyan-900 text-white px-3.5 py-1.5 text-xs font-bold shadow-xs hover:shadow-sm active:scale-98 transition disabled:opacity-50"
              title="Yêu cầu lời giải hoàn chỉnh (Cần tự thử trước nếu mới hỏi)"
            >
              <BookOpen className="h-3.5 w-3.5 text-amber-300" />
              <span>📖 Xem lời giải</span>
            </button>
          </div>
        </div>

        {/* INPUT BAR */}
        <div className="border-t border-cyan-100 bg-white p-3 sm:p-4">
          {/* Selected Image Thumbnail preview if attached */}
          {selectedImage && (
            <div className="mb-2 flex items-center gap-2 rounded-xl bg-cyan-50 p-2 text-xs border border-cyan-200 w-fit">
              <img src={selectedImage} alt="Thumbnail" className="h-10 w-10 rounded-lg object-cover" />
              <div>
                <p className="font-bold text-cyan-900">Đã đính kèm ảnh bài tập</p>
                <p className="text-[10px] text-cyan-700">Sóc sẽ phân tích hình ảnh này</p>
              </div>
              <button
                onClick={() => setSelectedImage(null)}
                className="ml-2 rounded-lg p-1 text-slate-400 hover:text-rose-600"
              >
                ✕
              </button>
            </div>
          )}

          <form onSubmit={handleSend} className="flex items-center gap-2">
            {/* Image Exercise Button */}
            <button
              type="button"
              onClick={() => setShowImagePicker(true)}
              className="flex-shrink-0 flex items-center gap-1.5 rounded-2xl bg-slate-100 hover:bg-cyan-50 text-slate-700 hover:text-cyan-800 border border-slate-200/80 px-3 py-2.5 text-xs font-semibold transition"
              title="Gửi ảnh bài tập từ máy hoặc chọn bài mẫu"
            >
              <Camera className="h-4 w-4 text-cyan-700" />
              <span className="hidden sm:inline">Gửi ảnh bài tập</span>
            </button>

            {/* Text Input */}
            <div className="relative flex-1">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Hỏi Sóc bài tập hoặc chia sẻ bước suy nghĩ của bạn..."
                disabled={isSending}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:border-cyan-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-cyan-100 transition"
              />
            </div>

            {/* Send Button */}
            <button
              type="submit"
              disabled={(!inputText.trim() && !selectedImage) || isSending}
              className="flex-shrink-0 flex items-center justify-center rounded-2xl bg-gradient-to-r from-cyan-800 to-cyan-700 hover:from-cyan-900 hover:to-cyan-800 disabled:from-slate-300 disabled:to-slate-300 text-white p-2.5 sm:px-4 sm:py-2.5 text-xs font-bold shadow-sm transition active:scale-95"
            >
              <Send className="h-4 w-4" />
              <span className="hidden sm:inline sm:ml-1.5">Gửi bài</span>
            </button>
          </form>
        </div>
      </main>

      {/* MODALS */}
      <ImageExercisePicker
        isOpen={showImagePicker}
        onClose={() => setShowImagePicker(false)}
        onSelectExercise={(ex) => {
          setInputText(ex.content);
          if (ex.imageBase64) setSelectedImage(ex.imageBase64);
        }}
      />

      <SelfAttemptGateModal
        isOpen={showGateModal}
        questionTitle={activeConv?.title}
        onClose={() => setShowGateModal(false)}
        onSubmitAttempt={handleGateAttemptSubmit}
        onBypassWithoutReward={handleGateBypass}
      />
    </div>
  );
};
