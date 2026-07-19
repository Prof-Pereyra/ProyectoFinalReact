# 🛒 Malvilu — eCommerce con React y Firebase

Aplicación de **eCommerce** desarrollada como proyecto final del curso de React.

Permite explorar un catálogo de productos, buscarlos y filtrarlos por categoría,
ver el detalle de cada uno y agregarlos a un carrito de compras. Además cuenta con
registro e inicio de sesión de usuarios y un panel de administración protegido
donde se pueden crear, editar y eliminar productos.

---

## ✨ Funcionalidades

- **Catálogo de productos** con filtrado por categoría (electrónica, accesorios, hogar).
- **Búsqueda en tiempo real** por nombre y descripción.
- **Paginación** del catálogo (6 productos por página).
- **Detalle de producto** con selector de cantidad y control de stock.
- **Carrito de compras** con Context API: agregar, modificar cantidades, eliminar y vaciar.
- **Autenticación de usuarios** (registro / inicio de sesión / cierre de sesión).
- **Rutas protegidas**: el perfil y el panel de gestión solo son accesibles con sesión iniciada.
- **Panel de administración** con CRUD completo de productos, formulario validado
  y modal de confirmación antes de eliminar.
- **Diseño responsivo** (móvil, tablet y escritorio) y **SEO dinámico** por página.

---

## 🧰 Tecnologías utilizadas

| Tecnología | Uso en el proyecto |
|---|---|
| **React 19** | Librería principal para construir la interfaz por componentes |
| **Vite** | Bundler y servidor de desarrollo |
| **React Router DOM 7** | Navegación entre páginas y rutas dinámicas (`/producto/:id`) |
| **Context API** | Estado global del carrito (`CartContext`) y de la sesión (`AuthContext`) |
| **Firebase Authentication** | Registro e inicio de sesión con correo y contraseña |
| **Cloud Firestore** | Base de datos en la nube donde se almacenan los productos |
| **React-Bootstrap + Bootstrap 5** | Sistema de grillas responsivo y componentes de UI |
| **styled-components** | Componentes estilizados y modulares (tarjeta de producto y footer) |
| **React Icons** | Iconografía en botones y elementos interactivos |
| **React Helmet Async** | Gestión dinámica de `<title>` y `<meta>` para SEO |
| **ESLint** | Análisis estático del código |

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
git clone https://github.com/Prof-Pereyra/ProyectoFinalReact.git
cd ProyectoFinalReact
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

## 🔑 Acceso de administrador

Para probar el panel de gestión de productos (`/admin`) se puede ingresar con
esta cuenta de administrador:

- **Usuario:** `pepe@gmail.com`
- **Contraseña:** `Admin1234`

Una vez dentro, el panel permite agregar, editar y eliminar productos del catálogo.
También es posible crear una cuenta nueva desde `/registro`.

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

## 🔥 Configuración de Firebase

El proyecto ya viene configurado y funcionando. Si querés **usar tu propio
proyecto de Firebase**, seguí estos pasos:

### 1. Crear el proyecto

1. Entrá a la [consola de Firebase](https://console.firebase.google.com/) y creá un proyecto nuevo.
2. Registrá una **app web** (ícono `</>`) y copiá el objeto `firebaseConfig`.

### 2. Habilitar Authentication

En **Authentication → Sign-in method**, habilitá el proveedor
**Correo electrónico/contraseña**.

### 3. Crear la base de datos y configurar las reglas

En **Firestore Database**, creá la base de datos y pegá estas reglas de
seguridad en la pestaña **Reglas**:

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

## 📁 Estructura del proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── cartWidget/          # Ícono del carrito con contador
│   ├── confirmModal/        # Modal de confirmación reutilizable
│   ├── footer/              # Pie de página (styled-components)
│   ├── header/              # Barra de navegación
│   ├── item/                # Tarjeta de producto (styled-components)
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
