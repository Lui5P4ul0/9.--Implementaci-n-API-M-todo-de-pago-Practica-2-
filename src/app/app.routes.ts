import { Routes } from '@angular/router';
import { CatalogoComponent } from './componentes/catalogo/catalogo.component';
import { CarritoComponent } from './componentes/carrito/carrito.component';
import { HomeComponent } from './home.component';

export const routes: Routes = [
	// Inicio: render vacío para no alterar el template original
	{ path: '', component: HomeComponent },
	// Catálogo y Carrito en rutas dedicadas
	{ path: 'catalogo', component: CatalogoComponent },
	{ path: 'carrito', component: CarritoComponent },
	// Fallback a inicio
	{ path: '**', redirectTo: '' },
];
