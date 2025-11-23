import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Button } from 'primereact/button';
import { Card } from 'primereact/card';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';
import type { LoginApiResponse } from '../types/auth';

export default function LoginPage() {
  const [usuario, setUsuario] = useState('');
  const [password, setPassword] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setCargando(true);

    try {
      const resp = await api.post<LoginApiResponse>('/auth/login', {
        usuario,
        password,
      });

      if (resp.data.success && resp.data.data) {
        const { token, usuario: usuarioDb } = resp.data.data;
        login(token, usuarioDb);
        navigate('/dashboard');
      } else {
        setError(resp.data.message || 'Error al iniciar sesión');
      }
    } catch (err: any) {
      const msg =
        err?.response?.data?.message ??
        err.message ??
        'Error de conexión con el servidor';
      setError(msg);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="login-page">
      <Card title="Inicio de sesión" className="login-card">
        <form onSubmit={handleSubmit} className="p-fluid">
          <div className="field mb-3">
            <label htmlFor="usuario" className="block mb-1">
              Usuario
            </label>
            <InputText
              id="usuario"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
              autoComplete="username"
            />
          </div>

          <div className="field mb-3">
            <label htmlFor="password" className="block mb-1">
              Contraseña
            </label>
            <Password
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              toggleMask
              feedback={false}
              inputClassName="w-full"
            />
          </div>

          {error && (
            <div className="p-error mb-3" style={{ fontSize: '0.9rem' }}>
              {error}
            </div>
          )}

          <Button
            type="submit"
            label={cargando ? 'Ingresando...' : 'Ingresar'}
            icon="pi pi-sign-in"
            disabled={cargando}
          />
        </form>
      </Card>
    </div>
  );
}
