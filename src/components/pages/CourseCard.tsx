import React from 'react';
import { Course } from '../../types';
import { Card, CardContent, CardFooter } from '../design-system/Card';
import { Badge } from '../design-system/Badge';
import { Button } from '../design-system/Button';
import { Star, Clock, Users, BookOpen, PlayCircle, ArrowRight } from 'lucide-react';

export interface CourseCardProps {
  course: Course;
  onSelectCourse?: (course: Course) => void;
  onEnroll?: (course: Course) => void;
  showProgress?: boolean;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  onSelectCourse,
  onEnroll,
  showProgress = false
}) => {
  return (
    <Card 
      onClick={() => onSelectCourse?.(course)}
      className="cursor-pointer group flex flex-col justify-between overflow-hidden relative border-slate-800/80 hover:border-purple-500/50 transition-all duration-300"
    >
      {/* Top Ambient Glow accent */}
      <div className="absolute -top-12 -right-12 w-32 h-32 bg-purple-600/10 rounded-full blur-2xl group-hover:bg-purple-500/20 transition-all" />

      <div>
        {/* Thumbnail & Badges */}
        <div className="relative h-44 -mx-6 -mt-6 mb-4 overflow-hidden rounded-t-2xl">
          <img 
            src={course.thumbnail} 
            alt={course.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D111E] via-[#0D111E]/40 to-transparent" />
          
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <Badge variant="purple" size="sm">
              {course.category}
            </Badge>
            <Badge variant="neutral" size="sm">
              {course.level}
            </Badge>
          </div>

          <div className="absolute bottom-3 right-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-800 text-xs font-bold text-cyan-300 flex items-center gap-1 shadow-lg">
            <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>{course.rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="text-base font-bold text-slate-100 group-hover:text-purple-300 transition-colors line-clamp-2 leading-snug">
          {course.title}
        </h3>
        
        <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
          {course.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mt-3">
          {course.tags.slice(0, 3).map((tag, idx) => (
            <span key={idx} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-900/90 text-slate-400 border border-slate-800">
              #{tag}
            </span>
          ))}
        </div>

        {/* Instructor Info */}
        <div className="flex items-center gap-2.5 mt-4 pt-3 border-t border-slate-800/60">
          <img 
            src={course.instructorAvatar} 
            alt={course.instructorName} 
            className="w-7 h-7 rounded-full object-cover border border-slate-700"
          />
          <span className="text-xs text-slate-300 font-medium truncate">{course.instructorName}</span>
        </div>

        {/* Progress Bar (if enrolled) */}
        {showProgress && course.progress !== undefined && (
          <div className="mt-4 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Course Progress</span>
              <span className="text-cyan-300 font-bold">{course.progress}%</span>
            </div>
            <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.6)] transition-all duration-500"
                style={{ width: `${course.progress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Footer Info & CTA */}
      <div className="mt-5 pt-3 border-t border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-500" />
            {course.duration}
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-slate-500" />
            {course.totalStudents.toLocaleString()}
          </span>
        </div>

        <div>
          {showProgress ? (
            <Button 
              size="sm" 
              variant="cyan"
              icon={<PlayCircle className="w-3.5 h-3.5" />}
              onClick={(e) => {
                e.stopPropagation();
                onSelectCourse?.(course);
              }}
            >
              Resume
            </Button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-base font-extrabold text-slate-100">${course.price}</span>
              <Button 
                size="sm" 
                variant="primary"
                icon={<ArrowRight className="w-3 h-3" />}
                iconPosition="right"
                onClick={(e) => {
                  e.stopPropagation();
                  onEnroll ? onEnroll(course) : onSelectCourse?.(course);
                }}
              >
                Enroll
              </Button>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};
