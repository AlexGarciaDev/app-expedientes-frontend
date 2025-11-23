import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Button } from 'primereact/button';
import { useAuth } from '../context/AuthContext';

export default function MainLayout() {
  const { usuario, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const go = (path: string) => {
    navigate(path);
  };

  const isActive = (path: string) => {
    return location.pathname.startsWith(path);
  };

  return (
    <div className="main-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h3>DICRI</h3>
          <span className="sidebar-user">
            {usuario?.NombreCompleto ?? usuario?.Usuario}
          </span>
        </div>

        <nav className="sidebar-menu">
          <button
            className={`sidebar-item ${isActive('/dashboard') ? 'active' : ''}`}
            onClick={() => go('/dashboard')}
          >
            <i className="pi pi-home mr-2" />
            <span>Dashboard</span>
          </button>

          <button
            className={`sidebar-item ${
              isActive('/expedientes') ? 'active' : ''
            }`}
            onClick={() => go('/expedientes')}
          >
            <i className="pi pi-folder mr-2" />
            <span>Expedientes</span>
          </button>

          <button
            className={`sidebar-item ${
              isActive('/reportes/expedientes') ? 'active' : ''
            }`}
            onClick={() => navigate('/reportes/expedientes')}
          >
            <i className="pi pi-file-export mr-2" />
            <span>Reportes</span>
          </button>

        </nav>

        <div className="sidebar-footer">
          <Button
            label="Salir"
            icon="pi pi-sign-out"
            className="p-button-text p-button-danger w-full"
            onClick={() => {
              logout();
              navigate('/login');
            }}
          />
        </div>
      </aside>

      
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}
