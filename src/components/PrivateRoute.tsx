import { type ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

interface Props {
  children: ReactNode;
}

export default function PrivateRoute({ children }: Props) {
  const { token, loadingAuth } = useAuth();

  if (loadingAuth) {
    return (
      <div
        className="flex justify-content-center align-items-center"
        style={{ minHeight: '100vh' }}
      >
        <i className="pi pi-spin pi-spinner" style={{ fontSize: '2rem' }} />
      </div>
    );
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
