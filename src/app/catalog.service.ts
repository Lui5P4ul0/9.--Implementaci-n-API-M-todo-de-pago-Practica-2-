import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  brand?: string;
  category?: string;
  stock?: number;
}

@Injectable({ providedIn: 'root' })
export class CatalogService {
  private http = inject(HttpClient);
  products = signal<Product[]>([]);
  loading = signal(false);
  error = signal<string | null>(null);

  async load(page = 1, pageSize = 20) {
    this.loading.set(true);
    this.error.set(null);
    try {
      const data = await this.http
        .get<Product[]>(`/api/products`, { params: { page, pageSize } as any })
        .toPromise();
      this.products.set(data ?? []);
    } catch (e) {
      this.error.set('No se pudo cargar el catálogo');
      console.error(e);
    } finally {
      this.loading.set(false);
    }
  }
}
