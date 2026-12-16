import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'milmur-v1',
  updatedAt: '2026-04-01T12:00:00.000Z',
  theme: {
    primaryColor: '#C44810',
    primaryDarkColor: '#9E380A',
    accentColor: '#F2A922',
    lightGreenColor: '#8FA663',
    darkSurfaceColor: '#181C15',
    darkCardColor: '#23281E',
  },
  business: {
    businessName: 'MILMUR Land Management',
    shortName: 'MILMUR Land Management',
    brandMonogram: 'MLM',
    ownerName: 'Nick Miller & Justin Murphy',
    assistantName: 'Jenny',
    primaryKeyword: {
      en: 'Forestry Mulching & Land Clearing',
      es: 'Triturado Forestal y Limpieza de Terrenos',
    },
    cityState: '4551 W Cardinal St, Ste 3, Homosassa, FL 34446',
    serviceArea:
      'Homosassa, Crystal River, Inverness, Brooksville, Spring Hill, Hudson, Ocala & Central Florida',
    serviceCities: [
      'Homosassa, FL',
      'Crystal River, FL',
      'Inverness, FL',
      'Brooksville, FL',
      'Spring Hill, FL',
      'Hudson, FL',
      'Ocala, FL',
    ],
    phone: '(352) 515-8828',
    phoneHref: 'tel:+13525158828',
    email: 'office@milmur.com',
    operatingHours: {
      en: 'Mon–Fri 8 AM–5 PM · Sat–Sun Closed',
      es: 'Lun–Vie 8 AM–5 PM · Sáb–Dom Cerrado',
    },
    googleRating: 5.0,
    googleReviewCount: 63,
    googleRatingLabel: {
      en: '5.0 ★ (63 Reviews)',
      es: '5.0 ★ (63 Reseñas)',
    },
    logoUrl: '/assets/aistudio/MILMUR_Land_Management_Logo_5fcfcec4.jpg',
    heroImageUrl: '/assets/milmur/photo-2.jpg',
    assistantAvatarUrl: '/assets/aistudio/Sarah_ad20b330.jpg',
    contractorToolPin: '1234',
    websiteUrl: 'https://milmur.com',
    facebookUrl: 'https://www.facebook.com/milmurlandmanagement',
    instagramUrl: 'https://www.instagram.com/milmurlandmanagement',
    googleMapsUrl: 'https://maps.app.goo.gl/dxbxkPzRVcwBestQ9',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Residential lot, pond bank or stump job',
        subtitleEs: 'Lote residencial, orilla de estanque o tocones',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Yard opening & invasive brush clearing',
        subtitleEs: 'Apertura de patio y control de especies invasoras',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre palmetto & brush mulching',
        subtitleEs: 'Triturado completo de 1 acre de maleza',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Homestead, pasture or fence-line prep',
        subtitleEs: 'Finca, pastizal o líneas de cerca',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: '12% volume discount · Acreage & ecosystem restoration',
        subtitleEs: '12% descuento · Fincas y restauración ecológica',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush & Invasive Weeds',
        labelEs: 'Maleza Ligera e Invasoras',
        descriptionEn: 'Tall weeds, briars, fence-line regrowth & light invasive undergrowth',
        descriptionEs: 'Pasto alto, zarzas, linderos y vegetación invasora ligera',
        fixedRates: {
          '0.25': [1100, 1300],
          '0.50': [1250, 1550],
          '1.00': [1650, 2100],
          '2.00': [3000, 3800],
        },
        perAcreRange: [1450, 1850],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Medium Palmetto & Brazilian Pepper',
        labelEs: 'Palmetto y Pimiento Brasileño',
        descriptionEn: 'Saw palmetto, dense scrub, invasive vines & saplings up to 4"–5"',
        descriptionEs: 'Palmetto, matorral denso, enredaderas y árboles de 4"–5"',
        fixedRates: {
          '0.25': [1200, 1450],
          '0.50': [1450, 1850],
          '1.00': [2100, 2650],
          '2.00': [3900, 4900],
        },
        perAcreRange: [1850, 2350],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber, Stumps & Storm Debris',
        labelEs: 'Arboleda Densa, Tocones y Tormentas',
        descriptionEn: 'Thick canopy timber, 6"–8"+ trunks, windfall & heavy stump removal',
        descriptionEs: 'Arboleda cerrada, troncos de 6"–8"+, tocones y daños por tormenta',
        fixedRates: {
          '0.25': [1350, 1650],
          '0.50': [1750, 2250],
          '1.00': [2650, 3400],
          '2.00': [5000, 6400],
        },
        perAcreRange: [2400, 3100],
      },
    ],
    addons: [
      {
        id: 'stumps',
        icon: 'disc',
        price: 450,
        labelEn: 'Tree & Stump Removal',
        labelEs: 'Remoción de Árboles y Tocones',
        descriptionEn: 'Grind or extract exposed stumps & roots flush for clean mowing or building',
        descriptionEs: 'Rebaje o extracción de tocones al ras para poda o construcción',
      },
      {
        id: 'driveway',
        icon: 'truck',
        price: 550,
        labelEn: 'Access Trail & Pond Bank Clearing',
        labelEs: 'Caminos y Orillas de Estanque',
        descriptionEn: 'Open property access corridors, pond perimeters & overhead limb clearance',
        descriptionEs: 'Apertura de accesos, bordes de estanques y despeje de ramas altas',
      },
      {
        id: 'fence',
        icon: 'wrench',
        price: 400,
        labelEn: 'Invasive Species & Fence Line Prep',
        labelEs: 'Control de Invasoras y Cercas',
        descriptionEn: 'Target Brazilian pepper & overgrowth along 12–15 ft boundary corridors',
        descriptionEs: 'Eliminación de maleza invasora en franjas de 12–15 pies junto a cercas',
      },
      {
        id: 'storm',
        icon: 'shovel',
        price: 650,
        labelEn: 'Storm Recovery & Excavation Prep',
        labelEs: 'Recuperación de Tormentas y Excavación',
        descriptionEn: 'Priority clearing of fallen trees, blocked driveways & debris stabilization',
        descriptionEs: 'Despeje prioritario de árboles caídos, accesos bloqueados y nivelación',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Veteran & Firefighter-Owned · Caterpillar & Prinoth Mulchers · Central Florida',
        es: 'Propiedad de Veteranos y Bomberos · Maquinaria Caterpillar y Prinoth · Florida Central',
      },
      licensedLabel: {
        en: 'Veteran & Firefighter-Owned · A+ BBB Accredited',
        es: 'Veteranos y Bomberos · Acreditación A+ BBB',
      },
      spanishBadge: {
        en: 'Native Floridians · Licensed & Insured',
        es: 'Nativos de Florida · Licenciados y Asegurados',
      },
      subheadline: {
        en: 'Equipment-based vegetation management founded by full-time firefighters Nick Miller and Justin Murphy. From Caterpillar and Prinoth forestry mulching to invasive species removal, tree and stump clearing, and storm recovery — transforming Central Florida properties safely while preserving native ecosystems.',
        es: 'Manejo de vegetación con maquinaria pesada fundado por los bomberos de tiempo completo Nick Miller y Justin Murphy. Triturado forestal con equipos Caterpillar y Prinoth, control de especies invasoras, remoción de tocones y recuperación tras tormentas en Florida Central.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call MILMUR',
        es: 'Llamar a MILMUR',
      },
      serviceAreaPrefix: {
        en: 'Serving',
        es: 'Área de Servicio',
      },
      formTitle: {
        en: 'Get a Free Site Walkthrough',
        es: 'Solicita Tu Visita Gratis',
      },
      formSubtitle: {
        en: 'Share your property location and Nick & Justin will follow up with availability and a custom estimate.',
        es: 'Indícanos dónde está tu terreno y el equipo de Nick y Justin te contactará para coordinar visita y precio.',
      },
    },
    estimator: {
      kicker: {
        en: 'Transparent Instant Budgeting',
        es: 'Presupuesto Instantáneo Transparente',
      },
      title: {
        en: 'Central Florida Land Clearing & Mulching Estimator',
        es: 'Calculadora de Desmonte y Triturado en Florida Central',
      },
      subtitle: {
        en: 'Estimate single residential lots, acreage tracts, invasive brush control, or pond bank clearing in seconds.',
        es: 'Calcula lotes residenciales, acres de finca, control de especies invasoras o limpieza de estanques en segundos.',
      },
      bulkDiscountBadge: {
        en: '5+ Acres Volume Discount',
        es: 'Descuento por Volumen 5+ Acres',
      },
      disclaimer: {
        en: 'Final pricing depends on hidden wire/metal, terrain grade, stump density, and tree size verified during your free on-site evaluation.',
        es: 'El precio final depende de cercas enterradas, pendiente, cantidad de tocones y densidad verificada en la visita gratuita.',
      },
      lockFormTitle: {
        en: 'Lock In Your Estimate',
        es: 'Fija Tu Estimado',
      },
      lockFormSubtitle: {
        en: 'Save this range so Nick & Justin can review your parcel and confirm scheduling.',
        es: 'Guarda este rango para que Nick y Justin revisen tu parcela y confirmen disponibilidad.',
      },
    },
    calendar: {
      kicker: {
        en: 'On-Site Evaluations',
        es: 'Inspecciones en Terreno',
      },
      title: {
        en: 'Schedule a Property Site Evaluation',
        es: 'Agenda Tu Evaluación en Sitio',
      },
      subtitle: {
        en: 'Pick a Mon–Fri window (8:00 AM–5:00 PM) and our crew will walk your property before mobilizing equipment.',
        es: 'Elige un horario de lunes a viernes (8:00 AM–5:00 PM) para recorrer tu terreno antes de movilizar maquinaria.',
      },
    },
    services: {
      kicker: {
        en: 'Capabilities & Heavy Equipment',
        es: 'Servicios y Maquinaria Pesada',
      },
      title: {
        en: 'Forestry Mulching, Invasive Control & Recovery',
        es: 'Triturado Forestal, Control de Invasoras y Recuperación',
      },
      subtitle: {
        en: 'Deploying commercial Caterpillar and Prinoth forestry mulchers to improve safety, usability, and aesthetics while protecting Florida’s native ecosystems.',
        es: 'Desplegamos trituradoras forestales comerciales Caterpillar y Prinoth para mejorar seguridad, accesibilidad y estética preservando los ecosistemas nativos de Florida.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: 'Proven Central Florida Results',
        es: 'Resultados Reales en Florida Central',
      },
      title: {
        en: 'Big Machines in Action Across Central Florida',
        es: 'Maquinaria en Acción por Toda Florida Central',
      },
      subtitle: {
        en: 'Real transformations from Homosassa and Crystal River to Brooksville and Ocala — turning dense overgrowth into clean, walkable land in one seamless process.',
        es: 'Transformaciones reales desde Homosassa y Crystal River hasta Brooksville y Ocala: devolviendo vida y acceso a terrenos cerrados en un solo proceso.',
      },
    },
    reviews: {
      kicker: {
        en: 'Verified 5.0★ Reputation · A+ BBB',
        es: 'Reputación Verificada 5.0★ · A+ BBB',
      },
      title: {
        en: 'Trusted by Central Florida Landowners',
        es: 'La Confianza de Propietarios en Florida Central',
      },
      subtitle: {
        en: '5.0-star average across 63 Google reviews from homeowners, ranches, and land managers across Citrus, Hernando, Pasco & Marion Counties.',
        es: 'Promedio de 5.0 estrellas en 63 reseñas de Google de propietarios y administradores de terrenos en los condados de Citrus, Hernando, Pasco y Marion.',
      },
      leaveReviewNote: {
        en: '5.0★ rated on Google (63 reviews) · Veteran & Firefighter-owned integrity.',
        es: 'Calificación 5.0★ en Google (63 reseñas) · Integridad de veteranos y bomberos.',
      },
    },
    faq: {
      kicker: {
        en: 'Common Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Land Management & Mulching FAQ',
        es: 'Preguntas Frecuentes Sobre Manejo de Terrenos',
      },
      subtitle: {
        en: 'Answers about invasive plant removal, Caterpillar & Prinoth mulching, environmental care, storm recovery, and Central Florida service coverage.',
        es: 'Respuestas sobre control de especies invasoras, trituradoras Caterpillar y Prinoth, cuidado ambiental, tormentas y zonas de servicio.',
      },
    },
    footer: {
      tagline: {
        en: 'MILMUR Land Management — Veteran & Firefighter-owned vegetation management in Central Florida. Eliminating invasives and preserving ecosystems for future generations.',
        es: 'MILMUR Land Management — Manejo de vegetación propiedad de veteranos y bomberos en Florida Central. Eliminando especies invasoras y preservando ecosistemas.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Jenny with MILMUR Land Management (Homosassa & Central Florida). Ask me about pricing, invasive species removal, Caterpillar & Prinoth mulching, or book a free site walk with Nick & Justin!",
      welcomeEs:
        '¡Hola! Soy Jenny de MILMUR Land Management (Homosassa y Florida Central). Pregúntame por estimados, eliminación de especies invasoras, horarios o agenda una visita gratis con Nick y Justin.',
      extraInstructions:
        'You are Jenny, the friendly bilingual Virtual Assistant for MILMUR Land Management (Veteran & Firefighter-owned, founded by full-time firefighters Nick Miller and Justin Murphy, native Floridians). Headquarters: 4551 W Cardinal St, Ste 3, Homosassa, FL 34446. Phone: (352) 515-8828. Email: office@milmur.com. Website: milmur.com. Socials: facebook.com/milmurlandmanagement & instagram.com/milmurlandmanagement. Hours: Monday–Friday 8:00 AM–5:00 PM; Saturday & Sunday Closed. Service Area: Homosassa, Crystal River, Inverness, Brooksville, Spring Hill, Hudson, Ocala & surrounding Central Florida counties (Citrus, Hernando, Pasco, Marion, Sumter). Equipment: Commercial Caterpillar (including CAT 299D3) and Prinoth forestry mulchers. Mission: Real-world land clearing, forestry mulching, brush control, invasive species removal (preserving native Florida ecosystems), tree & stump removal, pond bank clearing, excavation, and storm recovery — improving safety, usability, and aesthetics in one seamless process. Minimum mobilization fee is $1,100; 5+ acres receive a 12% bulk discount. IMPORTANT CHAT FORMAT: Keep every chat bubble short (1–2 brief sentences) and split replies into 2–3 separate short bubbles using `|||` instead of one long block of text.',
    },
  },
  services: [
    {
      id: 'forestry-mulching',
      number: '01',
      icon: 'trees',
      titleEn: 'Forestry Mulching & Land Clearing',
      titleEs: 'Triturado Forestal y Desmonte',
      summaryEn:
        'High-output Caterpillar and Prinoth forestry mulching turns dense saw palmetto, brush, and saplings into nutrient-rich organic mulch in a single pass—with zero burn piles.',
      summaryEs:
        'Nuestras trituradoras Caterpillar y Prinoth convierten palmetto, maleza densa y retoños en cobertura orgánica en una sola pasada, sin quemas ni acarreo.',
      highlightsEn: [
        'Caterpillar & Prinoth high-flow mulchers',
        'Preserves native oaks & prevents soil erosion',
        'Single-pass finish ready to walk or maintain',
      ],
      highlightsEs: [
        'Equipos Caterpillar y Prinoth de alto flujo',
        'Protege robles nativos y evita erosión',
        'Acabado limpio listo para transitar',
      ],
    },
    {
      id: 'invasive-control',
      number: '02',
      icon: 'shield',
      titleEn: 'Invasive Species & Brush Control',
      titleEs: 'Control de Invasoras y Maleza',
      summaryEn:
        'Targeted eradication of aggressive invasive plants like Brazilian pepper and dense undergrowth so Florida’s native ecosystems and wildlife habitats can thrive.',
      summaryEs:
        'Eliminación estratégica de plantas invasoras como pimiento brasileño y matorral denso para restaurar y proteger los ecosistemas nativos de Florida.',
      highlightsEn: [
        'Targeted removal of invasive flora & vines',
        'Reduces wildfire fuel loads around structures',
        'Restores native pine flatwoods & oak hammocks',
      ],
      highlightsEs: [
        'Erradicación de flora y enredaderas invasoras',
        'Reduce riesgo de incendios cerca de viviendas',
        'Preserva ecosistemas nativos de Florida',
      ],
    },
    {
      id: 'tree-stump-removal',
      number: '03',
      icon: 'disc',
      titleEn: 'Tree & Stump Removal',
      titleEs: 'Remoción de Árboles y Tocones',
      summaryEn:
        'Safe removal of hazardous trees, stubborn stumps, and root crowns so your residential lot, paddock, or commercial parcel is safe, smooth, and mower-ready.',
      summaryEs:
        'Retiro seguro de árboles peligrosos, tocones expuestos y raíces para dejar tu lote o pastizal nivelado, seguro y listo para podadora.',
      highlightsEn: [
        'Grinds surface stumps flush with grade',
        'Eliminates hazards for mowers & tractors',
        'Ideal standalone or add-on acreage prep',
      ],
      highlightsEs: [
        'Rebaje de tocones al ras del suelo',
        'Elimina obstáculos para podadoras y tractores',
        'Disponible como servicio único o adicional',
      ],
    },
    {
      id: 'pond-trail-fence',
      number: '04',
      icon: 'layers',
      titleEn: 'Pond Bank, Trail & Fence Clearing',
      titleEs: 'Estanques, Senderos y Cercas',
      summaryEn:
        'Reclaim overgrown retention ponds, lakefronts, ATV/hunting trails, and 12–15 ft fence corridors with surgical control around mature shade trees.',
      summaryEs:
        'Recuperamos orillas de estanques, senderos recreativos y franjas de cerca de 12–15 pies con control preciso alrededor de árboles maduros.',
      highlightsEn: [
        'Clean waterfront & pond perimeter visibility',
        'Full overhead clearance for trucks & gates',
        '12% bulk savings on 5+ acre boundaries',
      ],
      highlightsEs: [
        'Visibilidad limpia en bordes de estanques',
        'Altura libre para camiones y cercado',
        '12% de descuento en fincas de 5+ acres',
      ],
    },
    {
      id: 'storm-recovery',
      number: '05',
      icon: 'cloud-lightning',
      titleEn: 'Storm Recovery & Emergency Clearing',
      titleEs: 'Recuperación Tras Tormentas y Huracanes',
      summaryEn:
        'Firefighter-led rapid response after Central Florida hurricanes and severe storms—reopening blocked driveways, downed timber, and storm debris safely.',
      summaryEs:
        'Respuesta rápida liderada por bomberos tras huracanes y tormentas en Florida Central, liberando accesos bloqueados y triturando árboles caídos.',
      highlightsEn: [
        'Priority access & driveway restoration',
        'Safe handling of storm-felled timber & limbs',
        'Mulches debris cleanly on-site without hauling',
      ],
      highlightsEs: [
        'Prioridad en entradas y caminos bloqueados',
        'Manejo seguro de troncos y ramas caídas',
        'Trituración en sitio sin costos de acarreo',
      ],
    },
    {
      id: 'excavation-homesite',
      number: '06',
      icon: 'shovel',
      titleEn: 'Excavation & Homesite Preparation',
      titleEs: 'Excavación y Preparación de Lotes',
      summaryEn:
        'From clearing overgrown build pads and septic zones to light grading and selective lot opening—preparing your property for survey crews and construction.',
      summaryEs:
        'Despeje selectivo de áreas de construcción, zonas sépticas, nivelación ligera y apertura de lotes para topógrafos y constructores.',
      highlightsEn: [
        'Surveyor-ready sightlines & build pads',
        'Selective clearing preserves keeper trees',
        'One seamless crew from brush to finish grade',
      ],
      highlightsEs: [
        'Terreno listo para topografía y obra',
        'Conserva los árboles de sombra seleccionados',
        'Un solo equipo desde desmonte hasta nivelación',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'milmur-storm-mulcher-action',
      url: '/assets/milmur/photo-2.jpg',
      titleEn: 'ASV RT-135 & M450s Drum Mulcher in Action',
      titleEs: 'Trituradora ASV RT-135 con Cabezal M450s en Acción',
      locationEn: 'Homosassa, FL',
      locationEs: 'Homosassa, FL',
      captionEn:
        'High-flow tracked forestry mulcher grinding fallen storm timber and heavy limbs cleanly on-site.',
      captionEs:
        'Trituradora forestal de alto flujo pulverizando árboles caídos por tormenta y ramas pesadas en el sitio.',
    },
    {
      id: 'milmur-dual-fleet',
      url: '/assets/milmur/photo-3.jpg',
      titleEn: 'Caterpillar & ASV Dual Mulching Fleet',
      titleEs: 'Flota Doble Caterpillar y ASV Lista para Operar',
      locationEn: 'Citrus County, FL',
      locationEs: 'Condado de Citrus, FL',
      captionEn:
        'Commercial CAT and ASV RT-135 Posi-Track forestry mulchers working side-by-side beneath mature live oaks.',
      captionEs:
        'Equipos comerciales CAT y ASV RT-135 Posi-Track trabajando juntos bajo robles maduros preservados.',
    },
    {
      id: 'milmur-understory-park',
      url: '/assets/milmur/photo-1.jpg',
      titleEn: 'Woodland Understory & Canopy Preservation',
      titleEs: 'Limpieza de Sotobosque y Preservación Arbórea',
      locationEn: 'Crystal River, FL',
      locationEs: 'Crystal River, FL',
      captionEn:
        'Dense invasive undergrowth cleared cleanly into walkable mulch while protecting mature native hardwoods.',
      captionEs:
        'Sotobosque invasor despejado con cama de viruta natural protegiendo los árboles nativos maduros.',
    },
    {
      id: 'milmur-pond-bank',
      url: '/assets/milmur/photo-4.jpg',
      titleEn: 'Waterfront & Pond Bank Clearing',
      titleEs: 'Limpieza de Orillas y Estanques',
      locationEn: 'Inverness, FL',
      locationEs: 'Inverness, FL',
      captionEn:
        'Reclaimed overgrown residential pond slope down to the cypress shoreline for clear water views and access.',
      captionEs:
        'Recuperación de talud hasta la orilla de cipreses para devolver visibilidad y acceso limpio al agua.',
    },
    {
      id: 'milmur-trail-corridor',
      url: '/assets/milmur/photo-5.jpg',
      titleEn: 'Pine & Oak Trail Corridor Cut-In',
      titleEs: 'Apertura de Sendero Entre Pinos y Robles',
      locationEn: 'Brooksville, FL',
      locationEs: 'Brooksville, FL',
      captionEn:
        'Smooth, navigable woodland corridor mulched between towering Florida pines with zero soil disturbance.',
      captionEs:
        'Corredor forestal transitable entre pinos de Florida con cama uniforme de viruta sin dañar el suelo.',
    },
    {
      id: 'milmur-cat-pine-tract',
      url: '/assets/milmur/photo-6.jpg',
      titleEn: 'CAT Forestry Mulcher on Pine Acreage',
      titleEs: 'Trituradora CAT en Terreno de Pinos',
      locationEn: 'Ocala / Marion County, FL',
      locationEs: 'Ocala / Condado de Marion, FL',
      captionEn:
        'Selective palmetto and ladder-fuel removal across longleaf pine acreage to reduce wildfire risk.',
      captionEs:
        'Eliminación selectiva de palmetto y combustible vegetal en hectáreas de pino para prevenir incendios.',
    },
    {
      id: 'milmur-grapple-excavator',
      url: '/assets/milmur/photo-7.jpg',
      titleEn: 'Takeuchi Grapple Excavator & Site Prep',
      titleEs: 'Excavadora con Pinza y Preparación de Obra',
      locationEn: 'Spring Hill, FL',
      locationEs: 'Spring Hill, FL',
      captionEn:
        'Hydraulic grapple excavator stacking cut pine logs cleanly beside a newly poured residential foundation pad.',
      captionEs:
        'Excavadora hidráulica con pinza apilando troncos de pino junto a una losa residencial recién colada.',
    },
    {
      id: 'milmur-aerial-acreage',
      url: '/assets/milmur/photo-8.jpg',
      titleEn: 'Aerial Multi-Acre Selective Clearing',
      titleEs: 'Vista Aérea de Limpieza Selectiva por Acres',
      locationEn: 'Citrus County, FL',
      locationEs: 'Condado de Citrus, FL',
      captionEn:
        'Drone view of an open multi-acre tract selectively cleared right to the road while keeping prime shade trees.',
      captionEs:
        'Vista aérea de una propiedad de varios acres despejada hasta el camino conservando los mejores árboles de sombra.',
    },
    {
      id: 'milmur-stump-extraction',
      url: '/assets/milmur/photo-9.jpg',
      titleEn: 'Heavy Root Ball & Stump Extraction',
      titleEs: 'Extracción Pesada de Tocones y Raíces',
      locationEn: 'Central Florida',
      locationEs: 'Florida Central',
      captionEn:
        'Precision excavator extraction of a massive uprooted tree stump and root mass safely adjacent to a home.',
      captionEs:
        'Extracción precisa con excavadora de un tocón masivo y raíz junto a una vivienda sin daños.',
    },
  ],
  reviews: [
    {
      id: 'rev-citrus-homosassa',
      author: 'Mark & Linda Henderson',
      location: 'Homosassa, FL',
      rating: 5,
      dateEn: 'Verified Google Review',
      dateEs: 'Reseña Verificada en Google',
      textEn:
        'Nick and Justin transformed 3 acres of solid palmetto and Brazilian pepper on our Homosassa property in a single day. They saved every mature live oak we flagged and left clean mulch with zero burn piles. Knowing they are active firefighters gave us total confidence.',
      textEs:
        'Nick y Justin transformaron 3 acres de palmetto y pimiento brasileño en nuestra propiedad de Homosassa en un solo día. Cuidaron cada roble maduro que marcamos y dejaron todo limpio sin quemas.',
    },
    {
      id: 'rev-crystal-river-pond',
      author: 'David & Sarah Reynolds',
      location: 'Crystal River, FL',
      rating: 5,
      dateEn: 'Verified Google Review',
      dateEs: 'Reseña Verificada en Google',
      textEn:
        'We hired MILMUR Land Management to clear our overgrown retention pond bank and fence perimeter. Their Caterpillar mulcher handled vines and scrub effortlessly, and the crew walked the lot with us afterward to make sure every corner met expectations.',
      textEs:
        'Contratamos a MILMUR Land Management para limpiar la orilla de nuestro estanque y el perímetro de la cerca. Su trituradora Caterpillar dejó todo impecable y cuidaron cada detalle.',
    },
    {
      id: 'rev-brooksville-storm',
      author: 'Thomas Gallagher',
      location: 'Brooksville, FL',
      rating: 5,
      dateEn: 'Verified Google Review',
      dateEs: 'Reseña Verificada en Google',
      textEn:
        'After severe storm winds dropped multiple oaks across our driveway, Nick and Justin responded promptly and had our entrance cleared and mulched cleanly. Honest pricing, military precision, and outstanding communication from start to finish.',
      textEs:
        'Después de que una tormenta derribó varios robles sobre nuestra entrada, Nick y Justin respondieron rapidísimo y despejaron todo con total limpieza. Precios honestos y gran comunicación.',
    },
    {
      id: 'rev-inverness-acreage',
      author: 'Carlos & Elena Morales',
      location: 'Inverness, FL',
      rating: 5,
      dateEn: 'Verified Google Review',
      dateEs: 'Reseña Verificada en Google',
      textEn:
        'From the first walkthrough to final finish on our 5-acre homestead, MILMUR exceeded every expectation. They eliminated invasive brush and ground down old stumps so we can finally mow and enjoy our backyard safely.',
      textEs:
        'Desde la visita inicial hasta el acabado final en nuestra finca de 5 acres, MILMUR superó todas las expectativas. Eliminaron maleza invasora y rebajaron tocones antiguos por completo.',
    },
    {
      id: 'rev-spring-hill-lot',
      author: 'Brian Kowalski',
      location: 'Spring Hill, FL',
      rating: 5,
      dateEn: 'Verified Google Review',
      dateEs: 'Reseña Verificada en Google',
      textEn:
        'Best land clearing crew in Central Florida. Transparent estimate, showed up right on schedule with heavy-duty Prinoth and CAT equipment, and turned an impassable jungle lot into a build-ready homesite.',
      textEs:
        'El mejor equipo de desmonte en Florida Central. Presupuesto transparente, puntualidad total con equipos Prinoth y Caterpillar, y dejaron el lote listo para construir.',
    },
    {
      id: 'rev-ocala-trails',
      author: 'Rachel & Greg Thompson',
      location: 'Ocala, FL',
      rating: 5,
      dateEn: 'Verified Google Review',
      dateEs: 'Reseña Verificada en Google',
      textEn:
        'MILMUR cleared winding perimeter trails and firebreaks across our wooded acreage while preserving the natural ecosystem. True professionals who care about Florida land as much as their clients do.',
      textEs:
        'MILMUR abrió senderos perimetrales y cortafuegos en nuestra propiedad boscosa preservando el ecosistema natural. Verdaderos profesionales apasionados por la tierra de Florida.',
    },
  ],
  faqs: [
    {
      id: 'faq-areas',
      questionEn: 'What areas of Central Florida does MILMUR Land Management serve?',
      questionEs: '¿Qué zonas de Florida Central atiende MILMUR Land Management?',
      answerEn:
        'We operate out of 4551 W Cardinal St, Ste 3, Homosassa, FL 34446 and serve Homosassa, Crystal River, Inverness, Brooksville, Spring Hill, Hudson, Ocala, and surrounding Citrus, Hernando, Pasco, Marion, and Sumter County properties.',
      answerEs:
        'Operamos desde 4551 W Cardinal St, Ste 3, Homosassa, FL 34446 y cubrimos Homosassa, Crystal River, Inverness, Brooksville, Spring Hill, Hudson, Ocala y los condados de Citrus, Hernando, Pasco, Marion y Sumter.',
    },
    {
      id: 'faq-invasives',
      questionEn: 'How does forestry mulching help eliminate invasive plant species?',
      questionEs: '¿Cómo ayuda el triturado forestal a eliminar especies invasoras?',
      answerEn:
        'As native Floridians and full-time firefighters, Nick and Justin use Caterpillar and Prinoth mulchers to shred invasive Brazilian pepper, cogongrass brush, and overgrown palmetto in place—turning thick fuel loads into a moisture-retaining mulch mat that suppresses regrowth while protecting native oaks.',
      answerEs:
        'Como nativos de Florida y bomberos de tiempo completo, Nick y Justin utilizan trituradoras Caterpillar y Prinoth para pulverizar pimiento brasileño, palmetto y maleza invasora en el sitio, reduciendo riesgo de incendios y protegiendo los robles nativos.',
    },
    {
      id: 'faq-vs-dozer',
      questionEn: 'Why choose MILMUR forestry mulching over traditional bulldozing?',
      questionEs: '¿Por qué elegir triturado forestal en lugar de bulldozer tradicional?',
      answerEn:
        'Bulldozing strips valuable topsoil, leaves massive burn piles, and creates erosion ruts. Our equipment-based mulching completes clearing, brush grinding, and ground stabilization in one seamless process without burn permits or costly haul-off trucks.',
      answerEs:
        'El bulldozer arranca la capa fértil del suelo y deja grandes montones de escombro para quemar o acarrear. Nuestro triturado forestal completa la limpieza y estabiliza el suelo en un solo proceso sin permisos de quema ni camiones de volteo.',
    },
    {
      id: 'faq-services-pricing',
      questionEn: 'What services are included and how do I schedule a free site evaluation?',
      questionEs: '¿Qué servicios ofrecen y cómo agendo una evaluación gratuita en sitio?',
      answerEn:
        'We handle forestry mulching, brush control, invasive species removal, tree & stump removal, pond bank clearing, light excavation, and storm recovery. Book any open Mon–Fri window (8:00 AM–5:00 PM) right on our live calendar, chat with Jenny, or call (352) 515-8828.',
      answerEs:
        'Realizamos triturado forestal, control de maleza e invasoras, remoción de árboles y tocones, orillas de estanques, excavación ligera y recuperación tras tormentas. Agenda de lunes a viernes (8:00 AM–5:00 PM) en nuestro calendario, habla con Jenny o llama al (352) 515-8828.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  // Build sorted calibration anchor points from fixed-tier lot sizes + 5-acre boundary
  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1100;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
