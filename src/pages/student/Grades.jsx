import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

const MinhasNotas = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Minhas Notas</h1>
        <p className="text-gray-600">Suas notas e boletim</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Minhas Notas</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Funcionalidade em desenvolvimento...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default MinhasNotas;