# Control de Flujo en C++ — Presentación Web Interactiva

Presentación web interactiva para una exposición universitaria de **Programación de Computadores** sobre `break`, `switch` y `case` en C++.

## Ejecutar localmente

```bash
npm install
npm run dev
```

Abrir el navegador en la URL que aparece en la terminal (normalmente `http://localhost:5173`).

## Desplegar en Netlify

1. Subir el proyecto a un repositorio de GitHub.
2. En Netlify: **Add new site → Import an existing project**.
3. Configurar:
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
4. Click en **Deploy**.

Alternativamente, arrastrar la carpeta `dist` (generada con `npm run build`) directamente en [app.netlify.com/drop](https://app.netlify.com/drop).

## Controles

| Tecla | Acción |
|-------|--------|
| `→` / `PageDown` / `Espacio` | Siguiente |
| `←` / `PageUp` | Anterior |
| `F` | Pantalla completa |
| `Esc` | Salir de pantalla completa / cerrar menú |
| `Home` / `End` | Primera / última diapositiva |

## Estructura

- **15 diapositivas** con explicaciones, 6 ejemplos de C++ (2 de `break`, 2 de `switch`, 2 de `case`) y un ejemplo integrador.
- Bloques de código con resaltado de sintaxis, números de línea, botón copiar y simulación de ejecución.
- Navegación por teclado, menú lateral, vista de diapositivas y modo presentación.
