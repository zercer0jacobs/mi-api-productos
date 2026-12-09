# Mi API de Productos

API REST hecha con **Node.js**, **Express** y **MySQL** que implementa un CRUD de la tabla `productos`. En `GET /productos` se usa un `LEFT JOIN` con `categorias` para devolver el nombre de la categoría en lugar de solo el `categoria_id`.

## Tecnologías

- Node.js (ES Modules)
- Express 4
- mysql2 (pool de conexiones)
- dotenv
- MySQL / MariaDB

## Estructura

```text
├── controllers/
│   └── productos.controller.js   # Lógica del CRUD y JOIN
├── routes/
│   └── productos.routes.js       # Definición de rutas
├── db.js                         # Conexión (pool) a MySQL
├── index.js                      # Punto de entrada de Express
├── package.json
└── .gitignore
```

## Base de datos

```sql
CREATE DATABASE mi_base;
USE mi_base;

CREATE TABLE categorias (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL
);

CREATE TABLE productos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  precio DECIMAL(10,2) NOT NULL,
  categoria_id INT NULL,
  FOREIGN KEY (categoria_id) REFERENCES categorias(id)
);

INSERT INTO categorias (nombre) VALUES ('Bebidas'), ('Snacks');
INSERT INTO productos (nombre, precio, categoria_id) VALUES
  ('Refresco', 18.50, 1), ('Papas', 22.00, 2);
```

## Configuración

Crea un archivo `.env` en la raíz (no se sube a GitHub) con tus credenciales:

```env
DB_HOST=localhost
DB_USER=tu_usuario
DB_PASSWORD=tu_password
DB_NAME=mi_base
PORT=3000
```

## Instalación y ejecución

```bash
npm install
npm start
```

Debe aparecer el mensaje `API lista en puerto 3000`.

## Endpoints

| Método | Ruta              | Descripción                                   |
|--------|-------------------|-----------------------------------------------|
| GET    | `/productos`      | Lista todos los productos con su categoría    |
| GET    | `/productos/:id`  | Obtiene un producto por id                    |
| POST   | `/productos`      | Crea un producto                              |
| PUT    | `/productos/:id`  | Actualiza un producto                         |
| DELETE | `/productos/:id`  | Elimina un producto                           |

### Ejemplo de body (POST / PUT)

```json
{
  "nombre": "Galletas",
  "precio": 15,
  "categoria_id": 2
}
```

### Ejemplo de respuesta de `GET /productos`

```json
[
  { "id": 1, "nombre": "Refresco", "precio": "18.50", "categoria": "Bebidas" },
  { "id": 2, "nombre": "Papas", "precio": "22.00", "categoria": "Snacks" }
]
```

## Pruebas rápidas con curl

```bash
curl http://localhost:3000/productos
curl http://localhost:3000/productos/1

curl -X POST http://localhost:3000/productos \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Galletas","precio":15,"categoria_id":2}'

curl -X PUT http://localhost:3000/productos/1 \
  -H "Content-Type: application/json" \
  -d '{"nombre":"Refresco 600ml","precio":20,"categoria_id":1}'

curl -X DELETE http://localhost:3000/productos/1
```

## Códigos de respuesta

- `200` OK
- `201` Producto creado
- `204` Producto eliminado
- `400` Faltan datos
- `404` Producto no encontrado
- `500` Error del servidor
