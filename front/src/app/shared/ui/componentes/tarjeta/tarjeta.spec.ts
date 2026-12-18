import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Tarjeta } from './tarjeta';

@Component({
  imports: [Tarjeta],
  template: `
    <mlt-tarjeta titulo="Tarjetas" icono="credit_card">
      <p class="contenido">Contenido de la tarjeta</p>
    </mlt-tarjeta>
  `,
})
class TarjetaHost {}

@Component({
  imports: [Tarjeta],
  template: `
    <mlt-tarjeta titulo="Movimientos" plegable>
      <p class="contenido">Contenido plegable</p>
    </mlt-tarjeta>
  `,
})
class TarjetaPlegableHost {}

describe('Tarjeta', () => {
  it('envuelve mat-card con título, icono y contenido proyectado', () => {
    TestBed.configureTestingModule({ imports: [TarjetaHost] });

    const fixture = TestBed.createComponent(TarjetaHost);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;
    const tarjeta = elemento.querySelector('mlt-tarjeta');

    expect(tarjeta?.querySelector('mat-card')).not.toBeNull();
    expect(elemento.querySelector('.c-tarjeta__titulo')?.textContent).toContain(
      'Tarjetas',
    );
    expect(
      elemento.querySelector('.c-baldosa mat-icon')?.textContent?.trim(),
    ).toBe('credit_card');
    expect(elemento.textContent).toContain('Contenido de la tarjeta');
    expect(elemento.querySelector('.c-tarjeta__plegar')).toBeNull();
  });

  it('no muestra el cuadrado del icono si no se pasa icono', () => {
    TestBed.configureTestingModule({ imports: [Tarjeta] });

    const fixture = TestBed.createComponent(Tarjeta);
    fixture.componentRef.setInput('titulo', 'Movimientos');
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;

    expect(elemento.querySelector('.c-baldosa')).toBeNull();
  });

  it('pliega y despliega el contenido al pulsar el botón', () => {
    TestBed.configureTestingModule({ imports: [TarjetaPlegableHost] });

    const fixture = TestBed.createComponent(TarjetaPlegableHost);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;
    const boton = elemento.querySelector('.c-tarjeta__plegar') as HTMLButtonElement | null;

    expect(elemento.textContent).toContain('Contenido plegable');
    expect(boton?.getAttribute('aria-expanded')).toBe('true');

    boton?.click();
    fixture.detectChanges();

    expect(elemento.textContent).not.toContain('Contenido plegable');
    expect(boton?.getAttribute('aria-expanded')).toBe('false');
    expect(boton?.getAttribute('aria-label')).toBe('Mostrar Movimientos');

    boton?.click();
    fixture.detectChanges();

    expect(elemento.textContent).toContain('Contenido plegable');
    expect(boton?.getAttribute('aria-expanded')).toBe('true');
  });
});
