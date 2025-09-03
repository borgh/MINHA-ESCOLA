import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

const CalendárioEscolar = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Calendário Escolar</h1>
        <p className="text-gray-600">Gerencie o calendário da escola</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Calendário Escolar</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Funcionalidade em desenvolvimento...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default CalendárioEscolar;