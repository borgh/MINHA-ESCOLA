import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { AlertCircle, School } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

const CreateSchoolModal = ({ isOpen, onClose, onSchoolCreated }) => {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    email: '',
    adminName: '',
    adminEmail: '',
    adminPhone: '',
    theme: 'blue',
    timezone: 'America/Sao_Paulo'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateForm = () => {
    const requiredFields = ['name', 'address', 'phone', 'email', 'adminName', 'adminEmail'];
    for (let field of requiredFields) {
      if (!formData[field].trim()) {
        setError(`O campo ${getFieldLabel(field)} é obrigatório`);
        return false;
      }
    }

    // Validar email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError('Email da escola inválido');
      return false;
    }
    if (!emailRegex.test(formData.adminEmail)) {
      setError('Email do administrador inválido');
      return false;
    }

    // Validar telefone
    const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
    if (!phoneRegex.test(formData.phone)) {
      setError('Telefone da escola deve estar no formato (11) 1234-5678');
      return false;
    }

    return true;
  };

  const getFieldLabel = (field) => {
    const labels = {
      name: 'Nome da Escola',
      address: 'Endereço',
      phone: 'Telefone',
      email: 'Email da Escola',
      adminName: 'Nome do Administrador',
      adminEmail: 'Email do Administrador',
      adminPhone: 'Telefone do Administrador'
    };
    return labels[field] || field;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!validateForm()) {
      setLoading(false);
      return;
    }

    try {
      // Simular criação da escola
      await new Promise(resolve => setTimeout(resolve, 1500));

      const newSchool = {
        id: `school_${Date.now()}`,
        name: formData.name,
        address: formData.address,
        phone: formData.phone,
        email: formData.email,
        logo: '/assets/school_logos/default.png',
        studentsCount: 0,
        teachersCount: 1, // Administrador conta como professor
        parentsCount: 0,
        status: 'active',
        createdAt: new Date().toISOString().split('T')[0],
        adminId: `admin_${Date.now()}`,
        settings: {
          theme: formData.theme,
          timezone: formData.timezone
        },
        adminData: {
          name: formData.adminName,
          email: formData.adminEmail,
          phone: formData.adminPhone
        }
      };

      onSchoolCreated(newSchool);
      handleClose();
    } catch (err) {
      setError('Erro ao criar escola. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setFormData({
      name: '',
      address: '',
      phone: '',
      email: '',
      adminName: '',
      adminEmail: '',
      adminPhone: '',
      theme: 'blue',
      timezone: 'America/Sao_Paulo'
    });
    setError('');
    onClose();
  };

  const formatPhone = (value) => {
    // Remove tudo que não é número
    const numbers = value.replace(/\D/g, '');
    
    // Aplica a máscara (11) 12345-6789
    if (numbers.length <= 2) {
      return `(${numbers}`;
    } else if (numbers.length <= 6) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
    } else if (numbers.length <= 10) {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 6)}-${numbers.slice(6)}`;
    } else {
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <School className="w-5 h-5" />
            Cadastrar Nova Escola
          </DialogTitle>
          <DialogDescription>
            Preencha os dados da nova escola e do administrador responsável
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {/* Dados da Escola */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Dados da Escola</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <Label htmlFor="name">Nome da Escola *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Ex: Escola Municipal ABC"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <Label htmlFor="address">Endereço Completo *</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Rua, número, bairro, cidade - CEP"
                  required
                  rows={2}
                />
              </div>

              <div>
                <Label htmlFor="phone">Telefone *</Label>
                <Input
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', formatPhone(e.target.value))}
                  placeholder="(11) 1234-5678"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email">Email da Escola *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="contato@escola.edu.br"
                  required
                />
              </div>
            </div>
          </div>

          {/* Dados do Administrador */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Administrador da Escola</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="adminName">Nome Completo *</Label>
                <Input
                  id="adminName"
                  value={formData.adminName}
                  onChange={(e) => handleInputChange('adminName', e.target.value)}
                  placeholder="Nome do administrador"
                  required
                />
              </div>

              <div>
                <Label htmlFor="adminEmail">Email *</Label>
                <Input
                  id="adminEmail"
                  type="email"
                  value={formData.adminEmail}
                  onChange={(e) => handleInputChange('adminEmail', e.target.value)}
                  placeholder="admin@escola.edu.br"
                  required
                />
              </div>

              <div>
                <Label htmlFor="adminPhone">Telefone</Label>
                <Input
                  id="adminPhone"
                  value={formData.adminPhone}
                  onChange={(e) => handleInputChange('adminPhone', formatPhone(e.target.value))}
                  placeholder="(11) 9999-8888"
                />
              </div>
            </div>
          </div>

          {/* Configurações */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-900">Configurações</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="theme">Tema da Escola</Label>
                <Select value={formData.theme} onValueChange={(value) => handleInputChange('theme', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="blue">Azul</SelectItem>
                    <SelectItem value="green">Verde</SelectItem>
                    <SelectItem value="purple">Roxo</SelectItem>
                    <SelectItem value="orange">Laranja</SelectItem>
                    <SelectItem value="red">Vermelho</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="timezone">Fuso Horário</Label>
                <Select value={formData.timezone} onValueChange={(value) => handleInputChange('timezone', value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="America/Sao_Paulo">Brasília (GMT-3)</SelectItem>
                    <SelectItem value="America/Manaus">Manaus (GMT-4)</SelectItem>
                    <SelectItem value="America/Rio_Branco">Rio Branco (GMT-5)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose} disabled={loading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Criando Escola...' : 'Criar Escola'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateSchoolModal;

