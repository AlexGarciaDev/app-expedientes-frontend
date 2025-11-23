import { Card } from 'primereact/card';

interface Props {
  pdfUrl: string | null;
}

export const ReportesExpedientesViewer: React.FC<Props> = ({ pdfUrl }) => {
  return (
    <Card title="Vista previa del reporte">
      {!pdfUrl && (
        <p>
          Genere un reporte para visualizar el PDF aquí.
          Use los filtros y presione <strong>Generar PDF</strong>.
        </p>
      )}

      {pdfUrl && (
        <div style={{ height: '80vh' }}>
          <iframe
            title="Reporte de expedientes"
            src={pdfUrl}
            style={{ width: '100%', height: '100%', border: 'none' }}
          />
        </div>
      )}
    </Card>
  );
};
