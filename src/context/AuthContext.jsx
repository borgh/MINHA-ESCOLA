import React, { createContext, useContext, useState, useEffect } from 'react';
import { authenticateUser, getSchoolById, schools } from '../data/mockData';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [currentSchool, setCurrentSchool] = useState(null);
  const [loading, setLoading] = useState(true);

  // Carregar dados do localStorage na inicialização
  useEffect(() => {
    const savedUser = localStorage.getItem('minhaEscola_user');
    const savedSchool = localStorage.getItem('minhaEscola_currentSchool');
    
    if (savedUser) {
      const userData = JSON.parse(savedUser);
      setUser(userData);
      
      if (savedSchool) {
        const schoolData = JSON.parse(savedSchool);
        setCurrentSchool(schoolData);
      } else if (userData.schoolId) {
        // Se o usuário tem uma escola específica, carregá-la automaticamente
        const school = getSchoolById(userData.schoolId);
        if (school) {
          setCurrentSchool(school);
          localStorage.setItem('minhaEscola_currentSchool', JSON.stringify(school));
        }
      }
    }
    
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const userData = authenticateUser(email, password);
      
      if (!userData) {
        throw new Error('Credenciais inválidas');
      }

      setUser(userData);
      localStorage.setItem('minhaEscola_user', JSON.stringify(userData));

      // Se o usuário tem uma escola específica, carregá-la automaticamente
      if (userData.schoolId) {
        const school = getSchoolById(userData.schoolId);
        if (school) {
          setCurrentSchool(school);
          localStorage.setItem('minhaEscola_currentSchool', JSON.stringify(school));
        }
      }

      return { success: true, user: userData };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    setUser(null);
    setCurrentSchool(null);
    localStorage.removeItem('minhaEscola_user');
    localStorage.removeItem('minhaEscola_currentSchool');
  };

  const selectSchool = (school) => {
    setCurrentSchool(school);
    localStorage.setItem('minhaEscola_currentSchool', JSON.stringify(school));
  };

  const clearSchoolSelection = () => {
    setCurrentSchool(null);
    localStorage.removeItem('minhaEscola_currentSchool');
  };

  // Verificar se o usuário tem permissão para acessar uma escola específica
  const canAccessSchool = (schoolId) => {
    if (!user) return false;
    
    // Super admin pode acessar qualquer escola
    if (user.role === 'super_admin') return true;
    
    // Outros usuários só podem acessar sua própria escola
    return user.schoolId === schoolId;
  };

  // Verificar se o usuário tem uma permissão específica
  const hasPermission = (permission) => {
    if (!user || !user.permissions) return false;
    return user.permissions[permission] === true;
  };

  // Verificar se o usuário é de um tipo específico
  const isRole = (role) => {
    return user && user.role === role;
  };

  // Funções para gerenciamento de escolas (Super Admin)
  const createSchool = (schoolData) => {
    if (!user || user.role !== 'super_admin') {
      throw new Error('Apenas Super Administradores podem criar escolas');
    }

    const newSchool = {
      id: `school_${Date.now()}`,
      ...schoolData,
      studentsCount: 0,
      teachersCount: 1, // Conta o administrador
      parentsCount: 0,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0]
    };

    // Atualizar localStorage com a nova escola
    const currentSchools = JSON.parse(localStorage.getItem('minhaEscola_schools') || JSON.stringify(schools));
    currentSchools.push(newSchool);
    localStorage.setItem('minhaEscola_schools', JSON.stringify(currentSchools));

    return newSchool;
  };

  const updateSchool = (schoolId, schoolData) => {
    if (!user || user.role !== 'super_admin') {
      throw new Error('Apenas Super Administradores podem editar escolas');
    }

    const currentSchools = JSON.parse(localStorage.getItem('minhaEscola_schools') || JSON.stringify(schools));
    const schoolIndex = currentSchools.findIndex(s => s.id === schoolId);
    
    if (schoolIndex === -1) {
      throw new Error('Escola não encontrada');
    }

    currentSchools[schoolIndex] = { ...currentSchools[schoolIndex], ...schoolData };
    localStorage.setItem('minhaEscola_schools', JSON.stringify(currentSchools));

    // Se a escola atual foi atualizada, atualizar também
    if (currentSchool && currentSchool.id === schoolId) {
      setCurrentSchool(currentSchools[schoolIndex]);
      localStorage.setItem('minhaEscola_currentSchool', JSON.stringify(currentSchools[schoolIndex]));
    }

    return currentSchools[schoolIndex];
  };

  const deleteSchool = (schoolId) => {
    if (!user || user.role !== 'super_admin') {
      throw new Error('Apenas Super Administradores podem excluir escolas');
    }

    const currentSchools = JSON.parse(localStorage.getItem('minhaEscola_schools') || JSON.stringify(schools));
    const filteredSchools = currentSchools.filter(s => s.id !== schoolId);
    localStorage.setItem('minhaEscola_schools', JSON.stringify(filteredSchools));

    // Se a escola atual foi excluída, limpar seleção
    if (currentSchool && currentSchool.id === schoolId) {
      clearSchoolSelection();
    }

    return true;
  };

  const getAllSchools = () => {
    return JSON.parse(localStorage.getItem('minhaEscola_schools') || JSON.stringify(schools));
  };

  const value = {
    user,
    currentSchool,
    loading,
    login,
    logout,
    selectSchool,
    clearSchoolSelection,
    canAccessSchool,
    hasPermission,
    isRole,
    // Funções de gerenciamento de escolas
    createSchool,
    updateSchool,
    deleteSchool,
    getAllSchools,
    // Estados derivados para facilitar o uso
    isAuthenticated: !!user,
    isSuperAdmin: user?.role === 'super_admin',
    isSchoolAdmin: user?.role === 'school_admin',
    isTeacher: user?.role === 'teacher',
    isParent: user?.role === 'parent',
    isStudent: user?.role === 'student',
    needsSchoolSelection: user?.role === 'super_admin' && !currentSchool
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

