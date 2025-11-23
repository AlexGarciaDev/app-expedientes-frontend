import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode
} from 'react';

import type { Usuario } from '../types/auth';

interface AuthContextValue {
  usuario: Usuario | null;
  token: string | null;
  login: (token: string, usuario: Usuario) => void;
  logout: () => void;
  loadingAuth: boolean;              // <-- NUEVO
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [usuario, setUsuario] = useState<Usuario | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);  // <-- NUEVO

  useEffect(() => {
    try {
      const storedToken = localStorage.getItem('token');
      const storedUsuario = localStorage.getItem('usuario');

      if (storedToken && storedUsuario) {
        setToken(storedToken);
        try {
          setUsuario(JSON.parse(storedUsuario));
        } catch {
          setUsuario(null);
        }
      }
    } finally {
      setLoadingAuth(false);
    }
  }, []);

  const login = (nuevoToken: string, datosUsuario: Usuario) => {
    setToken(nuevoToken);
    setUsuario(datosUsuario);
    localStorage.setItem('token', nuevoToken);
    localStorage.setItem('usuario', JSON.stringify(datosUsuario));
  };

  const logout = () => {
    setToken(null);
    setUsuario(null);
    localStorage.removeItem('token');
    localStorage.removeItem('usuario');
  };

  const value: AuthContextValue = { usuario, token, login, logout, loadingAuth };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return ctx;
}
