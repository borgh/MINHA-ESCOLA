import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { 
  Users, GraduationCap, MessageSquare, Calendar,
  UtensilsCrossed, BarChart3, Settings, Plus,
  Clock, FileText, CalendarDays, ArrowLeft
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

// Importar componentes das páginas
import Teachers from './Teachers';
import Students from './Students';
import Parents from './Parents';
import Communications from './Communications';
import CalendarPage from './Calendar';
import MenuPage from './Menu';
import Reports from './Reports';
import SettingsPage from './Settings';

const SchoolAdminDashboard = () => {
  const { user, currentSchool } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [activities] = useState([
    {
      id: 1,
      type: 'communication',
      title: 'Novo comunicado enviado',
      description: 'Reunião de pais - 3º Ano',
      time: 'Hoje',
      icon: MessageSquare,
      color: 'blue'
    },
    {
      id: 2,
      type: 'menu',
      title: 'Cardápio atualizado',
      description: 'Cardápio da semana',
      time: 'Ontem',
      icon: UtensilsCrossed,
      color: 'green'
    },
    {
      id: 3,
      type: 'event',
      title: 'Evento adicionado',
      description: 'Festa Junina - 24/06',
      time: '2 dias',
      icon: CalendarDays,
      color: 'purple'
    }
  ]);

  const stats = {
    students: 450,
    teachers: 25,
    communications: 12,
    events: 8
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  const handleNavigate = (section) => {
    setCurrentPage(section);
  };

  const handleBackToDashboard = () => {
    setCurrentPage('dashboard');
  };

  // Renderizar página baseada no estado atual
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'teachers':
        return <Teachers onBack={handleBackToDashboard} />;
      case 'students':
        return <Students onBack={handleBackToDashboard} />;
      case 'parents':
        return <Parents onBack={handleBackToDashboard} />;
      case 'communications':
        return <Communications onBack={handleBackToDashboard} />;
      case 'calendar':
        return <CalendarPage onBack={handleBackToDashboard} />;
      case 'menu':
        return <MenuPage onBack={handleBackToDashboard} />;
      case 'reports':
        return <Reports onBack={handleBackToDashboard} />;
      case 'settings':
        return <SettingsPage onBack={handleBackToDashboard} />;
      default:
        return renderDashboard();
    }
  };

  const renderDashboard = () => (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          {getGreeting()}, {user?.name?.split(' ')[0] || 'Maria'}!
        </h1>
        <p className="text-gray-600">
          Administre a {currentSchool?.name || 'Escola Municipal ABC'}
        </p>
      </div>

      {/* Cards de Estatísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleNavigate('students')}>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Alunos</p>
                <p className="text-2xl font-bold text-gray-900">{stats.students}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleNavigate('teachers')}>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Professores</p>
                <p className="text-2xl font-bold text-gray-900">{stats.teachers}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleNavigate('communications')}>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Comunicados</p>
                <p className="text-2xl font-bold text-gray-900">{stats.communications}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleNavigate('calendar')}>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">Eventos</p>
                <p className="text-2xl font-bold text-gray-900">{stats.events}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cards de Funcionalidades */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleNavigate('teachers')}>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Gerenciar Usuários</h3>
                <p className="text-sm text-gray-600">Professores, pais e alunos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleNavigate('communications')}>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
                <MessageSquare className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Comunicados</h3>
                <p className="text-sm text-gray-600">Enviar e gerenciar comunicados</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleNavigate('calendar')}>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Calendário</h3>
                <p className="text-sm text-gray-600">Eventos e atividades escolares</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleNavigate('menu')}>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <UtensilsCrossed className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Cardápio</h3>
                <p className="text-sm text-gray-600">Gerenciar cardápio escolar</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleNavigate('reports')}>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Relatórios</h3>
                <p className="text-sm text-gray-600">Relatórios da escola</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => handleNavigate('settings')}>
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
                <Settings className="w-6 h-6 text-gray-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Configurações</h3>
                <p className="text-sm text-gray-600">Configurações da escola</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Atividades Recentes */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Atividades Recentes
          </CardTitle>
          <p className="text-sm text-gray-600">Últimas ações no sistema</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activities.map((activity) => {
              const IconComponent = activity.icon;
              return (
                <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-4">
                    <div className={`w-10 h-10 bg-${activity.color}-100 rounded-full flex items-center justify-center`}>
                      <IconComponent className={`w-5 h-5 text-${activity.color}-600`} />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{activity.title}</p>
                      <p className="text-sm text-gray-600">{activity.description}</p>
                    </div>
                  </div>
                  <Badge variant="outline">{activity.time}</Badge>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );

  return renderCurrentPage();
};

export default SchoolAdminDashboard;

