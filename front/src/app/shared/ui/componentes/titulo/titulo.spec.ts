import { TestBed } from '@angular/core/testing';
import { Titulo } from './titulo';

describe('Titulo', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [Titulo] }).compileComponents();
  });

  it('muestra el título, la descripción y el icono de Material', () => {
    const fixture = TestBed.createComponent(Titulo);
    fixture.componentRef.setInput('titulo', 'Inicio');
    fixture.componentRef.setInput(
      'descripcion',
      'Resumen de tus cuentas y tarjetas',
    );
    fixture.componentRef.setInput('icono', 'home');
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;
    const icono = elemento.querySelector('mat-icon');

    expect(elemento.textContent).toContain('Inicio');
    expect(elemento.textContent).toContain('Resumen de tus cuentas y tarjetas');
    expect(icono?.textContent?.trim()).toBe('home');
  });

  it('usa account_balance como icono por defecto y omite la descripción si está vacía', () => {
    const fixture = TestBed.createComponent(Titulo);
    fixture.componentRef.setInput('titulo', 'Cuenta');
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;

    expect(elemento.querySelector('mat-icon')?.textContent?.trim()).toBe(
      'account_balance',
    );
    expect(elemento.querySelector('.c-titulo__descripcion')).toBeNull();
  });

  it('admite el tamaño xl', () => {
    const fixture = TestBed.createComponent(Titulo);
    fixture.componentRef.setInput('titulo', 'Cuenta');
    fixture.componentRef.setInput('tamano', 'xl');
    fixture.detectChanges();

    const cabecera = (fixture.nativeElement as HTMLElement).querySelector('header');

    expect(cabecera?.classList.contains('c-titulo--xl')).toBe(true);
  });
});
