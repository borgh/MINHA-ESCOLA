import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';

const Auditoria = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Auditoria</h1>
        <p className="text-gray-600">Logs e auditoria do sistema</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Auditoria</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600">Funcionalidade em desenvolvimento...</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Auditoria;