# Referencia de Comandos - Terminal Portfolio

## Todos los comandos disponibles

### 📋 Información Personal (6 comandos)

#### `about`
Muestra información personal básica
```bash
$ about
> Mario Canales Sánchez
> Ingeniero Backend & Arquitecto Cloud
> Construyendo sistemas robustos y escalables
> 10+ años de experiencia
> La lógica es hermosa ✨
```

#### `skills`
Muestra habilidades técnicas por categoría
```bash
$ skills
> Backend & Cloud: .NET 8/9, C#, Azure Services, Docker, Kubernetes
> Bases de datos: SQL Server, PostgreSQL, CosmosDB, Redis
> Frontend: React, TypeScript, Next.js, Tailwind CSS
> DevOps: CI/CD, GitHub Actions, Terraform, Azure DevOps
```

#### `projects`
Muestra proyectos destacados
```bash
$ projects
> Cache Distribuido - 50K req/s throughput
> Procesador de Pagos en Tiempo Real - 2M transacciones diarias
> Plataforma de Análisis - 1B+ eventos diarios
> API Gateway con Service-Mesh - 50K conexiones concurrentes
```

#### `experience`
Muestra experiencia profesional
```bash
$ experience
> Senior Backend Engineer @ TechCorp (2020-2025)
  - Arquitecto de sistemas distribuidos con .NET y Azure
> Full Stack Developer @ StartupXYZ (2018-2020)
  - Desarrollo de plataforma SaaS con React y Node.js
> Junior Developer @ Company (2015-2018)
  - Primeras experiencias con C# y SQL Server
```

#### `education`
Muestra formación académica
```bash
$ education
> Ingeniería en Sistemas Computacionales
> Certificaciones:
  - Azure Solutions Architect Expert
  - AWS Certified Solutions Architect
  - Kubernetes Administrator
```

#### `contact`
Muestra información de contacto
```bash
$ contact
> Email: canalessanchezmario@gmail.com
> GitHub: github.com/mariocdev
> LinkedIn: linkedin.com/in/mario-canales
> Twitter: @mariocdev
```

---

### 📂 Navegación & Sistema (6 comandos)

#### `ls` ⭐ NUEVO - Estructura realista
Muestra carpetas en formato estándar de terminal
```bash
$ ls
total 48
drwxr-xr-x  5 mario mario  4096 May  8 18:45 .
drwxr-xr-x  3 mario mario  4096 May  8 18:00 ..
drwxr-xr-x  2 mario mario  4096 May  8 18:45 about
drwxr-xr-x  2 mario mario  4096 May  8 18:45 contact
drwxr-xr-x  2 mario mario  4096 May  8 18:45 education
drwxr-xr-x  2 mario mario  4096 May  8 18:45 experience
drwxr-xr-x  2 mario mario  4096 May  8 18:45 projects
drwxr-xr-x  2 mario mario  4096 May  8 18:45 skills
-rw-r--r--  1 mario mario   156 May  8 18:45 README.md
```

Muestra:
- `d` = directorio (carpeta)
- `-` = archivo
- Permisos `rwxr-xr-x`
- Propietario y grupo
- Tamaño en bytes
- Fecha y hora
- Nombre del archivo/carpeta

#### `tree` ⭐ NUEVO - Estructura jerárquica
Muestra árbol completo de directorios
```bash
$ tree
mario@portfolio:~/
├── about/
│   ├── personal-info.md
│   └── background.txt
├── skills/
│   ├── backend.txt
│   ├── frontend.txt
│   ├── devops.txt
│   └── databases.txt
├── projects/
│   ├── distributed-cache.md
│   ├── payment-processor.md
│   ├── analytics-platform.md
│   └── api-gateway.md
├── experience/
│   ├── techcorp-2020-2025.txt
│   ├── startupxyz-2018-2020.txt
│   └── company-2015-2018.txt
├── education/
│   ├── degree.txt
│   └── certifications/
│       ├── azure.txt
│       ├── aws.txt
│       └── kubernetes.txt
├── contact/
│   └── links.txt
├── README.md
├── ABOUT.md
├── CV.pdf
└── portfolio.html
```

#### `whoami`
Muestra usuario actual
```bash
$ whoami
$ whoami
mario@portfolio:~$
```

#### `help`
Muestra lista de todos los comandos disponibles
```bash
$ help
> Comandos disponibles:
  about      - Sobre Mario
  skills     - Habilidades técnicas
  projects   - Proyectos destacados
  experience - Experiencia profesional
  education  - Formación académica
  contact    - Información de contacto
  themes     - Cambiar tema 🎨
  languages  - Cambiar idioma 🌐
  ls         - Listar carpetas (long format)
  tree       - Mostrar estructura de directorios
  whoami     - Usuario actual
  clear      - Limpiar terminal
```

#### `clear`
Limpia toda la terminal
```bash
$ clear
(pantalla vacía)
```

---

### 🎨 Personalización (2 comandos)

#### `themes` - Cambiar tema visual
Muestra temas disponibles o cambia a uno
```bash
$ themes
> Temas disponibles:
  1) light   - Tema claro (blanco & azul)
  2) dark    - Tema oscuro (gris & azul)
  3) synth   - Modo synthwave (magenta & cyan)
  4) barbie  - Modo Barbie (rosa & magenta) 💖
  5) obi     - Obi-Wan Kenobi (azul & oro) ⚔️
  6) matrix  - The Matrix (verde neon) 🟢
  7) ubuntu  - Ubuntu (naranja & blanco) 🟠

> Uso: themes [número o nombre]
> Ejemplo: themes synth o themes 3
```

Ejemplos:
```bash
$ themes 1              # → light theme
$ themes dark           # → dark theme
$ themes synth          # → synthwave
$ themes barbie         # → barbie mode
$ themes obi            # → obi-wan theme
$ themes matrix         # → matrix theme (NUEVO)
$ themes ubuntu         # → ubuntu theme (NUEVO)
```

#### `languages` - Cambiar idioma
Cambia entre Español e Inglés
```bash
$ languages
> Idiomas disponibles:
  es - Español
  en - English

> Uso: languages [idioma]
> Ejemplo: languages en
```

Ejemplos:
```bash
$ languages es          # Cambiar a Español
$ languages en          # Change to English
```

---

## Atajos de teclado

| Atajo | Función |
|-------|---------|
| **↑** Flecha arriba | Comando anterior (historial) |
| **↓** Flecha abajo | Comando siguiente (historial) |
| **Enter** | Ejecutar comando |

---

## Temas disponibles (7 total)

### 1️⃣ Light - Tema Claro
```bash
$ themes light
```
- **Colores**: Blanco fondo, azul texto
- **Uso**: Ambientes bien iluminados
- **Atmósfera**: Limpio y minimalista

### 2️⃣ Dark - Tema Oscuro (DEFAULT)
```bash
$ themes dark
```
- **Colores**: Gris oscuro fondo, gris claro texto
- **Uso**: Default, profesional
- **Atmósfera**: Amable con la vista

### 3️⃣ Synth - Synthwave
```bash
$ themes synth
```
- **Colores**: Magenta y Cyan
- **Uso**: Creativo, retro 80s
- **Atmósfera**: Cyberpunk/vaporwave

### 4️⃣ Barbie - Modo Barbie
```bash
$ themes barbie
```
- **Colores**: Rosa y Magenta
- **Uso**: Divertido, casual
- **Atmósfera**: Vibrante y alegre

### 5️⃣ Obi - Obi-Wan Kenobi
```bash
$ themes obi
```
- **Colores**: Azul y Oro
- **Uso**: Formal, elegante
- **Atmósfera**: Jedi-like sophistication

### 6️⃣ Matrix - The Matrix ⭐ NUEVO
```bash
$ themes matrix
🟢 Welcome to the Matrix 🟢
```
- **Colores**: Verde neon en fondo negro
- **Uso**: Tech, hacker aesthetic
- **Atmósfera**: "You've taken the green pill"

### 7️⃣ Ubuntu - Ubuntu Linux ⭐ NUEVO
```bash
$ themes ubuntu
🟠 Welcome to Ubuntu 🟠
```
- **Colores**: Naranja Ubuntu, blanco
- **Uso**: Linuxero, profesional
- **Atmósfera**: "I'm a Linux user"

---

## Flujo de uso típico

```bash
# 1. Ver ayuda
$ help

# 2. Ver estructura
$ ls
$ tree

# 3. Conocer al desarrollador
$ about
$ skills

# 4. Ver experiencia
$ experience
$ projects

# 5. Contacto
$ contact

# 6. Personalizar
$ themes matrix      # Cambiar tema
$ languages en       # Cambiar a inglés

# 7. Ver datos en nuevo tema/idioma
$ about
$ skills

# 8. Limpiar
$ clear
```

---

## Búsqueda rápida

**¿Cómo veo...?**

| ¿Qué quiero? | Comando |
|---|---|
| Información personal | `about` |
| Habilidades técnicas | `skills` |
| Proyectos realizados | `projects` |
| Dónde trabajó | `experience` |
| Formación académica | `education` |
| Cómo contactar | `contact` |
| La estructura completa | `tree` |
| Cambiar color/tema | `themes` |
| Cambiar idioma | `languages` |
| Limpiar pantalla | `clear` |
| Lista de comandos | `help`, `ls` |

---

## Notas útiles

✨ **Historial**: Usa flecha arriba/abajo para navegar comandos anteriores

💾 **Persistencia**: Tu tema e idioma se guardan automáticamente

🌐 **Bilingüe**: Todos los comandos funcionan igual en ES e EN

🎨 **Temas**: Puedes cambiar el tema en cualquier momento sin perder datos

⚡ **Rápido**: Todo es instantáneo, sin recargas

---

## Estado actual

✅ **12 comandos funcionales**
✅ **7 temas visuales**
✅ **2 idiomas soportados**
✅ **Terminal realista** con estructura de carpetas
✅ **Servidor corriendo** en http://localhost:5173

---

**¡Disfruta explorando tu terminal portfolio!** 🚀
