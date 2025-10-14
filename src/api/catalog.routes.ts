import { Router } from 'express';
import { getProducts } from './catalog.controller';

export const catalogRouter = Router();

// GET /api/products?page=1&pageSize=20
catalogRouter.get('/products', getProducts);
