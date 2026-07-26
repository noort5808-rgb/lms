import React, { useState } from 'react';
import { Modal } from './design-system/Modal';
import { Input } from './design-system/Input';
import { Button } from './design-system/Button';
import { Course } from '../types';
import { BookOpen, DollarSign, Clock, Layers, Sparkles } from 'lucide-react';

export interface CreateCourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateCourse: (newCourse: Course) => void;
}

export const CreateCourseModal: React.FC<CreateCourseModalProps> = ({
  isOpen,
  onClose,
  onCreateCourse
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('AI & Data Science');
  const [level, setLevel] = useState<'Beginner' | 'Intermediate' | 'Advanced'>('Intermediate');
  const [price, setPrice] = useState('99');
  const [duration, setDuration] = useState('18h 30m');
  const [modules, setModules] = useState('10');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const newCourse: Course = {
      id: `c-${Date.now()}`,
      title,
      description: description || 'Comprehensive masterclass covering real-world industry architecture.',
      category,
      level,
      instructorName: 'Dr. Elena Rostova',
      instructorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
      rating: 5.0,
      totalStudents: 1,
      totalModules: parseInt(modules) || 10,
      duration: duration || '12h 00m',
      price: parseFloat(price) || 99,
      thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
      tags: [category.split(' ')[0], level],
      status: 'active'
    };

    onCreateCourse(newCourse);
    onClose();
    // Reset
    setTitle('');
    setDescription('');
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Masterclass Course"
      description="Publish a new dark-mode course to the Aether LMS library"
      maxWidth="lg"
    >
      <form onSubmit={handleSubmit} className="space-y-4 pt-2">
        <Input
          label="Course Title"
          placeholder="e.g. Distributed Cloud Systems & Kubernetes Infrastructure"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <div className="space-y-1.5">
          <label className="text-xs font-medium text-slate-300">Course Description</label>
          <textarea
            rows={3}
            placeholder="Provide a clear, engaging overview of learning outcomes..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-slate-950/70 border border-slate-800 focus:border-purple-500 focus:ring-1 focus:ring-purple-500/50 text-slate-100 rounded-xl p-3 text-xs outline-none"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-300">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full bg-slate-950/70 border border-slate-800 text-slate-100 rounded-xl p-2.5 text-xs outline-none focus:border-purple-500"
            >
              <option value="AI & Data Science">AI & Data Science</option>
              <option value="Web Development">Web Development</option>
              <option value="Cloud & DevOps">Cloud & DevOps</option>
              <option value="Cybersecurity">Cybersecurity</option>
              <option value="Design & UX">Design & UX</option>
              <option value="Software Engineering">Software Engineering</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-medium text-slate-300">Target Level</label>
            <select
              value={level}
              onChange={(e) => setLevel(e.target.value as any)}
              className="w-full bg-slate-950/70 border border-slate-800 text-slate-100 rounded-xl p-2.5 text-xs outline-none focus:border-purple-500"
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <Input
            label="Price ($ USD)"
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            leftIcon={<DollarSign className="w-3.5 h-3.5 text-slate-400" />}
          />
          <Input
            label="Total Modules"
            type="number"
            value={modules}
            onChange={(e) => setModules(e.target.value)}
            leftIcon={<Layers className="w-3.5 h-3.5 text-slate-400" />}
          />
          <Input
            label="Est. Duration"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            leftIcon={<Clock className="w-3.5 h-3.5 text-slate-400" />}
          />
        </div>

        <div className="pt-4 flex justify-end gap-3 border-t border-slate-800">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="primary" icon={<Sparkles className="w-4 h-4" />}>
            Publish Course
          </Button>
        </div>
      </form>
    </Modal>
  );
};
