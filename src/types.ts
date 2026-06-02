// Shared Data Types and Interfaces for Stunny

export interface Task {
  id: string;
  title: string;
  description?: string;
  category: 'personal' | 'work';
  quadrant: 'Q1' | 'Q2' | 'Q3' | 'Q4'; // Q1: Do, Q2: Schedule, Q3: Delegate, Q4: Eliminate
  status: 'todo' | 'doing' | 'done';
  dueDate?: string;
  isAiRecommended?: boolean;
  timeSlot?: {
    dayOfWeek: number; // 1 = Mon, 2 = Tue, 3 = Wed, 4 = Thu, 5 = Fri, 6 = Sat, 7 = Sun
    startTime: string; // e.g., "10:00"
    endTime: string;   // e.g., "11:30"
  };
}

export interface User {
  name: string;
  email: string;
  avatarUrl: string;
  streak: number;
  feeling: 'good' | 'neutral' | 'poor';
}

export type ViewState = 'login' | 'home' | 'matrix' | 'calendar' | 'profile';

export type PersonaMode = 'personal' | 'work';
