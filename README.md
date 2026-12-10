# eLibrary

Aplicación web fullstack para administrar una biblioteca escolar: catálogo de libros por categoría, usuarios y control de préstamos y devoluciones. Resuelve un problema real: llevar el control en papel provoca libros perdidos, préstamos vencidos sin seguimiento y desconocimiento de cuántos ejemplares hay disponibles.

## Integrantes del equipo

* **López Torres Mariana** — RS23110075
* **Rico Rodriguez Ana Abigail** — RS23110172

## Tecnologías

- Frontend: React, Vite, React Router
- Backend: Node.js, Express, MongoDB (Mongoose), Joi, JWT, bcryptjs

## Requisitos

- Node.js 18 o superior
- Una base de datos en MongoDB Atlas (o MongoDB local)

## Instalación y ejecución

### 1. Backend

```
cd backend
npm install
```

Crea el archivo `backend/.env` copiando `backend/.env.example` y llena los valores:

```
PORT=3000
MONGODB_URI=mongodb+srv://USUARIO:CONTRASEÑA@CLUSTER.mongodb.net/elibrary
JWT_SECRET=una_clave_larga_y_secreta
```

Carga los datos de prueba y arranca el servidor:

```
npm run seed
npm run dev
```

La API queda en `http://localhost:3000/api/v1`.

### 2. Frontend

En otra terminal:

```
cd frontend
npm install
```

Crea `frontend/.env` copiando `frontend/.env.example`:

```
VITE_API_URL=http://localhost:3000/api/v1
```

Arranca la aplicación:

```
npm run dev
```

Abre `http://localhost:5173`.

## Datos de prueba

El seed carga 5 categorías, 18 libros y 6 préstamos. Usuario de prueba:

- Correo: `demo@elibrary.com`
- Contraseña: `demo1234`

## Funcionalidades

- Registro, inicio y cierre de sesión (JWT), con rutas protegidas
- CRUD de libros, categorías, usuarios y préstamos
- Búsqueda, filtros y paginación de libros
- Préstamos y devoluciones (descuentan y regresan ejemplares)
- Validación en frontend y backend, con errores 400, 404 y 409 en pantalla