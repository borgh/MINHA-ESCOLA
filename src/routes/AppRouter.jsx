import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Login from '../components/auth/Login';
import SchoolSelector from '../components/auth/SchoolSelector';
import BaseLayout from '../layouts/BaseLayout';
import { USER_TYPES } from '../types';
import AuthDebug from '../components/debug/AuthDebug';

// Dashboards
import SuperAdminDashboard from '../pages/super-admin/Dashboard';
import SchoolAdminDashboard from '../pages/school-admin/Dashboard';
import TeacherDashboard from '../pages/teacher/Dashboard';
import ParentDashboard from '../pages/parent/Dashboard';
import StudentDashboard from '../pages/student/Dashboard';

// Super Admin Pages
import SuperAdminSchools from '../pages/super-admin/Schools';
import SuperAdminUsers from '../pages/super-admin/Users';
import SuperAdminSettings from '../pages/super-admin/Settings';
import SuperAdminReports from '../pages/super-admin/Reports';
import SuperAdminAudit from '../pages/super-admin/Audit';

// School Admin Pages
import SchoolAdminTeachers from '../pages/school-admin/Teachers';
import SchoolAdminStudents from '../pages/school-admin/Students';
import SchoolAdminParents from '../pages/school-admin/Parents';
import SchoolAdminClasses from '../pages/school-admin/Classes';
import SchoolAdminSubjects from '../pages/school-admin/Subjects';
import SchoolAdminCalendar from '../pages/school-admin/Calendar';
import SchoolAdminCommunications from '../pages/school-admin/Communications';
import SchoolAdminReports from '../pages/school-admin/Reports';
import SchoolAdminSettings from '../pages/school-admin/Settings';

// Teacher Pages
import TeacherClasses from '../pages/teacher/Classes';
import TeacherStudents from '../pages/teacher/Students';
import TeacherGrades from '../pages/teacher/Grades';
import TeacherAttendance from '../pages/teacher/Attendance';
import TeacherLessons from '../pages/teacher/Lessons';
import TeacherActivities from '../pages/teacher/Activities';
import TeacherCommunications from '../pages/teacher/Communications';
import TeacherReports from '../pages/teacher/Reports';

// Parent Pages
import ParentChildren from '../pages/parent/Children';
import ParentGrades from '../pages/parent/Grades';
import ParentAttendance from '../pages/parent/Attendance';
import ParentCalendar from '../pages/parent/Calendar';
import ParentCommunications from '../pages/parent/Communications';
import ParentMessages from '../pages/parent/Messages';
import ParentHistory from '../pages/parent/History';
import ParentMenu from '../pages/parent/Menu';
import ParentFinancial from '../pages/parent/Financial';

// Student Pages
import StudentGrades from '../pages/student/Grades';
import StudentAttendance from '../pages/student/Attendance';
import StudentSchedule from '../pages/student/Schedule';
import StudentActivities from '../pages/student/Activities';
import StudentCommunications from '../pages/student/Communications';
import StudentCalendar from '../pages/student/Calendar';
import StudentMenu from '../pages/student/Menu';
import StudentLibrary from '../pages/student/Library';
import StudentProfile from '../pages/student/Profile';

// Componente de proteção de rotas
const ProtectedRoute = ({ children, allowedUserTypes }) => {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedUserTypes && !allowedUserTypes.includes(user?.userType)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return children;
};

// Componente de redirecionamento baseado no tipo de usuário
const DashboardRedirect = () => {
  const { user } = useAuth();

  const redirectPaths = {
    [USER_TYPES.SUPER_ADMIN]: '/super-admin',
    [USER_TYPES.SCHOOL_ADMIN]: '/school-admin',
    [USER_TYPES.TEACHER]: '/teacher',
    [USER_TYPES.PARENT]: '/parent',
    [USER_TYPES.STUDENT]: '/student'
  };

  return <Navigate to={redirectPaths[user?.userType] || '/login'} replace />;
};

const AppRouter = () => {
  return (
    <BrowserRouter>
      <div className="p-4">
        <h1>Sistema ERP - Debug</h1>
        <AuthDebug />
        <Routes>
          <Route path="/" element={<div>Página inicial funcionando!</div>} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default AppRouter;

