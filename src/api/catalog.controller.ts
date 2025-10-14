import { Request, Response } from 'express';
import { pool } from './db';

const MOCK_PRODUCTS = [
  {
    id: 1,
    name: 'Funda protectora transparente',
    description: 'Funda TPU para iPhone/Samsung con protección anti golpes',
    price: 129.0,
    imageUrl:
      'https://lacasadelascarcasas.com.mx/169849-large_default/funda-ultra-suave-con-cubre-camara-para-iphone-14.jpg',
    brand: 'Genérica',
    category: 'Fundas',
    stock: 50,
  },
  {
    id: 2,
    name: 'Cargador rápido 20W USB-C',
    description: 'Cargador compacto con Power Delivery',
    price: 299.0,
    imageUrl:
      'https://m.media-amazon.com/images/I/61e6Ju0vjzL.jpg',
    brand: 'PowerX',
    category: 'Cargadores',
    stock: 35,
  },
  {
    id: 3,
    name: 'Cable USB-C trenzado 1m',
    description: 'Cable resistente, carga y datos',
    price: 99.0,
    imageUrl:
      'https://resources.sanborns.com.mx/medios-plazavip/s2/65242/5192073/657a5bc162e8e-d_984179-mlm52860301263_122022-o-1600x1600.jpg?scale=500&qlty=75',
    brand: 'CablePro',
    category: 'Cables',
    stock: 100,
  },
  {
    id: 4,
    name: 'Audífonos in-ear con micrófono',
    description: 'Sonido estéreo, conector 3.5mm',
    price: 199.0,
    imageUrl:
      'https://resources.sanborns.com.mx/medios-plazavip/t1/1718862918DNQNP717069MLM74835724113022024Ojpg',
    brand: 'SoundGo',
    category: 'Audio',
    stock: 60,
  },
  {
    id: 5,
    name: 'Soporte magnético para auto',
    description: 'Soporte magnético para rejilla de ventilación',
    price: 149.0,
    imageUrl:
      'https://coolboxmx.vtexassets.com/arquivos/ids/159971/PJ098_1.jpg?v=638641078657370000',
    brand: 'CarMount',
    category: 'Soportes',
    stock: 40,
  },
];

export async function getProducts(req: Request, res: Response): Promise<void> {
  try {
    const page = Number.parseInt((req.query['page'] as string) ?? '1', 10) || 1;
    const pageSize = Number.parseInt((req.query['pageSize'] as string) ?? '20', 10) || 20;
    const offset = (page - 1) * pageSize;

    try {
      const [rows] = await pool.query(
        `SELECT id, name, description, price, image_url AS imageUrl, brand, category, stock
         FROM products
         ORDER BY id
         LIMIT ? OFFSET ?`,
        [pageSize, offset]
      );

      res.json(rows);
  return;
    } catch (dbErr) {
      console.warn('DB no disponible, usando datos mock:', dbErr);
      const paged = MOCK_PRODUCTS.slice(offset, offset + pageSize);
      res.json(paged);
  return;
    }
  } catch (err) {
    console.error('Error al obtener productos:', err);
    res.status(500).json({ error: 'Error al obtener productos' });
    return;
  }
}
