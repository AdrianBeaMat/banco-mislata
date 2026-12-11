import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogClose } from '@angular/material/dialog';

import { Boton } from '../../componentes/boton/boton';
import { Dialogo } from '../../componentes/dialogo/dialogo';

export interface DatosDialogoConfirmar {
  titulo: string;
  texto: string;
}

// Pregunta antes de una acción que no tiene vuelta atrás. Se abre con DialogoConfirmarService.open(), que
// devuelve true solo si se pulsa el botón de aceptar.
@Component({
  imports: [Boton, Dialogo, MatDialogClose],
  templateUrl: './dialogo-confirmar.html',
})
export class DialogoConfirmar {
  readonly data = inject<DatosDialogoConfirmar>(MAT_DIALOG_DATA);
}
