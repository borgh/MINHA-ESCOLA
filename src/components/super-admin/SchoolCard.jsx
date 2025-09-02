import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle 
} from '@/components/ui/alert-dialog';
import { 
  Users, 
  GraduationCap, 
  UserCheck, 
  Phone, 
  Mail, 
  Calendar,
  MoreVertical,
  Edit,
  Trash2,
  Eye,
  Power,
  PowerOff,
  BarChart3
} from 'lucide-react';

const SchoolCard = ({ school, onEdit, onDelete, onSelect, onToggleStatus, onViewReports }) => {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      onDelete(school.id);
      setShowDeleteDialog(false);
    } catch (error) {
      console.error('Erro ao excluir escola:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      onToggleStatus(school.id, school.status === 'active' ? 'inactive' : 'active');
    } catch (error) {
      console.error('Erro ao alterar status:', error);
    } finally {
      setLoading(false);
    }
  };

  const isActive = school.status === 'active';

  return (
    <>
      <Card className={`relative transition-all duration-200 hover:shadow-lg ${
        isActive ? 'border-green-200 bg-white' : 'border-red-200 bg-gray-50'
      }`}>
        <CardContent className="p-6">
          {/* Header com nome e status */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">
                {school.name}
              </h3>
              <p className="text-sm text-gray-600 mb-2">
                {school.address}
              </p>
              <Badge 
                variant={isActive ? "default" : "secondary"}
                className={isActive ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}
              >
                {isActive ? 'Ativa' : 'Inativa'}
              </Badge>
            </div>

            {/* Menu de ações */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48">
                <DropdownMenuItem onClick={() => onSelect(school)}>
                  <Eye className="mr-2 h-4 w-4" />
                  Acessar Escola
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onEdit(school)}>
                  <Edit className="mr-2 h-4 w-4" />
                  Editar Dados
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => onViewReports(school)}>
                  <BarChart3 className="mr-2 h-4 w-4" />
                  Ver Relatórios
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleToggleStatus} disabled={loading}>
                  {isActive ? (
                    <>
                      <PowerOff className="mr-2 h-4 w-4" />
                      Desativar Escola
                    </>
                  ) : (
                    <>
                      <Power className="mr-2 h-4 w-4" />
                      Ativar Escola
                    </>
                  )}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={() => setShowDeleteDialog(true)}
                  className="text-red-600 focus:text-red-600"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Excluir Escola
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Estatísticas */}
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="flex items-center justify-center mb-1">
                <Users className="w-4 h-4 text-blue-500 mr-1" />
                <span className="text-2xl font-bold text-blue-600">
                  {school.studentsCount || 0}
                </span>
              </div>
              <p className="text-xs text-gray-600">Alunos</p>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center mb-1">
                <GraduationCap className="w-4 h-4 text-green-500 mr-1" />
                <span className="text-2xl font-bold text-green-600">
                  {school.teachersCount || 0}
                </span>
              </div>
              <p className="text-xs text-gray-600">Professores</p>
            </div>

            <div className="text-center">
              <div className="flex items-center justify-center mb-1">
                <UserCheck className="w-4 h-4 text-purple-500 mr-1" />
                <span className="text-2xl font-bold text-purple-600">
                  {school.parentsCount || 0}
                </span>
              </div>
              <p className="text-xs text-gray-600">Pais</p>
            </div>
          </div>

          {/* Informações de contato */}
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex items-center">
              <Phone className="w-4 h-4 mr-2" />
              <span>{school.phone}</span>
            </div>
            <div className="flex items-center">
              <Mail className="w-4 h-4 mr-2" />
              <span className="truncate">{school.email}</span>
            </div>
            <div className="flex items-center">
              <Calendar className="w-4 h-4 mr-2" />
              <span>Criada em {school.createdAt}</span>
            </div>
          </div>

          {/* Botão de acesso rápido */}
          {isActive && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <Button 
                onClick={() => onSelect(school)} 
                className="w-full"
                size="sm"
              >
                Acessar Escola
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dialog de confirmação de exclusão */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmar Exclusão</AlertDialogTitle>
            <AlertDialogDescription>
              Tem certeza que deseja excluir a escola <strong>{school.name}</strong>?
              <br /><br />
              Esta ação é irreversível e todos os dados da escola serão permanentemente removidos, incluindo:
              <br />
              • {school.studentsCount || 0} alunos
              <br />
              • {school.teachersCount || 0} professores
              <br />
              • {school.parentsCount || 0} pais/responsáveis
              <br />
              • Todos os comunicados e registros
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={loading}>
              Cancelar
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDelete}
              disabled={loading}
              className="bg-red-600 hover:bg-red-700"
            >
              {loading ? 'Excluindo...' : 'Excluir Escola'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
};

export default SchoolCard;

