# Practica12

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.2.1.

## Development server
## Catálogo con Base de Datos (MySQL)

Este proyecto incluye una API Express bajo `/api/products` conectada a MySQL usando `mysql2`.

1) Variables de entorno: cree un archivo `.env` en la raíz con:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=ecommerce_db
DB_PORT=3306
PORT=4000
```

2) Esquema y datos de ejemplo:

```sql
CREATE DATABASE IF NOT EXISTS ecommerce_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE ecommerce_db;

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

INSERT INTO products (name, description, price, image_url, brand, category, stock) VALUES
('Funda transparente', 'Funda TPU transparente para varios modelos', 129.00, NULL, 'Genérica', 'Fundas', 50),
('Cargador rápido 20W', 'Cargador USB-C de carga rápida', 299.00, NULL, 'PowerX', 'Cargadores', 35),
('Cable USB-C 1m', 'Cable trenzado resistente de 1 metro', 99.00, NULL, 'CablePro', 'Cables', 100);
```

3) Ejecutar en desarrollo (Windows):

```powershell
npm install
cmd /c npm run start -- --port 4300
```

Abra http://localhost:4300 y la API en http://localhost:4300/api/products


To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
