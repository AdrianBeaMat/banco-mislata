import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Boton } from './boton';

@Component({
  imports: [Boton],
  template: `
    <button class="propia" boton funcion="peligrosa">Borrar</button>
    <a boton>Enlace</a>
  `,
})
class BotonHost {}

describe('Boton', () => {
  it('aplica las clases del botón a un button nativo y conserva las suyas', () => {
    TestBed.configureTestingModule({ imports: [BotonHost] });

    const fixture = TestBed.createComponent(BotonHost);
    fixture.detectChanges();

    const boton = (fixture.nativeElement as HTMLElement).querySelector('button');

    expect(boton?.classList.contains('c-boton')).toBe(true);
    expect(boton?.classList.contains('c-boton--funcion-peligrosa')).toBe(true);
    expect(boton?.classList.contains('propia')).toBe(true);
  });

  it('aplica la función normal por defecto a un enlace con boton', () => {
    TestBed.configureTestingModule({ imports: [BotonHost] });

    const fixture = TestBed.createComponent(BotonHost);
    fixture.detectChanges();

    const enlace = (fixture.nativeElement as HTMLElement).querySelector('a');

    expect(enlace?.classList.contains('c-boton')).toBe(true);
    expect(enlace?.classList.contains('c-boton--funcion-normal')).toBe(true);
  });
});
