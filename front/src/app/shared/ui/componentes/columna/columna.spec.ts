import { Component } from '@angular/core';
import { By } from '@angular/platform-browser';
import { TestBed } from '@angular/core/testing';
import { Columna } from './columna';

@Component({
  imports: [Columna],
  template: `
    <mlt-columna campo="nombre" titulo="Nombre" />

    <mlt-columna
      campo="importe"
      titulo="Importe"
      tipo="importe"
      destacada
      numerico
    />
  `,
})
class ColumnaHost {}

describe('Columna', () => {
  it('usa texto como tipo y los flags visuales a false por defecto', () => {
    TestBed.configureTestingModule({ imports: [Columna] });

    const fixture = TestBed.createComponent(Columna);
    fixture.componentRef.setInput('campo', 'concepto');
    fixture.componentRef.setInput('titulo', 'Concepto');
    fixture.detectChanges();

    const columna = fixture.componentInstance;

    expect(columna.campo()).toBe('concepto');
    expect(columna.titulo()).toBe('Concepto');
    expect(columna.tipo()).toBe('texto');
    expect(columna.destacada()).toBe(false);
    expect(columna.secundaria()).toBe(false);
    expect(columna.numerico()).toBe(false);
  });

  it('lee los flags como booleanos cuando los atributos están presentes', () => {
    TestBed.configureTestingModule({ imports: [ColumnaHost] });

    const fixture = TestBed.createComponent(ColumnaHost);
    fixture.detectChanges();

    const columnas = fixture.debugElement
      .queryAll(By.directive(Columna))
      .map((elemento) => elemento.componentInstance as Columna);

    expect(columnas).toHaveLength(2);

    expect(columnas[0].campo()).toBe('nombre');
    expect(columnas[0].titulo()).toBe('Nombre');
    expect(columnas[0].tipo()).toBe('texto');
    expect(columnas[0].destacada()).toBe(false);
    expect(columnas[0].secundaria()).toBe(false);
    expect(columnas[0].numerico()).toBe(false);

    expect(columnas[1].campo()).toBe('importe');
    expect(columnas[1].titulo()).toBe('Importe');
    expect(columnas[1].tipo()).toBe('importe');
    expect(columnas[1].destacada()).toBe(true);
    expect(columnas[1].secundaria()).toBe(false);
    expect(columnas[1].numerico()).toBe(true);
  });
});
