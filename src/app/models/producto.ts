export interface Producto {
  id: number;
  nombre: string;
  descripcion?: string;
  precio: number;
  imagenUrl?: string;
}

// Adaptador opcional: mapear del tipo del catálogo (en inglés) al modelo del carrito
export function fromCatalogItem(item: { id: number; name: string; description?: string; price: number; imageUrl?: string; }): Producto {
  return {
    id: item.id,
    nombre: item.name,
    descripcion: item.description,
    precio: item.price,
    imagenUrl: item.imageUrl,
  };
}