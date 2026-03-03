# 📦 Inventario y Conciliación  
Sistema de gestión de productos desarrollado con **Laravel 12 + Inertia + React + MySQL**.

Proyecto personal enfocado en buenas prácticas de desarrollo backend y frontend, incluyendo API REST, validaciones, relaciones Eloquent y testing automatizado.

---

## 🚀 Tecnologías Utilizadas

- PHP 8.3+
- Laravel 12
- MySQL (Laragon)
- Inertia.js + React
- Vite
- TailwindCSS
- PHPUnit (Feature + Unit Tests)

---

## ✨ Funcionalidades

### 🔐 Autenticación
- Registro
- Login
- Logout
- Perfil de usuario

### 📦 Productos
- Crear producto
- Editar producto
- Eliminar producto
- Listado paginado
- Filtro por SKU o nombre
- Estado activo/inactivo
- Relación con categorías

### 🗂 Categorías
- Relación 1:N (Category → Products)

### 🌐 API REST
- `GET /api/products`
- `GET /api/products/{id}`
- `POST /api/products`
- `PUT /api/products/{id}`
- `DELETE /api/products/{id}`

Incluye paginación y filtro por búsqueda.

### 🧪 Testing
- Feature Test para API
- Unit Test para normalización de precio
- Todos los tests pasando correctamente

---

## 🛠 Instalación (Windows + Laragon)

### 1️⃣ Clonar repositorio
```bash
git clone <URL_DEL_REPO>
cd inventario
2️⃣ Instalar dependencias backend
composer install
3️⃣ Instalar dependencias frontend
npm install
4️⃣ Configurar entorno
copy .env.example .env
php artisan key:generate

Editar .env con tu configuración MySQL (si es necesario).

5️⃣ Base de datos

Crear base de datos llamada:

inventario

Luego ejecutar:

php artisan migrate
php artisan db:seed
▶️ Levantar el proyecto
Terminal 1 (Laravel)
php artisan serve
Terminal 2 (Frontend)
npm run dev

Abrir en navegador:

App: http://127.0.0.1:8000/products

API: http://127.0.0.1:8000/api/products

📡 Ejemplo de Request API
Crear producto
POST /api/products
{
  "sku": "SKU-API-01",
  "name": "Producto API",
  "description": "Creado desde API",
  "price": 9990,
  "is_active": true,
  "category_id": 2
}
🧪 Ejecutar Tests
php artisan test
📁 Estructura del Proyecto

app/Models → Modelos Eloquent

app/Http/Controllers → Controladores Web

app/Http/Controllers/Api → Controladores API

app/Http/Requests → Validaciones

resources/js → Frontend React

routes/web.php → Rutas Web

routes/api.php → Rutas API

tests → Tests Unit y Feature

📌 Próximas Mejoras

Protección de API con Laravel Sanctum

Dashboard con métricas

Gestión completa de categorías

Dockerización

Deploy en VPS o Render

📄 Licencia

Proyecto educativo / personal.