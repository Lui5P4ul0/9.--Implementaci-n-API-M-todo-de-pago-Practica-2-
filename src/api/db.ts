import 'dotenv/config';
import mysql from 'mysql2';

const {
  DB_HOST = 'localhost',
  DB_USER = 'root',
  DB_PASSWORD = '',
  DB_NAME = 'ecommerce_db',
  DB_PORT = '3306',
} = process.env;

export const pool = mysql.createPool({
  host: DB_HOST,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_NAME,
  port: Number(DB_PORT),
  connectionLimit: 10,
}).promise();

export async function ping() {
  const conn = await pool.getConnection();
  try {
    await conn.ping();
    return true;
  } finally {
    conn.release();
  }
}

/**
 * Ensure database/schema and products table exist, and seed initial data if empty.
 */
export async function ensureSchemaAndSeed() {
  // 1) Create database if not exists (connect without database first)
  const rootConn = mysql.createConnection({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    port: Number(DB_PORT),
    multipleStatements: true,
  });
  const root = rootConn.promise();
  try {
    await root.query(
      `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
    );
  } finally {
    await root.end();
  }

  // 2) Ensure products table exists in the target DB
  const dbConn = mysql.createConnection({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_NAME,
    port: Number(DB_PORT),
    multipleStatements: true,
  });
  const db = dbConn.promise();
  try {
    await db.query(`
      CREATE TABLE IF NOT EXISTS products (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        description TEXT,
        price DECIMAL(10,2) NOT NULL DEFAULT 0,
        image_url VARCHAR(512),
        brand VARCHAR(128),
        category VARCHAR(128),
        stock INT NOT NULL DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    const [rows] = await db.query<any[]>(`SELECT COUNT(*) AS c FROM products`);
    const count = Array.isArray(rows) ? (rows[0]?.c ?? 0) : 0;
    if (count === 0) {
      await db.query(
        `INSERT INTO products (name, description, price, image_url, brand, category, stock) VALUES
        ('Funda protectora transparente', 'Funda TPU para iPhone/Samsung con protección anti golpes', 129.00, 'https://lacasadelascarcasas.com.mx/169849-large_default/funda-ultra-suave-con-cubre-camara-para-iphone-14.jpg', 'Genérica', 'Fundas', 50),
        ('Cargador rápido 20W USB-C', 'Cargador compacto con Power Delivery', 299.00, 'https://m.media-amazon.com/images/I/61e6Ju0vjzL.jpg', 'PowerX', 'Cargadores', 35),
        ('Cable USB-C trenzado 1m', 'Cable resistente, carga y datos', 99.00, 'https://resources.sanborns.com.mx/medios-plazavip/s2/65242/5192073/657a5bc162e8e-d_984179-mlm52860301263_122022-o-1600x1600.jpg?scale=500&qlty=75', 'CablePro', 'Cables', 100),
        ('Audífonos in-ear con micrófono', 'Sonido estéreo, conector 3.5mm', 199.00, 'https://resources.sanborns.com.mx/medios-plazavip/t1/1718862918DNQNP717069MLM74835724113022024Ojpg', 'SoundGo', 'Audio', 60),
        ('Soporte magnético para auto', 'Soporte magnético para rejilla de ventilación', 149.00, 'https://coolboxmx.vtexassets.com/arquivos/ids/159971/PJ098_1.jpg?v=638641078657370000', 'CarMount', 'Soportes', 40)
      `,
      );
    }
  } finally {
    await db.end();
  }
}
