import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { schools } from '../../data/mockData';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { School, Users, GraduationCap, UserCheck, Plus, Settings } from 'lucide-react';

const SchoolSelector = () => {
  const { selectSchool, user } = useAuth();
  const [selectedSchoolId, setSelectedSchoolId] = useState('');

  const handleSelectSchool = () => {
    const school = schools.find(s => s.id === selectedSchoolId);
    if (school) {
      selectSchool(school);
    }
  };

  const getStatusColor = (status) => {
    return status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800';
  };

  const getStatusText = (status) => {
    return status === 'active' ? 'Ativa' : 'Inativa';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mx-auto w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mb-4">
            <School className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Bem-vindo, {user?.profile?.name}
          </h1>
          <p className="text-gray-600">
            Selecione uma escola para gerenciar ou crie uma nova
          </p>
        </div>

        {/* Ações Rápidas */}
        <div className="flex justify-center gap-4 mb-8">
          <Button 
            onClick={() => alert('Funcionalidade de criar escola em desenvolvimento')}
            className="flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Nova Escola
          </Button>
          <Button 
            variant="outline"
            onClick={() => alert('Funcionalidade de configurações globais em desenvolvimento')}
            className="flex items-center gap-2"
          >
            <Settings className="w-4 h-4" />
            Configurações Globais
          </Button>
        </div>

        {/* Lista de Escolas */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {schools.map((school) => (
            <Card 
              key={school.id} 
              className={`cursor-pointer transition-all hover:shadow-lg ${
                selectedSchoolId === school.id ? 'ring-2 ring-blue-500 shadow-lg' : ''
              }`}
              onClick={() => setSelectedSchoolId(school.id)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg mb-2">{school.name}</CardTitle>
                    <CardDescription className="text-sm">
                      {school.address}
                    </CardDescription>
                  </div>
                  <Badge className={getStatusColor(school.status)}>
                    {getStatusText(school.status)}
                  </Badge>
                </div>
              </CardHeader>
              
              <CardContent>
                <div className="space-y-3">
                  {/* Estatísticas */}
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2 bg-blue-50 rounded">
                      <GraduationCap className="w-4 h-4 text-blue-600 mx-auto mb-1" />
                      <div className="text-sm font-medium text-blue-900">{school.studentsCount}</div>
                      <div className="text-xs text-blue-600">Alunos</div>
                    </div>
                    <div className="p-2 bg-green-50 rounded">
                      <UserCheck className="w-4 h-4 text-green-600 mx-auto mb-1" />
                      <div className="text-sm font-medium text-green-900">{school.teachersCount}</div>
                      <div className="text-xs text-green-600">Professores</div>
                    </div>
                    <div className="p-2 bg-purple-50 rounded">
                      <Users className="w-4 h-4 text-purple-600 mx-auto mb-1" />
                      <div className="text-sm font-medium text-purple-900">{school.parentsCount}</div>
                      <div className="text-xs text-purple-600">Pais</div>
                    </div>
                  </div>

                  {/* Informações de Contato */}
                  <div className="text-xs text-gray-600 space-y-1">
                    <div>📞 {school.phone}</div>
                    <div>✉️ {school.email}</div>
                    <div>📅 Criada em {new Date(school.createdAt).toLocaleDateString('pt-BR')}</div>
                  </div>

                  {/* Botão de Ação */}
                  {selectedSchoolId === school.id && (
                    <Button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleSelectSchool();
                      }}
                      className="w-full mt-3"
                      disabled={school.status !== 'active'}
                    >
                      {school.status === 'active' ? 'Acessar Escola' : 'Escola Inativa'}
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Estatísticas Gerais */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Resumo do Sistema</CardTitle>
            <CardDescription>Estatísticas gerais de todas as escolas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-4 bg-blue-50 rounded-lg">
                <div className="text-2xl font-bold text-blue-900">
                  {schools.length}
                </div>
                <div className="text-sm text-blue-600">Escolas Cadastradas</div>
              </div>
              <div className="text-center p-4 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-900">
                  {schools.filter(s => s.status === 'active').length}
                </div>
                <div className="text-sm text-green-600">Escolas Ativas</div>
              </div>
              <div className="text-center p-4 bg-purple-50 rounded-lg">
                <div className="text-2xl font-bold text-purple-900">
                  {schools.reduce((total, school) => total + school.studentsCount, 0)}
                </div>
                <div className="text-sm text-purple-600">Total de Alunos</div>
              </div>
              <div className="text-center p-4 bg-orange-50 rounded-lg">
                <div className="text-2xl font-bold text-orange-900">
                  {schools.reduce((total, school) => total + school.teachersCount, 0)}
                </div>
                <div className="text-sm text-orange-600">Total de Professores</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Rodapé */}
        <div className="text-center mt-8 text-sm text-gray-500">
          <p>© 2025 Minha Escola - Sistema de Gestão Escolar</p>
        </div>
      </div>
    </div>
  );
};

export default SchoolSelector;

