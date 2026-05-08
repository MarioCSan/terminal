# Terminal Portfolio - Quick Start 🚀

Tu terminal interactiva está lista. Aquí está cómo usarla:

## Instalación rápida

```bash
# Ya está instalada, solo inicia el servidor:
npm run dev
```

Abre tu navegador en: **http://localhost:5173**

## Características principales

✨ **Terminal a pantalla completa** - Ocupa toda la pantalla
🌐 **Bilingüe** - Alterna entre Español e Inglés
🎨 **5 temas** - Light, Dark, Synthwave, Barbie, Obi-Wan
⚡ **En vivo** - Los cambios se actualizan automáticamente
💾 **Persistente** - Recuerda tus preferencias

## Comandos disponibles

### Información personal
```bash
help         # Lista todos los comandos
about        # Sobre ti
skills       # Habilidades técnicas
projects     # Proyectos destacados
experience   # Experiencia profesional
education    # Formación académica
contact      # Información de contacto
whoami       # Usuario actual
ls           # Listar todos los comandos
```

### Personalización
```bash
themes       # Ver temas disponibles y cambiar
languages    # Cambiar entre es/en
clear        # Limpiar pantalla
```

## Ejemplos de uso

### Ver información
```
$ help
$ about
$ skills
$ contact
```

### Cambiar tema a Synthwave
```
$ themes synth
✨ Switched to synthwave theme ✨
```

### Cambiar a inglés
```
$ languages en
🌐 Language changed to English
```

### Cambiar tema a Barbie
```
$ themes barbie
✨ Switched to Barbie mode 💖
```

## Atajos de teclado

- **↑ Flecha arriba** - Comando anterior
- **↓ Flecha abajo** - Comando siguiente
- **Enter** - Ejecutar comando

## Temas disponibles

| # | Nombre | Colores | Estilo |
|---|--------|---------|--------|
| 1 | Light | Blanco & Azul | Claro y limpio |
| 2 | Dark | Gris & Azul | Profesional |
| 3 | Synth | Magenta & Cyan | Cyberpunk/80s |
| 4 | Barbie | Rosa & Magenta | Divertido y colorido |
| 5 | Obi | Azul & Oro | Elegante |

## Build para producción

Cuando quieras deployar:

```bash
npm run build
```

Los archivos compilados estarán en `dist/` - puedes copiarlos a cualquier hosting estático (Netlify, Vercel, GitHub Pages, etc).

## Personalización

Ver `PERSONALIZATION_GUIDE.md` para:
- Cambiar información personal
- Agregar nuevos comandos
- Crear temas custom
- Agregar idiomas nuevos

## Estructura del proyecto

```
terminal/
├── src/
│   ├── components/      # Terminal (componente principal)
│   ├── context/         # Idioma y Tema
│   ├── data/           # Comandos
│   ├── styles/         # CSS y temas
│   └── App.tsx
├── package.json
├── vite.config.ts
├── tsconfig.json
└── README.md
```

## Próximas mejoras sugeridas

- [ ] Agregar más comandos (cv, achievements, etc)
- [ ] Sistema de búsqueda (Ctrl+F)
- [ ] Animaciones más elaboradas
- [ ] Sonidos de terminal
- [ ] Exportar CV a PDF
- [ ] Mini juegos

## Soporte

Si tienes problemas:
1. Asegúrate de tener Node.js 18+
2. Ejecuta `npm install` de nuevo
3. Limpia la caché del navegador (Ctrl+Shift+Del)
4. Reinicia el servidor (`npm run dev`)

---

**Tip**: Tus cambios de tema e idioma se guardan automáticamente. ¡Diviértete personalizando! 🎉
