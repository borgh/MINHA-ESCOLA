import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Input } from '../../components/ui/input';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../../components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '../../components/ui/alert-dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../../components/ui/dropdown-menu';
import { 
  Plus, Search, MoreHorizontal, Edit, Trash2, 
  Users, Mail, Phone, Calendar, BookOpen
} from 'lucide-react';

const Teachers = () => {
  const [teachers, setTeachers] = useState([
    {
      id: 1,
      name: 'Prof. João Silva',
      email: 'joao.silva@escola.com',
      phone: '(11) 99999-1111',
      subjects: ['Matemática', 'Física'],
      classes: ['9º A', '9º B'],
      status: 'Ativo',
      hireDate: '2020-03-15'
    },
    {
      id: 2,
      name: 'Profa. Maria Santos',
      email: 'maria.santos@escola.com',
      phone: '(11) 99999-2222',
      subjects: ['Português', 'Literatura'],
      classes: ['8º A', '8º B', '8º C'],
      status: 'Ativo',
      hireDate: '2019-08-20'
    },
    {
      id: 3,
      name: 'Prof. Carlos Oliveira',
      email: 'carlos.oliveira@escola.com',
      phone: '(11) 99999-3333',
      subjects: ['História', 'Geografia'],
      classes: ['7º A', '7º B'],
      status: 'Inativo',
      hireDate: '2021-01-10'
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subjects: '',
    classes: '',
    status: 'Ativo'
  });

  const filteredTeachers = teachers.filter(teacher =>
    teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    teacher.subjects.some(subject => subject.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleCreate = () => {
    const newTeacher = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subjects: formData.subjects.split(',').map(s => s.trim()),
      classes: formData.classes.split(',').map(c => c.trim()),
      status: formData.status,
      hireDate: new Date().toISOString().split('T')[0]
    };
    setTeachers([...teachers, newTeacher]);
    setFormData({ name: '', email: '', phone: '', subjects: '', classes: '', status: 'Ativo' });
    setIsCreateModalOpen(false);
  };

  const handleEdit = (teacher) => {
    setSelectedTeacher(teacher);
    setFormData({
      name: teacher.name,
      email: teacher.email,
      phone: teacher.phone,
      subjects: teacher.subjects.join(', '),
      classes: teacher.classes.join(', '),
      status: teacher.status
    });
    setIsEditModalOpen(true);
  };

  const handleUpdate = () => {
    const updatedTeachers = teachers.map(teacher =>
      teacher.id === selectedTeacher.id
        ? {
            ...teacher,
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            subjects: formData.subjects.split(',').map(s => s.trim()),
            classes: formData.classes.split(',').map(c => c.trim()),
            status: formData.status
          }
        : teacher
    );
    setTeachers(updatedTeachers);
    setIsEditModalOpen(false);
    setSelectedTeacher(null);
    setFormData({ name: '', email: '', phone: '', subjects: '', classes: '', status: 'Ativo' });
  };

  const handleDelete = (teacherId) => {
    setTeachers(teachers.filter(teacher => teacher.id !== teacherId));
  };

  const TeacherForm = ({ isEdit = false }) => (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-2">Nome Completo *</label>
        <Input
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="Nome do professor"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">Email *</label>
        <Input
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="email@escola.com"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">Telefone</label>
        <Input
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          placeholder="(11) 99999-9999"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">Disciplinas (separadas por vírgula)</label>
        <Input
          value={formData.subjects}
          onChange={(e) => setFormData({ ...formData, subjects: e.target.value })}
          placeholder="Matemática, Física"
        />
      </div>
      <div>
        <label className="block text-sm font-medium mb-2">Turmas (separadas por vírgula)</label>
        <Input
          value={formData.classes}
          onChange={(e) => setFormData({ ...formData, classes: e.target.value })}
          placeholder="9º A, 9º B"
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
      <div className="flex justify-end space-x-2 pt-4">
        <Button
          variant="outline"
          onClick={() => {
            setIsCreateModalOpen(false);
            setIsEditModalOpen(false);
            setFormData({ name: '', email: '', phone: '', subjects: '', classes: '', status: 'Ativo' });
          }}
        >
          Cancelar
        </Button>
        <Button onClick={isEdit ? handleUpdate : handleCreate}>
          {isEdit ? 'Atualizar' : 'Criar'} Professor
        </Button>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Professores</h1>
          <p className="text-gray-600">Gerencie os professores da escola</p>
        </div>
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Novo Professor
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Cadastrar Novo Professor</DialogTitle>
            </DialogHeader>
            <TeacherForm />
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
                  placeholder="Buscar professores..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Lista de Professores */}
      <div className="grid gap-4">
        {filteredTeachers.map((teacher) => (
          <Card key={teacher.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <h3 className="text-lg font-semibold text-gray-900">{teacher.name}</h3>
                      <Badge variant={teacher.status === 'Ativo' ? 'default' : 'secondary'}>
                        {teacher.status}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mt-1">
                      <div className="flex items-center">
                        <Mail className="w-4 h-4 mr-1" />
                        {teacher.email}
                      </div>
                      <div className="flex items-center">
                        <Phone className="w-4 h-4 mr-1" />
                        {teacher.phone}
                      </div>
                      <div className="flex items-center">
                        <Calendar className="w-4 h-4 mr-1" />
                        Desde {new Date(teacher.hireDate).toLocaleDateString('pt-BR')}
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mt-2">
                      <div className="flex items-center">
                        <BookOpen className="w-4 h-4 mr-1" />
                        Disciplinas: {teacher.subjects.join(', ')}
                      </div>
                      <div>
                        Turmas: {teacher.classes.join(', ')}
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
                    <DropdownMenuItem onClick={() => handleEdit(teacher)}>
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
                            Tem certeza que deseja excluir o professor {teacher.name}? Esta ação não pode ser desfeita.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancelar</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDelete(teacher.id)}>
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
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Editar Professor</DialogTitle>
          </DialogHeader>
          <TeacherForm isEdit={true} />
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
              <p className="text-2xl font-bold text-blue-600">{teachers.length}</p>
              <p className="text-sm text-gray-600">Total de Professores</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-green-600">
                {teachers.filter(t => t.status === 'Ativo').length}
              </p>
              <p className="text-sm text-gray-600">Professores Ativos</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-600">
                {teachers.filter(t => t.status === 'Inativo').length}
              </p>
              <p className="text-sm text-gray-600">Professores Inativos</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Teachers;