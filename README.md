# OMNI | Web corporativa (demo)

> **Ciberseguridad es Soberanía.**

Sitio web corporativo de **OMNI**, empresa cubana orientada a soluciones de ciberseguridad e IA local incorporadas dentro de la infraestructura de cada organización. Este repositorio contiene la demo web del proyecto: interfaz multiidioma, catálogo de soluciones, páginas informativas, flujo de contacto, login de clientes y panel de administración demo.

---

## Aviso legal y copyright

**Copyright © 2026 OMNI. Todos los derechos reservados.**

Este repositorio, su código fuente, diseño, estructura, textos, imágenes, logotipos, marcas, recursos gráficos, datos del catálogo, componentes, estilos y cualquier otro material incluido (en conjunto, el “Material”) son propiedad de **OMNI** y/o de sus respectivos titulares, y están protegidos por las leyes y tratados aplicables de propiedad intelectual y derechos de autor.

### Queda estrictamente prohibido, sin autorización previa y por escrito de OMNI:

- Copiar, reproducir, redistribuir, publicar o republicar total o parcialmente este Material.
- Modificar, adaptar, traducir o crear obras derivadas basadas en este Material.
- Usar el Material con fines comerciales, promocionales, formativos o de terceros.
- Usar el nombre, logotipo, marca, identidad visual o cualquier activo de marca de OMNI.
- Extraer, reutilizar o republicar el contenido del catálogo, textos, imágenes o recursos del proyecto.
- Alojar, mirrorizar o exponer este repositorio o sus derivados como si fueran propios o autorizados.

### Uso permitido

La visualización del contenido de este repositorio en GitHub se permite únicamente a los fines previstos por la plataforma (consulta). **Ninguna licencia de uso, copia, distribución, sublicencia o explotación se concede de forma expresa ni implícita** por el simple acceso a este repositorio.

Si necesitas autorización para usar algún elemento de este proyecto, debes solicitar permiso escrito a OMNI antes de cualquier uso.

**Contacto:** contacto@omni.cu

---

## Contenido del proyecto

- **Inicio:** propuesta de valor, visión general y marquee infinito con logotipos de socios.
- **Sobre Nosotros:** identidad, principios y red de socios.
- **Servicios:** catálogo por campos (Ciberseguridad, Gestión Empresarial, Arte, Sociedad) con detalle de productos.
- **Contacto (CTA):** formulario de contacto (mailto).
- **Noticias y Promociones:** secciones informativas.
- **FAQ:** preguntas frecuentes.
- **Login de clientes (demo):** acceso y registro de clientes demo con sesión firmada.
- **Panel de administración (demo, `/admin`):** CRUD local de Productos, Noticias, Promociones y FAQ, exportar/importar JSON, restaurar contenido y estadísticas. Solo en español, `noindex`.

## Idiomas y rutas localizadas

Cuatro idiomas con URLs localizadas, `hreflang` y `x-default` (español):

| Idioma | Prefijo | Ejemplo inicio | `hreflang` |
| --- | --- | --- | --- |
| Español | `/` | `/` | `es` |
| Inglés | `/en` | `/en` | `en` |
| Portugués (Brasil) | `/pt` | `/pt` | `pt-BR` |
| Portugués (Angola) | `/pt-ao` | `/pt-ao` | `pt-AO` |

Rutas por idioma: inicio, nosotros (`about`), servicios (`services`), contacto (`contact`/`contacto`/`contato`), noticias (`news`), promociones (`promotions`/`promocoes`), FAQ y login. El panel de administración vive fuera del árbol localizado en `/admin` y `/admin/login`.

## Stack técnico

- [Next.js](https://nextjs.org/) 16 (App Router) + React 19 + TypeScript
- CSS propio (sin framework CSS externo)
- i18n local (ES / EN / PT-AO / PT-BR) con carga bajo demanda de diccionarios
- Autenticación propia para admin y clientes demo: cookie de sesión HMAC-SHA256, contraseñas PBKDF2-SHA256, rate limit y CSRF
- Tests unitarios con Vitest

## Desarrollo local

Requisitos: Node.js 20+ recomendado.

```bash
npm install
cp .env.example .env.local   # y completa las variables
npm run dev
```

Abrir en `http://localhost:3000`.

### Variables de entorno

Copia `.env.example` a `.env.local` (nunca lo subas al repo). En Vercel se configuran en Project Settings → Environment Variables.

| Variable | Uso |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Origen público canónico, sin barra final. Por defecto `https://omni-cibersecurity.vercel.app`. |
| `AUTH_SECRET` | Secreto HMAC que firma las cookies de sesión (admin y clientes). Obligatorio en producción. |
| `ADMIN_EMAIL`, `ADMIN_NAME`, `ADMIN_PASSWORD_HASH` | Credenciales del administrador. El hash se genera con `npm run hash-password -- "TuClaveSegura"`. |
| `CLIENT_EMAIL`, `CLIENT_NAME`, `CLIENT_ORG`, `CLIENT_PASSWORD_HASH` | Cliente demo individual para `/login`. |
| `CLIENT_USERS` | Lista JSON opcional de clientes adicionales (hash recomendado; `password` en texto plano solo para pruebas locales). |

Los usuarios registrados desde `/login` se guardan solo en memoria del proceso (máximo 100) y se pierden al reiniciar el servidor.

### Scripts

```bash
npm run dev           # entorno de desarrollo
npm run build         # build de producción
npm run start         # servir build de producción
npm run lint          # lint
npm test              # tests unitarios (Vitest)
npm run test:watch    # tests en modo watch
npm run hash-password # genera un hash PBKDF2 para ADMIN/CLIENT_PASSWORD_HASH
```

## Seguridad

- **Sesiones:** cookie `HttpOnly`, `SameSite=Lax`, firmada con HMAC-SHA256 (`AUTH_SECRET`) y con expiración.
- **Contraseñas:** PBKDF2-SHA256 (210 000 iteraciones) con sal aleatoria; verificación en tiempo constante.
- **Login:** rate limit por IP/cuenta, protección CSRF en mutaciones y validación de redirecciones internas (`next`).
- **Rutas privadas:** `src/proxy.ts` protege `/admin`; `/admin` y `/api` responden con `X-Robots-Tag: noindex`.
- **Cabeceras:** CSP y cabeceras de seguridad configuradas en `next.config.ts`.
- **Público:** el panel de administración no modifica el sitio público; su contenido vive en `localStorage` del navegador (`omni_admin_content_v1`).

## Logotipos de socios

El marquee de inicio usa logotipos **placeholder** neutros (un SVG abstracto por rol de socio) en `public/partners/`. Para sustituirlos por los logotipos reales:

1. Reemplaza los SVG en `public/partners/` (o añade los nuevos archivos).
2. Ajusta las rutas y nombres en `src/data/partners.ts`.
3. Actualiza las etiquetas de cada socio en `home.partnersLoop` de `src/i18n/locales/{es,en,ptbr,ptang}.json`.

## Despliegue

La aplicación está preparada para ejecutarse como app Node.js (`next start`) en Vercel u otro host compatible. No está configurada como exportación estática.

## Propiedad y marcas

**OMNI**, su isotipo/logotipo, el nombre comercial, el eslogan “Ciberseguridad es Soberanía”, y los nombres de productos/soluciones mostrados en este proyecto son activos protegidos. Su mención en este repositorio no otorga derechos de uso.

---

© 2026 OMNI. Todos los derechos reservados.  
Uso no autorizado prohibido.
