# OMNI | Web corporativa (demo)

> **Ciberseguridad es Soberanía.**

Sitio web corporativo de **OMNI**, empresa cubana orientada a soluciones de ciberseguridad e IA local incorporadas dentro de la infraestructura de cada organización. Este repositorio contiene la demo web del proyecto (interfaz, catálogo de soluciones, páginas informativas y flujo de contacto).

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

- **Inicio:** propuesta de valor y visión general.
- **Sobre Nosotros:** identidad, principios y alianzas.
- **Servicios:** catálogo por campos (Ciberseguridad, Gestión Empresarial, Arte, Sociedad) con detalle de productos.
- **Contacto (CTA):** formulario de contacto (mailto).
- **Noticias y Promociones:** secciones informativas.
- **FAQ:** preguntas frecuentes.
- **Login (demo):** acceso/registro demostrativo local (sin backend).

## Stack técnico

- [Next.js](https://nextjs.org/) (App Router) + React + TypeScript
- CSS propio (sin framework CSS externo)
- i18n local (ES / EN / PT-ANG / PT-BR)
- Tests unitarios con Vitest

## Desarrollo local

Requisitos: Node.js 20+ recomendado.

```bash
npm install
npm run dev
```

Abrir en `http://localhost:3000`.

### Scripts

```bash
npm run dev      # entorno de desarrollo
npm run build    # build de producción
npm run start    # servir build de producción
npm run lint     # lint
npm test         # tests unitarios (Vitest)
```

## Despliegue

La aplicación está preparada para ejecutarse como app Node.js (`next start`). No está configurada como exportación estática.

## Propiedad y marcas

**OMNI**, su isotipo/logotipo, el nombre comercial, el eslogan “Ciberseguridad es Soberanía”, y los nombres de productos/soluciones mostrados en este proyecto son activos protegidos. Su mención en este repositorio no otorga derechos de uso.

---

© 2026 OMNI. Todos los derechos reservados.  
Uso no autorizado prohibido.
