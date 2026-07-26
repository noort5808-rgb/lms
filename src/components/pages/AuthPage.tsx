import React, { useState } from 'react';
import { motion } from 'motion/react';
import { PageType, UserRole } from '../../types';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../design-system/Card';
import { Input } from '../design-system/Input';
import { Button } from '../design-system/Button';
import { Badge } from '../design-system/Badge';
import { 
  Sparkles, 
  Mail, 
  Lock, 
  User as UserIcon, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  CheckCircle2, 
  Github, 
  KeyRound
} from 'lucide-react';

export interface AuthPageProps {
  onNavigate: (page: PageType) => void;
  onRoleChange: (role: UserRole) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onNavigate, onRoleChange }) => {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  const [email, setEmail] = useState('alex.vance@aether.io');
  const [password, setPassword] = useState('••••••••••••');
  const [fullName, setFullName] = useState('Alex Vance');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      onRoleChange(selectedRole);
      if (selectedRole === 'student') onNavigate('student');
      else if (selectedRole === 'instructor') onNavigate('instructor');
      else onNavigate('admin');
    }, 800);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-8 relative">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-purple-600/15 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[200px] bg-cyan-500/10 rounded-full blur-[80px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md relative z-10"
      >
        <Card className="border-purple-500/30 p-8 shadow-[0_0_50px_rgba(0,0,0,0.8)]">
          
          {/* Header */}
          <div className="text-center space-y-3 mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-cyan-500 shadow-[0_0_20px_rgba(139,92,246,0.4)] mx-auto">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-100 tracking-tight">
              {mode === 'login' ? 'Welcome Back to Aether' : 'Create Your Account'}
            </h1>
            <p className="text-xs text-slate-400">
              {mode === 'login' 
                ? 'Sign in to access your courses and learning metrics' 
                : 'Join thousands of developers mastering tech skills'}
            </p>
          </div>

          {/* Login / Register Toggle Tabs */}
          <div className="grid grid-cols-2 p-1 bg-slate-950/80 border border-slate-800 rounded-xl mb-6">
            <button
              onClick={() => setMode('login')}
              className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                mode === 'login' ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(139,92,246,0.4)]' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sign In
            </button>
            <button
              onClick={() => setMode('register')}
              className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                mode === 'register' ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(139,92,246,0.4)]' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Create Account
            </button>
          </div>

          {/* Role Selection Switcher */}
          <div className="space-y-1.5 mb-6">
            <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Select User Role
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { role: 'student' as UserRole, label: 'Student', color: 'purple' },
                { role: 'instructor' as UserRole, label: 'Instructor', color: 'cyan' },
                { role: 'admin' as UserRole, label: 'Admin', color: 'warning' }
              ].map((r) => (
                <button
                  type="button"
                  key={r.role}
                  onClick={() => setSelectedRole(r.role)}
                  className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                    selectedRole === r.role
                      ? 'bg-purple-950/80 border-purple-500/80 text-purple-200 shadow-[0_0_15px_rgba(139,92,246,0.25)]'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          {/* Auth Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'register' && (
              <Input
                label="Full Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                leftIcon={<UserIcon className="w-4 h-4 text-slate-400" />}
                placeholder="Alex Vance"
                required
              />
            )}

            <Input
              label="Email Address"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              leftIcon={<Mail className="w-4 h-4 text-slate-400" />}
              placeholder="name@aether.io"
              required
            />

            <Input
              label="Password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              leftIcon={<Lock className="w-4 h-4 text-slate-400" />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-slate-400 hover:text-slate-200"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
              placeholder="••••••••••••"
              required
            />

            {mode === 'login' && (
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 text-slate-400 cursor-pointer">
                  <input type="checkbox" defaultChecked className="rounded bg-slate-900 border-slate-800 text-purple-600 focus:ring-purple-500/40" />
                  Remember me
                </label>
                <a href="#forgot" className="text-purple-400 hover:text-purple-300 transition-colors">
                  Forgot Password?
                </a>
              </div>
            )}

            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full mt-2"
              isLoading={isLoading}
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
            >
              {mode === 'login' ? `Sign In as ${selectedRole.toUpperCase()}` : 'Complete Registration'}
            </Button>
          </form>

          {/* SSO Options */}
          <div className="mt-6 pt-6 border-t border-slate-800/80 space-y-3 text-center">
            <span className="text-[11px] text-slate-500 uppercase font-bold tracking-wider">
              Or continue with SSO
            </span>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <Button
                variant="secondary"
                size="sm"
                className="w-full"
                icon={<Github className="w-4 h-4 text-slate-300" />}
                onClick={() => handleSubmit({ preventDefault: () => {} } as React.FormEvent)}
              >
                GitHub
              </Button>
              <Button
                variant="secondary"
                size="sm"
                className="w-full"
                icon={<KeyRound className="w-4 h-4 text-cyan-400" />}
                onClick={() => handleSubmit({ preventDefault: () => {} } as React.FormEvent)}
              >
                Google SSO
              </Button>
            </div>
          </div>

        </Card>
      </motion.div>
    </div>
  );
};
