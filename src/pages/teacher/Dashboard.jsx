import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

const DashboarddoProfessor = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Dashboard do Professor</h1>
        <p className="text-gray-600">Visão geral pedagógica</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Dashboard do Professor</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Funcionalidade em desenvolvimento...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default DashboarddoProfessor;