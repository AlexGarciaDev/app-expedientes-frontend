import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/PrivateRoute';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ExpedientesListPage from './pages/ExpedientesListPage';
import ExpedienteCreatePage from './pages/ExpedienteCreatePage';
import ExpedienteEditPage from './pages/ExpedienteEditPage';
import ReportesExpedientesPage from './pages/ReportesExpedientesPage';
import MainLayout from './layout/MainLayout';

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/login" element={<LoginPage />} />

        {/* Rutas protegidas con layout */}
        <Route
          path="/"
          element={
            <PrivateRoute>
              <MainLayout />
            </PrivateRoute>
          }
        >
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="expedientes" element={<ExpedientesListPage />} />
          <Route path="expedientes/nuevo" element={<ExpedienteCreatePage />} />
          <Route path="expedientes/:idExpediente" element={<ExpedienteEditPage />} />
          <Route path="reportes/expedientes" element={<ReportesExpedientesPage />} />
        </Route>

        {/* Cualquier otra ruta redirige al login */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </AuthProvider>
  );
}

