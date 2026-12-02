/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { UserRole, UserProfile, Conversation, StudentAnalytics, RewardItem, RedemptionRecord, ChatMessage } from './types';
import {
  getStoredRole,
  setStoredRole,
  getStudentProfile,
  saveStudentProfile,
  getTeacherProfile,
  getStoredConversations,
  saveConversations,
  getStoredStudentsAnalytics,
  saveStudentsAnalytics,
  getStoredRedemptions,
  saveRedemptions,
} from './utils/storage';
import { Header } from './components/Header';
import { WelcomeHero } from './components/Home/WelcomeHero';
import { ChatView } from './components/Chat/ChatView';
import { ThinkingJournal } from './components/Journal/ThinkingJournal';
import { LeaderboardAndShop } from './components/Leaderboard/LeaderboardAndShop';
import { TeacherDashboard } from './components/Teacher/TeacherDashboard';
import { RoleLoginModal } from './components/RoleLoginModal';
import { MascotToast } from './components/MascotToast';

export default function App() {
  // Navigation & Role States
  const [currentTab, setCurrentTab] = useState<'home' | 'chat' | 'journal' | 'rewards' | 'teacher'>('home');
  const [role, setRole] = useState<UserRole>(getStoredRole());
  const [showRoleModal, setShowRoleModal] = useState(false);

  // Profiles
  const [studentProfile, setStudentProfile] = useState<UserProfile>(getStudentProfile());
  const teacherProfile = getTeacherProfile();

  // App Data
  const [conversations, setConversations] = useState<Conversation[]>(getStoredConversations());
  const [activeConversationId, setActiveConversationId] = useState<string>(
    conversations[0]?.id || 'conv-1'
  );
  const [studentsAnalytics, setStudentsAnalytics] = useState<StudentAnalytics[]>(getStoredStudentsAnalytics());
  const [redemptions, setRedemptions] = useState<RedemptionRecord[]>(getStoredRedemptions());

  // Chat Sending State
  const [isSending, setIsSending] = useState(false);

  // Celebratory Mascot Toast State
  const [toastInfo, setToastInfo] = useState<{
    show: boolean;
    points: number;
    chestnuts: number;
    title?: string;
    message?: string;
  }>({
    show: false,
    points: 0,
    chestnuts: 0,
  });

  // Keep localStorage synced
  useEffect(() => {
    setStoredRole(role);
  }, [role]);

  useEffect(() => {
    saveStudentProfile(studentProfile);
  }, [studentProfile]);

  useEffect(() => {
    saveConversations(conversations);
  }, [conversations]);

  useEffect(() => {
    saveStudentsAnalytics(studentsAnalytics);
  }, [studentsAnalytics]);

  useEffect(() => {
    saveRedemptions(redemptions);
  }, [redemptions]);

  // Role switching
  const handleSelectRole = (newRole: UserRole) => {
    setRole(newRole);
    if (newRole === 'teacher' && currentTab !== 'teacher') {
      setCurrentTab('teacher');
    } else if (newRole === 'student' && currentTab === 'teacher') {
      setCurrentTab('chat');
    }
  };

  const handleQuickToggleRole = () => {
    const nextRole: UserRole = role === 'student' ? 'teacher' : 'student';
    handleSelectRole(nextRole);
  };

  // Chat Actions
  const handleNewConversation = () => {
    const newId = `conv-${Date.now()}`;
    const newConv: Conversation = {
      id: newId,
      title: 'Bài tập mới cùng Sóc Tri Thức',
      subject: 'Toán',
      lastUpdated: 'Vừa xong',
      attemptCount: 0,
      hintCount: 0,
      solutionUnlocked: false,
      messages: [
        {
          id: `m-welcome-${Date.now()}`,
          sender: 'assistant',
          content: `Chào bạn! 🐿️ Mình là Sóc Tri Thức - gia sư sư phạm của bạn đây!
Hôm nay bạn cần Sóc hỗ trợ bài tập nào? Bạn có thể:
1. Nhập đề bài vào khung chat bên dưới.
2. Nhấn nút "Gửi ảnh bài tập" để tải ảnh hoặc chọn bài toán mẫu.

Hãy nhớ: Sóc sẽ gợi ý từng bước để bạn tự làm chủ kiến thức nhé! 🌰✨`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ],
    };

    setConversations([newConv, ...conversations]);
    setActiveConversationId(newId);
  };

  const handleDeleteConversation = (id: string) => {
    const updated = conversations.filter((c) => c.id !== id);
    if (updated.length > 0) {
      setConversations(updated);
      if (activeConversationId === id) {
        setActiveConversationId(updated[0].id);
      }
    }
  };

  // Send message to backend Gemini tutor API
  const handleSendMessage = async (
    convId: string,
    text: string,
    options?: {
      actionType?: 'question' | 'hint' | 'continue' | 'solution' | 'verify_attempt';
      imageUrl?: string;
      attemptText?: string;
      hintLevel?: number;
    }
  ) => {
    const actionType = options?.actionType || 'question';
    const imageUrl = options?.imageUrl;
    const attemptText = options?.attemptText;
    const hintLevel = options?.hintLevel || 1;

    // Create user message
    const userMsg: ChatMessage = {
      id: `usr-${Date.now()}`,
      sender: 'user',
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      imageUrl,
      actionType,
    };

    // Update conversation with user message immediately
    const updatedConvs = conversations.map((c) => {
      if (c.id === convId) {
        let newTitle = c.title;
        // If it was default new title and user asked a question, set title from question
        if (c.title === 'Bài tập mới cùng Sóc Tri Thức' && text.length > 3) {
          newTitle = text.slice(0, 35) + (text.length > 35 ? '...' : '');
        }

        const newAttemptCount = actionType === 'verify_attempt' ? c.attemptCount + 1 : c.attemptCount;
        const newHintCount = actionType === 'hint' ? c.hintCount + 1 : c.hintCount;
        const newSolutionUnlocked = actionType === 'solution' ? true : c.solutionUnlocked;

        return {
          ...c,
          title: newTitle,
          lastUpdated: 'Vừa xong',
          attemptCount: newAttemptCount,
          hintCount: newHintCount,
          solutionUnlocked: newSolutionUnlocked,
          messages: [...c.messages, userMsg],
        };
      }
      return c;
    });

    setConversations(updatedConvs);
    setIsSending(true);

    try {
      const response = await fetch('/api/gemini/tutor', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt: text,
          actionType,
          attemptText,
          image: imageUrl,
          hintLevel,
        }),
      });

      const data = await response.json();
      const replyContent = data.text || 'Sóc Tri Thức đã nhận được bài và đang cùng bạn suy nghĩ...';

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: 'assistant',
        content: replyContent,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actionType,
        isFallback: data.isFallback,
      };

      setConversations((prev) =>
        prev.map((c) => {
          if (c.id === convId) {
            return {
              ...c,
              messages: [...c.messages, aiMsg],
            };
          }
          return c;
        })
      );
    } catch (err) {
      console.error('Failed to communicate with tutor API:', err);
      // Resilient local fallback
      const fallbackAiMsg: ChatMessage = {
        id: `ai-err-${Date.now()}`,
        sender: 'assistant',
        content: `💡 **Sóc Tri Thức gợi ý**:
Mình nhận thấy đây là một bài tập rất thú vị! Để giải được, bước đầu tiên bạn hãy kiểm tra lại các dữ kiện đã biết và định lý liên quan nhé. Bạn có muốn Sóc hỗ trợ thêm nấc gợi ý tiếp theo không? 🌰✨`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        actionType,
        isFallback: true,
      };

      setConversations((prev) =>
        prev.map((c) => {
          if (c.id === convId) {
            return {
              ...c,
              messages: [...c.messages, fallbackAiMsg],
            };
          }
          return c;
        })
      );
    } finally {
      setIsSending(false);
    }
  };

  // Reward student on self-attempt
  const handleRewardAttempt = (attemptText: string) => {
    const pointsAwarded = 50;
    const chestnutsAwarded = 3;

    setStudentProfile((prev) => ({
      ...prev,
      points: prev.points + pointsAwarded,
      chestnuts: prev.chestnuts + chestnutsAwarded,
    }));

    setToastInfo({
      show: true,
      points: pointsAwarded,
      chestnuts: chestnutsAwarded,
      title: 'Thưởng Tự Thử Tư Duy!',
      message: `Bạn vừa ghi lại bước suy nghĩ: "${attemptText.slice(0, 45)}...". Rất tuyệt vời!`,
    });

    // Update current student's stats in teacher analytics
    setStudentsAnalytics((prev) =>
      prev.map((st) => {
        if (st.id === 'stu-3') {
          // Dang student
          return {
            ...st,
            hintsRequested: st.hintsRequested + 1,
            attemptRate: Math.min(100, Math.round((st.attemptRate + 1.2) * 10) / 10),
            behaviorLogs: [
              {
                id: `log-${Date.now()}`,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                action: 'Tự thử xuất sắc',
                type: 'positive',
                detail: `Tự viết bước làm: "${attemptText.slice(0, 35)}..." (+3 hạt dẻ)`,
              },
              ...st.behaviorLogs,
            ],
          };
        }
        return st;
      })
    );
  };

  // Bypass gate without reward
  const handleBypassGateWithoutReward = () => {
    // Record slight warning in teacher analytics for educational observation
    setStudentsAnalytics((prev) =>
      prev.map((st) => {
        if (st.id === 'stu-3') {
          return {
            ...st,
            fullAnswersRequested: st.fullAnswersRequested + 1,
            behaviorLogs: [
              {
                id: `log-${Date.now()}`,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                action: 'Xem giải trực tiếp',
                type: 'neutral',
                detail: 'Học sinh bỏ qua cổng tự thử để mở lời giải mẫu.',
              },
              ...st.behaviorLogs,
            ],
          };
        }
        return st;
      })
    );
  };

  // Redeem Reward in Chestnut Store
  const handleRedeemReward = (reward: RewardItem): boolean => {
    if (studentProfile.chestnuts < reward.cost) return false;

    // Deduct chestnuts
    setStudentProfile((prev) => ({
      ...prev,
      chestnuts: prev.chestnuts - reward.cost,
    }));

    // Create redemption record
    const randomCode = `TB-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
    const newRecord: RedemptionRecord = {
      id: `red-${Date.now()}`,
      rewardId: reward.id,
      rewardTitle: reward.title,
      cost: reward.cost,
      timestamp: new Date().toLocaleString([], {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
      status: 'Đang chờ xử lý',
      code: randomCode,
    };

    setRedemptions([newRecord, ...redemptions]);

    // Show celebration
    setToastInfo({
      show: true,
      points: 0,
      chestnuts: -reward.cost,
      title: 'Đổi Quà Thành Công! 🎉',
      message: `Bạn đã đổi "${reward.title}". Mã nhận quà: ${randomCode}.`,
    });

    return true;
  };

  // Update student in teacher analytics
  const handleUpdateStudent = (updatedStudent: StudentAnalytics) => {
    setStudentsAnalytics((prev) =>
      prev.map((st) => (st.id === updatedStudent.id ? updatedStudent : st))
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 antialiased selection:bg-cyan-200 selection:text-cyan-900">
      {/* HEADER */}
      <Header
        currentTab={currentTab}
        onSelectTab={(tab) => setCurrentTab(tab)}
        role={role}
        profile={role === 'student' ? studentProfile : teacherProfile}
        onOpenRoleModal={() => setShowRoleModal(true)}
        onQuickToggleRole={handleQuickToggleRole}
      />

      {/* VIEW ROUTER */}
      <div className="relative">
        {currentTab === 'home' && (
          <WelcomeHero
            role={role}
            onGoToChat={() => setCurrentTab('chat')}
            onGoToTeacherDashboard={() => {
              if (role !== 'teacher') setRole('teacher');
              setCurrentTab('teacher');
            }}
            onOpenRoleModal={() => setShowRoleModal(true)}
          />
        )}

        {currentTab === 'chat' && (
          <ChatView
            conversations={conversations}
            activeConversationId={activeConversationId}
            onSelectConversation={(id) => setActiveConversationId(id)}
            onNewConversation={handleNewConversation}
            onDeleteConversation={handleDeleteConversation}
            onSendMessage={handleSendMessage}
            onRewardAttempt={handleRewardAttempt}
            onBypassGateWithoutReward={handleBypassGateWithoutReward}
            isSending={isSending}
            studentPoints={studentProfile.points}
            studentChestnuts={studentProfile.chestnuts}
          />
        )}

        {currentTab === 'journal' && (
          <ThinkingJournal
            studentName={studentProfile.name}
            points={studentProfile.points}
            chestnuts={studentProfile.chestnuts}
            onGoToChat={() => setCurrentTab('chat')}
          />
        )}

        {currentTab === 'rewards' && (
          <LeaderboardAndShop
            currentStudentId={studentProfile.id}
            studentPoints={studentProfile.points}
            studentChestnuts={studentProfile.chestnuts}
            redemptions={redemptions}
            onRedeemReward={handleRedeemReward}
            onGoToChat={() => setCurrentTab('chat')}
          />
        )}

        {currentTab === 'teacher' && (
          <TeacherDashboard
            students={studentsAnalytics}
            onUpdateStudent={handleUpdateStudent}
          />
        )}
      </div>

      {/* ROLE SWITCH MODAL */}
      <RoleLoginModal
        isOpen={showRoleModal}
        currentRole={role}
        onClose={() => setShowRoleModal(false)}
        onSelectRole={handleSelectRole}
      />

      {/* CELEBRATORY MASCOT REWARD TOAST */}
      <MascotToast
        show={toastInfo.show}
        pointsAdded={toastInfo.points}
        chestnutsAdded={toastInfo.chestnuts}
        title={toastInfo.title}
        message={toastInfo.message}
        onClose={() => setToastInfo((prev) => ({ ...prev, show: false }))}
      />
    </div>
  );
}
