# API Productos - Backend

Pequeña API REST para gestionar productos. Usa Express y Firebase (Firestore) como almacenamiento.

## Requisitos
- Node.js
- Cuenta y proyecto en Firebase con Firestore habilitado

## Instalación

1. Copia `.env-example` a `.env` y completa las variables:

```
PORT=
API_KEY=
AUTH_DOMAIN=
PROJECT_ID=
STORAGE_BUCKET=
MESSAGING_SENDER_ID=
APP_ID=
JWT_SECRET=
```

2. Instala dependencias:

```bash
npm install
```

3. (Opcional) Ejecuta el seeder para poblar la colección `products`:

```bash
node src/seeders/productos.seeder.js
```

## Ejecutar servidor

```bash
node index.js
# o en desarrollo
npm run dev
```

## Despliegue

- La API también está desplegada en `https://proyecto-node-js-jet.vercel.app`. Puedes usar ese dominio en lugar de `http://localhost:3001`; las mismas rutas y ejemplos indicados arriba funcionan exactamente igual con ese enlace.

## Endpoints

- GET `/api/products` — Devuelve todos los productos.
- GET `/api/products/:id` — Devuelve producto por `id`.
- POST `/api/products/create` — Crea un producto (protegido por JWT).
- DELETE `/api/products/:id` — Elimina un producto por `id` (protegido por JWT).
- POST `/auth/login` — Login. Devuelve `Bearer <token>` para usuarios válidos.

### Autenticación

La API usa JWT. El controlador de login soporta un usuario demo:

```
username: admin
password: admin
```

Ejemplo: obtener token

```bash
curl -X POST http://localhost:3001/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin"}'
```

El resultado incluye `token` que debe usarse en el header `Authorization: Bearer <token>`.

### Crear producto (ejemplo)

```bash
curl -X POST http://localhost:3001/api/products/create \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"name":"Mi Producto","price":19.9,"categoryID":1}'
```

### Eliminar producto (ejemplo)

```bash
curl -X DELETE http://localhost:3001/api/products/<ID> \
  -H "Authorization: Bearer <TOKEN>"
```

## Notas técnicas
- Configuración Firebase en `src/config/firebase.js` usa variables de entorno.
- Capa de modelos: `src/models/Product.js` (operaciones Firestore).
- Servicios: `src/services/`.
- Controladores: `src/controllers/`.
- Middleware JWT: `src/middleware/auth.middleware.js`.

Si quieres que amplíe el README con ejemplos en Postman, estructura de respuesta o diagrama de rutas, dímelo.
# API RESTfull

## Create Product

method: POST

endpoint: /api/products

body:

```json
{
  "name": "Producto 1",
  "price": 100
}
```

response:

```json
{
  "id": 1,
  "name": "Producto 1",
  "price": 100
}
```

status: 201

## Error Create Product

method: POST

endpoint: /api/products

body:

```json
{
  "name": "Producto 1"
}
```

response:

```json
{
  "error": "El campo price es requerido"
}
```

status: 422
