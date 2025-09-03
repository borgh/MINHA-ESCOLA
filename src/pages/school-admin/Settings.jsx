import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

const ConfiguraçõesdaEscola = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Configurações da Escola</h1>
        <p className="text-gray-600">Configurações específicas da escola</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Configurações da Escola</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Funcionalidade em desenvolvimento...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default ConfiguraçõesdaEscola;