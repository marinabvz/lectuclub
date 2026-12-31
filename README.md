# LECTUCLUB

Web del club de lectura: lectura del mes, agenda con estadísticas por lectura,
propuestas con votación y sorteo, biblioteca con archivos descargables con
contraseña, reseñas con los campos del formulario del club, recomendaciones
y normas.

Funciona gratis con **Vercel** (la web) y **Supabase** (base de datos y
archivos). Sin conectar Supabase, la web se ve en modo lectura con los datos
del club incluidos en `src/seedData.js`.

## Puesta en marcha

### 1. Crear el proyecto de Supabase (gratis)

1. Entra en [supabase.com](https://supabase.com) y crea una cuenta y un
   proyecto nuevo (plan Free). Guarda la contraseña de la base de datos.
2. En **SQL Editor**, pega el contenido entero de `supabase/schema.sql` y
   ejecútalo. Crea las tablas, las políticas de seguridad, el bucket de
   archivos `lectuclub`, las funciones de sorteo/descarga/borrado y carga
   los datos del club: los 3 libros, las ganadoras, el evento del 5 de
   octubre y las 38 reseñas.
3. En **Project Settings > API** copia la **Project URL** y la clave
   **anon / publishable**. La clave `service_role` no se pega en ningún
   sitio de la web.

### 2. Subir los EPUB del club

En **Storage > lectuclub**, crea la carpeta `libros` y sube estos 4
archivos con estos nombres exactos (la web ya los tiene registrados):

| Archivo a subir | Nombre exacto en Storage |
| --- | --- |
| EPUB en español de «Yo que nunca supe de los hombres» | `libros/yo-que-nunca-supe-de-los-hombres-es.epub` |
| EPUB en español de «Dorayaki» | `libros/dorayaki-es.epub` |
| EPUB en español de «Starside» | `libros/starside-es.epub` |
| EPUB en inglés de «Starside» | `libros/starside-en.epub` |

Los archivos nuevos que se añadan desde la Biblioteca se suben solos.

### 3. Activar las descargas protegidas (Edge Function)

La descarga comprueba la contraseña de lectumiembro en el servidor antes de
entregar una URL firmada. Para eso se despliega la función incluida:

```bash
npm install -g supabase   # o usa npx supabase
supabase login
supabase link --project-ref TU-REFERENCIA-DE-PROYECTO
supabase functions deploy download
```

La referencia del proyecto está en la URL del panel de Supabase
(`supabase.com/dashboard/project/TU-REFERENCIA`). La función usa las
variables `SUPABASE_URL` y `SUPABASE_SERVICE_ROLE_KEY`, que Supabase inyecta
automáticamente en las Edge Functions: no hay que configurar nada más.

### 4. Publicar en Vercel (gratis)

Opción A, desde la web de Vercel:

1. Sube esta carpeta a un repositorio de GitHub.
2. En [vercel.com](https://vercel.com), **Add New > Project** e importa el
   repositorio. Vercel detecta Vite automáticamente.
3. En **Environment Variables** añade:
   - `VITE_SUPABASE_URL` = la Project URL de Supabase
   - `VITE_SUPABASE_ANON_KEY` = la clave anon/publishable
4. Pulsa **Deploy**. La web quedará en una dirección tipo
   `lectuclub.vercel.app` (según el nombre del proyecto que elijas).
   Si luego compras un dominio, se conecta en **Settings > Domains**.

Opción B, con la CLI:

```bash
npm install -g vercel
vercel --prod
# y añade las dos variables con: vercel env add VITE_SUPABASE_URL production
```

## Desarrollo en local

```bash
npm install
cp .env.example .env   # rellena las dos variables de Supabase
npm run dev
```

Sin `.env`, `npm run dev` muestra la web en modo lectura con los datos
incluidos, para revisar el diseño.

## Contraseñas del club

- **Lectumiembro** (descargar archivos): la fijada por la presidenta.
- **Administradora** (sorteo y borrados): la fijada por la presidenta.

No están en el código de la web: en la base de datos solo hay su hash
bcrypt, y la comprobación se hace en el servidor. Para cambiarlas, ejecuta
en el SQL Editor de Supabase (sustituyendo la contraseña nueva):

```sql
update public.club_secrets
set password_hash = crypt('NUEVA-CONTRASEÑA', gen_salt('bf'))
where key = 'member';   -- o 'admin' para la de administradora
```

## Datos y regeneración

Las reseñas semilla salen de los CSV del club. Si llegan respuestas nuevas,
añádelas a los CSV y regenera:

```bash
python3 scripts/generate-seed.py
cat supabase/schema-base.sql supabase/seed-reviews.sql > supabase/schema.sql
```

## Seguridad, en resumen

- Lectura pública; cualquiera puede proponer, votar, reseñar y recomendar.
- El sorteo y los borrados exigen la contraseña de administradora,
  comprobada en Postgres contra el hash guardado.
- Las descargas exigen la contraseña de lectumiembro, comprobada en el
  servidor antes de generar la URL firmada temporal del archivo.
- La clave anon es pública por diseño; nunca expongas la `service_role`.
