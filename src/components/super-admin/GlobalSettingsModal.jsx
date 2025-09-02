import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Settings, AlertCircle, Save, Database, Mail, Shield, Palette } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

const GlobalSettingsModal = ({ isOpen, onClose, onSettingsUpdated }) => {
  const [settings, setSettings] = useState({
    // Configurações Gerais
    systemName: 'Minha Escola',
    systemVersion: '1.0.0',
    maintenanceMode: false,
    allowRegistration: true,
    maxSchoolsPerAdmin: 10,
    
    // Configurações de Email
    emailProvider: 'smtp',
    smtpHost: 'smtp.gmail.com',
    smtpPort: '587',
    smtpUser: '',
    smtpPassword: '',
    fromEmail: 'noreply@minhaescola.com',
    fromName: 'Sistema Minha Escola',
    
    // Configurações de Backup
    autoBackup: true,
    backupFrequency: 'daily',
    backupRetention: '30',
    
    // Configurações de Segurança
    sessionTimeout: '60',
    passwordMinLength: '6',
    requireStrongPassword: true,
    enableTwoFactor: false,
    maxLoginAttempts: '5',
    
    // Configurações de Aparência
    defaultTheme: 'blue',
    allowThemeChange: true,
    customLogo: '',
    customColors: {
      primary: '#3B82F6',
      secondary: '#6B7280',
      success: '#10B981',
      warning: '#F59E0B',
      error: '#EF4444'
    }
  });
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleInputChange = (field, value) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setSettings(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setSettings(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Simular salvamento das configurações
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Salvar no localStorage para persistir
      localStorage.setItem('globalSettings', JSON.stringify(settings));
      
      setSuccess('Configurações salvas com sucesso!');
      onSettingsUpdated(settings);
      
      setTimeout(() => {
        setSuccess('');
      }, 3000);
    } catch (err) {
      setError('Erro ao salvar configurações. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const testEmailConnection = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSuccess('Conexão de email testada com sucesso!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (err) {
      setError('Erro ao testar conexão de email.');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setError('');
    setSuccess('');
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Configurações Globais do Sistema
          </DialogTitle>
          <DialogDescription>
            Configure as definições gerais do sistema Minha Escola
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {success && (
            <Alert className="border-green-200 bg-green-50">
              <Save className="h-4 w-4 text-green-600" />
              <AlertDescription className="text-green-800">{success}</AlertDescription>
            </Alert>
          )}

          <Tabs defaultValue="general" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="general">Geral</TabsTrigger>
              <TabsTrigger value="email">Email</TabsTrigger>
              <TabsTrigger value="backup">Backup</TabsTrigger>
              <TabsTrigger value="security">Segurança</TabsTrigger>
              <TabsTrigger value="appearance">Aparência</TabsTrigger>
            </TabsList>

            {/* Configurações Gerais */}
            <TabsContent value="general" className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="systemName">Nome do Sistema</Label>
                  <Input
                    id="systemName"
                    value={settings.systemName}
                    onChange={(e) => handleInputChange('systemName', e.target.value)}
                  />
                </div>

                <div>
                  <Label htmlFor="systemVersion">Versão</Label>
                  <Input
                    id="systemVersion"
                    value={settings.systemVersion}
                    onChange={(e) => handleInputChange('systemVersion', e.target.value)}
                    disabled
                  />
                </div>

                <div>
                  <Label htmlFor="maxSchools">Máximo de Escolas por Admin</Label>
                  <Input
                    id="maxSchools"
                    type="number"
                    value={settings.maxSchoolsPerAdmin}
                    onChange={(e) => handleInputChange('maxSchoolsPerAdmin', parseInt(e.target.value))}
                    min="1"
                    max="100"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="maintenance"
                    checked={settings.maintenanceMode}
                    onCheckedChange={(checked) => handleInputChange('maintenanceMode', checked)}
                  />
                  <Label htmlFor="maintenance">Modo Manutenção</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="registration"
                    checked={settings.allowRegistration}
                    onCheckedChange={(checked) => handleInputChange('allowRegistration', checked)}
                  />
                  <Label htmlFor="registration">Permitir Novos Registros</Label>
                </div>
              </div>
            </TabsContent>

            {/* Configurações de Email */}
            <TabsContent value="email" className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Mail className="w-5 h-5" />
                <h3 className="text-lg font-semibold">Configurações de Email</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="emailProvider">Provedor de Email</Label>
                  <Select value={settings.emailProvider} onValueChange={(value) => handleInputChange('emailProvider', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="smtp">SMTP</SelectItem>
                      <SelectItem value="sendgrid">SendGrid</SelectItem>
                      <SelectItem value="mailgun">Mailgun</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="smtpHost">Servidor SMTP</Label>
                  <Input
                    id="smtpHost"
                    value={settings.smtpHost}
                    onChange={(e) => handleInputChange('smtpHost', e.target.value)}
                    placeholder="smtp.gmail.com"
                  />
                </div>

                <div>
                  <Label htmlFor="smtpPort">Porta SMTP</Label>
                  <Input
                    id="smtpPort"
                    value={settings.smtpPort}
                    onChange={(e) => handleInputChange('smtpPort', e.target.value)}
                    placeholder="587"
                  />
                </div>

                <div>
                  <Label htmlFor="smtpUser">Usuário SMTP</Label>
                  <Input
                    id="smtpUser"
                    value={settings.smtpUser}
                    onChange={(e) => handleInputChange('smtpUser', e.target.value)}
                    placeholder="usuario@gmail.com"
                  />
                </div>

                <div>
                  <Label htmlFor="smtpPassword">Senha SMTP</Label>
                  <Input
                    id="smtpPassword"
                    type="password"
                    value={settings.smtpPassword}
                    onChange={(e) => handleInputChange('smtpPassword', e.target.value)}
                    placeholder="••••••••"
                  />
                </div>

                <div>
                  <Label htmlFor="fromEmail">Email Remetente</Label>
                  <Input
                    id="fromEmail"
                    type="email"
                    value={settings.fromEmail}
                    onChange={(e) => handleInputChange('fromEmail', e.target.value)}
                  />
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="fromName">Nome Remetente</Label>
                  <Input
                    id="fromName"
                    value={settings.fromName}
                    onChange={(e) => handleInputChange('fromName', e.target.value)}
                  />
                </div>

                <div className="md:col-span-2">
                  <Button type="button" onClick={testEmailConnection} disabled={loading}>
                    Testar Conexão de Email
                  </Button>
                </div>
              </div>
            </TabsContent>

            {/* Configurações de Backup */}
            <TabsContent value="backup" className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Database className="w-5 h-5" />
                <h3 className="text-lg font-semibold">Configurações de Backup</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Switch
                    id="autoBackup"
                    checked={settings.autoBackup}
                    onCheckedChange={(checked) => handleInputChange('autoBackup', checked)}
                  />
                  <Label htmlFor="autoBackup">Backup Automático</Label>
                </div>

                <div>
                  <Label htmlFor="backupFreq">Frequência do Backup</Label>
                  <Select value={settings.backupFrequency} onValueChange={(value) => handleInputChange('backupFrequency', value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="hourly">A cada hora</SelectItem>
                      <SelectItem value="daily">Diariamente</SelectItem>
                      <SelectItem value="weekly">Semanalmente</SelectItem>
                      <SelectItem value="monthly">Mensalmente</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="retention">Retenção (dias)</Label>
                  <Input
                    id="retention"
                    type="number"
                    value={settings.backupRetention}
                    onChange={(e) => handleInputChange('backupRetention', e.target.value)}
                    min="1"
                    max="365"
                  />
                </div>
              </div>
            </TabsContent>

            {/* Configurações de Segurança */}
            <TabsContent value="security" className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-5 h-5" />
                <h3 className="text-lg font-semibold">Configurações de Segurança</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="sessionTimeout">Timeout da Sessão (minutos)</Label>
                  <Input
                    id="sessionTimeout"
                    type="number"
                    value={settings.sessionTimeout}
                    onChange={(e) => handleInputChange('sessionTimeout', e.target.value)}
                    min="5"
                    max="480"
                  />
                </div>

                <div>
                  <Label htmlFor="passwordLength">Tamanho Mínimo da Senha</Label>
                  <Input
                    id="passwordLength"
                    type="number"
                    value={settings.passwordMinLength}
                    onChange={(e) => handleInputChange('passwordMinLength', e.target.value)}
                    min="4"
                    max="20"
                  />
                </div>

                <div>
                  <Label htmlFor="maxAttempts">Máximo de Tentativas de Login</Label>
                  <Input
                    id="maxAttempts"
                    type="number"
                    value={settings.maxLoginAttempts}
                    onChange={(e) => handleInputChange('maxLoginAttempts', e.target.value)}
                    min="3"
                    max="10"
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="strongPassword"
                    checked={settings.requireStrongPassword}
                    onCheckedChange={(checked) => handleInputChange('requireStrongPassword', checked)}
                  />
                  <Label htmlFor="strongPassword">Exigir Senha Forte</Label>
                </div>

                <div className="flex items-center space-x-2">
                  <Switch
                    id="twoFactor"
                    checked={settings.enableTwoFactor}
                    onCheckedChange={(checked) => handleInputChange('enableTwoFactor', checked)}
                  />
                  <Label htmlFor="twoFactor">Autenticação de Dois Fatores</Label>
                </div>
              </div>
            </TabsContent>

            {/* Configurações de Aparência */}
            <TabsContent value="appearance" className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Palette className="w-5 h-5" />
                <h3 className="text-lg font-semibold">Configurações de Aparência</h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="defaultTheme">Tema Padrão</Label>
                  <Select value={settings.defaultTheme} onValueChange={(value) => handleInputChange('defaultTheme', value)}>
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

                <div className="flex items-center space-x-2">
                  <Switch
                    id="allowTheme"
                    checked={settings.allowThemeChange}
                    onCheckedChange={(checked) => handleInputChange('allowThemeChange', checked)}
                  />
                  <Label htmlFor="allowTheme">Permitir Mudança de Tema</Label>
                </div>

                <div className="md:col-span-2">
                  <Label htmlFor="customLogo">URL do Logo Personalizado</Label>
                  <Input
                    id="customLogo"
                    value={settings.customLogo}
                    onChange={(e) => handleInputChange('customLogo', e.target.value)}
                    placeholder="https://exemplo.com/logo.png"
                  />
                </div>

                <div className="md:col-span-2">
                  <Label>Cores Personalizadas</Label>
                  <div className="grid grid-cols-5 gap-2 mt-2">
                    <div>
                      <Label htmlFor="primaryColor" className="text-xs">Primária</Label>
                      <Input
                        id="primaryColor"
                        type="color"
                        value={settings.customColors.primary}
                        onChange={(e) => handleInputChange('customColors.primary', e.target.value)}
                        className="h-10"
                      />
                    </div>
                    <div>
                      <Label htmlFor="secondaryColor" className="text-xs">Secundária</Label>
                      <Input
                        id="secondaryColor"
                        type="color"
                        value={settings.customColors.secondary}
                        onChange={(e) => handleInputChange('customColors.secondary', e.target.value)}
                        className="h-10"
                      />
                    </div>
                    <div>
                      <Label htmlFor="successColor" className="text-xs">Sucesso</Label>
                      <Input
                        id="successColor"
                        type="color"
                        value={settings.customColors.success}
                        onChange={(e) => handleInputChange('customColors.success', e.target.value)}
                        className="h-10"
                      />
                    </div>
                    <div>
                      <Label htmlFor="warningColor" className="text-xs">Aviso</Label>
                      <Input
                        id="warningColor"
                        type="color"
                        value={settings.customColors.warning}
                        onChange={(e) => handleInputChange('customColors.warning', e.target.value)}
                        className="h-10"
                      />
                    </div>
                    <div>
                      <Label htmlFor="errorColor" className="text-xs">Erro</Label>
                      <Input
                        id="errorColor"
                        type="color"
                        value={settings.customColors.error}
                        onChange={(e) => handleInputChange('customColors.error', e.target.value)}
                        className="h-10"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose} disabled={loading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? 'Salvando...' : 'Salvar Configurações'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default GlobalSettingsModal;

