import { Course, Assignment, Activity, SystemStats, User } from './types';

export const currentUserStudent: User = {
  id: 'u-101',
  name: 'Alex Vance',
  email: 'alex.vance@aether.io',
  role: 'student',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  bio: 'Full-stack AI developer & Cloud Architecture enthusiast pursuing mastery in Next.js, Rust, and LLM Engineering.',
  joinedDate: 'September 2024',
  title: 'Senior Software Engineering Student',
  metrics: {
    coursesEnrolled: 6,
    coursesCompleted: 4,
    certificatesEarned: 3,
    learningHours: 128
  }
};

export const currentUserInstructor: User = {
  id: 'u-202',
  name: 'Dr. Elena Rostova',
  email: 'elena.rostova@aether.io',
  role: 'instructor',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
  bio: 'Lead AI Researcher & Former Staff Engineer at DeepMind. Passionate about bringing production-grade machine learning to everyone.',
  joinedDate: 'January 2023',
  title: 'Principal AI Instructor',
  metrics: {
    coursesCreated: 8,
    totalStudentsTaught: 14250,
    averageRating: 4.95
  }
};

export const currentUserAdmin: User = {
  id: 'u-303',
  name: 'Marcus Sterling',
  email: 'marcus.admin@aether.io',
  role: 'admin',
  avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  bio: 'Platform System Administrator & Security Lead for Aether LMS Global Infrastructure.',
  joinedDate: 'November 2022',
  title: 'Chief Platform Administrator',
  metrics: {}
};

export const sampleCourses: Course[] = [
  {
    id: 'c-1',
    title: 'Advanced LLM Architecture & Fine-Tuning with PyTorch',
    description: 'Master Transformer models, RLHF, quantized fine-tuning, and scalable inference pipeline deployment.',
    category: 'AI & Data Science',
    level: 'Advanced',
    instructorName: 'Dr. Elena Rostova',
    instructorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    rating: 4.9,
    totalStudents: 3420,
    totalModules: 14,
    duration: '22h 45m',
    price: 129,
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    progress: 72,
    tags: ['PyTorch', 'Transformers', 'LLM', 'AI Pipeline'],
    lastAccessed: '2 hours ago',
    status: 'active'
  },
  {
    id: 'c-2',
    title: 'Full-Stack Next.js 15 & React 19 Architecture',
    description: 'Build enterprise SaaS applications with Server Components, Server Actions, Tailwind CSS v4, and Prisma.',
    category: 'Web Development',
    level: 'Intermediate',
    instructorName: 'Gavin Sterling',
    instructorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    rating: 4.8,
    totalStudents: 5810,
    totalModules: 18,
    duration: '28h 10m',
    price: 99,
    thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80',
    progress: 45,
    tags: ['Next.js', 'React 19', 'Tailwind', 'TypeScript'],
    lastAccessed: 'Yesterday',
    status: 'active'
  },
  {
    id: 'c-3',
    title: 'Distributed Cloud Systems & Kubernetes Infrastructure',
    description: 'Architect multi-region Kubernetes clusters, Envoy service meshes, and automated GitOps with ArgoCD.',
    category: 'Cloud & DevOps',
    level: 'Advanced',
    instructorName: 'Siddharth Patel',
    instructorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80',
    rating: 4.95,
    totalStudents: 2190,
    totalModules: 12,
    duration: '19h 30m',
    price: 149,
    thumbnail: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=600&auto=format&fit=crop&q=80',
    progress: 18,
    tags: ['Kubernetes', 'Docker', 'AWS', 'DevOps'],
    lastAccessed: '3 days ago',
    status: 'active'
  },
  {
    id: 'c-4',
    title: 'Cybersecurity Engineering & Zero Trust Network Defense',
    description: 'Comprehensive guide to pentesting, threat modeling, cryptography, and securing modern microservices.',
    category: 'Cybersecurity',
    level: 'Intermediate',
    instructorName: 'Maya Lin',
    instructorAvatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    rating: 4.7,
    totalStudents: 1840,
    totalModules: 10,
    duration: '16h 20m',
    price: 89,
    thumbnail: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80',
    tags: ['Security', 'Zero Trust', 'Pentesting'],
    status: 'active'
  },
  {
    id: 'c-5',
    title: 'UI/UX Design Systems with Modern Figma & Glassmorphism',
    description: 'Design dark-mode SaaS platforms, motion component libraries, design token systems, and interactive prototypes.',
    category: 'Design & UX',
    level: 'Beginner',
    instructorName: 'Sophia Thorne',
    instructorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    rating: 4.88,
    totalStudents: 4120,
    totalModules: 15,
    duration: '21h 00m',
    price: 79,
    thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&auto=format&fit=crop&q=80',
    progress: 90,
    tags: ['Figma', 'Design Systems', 'UI/UX'],
    lastAccessed: 'Just now',
    status: 'active'
  },
  {
    id: 'c-6',
    title: 'High-Performance Systems Programming with Modern Rust',
    description: 'Conquer memory safety, async concurrency with Tokio, WebAssembly compilation, and native OS bindings.',
    category: 'Software Engineering',
    level: 'Advanced',
    instructorName: 'Dr. Elena Rostova',
    instructorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    rating: 4.92,
    totalStudents: 2950,
    totalModules: 16,
    duration: '25h 15m',
    price: 119,
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80',
    tags: ['Rust', 'Wasm', 'Concurrency'],
    status: 'active'
  }
];

export const sampleAssignments: Assignment[] = [
  {
    id: 'a-1',
    title: 'Implement Custom Transformer Attention Layer in PyTorch',
    courseTitle: 'Advanced LLM Architecture & Fine-Tuning with PyTorch',
    dueDate: 'Tomorrow at 11:59 PM',
    status: 'pending',
    totalPoints: 100
  },
  {
    id: 'a-2',
    title: 'Build Server Action Authentication with NextAuth v5',
    courseTitle: 'Full-Stack Next.js 15 & React 19 Architecture',
    dueDate: 'Jul 29, 2026',
    status: 'submitted',
    totalPoints: 50
  },
  {
    id: 'a-3',
    title: 'Configure Ingress NGINX & Cert-Manager on Minikube',
    courseTitle: 'Distributed Cloud Systems & Kubernetes Infrastructure',
    dueDate: 'Jul 22, 2026',
    status: 'graded',
    grade: '98/100',
    totalPoints: 100
  },
  {
    id: 'a-4',
    title: 'Figma Token Export & Tailwind v4 Theme Binding',
    courseTitle: 'UI/UX Design Systems with Modern Figma & Glassmorphism',
    dueDate: 'Jul 15, 2026',
    status: 'graded',
    grade: '100/100',
    totalPoints: 100
  }
];

export const sampleActivities: Activity[] = [
  {
    id: 'act-1',
    type: 'course',
    title: 'Completed Module 8: LoRA & QLoRA Fine-tuning',
    description: 'Passed quiz with 100% accuracy in LLM Architecture',
    timestamp: '2 hours ago'
  },
  {
    id: 'act-2',
    type: 'assignment',
    title: 'Submitted Assignment #2',
    description: 'Server Action Authentication code pushed to Git repository',
    timestamp: 'Yesterday at 4:15 PM'
  },
  {
    id: 'act-3',
    type: 'certificate',
    title: 'Earned Certificate of Excellence',
    description: 'UI/UX Design Systems Masterclass',
    timestamp: '3 days ago'
  },
  {
    id: 'act-4',
    type: 'payment',
    title: 'Enrolled in New Course',
    description: 'Distributed Cloud Systems & Kubernetes Infrastructure',
    timestamp: '5 days ago'
  }
];

export const sampleSystemStats: SystemStats = {
  totalUsers: 24890,
  activeCourses: 142,
  monthlyRevenue: 184500,
  completionRate: 88.4,
  serverUptime: '99.99%',
  pendingApprovals: 7
};

export const sampleInstructorAnalytics = {
  totalRevenue: '$38,420',
  monthlyEarnings: '$6,250',
  activeStudents: 6370,
  courseAvgRating: 4.92,
  monthlyEnrollments: [
    { month: 'Jan', count: 320 },
    { month: 'Feb', count: 410 },
    { month: 'Mar', count: 540 },
    { month: 'Apr', count: 480 },
    { month: 'May', count: 690 },
    { month: 'Jun', count: 820 },
    { month: 'Jul', count: 950 }
  ]
};

export const sampleAdminUserList = [
  { id: 'usr-1', name: 'Alex Vance', email: 'alex.vance@aether.io', role: 'Student', status: 'Active', joined: 'Sep 2024', courses: 6 },
  { id: 'usr-2', name: 'Dr. Elena Rostova', email: 'elena.rostova@aether.io', role: 'Instructor', status: 'Verified', joined: 'Jan 2023', courses: 8 },
  { id: 'usr-3', name: 'Marcus Sterling', email: 'marcus.admin@aether.io', role: 'Admin', status: 'Active', joined: 'Nov 2022', courses: 0 },
  { id: 'usr-4', name: 'Siddharth Patel', email: 'siddharth@cloud.net', role: 'Instructor', status: 'Verified', joined: 'Feb 2024', courses: 3 },
  { id: 'usr-5', name: 'Sarah Jenkins', email: 'sjenkins@dev.org', role: 'Student', status: 'Pending Verification', joined: 'Jul 2026', courses: 1 },
  { id: 'usr-6', name: 'CyberShield Academy', email: 'partner@cybershield.io', role: 'Instructor', status: 'Pending Review', joined: 'Jul 2026', courses: 0 }
];
