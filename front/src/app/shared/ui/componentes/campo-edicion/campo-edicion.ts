import { Component, computed, input, ViewEncapsulation } from '@angular/core';
import { FieldTree, FormField } from '@angular/forms/signals';
import { MatError, MatFormField, MatHint, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';

export type TipoCampo = 'text' | 'number' | 'email' | 'password' | 'date';

// Un campo de un formulario de signals. Al llamarse la entrada formField, Angular no enlaza el campo con
// este componente y lo deja para el <input> de dentro, que es quien lo edita.
@Component({
  selector: 'mlt-campo-edicion',
  imports: [FormField, MatError, MatFormField, MatHint, MatInput, MatLabel],
  templateUrl: './campo-edicion.html',
  styleUrl: './campo-edicion.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'c-campo-edicion' },
})
export class CampoEdicion {
  readonly formField = input.required<FieldTree<string> | FieldTree<number | null>>();
  readonly etiqueta = input.required<string>();
  readonly tipo = input<TipoCampo>('text');
  readonly ayuda = input('');

  // El <input> admite los dos tipos de campo, pero la directiva no los acepta juntos en una unión
  protected readonly campo = computed(() => this.formField() as FieldTree<string | number | null>);

  // Sin mensaje llegan los errores del navegador, como escribir letras en un número
  protected readonly errores = computed(() =>
    this.formField()()
      .errors()
      .map((error) => error.message ?? 'El valor no es válido.'),
  );
}
