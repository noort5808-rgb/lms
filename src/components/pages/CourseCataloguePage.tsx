import React, { useState } from 'react';
import { Course } from '../../types';
import { CourseCard } from './CourseCard';
import { Input } from '../design-system/Input';
import { Badge } from '../design-system/Badge';
import { Button } from '../design-system/Button';
import { Search, Filter, Sparkles, BookOpen, SlidersHorizontal } from 'lucide-react';

export interface CourseCataloguePageProps {
  courses: Course[];
  onSelectCourse: (course: Course) => void;
  onEnrollCourse: (course: Course) => void;
}

export const CourseCataloguePage: React.FC<CourseCataloguePageProps> = ({
  courses,
  onSelectCourse,
  onEnrollCourse
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedLevel, setSelectedLevel] = useState<string>('All');

  const categories = ['All', 'AI & Data Science', 'Web Development', 'Cloud & DevOps', 'Cybersecurity', 'Design & UX', 'Software Engineering'];
  const levels = ['All', 'Beginner', 'Intermediate', 'Advanced'];

  const filteredCourses = courses.filter((course) => {
    const matchesSearch = 
      course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      course.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesCategory = selectedCategory === 'All' || course.category === selectedCategory;
    const matchesLevel = selectedLevel === 'All' || course.level === selectedLevel;

    return matchesSearch && matchesCategory && matchesLevel;
  });

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header Banner */}
      <div className="text-center space-y-3 pt-4">
        <Badge variant="cyan" size="sm">MASTERCLASS LIBRARY</Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
          Explore World-Class Tech Courses
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
          Learn cutting-edge AI engineering, cloud infrastructure, full-stack Next.js, and design systems from industry staff engineers.
        </p>
      </div>

      {/* Filter & Search Bar Panel */}
      <div className="bg-[#0D111E]/80 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-4 sm:p-6 space-y-4 shadow-xl">
        
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="w-full md:flex-1">
            <Input
              placeholder="Search by topic, keyword, or technology (e.g. PyTorch, Next.js, Kubernetes)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="w-4 h-4 text-purple-400" />}
              className="py-3 text-sm"
            />
          </div>

          {/* Level Filter */}
          <div className="flex items-center gap-2 w-full md:w-auto">
            <span className="text-xs text-slate-400 font-semibold shrink-0">Level:</span>
            <div className="flex bg-slate-950 border border-slate-800 rounded-xl p-1 gap-1 w-full md:w-auto">
              {levels.map((level) => (
                <button
                  key={level}
                  onClick={() => setSelectedLevel(level)}
                  className={`px-3 py-1.5 text-xs rounded-lg font-semibold transition-all ${
                    selectedLevel === level ? 'bg-purple-600 text-white shadow-[0_0_12px_rgba(139,92,246,0.4)]' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Category Pills Slider */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-2 no-scrollbar">
          <span className="text-xs text-slate-400 font-semibold shrink-0 pr-2">Categories:</span>
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                  isSelected
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white border-purple-400 shadow-[0_0_15px_rgba(139,92,246,0.3)]'
                    : 'bg-slate-950/80 text-slate-400 border-slate-800 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

      </div>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-400 px-1">
        <span>Showing <strong className="text-slate-200">{filteredCourses.length}</strong> available masterclasses</span>
        {(selectedCategory !== 'All' || selectedLevel !== 'All' || searchQuery) && (
          <button 
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setSelectedLevel('All');
            }}
            className="text-purple-400 hover:text-purple-300 font-semibold"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Course Cards Grid */}
      {filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCourses.map((course) => (
            <CourseCard
              key={course.id}
              course={course}
              onSelectCourse={onSelectCourse}
              onEnroll={onEnrollCourse}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 bg-[#0D111E]/50 border border-slate-800/80 rounded-2xl space-y-3">
          <BookOpen className="w-10 h-10 text-slate-500 mx-auto" />
          <h3 className="text-base font-bold text-slate-200">No matching courses found</h3>
          <p className="text-xs text-slate-400">Try adjusting your search query or filter settings</p>
        </div>
      )}

    </div>
  );
};
