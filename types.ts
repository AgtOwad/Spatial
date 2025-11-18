
export interface Message {
  id: string;
  sender: 'user' | 'ai' | 'other';
  text: string;
  timestamp: string;
  avatar?: string;
  senderName?: string;
}

export interface CourseModule {
  id: string;
  title: string;
  description: string;
  iconColor: string;
  iconBg: string;
}

export interface Video {
  id: string;
  title: string;
  duration: string;
  active?: boolean;
  type: 'video' | 'audio';
}

export type Page = 'dashboard' | 'calendar' | 'messages' | 'history' | 'courses';
