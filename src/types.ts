export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  milliseconds: number;
  totalMsRemaining: number;
}

export interface WaitlistEntry {
  id: string;
  email: string;
  role: string;
  timestamp: number;
  waitlistNumber: number;
}

export interface AcademicPillar {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string; // Used to dynamically choose Lucide icons
  curriculum: string[];
  highlights: string[];
  durationWeeks: number;
  level: 'Foundational' | 'Advanced' | 'Elite Vanguard';
}

export interface TriviaQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  field: string;
}
