import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';

interface ExpedienteLite {
  CodigoExpediente: string;
  EstadoExpediente: string;
}

interface Props {
  visible: boolean;
  expediente: ExpedienteLite | null;
  accion: 'APROBAR' | 'RECHAZAR';
  comentario: string;
  loading: boolean;
  onAccionChange: (accion: 'APROBAR' | 'RECHAZAR') => void;
  onComentarioChange: (value: string) => void;
  onHide: () => void;
  onSubmit: () => void;
}

export const RevisarExpedienteDialog: React.FC<Props> = ({
  visible,
  expediente,
  accion,
  comentario,
  loading,
  onAccionChange,
  onComentarioChange,
  onHide,
  onSubmit,
}) => {
  return (
    <Dialog
      header="Revisión de expediente"
      visible={visible}
      style={{ width: '600px', maxWidth: '95vw' }}
      modal
      onHide={onHide}
    >
      <div className="mb-3">
        <p>
          Expediente: <strong>{expediente?.CodigoExpediente}</strong>
        </p>
        <p>
          Estado actual: <strong>{expediente?.EstadoExpediente}</strong>
        </p>
      </div>

      <div className="mb-3">
        <label className="block mb-1">Acción</label>
        <div className="flex gap-3">
          <div
            className="flex align-items-center gap-2"
            onClick={() => onAccionChange('APROBAR')}
            style={{ cursor: 'pointer' }}
          >
            <input
              type="radio"
              checked={accion === 'APROBAR'}
              onChange={() => onAccionChange('APROBAR')}
            />
            <span>Aprobar expediente</span>
          </div>
          <div
            className="flex align-items-center gap-2"
            onClick={() => onAccionChange('RECHAZAR')}
            style={{ cursor: 'pointer' }}
          >
            <input
              type="radio"
              checked={accion === 'RECHAZAR'}
              onChange={() => onAccionChange('RECHAZAR')}
            />
            <span>Rechazar expediente</span>
          </div>
        </div>
      </div>

      <div className="mb-3">
        <label className="block mb-1">Comentario</label>
        <InputTextarea
          value={comentario}
          onChange={(e) => onComentarioChange(e.target.value)}
          className="w-full"
          rows={4}
          autoResize
          maxLength={500}
          placeholder={
            accion === 'APROBAR'
              ? 'Motivo de aprobación...'
              : 'Motivo de rechazo...'
          }
        />
      </div>

      <div className="flex justify-content-end gap-2 mt-3">
        <Button
          label="Cancelar"
          className="p-button-text"
          onClick={onHide}
          disabled={loading}
        />
        <Button
          label={accion === 'APROBAR' ? 'Aprobar' : 'Rechazar'}
          icon={accion === 'APROBAR' ? 'pi pi-check' : 'pi pi-times'}
          severity={accion === 'APROBAR' ? 'success' : 'danger'}
          onClick={onSubmit}
          loading={loading}
        />
      </div>
    </Dialog>
  );
};
