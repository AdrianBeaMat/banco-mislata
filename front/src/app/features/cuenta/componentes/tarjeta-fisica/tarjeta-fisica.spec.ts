import { TestBed } from '@angular/core/testing';
import { TarjetaCuenta } from '../../../../api/cuenta/cuenta.model';
import { TarjetaFisica } from './tarjeta-fisica';

describe('TarjetaFisica', () => {
  const tarjeta: TarjetaCuenta = {
    id: 1,
    numero: '411111******1234',
    estado: 'ACTIVA',
    limiteDiario: 3000,
    titular: 'Ana García',
    caducidad: '12/28',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaFisica],
    }).compileComponents();
  });

  it('muestra el número agrupado, el estado, el titular, la caducidad y el icono de contacto', () => {
    const fixture = TestBed.createComponent(TarjetaFisica);
    fixture.componentRef.setInput('tarjeta', tarjeta);
    fixture.detectChanges();

    const elemento = fixture.nativeElement as HTMLElement;
    const texto = elemento.textContent ?? '';

    expect(texto).toContain('Banco Mislata');
    expect(texto).toContain('Activa');
    expect(texto).toContain('4111 11** **** 1234');
    expect(texto).toContain('Ana García');
    expect(texto).toContain('12/28');
    expect(texto).toContain('VISA');
    expect(elemento.querySelector('mat-icon')?.textContent?.trim()).toBe(
      'contactless',
    );
    expect(texto).not.toContain('〰');
  });

  it('traduce los estados y usa los valores por defecto de los datos opcionales', () => {
    const fixture = TestBed.createComponent(TarjetaFisica);
    fixture.componentRef.setInput('tarjeta', {
      ...tarjeta,
      estado: 'BLOQUEADA',
      titular: undefined,
      caducidad: undefined,
    });
    fixture.detectChanges();

    const texto = (fixture.nativeElement as HTMLElement).textContent ?? '';

    expect(texto).toContain('Bloqueada');
    expect(texto).toContain('—');
    expect(texto).toContain('--/--');
  });

  it('muestra Cancelada para un estado cancelado', () => {
    const fixture = TestBed.createComponent(TarjetaFisica);
    fixture.componentRef.setInput('tarjeta', { ...tarjeta, estado: 'CANCELADA' });
    fixture.detectChanges();

    expect(
      (fixture.nativeElement as HTMLElement).textContent ?? '',
    ).toContain('Cancelada');
  });
});
