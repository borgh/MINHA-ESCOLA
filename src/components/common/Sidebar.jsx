import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, School, Users, Settings, BarChart3, Shield,
  GraduationCap, UserCheck, BookOpen, Book, Calendar, MessageSquare,
  FileText, CheckSquare, BookMarked, Clipboard, Heart, History,
  UtensilsCrossed, DollarSign, Clock, Library, User, Mail
} from 'lucide-react';
import { MENUS, PROFILE_COLORS } from '../../types';
import { Button } from '../ui/button';

// Mapeamento de ícones
const ICONS = {
  LayoutDashboard, School, Users, Settings, BarChart3, Shield,
  GraduationCap, UserCheck, BookOpen, Book, Calendar, MessageSquare,
  FileText, CheckSquare, BookMarked, Clipboard, Heart, History,
  UtensilsCrossed, DollarSign, Clock, Library, User, Mail
};

const Sidebar = ({ userType }) => {
  const menuItems = MENUS[userType] || [];
  const colors = PROFILE_COLORS[userType];

  const getProfileTitle = () => {
    const titles = {
      super_admin: 'Super Admin',
      school_admin: 'Admin Escola',
      teacher: 'Professor',
      parent: 'Pai/Responsável',
      student: 'Aluno'
    };
    return titles[userType] || 'Sistema';
  };

  const getProfileIcon = () => {
    const icons = {
      super_admin: '🔧',
      school_admin: '🏫',
      teacher: '👨‍🏫',
      parent: '👨‍👩‍👧‍👦',
      student: '🎓'
    };
    return icons[userType] || '📚';
  };

  return (
    <div className="w-64 bg-white shadow-lg border-r border-gray-200 flex flex-col">
      {/* Logo/Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="text-2xl">{getProfileIcon()}</div>
          <div>
            <h1 className="text-lg font-bold text-gray-800">Minha Escola</h1>
            <p className="text-sm text-gray-600">{getProfileTitle()}</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const IconComponent = ICONS[item.icon];
          
          return (
            <NavLink
              key={item.key}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                  isActive
                    ? `bg-${colors.primary}-100 text-${colors.primary}-700 border-l-4 border-${colors.primary}-500`
                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-800'
                }`
              }
            >
              {IconComponent && <IconComponent className="w-5 h-5" />}
              <span className="font-medium">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-200">
        <div className="text-xs text-gray-500 text-center">
          © 2025 Minha Escola
          <br />
          Sistema ERP Educacional
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

