export type PageType = 
  | 'landing' 
  | 'auth' 
  | 'student' 
  | 'instructor' 
  | 'admin' 
  | 'courses' 
  | 'profile';

export type UserRole = 'student' | 'instructor' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  bio: string;
  joinedDate: string;
  title: string;
  metrics: {
    coursesEnrolled?: number;
    coursesCompleted?: number;
    certificatesEarned?: number;
    learningHours?: number;
    coursesCreated?: number;
    totalStudentsTaught?: number;
    averageRating?: number;
  };
}

export interface Course {
  id: string;
  title: string;
  description: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'All Levels';
  instructorName: string;
  instructorAvatar: string;
  rating: number;
  totalStudents: number;
  totalModules: number;
  duration: string;
  price: number;
  thumbnail: string;
  progress?: number; // 0 - 100 for enrolled students
  tags: string[];
  lastAccessed?: string;
  status?: 'active' | 'draft' | 'archived' | 'pending';
}

export interface Assignment {
  id: string;
  title: string;
  courseTitle: string;
  dueDate: string;
  status: 'pending' | 'submitted' | 'graded' | 'overdue';
  grade?: string;
  totalPoints: number;
}

export interface Activity {
  id: string;
  type: 'course' | 'assignment' | 'certificate' | 'system' | 'payment';
  title: string;
  description: string;
  timestamp: string;
}

export interface SystemStats {
  totalUsers: number;
  activeCourses: number;
  monthlyRevenue: number;
  completionRate: number;
  serverUptime: string;
  pendingApprovals: number;
}
