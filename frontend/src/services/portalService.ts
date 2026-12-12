import { apiClient, USE_MOCK_API } from '@/services/apiClient';
import {
  ACHIEVEMENTS_LIST,
  ATTENDANCE_LIST,
  COURSES_LIST,
  INITIAL_NOTIFICATIONS,
  LESSONS_LIST,
  PORTAL_STUDENTS,
  QUESTION_BANK,
  QUIZZES_LIST,
  STUDENT_GROUPS,
  STUDENT_MISTAKES,
  TEACHER_PROFILE,
} from '@/services/mockData';
import type { ApiResponse } from '@/types/api';
import type {
  AchievementBadge,
  AppNotification,
  AttendanceRecord,
  CourseItem,
  LessonItem,
  PortalStudent,
  QuestionBankItem,
  QuizItem,
  StudentGroup,
  StudentMistakeItem,
  TeacherProfile,
} from '@/types/portal';

const delay = (ms = 140) => new Promise((resolve) => setTimeout(resolve, ms));

export const portalService = {
  async getTeacherProfile(): Promise<ApiResponse<TeacherProfile>> {
    if (!USE_MOCK_API) {
      const res = await apiClient.get<ApiResponse<TeacherProfile>>('/teacher/profile');
      return res.data;
    }
    return { isMock: true, data: TEACHER_PROFILE };
  },

  async getNotifications(): Promise<ApiResponse<AppNotification[]>> {
    if (!USE_MOCK_API) {
      const res = await apiClient.get<ApiResponse<AppNotification[]>>('/teacher/notifications');
      return res.data;
    }
    return { isMock: true, data: [...INITIAL_NOTIFICATIONS] };
  },

  async getStudents(): Promise<ApiResponse<PortalStudent[]>> {
    if (!USE_MOCK_API) {
      const res = await apiClient.get<ApiResponse<PortalStudent[]>>('/teacher/students');
      return res.data;
    }
    await delay();
    return { isMock: true, data: [...PORTAL_STUDENTS] };
  },

  async getGroups(): Promise<ApiResponse<StudentGroup[]>> {
    if (!USE_MOCK_API) {
      const res = await apiClient.get<ApiResponse<StudentGroup[]>>('/teacher/groups');
      return res.data;
    }
    await delay();
    return { isMock: true, data: [...STUDENT_GROUPS] };
  },

  async getCourses(): Promise<ApiResponse<CourseItem[]>> {
    if (!USE_MOCK_API) {
      const res = await apiClient.get<ApiResponse<CourseItem[]>>('/teacher/courses');
      return res.data;
    }
    await delay();
    return { isMock: true, data: [...COURSES_LIST] };
  },

  async getLessons(): Promise<ApiResponse<LessonItem[]>> {
    if (!USE_MOCK_API) {
      const res = await apiClient.get<ApiResponse<LessonItem[]>>('/teacher/lessons');
      return res.data;
    }
    await delay();
    return { isMock: true, data: [...LESSONS_LIST] };
  },

  async getQuizzes(): Promise<ApiResponse<QuizItem[]>> {
    if (!USE_MOCK_API) {
      const res = await apiClient.get<ApiResponse<QuizItem[]>>('/teacher/quizzes');
      return res.data;
    }
    await delay();
    return { isMock: true, data: [...QUIZZES_LIST] };
  },

  async getQuestionBank(): Promise<ApiResponse<QuestionBankItem[]>> {
    if (!USE_MOCK_API) {
      const res = await apiClient.get<ApiResponse<QuestionBankItem[]>>('/teacher/question-bank');
      return res.data;
    }
    await delay();
    return { isMock: true, data: [...QUESTION_BANK] };
  },

  async getStudentMistakes(): Promise<ApiResponse<StudentMistakeItem[]>> {
    if (!USE_MOCK_API) {
      const res = await apiClient.get<ApiResponse<StudentMistakeItem[]>>('/teacher/mistakes');
      return res.data;
    }
    await delay();
    return { isMock: true, data: [...STUDENT_MISTAKES] };
  },

  async getAttendance(): Promise<ApiResponse<AttendanceRecord[]>> {
    if (!USE_MOCK_API) {
      const res = await apiClient.get<ApiResponse<AttendanceRecord[]>>('/teacher/attendance');
      return res.data;
    }
    await delay();
    return { isMock: true, data: [...ATTENDANCE_LIST] };
  },

  async getAchievements(): Promise<ApiResponse<AchievementBadge[]>> {
    if (!USE_MOCK_API) {
      const res = await apiClient.get<ApiResponse<AchievementBadge[]>>('/teacher/achievements');
      return res.data;
    }
    await delay();
    return { isMock: true, data: [...ACHIEVEMENTS_LIST] };
  },
};
