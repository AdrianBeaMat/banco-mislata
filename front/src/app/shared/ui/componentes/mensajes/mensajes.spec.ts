import { TestBed } from '@angular/core/testing';
import { Mensajes } from './mensajes';

describe('Mensajes', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Mensajes] }).compileComponents();
  });

  it('muestra todos los mensajes con su icono', () => {
    const fixture = TestBed.createComponent(Mensajes);
    fixture.componentRef.setInput('mensajes', [
      'No se pudo cargar',
      'Inténtalo de nuevo',
    ]);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;

    expect(elemento.querySelector('[role="alert"]')).not.toBeNull();
    expect(elemento.querySelector('mat-icon')).not.toBeNull();
    expect(elemento.textContent).toContain('No se pudo cargar');
    expect(elemento.textContent).toContain('Inténtalo de nuevo');
  });

  it('no pinta nada si no hay mensajes', () => {
    const fixture = TestBed.createComponent(Mensajes);
    fixture.componentRef.setInput('mensajes', []);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;

    expect(elemento.querySelector('[role="alert"]')).toBeNull();
    expect(elemento.textContent?.trim()).toBe('');
  });
});
