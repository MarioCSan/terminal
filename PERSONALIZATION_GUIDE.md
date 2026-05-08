# Guía de Personalización - Terminal Portfolio

Esta guía te muestra cómo personalizar la terminal para que sea totalmente tuya.

## 1. Cambiar información personal

### Editar datos de portfolio en `src/data/terminalCommands.ts`

```typescript
export const terminalCommands: Record<'es' | 'en', TerminalCommands> = {
  es: {
    about: [
      '> Tu Nombre Aquí',
      '> Tu Título Profesional',
      '> Descripción de ti',
      '> Años de experiencia',
      '> Tu frase motivacional ✨',
    ],
    skills: [
      '> Backend: Tu stack aquí',
      '> Frontend: Tus frameworks',
      '> DevOps: Tus herramientas',
    ],
    contact: [
      '> Email: tu.email@example.com',
      '> GitHub: github.com/tuusuario',
      '> LinkedIn: linkedin.com/in/tu-nombre',
      '> Portfolio: tuportfolio.com',
    ],
    // ... más comandos
  },
};
```

## 2. Agregar nuevos comandos

### Paso 1: Editar la interfaz TerminalCommands

En `src/data/terminalCommands.ts`, agrega tu comando a la interfaz:

```typescript
export interface TerminalCommands {
  help: string[]
  about: string[]
  // ... comandos existentes
  cv: string[]              // ← Tu nuevo comando
  achievements: string[]    // ← Otro nuevo
}
```

### Paso 2: Agregar contenido en ambos idiomas

```typescript
export const terminalCommands: Record<'es' | 'en', TerminalCommands> = {
  es: {
    // ... comandos existentes
    cv: [
      '> CV - Curriculum Vitae',
      '> Disponible en: mi-portfolio.com/cv.pdf',
      '> O solicitalo por email',
    ],
    achievements: [
      '> 🏆 Premios y Reconocimientos:',
      '> - Mejor Proyecto 2024',
      '> - Developer del Año',
      '> - Speaker en TechConf 2023',
    ],
  },
  en: {
    cv: [
      '> CV - Curriculum Vitae',
      '> Available at: my-portfolio.com/cv.pdf',
      '> Or request it by email',
    ],
    achievements: [
      '> 🏆 Awards and Recognition:',
      '> - Best Project 2024',
      '> - Developer of the Year',
      '> - Speaker at TechConf 2023',
    ],
  },
};
```

### Paso 3: Actualizar el comando `ls` y `help`

Asegúrate de agregar tu comando a las listas:

```typescript
es: {
  help: [
    '> Comandos disponibles:',
    '  about      - Sobre Mario',
    // ... otros
    '  cv         - Descargar CV',              // ← Nuevo
    '  achievements - Logros y premios',      // ← Nuevo
  ],
  ls: [
    'about',
    'skills',
    'cv',                                      // ← Nuevo
    'achievements',                            // ← Nuevo
    // ...
  ],
}
```

## 3. Crear un nuevo tema

### Paso 1: Definir variables CSS en `src/styles/globals.css`

```css
/* My Custom Theme */
html[data-theme="mycustom"] {
  --primary: #FF6B6B;
  --primary-dark: #EE5A52;
  --primary-light: #FF8787;
  --accent-color: #4ECDC4;

  --bg-primary: #1A1A2E;
  --bg-secondary: #16213E;
  --bg-tertiary: #0F3460;
  --bg-terminal: #1A1A2E;
  --bg-header: #16213E;

  --text-primary: #EAEAEA;
  --text-secondary: #FF6B6B;
  --text-tertiary: #4ECDC4;
}
```

### Paso 2: Agregar efectos especiales en `src/styles/themes.css`

```css
html[data-theme="mycustom"] body {
  background-color: #1A1A2E;
  color: #EAEAEA;
}

html[data-theme="mycustom"] h1,
html[data-theme="mycustom"] h2,
html[data-theme="mycustom"] h3 {
  text-shadow: 0 0 15px rgba(255, 107, 107, 0.4);
  color: #FF6B6B;
}

html[data-theme="mycustom"] .terminal {
  box-shadow: 0 0 25px rgba(78, 205, 196, 0.2), 0 20px 60px rgba(0, 0, 0, 0.8);
}
```

### Paso 3: Actualizar el tipo Theme

En `src/context/ThemeContext.tsx`:

```typescript
export type Theme = 'light' | 'dark' | 'synth' | 'barbie' | 'obi' | 'mycustom'
```

### Paso 4: Agregar opción en Terminal.tsx

En `src/components/Terminal.tsx`, en la función `executeCommand`:

```typescript
} else if (themeArg === '6' || themeArg === 'mycustom') {
  setTheme('mycustom')
  output = ['✨ Switched to My Custom theme ✨']
```

Y en `terminalCommands.ts`, actualiza la lista de temas:

```typescript
themes: [
  '> Temas disponibles:',
  '  1) light     - Light theme',
  '  2) dark      - Dark theme',
  '  3) synth     - Synthwave mode',
  '  4) barbie    - Barbie mode',
  '  5) obi       - Obi-Wan theme',
  '  6) mycustom  - My Custom theme ✨',  // ← Nuevo
  '',
  '> Uso: themes [número o nombre]',
],
```

## 4. Cambiar colores de un tema existente

### Ejemplo: Modificar Dark Theme

En `src/styles/globals.css`:

```css
html[data-theme="dark"] {
  --primary: #00FF00;           /* Verde neon */
  --primary-dark: #00CC00;
  --primary-light: #00FFFF;
  --accent-color: #FFFF00;      /* Amarillo neon */

  --bg-primary: #000000;
  --bg-secondary: #111111;
  --bg-tertiary: #222222;
  --bg-terminal: #000000;
  --bg-header: #111111;

  --text-primary: #00FF00;
  --text-secondary: #00CCCC;
  --text-tertiary: #666666;
}
```

## 5. Cambiar el usuario de la terminal

En `src/components/Terminal.tsx`:

```typescript
<div className={styles.header}>
  <h3>tuusuario@portfolio:~$</h3>  {/* ← Cambia 'mario' */}
  <div className={styles.themeIndicator}>{theme}</div>
</div>
```

También en `src/data/terminalCommands.ts`:

```typescript
whoami: [
  '$ whoami',
  'tuusuario@portfolio:~$',  {/* ← Actualiza */}
],
```

## 6. Cambiar tipografía

En `src/styles/globals.css`:

```css
body {
  font-family: 'Your Font Name', sans-serif;  /* ← Cambia aquí */
}

.output {
  font-family: 'Courier New', monospace;  /* ← Para monospace */
}
```

## 7. Agregar idiomas adicionales

### Paso 1: Actualizar tipos en `terminalCommands.ts`

```typescript
export const terminalCommands: Record<'es' | 'en' | 'fr', TerminalCommands> = {
  es: { /* ... */ },
  en: { /* ... */ },
  fr: {
    help: ['> Commandes disponibles:', /* ... */ ],
    // ... más comandos en francés
  },
};
```

### Paso 2: Actualizar AppContext para soportar nuevo idioma

```typescript
type Language = 'es' | 'en' | 'fr'  // ← Agregar 'fr'
```

## 8. Ejemplos de paletas de color

### Cyberpunk Rosa-Cian
```css
--primary: #FF10F0;
--accent-color: #00F5FF;
--bg-primary: #0A0E27;
```

### Minimalista Blanco-Gris
```css
--primary: #333333;
--accent-color: #666666;
--bg-primary: #FFFFFF;
```

### Gaming Verde-Púrpura
```css
--primary: #00FF41;
--accent-color: #6A0DAD;
--bg-primary: #0D0D0D;
```

### Profesional Azul-Plateado
```css
--primary: #1E90FF;
--accent-color: #C0C0C0;
--bg-primary: #1A1A2E;
```

## 9. Probar cambios

Todos los cambios en desarrollo se recargan automáticamente:

```bash
npm run dev
```

Solo edita los archivos y verás los cambios en el navegador al instante.

## 10. Build para producción

Cuando tengas tu terminal personalizada lista:

```bash
npm run build
# Los archivos compilados estarán en la carpeta 'dist/'
```

Puedes desplegar el contenido de `dist/` en cualquier hosting estático.

---

**Tip**: Recuerda que los temas se guardan en localStorage, así que tus cambios de tema persisten entre sesiones. ¡Diviértete personalizando!
