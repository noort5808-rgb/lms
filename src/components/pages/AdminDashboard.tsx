import React, { useState } from 'react';
import { User, Course, SystemStats } from '../../types';
import { sampleAdminUserList, sampleSystemStats } from '../../mockData';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../design-system/Card';
import { Badge } from '../design-system/Badge';
import { Button } from '../design-system/Button';
import { Input } from '../design-system/Input';
import { 
  ShieldCheck, 
  Users, 
  BookOpen, 
  DollarSign, 
  Activity, 
  Search, 
  UserCheck, 
  UserX, 
  AlertTriangle, 
  CheckCircle, 
  Terminal,
  Settings,
  MoreVertical
} from 'lucide-react';

export interface AdminDashboardProps {
  user: User;
  courses: Course[];
  onSelectCourse: (course: Course) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  user,
  courses,
  onSelectCourse
}) => {
  const stats = sampleSystemStats;
  const [usersList, setUsersList] = useState(sampleAdminUserList);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState<string>('All');

  const filteredUsers = usersList.filter(u => {
    const matchesSearch = u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === 'All' || u.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const handleToggleUserStatus = (id: string) => {
    setUsersList(prev => prev.map(u => {
      if (u.id === id) {
        return {
          ...u,
          status: u.status === 'Active' || u.status === 'Verified' ? 'Suspended' : 'Active'
        };
      }
      return u;
    }));
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header Banner */}
      <Card className="relative overflow-hidden bg-gradient-to-r from-amber-950/70 via-[#0D111E] to-purple-950/70 border-amber-500/30 p-8">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="flex items-center gap-4">
            <div className="p-3.5 rounded-2xl bg-amber-500/20 border border-amber-500/50 text-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-extrabold text-slate-100">Admin Control Center</h1>
                <Badge variant="warning" size="sm">SYSTEM GOVERNANCE</Badge>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                Aether Infrastructure Cluster • Cloud Run Asia-Southeast Region
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="px-4 py-2 rounded-xl bg-slate-950/80 border border-slate-800 text-right">
              <div className="text-[10px] text-slate-400 uppercase font-bold">System Health</div>
              <div className="text-xs font-bold text-emerald-400 flex items-center justify-end gap-1.5 mt-0.5">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                99.99% Operational
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Global Platform Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Registered Users', value: stats.totalUsers.toLocaleString(), icon: <Users className="w-5 h-5 text-purple-400" />, change: '+1,240 this month' },
          { label: 'Active Platform Courses', value: stats.activeCourses, icon: <BookOpen className="w-5 h-5 text-cyan-400" />, change: `${stats.pendingApprovals} pending review` },
          { label: 'Platform Gross Revenue', value: `$${stats.monthlyRevenue.toLocaleString()}`, icon: <DollarSign className="w-5 h-5 text-emerald-400" />, change: '+22.4% ARR' },
          { label: 'Avg Course Completion', value: `${stats.completionRate}%`, icon: <Activity className="w-5 h-5 text-amber-400" />, change: 'Target: 85%' }
        ].map((m, idx) => (
          <Card key={idx} className="p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">{m.icon}</div>
              <span className="text-[10px] text-slate-400">{m.change}</span>
            </div>
            <div className="text-2xl font-extrabold text-slate-100 tracking-tight">{m.value}</div>
            <div className="text-xs text-slate-400 mt-1">{m.label}</div>
          </Card>
        ))}
      </div>

      {/* User Governance & Account Management Table */}
      <Card className="p-6 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-400" />
              Platform User Management
            </h2>
            <p className="text-xs text-slate-400">Audit accounts, manage roles, and enforce security policies</p>
          </div>

          {/* Search & Filter Controls */}
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Input
              placeholder="Search user or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="w-3.5 h-3.5" />}
              className="py-1.5 text-xs w-full sm:w-48"
            />
            
            <div className="flex items-center bg-slate-950 border border-slate-800 rounded-xl p-1 gap-1 shrink-0">
              {['All', 'Student', 'Instructor', 'Admin'].map((role) => (
                <button
                  key={role}
                  onClick={() => setRoleFilter(role)}
                  className={`px-2.5 py-1 text-xs rounded-lg font-semibold transition-colors ${
                    roleFilter === role ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Glass User Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 uppercase tracking-wider text-[10px]">
                <th className="pb-3 font-semibold">User Identity</th>
                <th className="pb-3 font-semibold">Role</th>
                <th className="pb-3 font-semibold">Status</th>
                <th className="pb-3 font-semibold">Joined Date</th>
                <th className="pb-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filteredUsers.map((u) => (
                <tr key={u.id} className="hover:bg-slate-900/40 transition-colors">
                  <td className="py-3.5 pr-4">
                    <div className="font-bold text-slate-200">{u.name}</div>
                    <div className="text-[10px] text-slate-400">{u.email}</div>
                  </td>
                  <td className="py-3.5">
                    <Badge 
                      variant={u.role === 'Admin' ? 'warning' : u.role === 'Instructor' ? 'cyan' : 'purple'} 
                      size="sm"
                    >
                      {u.role}
                    </Badge>
                  </td>
                  <td className="py-3.5">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                      u.status === 'Active' || u.status === 'Verified' ? 'text-emerald-400' :
                      u.status === 'Suspended' ? 'text-rose-400' : 'text-amber-400'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        u.status === 'Active' || u.status === 'Verified' ? 'bg-emerald-400' :
                        u.status === 'Suspended' ? 'bg-rose-400' : 'bg-amber-400'
                      }`} />
                      {u.status}
                    </span>
                  </td>
                  <td className="py-3.5 text-slate-400">{u.joined}</td>
                  <td className="py-3.5 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        size="sm"
                        variant={u.status === 'Suspended' ? 'cyan' : 'danger'}
                        onClick={() => handleToggleUserStatus(u.id)}
                      >
                        {u.status === 'Suspended' ? 'Reactivate' : 'Suspend'}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Pending Approvals & Security Audit Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Pending Approvals */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              Pending Course & Instructor Reviews
            </h3>
            <Badge variant="warning" size="sm">{stats.pendingApprovals} PENDING</Badge>
          </div>

          <div className="space-y-3">
            {[
              { type: 'Course Submission', title: 'Zero Trust Security Architecture', author: 'CyberShield Academy', date: 'Jul 25, 2026' },
              { type: 'Instructor Verification', title: 'Dr. Marcus Vance (Stanford AI Lab)', author: 'Identity Verification', date: 'Jul 24, 2026' }
            ].map((item, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] text-cyan-300 font-bold uppercase">{item.type}</span>
                    <h4 className="text-xs font-bold text-slate-200 mt-0.5">{item.title}</h4>
                    <p className="text-[11px] text-slate-400">{item.author} • {item.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 pt-1">
                  <Button variant="primary" size="sm" className="w-full" icon={<CheckCircle className="w-3.5 h-3.5" />}>Approve</Button>
                  <Button variant="secondary" size="sm" className="w-full">Reject</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Real-time System Audit Console */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              Security Audit & Audit Logs
            </h3>
            <Badge variant="neutral" size="sm">LIVE STREAM</Badge>
          </div>

          <div className="bg-slate-950 rounded-xl p-4 font-mono text-[11px] space-y-2 border border-slate-900 text-slate-300 h-52 overflow-y-auto">
            <div className="text-emerald-400">[2026-07-26 13:22:01] INFO: System health check passed (0ms latency)</div>
            <div className="text-purple-400">[2026-07-26 13:20:14] AUTH: User alex.vance@aether.io authenticated via Google SSO</div>
            <div className="text-cyan-400">[2026-07-26 13:18:42] COURSE: Course c-1 progress updated to 72%</div>
            <div className="text-slate-400">[2026-07-26 13:12:00] CRON: Backup snapshot successfully saved to Cloud Bucket</div>
            <div className="text-amber-400">[2026-07-26 13:05:22] WARN: Rate limit threshold 80% touched on API endpoint /api/courses</div>
          </div>
        </Card>

      </div>

    </div>
  );
};
