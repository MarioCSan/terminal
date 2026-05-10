# Terminal Portfolio

<details open>
<summary><strong>🇬🇧 English</strong></summary>

## Interactive Terminal Portfolio

An interactive Linux-style terminal that showcases my portfolio as a backend developer. Supports switching between multiple visual themes in real time.

## Features

- Fully interactive terminal with custom commands
- 5 different themes: Light, Dark, Synthwave, Barbie, and Obi-Wan
- Real-time theme switching without page reload
- Command history navigation using arrow keys (up/down)
- Smooth typing and slide-in animations
- Persistent storage for selected theme and preferred language
- Bilingual support: English and Spanish
- Fully responsive for mobile and desktop

## Available Commands

| Command | Description |
|---|---|
| help | Show list of available commands |
| about | Personal information |
| skills | Technical skills |
| projects | Featured projects |
| experience | Professional experience |
| education | Academic background |
| contact | Contact information |
| themes | Change visual theme |
| ls | List all available commands |
| whoami | Show current user |
| clear | Clear terminal |

## Theme Usage

To switch themes, use the `themes` command:

```bash
themes                # Show available options
themes light          # Light theme
themes dark           # Dark theme
themes synth          # Synthwave mode
themes barbie         # Barbie mode
themes obi            # Obi-Wan Kenobi mode

# You can also use numbers:
themes 1              # Light
themes 2              # Dark
themes 3              # Synth
themes 4              # Barbie
themes 5              # Obi
```

## Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm build
```

## Project Structure

```txt
src/
├── components/
│   ├── Terminal.tsx           # Main terminal component
│   └── Terminal.module.css    # Terminal styles
├── context/
│   ├── AppContext.tsx         # App context (language)
│   └── ThemeContext.tsx       # Theme context
├── data/
│   └── terminalCommands.ts    # Command definitions
├── styles/
│   ├── globals.css            # Global styles
│   └── themes.css             # Theme definitions
├── App.tsx                    # Root component
└── main.tsx                   # Entry point
```

## Customization

### Add New Commands

Edit `src/data/terminalCommands.ts`:

```ts
export const terminalCommands: Record<'es' | 'en', TerminalCommands> = {
  es: {
    // Add your new command here
    mycommand: ['Output línea 1', 'Output línea 2'],
  },
  en: {
    mycommand: ['Output line 1', 'Output line 2'],
  },
};
```

Then update the interface in the same file:

```ts
export interface TerminalCommands {
  // ...
  mycommand: string[];
}
```

### Create New Themes

Edit `src/styles/globals.css` and add new CSS variables:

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

Then update the `Theme` type in `src/context/ThemeContext.tsx`:

```ts
export type Theme = 'light' | 'dark' | 'synth' | 'barbie' | 'obi' | 'mytheme'
```

## Keyboard Shortcuts

- Arrow Up: Navigate previous command history
- Arrow Down: Navigate next command history
- Enter: Execute command

## Supported Browsers

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge

## Technologies Used

- React 18.2 — UI library
- TypeScript — Static typing
- Vite — Build tool and development server
- CSS Modules — Scoped styles
- CSS Variables — Dynamic theme system

## License

MIT

</details>

---

<details>
<summary><strong>🇪🇸 Español</strong></summary>

## Terminal Portfolio

Una terminal interactiva estilo Linux que muestra tu portfolio como desarrollador backend. Permite cambiar entre múltiples temas visuales.

## Características

- Terminal interactiva completa con comandos personalizados
- 5 temas diferentes: Light, Dark, Synthwave, Barbie y Obi-Wan
- Cambio de temas en tiempo real sin recargar la página
- Historial de comandos con navegación usando flechas (arriba/abajo)
- Animaciones suaves de escritura y slide-in
- Almacenamiento persistente de tema e idioma preferido
- Bilingüe: Español e Inglés
- Totalmente responsivo para móvil y desktop

## Comandos disponibles

| Comando | Descripción |
|---|---|
| help | Muestra la lista de comandos disponibles |
| about | Información personal |
| skills | Habilidades técnicas |
| projects | Proyectos destacados |
| experience | Experiencia profesional |
| education | Formación académica |
| contact | Información de contacto |
| themes | Cambiar el tema visual |
| ls | Listar todos los comandos |
| whoami | Mostrar usuario actual |
| clear | Limpiar la terminal |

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

```txt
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

```ts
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

```ts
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

```ts
export type Theme = 'light' | 'dark' | 'synth' | 'barbie' | 'obi' | 'mytheme'
```

## Teclas de acceso rápido

- Flecha arriba: Navegar historial anterior
- Flecha abajo: Navegar historial siguiente
- Enter: Ejecutar comando

## Navegadores soportados

- Chrome/Chromium (recomendado)
- Firefox
- Safari
- Edge

## Tecnologías utilizadas

- React 18.2 — Librería UI
- TypeScript — Tipado estático
- Vite — Build tool y dev server
- CSS Modules — Estilos scoped
- CSS Variables — Sistema de temas dinámicos

## Licencia

MIT

</details>
