import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

const GestãodeAlunos = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Gestão de Alunos</h1>
        <p className="text-gray-600">Gerencie os alunos da escola</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Gestão de Alunos</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Funcionalidade em desenvolvimento...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default GestãodeAlunos;