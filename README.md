# Nuestro Calendario de Recuerdos

Calendario de adviento: experiencia web romántica (Next.js + Tailwind + Framer Motion) para guardar recuerdos en formato calendario/álbum.

## Ejecutar

```bash
npm install
npm run dev
```

Abrir http://localhost:3000

## Comandos

- `npm run dev` — desarrollo
- `npm run build` — build de producción
- `npm run start` — servir build
- `npm run lint` — lint

## Dónde están las fotos

- Fotos originales (sin modificar): `fotos/`
- Fotos que usa la web: `public/fotos/recuerdos/`
- Asignación de fotos/días/mensajes: `src/lib/config.ts`

El calendario incluye 30 fotos y un video, numerados en el mismo orden del día y conservando sus extensiones originales. La revisión temporal está activada en `src/lib/unlock.ts` (`TEMPORARY_REVIEW_ALL_CARDS`); cámbiala a `false` para volver a ocultar las tarjetas hasta su fecha.

## Cómo personalizar (fácil, desde el celular)

En la página, pulsa **Personalizar**:
- **Detalles generales**: nombres, título, dedicatoria, frase principal, nota final.
- **Recuerdos**: elige un día y puedes:
  - **Agregar/Cambiar foto** (selecciona desde galería/cámara del teléfono)
  - **Cambiar nombre/fecha** del recuerdo
  - **Cambiar dedicatoria**
  - **Dejar pendiente** (quita la foto)
  - **Foto original** (restaura la foto incluida en el proyecto)

Los cambios se guardan automáticamente en este dispositivo (IndexedDB), así no se pierden al recargar.
Botón **Respaldo**: descarga un JSON con la configuración.

## Cómo agregar una foto nueva de forma permanente (en el código)

1. Copia la imagen a `public/fotos/recuerdos/` (ej: `32.jpg`).
2. Edita `src/lib/config.ts` y en el día correspondiente pon:
   - `photo: "/fotos/recuerdos/32.jpg"`
   - `defaultPhoto: "/fotos/recuerdos/32.jpg"`
   - ajusta `dateLabel` y `message`.
3. Guarda y despliega de nuevo.

Para un día pendiente, deja `photo: null` y `defaultPhoto: null`.

## Publicar y compartir por enlace

### Opción rápida (Vercel)
1. Sube este proyecto a un repositorio de GitHub.
2. Entra a https://vercel.com, importa el repo y despliega (Next.js se detecta solo).
3. Comparte la URL.

> Nota importante: los cambios hechos desde el botón **Personalizar** se guardan en el navegador de cada dispositivo (local). Si quieres que ambos vean los mismos cambios desde teléfonos distintos, necesitas un almacenamiento compartido.

## Sincronización entre dispositivos (opcional, real)

Para sincronización real puedes usar Supabase (Storage + tabla):
1. Crea un proyecto en Supabase y un bucket `recuerdos` (público) y una tabla `config` (id text primary key, data jsonb).
2. Agrega variables de entorno en `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL=...`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY=...`
3. Implementa un adaptador en `src/lib/storage.ts` que lea/escriba la config en Supabase y suba fotos al bucket (en vez de guardarlas como data URL local).

No se incluyen credenciales ni se simula sincronización: mientras no configures un backend, la persistencia es local y funciona.
