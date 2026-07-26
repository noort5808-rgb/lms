import React from 'react';
import { User, Course } from '../../types';
import { sampleInstructorAnalytics } from '../../mockData';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../design-system/Card';
import { Badge } from '../design-system/Badge';
import { Button } from '../design-system/Button';
import { 
  DollarSign, 
  Users, 
  Star, 
  PlusCircle, 
  BookOpen, 
  TrendingUp, 
  FileCheck2, 
  Edit3, 
  Eye, 
  MessageSquare,
  BarChart2
} from 'lucide-react';

export interface InstructorDashboardProps {
  user: User;
  courses: Course[];
  onOpenCreateCourseModal: () => void;
  onSelectCourse: (course: Course) => void;
}

export const InstructorDashboard: React.FC<InstructorDashboardProps> = ({
  user,
  courses,
  onOpenCreateCourseModal,
  onSelectCourse
}) => {
  const analytics = sampleInstructorAnalytics;

  return (
    <div className="space-y-8 pb-12">
      
      {/* Top Banner Header */}
      <Card className="relative overflow-hidden bg-gradient-to-r from-cyan-950/80 via-[#0D111E] to-purple-950/80 border-cyan-500/30 p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="w-16 h-16 rounded-2xl object-cover border-2 border-cyan-500/50 shadow-[0_0_20px_rgba(34,211,238,0.4)]"
            />
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold text-slate-100">{user.name}</h1>
                <Badge variant="cyan" size="sm">INSTRUCTOR PORTAL</Badge>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                {user.title} • {user.metrics.coursesCreated || 8} Published Courses
              </p>
            </div>
          </div>

          <Button
            variant="primary"
            size="lg"
            icon={<PlusCircle className="w-5 h-5" />}
            onClick={onOpenCreateCourseModal}
          >
            Create New Course
          </Button>
        </div>
      </Card>

      {/* Revenue & Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Revenue', value: analytics.totalRevenue, icon: <DollarSign className="w-5 h-5 text-emerald-400" />, sub: '+14% vs last month' },
          { label: 'Monthly Earnings', value: analytics.monthlyEarnings, icon: <TrendingUp className="w-5 h-5 text-cyan-400" />, sub: 'Payout on Aug 1st' },
          { label: 'Total Students', value: analytics.activeStudents.toLocaleString(), icon: <Users className="w-5 h-5 text-purple-400" />, sub: 'Across 8 courses' },
          { label: 'Avg Course Rating', value: `${analytics.courseAvgRating} / 5.0`, icon: <Star className="w-5 h-5 text-amber-400 fill-amber-400" />, sub: '920+ Reviews' }
        ].map((stat, idx) => (
          <Card key={idx} className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">{stat.icon}</div>
              <span className="text-[10px] text-slate-400">{stat.sub}</span>
            </div>
            <div className="text-2xl font-extrabold text-slate-100 tracking-tight">{stat.value}</div>
            <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
          </Card>
        ))}
      </div>

      {/* Main Content Layout: Managed Courses Table + Enrollment Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Course Management Table (2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-cyan-400" />
                  Your Course Portfolio
                </h2>
                <p className="text-xs text-slate-400">Manage modules, pricing, and active student enrollment</p>
              </div>
              <Button variant="secondary" size="sm" onClick={onOpenCreateCourseModal} icon={<PlusCircle className="w-4 h-4" />}>
                Add Course
              </Button>
            </div>

            {/* Glass Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                    <th className="pb-3 font-semibold">Course Title</th>
                    <th className="pb-3 font-semibold">Students</th>
                    <th className="pb-3 font-semibold">Price</th>
                    <th className="pb-3 font-semibold">Status</th>
                    <th className="pb-3 font-semibold text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60">
                  {courses.map((course) => (
                    <tr key={course.id} className="hover:bg-slate-900/40 transition-colors">
                      <td className="py-3.5 pr-4">
                        <div className="flex items-center gap-3">
                          <img src={course.thumbnail} alt={course.title} className="w-10 h-10 rounded-lg object-cover border border-slate-800 shrink-0" />
                          <div>
                            <div className="font-bold text-slate-200 line-clamp-1">{course.title}</div>
                            <div className="text-[10px] text-slate-500">{course.category} • {course.totalModules} Modules</div>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 font-semibold text-slate-300">
                        {course.totalStudents.toLocaleString()}
                      </td>
                      <td className="py-3.5 font-bold text-slate-100">
                        ${course.price}
                      </td>
                      <td className="py-3.5">
                        <Badge variant={course.status === 'active' ? 'success' : 'warning'} size="sm">
                          {course.status || 'Active'}
                        </Badge>
                      </td>
                      <td className="py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button 
                            onClick={() => onSelectCourse(course)}
                            className="p-1.5 rounded-lg text-slate-400 hover:text-cyan-300 hover:bg-slate-800 transition-colors"
                            title="View Course"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button 
                            className="p-1.5 rounded-lg text-slate-400 hover:text-purple-300 hover:bg-slate-800 transition-colors"
                            title="Edit Course"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          {/* Student Enrollments Visual Chart */}
          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                  <BarChart2 className="w-4 h-4 text-purple-400" />
                  Monthly Student Growth Trend
                </h3>
                <p className="text-xs text-slate-400">Total new enrollments across 2026</p>
              </div>
              <Badge variant="purple" size="sm">7 MONTH OVERVIEW</Badge>
            </div>

            <div className="h-44 pt-6 flex items-end justify-between gap-3 border-b border-slate-800 pb-2">
              {analytics.monthlyEnrollments.map((m, idx) => {
                const maxVal = 1000;
                const heightPct = (m.count / maxVal) * 100;
                return (
                  <div key={idx} className="flex-1 flex flex-col items-center gap-2 group">
                    <div className="text-[10px] text-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity font-bold">
                      {m.count}
                    </div>
                    <div className="w-full bg-slate-900 rounded-t-lg h-32 flex items-end p-1 overflow-hidden border border-slate-800">
                      <div 
                        className="w-full bg-gradient-to-t from-purple-600 to-cyan-400 rounded-t-md group-hover:shadow-[0_0_15px_rgba(34,211,238,0.8)] transition-all"
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 font-semibold">{m.month}</span>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>

        {/* Right Column: Pending Assignments & Reviews */}
        <div className="space-y-6">
          
          {/* Pending Reviews / Grading */}
          <Card className="p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800/80 pb-3">
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-amber-400" />
                Pending Student Submissions
              </h3>
              <Badge variant="warning" size="sm">3 TO GRADE</Badge>
            </div>

            <div className="space-y-3">
              {[
                { title: 'Custom Transformer Layer Implementation', student: 'Sarah Jenkins', time: '1 hour ago' },
                { title: 'Server Action Auth Flow Code Review', student: 'Liam Vance', time: '3 hours ago' },
                { title: 'Kubernetes Ingress YAML Architecture', student: 'Carlos Ruiz', time: '5 hours ago' }
              ].map((item, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-2">
                  <div className="text-xs font-bold text-slate-200">{item.title}</div>
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>by {item.student}</span>
                    <span className="text-slate-500">{item.time}</span>
                  </div>
                  <Button variant="cyan" size="sm" className="w-full mt-1">Review Code</Button>
                </div>
              ))}
            </div>
          </Card>

          {/* Recent Reviews Feed */}
          <Card className="p-5 space-y-4">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2 border-b border-slate-800/80 pb-3">
              <MessageSquare className="w-4 h-4 text-cyan-400" />
              Latest Student Reviews
            </h3>

            <div className="space-y-3">
              {[
                { name: 'Marcus Brody', rating: 5, comment: 'Dr. Rostova’s PyTorch LLM course is hands-down the best AI masterclass on the internet!', course: 'Advanced LLM Architecture' },
                { name: 'Anita Kumar', rating: 5, comment: 'Crystal clear explanation of Next.js 15 Server Actions and state management.', course: 'Full-Stack Next.js 15' }
              ].map((rev, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-200">{rev.name}</span>
                    <div className="flex items-center text-amber-400 text-xs">
                      <Star className="w-3 h-3 fill-amber-400" />
                      <span className="ml-1 font-bold">{rev.rating}.0</span>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">"{rev.comment}"</p>
                  <div className="text-[10px] text-purple-300 pt-1 font-medium">{rev.course}</div>
                </div>
              ))}
            </div>
          </Card>

        </div>

      </div>

    </div>
  );
};
