import { Navigate } from 'react-router-dom';
import { getAuth, Role } from '../../auth';

export default function RequireRole({
  allow,
  children,
}: {
  allow: Role[];
  children: JSX.Element;
}) {
  const { role } = getAuth();
  return allow.includes(role) ? children : <Navigate to="/403" replace />;
}
