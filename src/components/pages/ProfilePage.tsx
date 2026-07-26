import React, { useState } from 'react';
import { User, Course, Assignment } from '../../types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../design-system/Card';
import { Input } from '../design-system/Input';
import { Button } from '../design-system/Button';
import { Badge } from '../design-system/Badge';
import { Tabs } from '../design-system/Tabs';
import { CourseCard } from './CourseCard';
import { 
  User as UserIcon, 
  Mail, 
  Briefcase, 
  Calendar, 
  Award, 
  Shield, 
  BookOpen, 
  CheckCircle2, 
  Key, 
  Save, 
  Sparkles,
  Camera
} from 'lucide-react';

export interface ProfilePageProps {
  user: User;
  userCourses: Course[];
  onSelectCourse: (course: Course) => void;
  onUpdateUser: (updatedUser: User) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  user,
  userCourses,
  onSelectCourse,
  onUpdateUser
}) => {
  const [activeTab, setActiveTab] = useState('account');
  const [isSaved, setIsSaved] = useState(false);

  // Form State
  const [name, setName] = useState(user.name);
  const [title, setTitle] = useState(user.title);
  const [email, setEmail] = useState(user.email);
  const [bio, setBio] = useState(user.bio);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      name,
      title,
      email,
      bio
    });
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2500);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Top Banner Profile Card */}
      <Card className="relative overflow-hidden bg-gradient-to-r from-purple-950/90 via-[#0D111E] to-cyan-950/90 border-purple-500/30 p-8">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
          
          <div className="relative group">
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="w-24 h-24 rounded-2xl object-cover border-2 border-purple-500/60 shadow-[0_0_25px_rgba(139,92,246,0.4)]"
            />
            <button className="absolute inset-0 rounded-2xl bg-slate-950/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white text-xs font-semibold">
              <Camera className="w-5 h-5 text-cyan-300" />
            </button>
            <span className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-400 border-2 border-slate-950" />
          </div>

          <div className="flex-1 text-center sm:text-left space-y-2">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100">{user.name}</h1>
              <Badge 
                variant={user.role === 'admin' ? 'warning' : user.role === 'instructor' ? 'cyan' : 'purple'} 
                size="md"
              >
                {user.role.toUpperCase()}
              </Badge>
            </div>

            <p className="text-xs sm:text-sm text-cyan-300 font-medium">{user.title}</p>
            <p className="text-xs text-slate-400 max-w-2xl leading-relaxed">{user.bio}</p>

            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-2 text-xs text-slate-400">
              <span className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-slate-500" />
                {user.email}
              </span>
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-slate-500" />
                Joined {user.joinedDate}
              </span>
            </div>
          </div>

        </div>
      </Card>

      {/* Tabs Navigation */}
      <Tabs
        tabs={[
          { id: 'account', label: 'Account & Profile Settings', icon: <UserIcon className="w-4 h-4" /> },
          { id: 'courses', label: `${user.role === 'student' ? 'My Enrolled Courses' : 'Published Courses'} (${userCourses.length})`, icon: <BookOpen className="w-4 h-4" /> },
          { id: 'badges', label: 'Certificates & Skill Badges', icon: <Award className="w-4 h-4" /> }
        ]}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {/* Tab 1: Account Settings Form */}
      {activeTab === 'account' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <h2 className="text-base font-bold text-slate-100 mb-6 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                Personal Information
              </h2>

              <form onSubmit={handleSave} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Full Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    leftIcon={<UserIcon className="w-4 h-4 text-slate-400" />}
                  />
                  <Input
                    label="Professional Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    leftIcon={<Briefcase className="w-4 h-4 text-slate-400" />}
                  />
                </div>

                <Input
                  label="Email Address"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
                />

                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-300">Bio Summary</label>
                  <textarea
                    rows={3}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full bg-slate-950/70 border border-slate-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 text-slate-100 rounded-xl p-3 text-xs transition-all outline-none"
                  />
                </div>

                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-xs text-slate-500">Last updated today at 1:22 PM</span>
                  <Button
                    type="submit"
                    variant="primary"
                    icon={<Save className="w-4 h-4" />}
                  >
                    {isSaved ? 'Changes Saved!' : 'Save Profile Changes'}
                  </Button>
                </div>
              </form>
            </Card>

            {/* Security Section */}
            <Card className="p-6 space-y-4">
              <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
                <Key className="w-4 h-4 text-cyan-400" />
                Security & Authentication
              </h3>
              <p className="text-xs text-slate-400">Manage two-factor authentication (2FA) and password credentials</p>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs">
                <div>
                  <div className="font-semibold text-slate-200">Two-Factor Authentication (2FA)</div>
                  <div className="text-slate-500 text-[11px]">Protect account with Google Authenticator or YubiKey</div>
                </div>
                <Badge variant="success" size="sm">ENABLED</Badge>
              </div>
            </Card>
          </div>

          {/* Right Column Metrics */}
          <div className="space-y-6">
            <Card className="p-5 space-y-4">
              <h3 className="text-sm font-bold text-slate-100">Learning Metrics Snapshot</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-800">
                  <span className="text-slate-400">Courses Enrolled</span>
                  <span className="font-bold text-purple-300">{user.metrics.coursesEnrolled || 6}</span>
                </div>
                <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-800">
                  <span className="text-slate-400">Completed Courses</span>
                  <span className="font-bold text-emerald-400">{user.metrics.coursesCompleted || 4}</span>
                </div>
                <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-800">
                  <span className="text-slate-400">Certificates Earned</span>
                  <span className="font-bold text-cyan-300">{user.metrics.certificatesEarned || 3}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">Learning Hours</span>
                  <span className="font-bold text-amber-300">{user.metrics.learningHours || 128} hrs</span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Tab 2: User Courses */}
      {activeTab === 'courses' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              showProgress={user.role === 'student'}
              onSelectCourse={onSelectCourse}
            />
          ))}
        </div>
      )}

      {/* Tab 3: Badges & Certificates */}
      {activeTab === 'badges' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: 'LLM Fine-Tuning Specialist', date: 'Jul 2026', issuer: 'DeepMind AI Masterclass', color: 'purple' },
            { title: 'Next.js 15 Full-Stack Architect', date: 'Jun 2026', issuer: 'Vercel Certified Educator', color: 'cyan' },
            { title: 'UI/UX Design Systems Specialist', date: 'May 2026', issuer: 'Figma Academy', color: 'success' }
          ].map((cert, idx) => (
            <Card key={idx} className="p-6 space-y-3 relative overflow-hidden border-purple-500/30">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center text-white font-bold shadow-lg">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-slate-100">{cert.title}</h3>
              <p className="text-xs text-slate-400">{cert.issuer}</p>
              <div className="pt-2 flex items-center justify-between text-[10px] text-slate-500 border-t border-slate-800">
                <span>Verified ID: #CERT-{202600 + idx}</span>
                <span className="text-cyan-300 font-bold">{cert.date}</span>
              </div>
            </Card>
          ))}
        </div>
      )}

    </div>
  );
};
