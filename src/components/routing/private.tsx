import { ReactElement } from 'react';
import { Navigate } from 'react-router-dom';
import { getAuth } from '../../auth';

export default function Private({ children }: { children: ReactElement }) {
  const { token } = getAuth();
  return token ? children : <Navigate to="/login" replace />;
}
