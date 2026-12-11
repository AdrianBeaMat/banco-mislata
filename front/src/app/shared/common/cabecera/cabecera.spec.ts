import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { Cabecera } from './cabecera';

describe('Cabecera', () => {
  beforeEach(() => TestBed.configureTestingModule({ providers: [provideRouter([])] }));

  it('tiene el nombre del banco, que lleva al inicio, y no el botón del menú', async () => {
    const fixture = TestBed.createComponent(Cabecera);
    await fixture.whenStable();
    const elemento = fixture.nativeElement as HTMLElement;
    const enlace = elemento.querySelector('a')!;
    expect(enlace.textContent).toContain('Banco Mislata');
    expect(enlace.getAttribute('href')).toBe('/');
    expect(elemento.querySelector('button')).toBeNull();
  });

  it('con-menu añade el botón, que dice si está abierto y avisa al pulsarlo', async () => {
    const fixture = TestBed.createComponent(Cabecera);
    fixture.componentRef.setInput('con-menu', true);
    let avisos = 0;
    fixture.componentInstance.menuPulsado.subscribe(() => avisos++);
    await fixture.whenStable();

    const boton = (fixture.nativeElement as HTMLElement).querySelector('button')!;
    expect(boton.getAttribute('aria-expanded')).toBe('false');
    boton.click();
    expect(avisos).toBe(1);

    fixture.componentRef.setInput('menuAbierto', true);
    await fixture.whenStable();
    expect(boton.getAttribute('aria-expanded')).toBe('true');
  });
});
