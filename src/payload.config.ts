import path from "path";
import { fileURLToPath } from "url";

import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { es } from "@payloadcms/translations/languages/es";
import sharp from "sharp";
import { buildConfig } from "payload";

import { databaseUri, isLocalDatabase } from "@/lib/cms/connection";
import { Users } from "@/collections/Users";
import { Media } from "@/collections/Media";
import { Publications } from "@/collections/Publications";
import { News } from "@/collections/News";
import { ResearchMembers } from "@/collections/ResearchMembers";
import { ManagementTeam } from "@/collections/ManagementTeam";
import { ResearchLineContent } from "@/collections/ResearchLineContent";
import { DocumentFiles } from "@/collections/DocumentFiles";
import { ContactMessages } from "@/collections/ContactMessages";
import { PolicyDocuments } from "@/collections/PolicyDocuments";
import { Home } from "@/globals/Home";
import { About } from "@/globals/About";
import { Governance } from "@/globals/Governance";
import { Collaborations } from "@/globals/Collaborations";
import { Transfer } from "@/globals/Transfer";
import { Events } from "@/globals/Events";
import { Initiatives } from "@/globals/Initiatives";
import { Communications } from "@/globals/Communications";
import { Contact } from "@/globals/Contact";
import { Services } from "@/globals/Services";
import { PublicPolicy } from "@/globals/PublicPolicy";
import {
  PublicationsPage,
  NewsPage,
  ResearchIndexPage,
  ManagementPage,
  MissionVisionPage,
} from "@/globals/Listings";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

/**
 * Configuración de Payload CMS (Fase 3) para el sitio de INCAR².
 *
 * - Localización nativa es/en: los campos marcados `localized` guardan un valor
 *   por idioma, alineado con el i18n del sitio público (next-intl).
 * - Base de datos PostgreSQL (Neon en prod / Postgres embebido en dev).
 * - Editor Lexical para los cuerpos enriquecidos (abstracts y noticias).
 * - Panel en español (`fallbackLanguage: "es"`).
 */
export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: "· INCAR² Admin",
    },
  },
  collections: [
    Publications,
    News,
    ResearchMembers,
    ManagementTeam,
    ResearchLineContent,
    PolicyDocuments,
    DocumentFiles,
    ContactMessages,
    Media,
    Users,
  ],
  globals: [
    Home,
    About,
    Governance,
    Collaborations,
    Transfer,
    Events,
    Initiatives,
    Communications,
    Contact,
    Services,
    PublicPolicy,
    PublicationsPage,
    NewsPage,
    ResearchIndexPage,
    ManagementPage,
    MissionVisionPage,
  ],
  localization: {
    locales: [
      { label: "Español", code: "es" },
      { label: "English", code: "en" },
    ],
    defaultLocale: "es",
    fallback: true,
  },
  i18n: {
    // El panel se entrega al equipo de comunicaciones de INCAR², así que se fija
    // en español en vez de seguir el idioma del navegador: `fallbackLanguage`
    // solo actúa cuando la detección falla, y con un Chrome en inglés la
    // interfaz aparecía mezclada (colecciones en español, menús en inglés).
    fallbackLanguage: "es",
    supportedLanguages: { es },
  },
  editor: lexicalEditor(),
  plugins: [
    // Las subidas van a Vercel Blob en producción: el sistema de archivos de
    // Vercel es efímero, así que una imagen escrita en `public/media` se perdería
    // en el siguiente despliegue. En local no hay token y el plugin se desactiva,
    // conservando el almacenamiento en disco de `Media.staticDir`.
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      // `disablePayloadAccessControl: true` en las imágenes: sin esto, CADA
      // lectura pasa por la función serverless de Payload, que internamente
      // hace `head()` + `fetch()` contra Blob SIN caché (no-store) en cada
      // request — la propia librería del plugin lo hace así (`getFile.js`), no
      // es configurable. Con tráfico real eso agota la cuota gratuita de
      // "Simple Operations" de Blob en días, y al agotarse esas llamadas
      // empiezan a fallar: la función responde 204 y la imagen se ve rota,
      // aunque el archivo siga intacto en el almacenamiento (pasó en noviembre
      // de 2026). Con el flag activo, Payload entrega la URL absoluta del store
      // (`*.public.blob.vercel-storage.com`) y el navegador la lee directo del
      // CDN de Blob, que sí cachea: cero lecturas repetidas por visita.
      //
      // Los PDF (`document-files`) se quedan a propósito detrás de Payload. Sus
      // nombres en el almacenamiento están corridos y el nombre correcto se
      // fuerza con el atributo `download` (CLAUDE.md, trampa 9), que el
      // navegador solo respeta en enlaces del mismo dominio: servidos desde el
      // CDN de Blob se descargarían otra vez con el nombre equivocado. Se
      // descargan poco, así que no pesan en la cuota. Para pasarlos también al
      // CDN, primero hay que correr `npm run fix:document-filenames`.
      //
      // No afecta la portabilidad hacia las cuentas de INCAR² (ver
      // `docs/migracion-de-cuenta.md`): la URL no se guarda, Payload la
      // recalcula en cada lectura a partir del `filename` y el token vigente
      // (ver el hook `afterRead` del plugin), así que tras moverse a un store
      // nuevo con `scripts/migrate-blob.mjs` las URLs resuelven solas, sin
      // reescribir nada en la base.
      collections: {
        media: { disablePayloadAccessControl: true },
        "document-files": true,
      },
      // OJO: no reactivar `clientUploads` sin probarlo a fondo en producción.
      // Se activó para saltar el límite de 4,5 MB de la función serverless, y el
      // resultado fue peor: el panel daba la subida por buena, creaba la ficha
      // en la biblioteca y el archivo no quedaba accesible en el almacenamiento.
      // Todas las imágenes cargadas mientras estuvo activo respondían 404 y hubo
      // que volver a subirlas. Mientras tanto, el tope de 4,5 MB sigue vigente:
      // las imágenes hay que redimensionarlas antes de subirlas.
      token: process.env.BLOB_READ_WRITE_TOKEN || "",
    }),
  ],
  db: postgresAdapter({
    // Solo se sincroniza el esquema automáticamente contra el Postgres local.
    // Cualquier base remota (Neon) cambia únicamente por migraciones.
    push: isLocalDatabase(),
    pool: {
      connectionString: databaseUri(),
    },
  }),
  secret: process.env.PAYLOAD_SECRET || "",
  sharp,
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
});
