import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

const DashboarddoAluno = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard do Aluno</h1>
        <p className="text-gray-600">Sua área estudantil</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Dashboard do Aluno</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Funcionalidade em desenvolvimento...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboarddoAluno;