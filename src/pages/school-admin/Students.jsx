import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../../components/ui/alert-dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../../components/ui/dropdown-menu';
import { 
  Plus, Search, MoreHorizontal, Edit, Trash2, ArrowLeft,
  GraduationCap, Mail, Phone, Calendar, User, MapPin
} from 'lucide-react';

const Students = ({ onBack }) => {
  const [students, setStudents] = useState([
    {
      id: 1,
      name: 'Ana Silva Santos',
      email: 'ana.silva@email.com',
      phone: '(11) 99999-1111',
      parentName: 'João Silva Santos',
      parentPhone: '(11) 98888-1111',
      class: '9º A',
      birthDate: '2008-05-15',
      address: 'Rua das Flores, 123',
      status: 'Ativo'
    },
    {
      id: 2,
      name: 'Pedro Oliveira Costa',
      email: 'pedro.oliveira@email.com',
      phone: '(11) 99999-2222',
      parentName: 'Maria Oliveira Costa',
      parentPhone: '(11) 98888-2222',
      class: '8º B',
      birthDate: '2009-03-20',
      address: 'Av. Principal, 456',
      status: 'Ativo'
    },
    {
      id: 3,
      name: 'Carolina Ferreira Lima',
      email: 'carolina.ferreira@email.com',
      phone: '(11) 99999-3333',
      parentName: 'Carlos Ferreira Lima',
      parentPhone: '(11) 98888-3333',
      class: '7º C',
      birthDate: '2010-11-08',
      address: 'Rua da Educação, 789',
      status: 'Inativo'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    parentName: '',
    parentPhone: '',
    class: '',
    birthDate: '',
    address: '',
    status: 'Ativo'
  });

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.class.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.parentName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreate = () => {
    const newStudent = {
      id: Date.now(),
      ...formData
    };
    setStudents([...students, newStudent]);
    setFormData({
      name: '', email: '', phone: '', parentName: '', parentPhone: '',
      class: '', birthDate: '', address: '', status: 'Ativo'
    });
    setIsCreateModalOpen(false);
  };

  const handleEdit = (student) => {
    setSelectedStudent(student);
    setFormData(student);
    setIsEditModalOpen(true);
  };

  const handleUpdate = () => {
    const updatedStudents = students.map(student =>
      student.id === selectedStudent.id ? { ...student, ...formData } : student
    );
    setStudents(updatedStudents);
    setIsEditModalOpen(false);
    setSelectedStudent(null);
    setFormData({
      name: '', email: '', phone: '', parentName: '', parentPhone: '',
      class: '', birthDate: '', address: '', status: 'Ativo'
    });
  };

  const handleDelete = (studentId) => {
    setStudents(students.filter(student => student.id !== studentId));
  };

  const StudentForm = ({ isEdit = false }) => (
    <div className="space-y-4 max-h-96 overflow-y-auto">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Nome Completo *</label>
          <Input
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Nome do aluno"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Email</label>
          <Input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="email@exemplo.com"
          />
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Telefone</label>
          <Input
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="(11) 99999-9999"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Turma *</label>
          <select
            value={formData.class}
            onChange={(e) => setFormData({ ...formData, class: e.target.value })}
            className="w-full p-2 border rounded-md"
          >
            <option value="">Selecione a turma</option>
            <option value="7º A">7º A</option>
            <option value="7º B">7º B</option>
            <option value="8º A">8º A</option>
            <option value="8º B">8º B</option>
            <option value="9º A">9º A</option>
            <option value="9º B">9º B</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Data de Nascimento</label>
          <Input
            type="date"
            value={formData.birthDate}
            onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Status</label>
          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value })}
            className="w-full p-2 border rounded-md"
          >
            <option value="Ativo">Ativo</option>
            <option value="Inativo">Inativo</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium mb-2">Endereço</label>
        <Input
          value={formData.address}
          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          placeholder="Endereço completo"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Nome do Responsável *</label>
          <Input
            value={formData.parentName}
            onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
            placeholder="Nome do responsável"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Telefone do Responsável *</label>
          <Input
            value={formData.parentPhone}
            onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
            placeholder="(11) 99999-9999"
          />
        </div>
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button
          variant="outline"
          onClick={() => {
            setIsCreateModalOpen(false);
            setIsEditModalOpen(false);
            setFormData({
              name: '', email: '', phone: '', parentName: '', parentPhone: '',
              class: '', birthDate: '', address: '', status: 'Ativo'
            });
          }}
        >
          Cancelar
        </Button>
        <Button onClick={isEdit ? handleUpdate : handleCreate}>
          {isEdit ? 'Atualizar' : 'Criar'} Aluno
        </Button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Button variant="ghost" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Alunos</h1>
            <p className="text-gray-600">Gerencie os alunos da escola</p>
          </div>
        </div>
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Novo Aluno
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Cadastrar Novo Aluno</DialogTitle>
            </DialogHeader>
            <StudentForm />
          </DialogContent>
        </Dialog>
      </div>

      {/* Filtros */}
      <Card>
        <CardContent className="p-4">
          <div className="flex space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Buscar alunos..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Alunos */}
      <div className="grid gap-4">
        {filteredStudents.map((student) => (
          <Card key={student.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold text-gray-900">{student.name}</h3>
                      <Badge variant={student.status === 'Ativo' ? 'default' : 'secondary'}>
                        {student.status}
                      </Badge>
                      <Badge variant="outline">{student.class}</Badge>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                      <div className="flex items-center">
                        <Mail className="w-4 h-4 mr-1" />
                        {student.email}
                      </div>
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-1" />
                        {student.phone}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        {new Date(student.birthDate).toLocaleDateString('pt-BR')}
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mt-2">
                      <div className="flex items-center">
                        <User className="w-4 h-4 mr-1" />
                        Responsável: {student.parentName}
                      </div>
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-1" />
                        {student.parentPhone}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {student.address}
                      </div>
                    </div>
                  </div>
                </div>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="sm">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
                    <DropdownMenuItem onClick={() => handleEdit(student)}>
                      <Edit className="w-4 h-4 mr-2" />
                      Editar
                    </DropdownMenuItem>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                          <Trash2 className="w-4 h-4 mr-2" />
                          Excluir
                        </DropdownMenuItem>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Confirmar Exclusão</AlertDialogTitle>
                          <AlertDialogDescription>
                            Tem certeza que deseja excluir o aluno {student.name}? Esta ação não pode ser desfeita.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancelar</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDelete(student.id)}>
                            Excluir
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Modal de Edição */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Editar Aluno</DialogTitle>
          </DialogHeader>
          <StudentForm isEdit={true} />
        </DialogContent>
      </Dialog>

      {/* Estatísticas */}
      <Card>
        <CardHeader>
          <CardTitle>Estatísticas</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="text-2xl font-bold text-blue-600">{students.length}</p>
              <p className="text-sm text-gray-600">Total de Alunos</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-600">
                {students.filter(s => s.status === 'Ativo').length}
              </p>
              <p className="text-sm text-gray-600">Alunos Ativos</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-600">
                {students.filter(s => s.status === 'Inativo').length}
              </p>
              <p className="text-sm text-gray-600">Alunos Inativos</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Students;