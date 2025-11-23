import { Dialog } from 'primereact/dialog';
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';

import { InputTextarea } from 'primereact/inputtextarea';
import type { IndicioCrear } from '../../../types/expedientes/expediente';

interface Props {
  visible: boolean;
  indicio: IndicioCrear;
  error: string;
  onChangeCampo: (campo: keyof IndicioCrear, valor: any) => void;
  onHide: () => void;
  onGuardar: () => void;
}

export const IndicioCrearDialog: React.FC<Props> = ({
  visible,
  indicio,
  error,
  onChangeCampo,
  onHide,
  onGuardar,
}) => {
  return (
    <Dialog
      header="Agregar indicio"
      visible={visible}
      style={{ width: '700px', maxWidth: '95vw' }}
      modal
      onHide={onHide}
    >
      <div className="grid">
        <div className="col-12">
          <label className="block mb-1">Descripción del objeto*</label>
          <InputTextarea
            value={indicio.descripcionObjeto}
            onChange={(e) => onChangeCampo('descripcionObjeto', e.target.value)}
            className="w-full"
            autoResize
            rows={3}
            maxLength={500}
          />
        </div>

        <div className="col-12 md:col-6">
          <label className="block mb-1">Color</label>
          <InputText
            value={indicio.color}
            onChange={(e) => onChangeCampo('color', e.target.value)}
            className="w-full"
          />
        </div>

        <div className="col-12 md:col-6">
          <label className="block mb-1">Tamaño</label>
          <InputText
            value={indicio.tamano}
            onChange={(e) => onChangeCampo('tamano', e.target.value)}
            className="w-full"
          />
        </div>

        <div className="col-12 md:col-6">
          <label className="block mb-1">Peso (kg)</label>
          <InputText
            value={indicio.peso ?? undefined}
            onChange={(e) => onChangeCampo('peso', e.target.value)}
            
            
            className="w-full"
          />
        </div>

        <div className="col-12 md:col-6">
          <label className="block mb-1">Ubicación</label>
          <InputText
            value={indicio.ubicacion}
            onChange={(e) => onChangeCampo('ubicacion', e.target.value)}
            className="w-full"
          />
        </div>
      </div>

      {error && (
        <div className="p-error mt-2" style={{ fontSize: '0.9rem' }}>
          {error}
        </div>
      )}

      <div className="mt-3 flex justify-content-end gap-2">
        <Button label="Cancelar" className="p-button-text" onClick={onHide} />
        <Button label="Agregar" icon="pi pi-check" onClick={onGuardar} />
      </div>
    </Dialog>
  );
};
