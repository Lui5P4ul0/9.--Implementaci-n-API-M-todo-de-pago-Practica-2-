import { Component, OnInit, inject } from '@angular/core';
import { NgIf, NgFor, CurrencyPipe } from '@angular/common';
import { CatalogService } from './catalog.service';
import { CarritoService } from './servicios/carrito.service';
import { fromCatalogItem } from './models/producto';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [NgIf, NgFor, CurrencyPipe],
  template: `
  <section>
    <h2>Catálogo de Accesorios para Celulares</h2>
    <p *ngIf="svc.loading()">Cargando...</p>
    <p *ngIf="svc.error()">{{ svc.error() }}</p>
    <div *ngIf="!svc.loading() && !svc.error()">
      <div *ngFor="let p of svc.products()" class="card">
        <img *ngIf="p.imageUrl" [src]="p.imageUrl" [alt]="p.name" />
        <div>
          <h3>{{ p.name }}</h3>
          <p>{{ p.description }}</p>
          <p><strong>{{ p.price | currency:'MXN' }}</strong></p>
          <small *ngIf="p.brand">Marca: {{ p.brand }}</small>
          <div>
            <button (click)="agregar(p)">Agregar al carrito</button>
          </div>
        </div>
      </div>
      <p *ngIf="svc.products().length === 0">Sin productos</p>
    </div>
  </section>
  `,
  styles: [`
    section { max-width: 920px; margin: 2rem auto; padding: 0 1rem; }
    .card { display: grid; grid-template-columns: 96px 1fr; gap: 1rem; padding: .75rem; border: 1px solid #eee; border-radius: .5rem; margin-bottom: .75rem; }
    img { width: 96px; height: 96px; object-fit: cover; border-radius: .375rem; }
  `]
})
export class CatalogComponent implements OnInit {
  svc = inject(CatalogService);
  cart = inject(CarritoService);
  ngOnInit(): void {
    this.svc.load(1, 20);
  }
  agregar(p: any) {
    this.cart.agregar(fromCatalogItem(p));
  }
}
