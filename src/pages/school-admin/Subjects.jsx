import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

const GestãodeDisciplinas = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Gestão de Disciplinas</h1>
        <p className="text-gray-600">Gerencie as disciplinas</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Gestão de Disciplinas</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Funcionalidade em desenvolvimento...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default GestãodeDisciplinas;