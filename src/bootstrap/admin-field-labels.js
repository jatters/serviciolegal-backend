'use strict';

/**
 * Nombres en español de los campos en el panel de administración.
 *
 * Los campos no se traducen con `config.translations`: el Content Manager los lee de
 * `metadatas`, lo mismo que se edita en "Configurar la vista". Este archivo manda sobre el
 * panel: lo que se renombre allí vuelve a este valor en el siguiente reinicio.
 *
 * Todo content type, componente o campo nuevo se agrega aquí en el mismo cambio que lo crea.
 */

const TITLE = 'Título';
const SLUG = 'Slug (URL)';
const CONTENT = 'Contenido';
const DESCRIPTION = 'Descripción';
const LONG_DESCRIPTION = 'Descripción larga';
const IMAGE = 'Imagen';
const ICON = 'Ícono';
const COVER = 'Imagen de portada';
const NAME = 'Nombre';
const PHONE = 'Teléfono';
const EMAIL = 'Correo electrónico';
const WHATSAPP = 'WhatsApp';
const ADDRESS = 'Dirección';
const LAWYER = 'Abogado';
const SERVICES = 'Servicios';
const ARTICLES = 'Artículos';
const CATEGORY = 'Categoría';
const CATEGORIES = 'Categorías';
const ADDITIONAL_INFORMATION = 'Información adicional';
const FEATURES = 'Características';
const ORDER = 'Orden';
const HIDDEN = 'Oculto';
const CALL_TO_ACTION_TEXT = 'Texto de la llamada a la acción';
const SEO = 'SEO';

const SLUG_DESCRIPTION = 'Se usa en la URL pública. Cambiarlo rompe los enlaces existentes.';

/**
 * Campos que Strapi añade a casi todos los content types. Se aplican a cada uid de
 * FIELD_LABELS y una etiqueta propia del content type gana sobre estas.
 * Si un content type no tiene alguno de estos campos, se omite sin aviso.
 */
const COMMON_LABELS = {
  id: 'ID',
  documentId: 'ID del documento',
  createdAt: 'Fecha de creación',
  updatedAt: 'Última modificación',
  createdBy: 'Creado por',
  updatedBy: 'Modificado por',
  publishedAt: 'Fecha de publicación',
};

const COMPANY_LABELS = {
  name: NAME,
  razonsocial: 'Razón social',
  NIT: 'NIT',
  address: ADDRESS,
  phone: PHONE,
  email: EMAIL,
  whatsapp: WHATSAPP,
};

const LEGAL_PAGE_LABELS = {
  title: TITLE,
  slug: SLUG,
  content: CONTENT,
  SEO,
};

/**
 * Collection types y single types, por uid. Los de plugin van aquí también.
 * Declara el uid aunque quede en {}: COMMON_LABELS solo se aplica a los listados.
 */
const FIELD_LABELS = {
  'api::abogado.abogado': {
    name: NAME,
    phone: PHONE,
    email: EMAIL,
    image: IMAGE,
    description: DESCRIPTION,
    categorias: 'Categorías de artículos',
    servicio: SERVICES,
    categoria_servicios: 'Categorías de servicio',
    servicio_ls: 'Servicios (LS Consulting)',
    categorias_servicio_ls: 'Categorías de servicio (LS Consulting)',
    especialidad_ls: 'Especialidad (LS Consulting)',
  },
  'api::articulo.articulo': {
    title: TITLE,
    slug: SLUG,
    content: CONTENT,
    image: IMAGE,
    SEO,
    servicios: SERVICES,
    category: CATEGORY,
  },
  'api::articulo-ls.articulo-ls': {
    title: TITLE,
    slug: SLUG,
    content: CONTENT,
    image: IMAGE,
    categorias: CATEGORIES,
    SEO,
    servicios_ls: 'Servicio',
  },
  'api::cat-service-ls.cat-service-ls': {
    title: TITLE,
    icon: ICON,
    servicios: SERVICES,
    description: DESCRIPTION,
    slug: SLUG,
    abogado: LAWYER,
    SEO,
    cover: COVER,
  },
  'api::categoria.categoria': {
    name: NAME,
    abogado: LAWYER,
    articulos_ls: 'Artículos (LS Consulting)',
    postsSl: 'Artículos (Servicio Legal)',
    slug: SLUG,
    description: DESCRIPTION,
    descriptionSEO: 'Descripción para SEO',
  },
  'api::categoria-servicio.categoria-servicio': {
    title: TITLE,
    icon: ICON,
    servicios: SERVICES,
    description: DESCRIPTION,
    slug: SLUG,
    abogado: LAWYER,
    SEO,
    cover: COVER,
    order: ORDER,
    shortDescription: 'Descripción corta',
    callToActionText: CALL_TO_ACTION_TEXT,
    isHidden: HIDDEN,
  },
  'api::company.company': COMPANY_LABELS,
  'api::company-ls.company-ls': COMPANY_LABELS,
  'api::condicion-de-uso.condicion-de-uso': LEGAL_PAGE_LABELS,
  'api::contacto.contacto': {
    title: TITLE,
    email: EMAIL,
    phone: PHONE,
    whatsapp: WHATSAPP,
    Facebook: 'Facebook',
    Instagram: 'Instagram',
    Youtube: 'YouTube',
    Linkedin: 'LinkedIn',
    SEO,
    slug: SLUG,
  },
  'api::contacto-ls.contacto-ls': {
    title: TITLE,
    email: EMAIL,
    phone: PHONE,
    whatsapp: WHATSAPP,
    facebook: 'Facebook',
    instagram: 'Instagram',
    youtube: 'YouTube',
    linkedin: 'LinkedIn',
    slug: SLUG,
    SEO,
  },
  'api::faq.faq': {
    title: TITLE,
    content: CONTENT,
  },
  'api::faq-ls.faq-ls': {
    Titulo: TITLE,
    Contenido: CONTENT,
    group: 'Grupo',
  },
  'api::inicio.inicio': {
    mainTitle: 'Título principal',
    MainSubtitle: 'Subtítulo principal',
    Banner: 'Banner',
    SEO,
  },
  'api::inicio-ls-consulting.inicio-ls-consulting': {
    mainTitle: 'Título principal',
    subtitle: 'Subtítulo principal',
    banner: 'Banner',
    SEO,
  },
  'api::nosotro.nosotro': {
    title: TITLE,
    description: DESCRIPTION,
    maintext: 'Texto principal',
    slug: SLUG,
    SEO,
    image: IMAGE,
  },
  'api::nosotro-ls.nosotro-ls': {
    title: TITLE,
    description: DESCRIPTION,
    maintext: 'Texto principal',
    slug: SLUG,
    SEO,
  },
  'api::policy-ls.policy-ls': LEGAL_PAGE_LABELS,
  'api::politica-de-privacidad.politica-de-privacidad': LEGAL_PAGE_LABELS,
  'api::servicio.servicio': {
    title: TITLE,
    description: DESCRIPTION,
    icon: ICON,
    image: IMAGE,
    abogado: LAWYER,
    SEO,
    Caracteristicas: FEATURES,
    cover: COVER,
    categoria: CATEGORY,
    Slug: SLUG,
    servicios_relateds: 'Servicios relacionados',
    serviciosrels: 'Relacionado desde otros servicios',
    additionalInformation: ADDITIONAL_INFORMATION,
    longDescriptionService: LONG_DESCRIPTION,
    articulos: ARTICLES,
    faqService: 'Preguntas frecuentes',
    order: ORDER,
    callToActionText: CALL_TO_ACTION_TEXT,
    isHidden: HIDDEN,
  },
  'api::servicio-ls.servicio-ls': {
    title: TITLE,
    slug: SLUG,
    description: DESCRIPTION,
    icon: ICON,
    image: IMAGE,
    longDescription: LONG_DESCRIPTION,
    abogado: LAWYER,
    SEO,
    features: FEATURES,
    cover: COVER,
    articulos: ARTICLES,
    categorias: CATEGORY,
    informacionAdicional: ADDITIONAL_INFORMATION,
    callToAction: 'Llamada a la acción',
  },
  'api::statutes-request.statutes-request': {
    companyName: 'Nombre de la empresa',
    registeredCity: 'Ciudad de registro',
    address: ADDRESS,
    contactEmail: 'Correo electrónico de contacto',
    phone: PHONE,
    nominalValue: 'Valor nominal',
    authorizedCapital: 'Capital autorizado',
    subscribedCapital: 'Capital suscrito',
    paidInCapital: 'Capital pagado',
    shareholder: 'Accionistas',
    principalLegalRepresentative: 'Representante legal principal',
    substituteLegalRepresentative: 'Representante legal suplente',
    state: 'Estado',
  },
  'api::term-ls.term-ls': LEGAL_PAGE_LABELS,
  'api::termino-y-condicion.termino-y-condicion': LEGAL_PAGE_LABELS,
  'plugin::users-permissions.user': {
    username: 'Usuario',
    email: EMAIL,
    provider: 'Proveedor',
    password: 'Contraseña',
    resetPasswordToken: 'Token de restablecimiento de contraseña',
    confirmationToken: 'Token de confirmación',
    confirmed: 'Confirmado',
    blocked: 'Bloqueado',
    role: 'Rol',
  },
};

/** Texto de ayuda en el formulario. Solo para los campos que lo necesiten. */
const FIELD_DESCRIPTIONS = {
  'api::articulo.articulo': { slug: SLUG_DESCRIPTION },
  'api::articulo-ls.articulo-ls': { slug: SLUG_DESCRIPTION },
  'api::servicio.servicio': { Slug: SLUG_DESCRIPTION },
  'api::servicio-ls.servicio-ls': { slug: SLUG_DESCRIPTION },
};

const PERSON_LABELS = {
  name: NAME,
  documentType: 'Tipo de documento',
  document: 'Número de documento',
  nationality: 'Nacionalidad',
};

/**
 * Componentes, por uid: "<categoria>.<archivo-sin-extension>".
 * Van aparte porque usan otro servicio y otro prefijo en el core store.
 * No llevan COMMON_LABELS: no tienen createdAt, updatedAt, etc.
 */
const COMPONENT_LABELS = {
  'legal.accionista': {
    ...PERSON_LABELS,
    country: 'País',
    numberOfShares: 'Número de acciones',
  },
  'legal.persona': {
    ...PERSON_LABELS,
    countryResidence: 'País de residencia',
  },
  'preguntas-frecuentes.preguntas-frecuentes': {
    question: 'Pregunta',
    answer: 'Respuesta',
  },
  'shared.caracteristica-servicio': {
    title: TITLE,
    icon: ICON,
    description: DESCRIPTION,
  },
  'shared.informacion-adicional': {
    informacionAdicional: ADDITIONAL_INFORMATION,
  },
  'shared.meta-social': {
    socialNetwork: 'Red social',
    title: TITLE,
    description: DESCRIPTION,
    image: IMAGE,
  },
  'shared.seo': {
    metaTitle: 'Meta título',
    metaDescription: 'Meta descripción',
    metaImage: 'Meta imagen',
    metaSocial: 'Redes sociales',
    keywords: 'Palabras clave',
    metaRobots: 'Meta robots',
    structuredData: 'Datos estructurados',
    metaViewport: 'Meta viewport',
    canonicalURL: 'URL canónica',
  },
};

/**
 * Escribe las etiquetas de un modelo en su configuración del Content Manager.
 * `service` es el de content-types o el de components: ambos exponen
 * findConfiguration y updateConfiguration.
 */
async function writeLabels(strapi, ctx, service, model, uid, labels, optional, descriptions = {}) {
  const configuration = await service.findConfiguration(model);
  const metadatas = configuration.metadatas ?? {};
  let changed = false;

  for (const [field, label] of Object.entries(labels)) {
    const metadata = metadatas[field];

    if (!metadata) {
      // Un campo opcional ausente es normal (publishedAt no llega a metadatas).
      if (!optional.has(field)) {
        strapi.log.warn(`[${ctx}] ${uid}: el campo "${field}" no existe (se omite)`);
      }
      continue;
    }

    // Se escribe solo donde Strapi ya generó un `label`: en `id` y `documentId`
    // el bloque `edit` viene vacío a propósito y no debe crecer.
    for (const view of ['edit', 'list']) {
      if (metadata[view] && 'label' in metadata[view] && metadata[view].label !== label) {
        metadata[view].label = label;
        changed = true;
      }
    }
  }

  // Descripciones: solo en edición, la lista no las muestra.
  for (const [field, description] of Object.entries(descriptions)) {
    const edit = metadatas[field]?.edit;

    if (!edit || !('label' in edit)) {
      strapi.log.warn(`[${ctx}] ${uid}: el campo "${field}" no existe (se omite su descripción)`);
      continue;
    }

    if (edit.description !== description) {
      edit.description = description;
      changed = true;
    }
  }

  if (changed) {
    // Merge: `settings` y `layouts` se conservan tal cual.
    await service.updateConfiguration(model, { ...configuration, metadatas });
    strapi.log.info(`[${ctx}] etiquetas actualizadas para ${uid}`);
  }

  return changed;
}

/** Idempotente: solo escribe en el core store si algo cambió. */
async function applyAdminFieldLabels(strapi) {
  const ctx = 'bootstrap.applyAdminFieldLabels';
  const contentTypesService = strapi.plugin('content-manager').service('content-types');
  const componentsService = strapi.plugin('content-manager').service('components');
  const commonKeys = new Set(Object.keys(COMMON_LABELS));

  for (const [uid, ownLabels] of Object.entries(FIELD_LABELS)) {
    try {
      const contentType = strapi.contentType(uid);

      if (!contentType) {
        strapi.log.warn(`[${ctx}] content type desconocido: ${uid} (se omite)`);
        continue;
      }

      await writeLabels(
        strapi,
        ctx,
        contentTypesService,
        contentType,
        uid,
        { ...COMMON_LABELS, ...ownLabels },
        commonKeys,
        FIELD_DESCRIPTIONS[uid] ?? {},
      );
    } catch (error) {
      // Un problema cosmético del admin nunca debe bloquear el arranque.
      strapi.log.error(`[${ctx}] error aplicando etiquetas de ${uid}: ${error.message}`);
    }
  }

  for (const [uid, labels] of Object.entries(COMPONENT_LABELS)) {
    try {
      // findComponent devuelve el modelo con el `category` que necesita findConfiguration.
      const component = componentsService.findComponent(uid);

      if (!component) {
        strapi.log.warn(`[${ctx}] componente desconocido: ${uid} (se omite)`);
        continue;
      }

      await writeLabels(strapi, ctx, componentsService, component, uid, labels, new Set());
    } catch (error) {
      strapi.log.error(`[${ctx}] error aplicando etiquetas del componente ${uid}: ${error.message}`);
    }
  }
}

module.exports = { applyAdminFieldLabels, FIELD_LABELS, COMPONENT_LABELS };
