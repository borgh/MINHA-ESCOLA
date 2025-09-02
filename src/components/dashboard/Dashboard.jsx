import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  MessageSquare, 
  UtensilsCrossed, 
  Clock, 
  Users, 
  GraduationCap,
  School,
  Settings,
  LogOut,
  Bell,
  BookOpen,
  BarChart3,
  UserPlus
} from 'lucide-react';

const Dashboard = () => {
  const { user, currentSchool, logout, isRole } = useAuth();

  const handleLogout = () => {
    logout();
  };

  const menuItems = {
    super_admin: [
      { icon: School, title: 'Gerenciar Escolas', description: 'Cadastrar e administrar escolas', color: 'bg-blue-500', path: '/schools' },
      { icon: BarChart3, title: 'Relatórios Globais', description: 'Estatísticas do sistema', color: 'bg-green-500', path: '/reports' },
      { icon: Settings, title: 'Configurações', description: 'Configurações do sistema', color: 'bg-gray-500', path: '/settings' }
    ],
    school_admin: [
      { icon: Users, title: 'Gerenciar Usuários', description: 'Professores, pais e alunos', color: 'bg-blue-500', path: '/users' },
      { icon: MessageSquare, title: 'Comunicados', description: 'Enviar e gerenciar comunicados', color: 'bg-yellow-500', path: '/communications' },
      { icon: Calendar, title: 'Calendário', description: 'Eventos e atividades escolares', color: 'bg-purple-500', path: '/calendar' },
      { icon: UtensilsCrossed, title: 'Cardápio', description: 'Gerenciar cardápio escolar', color: 'bg-green-500', path: '/menu' },
      { icon: BarChart3, title: 'Relatórios', description: 'Relatórios da escola', color: 'bg-indigo-500', path: '/reports' },
      { icon: Settings, title: 'Configurações', description: 'Configurações da escola', color: 'bg-gray-500', path: '/settings' }
    ],
    teacher: [
      { icon: GraduationCap, title: 'Minhas Turmas', description: 'Alunos e atividades', color: 'bg-blue-500', path: '/classes' },
      { icon: MessageSquare, title: 'Comunicados', description: 'Enviar comunicados aos pais', color: 'bg-yellow-500', path: '/communications' },
      { icon: Calendar, title: 'Calendário', description: 'Eventos e cronograma', color: 'bg-purple-500', path: '/calendar' },
      { icon: UtensilsCrossed, title: 'Cardápio', description: 'Cardápio da escola', color: 'bg-green-500', path: '/menu' },
      { icon: BookOpen, title: 'Planejamento', description: 'Planos de aula', color: 'bg-orange-500', path: '/planning' }
    ],
    parent: [
      { icon: Users, title: 'Meus Filhos', description: 'Informações dos filhos', color: 'bg-blue-500', path: '/children' },
      { icon: MessageSquare, title: 'Comunicados', description: 'Mensagens da escola', color: 'bg-yellow-500', path: '/communications' },
      { icon: Calendar, title: 'Calendário', description: 'Eventos e atividades', color: 'bg-purple-500', path: '/calendar' },
      { icon: UtensilsCrossed, title: 'Cardápio', description: 'Cardápio escolar', color: 'bg-green-500', path: '/menu' },
      { icon: Clock, title: 'Linha do Tempo', description: 'Histórico de atividades', color: 'bg-red-500', path: '/timeline' }
    ],
    student: [
      { icon: BookOpen, title: 'Minhas Matérias', description: 'Disciplinas e notas', color: 'bg-blue-500', path: '/subjects' },
      { icon: MessageSquare, title: 'Comunicados', description: 'Mensagens da escola', color: 'bg-yellow-500', path: '/communications' },
      { icon: Calendar, title: 'Calendário', description: 'Eventos e provas', color: 'bg-purple-500', path: '/calendar' },
      { icon: UtensilsCrossed, title: 'Cardápio', description: 'Cardápio da escola', color: 'bg-green-500', path: '/menu' },
      { icon: Clock, title: 'Atividades', description: 'Histórico de atividades', color: 'bg-red-500', path: '/activities' }
    ]
  };

  const currentMenuItems = menuItems[user?.role] || [];

  const handleMenuClick = (path) => {
    alert(`Navegação para ${path} em desenvolvimento`);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bom dia';
    if (hour < 18) return 'Boa tarde';
    return 'Boa noite';
  };

  const getRoleDisplayName = (role) => {
    const roleNames = {
      super_admin: 'Super Administrador',
      school_admin: 'Administrador da Escola',
      teacher: 'Professor(a)',
      parent: 'Pai/Mãe',
      student: 'Aluno(a)'
    };
    return roleNames[role] || role;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
                <School className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Minha Escola</h1>
                {currentSchool && (
                  <p className="text-sm text-gray-600">{currentSchool.name}</p>
                )}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="w-4 h-4" />
              </Button>
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{user?.profile?.name}</p>
                <p className="text-xs text-gray-600">{getRoleDisplayName(user?.role)}</p>
              </div>
              <Button variant="outline" size="sm" onClick={handleLogout}>
                <LogOut className="w-4 h-4 mr-2" />
                Sair
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {getGreeting()}, {user?.profile?.name?.split(' ')[0]}!
          </h2>
          <p className="text-gray-600">
            {isRole('super_admin') && 'Gerencie todas as escolas do sistema'}
            {isRole('school_admin') && `Administre a ${currentSchool?.name}`}
            {isRole('teacher') && 'Acompanhe suas turmas e atividades'}
            {isRole('parent') && 'Acompanhe o progresso dos seus filhos'}
            {isRole('student') && 'Veja suas atividades e comunicados'}
          </p>
        </div>

        {/* Quick Stats */}
        {(isRole('super_admin') || isRole('school_admin')) && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <GraduationCap className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Alunos</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {isRole('super_admin') ? '950' : currentSchool?.studentsCount || '0'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Users className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Professores</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {isRole('super_admin') ? '55' : currentSchool?.teachersCount || '0'}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-yellow-100 rounded-lg">
                    <MessageSquare className="w-6 h-6 text-yellow-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Comunicados</p>
                    <p className="text-2xl font-bold text-gray-900">12</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <Calendar className="w-6 h-6 text-purple-600" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Eventos</p>
                    <p className="text-2xl font-bold text-gray-900">8</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Menu Principal */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentMenuItems.map((item, index) => (
            <Card 
              key={index} 
              className="cursor-pointer transition-all hover:shadow-lg hover:scale-105"
              onClick={() => handleMenuClick(item.path)}
            >
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className={`p-3 ${item.color} rounded-lg`}>
                    <item.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>

        {/* Atividades Recentes */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Atividades Recentes</CardTitle>
            <CardDescription>Últimas ações no sistema</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="p-2 bg-blue-100 rounded-full">
                  <MessageSquare className="w-4 h-4 text-blue-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Novo comunicado enviado</p>
                  <p className="text-xs text-gray-600">Reunião de pais - 3º Ano</p>
                </div>
                <Badge variant="secondary">Hoje</Badge>
              </div>

              <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="p-2 bg-green-100 rounded-full">
                  <UtensilsCrossed className="w-4 h-4 text-green-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Cardápio atualizado</p>
                  <p className="text-xs text-gray-600">Cardápio da semana</p>
                </div>
                <Badge variant="secondary">Ontem</Badge>
              </div>

              <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-lg">
                <div className="p-2 bg-purple-100 rounded-full">
                  <Calendar className="w-4 h-4 text-purple-600" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">Evento adicionado</p>
                  <p className="text-xs text-gray-600">Festa Junina - 24/06</p>
                </div>
                <Badge variant="secondary">2 dias</Badge>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default Dashboard;

