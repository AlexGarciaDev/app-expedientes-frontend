import { useEffect, useState, useRef } from 'react';
import { Card } from 'primereact/card';
import { Toast } from 'primereact/toast';
import { Skeleton } from 'primereact/skeleton';
import api from '../api/client';
import { useAuth } from '../context/AuthContext';

interface ResumenEstados {
  CREADO: number;
  EN_REVISION: number;
  APROBADO: number;
  RECHAZADO: number;
}

export default function DashboardPage() {
  const { usuario } = useAuth();
  const toast = useRef<Toast>(null);

  const [resumen, setResumen] = useState<ResumenEstados>({
    CREADO: 0,
    EN_REVISION: 0,
    APROBADO: 0,
    RECHAZADO: 0,
  });

  const [cargando, setCargando] = useState<boolean>(true);

  useEffect(() => {
    const cargarResumen = async () => {
      setCargando(true);
      try {
        const resp = await api.post('/expedientes/resumen-estados');

        if (resp.data?.success && resp.data?.data) {
          setResumen((prev) => ({
            ...prev,
            ...resp.data.data,
          }));
        } else {
          const msg =
            resp.data?.message || 'No fue posible obtener el resumen de expedientes.';
          toast.current?.show({
            severity: 'warn',
            summary: 'Aviso',
            detail: msg,
            life: 3000,
          });
        }
      } catch (err: any) {
        console.error('Error cargando resumen de expedientes:', err);
        const msg =
          err?.response?.data?.message ??
          err.message ??
          'Error de conexión con el servidor.';
        toast.current?.show({
          severity: 'error',
          summary: 'Error',
          detail: msg,
          life: 4000,
        });
      } finally {
        setCargando(false);
      }
    };

    cargarResumen();
  }, []);

  return (
    <div className="p-3">
      <Toast ref={toast} />

      <h2 className="mb-3">Dashboard</h2>
      {usuario && (
        <p className="mb-4">
          Bienvenido, <strong>{usuario.NombreCompleto}</strong>
        </p>
      )}

      <div className="grid">
        {/* Creado / Borrador */}
        <div className="col-12 md:col-3">
          <Card
            title="Creados / Borrador"
            className="shadow-2"
            subTitle="Expedientes en preparación"
          >
            {cargando ? (
              <Skeleton width="50%" height="2rem" />
            ) : (
              <div className="text-4xl font-bold text-blue-600">
                {resumen.CREADO}
              </div>
            )}
          </Card>
        </div>

        {/* En revisión */}
        <div className="col-12 md:col-3">
          <Card
            title="En revisión"
            className="shadow-2"
            subTitle="En proceso de análisis"
          >
            {cargando ? (
              <Skeleton width="50%" height="2rem" />
            ) : (
              <div className="text-4xl font-bold text-orange-500">
                {resumen.EN_REVISION}
              </div>
            )}
          </Card>
        </div>

        {/* Aprobados */}
        <div className="col-12 md:col-3">
          <Card
            title="Aprobados"
            className="shadow-2"
            subTitle="Expedientes aceptados"
          >
            {cargando ? (
              <Skeleton width="50%" height="2rem" />
            ) : (
              <div className="text-4xl font-bold text-green-500">
                {resumen.APROBADO}
              </div>
            )}
          </Card>
        </div>

        {/* Rechazados */}
        <div className="col-12 md:col-3">
          <Card
            title="Rechazados"
            className="shadow-2"
            subTitle="Expedientes rechazados"
          >
            {cargando ? (
              <Skeleton width="50%" height="2rem" />
            ) : (
              <div className="text-4xl font-bold text-red-500">
                {resumen.RECHAZADO}
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
