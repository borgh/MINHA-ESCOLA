import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

const SuperAdminSchools = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Gestão de Escolas</h1>
        <p className="text-gray-600">Gerencie todas as escolas do sistema</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Lista de Escolas</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Funcionalidade em desenvolvimento...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default SuperAdminSchools;

