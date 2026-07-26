import React from 'react';
import { motion } from 'motion/react';
import { User, Course, Assignment, Activity } from '../../types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../design-system/Card';
import { Badge } from '../design-system/Badge';
import { Button } from '../design-system/Button';
import { CourseCard } from './CourseCard';
import { 
  BookOpen, 
  CheckCircle2, 
  Award, 
  Clock, 
  Flame, 
  PlayCircle, 
  Calendar, 
  FileText, 
  ArrowRight,
  Sparkles,
  TrendingUp
} from 'lucide-react';

export interface StudentDashboardProps {
  user: User;
  enrolledCourses: Course[];
  assignments: Assignment[];
  activities: Activity[];
  onSelectCourse: (course: Course) => void;
  onExploreCourses: () => void;
}

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  user,
  enrolledCourses,
  assignments,
  activities,
  onSelectCourse,
  onExploreCourses
}) => {
  return (
    <div className="space-y-8 pb-12">
      
      {/* Welcome Header */}
      <Card className="relative overflow-hidden bg-gradient-to-r from-purple-950/80 via-[#0D111E] to-cyan-950/80 border-purple-500/30 p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="relative">
              <img 
                src={user.avatar} 
                alt={user.name} 
                className="w-16 h-16 rounded-2xl object-cover border-2 border-purple-500/50 shadow-[0_0_20px_rgba(139,92,246,0.4)]"
              />
              <span className="absolute -bottom-1 -right-1 p-1 bg-cyan-500 rounded-lg text-slate-950 shadow-md">
                <Flame className="w-3.5 h-3.5 fill-slate-950" />
              </span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold text-slate-100">Welcome back, {user.name}!</h1>
                <Badge variant="purple" size="sm">STUDENT</Badge>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                You're on a <span className="text-cyan-300 font-bold">14-day learning streak</span>. Keep pushing forward!
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-center">
              <div className="text-xs text-slate-400">Weekly Goal</div>
              <div className="text-sm font-bold text-cyan-300">12 / 15 hrs</div>
            </div>
            <Button variant="primary" size="md" icon={<BookOpen className="w-4 h-4" />} onClick={onExploreCourses}>
              Catalog
            </Button>
          </div>
        </div>
      </Card>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Courses Enrolled', value: user.metrics.coursesEnrolled || 6, icon: <BookOpen className="w-5 h-5 text-purple-400" /> },
          { label: 'Courses Completed', value: user.metrics.coursesCompleted || 4, icon: <CheckCircle2 className="w-5 h-5 text-emerald-400" /> },
          { label: 'Certificates Earned', value: user.metrics.certificatesEarned || 3, icon: <Award className="w-5 h-5 text-cyan-400" /> },
          { label: 'Learning Hours', value: `${user.metrics.learningHours || 128} hrs`, icon: <Clock className="w-5 h-5 text-amber-400" /> }
        ].map((m, idx) => (
          <Card key={idx} className="flex items-center gap-4 p-5">
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 shrink-0">{m.icon}</div>
            <div>
              <div className="text-2xl font-extrabold text-slate-100 tracking-tight">{m.value}</div>
              <div className="text-xs text-slate-400 mt-0.5">{m.label}</div>
            </div>
          </Card>
        ))}
      </div>

      {/* Main Content Grid: In Progress Courses + Assignments Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column (2 cols): Active Enrolled Courses */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                <PlayCircle className="w-5 h-5 text-purple-400" />
                Active Courses in Progress
              </h2>
              <p className="text-xs text-slate-400">Pick up right where you left off</p>
            </div>
            <Button variant="ghost" size="sm" onClick={onExploreCourses} icon={<ArrowRight className="w-3.5 h-3.5" />} iconPosition="right">
              View All
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {enrolledCourses.slice(0, 4).map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                showProgress={true}
                onSelectCourse={onSelectCourse}
              />
            ))}
          </div>
        </div>

        {/* Right Column (1 col): Upcoming Assignments & Recent Activity */}
        <div className="space-y-6">
          
          {/* Assignments Widget */}
          <Card className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <FileText className="w-4 h-4 text-cyan-400" />
                Upcoming Assignments
              </h3>
              <Badge variant="cyan" size="sm">{assignments.filter(a => a.status === 'pending').length} Pending</Badge>
            </div>

            <div className="space-y-3">
              {assignments.map((assignment) => (
                <div key={assignment.id} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800/80 hover:border-purple-500/40 transition-colors">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-xs font-bold text-slate-200 line-clamp-1">{assignment.title}</h4>
                    <Badge 
                      variant={
                        assignment.status === 'pending' ? 'warning' :
                        assignment.status === 'submitted' ? 'cyan' : 'success'
                      } 
                      size="sm"
                    >
                      {assignment.status}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 truncate">{assignment.courseTitle}</p>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 mt-2.5 pt-2 border-t border-slate-900">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      {assignment.dueDate}
                    </span>
                    {assignment.grade && <span className="text-emerald-400 font-bold">{assignment.grade}</span>}
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Activity Timeline */}
          <Card className="space-y-4">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800/80 pb-3">
              <TrendingUp className="w-4 h-4 text-purple-400" />
              Recent Learning Activity
            </h3>

            <div className="space-y-3">
              {activities.map((act) => (
                <div key={act.id} className="flex items-start gap-3 text-xs">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 mt-1.5 shrink-0 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
                  <div>
                    <div className="font-semibold text-slate-200 leading-snug">{act.title}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{act.description}</div>
                    <div className="text-[10px] text-slate-500 mt-1">{act.timestamp}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

        </div>

      </div>

    </div>
  );
};
