import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { MoreVertical, Users, GraduationCap, UserCheck, Phone, Mail, Calendar, Settings, Plus, Edit, Trash2, Power, PowerOff, LogOut } from 'lucide-react';
import CreateSchoolModal from '../super-admin/CreateSchoolModal';
import EditSchoolModal from '../super-admin/EditSchoolModal';
import GlobalSettingsModal from '../super-admin/GlobalSettingsModal';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/dropdown-menu';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/alert-dialog';
import { Alert, AlertDescription } from '../ui/alert';

const SchoolSelector = () => {
  const { 
    user, 
    selectSchool, 
    getAllSchools, 
    createSchool, 
    updateSchool, 
    deleteSchool,
    logout,
    isSuperAdmin 
  } = useAuth();
  
  const [schools, setSchools] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [schoolToEdit, setSchoolToEdit] = useState(null);
  const [schoolToDelete, setSchoolToDelete] = useState(null);
  const [alert, setAlert] = useState(null);

  // Carregar escolas
  useEffect(() => {
    loadSchools();
  }, []);

  const loadSchools = () => {
    try {
      const allSchools = getAllSchools();
      setSchools(allSchools);
    } catch (error) {
      console.error('Erro ao carregar escolas:', error);
      setAlert({ type: 'error', message: 'Erro ao carregar escolas' });
    }
  };

  const handleCreateSchool = async (schoolData) => {
    try {
      const newSchool = createSchool(schoolData);
      loadSchools(); // Recarregar lista
      setShowCreateModal(false);
      setAlert({ type: 'success', message: 'Escola criada com sucesso!' });
    } catch (error) {
      console.error('Erro ao criar escola:', error);
      setAlert({ type: 'error', message: error.message });
    }
  };

  const handleEditSchool = async (schoolData) => {
    try {
      updateSchool(schoolToEdit.id, schoolData);
      loadSchools(); // Recarregar lista
      setShowEditModal(false);
      setSchoolToEdit(null);
      setAlert({ type: 'success', message: 'Escola atualizada com sucesso!' });
    } catch (error) {
      console.error('Erro ao editar escola:', error);
      setAlert({ type: 'error', message: error.message });
    }
  };

  const handleDeleteSchool = async () => {
    try {
      deleteSchool(schoolToDelete.id);
      loadSchools(); // Recarregar lista
      setShowDeleteDialog(false);
      setSchoolToDelete(null);
      setAlert({ type: 'success', message: 'Escola excluída com sucesso!' });
    } catch (error) {
      console.error('Erro ao excluir escola:', error);
      setAlert({ type: 'error', message: error.message });
    }
  };

  const handleToggleSchoolStatus = (school) => {
    try {
      const newStatus = school.status === 'active' ? 'inactive' : 'active';
      updateSchool(school.id, { status: newStatus });
      loadSchools();
      setAlert({ 
        type: 'success', 
        message: `Escola ${newStatus === 'active' ? 'ativada' : 'desativada'} com sucesso!` 
      });
    } catch (error) {
      console.error('Erro ao alterar status da escola:', error);
      setAlert({ type: 'error', message: error.message });
    }
  };

  const openEditModal = (school) => {
    setSchoolToEdit(school);
    setShowEditModal(true);
  };

  const openDeleteDialog = (school) => {
    setSchoolToDelete(school);
    setShowDeleteDialog(true);
  };

  const getThemeColor = (theme) => {
    const colors = {
      blue: 'bg-blue-500',
      green: 'bg-green-500',
      purple: 'bg-purple-500',
      orange: 'bg-orange-500',
      red: 'bg-red-500'
    };
    return colors[theme] || 'bg-blue-500';
  };

  const getThemeIcon = (theme) => {
    const icons = {
      blue: '🔵',
      green: '🟢', 
      purple: '🟣',
      orange: '🟠',
      red: '🔴'
    };
    return icons[theme] || '🔵';
  };

  // Calcular estatísticas gerais
  const totalSchools = schools.length;
  const activeSchools = schools.filter(s => s.status === 'active').length;
  const totalStudents = schools.reduce((sum, s) => sum + (s.studentsCount || 0), 0);
  const totalTeachers = schools.reduce((sum, s) => sum + (s.teachersCount || 0), 0);

  if (!isSuperAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <div className="text-red-500 text-6xl mb-4">🚫</div>
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Acesso Negado</h2>
            <p className="text-gray-600">Você não tem permissão para acessar esta área.</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-4">
            <Settings className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            Bem-vindo, Administrador Sistema
          </h1>
          <p className="text-gray-600">
            Selecione uma escola para gerenciar ou crie uma nova
          </p>
        </div>

        {/* Alert */}
        {alert && (
          <Alert className={`mb-6 ${alert.type === 'error' ? 'border-red-200 bg-red-50' : 'border-green-200 bg-green-50'}`}>
            <AlertDescription className={alert.type === 'error' ? 'text-red-800' : 'text-green-800'}>
              {alert.message}
            </AlertDescription>
          </Alert>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 justify-center mb-8">
          <Button 
            onClick={() => setShowCreateModal(true)}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            <Plus className="w-4 h-4 mr-2" />
            Nova Escola
          </Button>
          <Button 
            onClick={() => setShowSettingsModal(true)}
            variant="outline"
            className="border-blue-300 text-blue-700 hover:bg-blue-50"
          >
            <Settings className="w-4 h-4 mr-2" />
            Configurações Globais
          </Button>
          <Button 
            onClick={logout}
            variant="outline"
            className="border-red-300 text-red-700 hover:bg-red-50"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sair
          </Button>
        </div>

        {/* Schools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {schools.map((school) => (
            <Card key={school.id} className="hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${getThemeColor(school.settings?.theme)}`}>
                      {getThemeIcon(school.settings?.theme)}
                    </div>
                    <div>
                      <CardTitle className="text-lg">{school.name}</CardTitle>
                      <p className="text-sm text-gray-600">{school.address}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={school.status === 'active' ? 'default' : 'secondary'}>
                      {school.status === 'active' ? 'Ativa' : 'Inativa'}
                    </Badge>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openEditModal(school)}>
                          <Edit className="w-4 h-4 mr-2" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleToggleSchoolStatus(school)}>
                          {school.status === 'active' ? (
                            <>
                              <PowerOff className="w-4 h-4 mr-2" />
                              Desativar
                            </>
                          ) : (
                            <>
                              <Power className="w-4 h-4 mr-2" />
                              Ativar
                            </>
                          )}
                        </DropdownMenuItem>
                        <DropdownMenuItem 
                          onClick={() => openDeleteDialog(school)}
                          className="text-red-600"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Excluir
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <Users className="w-4 h-4 text-blue-500 mr-1" />
                      <span className="text-2xl font-bold text-blue-600">{school.studentsCount}</span>
                    </div>
                    <p className="text-xs text-gray-600">Alunos</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <GraduationCap className="w-4 h-4 text-green-500 mr-1" />
                      <span className="text-2xl font-bold text-green-600">{school.teachersCount}</span>
                    </div>
                    <p className="text-xs text-gray-600">Professores</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <UserCheck className="w-4 h-4 text-purple-500 mr-1" />
                      <span className="text-2xl font-bold text-purple-600">{school.parentsCount}</span>
                    </div>
                    <p className="text-xs text-gray-600">Pais</p>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Phone className="w-4 h-4 mr-2" />
                    {school.phone}
                  </div>
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 mr-2" />
                    {school.email}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    Criada em {school.createdAt}
                  </div>
                </div>

                <Button 
                  onClick={() => selectSchool(school)}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                >
                  Acessar Escola
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* System Summary */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Resumo do Sistema</CardTitle>
            <p className="text-gray-600">Estatísticas gerais de todas as escolas</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-2">{totalSchools}</div>
                <p className="text-sm text-blue-800">Escolas Cadastradas</p>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600 mb-2">{activeSchools}</div>
                <p className="text-sm text-green-800">Escolas Ativas</p>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600 mb-2">{totalStudents}</div>
                <p className="text-sm text-purple-800">Total de Alunos</p>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-3xl font-bold text-orange-600 mb-2">{totalTeachers}</div>
                <p className="text-sm text-orange-800">Total de Professores</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center text-gray-500 text-sm">
          © 2025 Minha Escola - Sistema de Gestão Escolar
        </div>
      </div>

      {/* Modals */}
      <CreateSchoolModal 
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSubmit={handleCreateSchool}
      />

      <EditSchoolModal 
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setSchoolToEdit(null);
        }}
        onSubmit={handleEditSchool}
        school={schoolToEdit}
      />

      <GlobalSettingsModal 
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
      />

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar Exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir a escola "{schoolToDelete?.name}"? 
              Esta ação não pode ser desfeita e todos os dados relacionados serão perdidos.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setSchoolToDelete(null)}>
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteSchool}
              className="bg-red-600 hover:bg-red-700"
            >
              Excluir
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default SchoolSelector;

