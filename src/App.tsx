import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PageType, UserRole, Course, User } from './types';
import { 
  currentUserStudent, 
  currentUserInstructor, 
  currentUserAdmin, 
  sampleCourses, 
  sampleAssignments, 
  sampleActivities 
} from './mockData';

// Design System & Layout
import { Navbar } from './components/design-system/Navbar';
import { Sidebar } from './components/design-system/Sidebar';
import { Badge } from './components/design-system/Badge';

// Pages
import { LandingPage } from './components/pages/LandingPage';
import { AuthPage } from './components/pages/AuthPage';
import { StudentDashboard } from './components/pages/StudentDashboard';
import { InstructorDashboard } from './components/pages/InstructorDashboard';
import { AdminDashboard } from './components/pages/AdminDashboard';
import { CourseCataloguePage } from './components/pages/CourseCataloguePage';
import { ProfilePage } from './components/pages/ProfilePage';

// Modals
import { CreateCourseModal } from './components/CreateCourseModal';
import { CourseDetailModal } from './components/CourseDetailModal';

export default function App() {
  // Navigation & Role State
  const [activePage, setActivePage] = useState<PageType>('landing');
  const [activeRole, setActiveRole] = useState<UserRole>('student');

  // App Data State
  const [courses, setCourses] = useState<Course[]>(sampleCourses);
  const [assignments, setAssignments] = useState(sampleAssignments);
  const [activities, setActivities] = useState(sampleActivities);

  // User State
  const [studentUser, setStudentUser] = useState<User>(currentUserStudent);
  const [instructorUser, setInstructorUser] = useState<User>(currentUserInstructor);
  const [adminUser, setAdminUser] = useState<User>(currentUserAdmin);

  // Active User Resolver
  const getCurrentUser = (): User => {
    switch (activeRole) {
      case 'instructor':
        return instructorUser;
      case 'admin':
        return adminUser;
      case 'student':
      default:
        return studentUser;
    }
  };

  const activeUser = getCurrentUser();

  // Modals State
  const [selectedCourseForModal, setSelectedCourseForModal] = useState<Course | null>(null);
  const [isCourseDetailOpen, setIsCourseDetailOpen] = useState(false);
  const [isCreateCourseModalOpen, setIsCreateCourseModalOpen] = useState(false);

  // Handlers
  const handleSelectCourse = (course: Course) => {
    setSelectedCourseForModal(course);
    setIsCourseDetailOpen(true);
  };

  const handleEnrollCourse = (course: Course) => {
    // Mark course as enrolled in state if not already
    setCourses(prev => prev.map(c => {
      if (c.id === course.id) {
        return { ...c, progress: c.progress ?? 0 };
      }
      return c;
    }));

    // Update student metric
    setStudentUser(prev => ({
      ...prev,
      metrics: {
        ...prev.metrics,
        coursesEnrolled: (prev.metrics.coursesEnrolled || 6) + 1
      }
    }));
  };

  const handleCreateCourse = (newCourse: Course) => {
    setCourses(prev => [newCourse, ...prev]);
    setInstructorUser(prev => ({
      ...prev,
      metrics: {
        ...prev.metrics,
        coursesCreated: (prev.metrics.coursesCreated || 8) + 1
      }
    }));
  };

  const handleUpdateUser = (updatedUser: User) => {
    if (activeRole === 'student') setStudentUser(updatedUser);
    else if (activeRole === 'instructor') setInstructorUser(updatedUser);
    else setAdminUser(updatedUser);
  };

  return (
    <div className="min-h-screen bg-[#05050A] text-slate-100 font-sans selection:bg-purple-500 selection:text-white flex flex-col relative overflow-x-hidden">
      
      {/* Background Ambient Lights */}
      <div className="fixed top-0 left-1/4 w-[600px] h-[350px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none -z-10" />
      <div className="fixed top-1/3 right-10 w-[500px] h-[400px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Top Glass Navbar */}
      <Navbar
        activePage={activePage}
        onPageChange={setActivePage}
        activeRole={activeRole}
        onRoleChange={(role) => {
          setActiveRole(role);
        }}
        userName={activeUser.name}
        userAvatar={activeUser.avatar}
        onOpenCreateCourseModal={() => setIsCreateCourseModalOpen(true)}
      />

      {/* App Body Shell */}
      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        
        {/* Collapsible Left Sidebar (Hidden on landing page & auth) */}
        {activePage !== 'landing' && activePage !== 'auth' && (
          <Sidebar
            activePage={activePage}
            onPageChange={setActivePage}
            activeRole={activeRole}
            onOpenCreateCourseModal={() => setIsCreateCourseModalOpen(true)}
          />
        )}

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${activePage}-${activeRole}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Page 1: Landing Page */}
              {activePage === 'landing' && (
                <LandingPage
                  onNavigate={setActivePage}
                  featuredCourses={courses}
                  onSelectCourse={handleSelectCourse}
                />
              )}

              {/* Page 2: Auth Page */}
              {activePage === 'auth' && (
                <AuthPage
                  onNavigate={setActivePage}
                  onRoleChange={(role) => {
                    setActiveRole(role);
                  }}
                />
              )}

              {/* Page 3: Student Dashboard */}
              {activePage === 'student' && (
                <StudentDashboard
                  user={studentUser}
                  enrolledCourses={courses.filter(c => c.progress !== undefined)}
                  assignments={assignments}
                  activities={activities}
                  onSelectCourse={handleSelectCourse}
                  onExploreCourses={() => setActivePage('courses')}
                />
              )}

              {/* Page 4: Instructor Dashboard */}
              {activePage === 'instructor' && (
                <InstructorDashboard
                  user={instructorUser}
                  courses={courses}
                  onOpenCreateCourseModal={() => setIsCreateCourseModalOpen(true)}
                  onSelectCourse={handleSelectCourse}
                />
              )}

              {/* Page 5: Admin Dashboard */}
              {activePage === 'admin' && (
                <AdminDashboard
                  user={adminUser}
                  courses={courses}
                  onSelectCourse={handleSelectCourse}
                />
              )}

              {/* Page 6: Course Catalogue & Cards */}
              {activePage === 'courses' && (
                <CourseCataloguePage
                  courses={courses}
                  onSelectCourse={handleSelectCourse}
                  onEnrollCourse={handleEnrollCourse}
                />
              )}

              {/* Page 7: Profile Page */}
              {activePage === 'profile' && (
                <ProfilePage
                  user={activeUser}
                  userCourses={
                    activeRole === 'student' 
                      ? courses.filter(c => c.progress !== undefined)
                      : courses
                  }
                  onSelectCourse={handleSelectCourse}
                  onUpdateUser={handleUpdateUser}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>

      </div>

      {/* Global Modals */}
      <CreateCourseModal
        isOpen={isCreateCourseModalOpen}
        onClose={() => setIsCreateCourseModalOpen(false)}
        onCreateCourse={handleCreateCourse}
      />

      <CourseDetailModal
        course={selectedCourseForModal}
        isOpen={isCourseDetailOpen}
        onClose={() => setIsCourseDetailOpen(false)}
        onEnroll={handleEnrollCourse}
        isEnrolled={selectedCourseForModal?.progress !== undefined}
      />

    </div>
  );
}
