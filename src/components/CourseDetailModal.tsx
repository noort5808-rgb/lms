import React, { useState } from 'react';
import { Modal } from './design-system/Modal';
import { Badge } from './design-system/Badge';
import { Button } from './design-system/Button';
import { Course } from '../types';
import { Star, Clock, Users, BookOpen, CheckCircle, PlayCircle, ShieldCheck } from 'lucide-react';

export interface CourseDetailModalProps {
  course: Course | null;
  isOpen: boolean;
  onClose: () => void;
  onEnroll: (course: Course) => void;
  isEnrolled?: boolean;
}

export const CourseDetailModal: React.FC<CourseDetailModalProps> = ({
  course,
  isOpen,
  onClose,
  onEnroll,
  isEnrolled = false
}) => {
  const [enrolled, setEnrolled] = useState(isEnrolled);

  if (!course) return null;

  const syllabusModules = [
    { title: 'Module 1: Foundational Principles & Setup', duration: '1h 45m', lessons: 4 },
    { title: 'Module 2: Core Architecture & Pattern Implementation', duration: '3h 20m', lessons: 8 },
    { title: 'Module 3: Advanced Optimization & Security Hardening', duration: '4h 10m', lessons: 6 },
    { title: 'Module 4: Production Deployment & CI/CD Pipelines', duration: '2h 50m', lessons: 5 }
  ];

  const handleEnrollClick = () => {
    setEnrolled(true);
    onEnroll(course);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="xl"
    >
      <div className="space-y-6 -mt-2">
        {/* Banner Thumbnail */}
        <div className="relative h-52 -mx-6 -mt-6 overflow-hidden rounded-t-2xl">
          <img src={course.thumbnail} alt={course.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D111E] via-[#0D111E]/50 to-transparent" />
          
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <Badge variant="purple" size="sm">{course.category}</Badge>
            <Badge variant="neutral" size="sm">{course.level}</Badge>
          </div>

          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
            <div>
              <h2 className="text-xl font-extrabold text-slate-100 leading-tight">{course.title}</h2>
              <div className="flex items-center gap-4 text-xs text-slate-300 mt-2">
                <span className="flex items-center gap-1">
                  <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
                  <strong className="text-amber-300">{course.rating.toFixed(1)}</strong>
                </span>
                <span>• {course.totalStudents.toLocaleString()} students</span>
                <span>• {course.duration}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Instructor & Price Row */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-slate-950/80 border border-slate-800">
          <div className="flex items-center gap-3">
            <img src={course.instructorAvatar} alt={course.instructorName} className="w-10 h-10 rounded-full object-cover border border-purple-500/40" />
            <div>
              <div className="text-xs text-slate-400">Created by</div>
              <div className="text-sm font-bold text-slate-100">{course.instructorName}</div>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs text-slate-400">Full Access Price</div>
            <div className="text-xl font-extrabold text-cyan-300">${course.price}</div>
          </div>
        </div>

        {/* Course Overview Description */}
        <div className="space-y-2">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Course Overview</h3>
          <p className="text-xs text-slate-300 leading-relaxed">{course.description}</p>
        </div>

        {/* Syllabus Preview */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Syllabus Breakdown ({course.totalModules} Modules)</h3>
          <div className="space-y-2">
            {syllabusModules.map((mod, idx) => (
              <div key={idx} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2.5">
                  <PlayCircle className="w-4 h-4 text-purple-400 shrink-0" />
                  <span className="font-semibold text-slate-200">{mod.title}</span>
                </div>
                <div className="text-slate-500 text-[11px] font-mono shrink-0">
                  {mod.lessons} lessons • {mod.duration}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Footer */}
        <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            30-Day Money Back Guarantee
          </div>

          <div className="flex items-center gap-3">
            <Button variant="ghost" onClick={onClose}>Close</Button>
            {enrolled ? (
              <Button variant="cyan" icon={<PlayCircle className="w-4 h-4" />}>
                Enrolled - Start Course
              </Button>
            ) : (
              <Button variant="primary" icon={<BookOpen className="w-4 h-4" />} onClick={handleEnrollClick}>
                Enroll Now for ${course.price}
              </Button>
            )}
          </div>
        </div>

      </div>
    </Modal>
  );
};
