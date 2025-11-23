import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { InputTextarea } from 'primereact/inputtextarea';
import type { Expediente } from '../../types/expedientes/expediente';

interface Props {
  visible: boolean;
  expediente: Expediente | null;
  comentario: string;
  onComentarioChange: (value: string) => void;
  onHide: () => void;
  onSubmit: () => void;
  loading: boolean;
}

export const EnviarRevisionDialog: React.FC<Props> = ({
  visible,
  expediente,
  comentario,
  onComentarioChange,
  onHide,
  onSubmit,
  loading,
}) => {
  return (
    <Dialog
      header="Enviar expediente a revisión"
      visible={visible}
      style={{ width: '30rem' }}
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
        <label className="block mb-1">Comentario</label>
        <InputTextarea
          value={comentario}
          onChange={(e) => onComentarioChange(e.target.value)}
          className="w-full"
          rows={4}
          autoResize
          maxLength={500}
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
          label="Enviar a revisión"
          icon="pi pi-send"
          onClick={onSubmit}
          loading={loading}
        />
      </div>
    </Dialog>
  );
};
