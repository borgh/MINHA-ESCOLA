import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useAuth } from '@/context/AuthContext';
import { School, Plus, Settings } from 'lucide-react';
import { toast } from 'sonner';

// Importar os novos componentes
import CreateSchoolModal from '@/components/super-admin/CreateSchoolModal';
import EditSchoolModal from '@/components/super-admin/EditSchoolModal';
import GlobalSettingsModal from '@/components/super-admin/GlobalSettingsModal';
import SchoolCard from '@/components/super-admin/SchoolCard';

const SchoolSelector = () => {
  const { user, selectSchool } = useAuth();
  const [selectedSchool, setSelectedSchool] = useState(null);
  const [schools, setSchools] = useState([]);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showSettingsModal, setShowSettingsModal] = useState(false);
  const [schoolToEdit, setSchoolToEdit] = useState(null);

  // Dados simulados das escolas - carregados do localStorage ou dados padrão
  useEffect(() => {
    const savedSchools = localStorage.getItem('schools');
    if (savedSchools) {
      setSchools(JSON.parse(savedSchools));
    } else {
      const defaultSchools = [
        {
          id: 'school1',
          name: 'Escola Municipal ABC',
          address: 'Rua das Flores, 123 - Centro',
          phone: '(11) 1234-5678',
          email: 'contato@escolaabc.edu.br',
          logo: '/assets/school_logos/abc.png',
          studentsCount: 450,
          teachersCount: 25,
          parentsCount: 380,
          status: 'active',
          createdAt: '15/01/2025',
          settings: {
            theme: 'blue',
            timezone: 'America/Sao_Paulo'
          }
        },
        {
          id: 'school2',
          name: 'Colégio São José',
          address: 'Av. Principal, 456 - Jardim',
          phone: '(11) 2345-6789',
          email: 'contato@saojose.edu.br',
          logo: '/assets/school_logos/sao_jose.png',
          studentsCount: 320,
          teachersCount: 18,
          parentsCount: 280,
          status: 'active',
          createdAt: '01/02/2025',
          settings: {
            theme: 'green',
            timezone: 'America/Sao_Paulo'
          }
        },
        {
          id: 'school3',
          name: 'Instituto Educacional Futuro',
          address: 'Rua da Educação, 789 - Vila Nova',
          phone: '(11) 3456-7890',
          email: 'contato@futuro.edu.br',
          logo: '/assets/school_logos/futuro.png',
          studentsCount: 180,
          teachersCount: 12,
          parentsCount: 150,
          status: 'inactive',
          createdAt: '10/03/2025',
          settings: {
            theme: 'purple',
            timezone: 'America/Sao_Paulo'
          }
        }
      ];
      setSchools(defaultSchools);
      localStorage.setItem('schools', JSON.stringify(defaultSchools));
    }
  }, []);

  // Salvar escolas no localStorage sempre que houver mudanças
  const saveSchools = (updatedSchools) => {
    setSchools(updatedSchools);
    localStorage.setItem('schools', JSON.stringify(updatedSchools));
  };

  const handleSchoolClick = (school) => {
    if (school.status === 'active') {
      setSelectedSchool(school);
    }
  };

  const handleAccessSchool = () => {
    if (selectedSchool) {
      selectSchool(selectedSchool);
    }
  };

  // Função para criar nova escola
  const handleSchoolCreated = (newSchool) => {
    const updatedSchools = [...schools, newSchool];
    saveSchools(updatedSchools);
    
    // Simular toast notification
    console.log(`Escola "${newSchool.name}" criada com sucesso!`);
  };

  // Função para editar escola
  const handleEditSchool = (school) => {
    setSchoolToEdit(school);
    setShowEditModal(true);
  };

  const handleSchoolUpdated = (updatedSchool) => {
    const updatedSchools = schools.map(school => 
      school.id === updatedSchool.id ? updatedSchool : school
    );
    saveSchools(updatedSchools);
    console.log(`Escola "${updatedSchool.name}" atualizada com sucesso!`);
  };

  // Função para excluir escola
  const handleDeleteSchool = (schoolId) => {
    const schoolToDelete = schools.find(s => s.id === schoolId);
    const updatedSchools = schools.filter(school => school.id !== schoolId);
    saveSchools(updatedSchools);
    
    if (selectedSchool?.id === schoolId) {
      setSelectedSchool(null);
    }
    
    console.log(`Escola "${schoolToDelete?.name}" excluída com sucesso!`);
  };

  // Função para alterar status da escola
  const handleToggleStatus = (schoolId, newStatus) => {
    const updatedSchools = schools.map(school => 
      school.id === schoolId ? { ...school, status: newStatus } : school
    );
    saveSchools(updatedSchools);
    
    const school = schools.find(s => s.id === schoolId);
    const statusText = newStatus === 'active' ? 'ativada' : 'desativada';
    console.log(`Escola "${school?.name}" ${statusText} com sucesso!`);
    
    if (selectedSchool?.id === schoolId && newStatus === 'inactive') {
      setSelectedSchool(null);
    }
  };

  // Função para ver relatórios (placeholder)
  const handleViewReports = (school) => {
    console.log(`Relatórios da escola "${school.name}" em desenvolvimento`);
  };

  // Função para salvar configurações globais
  const handleSettingsUpdated = (settings) => {
    // Aqui você salvaria as configurações globais
    console.log('Configurações globais atualizadas:', settings);
  };

  const totalStats = schools.reduce((acc, school) => ({
    totalSchools: schools.length,
    activeSchools: schools.filter(s => s.status === 'active').length,
    totalStudents: acc.totalStudents + school.studentsCount,
    totalTeachers: acc.totalTeachers + school.teachersCount
  }), { totalStudents: 0, totalTeachers: 0 });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
              <School className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Bem-vindo, Administrador Sistema
          </h1>
          <p className="text-gray-600">
            Selecione uma escola para gerenciar ou crie uma nova
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-center gap-4 mb-8">
          <Button 
            className="flex items-center gap-2"
            onClick={() => setShowCreateModal(true)}
          >
            <Plus className="w-4 h-4" />
            Nova Escola
          </Button>
          <Button 
            variant="outline" 
            className="flex items-center gap-2"
            onClick={() => setShowSettingsModal(true)}
          >
            <Settings className="w-4 h-4" />
            Configurações Globais
          </Button>
        </div>

        {/* Schools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {schools.map((school) => (
            <SchoolCard
              key={school.id}
              school={school}
              onEdit={handleEditSchool}
              onDelete={handleDeleteSchool}
              onSelect={handleSchoolClick}
              onToggleStatus={handleToggleStatus}
              onViewReports={handleViewReports}
            />
          ))}
        </div>

        {/* Access Button */}
        {selectedSchool && (
          <div className="text-center mb-8">
            <Button 
              onClick={handleAccessSchool}
              size="lg"
              className="px-8 py-3"
            >
              Acessar Escola
            </Button>
          </div>
        )}

        {/* System Summary */}
        <Card className="bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Resumo do Sistema
            </h2>
            <p className="text-gray-600 mb-4">
              Estatísticas gerais de todas as escolas
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-3xl font-bold text-blue-600 mb-1">
                  {totalStats.totalSchools}
                </div>
                <div className="text-sm text-gray-600">Escolas Cadastradas</div>
              </div>
              
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-3xl font-bold text-green-600 mb-1">
                  {totalStats.activeSchools}
                </div>
                <div className="text-sm text-gray-600">Escolas Ativas</div>
              </div>
              
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-3xl font-bold text-purple-600 mb-1">
                  {totalStats.totalStudents}
                </div>
                <div className="text-sm text-gray-600">Total de Alunos</div>
              </div>
              
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-3xl font-bold text-orange-600 mb-1">
                  {totalStats.totalTeachers}
                </div>
                <div className="text-sm text-gray-600">Total de Professores</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Modals */}
      <CreateSchoolModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSchoolCreated={handleSchoolCreated}
      />

      <EditSchoolModal
        isOpen={showEditModal}
        onClose={() => {
          setShowEditModal(false);
          setSchoolToEdit(null);
        }}
        school={schoolToEdit}
        onSchoolUpdated={handleSchoolUpdated}
      />

      <GlobalSettingsModal
        isOpen={showSettingsModal}
        onClose={() => setShowSettingsModal(false)}
        onSettingsUpdated={handleSettingsUpdated}
      />
    </div>
  );
};

export default SchoolSelector;

