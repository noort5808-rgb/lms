import React from 'react';
import { PageType, UserRole } from '../../types';
import { 
  Sparkles, 
  Search, 
  Bell, 
  Layers, 
  User as UserIcon, 
  ShieldCheck, 
  GraduationCap, 
  BookOpen, 
  LayoutDashboard, 
  LogOut,
  ChevronDown
} from 'lucide-react';
import { Badge } from './Badge';

export interface NavbarProps {
  activePage: PageType;
  onPageChange: (page: PageType) => void;
  activeRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  userName: string;
  userAvatar: string;
  onOpenCreateCourseModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  onPageChange,
  activeRole,
  onRoleChange,
  userName,
  userAvatar
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#05050A]/80 backdrop-blur-xl border-b border-slate-800/80 px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        
        {/* Brand Logo */}
        <div 
          onClick={() => onPageChange('landing')}
          className="flex items-center gap-3 cursor-pointer group shrink-0"
        >
          <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 shadow-[0_0_20px_rgba(139,92,246,0.4)] group-hover:shadow-[0_0_25px_rgba(34,211,238,0.6)] transition-all">
            <Sparkles className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-lg text-slate-100 tracking-tight">AETHER</span>
              <span className="text-xs px-1.5 py-0.5 rounded bg-purple-950 text-purple-300 font-bold border border-purple-800/60">LMS</span>
            </div>
            <p className="text-[10px] text-slate-400 -mt-1 hidden sm:block">Dark SaaS Learning Engine</p>
          </div>
        </div>

        {/* Page Switcher Navigation (Interactive Demo Bar) */}
        <nav className="hidden xl:flex items-center gap-1 bg-slate-950/80 p-1 border border-slate-800/80 rounded-xl">
          <button
            onClick={() => onPageChange('landing')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activePage === 'landing' 
                ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(139,92,246,0.4)]' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            1. Landing
          </button>
          <button
            onClick={() => onPageChange('auth')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activePage === 'auth' 
                ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(139,92,246,0.4)]' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            2. Auth
          </button>
          <button
            onClick={() => {
              onRoleChange('student');
              onPageChange('student');
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activePage === 'student' 
                ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(139,92,246,0.4)]' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            3. Student DB
          </button>
          <button
            onClick={() => {
              onRoleChange('instructor');
              onPageChange('instructor');
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activePage === 'instructor' 
                ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(139,92,246,0.4)]' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            4. Instructor DB
          </button>
          <button
            onClick={() => {
              onRoleChange('admin');
              onPageChange('admin');
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activePage === 'admin' 
                ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(139,92,246,0.4)]' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            5. Admin DB
          </button>
          <button
            onClick={() => onPageChange('courses')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activePage === 'courses' 
                ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(139,92,246,0.4)]' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            6. Courses
          </button>
          <button
            onClick={() => onPageChange('profile')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all ${
              activePage === 'profile' 
                ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(139,92,246,0.4)]' 
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
            }`}
          >
            7. Profile
          </button>
        </nav>

        {/* Right Section Actions & Role Switcher */}
        <div className="flex items-center gap-3">
          
          {/* Quick Role Switcher Dropdown */}
          <div className="hidden sm:flex items-center bg-slate-950/80 border border-slate-800/80 rounded-xl p-1 gap-1">
            <span className="text-[10px] uppercase font-bold text-slate-500 px-2">Role:</span>
            <button
              onClick={() => {
                onRoleChange('student');
                if (activePage === 'instructor' || activePage === 'admin') onPageChange('student');
              }}
              className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition-colors ${
                activeRole === 'student' ? 'bg-purple-900/80 text-purple-200 border border-purple-700/60' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Student
            </button>
            <button
              onClick={() => {
                onRoleChange('instructor');
                if (activePage === 'student' || activePage === 'admin') onPageChange('instructor');
              }}
              className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition-colors ${
                activeRole === 'instructor' ? 'bg-cyan-900/80 text-cyan-200 border border-cyan-700/60' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Instructor
            </button>
            <button
              onClick={() => {
                onRoleChange('admin');
                if (activePage === 'student' || activePage === 'instructor') onPageChange('admin');
              }}
              className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition-colors ${
                activeRole === 'admin' ? 'bg-amber-900/80 text-amber-200 border border-amber-700/60' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Admin
            </button>
          </div>

          {/* Search Trigger */}
          <button 
            onClick={() => onPageChange('courses')}
            className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 rounded-xl transition-colors border border-slate-800/80"
            title="Search Courses"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Notifications */}
          <div className="relative">
            <button className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 rounded-xl transition-colors border border-slate-800/80">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,1)] animate-ping" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400" />
            </button>
          </div>

          {/* User Profile Thumbnail */}
          <div 
            onClick={() => onPageChange('profile')}
            className="flex items-center gap-2.5 pl-2 cursor-pointer group"
          >
            <div className="relative">
              <img 
                src={userAvatar} 
                alt={userName} 
                className="w-9 h-9 rounded-xl object-cover border border-purple-500/40 group-hover:border-cyan-400 transition-colors shadow-[0_0_10px_rgba(139,92,246,0.2)]"
              />
              <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-500 border-2 border-slate-950" />
            </div>
            <div className="hidden md:block text-left">
              <div className="text-xs font-semibold text-slate-100 leading-tight group-hover:text-purple-300 transition-colors">{userName}</div>
              <Badge variant={activeRole === 'admin' ? 'warning' : activeRole === 'instructor' ? 'cyan' : 'purple'} size="sm">
                {activeRole}
              </Badge>
            </div>
          </div>

        </div>

      </div>
    </header>
  );
};
