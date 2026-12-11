import { TestBed } from '@angular/core/testing';

import { Pie } from './pie';

describe('Pie', () => {
  it('es el pie de la página, con el nombre del banco', async () => {
    const fixture = TestBed.createComponent(Pie);
    await fixture.whenStable();
    const pie = (fixture.nativeElement as HTMLElement).querySelector('footer');
    expect(pie?.textContent).toContain('Banco Mislata');
  });
});
