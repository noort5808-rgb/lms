import React from 'react';
import { PageType, UserRole } from '../../types';
import { 
  LayoutDashboard, 
  BookOpen, 
  GraduationCap, 
  FileCheck2, 
  Award, 
  Settings, 
  Users, 
  BarChart3, 
  ShieldAlert, 
  PlusCircle, 
  User as UserIcon, 
  Sparkles,
  Search,
  Compass
} from 'lucide-react';
import { Button } from './Button';
import { Badge } from './Badge';

export interface SidebarProps {
  activePage: PageType;
  onPageChange: (page: PageType) => void;
  activeRole: UserRole;
  onOpenCreateCourseModal?: () => void;
  isCollapsed?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activePage,
  onPageChange,
  activeRole,
  onOpenCreateCourseModal
}) => {
  const getNavItems = () => {
    switch (activeRole) {
      case 'instructor':
        return [
          { id: 'instructor', label: 'Dashboard Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
          { id: 'courses', label: 'Course Catalogue', icon: <BookOpen className="w-4 h-4" /> },
          { id: 'profile', label: 'Instructor Profile', icon: <UserIcon className="w-4 h-4" /> },
        ];
      case 'admin':
        return [
          { id: 'admin', label: 'Admin Command', icon: <ShieldAlert className="w-4 h-4" /> },
          { id: 'courses', label: 'All Courses', icon: <BookOpen className="w-4 h-4" /> },
          { id: 'profile', label: 'Admin Profile', icon: <UserIcon className="w-4 h-4" /> },
        ];
      case 'student':
      default:
        return [
          { id: 'student', label: 'Student Dashboard', icon: <LayoutDashboard className="w-4 h-4" /> },
          { id: 'courses', label: 'Explore Courses', icon: <Compass className="w-4 h-4" /> },
          { id: 'profile', label: 'My Learning Profile', icon: <UserIcon className="w-4 h-4" /> },
        ];
    }
  };

  const navItems = getNavItems();

  return (
    <aside className="w-64 shrink-0 hidden lg:block bg-[#070A14]/90 backdrop-blur-xl border-r border-slate-800/80 p-5 min-h-[calc(100vh-65px)] flex flex-col justify-between">
      
      {/* Navigation Links */}
      <div className="space-y-6">
        
        {/* Navigation Group Header */}
        <div>
          <div className="flex items-center justify-between mb-3 px-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
              {activeRole} Console
            </span>
            <Badge variant={activeRole === 'admin' ? 'warning' : activeRole === 'instructor' ? 'cyan' : 'purple'} size="sm">
              Live
            </Badge>
          </div>

          <div className="space-y-1.5">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => onPageChange(item.id as PageType)}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 group relative ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-950/80 to-slate-900 text-purple-300 border border-purple-800/60 shadow-[0_0_15px_rgba(139,92,246,0.15)]'
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60 border border-transparent'
                  }`}
                >
                  {isActive && (
                    <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-gradient-to-b from-purple-500 to-cyan-400 shadow-[0_0_10px_rgba(139,92,246,1)]" />
                  )}
                  <span className={`transition-colors ${isActive ? 'text-purple-400' : 'text-slate-500 group-hover:text-slate-300'}`}>
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Explore All Pages Quick Jump */}
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-2 px-2 block">
            All Views Preview
          </span>
          <div className="space-y-1">
            <button
              onClick={() => onPageChange('landing')}
              className={`w-full text-left px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                activePage === 'landing' ? 'text-cyan-300 font-semibold bg-cyan-950/30' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              • Landing Page
            </button>
            <button
              onClick={() => onPageChange('auth')}
              className={`w-full text-left px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                activePage === 'auth' ? 'text-cyan-300 font-semibold bg-cyan-950/30' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              • Login / Register
            </button>
            <button
              onClick={() => onPageChange('courses')}
              className={`w-full text-left px-3.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                activePage === 'courses' ? 'text-cyan-300 font-semibold bg-cyan-950/30' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              • Course Catalogue & Cards
            </button>
          </div>
        </div>

        {/* Role Quick Switch Card */}
        <div className="bg-slate-950/80 border border-slate-800/80 rounded-xl p-3.5 space-y-2">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span className="text-xs font-semibold text-slate-200">Switch Context</span>
          </div>
          <p className="text-[11px] text-slate-400">
            Preview dashboards for all 3 user roles:
          </p>
          <div className="grid grid-cols-3 gap-1 pt-1">
            <button
              onClick={() => onPageChange('student')}
              className={`py-1 text-[10px] font-bold rounded ${
                activePage === 'student' ? 'bg-purple-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              Student
            </button>
            <button
              onClick={() => onPageChange('instructor')}
              className={`py-1 text-[10px] font-bold rounded ${
                activePage === 'instructor' ? 'bg-cyan-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              Instructor
            </button>
            <button
              onClick={() => onPageChange('admin')}
              className={`py-1 text-[10px] font-bold rounded ${
                activePage === 'admin' ? 'bg-amber-600 text-white' : 'bg-slate-900 text-slate-400 hover:text-slate-200'
              }`}
            >
              Admin
            </button>
          </div>
        </div>

      </div>

      {/* Bottom CTA Action */}
      <div className="pt-4 border-t border-slate-800/80 space-y-3">
        {(activeRole === 'instructor' || activeRole === 'admin') && onOpenCreateCourseModal && (
          <Button
            variant="primary"
            size="sm"
            className="w-full"
            icon={<PlusCircle className="w-4 h-4" />}
            onClick={onOpenCreateCourseModal}
          >
            Create Course
          </Button>
        )}

        <div className="flex items-center justify-between text-[11px] text-slate-500 px-1">
          <span>Aether v2.4 Dark</span>
          <span className="flex items-center gap-1 text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Online
          </span>
        </div>
      </div>

    </aside>
  );
};
