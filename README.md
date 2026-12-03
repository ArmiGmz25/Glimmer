# ✨ Glimmer

**Un lector de EPUB de escritorio, hecho para leer cómodo en la oscuridad.**

![Estado](https://img.shields.io/badge/estado-en%20desarrollo-orange)
![Tauri](https://img.shields.io/badge/Tauri-2-24C8DB?logo=tauri&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)

> 🚧 **Proyecto en construcción.** Glimmer todavía no es usable: se está construyendo fase por fase como proyecto de aprendizaje de React. El roadmap de abajo muestra en qué punto va.

---

## ¿Por qué?

Muchos lectores de escritorio no tienen tema oscuro, o lo tienen a medias: oscurecen la interfaz pero dejan la página en blanco brillante. Glimmer nace de una necesidad concreta: leer libros largos (de miles de páginas, con notas y referencias cruzadas) por horas sin cansar la vista.

## Lo que va a tener

- 📖 Abrir archivos EPUB con texto que se ajusta a la ventana
- 🌙 Temas **claro, sepia, oscuro y AMOLED**, aplicados también al texto del libro
- 🔤 Tamaño y tipo de letra ajustables
- 📑 Índice lateral para saltar entre capítulos
- 🔖 Recuerda el último libro y la posición exacta donde te quedaste
- 🔗 Ligas internas con botón **Atrás** (ideal para ir de un texto a sus notas y regresar)
- 🔍 Búsqueda de texto en todo el libro
- 🪶 App ligera e instalable para Windows

## Stack

| Pieza | Para qué |
| --- | --- |
| [React](https://react.dev) + TypeScript | La interfaz |
| [Vite](https://vite.dev) | Servidor de desarrollo y empaquetado |
| [Tauri 2](https://v2.tauri.app) | App de escritorio nativa y acceso a archivos |
| [foliate-js](https://github.com/johnfactotum/foliate-js) | Lectura y paginación del EPUB |
| pnpm | Gestión de dependencias (scripts de instalación bloqueados por defecto) |

## Roadmap

- [x] **Fase 0** — Proyecto base con Tauri + React
- [ ] **Fase 1** — Abrir un archivo EPUB
- [ ] **Fase 2** — Mostrar el libro en pantalla
- [ ] **Fase 3** — Navegación por páginas y barra de progreso
- [ ] **Fase 4** — Índice lateral
- [ ] **Fase 5** — Temas y tipografía
- [ ] **Fase 6** — Recordar libro, posición y preferencias
- [ ] **Fase 7** — Ligas internas e historial (Atrás / Adelante)
- [ ] **Fase 8** — Búsqueda
- [ ] **Fase 9** — Pulido e instalador

## Correr el proyecto

Requisitos: [Node.js](https://nodejs.org) LTS, [pnpm](https://pnpm.io), [Rust](https://rustup.rs) y, en Windows, Microsoft C++ Build Tools ("Desktop development with C++").

```bash
pnpm install
pnpm tauri dev     # modo desarrollo
pnpm tauri build   # genera el instalador
```

## Sobre este proyecto

Glimmer es un proyecto personal para aprender React construyendo algo real: cada fase del roadmap introduce conceptos nuevos (estado, efectos, contexto, custom hooks, reducers) aplicados a una función concreta de la app.

---

Hecho por [Armi](https://github.com/ArmiGmz25)
