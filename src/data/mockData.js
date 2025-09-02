// Dados simulados para o sistema Minha Escola

// Super Administrador
export const superAdmin = {
  id: "super_001",
  email: "admin@sistema.com",
  password: "admin123",
  role: "super_admin",
  schoolId: null,
  profile: {
    name: "Administrador Sistema",
    phone: "(11) 9999-0000",
    avatar: "/assets/avatars/admin.jpg"
  }
};

// Escolas cadastradas
export const schools = [
  {
    id: "school_001",
    name: "Escola Municipal ABC",
    address: "Rua das Flores, 123 - Centro",
    phone: "(11) 1234-5678",
    email: "contato@escolaabc.edu.br",
    logo: "/assets/school_logos/abc.png",
    studentsCount: 450,
    teachersCount: 25,
    parentsCount: 380,
    status: "active",
    createdAt: "2025-01-15",
    adminId: "admin_001",
    settings: {
      theme: "blue",
      timezone: "America/Sao_Paulo"
    }
  },
  {
    id: "school_002",
    name: "Colégio São José",
    address: "Av. Principal, 456 - Jardim",
    phone: "(11) 2345-6789",
    email: "contato@saojose.edu.br",
    logo: "/assets/school_logos/saojose.png",
    studentsCount: 320,
    teachersCount: 18,
    parentsCount: 280,
    status: "active",
    createdAt: "2025-02-01",
    adminId: "admin_002",
    settings: {
      theme: "green",
      timezone: "America/Sao_Paulo"
    }
  },
  {
    id: "school_003",
    name: "Instituto Educacional Futuro",
    address: "Rua da Educação, 789 - Vila Nova",
    phone: "(11) 3456-7890",
    email: "contato@futuro.edu.br",
    logo: "/assets/school_logos/futuro.png",
    studentsCount: 180,
    teachersCount: 12,
    parentsCount: 150,
    status: "inactive",
    createdAt: "2025-03-10",
    adminId: "admin_003",
    settings: {
      theme: "purple",
      timezone: "America/Sao_Paulo"
    }
  }
];

// Usuários do sistema
export const users = [
  // Super Admin
  superAdmin,
  
  // Administradores das Escolas
  {
    id: "admin_001",
    email: "admin@escolaabc.edu.br",
    password: "admin123",
    role: "school_admin",
    schoolId: "school_001",
    profile: {
      name: "Maria Administradora",
      phone: "(11) 9999-1111",
      avatar: "/assets/avatars/maria.jpg"
    },
    permissions: {
      canCreateUsers: true,
      canManageSchool: true,
      canViewReports: true
    }
  },
  {
    id: "admin_002",
    email: "admin@saojose.edu.br",
    password: "admin123",
    role: "school_admin",
    schoolId: "school_002",
    profile: {
      name: "Carlos Diretor",
      phone: "(11) 9999-2222",
      avatar: "/assets/avatars/carlos.jpg"
    },
    permissions: {
      canCreateUsers: true,
      canManageSchool: true,
      canViewReports: true
    }
  },
  
  // Professores - Escola ABC
  {
    id: "teacher_001",
    email: "prof.joao@escolaabc.edu.br",
    password: "prof123",
    role: "teacher",
    schoolId: "school_001",
    profile: {
      name: "Professor João Silva",
      phone: "(11) 9999-3333",
      avatar: "/assets/avatars/joao.jpg"
    },
    classes: ["class_001", "class_002"],
    subjects: ["Matemática", "Física"],
    permissions: {
      canCreateCommunications: true,
      canViewStudents: true,
      canManageGrades: true
    }
  },
  {
    id: "teacher_002",
    email: "prof.ana@escolaabc.edu.br",
    password: "prof123",
    role: "teacher",
    schoolId: "school_001",
    profile: {
      name: "Professora Ana Costa",
      phone: "(11) 9999-4444",
      avatar: "/assets/avatars/ana.jpg"
    },
    classes: ["class_001"],
    subjects: ["Português", "Literatura"],
    permissions: {
      canCreateCommunications: true,
      canViewStudents: true,
      canManageGrades: true
    }
  },
  
  // Pais - Escola ABC
  {
    id: "parent_001",
    email: "joao.pai@email.com",
    password: "pai123",
    role: "parent",
    schoolId: "school_001",
    profile: {
      name: "João Pai Silva",
      phone: "(11) 9999-5555",
      avatar: "/assets/avatars/joao_pai.jpg"
    },
    children: ["student_001", "student_002"],
    permissions: {
      canViewChildren: true,
      canReceiveCommunications: true
    }
  },
  {
    id: "parent_002",
    email: "maria.mae@email.com",
    password: "mae123",
    role: "parent",
    schoolId: "school_001",
    profile: {
      name: "Maria Mãe Santos",
      phone: "(11) 9999-6666",
      avatar: "/assets/avatars/maria_mae.jpg"
    },
    children: ["student_003"],
    permissions: {
      canViewChildren: true,
      canReceiveCommunications: true
    }
  },
  
  // Alunos - Escola ABC
  {
    id: "student_001",
    email: "pedro.aluno@email.com",
    password: "aluno123",
    role: "student",
    schoolId: "school_001",
    profile: {
      name: "Pedro Silva",
      phone: "",
      avatar: "/assets/avatars/pedro.jpg"
    },
    parentIds: ["parent_001"],
    classId: "class_001",
    permissions: {
      canViewOwnData: true,
      canReceiveCommunications: true
    }
  }
];

// Estudantes detalhados
export const students = [
  {
    id: "student_001",
    schoolId: "school_001",
    name: "Pedro Silva",
    birthDate: "2015-03-20",
    class: "3º Ano A",
    classId: "class_001",
    parentIds: ["parent_001"],
    teacherIds: ["teacher_001", "teacher_002"],
    enrollmentDate: "2025-02-01",
    status: "active",
    grades: {
      "Matemática": 8.5,
      "Português": 9.0,
      "Ciências": 7.8
    },
    attendance: 95
  },
  {
    id: "student_002",
    schoolId: "school_001",
    name: "Ana Silva",
    birthDate: "2013-07-15",
    class: "5º Ano B",
    classId: "class_002",
    parentIds: ["parent_001"],
    teacherIds: ["teacher_001"],
    enrollmentDate: "2023-02-01",
    status: "active",
    grades: {
      "Matemática": 9.2,
      "Português": 8.7,
      "História": 9.5
    },
    attendance: 98
  },
  {
    id: "student_003",
    schoolId: "school_001",
    name: "Carlos Santos",
    birthDate: "2014-11-08",
    class: "4º Ano A",
    classId: "class_003",
    parentIds: ["parent_002"],
    teacherIds: ["teacher_002"],
    enrollmentDate: "2024-02-01",
    status: "active",
    grades: {
      "Matemática": 7.5,
      "Português": 8.2,
      "Geografia": 8.8
    },
    attendance: 92
  }
];

// Turmas
export const classes = [
  {
    id: "class_001",
    schoolId: "school_001",
    name: "3º Ano A",
    teacherId: "teacher_001",
    studentIds: ["student_001"],
    schedule: {
      "Segunda": ["Matemática", "Português", "Educação Física"],
      "Terça": ["Ciências", "História", "Arte"],
      "Quarta": ["Matemática", "Geografia", "Inglês"],
      "Quinta": ["Português", "Ciências", "Música"],
      "Sexta": ["História", "Matemática", "Recreação"]
    }
  },
  {
    id: "class_002",
    schoolId: "school_001",
    name: "5º Ano B",
    teacherId: "teacher_001",
    studentIds: ["student_002"],
    schedule: {
      "Segunda": ["Matemática", "Português", "Ciências"],
      "Terça": ["História", "Geografia", "Arte"],
      "Quarta": ["Matemática", "Inglês", "Educação Física"],
      "Quinta": ["Português", "Ciências", "Música"],
      "Sexta": ["História", "Matemática", "Recreação"]
    }
  }
];

// Comunicados por escola
export const communications = {
  "school_001": [
    {
      id: "comm_001",
      schoolId: "school_001",
      title: "Reunião de Pais - 3º Ano",
      content: "Prezados pais, informamos que haverá reunião de pais do 3º ano no dia 15/09/2025 às 19h no auditório da escola. Contamos com a presença de todos.",
      date: "2025-09-02",
      time: "19:23",
      authorId: "teacher_001",
      authorName: "Professor João Silva",
      priority: "high",
      targetAudience: "parents",
      classIds: ["class_001"],
      read: false
    },
    {
      id: "comm_002",
      schoolId: "school_001",
      title: "Cardápio da Semana",
      content: "Prezados pais, amanhã teremos no cardápio: Café da manhã - Pão com manteiga e suco de laranja. Almoço - Arroz, feijão, frango grelhado e salada. Lanche - Biscoito e leite.",
      date: "2025-09-01",
      time: "14:22",
      authorId: "admin_001",
      authorName: "Maria Administradora",
      priority: "medium",
      targetAudience: "all",
      classIds: [],
      read: true
    },
    {
      id: "comm_003",
      schoolId: "school_001",
      title: "Evento Cultural",
      content: "Os pais são convidados para o evento cultural da escola que acontecerá na próxima sexta-feira às 14h. Haverá apresentações dos alunos e exposição de trabalhos.",
      date: "2025-08-27",
      time: "13:54",
      authorId: "teacher_002",
      authorName: "Professora Ana Costa",
      priority: "medium",
      targetAudience: "parents",
      classIds: ["class_001", "class_002"],
      read: true
    }
  ],
  "school_002": [
    {
      id: "comm_004",
      schoolId: "school_002",
      title: "Início das Aulas",
      content: "Informamos que as aulas do segundo semestre iniciarão no dia 05/08/2025. Pedimos que todos os alunos compareçam pontualmente.",
      date: "2025-08-01",
      time: "10:00",
      authorId: "admin_002",
      authorName: "Carlos Diretor",
      priority: "high",
      targetAudience: "all",
      classIds: [],
      read: false
    }
  ]
};

// Cardápio por escola
export const menuData = {
  "school_001": {
    week: "2025-09-02",
    days: {
      monday: {
        breakfast: ["Café com leite", "Pão francês", "Manteiga"],
        lunch: ["Arroz", "Feijão", "Carne moída", "Batata frita", "Salada de alface"],
        snack: ["Biscoito", "Suco de uva"]
      },
      tuesday: {
        breakfast: ["Chocolate quente", "Pão de queijo", "Fruta"],
        lunch: ["Arroz", "Feijão", "Frango grelhado", "Purê de batata", "Salada de tomate"],
        snack: ["Bolo de cenoura", "Leite"]
      },
      wednesday: {
        breakfast: ["Café com leite", "Torrada", "Geleia"],
        lunch: ["Macarrão", "Molho de tomate", "Carne de panela", "Legumes refogados"],
        snack: ["Iogurte", "Granola"]
      },
      thursday: {
        breakfast: ["Achocolatado", "Pão doce", "Banana"],
        lunch: ["Arroz", "Feijão", "Peixe assado", "Farofa", "Salada mista"],
        snack: ["Sanduíche natural", "Suco de laranja"]
      },
      friday: {
        breakfast: ["Café com leite", "Pão francês", "Queijo"],
        lunch: ["Arroz", "Feijão", "Linguiça", "Batata cozida", "Couve refogada"],
        snack: ["Pizza", "Refrigerante"]
      }
    }
  },
  "school_002": {
    week: "2025-09-02",
    days: {
      monday: {
        breakfast: ["Leite", "Cereal", "Fruta"],
        lunch: ["Arroz integral", "Feijão", "Frango", "Salada"],
        snack: ["Pão integral", "Suco natural"]
      },
      tuesday: {
        breakfast: ["Iogurte", "Granola", "Mel"],
        lunch: ["Quinoa", "Lentilha", "Peixe", "Legumes"],
        snack: ["Frutas", "Água de coco"]
      }
    }
  }
};

// Eventos do calendário por escola
export const calendarEvents = {
  "school_001": [
    {
      id: "event_001",
      schoolId: "school_001",
      title: "Reunião de Pais",
      date: "2025-09-15",
      time: "19:00",
      type: "meeting",
      description: "Reunião bimestral com pais e responsáveis",
      location: "Auditório"
    },
    {
      id: "event_002",
      schoolId: "school_001",
      title: "Festa Junina",
      date: "2025-06-24",
      time: "14:00",
      type: "event",
      description: "Festa tradicional da escola",
      location: "Pátio principal"
    },
    {
      id: "event_003",
      schoolId: "school_001",
      title: "Prova de Matemática",
      date: "2025-09-20",
      time: "08:00",
      type: "exam",
      description: "Avaliação bimestral de matemática - 3º ano",
      location: "Sala 15"
    }
  ],
  "school_002": [
    {
      id: "event_004",
      schoolId: "school_002",
      title: "Olimpíada Escolar",
      date: "2025-09-10",
      time: "09:00",
      type: "sports",
      description: "Competição esportiva entre turmas",
      location: "Quadra esportiva"
    }
  ]
};

// Função para buscar dados por escola
export const getDataBySchool = (schoolId) => {
  return {
    communications: communications[schoolId] || [],
    menu: menuData[schoolId] || {},
    events: calendarEvents[schoolId] || []
  };
};

// Função para autenticar usuário
export const authenticateUser = (email, password) => {
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    const { password: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
  return null;
};

// Função para buscar escola por ID
export const getSchoolById = (schoolId) => {
  return schools.find(school => school.id === schoolId);
};

// Função para buscar usuários por escola
export const getUsersBySchool = (schoolId) => {
  return users.filter(user => user.schoolId === schoolId);
};

// Função para buscar estudantes por escola
export const getStudentsBySchool = (schoolId) => {
  return students.filter(student => student.schoolId === schoolId);
};

