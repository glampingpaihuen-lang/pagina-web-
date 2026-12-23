# Hotel Rosalinda Campestre del Llano — Página web

La página pública: **Inicio, Eventos, Glamping y Hotel**, reserva en línea
(motor Lobby) y reservas por WhatsApp con líneas separadas para hotel y glamping.

El contenido (eventos, fotos, textos, habitaciones, contacto) se administra desde
la otra carpeta, **`../panel-admin`**, que es una aplicación aparte.

- Tecnología: React 19 + Vite + TypeScript, CSS propio y **Motion** para las animaciones.
- El sitio anterior quedó respaldado en `C:\PROYECTOS\PERSONALES\RESPALDO HOTEL ROSALINDA 2026-12-22`.

## Ejecutar en tu computador

```powershell
cd pagina-web
npm install
npm run dev
```

Abre http://localhost:5180. Requiere Node.js 18 o superior.

## Conectar con los datos (Supabase)

La página y el panel leen la **misma base de datos de Supabase**. Los pasos para
crearla están en `../panel-admin/README.md`. Luego copia `.env.example` como
`.env` aquí y pega los **mismos** `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`
que pusiste en el panel.

Sin Supabase, la página muestra el contenido de ejemplo (modo demostración).

## Publicar en Vercel

1. Sube el proyecto a GitHub e impórtalo en https://vercel.com.
2. En **Root Directory** elige `pagina-web`.
3. En **Settings → Environment Variables** agrega `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` y
   `VITE_ADMIN_URL` (la dirección del panel, para que el editor visual pueda mostrar la página).
4. Deploy. `vercel.json` ya hace que `/eventos`, `/hotel`, etc. abran directo.

## Fotos, videos y logos

- `public/fotos/`: fotos reales del hotel y del Glamping Paihuen, optimizadas (máx. 2400 px).
- `public/videos/`: videos en MP4 (cama con dosel decorada del glamping y cena de aniversario).
- `public/logo/`: `logo-rosalinda.png` (fondos claros), `logo-rosalinda-claro.png`
  (fondos oscuros) y `logo-paihuen.png` (sello del Glamping Paihuen).

## Estructura

```
src/
├── pages/       Inicio, Eventos, Detalle de evento, Glamping, Hotel, 404
├── components/  Encabezado, pie, galería, vista ampliada, tarjetas, botones WhatsApp
├── context/     Contenido, cortina de entrada y selector de líneas de WhatsApp
├── data/        Tipos, contenido inicial, conexión a Supabase y modo demostración
├── lib/         Fechas, WhatsApp, videos/imágenes
└── styles/      Identidad visual (colores y tipografías en base.css)
```
