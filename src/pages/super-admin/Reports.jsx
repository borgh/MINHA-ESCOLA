import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

const RelatóriosGlobais = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Relatórios Globais</h1>
        <p className="text-gray-600">Relatórios consolidados do sistema</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Relatórios Globais</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Funcionalidade em desenvolvimento...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default RelatóriosGlobais;