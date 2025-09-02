import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { AlertCircle, Eye, EyeOff, School } from 'lucide-react';
import { Alert, AlertDescription } from '@/components/ui/alert';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showDemoCredentials, setShowDemoCredentials] = useState(false);

  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const result = await login(email, password);
    
    if (!result.success) {
      setError(result.error);
    }
    
    setLoading(false);
  };

  const demoCredentials = [
    { role: 'Super Administrador', email: 'admin@sistema.com', password: 'admin123' },
    { role: 'Admin Escola ABC', email: 'admin@escolaabc.edu.br', password: 'admin123' },
    { role: 'Professor João', email: 'prof.joao@escolaabc.edu.br', password: 'prof123' },
    { role: 'Pai João', email: 'joao.pai@email.com', password: 'pai123' },
    { role: 'Aluno Pedro', email: 'pedro.aluno@email.com', password: 'aluno123' }
  ];

  const fillCredentials = (demoEmail, demoPassword) => {
    setEmail(demoEmail);
    setPassword(demoPassword);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Logo e Título */}
        <div className="text-center space-y-4">
          <div className="mx-auto w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center">
            <School className="w-10 h-10 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Minha Escola</h1>
            <p className="text-gray-600 mt-2">Sistema de Gestão Escolar</p>
          </div>
        </div>

        {/* Formulário de Login */}
        <Card>
          <CardHeader>
            <CardTitle>Fazer Login</CardTitle>
            <CardDescription>
              Entre com suas credenciais para acessar o sistema
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="seu@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <div className="relative">
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Sua senha"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? 'Entrando...' : 'Entrar'}
              </Button>

              <div className="text-center">
                <Button
                  type="button"
                  variant="link"
                  className="text-sm text-blue-600 hover:text-blue-800"
                  onClick={() => alert('Funcionalidade de recuperação de senha em desenvolvimento')}
                >
                  Esqueceu a senha?
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Credenciais de Demonstração */}
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Demonstração</CardTitle>
            <CardDescription className="text-xs">
              Use as credenciais abaixo para testar diferentes perfis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="w-full mb-3"
              onClick={() => setShowDemoCredentials(!showDemoCredentials)}
            >
              {showDemoCredentials ? 'Ocultar' : 'Mostrar'} Credenciais de Teste
            </Button>
            
            {showDemoCredentials && (
              <div className="space-y-2">
                {demoCredentials.map((cred, index) => (
                  <div key={index} className="p-2 bg-gray-50 rounded text-xs">
                    <div className="font-medium text-gray-700">{cred.role}</div>
                    <div className="flex items-center justify-between mt-1">
                      <div>
                        <div className="text-gray-600">{cred.email}</div>
                        <div className="text-gray-600">{cred.password}</div>
                      </div>
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="text-xs h-6 px-2"
                        onClick={() => fillCredentials(cred.email, cred.password)}
                      >
                        Usar
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Rodapé */}
        <div className="text-center text-sm text-gray-500">
          <p>© 2025 Minha Escola - Sistema de Gestão Escolar</p>
        </div>
      </div>
    </div>
  );
};

export default Login;

