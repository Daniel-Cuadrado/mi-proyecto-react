# Proyecto React - Sesión 1: Routing y Estructura

Este proyecto es una aplicación **Single Page Application (SPA)** desarrollada con React y Vite. Corresponde a la primera sesión práctica donde se establecen los cimientos de la navegación y la arquitectura de carpetas.

## 🚀 Cómo iniciar el proyecto

Sigue estos pasos para ejecutar la aplicación en tu entorno local:

1.  **Instalar dependencias:**
    Asegúrate de estar en la carpeta `react-app` y ejecuta:
    ```bash
    npm install
    ```

2.  **Iniciar el servidor de desarrollo:**
    ```bash
    npm run dev
    ```
    Esto abrirá la aplicación en `http://localhost:5173/` (o el puerto que indique la consola).

## 📂 Estructura del Proyecto y Descripción de Archivos

A continuación se explica la función de las carpetas y archivos principales creados en esta sesión:

### Raíz
*   **`package.json`**: Contiene la información del proyecto y las dependencias instaladas (React, React Router DOM, Axios).
*   **`vite.config.js`**: Archivo de configuración básica de Vite para procesar React.
*   **`index.html`**: Punto de entrada HTML. Aquí vive el `div` con id root donde se monta React.

### Carpeta `src/`
Es donde reside todo el código fuente de la aplicación.

*   **`main.jsx`**: Punto de entrada de JavaScript. Importa `App.jsx` y lo "renderiza" dentro del HTML.
*   **`App.jsx`**: Componente principal.
    *   Contiene el **`BrowserRouter`** para habilitar el enrutamiento.
    *   Define el menú de navegación (`<nav>`) usando `<Link>` para evitar recargas de página.
    *   Define las **Rutas** (`<Routes>`) que mapean URLs a componentes (ej. `/` -> `Home`).

### Carpetas de Organización (`src/`)
*   **`pages/`**: Contiene los componentes que actúan como páginas completas.
    *   `Home.jsx`: Página de inicio.
    *   `Login.jsx`: Pantalla de inicio de sesión.
*   **`services/`**: (`api.js`) Destinada a contener la lógica de conexión con APIs externas (Axios). Actualmente preparada como placeholder.
*   **`router/`**: (`index.js`) Carpeta para configuraciones avanzadas de rutas en futuras sesiones.
*   **`store/`**: (`store.js`) Carpeta reservada para la gestión del estado global (Context API o similar) en futuras sesiones.

## 🎯 Objetivos cumplidos (Sesión 1)
*   ✅ Creación del proyecto con Vite.
*   ✅ Instalación de `react-router-dom` y `axios`.
*   ✅ Arquitectura de carpetas escalable.
*   ✅ Configuración de Router básico y navegación SPA.
