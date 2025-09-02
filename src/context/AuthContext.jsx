import React, { createContext, useContext, useState, useEffect } from 'react';
import { authenticateUser, getSchoolById } from '../data/mockData';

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

