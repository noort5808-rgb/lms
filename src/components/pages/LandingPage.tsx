import React from 'react';
import { motion } from 'motion/react';
import { PageType, Course } from '../../types';
import { Button } from '../design-system/Button';
import { Card, CardContent } from '../design-system/Card';
import { Badge } from '../design-system/Badge';
import { CourseCard } from './CourseCard';
import { 
  Sparkles, 
  ArrowRight, 
  Shield, 
  Zap, 
  Layers, 
  Cpu, 
  GraduationCap, 
  TrendingUp, 
  Users, 
  Star,
  CheckCircle2
} from 'lucide-react';

export interface LandingPageProps {
  onNavigate: (page: PageType) => void;
  featuredCourses: Course[];
  onSelectCourse: (course: Course) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onNavigate,
  featuredCourses,
  onSelectCourse
}) => {
  return (
    <div className="space-y-20 pb-16">
      
      {/* Hero Section */}
      <section className="relative pt-8 pb-12 overflow-hidden">
        {/* Radial Background Glows */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-purple-500/40 text-purple-300 text-xs font-semibold glow-purple"
          >
            <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
            <span>AETHER LMS - PREMIUM DARK SAAS PLATFORM</span>
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-100 leading-[1.15]"
          >
            Empower Next-Gen Learning with <br />
            <span className="text-gradient-purple-cyan">Modern Glass SaaS Architecture</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed"
          >
            A high-performance Learning Management System built with React, Tailwind CSS, and glassmorphism UI components for Students, Instructors, and System Administrators.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-4 pt-2"
          >
            <Button
              variant="primary"
              size="lg"
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
              onClick={() => onNavigate('student')}
            >
              Enter Student Dashboard
            </Button>
            
            <Button
              variant="secondary"
              size="lg"
              onClick={() => onNavigate('courses')}
            >
              Explore Course Catalogue
            </Button>
          </motion.div>

          {/* Quick Features Checklist */}
          <div className="flex flex-wrap items-center justify-center gap-6 pt-6 text-xs text-slate-400">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-cyan-400" /> Real-time Analytics
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-purple-400" /> Glassmorphism Tokens
            </span>
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Triple-Role Support
            </span>
          </div>

        </div>
      </section>

      {/* Metrics Banner */}
      <section className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Active Students', value: '25,000+', icon: <Users className="w-5 h-5 text-purple-400" />, change: '+18% this month' },
          { label: 'Verified Courses', value: '150+', icon: <GraduationCap className="w-5 h-5 text-cyan-400" />, change: 'Top Tier Authors' },
          { label: 'Completion Rate', value: '94.2%', icon: <TrendingUp className="w-5 h-5 text-emerald-400" />, change: '12% above avg' },
          { label: 'Avg Instructor Rating', value: '4.95 / 5', icon: <Star className="w-5 h-5 text-amber-400 fill-amber-400" />, change: '14K+ Reviews' }
        ].map((metric, idx) => (
          <Card key={idx} className="relative overflow-hidden group border-slate-800/80">
            <div className="flex items-center justify-between mb-3">
              <span className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">{metric.icon}</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-purple-950/60 text-purple-300 font-medium">{metric.change}</span>
            </div>
            <div className="text-2xl font-extrabold text-slate-100 tracking-tight">{metric.value}</div>
            <div className="text-xs text-slate-400 mt-1">{metric.label}</div>
          </Card>
        ))}
      </section>

      {/* Glass Architecture Features Section */}
      <section className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-2">
          <Badge variant="cyan">ENGINEERING EXCELLENCE</Badge>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-100 tracking-tight">
            Designed for Speed, Clarity & Engagement
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
            Every component is crafted with pixel-perfect contrast, glass backdrop blurs, and responsive motion triggers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-950/80 border border-purple-800/60 flex items-center justify-center text-purple-400">
              <Zap className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-100">Subtle Motion Physics</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Framer Motion transitions applied strategically to page entrances, card hover lifts, and modal dialogs without UI bloat.
            </p>
          </Card>

          <Card className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-cyan-950/80 border border-cyan-800/60 flex items-center justify-center text-cyan-400">
              <Layers className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-100">Glassmorphic Depth</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Multi-layered dark glass panels with backdrop blur, 1px glowing borders, and subtle radial light scattering.
            </p>
          </Card>

          <Card className="space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-800/60 flex items-center justify-center text-emerald-400">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-base font-bold text-slate-100">Triple Role Command</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Integrated Student learning tracks, Instructor course authoring & revenue tools, and Admin system governance.
            </p>
          </Card>
        </div>
      </section>

      {/* Featured Courses Showcase */}
      <section className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <Badge variant="purple">FEATURED MASTERCLASSES</Badge>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-100 mt-1">Trending Learning Paths</h2>
          </div>
          <Button variant="ghost" size="sm" onClick={() => onNavigate('courses')} icon={<ArrowRight className="w-3.5 h-3.5" />} iconPosition="right">
            View All Courses
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCourses.slice(0, 3).map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onSelectCourse={onSelectCourse}
            />
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section className="max-w-5xl mx-auto">
        <Card className="relative overflow-hidden bg-gradient-to-r from-purple-950/90 via-[#0D111E] to-cyan-950/90 border-purple-500/40 p-10 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-900/60 text-purple-200 text-xs font-semibold">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" /> Ready to Experience Aether?
          </div>
          <h2 className="text-3xl font-extrabold text-slate-100">
            Elevate Your Learning Platform Today
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
            Switch between Student, Instructor, and Admin roles instantly using the top header control bar.
          </p>
          <div className="flex justify-center gap-4">
            <Button variant="primary" size="lg" onClick={() => onNavigate('auth')}>
              Get Started Free
            </Button>
            <Button variant="secondary" size="lg" onClick={() => onNavigate('instructor')}>
              Instructor Portal
            </Button>
          </div>
        </Card>
      </section>

    </div>
  );
};
