# Terminal Portfolio

Una terminal interactiva estilo Linux que muestra tu portfolio como ingeniero backend. Permite cambiar entre múltiples temas visuales.

## Características

- **Terminal interactiva completa** con comandos personalizados
- **5 temas diferentes**: Light, Dark, Synthwave, Barbie y Obi-Wan
- **Cambio de temas en tiempo real** sin recargar la página
- **Historial de comandos** con navegación usando flechas (arriba/abajo)
- **Animaciones suaves** de escritura y slide-in
- **Almacenamiento persistente** de tema e idioma preferido
- **Bilingüe**: Español e Inglés
- **Totalmente responsivo** para móvil y desktop

## Comandos disponibles

| Comando | Descripción |
|---------|------------|
| `help` | Muestra la lista de comandos disponibles |
| `about` | Información personal |
| `skills` | Habilidades técnicas |
| `projects` | Proyectos destacados |
| `experience` | Experiencia profesional |
| `education` | Formación académica |
| `contact` | Información de contacto |
| `themes` | Cambiar el tema visual |
| `ls` | Listar todos los comandos |
| `whoami` | Mostrar usuario actual |
| `clear` | Limpiar la terminal |

## Uso de temas

Para cambiar de tema, usa el comando `themes`:

```bash
themes                # Muestra opciones disponibles
themes light          # Tema claro
themes dark           # Tema oscuro
themes synth          # Modo Synthwave
themes barbie         # Modo Barbie
themes obi            # Tema Obi-Wan Kenobi

# También puedes usar números:
themes 1              # Light
themes 2              # Dark
themes 3              # Synth
themes 4              # Barbie
themes 5              # Obi
```

## Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm run dev

# Compilar para producción
npm build
```

## Estructura del proyecto

```
src/
├── components/
│   ├── Terminal.tsx           # Componente principal de la terminal
│   └── Terminal.module.css    # Estilos de la terminal
├── context/
│   ├── AppContext.tsx         # Contexto de aplicación (idioma)
│   └── ThemeContext.tsx       # Contexto de temas
├── data/
│   └── terminalCommands.ts    # Definición de comandos
├── styles/
│   ├── globals.css            # Estilos globales
│   └── themes.css             # Definición de temas CSS
├── App.tsx                    # Componente raíz
└── main.tsx                   # Punto de entrada
```

## Personalización

### Agregar nuevos comandos

Edita `src/data/terminalCommands.ts`:

```typescript
export const terminalCommands: Record<'es' | 'en', TerminalCommands> = {
  es: {
    // Agrega tu nuevo comando aquí
    mycommand: ['Output línea 1', 'Output línea 2'],
  },
  en: {
    mycommand: ['Output line 1', 'Output line 2'],
  },
};
```

Luego agrega la interfaz en el mismo archivo:

```typescript
export interface TerminalCommands {
  // ...
  mycommand: string[];
}
```

### Crear nuevos temas

Edita `src/styles/globals.css` y agrega nuevas variables CSS:

```css
html[data-theme="mytheme"] {
  --primary: #color1;
  --primary-dark: #color2;
  --primary-light: #color3;
  --accent-color: #color4;
  --bg-primary: #bg1;
  --bg-secondary: #bg2;
  --bg-tertiary: #bg3;
  --bg-terminal: #bg1;
  --bg-header: #bg2;
  --text-primary: #text1;
  --text-secondary: #text2;
  --text-tertiary: #text3;
}
```

Luego actualiza el tipo `Theme` en `src/context/ThemeContext.tsx`:

```typescript
export type Theme = 'light' | 'dark' | 'synth' | 'barbie' | 'obi' | 'mytheme'
```

## Teclas de acceso rápido

- **Flecha arriba**: Navegar historial anterior
- **Flecha abajo**: Navegar historial siguiente
- **Enter**: Ejecutar comando

## Navegadores soportados

- Chrome/Chromium (recomendado)
- Firefox
- Safari
- Edge

## Tecnologías utilizadas

- **React 18.2** - Librería UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **CSS Modules** - Estilos scoped
- **CSS Variables** - Sistema de temas dinámicos

## Licencia

MIT
