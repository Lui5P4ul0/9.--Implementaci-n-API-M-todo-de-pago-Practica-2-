import { Component, inject } from '@angular/core';
import { CarritoService } from '../../servicios/carrito.service';
import { Producto, fromCatalogItem } from '../../models/producto';
import { CarritoComponent } from '../carrito/carrito.component';
import { NgFor, NgIf, CurrencyPipe } from '@angular/common';
import { CatalogService } from '../../catalog.service';

@Component({
  selector: 'app-catalogo',
  standalone: true,
  imports: [CarritoComponent, NgFor, NgIf, CurrencyPipe],
  templateUrl: './catalogo.component.html',
})
export class CatalogoComponent {
  private carritoService = inject(CarritoService);
  private catalog = inject(CatalogService);

  productos: Producto[] = [];

  constructor() {
    // Cargar del servicio existente (API) y mapear al modelo del carrito
    this.catalog.load(1, 20).then(() => {
      const items = this.catalog.products();
      this.productos = (items ?? []).map(fromCatalogItem);
    });
  }

  agregar(producto: Producto) {
    this.carritoService.agregar(producto);
  }
}
