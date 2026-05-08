# Terminal Portfolio - Documentación para Claude Code

## Resumen del proyecto

Este es un proyecto de **terminal interactiva estilo Linux** que muestra el portfolio de Mario como ingeniero backend. Es una single-page application construida con React + Vite que simula una terminal real con comandos personalizados.

## Arquitectura

### Stack tecnológico
- **Frontend**: React 18.2 + TypeScript
- **Build**: Vite
- **Estilos**: CSS Modules + CSS Variables para temas dinámicos
- **Estado**: React Context (AppContext para idioma, ThemeContext para temas)

### Estructura de carpetas
```
src/
├── components/      # Componentes React (solo Terminal)
├── context/         # Contextos de React
├── data/           # Datos de comandos
├── styles/         # Estilos CSS
└── main.tsx        # Entrada de la app
```

## Características principales

1. **Terminal interactiva**: Simula un shell de Linux
2. **Sistema de comandos**: Basado en datos en `terminalCommands.ts`
3. **5 temas**: Light, Dark, Synthwave, Barbie, Obi-Wan (temas CSS variables)
4. **Bilingüe**: Soporta ES e EN
5. **Persistencia**: Almacena tema e idioma en localStorage
6. **Historial**: Navegación de comandos con flechas

## Cómo funciona

### Flujo de comandos
1. Usuario escribe en el input
2. Al presionar Enter, se llama a `executeCommand()`
3. Se busca el comando en `terminalCommands[language]`
4. Se crea un objeto Command con input + output
5. El output se anima línea por línea (50ms de delay)
6. El comando se agrega al historial

### Temas
- Se definen como CSS variables en `globals.css`
- Se aplican dinámicamente con `data-theme` en el HTML
- Se persisten en localStorage
- Cambio instantáneo sin recargar

## Cambios futuros posibles

- Agregar más comandos (cv, certifications, etc)
- Historial visual mejorado
- Búsqueda de comandos
- Modo dark automático basado en preferencias del SO
- Exportar historial a PDF
- Animaciones más complejas

## Notas de desarrollo

- **No hay dependencias externas más allá de React**: Estilos puro CSS
- **CSS Modules**: Evita conflictos de nombres
- **TypeScript strict**: Tipado completo
- **Sin mocks ni librerías de UI**: Componentes vanilla React

## Comandos útiles

```bash
npm run dev        # Iniciar desarrollo (http://localhost:5173)
npm run build      # Compilar para producción
npm run preview    # Previsualizar build
npm install        # Instalar dependencias
```
