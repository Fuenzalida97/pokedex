# PokéGrid Pokédex App 🕹️

Una aplicación web responsive construida con React que consume la [PokeAPI](https://pokeapi.co/) para crear una Pokédex funcional, inspirada en los diseños clásicos de los videojuegos. Este proyecto fue desarrollado como parte del desafío técnico de Pinflag.

## ✨ Vistas Principales

| Vista Principal (Grid) | Vista de Detalles (Pokédex) | Vista Móvil |
| :---: | :---: | :---: |
| ![PokeGrid View](./.github/screenshots/grid-desktop.png) | ![Pokedex View](./.github/screenshots/pokedex-detail.png) | ![Mobile View](./.github/screenshots/grid-mobile.png) |

---

## 🚀 Características

* **Grid de Pokémon:** Visualiza una lista paginada de Pokémon.
* **Búsqueda Automática:** Filtra Pokémon por nombre mientras escribes, gracias a un hook `useDebounce`.
* **Sistema de Favoritos:** Añade o quita Pokémon de una lista de favoritos persistente en la sesión.
* **Filtro por Favoritos:** Un botón para mostrar únicamente los Pokémon guardados.
* **Página de Detalles:** Una vista detallada para cada Pokémon con un diseño inspirado en el estilo clásico de Game Boy Advance.
* **Diseño Responsive:** La interfaz se adapta correctamente a dispositivos móviles y de escritorio.
* **Tests Unitarios:** Pruebas para el componente principal `PokeGridPage` para asegurar su correcto funcionamiento.

---

## 💻 Tech Stack

* **Frontend:** React, React Router
* **Build Tool:** Vite
* **Estilos:** Tailwind CSS
* **Cliente HTTP:** Axios
* **Manejo de Estado:** React Context API, Hooks personalizados
* **Testing:** Vitest, React Testing Library

---

## 🏁 Cómo Empezar

Sigue estos pasos para ejecutar el proyecto en tu máquina local.

### **Prerrequisitos**

* Node.js (versión 18 o superior)
* npm (o tu gestor de paquetes preferido)

### **Instalación**

1.  **Clona el repositorio:**
    ```bash
    git clone https://github.com/Fuenzalida97/pokedex
    ```

2.  **Navega al directorio del proyecto:**
    ```bash
    cd pokedex
    ```

3.  **Instala las dependencias:**
    ```bash
    npm install
    ```

4.  **Ejecuta el servidor de desarrollo:**
    ```bash
    npm run dev
    ```
    La aplicación debería abrirse automáticamente en `http://localhost:5173`.

---

## 🧪 Ejecutando los Tests

Este proyecto incluye tests unitarios para el componente `PokeGridPage` para verificar su renderizado en diferentes estados (carga, con datos, sin datos).

Para ejecutar los tests, usa el siguiente comando:
```bash
npm test
```