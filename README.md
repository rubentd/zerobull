# zerobull

Sitio web de zerobull.agency construido con [Astro](https://astro.build) (estático) y desplegado en AWS. Ver `infra/README.md`.

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # genera dist/
```

## Páginas e idiomas

| Landing | Español | Inglés |
| --- | --- | --- |
| Marca (principal) | `/` | `/en/` |
| Contenido y ads | `/contenido` | `/en/content` |

Los textos están en `src/i18n/es.ts` y `src/i18n/en.ts` (mismas claves en ambos) y las rutas en `src/i18n/index.ts`. Las capturas del portafolio están en `public/assets/sites/`.
