// TIPOS E CONSTANTES DO ERP MINHA ESCOLA

// Tipos de usuário
export const USER_TYPES = {
  SUPER_ADMIN: 'super_admin',
  SCHOOL_ADMIN: 'school_admin', 
  TEACHER: 'teacher',
  PARENT: 'parent',
  STUDENT: 'student'
};

// Permissões por tipo de usuário
export const PERMISSIONS = {
  [USER_TYPES.SUPER_ADMIN]: {
    schools: ['create', 'read', 'update', 'delete'],
    users: ['create', 'read', 'update', 'delete'],
    system: ['configure', 'backup', 'audit'],
    reports: ['global']
  },
  [USER_TYPES.SCHOOL_ADMIN]: {
    teachers: ['create', 'read', 'update', 'delete'],
    students: ['create', 'read', 'update', 'delete'],
    parents: ['create', 'read', 'update', 'delete'],
    classes: ['create', 'read', 'update', 'delete'],
    subjects: ['create', 'read', 'update', 'delete'],
    school: ['configure', 'reports'],
    communications: ['create', 'read', 'update', 'delete']
  },
  [USER_TYPES.TEACHER]: {
    students: ['read'],
    grades: ['create', 'read', 'update'],
    attendance: ['create', 'read', 'update'],
    communications: ['create', 'read'],
    classes: ['read'],
    reports: ['class']
  },
  [USER_TYPES.PARENT]: {
    children: ['read'],
    communications: ['read', 'create'],
    grades: ['read'],
    attendance: ['read'],
    reports: ['child']
  },
  [USER_TYPES.STUDENT]: {
    profile: ['read', 'update'],
    grades: ['read'],
    attendance: ['read'],
    communications: ['read'],
    activities: ['read']
  }
};

// Status de entidades
export const STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  PENDING: 'pending',
  SUSPENDED: 'suspended'
};

// Cores por perfil
export const PROFILE_COLORS = {
  [USER_TYPES.SUPER_ADMIN]: {
    primary: 'blue',
    secondary: 'slate'
  },
  [USER_TYPES.SCHOOL_ADMIN]: {
    primary: 'purple',
    secondary: 'violet'
  },
  [USER_TYPES.TEACHER]: {
    primary: 'green',
    secondary: 'emerald'
  },
  [USER_TYPES.PARENT]: {
    primary: 'orange',
    secondary: 'amber'
  },
  [USER_TYPES.STUDENT]: {
    primary: 'cyan',
    secondary: 'sky'
  }
};

// Rotas por perfil
export const ROUTES = {
  [USER_TYPES.SUPER_ADMIN]: {
    dashboard: '/super-admin',
    schools: '/super-admin/schools',
    users: '/super-admin/users',
    settings: '/super-admin/settings',
    reports: '/super-admin/reports',
    audit: '/super-admin/audit'
  },
  [USER_TYPES.SCHOOL_ADMIN]: {
    dashboard: '/school-admin',
    teachers: '/school-admin/teachers',
    students: '/school-admin/students',
    parents: '/school-admin/parents',
    classes: '/school-admin/classes',
    subjects: '/school-admin/subjects',
    calendar: '/school-admin/calendar',
    communications: '/school-admin/communications',
    reports: '/school-admin/reports',
    settings: '/school-admin/settings'
  },
  [USER_TYPES.TEACHER]: {
    dashboard: '/teacher',
    classes: '/teacher/classes',
    students: '/teacher/students',
    grades: '/teacher/grades',
    attendance: '/teacher/attendance',
    lessons: '/teacher/lessons',
    activities: '/teacher/activities',
    communications: '/teacher/communications',
    reports: '/teacher/reports'
  },
  [USER_TYPES.PARENT]: {
    dashboard: '/parent',
    children: '/parent/children',
    grades: '/parent/grades',
    attendance: '/parent/attendance',
    calendar: '/parent/calendar',
    communications: '/parent/communications',
    messages: '/parent/messages',
    history: '/parent/history',
    menu: '/parent/menu',
    financial: '/parent/financial'
  },
  [USER_TYPES.STUDENT]: {
    dashboard: '/student',
    grades: '/student/grades',
    attendance: '/student/attendance',
    schedule: '/student/schedule',
    activities: '/student/activities',
    communications: '/student/communications',
    calendar: '/student/calendar',
    menu: '/student/menu',
    library: '/student/library',
    profile: '/student/profile'
  }
};

// Menus por perfil
export const MENUS = {
  [USER_TYPES.SUPER_ADMIN]: [
    { key: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', path: ROUTES.SUPER_ADMIN.dashboard },
    { key: 'schools', label: 'Escolas', icon: 'School', path: ROUTES.SUPER_ADMIN.schools },
    { key: 'users', label: 'Usuários', icon: 'Users', path: ROUTES.SUPER_ADMIN.users },
    { key: 'settings', label: 'Configurações', icon: 'Settings', path: ROUTES.SUPER_ADMIN.settings },
    { key: 'reports', label: 'Relatórios', icon: 'BarChart3', path: ROUTES.SUPER_ADMIN.reports },
    { key: 'audit', label: 'Auditoria', icon: 'Shield', path: ROUTES.SUPER_ADMIN.audit }
  ],
  [USER_TYPES.SCHOOL_ADMIN]: [
    { key: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', path: ROUTES.SCHOOL_ADMIN.dashboard },
    { key: 'teachers', label: 'Professores', icon: 'GraduationCap', path: ROUTES.SCHOOL_ADMIN.teachers },
    { key: 'students', label: 'Alunos', icon: 'Users', path: ROUTES.SCHOOL_ADMIN.students },
    { key: 'parents', label: 'Pais', icon: 'UserCheck', path: ROUTES.SCHOOL_ADMIN.parents },
    { key: 'classes', label: 'Turmas', icon: 'BookOpen', path: ROUTES.SCHOOL_ADMIN.classes },
    { key: 'subjects', label: 'Disciplinas', icon: 'Book', path: ROUTES.SCHOOL_ADMIN.subjects },
    { key: 'calendar', label: 'Calendário', icon: 'Calendar', path: ROUTES.SCHOOL_ADMIN.calendar },
    { key: 'communications', label: 'Comunicados', icon: 'MessageSquare', path: ROUTES.SCHOOL_ADMIN.communications },
    { key: 'reports', label: 'Relatórios', icon: 'BarChart3', path: ROUTES.SCHOOL_ADMIN.reports },
    { key: 'settings', label: 'Configurações', icon: 'Settings', path: ROUTES.SCHOOL_ADMIN.settings }
  ],
  [USER_TYPES.TEACHER]: [
    { key: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', path: ROUTES.TEACHER.dashboard },
    { key: 'classes', label: 'Minhas Turmas', icon: 'BookOpen', path: ROUTES.TEACHER.classes },
    { key: 'students', label: 'Alunos', icon: 'Users', path: ROUTES.TEACHER.students },
    { key: 'grades', label: 'Notas', icon: 'FileText', path: ROUTES.TEACHER.grades },
    { key: 'attendance', label: 'Frequência', icon: 'CheckSquare', path: ROUTES.TEACHER.attendance },
    { key: 'lessons', label: 'Planos de Aula', icon: 'BookMarked', path: ROUTES.TEACHER.lessons },
    { key: 'activities', label: 'Atividades', icon: 'Clipboard', path: ROUTES.TEACHER.activities },
    { key: 'communications', label: 'Comunicados', icon: 'MessageSquare', path: ROUTES.TEACHER.communications },
    { key: 'reports', label: 'Relatórios', icon: 'BarChart3', path: ROUTES.TEACHER.reports }
  ],
  [USER_TYPES.PARENT]: [
    { key: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', path: ROUTES.PARENT.dashboard },
    { key: 'children', label: 'Meus Filhos', icon: 'Heart', path: ROUTES.PARENT.children },
    { key: 'grades', label: 'Notas', icon: 'FileText', path: ROUTES.PARENT.grades },
    { key: 'attendance', label: 'Frequência', icon: 'CheckSquare', path: ROUTES.PARENT.attendance },
    { key: 'calendar', label: 'Calendário', icon: 'Calendar', path: ROUTES.PARENT.calendar },
    { key: 'communications', label: 'Comunicados', icon: 'MessageSquare', path: ROUTES.PARENT.communications },
    { key: 'messages', label: 'Mensagens', icon: 'Mail', path: ROUTES.PARENT.messages },
    { key: 'history', label: 'Histórico', icon: 'History', path: ROUTES.PARENT.history },
    { key: 'menu', label: 'Cardápio', icon: 'UtensilsCrossed', path: ROUTES.PARENT.menu },
    { key: 'financial', label: 'Financeiro', icon: 'DollarSign', path: ROUTES.PARENT.financial }
  ],
  [USER_TYPES.STUDENT]: [
    { key: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard', path: ROUTES.STUDENT.dashboard },
    { key: 'grades', label: 'Minhas Notas', icon: 'FileText', path: ROUTES.STUDENT.grades },
    { key: 'attendance', label: 'Frequência', icon: 'CheckSquare', path: ROUTES.STUDENT.attendance },
    { key: 'schedule', label: 'Cronograma', icon: 'Clock', path: ROUTES.STUDENT.schedule },
    { key: 'activities', label: 'Atividades', icon: 'Clipboard', path: ROUTES.STUDENT.activities },
    { key: 'communications', label: 'Comunicados', icon: 'MessageSquare', path: ROUTES.STUDENT.communications },
    { key: 'calendar', label: 'Calendário', icon: 'Calendar', path: ROUTES.STUDENT.calendar },
    { key: 'menu', label: 'Cardápio', icon: 'UtensilsCrossed', path: ROUTES.STUDENT.menu },
    { key: 'library', label: 'Biblioteca', icon: 'Library', path: ROUTES.STUDENT.library },
    { key: 'profile', label: 'Perfil', icon: 'User', path: ROUTES.STUDENT.profile }
  ]
};

export default {
  USER_TYPES,
  PERMISSIONS,
  STATUS,
  PROFILE_COLORS,
  ROUTES,
  MENUS
};

