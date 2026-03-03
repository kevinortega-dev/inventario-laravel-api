# 📦 Inventario y Conciliación

Sistema de gestión de productos desarrollado con **Laravel 12 + Inertia + React + MySQL**.

Proyecto personal enfocado en demostrar buenas prácticas de desarrollo backend y frontend, incluyendo:

- API REST
- Validaciones con Form Requests
- Relaciones Eloquent
- Testing automatizado
- Arquitectura limpia

---

# 🚀 Tecnologías Utilizadas

### Backend
- PHP 8.3+
- Laravel 12
- MySQL
- Eloquent ORM

### Frontend
- Inertia.js
- React
- TypeScript
- Vite
- TailwindCSS

### Testing
- PHPUnit
- Feature Tests
- Unit Tests

---

# ✨ Funcionalidades

## 🔐 Autenticación
- Registro de usuario
- Login
- Logout
- Edición de perfil

---

## 📦 Productos

- Crear producto
- Editar producto
- Eliminar producto
- Listado paginado
- Búsqueda por **SKU o nombre**
- Estado **activo/inactivo**
- Relación con categorías

---

## 🗂 Categorías

Relación **1:N**


Category → Products


Cada producto pertenece a una categoría.

---

# 🌐 API REST

Endpoints disponibles:


GET /api/products
GET /api/products/{id}
POST /api/products
PUT /api/products/{id}
DELETE /api/products/{id}


La API incluye:

- paginación
- búsqueda por nombre o SKU

---

# 📡 Ejemplo de Request API

### Crear producto


POST /api/products


```json
{
  "sku": "SKU-API-01",
  "name": "Producto API",
  "description": "Creado desde API",
  "price": 9990,
  "is_active": true,
  "category_id": 2
}
🧪 Testing

El proyecto incluye:

Feature Tests para la API

Unit Tests para normalización de precios

Ejecutar tests:

php artisan test

Todos los tests se encuentran pasando correctamente.

🛠 Instalación (Windows + Laragon)
1️⃣ Clonar repositorio
git clone https://github.com/kevinortega-dev/inventario-laravel-api.git
cd inventario
2️⃣ Instalar dependencias backend
composer install
3️⃣ Instalar dependencias frontend
npm install
4️⃣ Configurar entorno
copy .env.example .env
php artisan key:generate

Editar .env con tu configuración MySQL si es necesario.

5️⃣ Base de datos

Crear base de datos llamada:

inventario

Luego ejecutar:

php artisan migrate --seed
▶️ Ejecutar el proyecto
Terminal 1 (Laravel)
php artisan serve
Terminal 2 (Frontend)
npm run dev

Abrir en navegador:

App: http://127.0.0.1:8000/products
API: http://127.0.0.1:8000/api/products
📁 Estructura del Proyecto
app/Models                → Modelos Eloquent
app/Http/Controllers      → Controladores Web
app/Http/Controllers/Api  → Controladores API
app/Http/Requests         → Validaciones

resources/js              → Frontend React

routes/web.php            → Rutas Web
routes/api.php            → Rutas API

tests                     → Unit y Feature Tests
📌 Próximas Mejoras

Autenticación de API con Laravel Sanctum

Dashboard con métricas

Gestión completa de categorías

Dockerización del proyecto

Deploy en VPS o Render

👨‍💻 Autor

Kevin Ortega
Ingeniero en Informática

GitHub
https://github.com/kevinortega-dev

📄 Licencia

Proyecto educativo y de portafolio.