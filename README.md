# 🛒 Malvilu — eCommerce con React + Firebase

Aplicación de comercio electrónico desarrollada con **React 19**, **Vite** y **Firebase**.
Incluye catálogo de productos, carrito de compras, autenticación de usuarios y un panel
de administración con CRUD completo sobre Firestore.

---

## ✨ Funcionalidades

- **Catálogo de productos** con filtrado por categoría (electrónica, accesorios, hogar).
- **Búsqueda en tiempo real** por nombre y descripción.
- **Paginación** del catálogo (6 productos por página).
- **Detalle de producto** con selector de cantidad y control de stock.
- **Carrito de compras** con Context API: agregar, modificar cantidades, eliminar y vaciar.
- **Autenticación de usuarios** (registro / inicio de sesión / cierre de sesión) con Firebase Authentication.
- **Rutas protegidas**: el perfil y el panel de gestión solo son accesibles con sesión iniciada.
- **Panel de administración** (`/admin`) con CRUD completo de productos sobre Firestore,
  formulario validado y modal de confirmación antes de eliminar.
- **Diseño responsivo** (móvil, tablet y escritorio) y **SEO dinámico** por página.

---

## 🧰 Tecnologías

| Tecnología | Uso |
|---|---|
| **React 19** | Librería principal de UI |
| **Vite** | Bundler y servidor de desarrollo |
| **React Router DOM** | Navegación y rutas dinámicas |
| **Firebase Authentication** | Registro e inicio de sesión |
| **Cloud Firestore** | Base de datos de productos |
| **React-Bootstrap + Bootstrap** | Sistema de grillas y componentes responsivos |
| **styled-components** | Componentes estilizados y modulares |
| **React Icons** | Iconografía en botones y elementos interactivos |
| **React Helmet Async** | Gestión dinámica de `<title>` y `<meta>` (SEO) |

---

## 📋 Requisitos previos

- **Node.js 20 o superior** ([descargar](https://nodejs.org/))
- **npm** (viene incluido con Node.js)

Verificá tu versión con:

```bash
node -v
npm -v
```

---

## 🚀 Instalación y ejecución local

### 1. Clonar el repositorio

```bash
git clone <URL-DEL-REPOSITORIO>
cd PreEntregaReact-main
```

### 2. Instalar las dependencias

```bash
npm install
```

### 3. Levantar el servidor de desarrollo

```bash
npm run dev
```

La aplicación queda disponible en **http://localhost:5173**
(si el puerto está ocupado, Vite asigna otro y lo muestra en la consola).

---

## 📜 Scripts disponibles

| Comando | Descripción |
|---|---|
| `npm run dev` | Inicia el servidor de desarrollo con hot reload |
| `npm run build` | Genera la versión optimizada para producción en `dist/` |
| `npm run preview` | Sirve localmente la build de producción |
| `npm run lint` | Analiza el código con ESLint |

---

## 🔥 Configuración de Firebase

El proyecto ya viene configurado con una instancia de Firebase. Si querés
**usar tu propio proyecto**, seguí estos pasos:

### 1. Crear el proyecto

1. Entrá a la [consola de Firebase](https://console.firebase.google.com/) y creá un proyecto nuevo.
2. Registrá una **app web** (ícono `</>`) y copiá el objeto `firebaseConfig`.

### 2. Habilitar Authentication

En **Authentication → Sign-in method**, habilitá el proveedor
**Correo electrónico/contraseña**.

### 3. Crear la base de datos

En **Firestore Database**, creá la base de datos y configurá las reglas de seguridad
en la pestaña **Reglas**:

```js
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /productos/{producto} {
      allow read: if true;                    // catálogo público
      allow write: if request.auth != null;   // solo usuarios autenticados
    }
  }
}
```

> Estas reglas permiten que cualquiera **vea** el catálogo, pero solo los usuarios
> con sesión iniciada pueden **crear, editar o eliminar** productos.

### 4. Cargar las credenciales

Pegá tu configuración en `src/firebase/config.js`:

```js
const firebaseConfig = {
  apiKey: 'TU_API_KEY',
  authDomain: 'TU_PROYECTO.firebaseapp.com',
  projectId: 'TU_PROYECTO',
  storageBucket: 'TU_PROYECTO.appspot.com',
  messagingSenderId: 'TU_SENDER_ID',
  appId: 'TU_APP_ID',
}
```

### 5. Cargar el catálogo inicial

1. Registrate en la aplicación desde `/registro`.
2. Entrá a `/admin`.
3. Hacé clic en **"Cargar catálogo inicial (6 productos)"** para poblar Firestore
   con los productos de ejemplo de `src/data/productos.json`.

---

## 🗺️ Rutas de la aplicación

| Ruta | Descripción | Acceso |
|---|---|---|
| `/` | Inicio con hero y productos destacados | Público |
| `/productos` | Catálogo con búsqueda y paginación | Público |
| `/categorias/:categoria` | Catálogo filtrado por categoría | Público |
| `/producto/:id` | Detalle de un producto | Público |
| `/carrito` | Carrito de compras | Público |
| `/login` | Inicio de sesión | Público |
| `/registro` | Creación de cuenta | Público |
| `/perfil` | Perfil del usuario | 🔒 Protegido |
| `/admin` | Panel de gestión de productos (CRUD) | 🔒 Protegido |

---

## 📁 Estructura del proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── cartWidget/          # Ícono del carrito con contador
│   ├── confirmModal/        # Modal de confirmación reutilizable
│   ├── footer/              # Pie de página (styled-components)
│   ├── header/              # Barra de navegación
│   ├── item/                # Tarjeta de producto
│   ├── itemListContainer/   # Listado + búsqueda + paginación
│   ├── layout/              # Estructura general de la página
│   ├── productForm/         # Formulario de alta/edición de productos
│   ├── protectedRoute/      # Guard de rutas privadas
│   └── seo/                 # Metadatos dinámicos (React Helmet)
├── context/             # Estado global
│   ├── AuthContext.jsx      # Sesión del usuario
│   └── CartContext.jsx      # Carrito de compras
├── firebase/            # Integración con Firebase
│   ├── config.js            # Inicialización (auth + firestore)
│   ├── authErrors.js        # Mensajes de error traducidos
│   └── productosService.js  # Operaciones CRUD sobre Firestore
├── pages/               # Vistas principales
├── data/                # Datos de ejemplo para la carga inicial
├── App.jsx              # Definición de rutas y proveedores
└── main.jsx             # Punto de entrada
```

---

## 🏗️ Build de producción

```bash
npm run build
```

Los archivos optimizados quedan en la carpeta `dist/`, lista para desplegar en
Firebase Hosting, Netlify, Vercel o cualquier hosting estático.

Para probar la build localmente antes de publicar:

```bash
npm run preview
```

---

## 👤 Autor

**Pablo Pereyra** — Proyecto final del curso de React.
