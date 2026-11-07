# serviciolegal-backend

Strapi 5 en JavaScript con MySQL, que sirve a **los dos sitios** (serviciolegal.com.co y lsconsulting.com.co). El contexto general y la tabla de content types están en `../CLAUDE.md`.

## Comandos (solo yarn)

```bash
yarn install
yarn dev            # strapi develop, con admin y recarga automática
yarn build          # compila el panel de administración
yarn start
yarn strapi ts:generate-types
```

Es Yarn 1 (lockfile v1). Node `>=20 <25`; la imagen Docker usa Node 22.

`yarn upgrade` y `yarn upgrade:dry` ejecutan `@strapi/upgrade` con `npx` internamente. Después de usarlos, corre `yarn install` y confirma que no quedó un `package-lock.json`.

## Estructura

- `src/api/<nombre>/`: content types. Todos usan las fábricas estándar (`createCoreController`, `createCoreRouter`, `createCoreService`); no hay lógica de negocio ni lifecycles.
- `src/components/`: `shared` (`seo`, `meta-social`, `caracteristica-servicio`, `informacion-adicional`), `legal` (`accionista`, `persona`), `preguntas-frecuentes`.
- `src/bootstrap/admin-field-labels.js`: nombres en español de los campos en el panel. Se aplica en cada arranque desde `src/index.js`.
- `config/plugins.js`: SEO y Meilisearch.
- `config/server.js`: cabecera por defecto de los webhooks.
- `utils/stripMarkdown.js`: limpia el texto para indexarlo en Meilisearch.
- `types/generated/`: tipos autogenerados; no los edites a mano.

## Modelar contenido

- **Revisa qué sitio lo usa.** Los tipos de LS Consulting llevan el sufijo `-ls`. `abogado` y `categoria` son compartidos, así que un cambio en ellos afecta a ambos frontends.
- **Renombrar o eliminar un campo puede perder datos.** Strapi sincroniza el schema con la base de datos al arrancar. Confirma el impacto antes de tocar campos existentes y actualiza las consultas de los frontends.
- Todo el contenido público está localizado (`es`, `en`). La excepción es `statutes-request`, que no es traducible.
- Solo `articulo`, `articulo-ls`, `servicio` y `servicio-ls` usan Draft & Publish. Esto cambia el evento de webhook que recibe el frontend: los demás tipos nunca emiten `entry.publish`.
- Respeta los nombres existentes aunque sean inconsistentes (`Slug` en `servicio`, `Caracteristicas`, `Titulo`): los frontends dependen de ellos.
- Si un modelo nuevo debe invalidar caché, agrégalo a `MODEL_TAG_MAP` en el frontend correspondiente.

## Traducir el panel

**Todo content type, componente o campo nuevo se traduce en el mismo cambio que lo crea.** Los nombres de campo no se traducen con `config.translations`: el Content Manager los lee de `metadatas`, y `src/bootstrap/admin-field-labels.js` los escribe en cada arranque.

- **Content type nuevo:** `displayName` en español y uid en `FIELD_LABELS`, aunque quede en `{}`. No cambies `singularName` ni `pluralName`: forman el uid.
- **Componente nuevo:** `displayName` en español y uid `<categoria>.<archivo-sin-extension>` en `COMPONENT_LABELS`.
- **Campo nuevo:** añade su etiqueta con el nombre técnico exacto, respetando mayúsculas.
- **Campo renombrado o eliminado:** actualiza la clave. Si no, el arranque avisa `el campo "x" no existe`.
- **Coherencia:** usa las constantes del archivo. Booleanos como adjetivo ("Oculto"). Singular o plural según la cardinalidad de la relación.
- **Enumeraciones:** sus valores no se traducen aquí, porque cambiarlos cambia el dato guardado.

El archivo manda sobre el panel: lo que se renombre en "Configurar la vista" vuelve a su valor en el siguiente reinicio. El módulo avisa de las etiquetas que sobran, **no de las que faltan**, así que compara cada mapa con los `attributes` del schema. Usa servicios internos del Content Manager: al actualizar Strapi, revisa el log del primer arranque.

## Lo que no está en el código

Estos ajustes viven en la base de datos y **no** viajan con git:

- Webhooks.
- API tokens.
- Permisos de roles (Users & Permissions).
- Configuración de vistas del admin (orden de campos y columnas). Los nombres de campo sí están en el código: ver "Traducir el panel".

Un endpoint nuevo requiere habilitar permisos en el admin; si no, los frontends reciben 401 o 403.

## Meilisearch (`config/plugins.js`)

- Solo se indexa contenido de **Servicio Legal**: `articulo` y `servicio`. LS Consulting no usa Meilisearch.
- Cada índice define sus propios `synonyms` y `stopWords`, y están duplicados. Si cambias uno, revisa el otro.
- `MEILI_MASTER_KEY` es solo para el servidor. Los frontends usan una clave pública.
- Al cambiar `settings` o `transformEntry`, hay que reindexar desde el panel del plugin.

## Webhooks hacia los frontends

`config/server.js` añade `Authorization: Bearer ${WEBHOOK_REVALIDATE_SECRET}` a todos los webhooks. Ese valor debe coincidir con `REVALIDATE_SECRET` en cada frontend.

## Base de datos y entorno

- MySQL (`DATABASE_CLIENT=mysql`). `config/database.js` solo define la conexión `mysql`.
- La conexión siempre usa SSL; `DATABASE_SSL_SELF` controla `rejectUnauthorized`, y `DATABASE_SSL` no se lee.
- `config/api.js`: `defaultLimit` 25, `maxLimit` 100. Los frontends deben paginar por encima de 100 registros.
## Docker

Imagen multietapa que corre como usuario sin privilegios (`strapi`, UID 1001), con zona horaria `America/Bogota` y healthcheck en `/_health`.

```bash
docker build -t jatters/serviciolegal-strapi:<version> .
docker run -d --env-file .env -p 1337:1337 \
  -v $(pwd)/uploads:/opt/app/public/uploads \
  jatters/serviciolegal-strapi:<version>
```

Si agregas una carpeta en la raíz que se necesite en ejecución, añade su `COPY` en la etapa `runner`: el Dockerfile copia cada carpeta por separado.

## Problemas conocidos (noviembre de 2026)

Verifica que sigan vigentes antes de tomarlos como ciertos.

- El índice `servicio` no excluye los servicios con `isHidden`, así que pueden aparecer en la búsqueda.
- `description` está en `searchableAttributes` de `servicio`, pero `transformEntry` no la envía. Además, ese `transformEntry` lee `entry.content`, un campo que no existe en el schema.
- La cabecera del `Dockerfile` indica la versión `5-44.0`, mientras `package.json` ya usa 5.61.0.
- `config/middlewares.js` solo permite imágenes de los dominios de Servicio Legal en la CSP.
