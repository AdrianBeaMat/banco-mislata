import { BreakpointObserver, BreakpointState } from '@angular/cdk/layout';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { MatSidenav } from '@angular/material/sidenav';
import { By } from '@angular/platform-browser';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { BehaviorSubject } from 'rxjs';

import { MainLayout } from './main-layout';

@Component({ template: '<p>Página de cuentas</p>' })
class PaginaPrueba {}

@Component({ template: '<p>Otra página</p>' })
class OtraPagina {}

describe('MainLayout', () => {
  async function pintar(pantallaPequenya: boolean) {
    const pantalla = new BehaviorSubject<BreakpointState>({
      matches: pantallaPequenya,
      breakpoints: {},
    });
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          {
            path: '',
            component: MainLayout,
            children: [
              { path: 'cuentas', component: PaginaPrueba },
              { path: 'otra', component: OtraPagina },
            ],
          },
        ]),
        { provide: BreakpointObserver, useValue: { observe: () => pantalla } },
      ],
    });
    const { fixture } = await RouterTestingHarness.create('/cuentas');
    await fixture.whenStable();
    const elemento = fixture.nativeElement as HTMLElement;
    const menu: MatSidenav = fixture.debugElement.query(By.directive(MatSidenav)).componentInstance;
    const boton = () => elemento.querySelector<HTMLElement>('mlt-cabecera button');
    return { fixture, pantalla, elemento, menu, boton };
  }

  it('pinta la página dentro de main, con la cabecera y el pie', async () => {
    const { elemento } = await pintar(false);
    expect(elemento.querySelector('main')?.textContent).toContain('Página de cuentas');
    expect(elemento.querySelector('header')).not.toBeNull();
    expect(elemento.querySelector('footer')).not.toBeNull();
  });

  it('en una pantalla grande el menú está abierto y sin botón, y sigue así al usarlo', async () => {
    const { fixture, elemento, menu, boton } = await pintar(false);
    expect(menu.mode).toBe('side');
    expect(menu.opened).toBe(true);
    expect(boton()).toBeNull();

    elemento.querySelector<HTMLElement>('mlt-menu-lateral a')!.click();
    await fixture.whenStable();
    expect(menu.opened).toBe(true);
  });

  it('en una pantalla pequeña se abre con el botón y se cierra al elegir una opción', async () => {
    const { fixture, elemento, menu, boton } = await pintar(true);
    expect(menu.mode).toBe('over');
    expect(menu.opened).toBe(false);

    boton()!.click();
    await fixture.whenStable();
    expect(menu.opened).toBe(true);

    elemento.querySelector<HTMLElement>('mlt-menu-lateral a')!.click();
    await fixture.whenStable();
    expect(menu.opened).toBe(false);
  });

  it('después de cerrarlo con Escape, el botón lo vuelve a abrir a la primera', async () => {
    const { fixture, elemento, menu, boton } = await pintar(true);
    boton()!.click();
    await fixture.whenStable();

    const escape = new KeyboardEvent('keydown', { key: 'Escape', keyCode: 27 });
    elemento.querySelector('mat-sidenav')!.dispatchEvent(escape);
    await fixture.whenStable();
    expect(menu.opened).toBe(false);
    expect(boton()!.getAttribute('aria-expanded')).toBe('false');

    boton()!.click();
    await fixture.whenStable();
    expect(menu.opened).toBe(true);
  });

  it('al cambiar de página vuelve arriba', async () => {
    const { fixture, elemento } = await pintar(false);
    const contenido = elemento.querySelector('mat-sidenav-content')!;
    contenido.scrollTop = 300;
    await TestBed.inject(Router).navigateByUrl('/otra');
    await fixture.whenStable();
    expect(elemento.querySelector('main')?.textContent).toContain('Otra página');
    expect(contenido.scrollTop).toBe(0);
  });

  it('al pasar a una pantalla pequeña el menú se pliega', async () => {
    const { fixture, pantalla, menu } = await pintar(false);
    pantalla.next({ matches: true, breakpoints: {} });
    await fixture.whenStable();
    expect(menu.opened).toBe(false);
  });
});
