# 🛒 Malvilu

Aplicación de **eCommerce** desarrollada como proyecto final del curso de React.

Permite explorar un catálogo de productos, buscarlos y filtrarlos por categoría,
ver el detalle de cada uno y agregarlos a un carrito de compras. Además cuenta con
registro e inicio de sesión de usuarios y un panel de administración protegido
donde se pueden crear, editar y eliminar productos.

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

## 🚀 Instalación y ejecución local

Requiere **Node.js 20 o superior**.

```bash
npm install     # instala las dependencias
npm run dev     # inicia el servidor de desarrollo
```

La aplicación queda disponible en **http://localhost:5173**.

---

## 🔑 Acceso de administrador

Para probar el panel de gestión de productos (`/admin`) se puede ingresar con
esta cuenta de administrador:

- **Usuario:** `pepe@gmail.com`
- **Contraseña:** `Admin1234`

Una vez dentro, el panel permite agregar, editar y eliminar productos del catálogo.

---

## 👤 Autor

**Pablo Pereyra** — Proyecto final del curso de React.
