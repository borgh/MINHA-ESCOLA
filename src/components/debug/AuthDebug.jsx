import React from 'react';
import { useAuth } from '../../context/AuthContext';

const AuthDebug = () => {
  const auth = useAuth();

  return (
    <div className="p-4 bg-yellow-100 border border-yellow-400 rounded">
      <h3 className="font-bold">Auth Debug Info:</h3>
      <pre className="text-sm mt-2">
        {JSON.stringify({
          isAuthenticated: auth.isAuthenticated,
          user: auth.user,
          currentSchool: auth.currentSchool,
          loading: auth.loading,
          needsSchoolSelection: auth.needsSchoolSelection
        }, null, 2)}
      </pre>
    </div>
  );
};

export default AuthDebug;

