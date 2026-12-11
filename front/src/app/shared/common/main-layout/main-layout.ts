import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Component, inject, linkedSignal, ViewEncapsulation } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { MatSidenavContent, MatSidenavModule } from '@angular/material/sidenav';
import { RouterOutlet } from '@angular/router';
import { map } from 'rxjs';

import { Cabecera } from '../cabecera/cabecera';
import { MenuLateral } from '../menu-lateral/menu-lateral';
import { Pie } from '../pie/pie';

// El marco de las páginas. En pantallas grandes el menú está siempre a la vista; en las pequeñas se abre
// encima de la página con el botón de la cabecera.
@Component({
  selector: 'mlt-main-layout',
  imports: [Cabecera, MatSidenavModule, MenuLateral, Pie, RouterOutlet],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'c-main-layout' },
})
export class MainLayout {
  protected readonly pantallaPequenya = toSignal(
    inject(BreakpointObserver)
      .observe([Breakpoints.XSmall, Breakpoints.Small])
      .pipe(map((estado) => estado.matches)),
    { requireSync: true },
  );

  // Al cambiar de tamaño vuelve a su posición inicial
  protected readonly menuAbierto = linkedSignal(() => !this.pantallaPequenya());

  protected alternarMenu(): void {
    this.menuAbierto.update((abierto) => !abierto);
  }

  // Cada página empieza por arriba: lo que se desplaza es el marco, que no cambia al navegar
  protected subir(contenido: MatSidenavContent): void {
    contenido.getElementRef().nativeElement.scrollTop = 0;
  }

  protected cerrarMenuSiTapa(): void {
    if (this.pantallaPequenya()) {
      this.menuAbierto.set(false);
    }
  }
}
