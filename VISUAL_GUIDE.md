# Guía Visual - Terminal Portfolio

## Aspecto de la Terminal

```
┌────────────────────────────────────────────────────────┐
│ mario@portfolio:~$                           dark      │
├────────────────────────────────────────────────────────┤
│                                                        │
│ Welcome to Mario's Terminal Portfolio                 │
│ Type "help" for available commands                    │
│ Current theme: dark                                  │
│                                                        │
│ $ help                                                │
│ > Comandos disponibles:                              │
│   about      - Sobre Mario                           │
│   skills     - Habilidades técnicas                  │
│   projects   - Proyectos destacados                  │
│   experience - Experiencia profesional               │
│   education  - Formación académica                   │
│   contact    - Información de contacto               │
│   themes     - Cambiar tema 🎨                        │
│   clear      - Limpiar terminal                      │
│   ls         - Listar comandos                       │
│   whoami     - Usuario actual                        │
│                                                        │
│ $ about                                               │
│ > Mario Canales Sánchez                              │
│ > Ingeniero Backend & Arquitecto Cloud               │
│ > Construyendo sistemas robustos y escalables        │
│ > 10+ años de experiencia                            │
│ > La lógica es hermosa ✨                             │
│                                                        │
│ $ themes                                              │
│ > Temas disponibles:                                 │
│   1) light   - Tema claro (blanco & azul)            │
│   2) dark    - Tema oscuro (gris & azul)             │
│   3) synth   - Modo synthwave (magenta & cyan)       │
│   4) barbie  - Modo Barbie (rosa & magenta) 💖       │
│   5) obi     - Obi-Wan Kenobi (azul & oro) ⚔️        │
│                                                        │
│ $ themes synth                                        │
│ ✨ Switched to synthwave theme ✨                     │
│                                                        │
│ $ _                                                   │
│                                                        │
└────────────────────────────────────────────────────────┘
```

## Temas disponibles

### 1. Light Theme 🌞
- **Fondo**: Blanco puro
- **Texto**: Azul oscuro
- **Contraste**: Alto y legible
- **Mejor para**: Ambientes bien iluminados

### 2. Dark Theme 🌙 (Default)
- **Fondo**: Gris muy oscuro (#0f1419)
- **Texto**: Gris claro
- **Contraste**: Bueno para ojos cansados
- **Mejor para**: Ambientes oscuros

### 3. Synthwave Theme ✨
- **Paleta**: Magenta + Cian
- **Fondo**: Azul marino oscuro
- **Efecto**: Text-shadow con brillo
- **Mejor para**: Estética cyberpunk/retro 80s

### 4. Barbie Theme 💖
- **Paleta**: Rosa + Magenta
- **Fondo**: Rosa claro
- **Efecto**: Colores pastel vibrantes
- **Mejor para**: Algo divertido y vibrante

### 5. Obi-Wan Theme ⚔️
- **Paleta**: Azul + Oro
- **Fondo**: Azul marino oscuro
- **Efecto**: Elegante y profesional
- **Mejor para**: Presentaciones formales

## Ejemplos de uso

### Ver información personal
```bash
$ about
> Mario Canales Sánchez
> Ingeniero Backend & Arquitecto Cloud
> Construyendo sistemas robustos y escalables
> 10+ años de experiencia
> La lógica es hermosa ✨
```

### Ver habilidades técnicas
```bash
$ skills
> Backend & Cloud: .NET 8/9, C#, Azure Services, Docker, Kubernetes
> Bases de datos: SQL Server, PostgreSQL, CosmosDB, Redis
> Frontend: React, TypeScript, Next.js, Tailwind CSS
> DevOps: CI/CD, GitHub Actions, Terraform, Azure DevOps
```

### Cambiar a tema Synthwave
```bash
$ themes synth
✨ Switched to synthwave theme ✨
```

### Ver historial de comandos
Usa las **flechas del teclado**:
- **↑** (Arriba): Comando anterior
- **↓** (Abajo): Comando siguiente

### Limpiar terminal
```bash
$ clear
```

## Características especiales

✨ **Animación de escritura**: Los outputs se muestran línea por línea con una pequeña pausa
🎨 **Cambio de tema dinámico**: Los temas cambian instantáneamente sin recargar
💾 **Persistencia**: Tu tema preferido se guarda y se recuerda
🌐 **Bilingüe**: Soporta español e inglés (fácil agregar más idiomas)
⌨️ **Navegación por historial**: Como en una terminal real

## Responsive Design

La terminal se adapta a cualquier tamaño de pantalla:
- **Desktop**: Ancho máximo de 1000px
- **Tablet**: Escala óptima
- **Mobile**: 100% de ancho con padding

## Accesibilidad

- Fuente monoespaciada clara (JetBrains Mono)
- Buena relación de contraste
- Navegación completa con teclado
- Scrolling suave para leer historial

## Próximas mejoras sugeridas

- [ ] Agregar más comandos (cv, certifications)
- [ ] Búsqueda rápida de comandos
- [ ] Exportar CV en PDF desde terminal
- [ ] Animaciones más elaboradas
- [ ] Soporte para comandos con argumentos
- [ ] Sistema de "mini juegos" en la terminal
