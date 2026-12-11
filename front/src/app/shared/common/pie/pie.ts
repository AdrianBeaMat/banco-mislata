import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'mlt-pie',
  templateUrl: './pie.html',
  styleUrl: './pie.scss',
  encapsulation: ViewEncapsulation.None,
  host: { class: 'c-pie' },
})
export class Pie {}
