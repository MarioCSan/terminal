# Guía de Deployment - Terminal Portfolio

Esta guía te muestra cómo desplegar tu terminal en diferentes plataformas.

## Preparar para producción

Primero, compila el proyecto:

```bash
npm run build
```

Los archivos estáticos estará n en la carpeta `dist/`. Solo necesitas estos archivos.

## Opciones de deployment

### 1. Netlify (Recomendado)

**Ventajas**: Gratis, automático, HTTPS incluido

```bash
# Instala Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod --dir=dist
```

O conecta tu repositorio de GitHub en https://app.netlify.com

### 2. Vercel

**Ventajas**: Muy rápido, gratuito, integración con Git

```bash
# Instala Vercel CLI
npm install -g vercel

# Deploy
vercel
```

O usa la interfaz web: https://vercel.com/import

### 3. GitHub Pages

**Ventajas**: Gratis, sencillo, integrado en GitHub

Edita `vite.config.ts`:
```typescript
export default defineConfig({
  plugins: [react()],
  base: '/terminal/',  // ← Reemplaza 'terminal' con tu nombre de repo
})
```

Luego:
```bash
npm run build
# Copia dist/ a rama gh-pages
git checkout -b gh-pages
cp -r dist/* ./
git add .
git commit -m "Deploy to GitHub Pages"
git push -u origin gh-pages
```

### 4. AWS S3 + CloudFront

**Ventajas**: Escalable, profesional

```bash
# Compilar
npm run build

# Subir a S3
aws s3 sync dist/ s3://tu-bucket-name/

# Invalidar CloudFront
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

### 5. Docker (Para servidor propio)

Crea `Dockerfile`:
```dockerfile
FROM node:18-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Luego:
```bash
docker build -t terminal-portfolio .
docker run -p 80:80 terminal-portfolio
```

### 6. Hosting compartido (cPanel, Bluehost, etc)

1. Ejecuta `npm run build`
2. Sube el contenido de `dist/` vía FTP
3. Configura el dominio para que apunte a esa carpeta
4. Asegúrate de que `.html` se sirva correctamente para rutas

### 7. Entorno local (sin conexión)

```bash
npm run build
npm run preview
# Abre http://localhost:4173
```

## Variables de entorno (si las necesitas)

Crea `.env`:
```
VITE_API_URL=https://api.example.com
```

Uso en código:
```typescript
const apiUrl = import.meta.env.VITE_API_URL
```

## Optimizaciones antes de deployar

### 1. Minificar

Vite lo hace automáticamente al hacer `build`.

### 2. Agregar favicon

Reemplaza `public/vite.svg` con tu favicon y actualiza `index.html`:
```html
<link rel="icon" href="/favicon.ico" />
```

### 3. Metadatos SEO

En `index.html`:
```html
<meta name="description" content="Terminal portfolio de Mario - Ingeniero Backend">
<meta name="keywords" content="portfolio, terminal, engineer, developer">
<meta name="author" content="Mario Canales">
<meta property="og:title" content="Mario's Terminal Portfolio">
<meta property="og:description" content="Interactive terminal with my professional portfolio">
<meta property="og:image" content="https://tu-sitio.com/og-image.jpg">
```

### 4. Analytics (opcional)

Agrega a `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

## Dominio personalizado

### Netlify
1. Ve a Domain settings
2. Add custom domain
3. Sigue las instrucciones de DNS

### Vercel
1. Agrega el dominio en Project Settings
2. Configura los records DNS en tu registrador

### GitHub Pages
En `package.json`, actualiza el campo `homepage`:
```json
{
  "homepage": "https://tudominio.com"
}
```

## Certificado SSL

- **Netlify**: Automático (Let's Encrypt)
- **Vercel**: Automático
- **GitHub Pages**: Automático si usas su dominio
- **AWS**: ACM (AWS Certificate Manager)
- **Otros**: Let's Encrypt o Cloudflare

## Monitoreo

Después de deployar, monitorea:

```bash
# Lighthouse
npm install -g lighthouse
lighthouse https://tu-sitio.com --view

# WebPageTest
# Visita https://www.webpagetest.org

# Google Search Console
# Ve a https://search.google.com/search-console
```

## Troubleshooting

**Problema**: Versiones antiguas en caché
```bash
# Limpia caché del navegador (Ctrl+Shift+Del)
# O con Netlify: Purge cache
```

**Problema**: CORS
- Asegúrate de que el servidor sirva desde el origen correcto
- No necesitas CORS en esta app (no hace requests)

**Problema**: 404 en rutas
- Asegúrate de que el servidor sirva `index.html` para todas las rutas
- En Netlify: Automático
- En otros: Configura `_redirects` o `web.config`

## Ejemplo `_redirects` (Netlify)

Crea `public/_redirects`:
```
/*    /index.html   200
```

## Monitoreo de performance

En Lighthouse, busca:
- Puntuación 90+ en cada categoría
- First Contentful Paint < 1s
- Cumulative Layout Shift < 0.1

---

¡Tu terminal está lista para el mundo! 🚀
