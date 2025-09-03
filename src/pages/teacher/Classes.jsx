import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

const MinhasTurmas = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Minhas Turmas</h1>
        <p className="text-gray-600">Gerencie suas turmas</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Minhas Turmas</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Funcionalidade em desenvolvimento...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default MinhasTurmas;