import { Component } from '@angular/core';
import { CatalogComponent } from './catalog.component';
import { CarritoComponent } from './componentes/carrito/carrito.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CatalogComponent, CarritoComponent],
  template: `
    <section style="max-width: 920px; margin: 2rem auto; padding: 0 1rem;">
      <app-catalog></app-catalog>
    </section>
    <hr style="margin: 2rem auto; max-width: 920px; border: none; border-top: 1px solid #eee;" />
    <section style="max-width: 920px; margin: 2rem auto; padding: 0 1rem;">
      <h2 style="margin-bottom: .5rem;">Tu carrito</h2>
      <app-carrito></app-carrito>
    </section>
  `
})
export class HomeComponent {}
