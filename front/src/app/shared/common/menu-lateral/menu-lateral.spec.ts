import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';

import { MenuLateral } from './menu-lateral';

@Component({ template: '' })
class PaginaPrueba {}

describe('MenuLateral', () => {
  it('lleva a las cuentas, marca la opción en la que se está y avisa al pulsarla', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'cuentas', component: PaginaPrueba }])],
    });
    const fixture = TestBed.createComponent(MenuLateral);
    let avisos = 0;
    fixture.componentInstance.opcionPulsada.subscribe(() => avisos++);
    await fixture.whenStable();

    const opciones = (fixture.nativeElement as HTMLElement).querySelectorAll('a');
    expect(opciones.length).toBe(1);
    expect(opciones[0].textContent).toContain('Cuentas');
    expect(opciones[0].hasAttribute('aria-current')).toBe(false);

    opciones[0].click();
    await fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/cuentas');
    expect(opciones[0].getAttribute('aria-current')).toBe('page');
    expect(avisos).toBe(1);
  });
});
