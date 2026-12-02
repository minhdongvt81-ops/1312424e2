import { UserProfile, Conversation, StudentAnalytics, RedemptionRecord } from '../types';
import {
  CURRENT_STUDENT_DEFAULT,
  CURRENT_TEACHER_DEFAULT,
  SAMPLE_CONVERSATIONS,
  SAMPLE_STUDENTS_ANALYTICS,
} from '../data/mockData';

const STORAGE_KEYS = {
  CURRENT_ROLE: 'thinkbridge_current_role',
  STUDENT_PROFILE: 'thinkbridge_student_profile',
  TEACHER_PROFILE: 'thinkbridge_teacher_profile',
  CONVERSATIONS: 'thinkbridge_conversations',
  STUDENT_ANALYTICS: 'thinkbridge_student_analytics',
  REDEMPTIONS: 'thinkbridge_redemptions',
};

export const getStoredRole = (): 'student' | 'teacher' => {
  try {
    const role = localStorage.getItem(STORAGE_KEYS.CURRENT_ROLE);
    if (role === 'teacher' || role === 'student') return role;
  } catch (e) {
    console.warn(e);
  }
  return 'student';
};

export const setStoredRole = (role: 'student' | 'teacher') => {
  try {
    localStorage.setItem(STORAGE_KEYS.CURRENT_ROLE, role);
  } catch (e) {
    console.warn(e);
  }
};

export const getStudentProfile = (): UserProfile => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STUDENT_PROFILE);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn(e);
  }
  return CURRENT_STUDENT_DEFAULT;
};

export const saveStudentProfile = (profile: UserProfile) => {
  try {
    localStorage.setItem(STORAGE_KEYS.STUDENT_PROFILE, JSON.stringify(profile));
  } catch (e) {
    console.warn(e);
  }
};

export const getTeacherProfile = (): UserProfile => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TEACHER_PROFILE);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn(e);
  }
  return CURRENT_TEACHER_DEFAULT;
};

export const getStoredConversations = (): Conversation[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CONVERSATIONS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.warn(e);
  }
  return SAMPLE_CONVERSATIONS;
};

export const saveConversations = (conversations: Conversation[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.CONVERSATIONS, JSON.stringify(conversations));
  } catch (e) {
    console.warn(e);
  }
};

export const getStoredStudentsAnalytics = (): StudentAnalytics[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STUDENT_ANALYTICS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (e) {
    console.warn(e);
  }
  return SAMPLE_STUDENTS_ANALYTICS;
};

export const saveStudentsAnalytics = (students: StudentAnalytics[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.STUDENT_ANALYTICS, JSON.stringify(students));
  } catch (e) {
    console.warn(e);
  }
};

export const getStoredRedemptions = (): RedemptionRecord[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.REDEMPTIONS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn(e);
  }
  return [
    {
      id: 'red-init-1',
      rewardId: 'rew-2',
      rewardTitle: 'Bộ Sticker Sóc Siêu Tư Duy Độc Quyền',
      cost: 15,
      timestamp: '2026-11-04 14:15',
      status: 'Đã nhận mã',
      code: 'STICKER-SOC-99',
    },
  ];
};

export const saveRedemptions = (redemptions: RedemptionRecord[]) => {
  try {
    localStorage.setItem(STORAGE_KEYS.REDEMPTIONS, JSON.stringify(redemptions));
  } catch (e) {
    console.warn(e);
  }
};
