import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatSidenav } from '@angular/material/sidenav';
import { By } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { MainLayout } from './main-layout';

@Component({
  template: '<p>Página de prueba</p>',
})
class PaginaPrueba {}

type Listener = (evento: { matches: boolean }) => void;

function crearListaMultimedia(matches: boolean): MediaQueryList {
  const listeners: Listener[] = [];

  const registrar = (listener: Listener): void => {
    listeners.push(listener);
  };

  const eliminar = (listener: Listener): void => {
    const indice = listeners.indexOf(listener);
    if (indice >= 0) {
      listeners.splice(indice, 1);
    }
  };

  return {
    matches,
    media: '',
    onchange: null,
    addEventListener: (_tipo: string, listener: Listener) => registrar(listener),
    removeEventListener: (_tipo: string, listener: Listener) => eliminar(listener),
    addListener: registrar,
    removeListener: eliminar,
    dispatchEvent: () => true,
  } as unknown as MediaQueryList;
}

describe('MainLayout', () => {
  let descriptorOriginal: PropertyDescriptor | undefined;

  beforeEach(() => {
    descriptorOriginal = Object.getOwnPropertyDescriptor(window, 'matchMedia');
  });

  afterEach(() => {
    if (descriptorOriginal) {
      Object.defineProperty(window, 'matchMedia', descriptorOriginal);
    } else {
      delete (window as Partial<Window>).matchMedia;
    }
  });

  function simularConsulta(matches: boolean): void {
    Object.defineProperty(window, 'matchMedia', {
      configurable: true,
      writable: true,
      value: vi.fn(() => crearListaMultimedia(matches)),
    });
  }

  async function crear() {
    await TestBed.configureTestingModule({
      imports: [MainLayout],
      providers: [
        provideRouter([
          { path: 'inicio', component: PaginaPrueba },
          { path: 'cuentas', component: PaginaPrueba },
        ]),
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(MainLayout);
    fixture.detectChanges();

    const menu = fixture.debugElement.query(By.directive(MatSidenav))
      .componentInstance as MatSidenav;

    return { fixture, elemento: fixture.nativeElement as HTMLElement, menu };
  }

  it('mantiene el menú fijo y abierto en escritorio', async () => {
    simularConsulta(false);

    const { fixture, elemento, menu } = await crear();
    const enlaces = Array.from(elemento.querySelectorAll('a'));
    const inicio = enlaces.find((enlace) =>
      enlace.textContent?.includes('Inicio'),
    );
    const cuentas = enlaces.find((enlace) =>
      enlace.textContent?.includes('Cuentas'),
    );

    expect(inicio?.getAttribute('href')).toBe('/inicio');
    expect(cuentas?.getAttribute('href')).toBe('/cuentas');
    expect(fixture.componentInstance.esMovil()).toBe(false);
    expect(menu.mode).toBe('side');
    expect(menu.opened).toBe(true);
    expect(
      elemento.querySelector('button[aria-label="Abrir el menú"]'),
    ).toBeNull();
    expect(elemento.querySelector('router-outlet')).not.toBeNull();
  });

  it('cierra el menú flotante en móvil y lo despliega al pulsar el botón', async () => {
    simularConsulta(true);

    const { fixture, elemento, menu } = await crear();
    const boton = elemento.querySelector(
      'button[aria-label="Abrir el menú"]',
    ) as HTMLButtonElement | null;

    expect(fixture.componentInstance.esMovil()).toBe(true);
    expect(menu.mode).toBe('over');
    expect(menu.opened).toBe(false);
    expect(boton).not.toBeNull();

    boton?.click();
    fixture.detectChanges();

    expect(menu.opened).toBe(true);
  });
});
