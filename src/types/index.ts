export type UserRole = 'student' | 'teacher';

export interface UserProfile {
  id: string;
  name: string;
  role: UserRole;
  avatar: string;
  grade: string;
  points: number;
  chestnuts: number;
  rank: 'Đồng' | 'Bạc' | 'Vàng' | 'Bạch kim';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
  imageUrl?: string;
  hintLevel?: number;
  actionType?: 'question' | 'hint' | 'continue' | 'solution' | 'verify_attempt';
  isFallback?: boolean;
}

export interface Conversation {
  id: string;
  title: string;
  subject: 'Toán' | 'Vật lý' | 'Hóa học' | 'Văn học' | 'Tiếng Anh' | 'Khác';
  lastUpdated: string;
  messages: ChatMessage[];
  attemptCount: number;
  hintCount: number;
  solutionUnlocked: boolean;
}

export type RiskLevel = 'Thấp' | 'Cần theo dõi' | 'Cao';

export interface StudentAnalytics {
  id: string;
  name: string;
  avatar: string;
  class: string;
  riskLevel: RiskLevel;
  totalQuestions: number;
  hintsRequested: number;
  fullAnswersRequested: number;
  attemptRate: number; // percentage (0-100)
  correctRate: number; // percentage (0-100)
  lastActive: string; // YYYY-MM-DD HH:mm
  date: string; // YYYY-MM-DD
  behaviorLogs: {
    id: string;
    time: string;
    action: string;
    type: 'positive' | 'warning' | 'neutral';
    detail: string;
  }[];
  teacherNote?: string;
  interventionStatus?: 'Chưa can thiệp' | 'Đã nhắc nhở' | 'Hẹn trao đổi' | 'Đã cải thiện';
}

export interface RewardItem {
  id: string;
  title: string;
  description: string;
  cost: number;
  category: 'Căng-tin' | 'Dụng cụ' | 'Đặc quyền' | 'Huy hiệu';
  icon: string;
  stock: number;
  popular?: boolean;
}

export interface RedemptionRecord {
  id: string;
  rewardId: string;
  rewardTitle: string;
  cost: number;
  timestamp: string;
  status: 'Đang chờ xử lý' | 'Đã nhận mã' | 'Đã hoàn thành';
  code: string;
}

export interface TeacherFilter {
  dateRange: '7d' | '14d' | '30d' | 'custom';
  startDate: string;
  endDate: string;
  riskLevel: 'Tất cả' | RiskLevel;
  searchQuery: string;
}
