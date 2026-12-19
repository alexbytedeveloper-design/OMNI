export type FieldId = 'ciberseguridad' | 'empresarial' | 'arte' | 'sociedad';

export interface PriceItem {
  concepto: string;
  valor: string;
  nota?: string;
}
export interface Hardware {
  vcpu: string;
  ram: string;
  disco: string;
  gpu: string;
  nota?: string;
}
export interface Product {
  slug: string;
  field: FieldId;
  name: string;
  tag: string;
  short: string;
  description: string;
  idealFor: string;
  includes: string[];
  hardware: Hardware;
  prices: PriceItem[];
  image: string;
}
export interface Field {
  id: FieldId;
  name: string;
  icon: string;
  short: string;
  description: string;
  image: string;
}
export interface Service {
  name: string;
  description: string;
  price: string;
  unit: string;
}
export interface Promo {
  id: string;
  title: string;
  type: 'descuento' | 'licencia-especial' | 'bundle';
  value: string;
  description: string;
  appliesTo: string;
  conditions: string;
  active: boolean;
}
export interface NewsItem {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  image: string;
  tag: string;
}

export const fields: Field[] = [
  {
    id: 'ciberseguridad',
    name: 'Ciberseguridad',
    icon: 'shield',
    short: 'Protección, detección y respuesta con IA local.',
    description: 'Soluciones para proteger tu infraestructura, detectar amenazas y responder ante incidentes. Todo funciona con IA local y altos niveles de cifrado, dentro de tu propia red.',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'empresarial',
    name: 'Gestión Empresarial',
    icon: 'building',
    short: 'Gestión, cumplimiento y eficiencia operativa.',
    description: 'Herramientas para organizar procesos, cumplir normas y hacer más eficiente el trabajo diario. Con trazabilidad de evidencias y despliegue en tu propia infraestructura.',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'arte',
    name: 'Arte',
    icon: 'palette',
    short: 'Marketplace, licencias y economía creativa.',
    description: 'Soluciones para vender y proteger obras de arte y música, con contratos, licencias y pagos seguros.',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'sociedad',
    name: 'Sociedad',
    icon: 'people',
    short: 'Formación, inclusión digital y bienestar colectivo.',
    description: 'Plataformas para enseñar, comunicar y organizar comunidades. Funcionan en red local, sin depender de servicios externos.',
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80'
  }
];

export const products: Product[] = [
  {
    slug: 'omni-socia-empresa',
    field: 'ciberseguridad',
    name: 'Omni-SocIA Empresa',
    tag: 'SOC por equipamiento',
    short: 'Centro de seguridad todo en uno para vigilar, detectar y responder a amenazas en tu empresa.',
    description: 'Omni-SocIA Empresa reúne en una sola pantalla las herramientas clave de un centro de seguridad (SOC): monitoreo, detección en equipos, protección web, control de accesos y respuesta automática. La IA local analiza lo que ocurre y recomienda acciones concretas para mitigar cada incidente. Se instala dentro de tu infraestructura y tus datos nunca salen de tu organización. Incluye Honey-Omni-AI para mejorar el aprendizaje del sistema.',
    idealFor: 'Empresas que necesitan vigilar su red y equipos desde un solo lugar, con ayuda de IA local.',
    includes: ['Consola única de seguridad', 'IA local que recomienda acciones', 'Integración con Honey-Omni-AI', 'Auditoría con registro encadenado', 'Despliegue en tu infraestructura'],
    hardware: { vcpu: '8–16', ram: '16–32 GB', disco: '100 GB', gpu: 'Opcional 8 GB' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '2.000 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '120 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '1.200 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '200 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '2.000 USD', nota: 'al año' },
      { concepto: 'Negocio', valor: '0,15 USD', nota: 'por equipamiento, pago mensual' }
    ],
    image: 'https://images.unsplash.com/photo-1551808525-51a94da548ce?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'omni-socia-for-business',
    field: 'ciberseguridad',
    name: 'Omni-SocIA for Business',
    tag: 'SOC por equipamiento',
    short: 'La versión avanzada de SocIA para grandes organizaciones con varias sedes y activos críticos.',
    description: 'Omni-SocIA for Business lleva todo lo de la versión Empresa a un nivel superior. Pensada para organizaciones grandes con múltiples sedes y equipos críticos. Añade controles enterprise, arranque estricto configurable sin licencia, verificación de integridad en tiempo de ejecución y auditoría avanzada. Mantiene el despliegue local y la soberanía total de los datos. Incluye Honey-Omni-AI y recomendaciones de IA para cada incidente.',
    idealFor: 'Grandes organizaciones, operadores y entidades con múltiples sedes o infraestructura crítica.',
    includes: ['Todo lo de SocIA Empresa', 'Control por funciones enterprise', 'Integridad en tiempo de ejecución', 'Auditoría avanzada', 'Multi-sede y activos críticos'],
    hardware: { vcpu: '8–16', ram: '16–32 GB', disco: '100 GB', gpu: 'Opcional 8 GB' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '4.000 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '240 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '2.400 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '400 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '4.000 USD', nota: 'al año' },
      { concepto: 'Negocio', valor: '0,10 USD', nota: 'por equipamiento, pago mensual' }
    ],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'omni-osint-el-vigilante',
    field: 'ciberseguridad',
    name: 'Omni-OSINT "El Vigilante"',
    tag: 'Inteligencia por análisis',
    short: 'Busca y organiza información pública sobre personas, correos o dominios en un solo informe.',
    description: 'El Vigilante es una plataforma de inteligencia de fuentes abiertas (OSINT). Tú indicas un objetivo (correo, teléfono, persona o dominio) y el sistema reúne información pública, la conecta en un grafo visual y genera un informe forense listo para revisar. Tiene 34 motores de búsqueda, hasta 20 consultas avanzadas y descargas con evidencia firmada (hash SHA-256). Funciona con modelos locales y siempre deja la decisión final al analista humano.',
    idealFor: 'Equipos de seguridad y analistas que necesitan investigar información pública con trazabilidad.',
    includes: ['34 motores de análisis', 'Grafo visual de relaciones', 'Informe en 6 secciones', 'Evidencia con hash SHA-256', 'Modelos locales, sin nube'],
    hardware: { vcpu: '8–16', ram: '16–32 GB', disco: '100–250 GB', gpu: 'Opcional 8–12 GB' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '300 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '30 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '300 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '20 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '200 USD', nota: 'al año' },
      { concepto: 'Negocio', valor: '1 USD', nota: 'por análisis realizado, pago mensual' }
    ],
    image: 'https://images.unsplash.com/photo-1509475826633-fed577a2c71b?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'honey-omni-ai',
    field: 'ciberseguridad',
    name: 'Honey-Omni-AI',
    tag: 'Honeypots por unidad',
    short: 'Señuelos inteligentes que atraen atacantes para detectarlos y aprender de sus movimientos.',
    description: 'Honey-Omni-AI despliega "honeypots": sistemas señuelo que parecen reales para atraer actividad maliciosa. Cuando un atacante cae en la trampa, el sistema registra lo que hace y usa IA para clasificar y relacionar los eventos. Así detectas amenazas antes de que lleguen a tus sistemas reales. Se opera bajo tu control y se integra con Omni-SocIA para mejorar su capacidad de aprendizaje.',
    idealFor: 'Organizaciones que quieren detectar ataques tempranos y estudiar el comportamiento de amenazas.',
    includes: ['Honeypots desplegables', 'Clasificación de eventos con IA', 'Correlación de actividad maliciosa', 'Integración con SocIA', 'Control total del cliente'],
    hardware: { vcpu: '4–16', ram: '8–32 GB', disco: '25–100 GB', gpu: 'Opcional 12 GB' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '300 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '20 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '200 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '25 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '250 USD', nota: 'al año' }
    ],
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'look-omni-ai',
    field: 'ciberseguridad',
    name: 'Look-Omni-AI',
    tag: 'Pentesting por análisis',
    short: 'Revisa tu red como lo haría un atacante autorizado y te entrega un reporte de riesgos.',
    description: 'Look-Omni-AI es una plataforma web de pruebas de seguridad (pentesting) para redes locales y superficies expuestas. Descubre los equipos conectados, detecta vulnerabilidades conocidas (CVEs), las ordena por riesgo y genera planes y reportes claros. Opera dentro de tu entorno y limita las consultas hacia fuera, manteniendo el control en tus manos.',
    idealFor: 'Equipos técnicos que necesitan evaluar la seguridad de su red sin exponer datos a terceros.',
    includes: ['Inventario automático de activos', 'Detección de vulnerabilidades (CVEs)', 'Planes de remediación', 'Reportes de riesgo', 'Operación local controlada'],
    hardware: { vcpu: '4–8', ram: '4–16 GB', disco: '10–25 GB', gpu: 'Opcional 8 GB' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '800 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '50 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '500 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '200 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '2.000 USD', nota: 'al año' },
      { concepto: 'Negocio', valor: '10 USD', nota: 'mensual' }
    ],
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'omni-webprotections',
    field: 'ciberseguridad',
    name: 'Omni-WebProtections',
    tag: 'WAF / Anti-DDoS por app',
    short: 'Protege tus sitios y aplicaciones web contra ataques, bots y tráfico malicioso.',
    description: 'Omni-WebProtections es un escudo gestionado para aplicaciones web. Combina firewall de aplicaciones (WAF), protección Anti-DDoS, control de bots y reglas inteligentes. Incluye un panel para administrar varios sitios, ver métricas y recibir alertas. Se adapta a la infraestructura del cliente y puede trabajar con Cloudflare en su plan gratuito.',
    idealFor: 'Organizaciones que publican sitios o aplicaciones web y necesitan protegerlos sin complejidad.',
    includes: ['WAF y Anti-DDoS', 'Control Anti-bot', 'Panel multi-sitio', 'Métricas y observabilidad', 'Reglas de bloqueo automáticas'],
    hardware: { vcpu: '4–8', ram: '8–16 GB', disco: '25–50 GB', gpu: 'No' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '200 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '20 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '200 USD', nota: 'al año' },
      { concepto: 'Licencia (1-10 apps)', valor: '10 USD', nota: 'por app' },
      { concepto: 'Licencia (>11 apps)', valor: '9 USD', nota: 'por app' }
    ],
    image: 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'omni-clearmail',
    field: 'ciberseguridad',
    name: 'Omni-ClearMail',
    tag: 'Correo por buzón',
    short: 'Filtra correos peligrosos, centraliza la cuarentena y da visibilidad al equipo de seguridad.',
    description: 'Omni-ClearMail protege el correo de tu organización. Analiza los mensajes con múltiples motores, detecta phishing y malware, y pone en cuarentena lo sospechoso. Ofrece paneles, reportes y auditoría encadenada para que nada pase desapercibido. Se instala en tu red y se conecta con pasarelas como KSMG, con control de acceso por roles.',
    idealFor: 'Empresas que necesitan controlar el correo corporativo y reducir el riesgo de phishing.',
    includes: ['Análisis multi-motor de correo', 'Cuarentena centralizada', 'Reportes y auditoría', 'Control de acceso por roles', 'Integración con pasarelas de correo'],
    hardware: { vcpu: '4–8', ram: '8–16 GB', disco: '25–50 GB', gpu: 'No' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '1.200 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '90 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '900 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '200 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '2.000 USD', nota: 'al año' },
      { concepto: 'Negocio', valor: '0,15 USD', nota: 'mensual' }
    ],
    image: 'https://images.unsplash.com/photo-1596526131083-e8c633c948d2?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'omni-traze',
    field: 'ciberseguridad',
    name: 'Omni-Traze',
    tag: 'Ciberseguridad análisis de trazas',
    short: 'Analiza registros y logs con IA local para reconstruir lo que pasó en un incidente.',
    description: 'Omni-Traze es un analizador de trazas con IA local. Recibe archivos de logs, carpetas o flujos en vivo y los normaliza, etiqueta y analiza en segundo plano. Permite hacer preguntas en lenguaje natural (chat RAG) sobre lo ocurrido y genera informes en Markdown, JSON, HTML o PDF. Ideal para investigaciones internas y reconstrucción de eventos.',
    idealFor: 'Equipos que necesitan entender incidentes revisando logs y evidencias técnicas.',
    includes: ['Ingesta de logs y trazas', 'Análisis con IA local', 'Chat para consultar evidencia (RAG)', 'Informes en varios formatos', 'Panel de métricas'],
    hardware: { vcpu: '2–4', ram: '2–4 GB', disco: '10–25 GB', gpu: 'No (opcional)' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '200 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '13 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '130 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '17 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '170 USD', nota: 'al año' }
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'omni-sentinel',
    field: 'ciberseguridad',
    name: 'Omni-Sentinel',
    tag: 'Detección y respuesta por equipamiento',
    short: 'Vigila varios sitios a la vez, detecta comportamientos sospechosos y bloquea automáticamente.',
    description: 'Omni-Sentinel detecta, correlaciona y responde a amenazas en múltiples sedes. Un agente en cada sitio lee los registros (SSH, Nginx, Apache, etc.), aplica reglas y bloquea ataques con ipset/nftables. La central une la información por cliente, deduplica alertas y usa IA local (Ollama) para explicar lo que pasa. Incluye notificaciones por Telegram, panel con roles y asistente guiado.',
    idealFor: 'Organizaciones con varios servidores o sedes que necesitan detección y bloqueo automático.',
    includes: ['Agente por sitio + central', 'Bloqueo automático (ipset/nftables)', 'IA local con salida segura', 'Notificaciones por Telegram', 'Dashboard con roles y auditoría'],
    hardware: { vcpu: '0,5–1,5 (2–4 con IA)', ram: '0,5 GB en reposo / 4–7 GB con modelo 7B', disco: '5–6 GB', gpu: 'No (opcional 6–8 GB VRAM)', nota: 'Los requisitos de RAM dependen del modelo de IA elegido.' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '2.000 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '120 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '1.200 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '200 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '2.000 USD', nota: 'al año' },
      { concepto: 'Negocio', valor: '0,15 USD', nota: 'por equipamiento, pago mensual' }
    ],
    image: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=1200&q=80'
  },

  // EMPRESARIAL
  {
    slug: 'omni-pki',
    field: 'empresarial',
    name: 'Omni-PKI',
    tag: 'Criptografía',
    short: 'Emite y gestiona certificados digitales para firmar, cifrar y dar confianza a tus sistemas.',
    description: 'Omni-PKI es una infraestructura de clave pública (PKI) para crear y administrar certificados digitales X.509. Permite tener autoridad certificadora propia (raíz e intermedia), firma digital (CAdES/XAdES/PAdES), sellado de tiempo, control de acceso con MFA y auditoría encadenada. Todo opera en red interna, con enfoque BYOK (tus llaves, bajo tu control).',
    idealFor: 'Organizaciones que necesitan certificados propios, firma digital y control criptográfico interno.',
    includes: ['Autoridad certificadora propia', 'Firma digital y sellado de tiempo', 'MFA y control por roles', 'Auditoría hash-encadenada', 'Operación en red interna'],
    hardware: { vcpu: '4–8', ram: '8–16 GB', disco: '25–50 GB', gpu: 'No (+HSM opcional)' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '300 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '20 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '200 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '20 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '200 USD', nota: 'al año' },
      { concepto: 'Negocio', valor: '0,15 USD', nota: 'mensual' },
      { concepto: 'Acompañar certificación', valor: '600 USD', nota: 'servicio' }
    ],
    image: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'omni-plan',
    field: 'empresarial',
    name: 'Omni-Plan',
    tag: 'Cumplimiento por unidad',
    short: 'Organiza planes, indicadores, riesgos y evidencias de cumplimiento en un solo lugar.',
    description: 'Omni-Plan es una plataforma para gestionar el cumplimiento normativo y la planificación de la organización. Conecta objetivos estratégicos, indicadores (KPIs), riesgos, acciones de mejora y evidencias. Facilita auditorías porque todo queda trazado: qué se planificó, quién lo hizo y qué evidencia lo respalda. Se despliega en tu infraestructura con acceso seguro (TLS 1.3).',
    idealFor: 'Empresas e instituciones que necesitan ordenar su sistema de gestión y estar listas para auditorías.',
    includes: ['Planificación estratégica y KPIs', 'Gestión de riesgos y cumplimiento', 'Evidencias trazables', 'Control interno y calidad', 'Portal de operación seguro'],
    hardware: { vcpu: '8–16', ram: '16–32 GB', disco: '100–250 GB', gpu: 'No' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '200 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '13 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '130 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '17 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '170 USD', nota: 'al año' }
    ],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'omni-consult',
    field: 'empresarial',
    name: 'Omni-Consult',
    tag: 'RAG por unidad',
    short: 'Un consultor interno que responde preguntas usando el conocimiento de tu propia organización.',
    description: 'Omni-Consult es una plataforma de consultas con IA (RAG) que aprende de los documentos de tu empresa: legales, técnicos, comerciales o sanitarios. Los equipos hacen preguntas y reciben respuestas basadas en el conocimiento corporativo, sin enviar datos a internet. Permite áreas aisladas por dominio y permisos por usuario.',
    idealFor: 'Organizaciones con mucho conocimiento interno que quieren respuestas rápidas y seguras.',
    includes: ['Consultas en lenguaje natural', 'Conocimiento corporativo privado', 'Áreas aisladas por dominio', 'Permisos por usuario', 'Funciona sin internet'],
    hardware: { vcpu: '4–8', ram: '8–16 GB', disco: '50 GB', gpu: 'Opcional 8 GB' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '200 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '13 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '130 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '17 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '170 USD', nota: 'al año' }
    ],
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'omni-iotcra',
    field: 'empresarial',
    name: 'Omni-IoTCRA',
    tag: 'Cumplimiento por app',
    short: 'Ayuda a fabricantes IoT a organizar evidencias y cumplir el reglamento de ciberresiliencia (CRA).',
    description: 'Omni-IoTCRA ayuda a fabricantes de dispositivos IoT a organizar y sostener el cumplimiento del Reglamento de Ciberresiliencia (CRA, UE) y NIS2. Centraliza evidencias, procesos y controles asociados a los requisitos regulatorios. Funciona con licenciamiento offline (fail-closed) y se despliega como instancia por cliente.',
    idealFor: 'Fabricantes IoT que necesitan preparar y mantener el cumplimiento CRA/NIS2.',
    includes: ['Gestión de evidencias CRA/NIS2', 'Controles y procesos trazables', 'Licenciamiento 100% offline', 'Instancia por cliente', 'Acompañamiento al cumplimiento'],
    hardware: { vcpu: '4–8', ram: '8–16 GB', disco: '50 GB', gpu: 'No' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '400 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '50 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '500 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '50 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '500 USD', nota: 'al año' }
    ],
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'omni-vpn',
    field: 'empresarial',
    name: 'Omni-VPN',
    tag: 'Conectividad segura',
    short: 'Conexión segura al exterior con registro y trazabilidad de cada sesión.',
    description: 'Omni-VPN permite conectarse al exterior de forma segura usando VPN con altos niveles de cifrado. Lo importante: mantiene trazabilidad completa. Cada salida queda registrada, con evidencia de las sesiones, para facilitar el control interno y el cumplimiento de la organización.',
    idealFor: 'Organizaciones que necesitan acceder a recursos externos sin perder control ni trazabilidad.',
    includes: ['VPN con cifrado fuerte', 'Registro de auditoría de sesiones', 'Trazabilidad de conexiones', 'Control por organización', 'Despliegue en tu infraestructura'],
    hardware: { vcpu: '2–4', ram: '4–8 GB', disco: '25 GB', gpu: 'No' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '300 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '20 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '200 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '25 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '250 USD', nota: 'al año' }
    ],
    image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'traxia',
    field: 'empresarial',
    name: 'Traxia',
    tag: 'Transporte y logística por equipamiento',
    short: 'Plataforma completa para gestionar transporte, flotas y logística de punta a punta.',
    description: 'Traxia (LOBO NEGRO) es una plataforma de gestión de transporte y logística de ciclo completo. Incluye panel web con 19 pantallas y 10 idiomas, API segura, aplicaciones para conductor y cliente, base de datos con geolocalización y un sistema de tareas para correo, pagos y mapas. Pensada para operar con control total y trazabilidad.',
    idealFor: 'Empresas de transporte y logística que necesitan controlar operaciones, flota y clientes en un solo sistema.',
    includes: ['Panel web (19 pantallas, 10 idiomas)', 'Apps para conductor y cliente', 'API segura con JWT', 'Geolocalización y mapas', 'Pagos, correo y reportes'],
    hardware: { vcpu: '~5 (pico)', ram: '4,7–5,2 GB', disco: '20–50 GB', gpu: 'No', nota: '6 procesos: API, worker, web, nginx, PostgreSQL, Redis.' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '2.000 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '120 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '1.200 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '200 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '2.000 USD', nota: 'al año' },
      { concepto: 'Negocio', valor: '0,15 USD', nota: 'por equipamiento, pago mensual' }
    ],
    image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1200&q=80'
  },

  // ARTE
  {
    slug: 'la-galeria',
    field: 'arte',
    name: 'La Galería',
    tag: 'Marketplace de arte y música',
    short: 'Marketplace para vender obras y música con contratos, licencias y pagos protegidos.',
    description: 'La Galería es un marketplace de obras de arte y música. Permite publicar obras, definir licencias, firmar contratos y cobrar con pagos en custodia (escrow) que se liberan de forma segura. Incluye perfiles con reputación, chat, panel de administración, autenticación con 2FA para administradores y auditoría de movimientos.',
    idealFor: 'Artistas, sellos y colectivos que quieren comercializar arte y música con reglas claras y pagos seguros.',
    includes: ['Catálogo de arte y música', 'Contratos y licencias', 'Pagos en custodia (escrow)', 'Reputación y evaluaciones', 'Panel de administración con 2FA'],
    hardware: { vcpu: '2', ram: '0,2–0,4 GB', disco: '< 0,25 GB local', gpu: 'No' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '300 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '20 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '200 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '25 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '250 USD', nota: 'al año' }
    ],
    image: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80'
  },

  // SOCIEDAD
  {
    slug: 'omni-scholl',
    field: 'sociedad',
    name: 'Omni-Scholl',
    tag: 'Formación por unidad',
    short: 'Plataforma de cursos en línea en español, lista para capacitar equipos o comunidades.',
    description: 'Omni-Scholl es una plataforma de formación basada en Moodle, en español y lista para usar en tu red local. Incluye certificados, roles (instructor/estudiante), cursos de ejemplo, cuestionarios y un flujo de pago confirmado. Es una base sólida para programas de capacitación internos o institucionales, sin depender de la nube.',
    idealFor: 'Instituciones y empresas que necesitan capacitar personas con una plataforma propia.',
    includes: ['Moodle en español', 'Certificados y evaluaciones', 'Roles de instructor y alumno', 'Curso demo listo', 'Despliegue local con HTTPS opcional'],
    hardware: { vcpu: '2–4', ram: '2–4 GB', disco: '10–25 GB', gpu: 'No' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '300 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '20 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '200 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '25 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '250 USD', nota: 'al año' }
    ],
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'la-secretaria',
    field: 'sociedad',
    name: 'La Secretaria',
    tag: 'Transcripción y actas',
    short: 'Convierte reuniones y audios en texto, resúmenes y compromisos, sin salir a la nube.',
    description: 'La Secretaria es un sistema local que transforma reuniones y audios en texto, resúmenes y listas de compromisos. La transcripción y el resumen se ejecutan en la máquina o red privada del cliente: nada se envía a servicios en la nube. Incluye control de acceso por roles, multi-organización y cupo por licencia.',
    idealFor: 'Equipos que quieren actas y resúmenes de reuniones manteniendo la información en privado.',
    includes: ['Transcripción local de audio', 'Resúmenes y compromisos', 'Sin envío a la nube', 'Control de acceso y roles', 'Multi-organización'],
    hardware: { vcpu: '4–8', ram: '8–16 GB', disco: '20–50 GB', gpu: 'Opcional 8–12 GB' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '200 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '20 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '200 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '25 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '250 USD', nota: 'al año' }
    ],
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'omni-conf',
    field: 'sociedad',
    name: 'Omni-Conf',
    tag: 'Conferencias por unidad',
    short: 'Sala de reuniones privada en tu red para hablar, compartir pantalla y levantar actas.',
    description: 'Omni-Conf es una plataforma de videoconferencias privada para tu red. Permite conectar, hablar, compartir pantalla y generar subtítulos y actas. Usa WebRTC con señalización propia y puede apoyarse en STUN/TURN según la red. Todo queda dentro de la infraestructura del cliente, sin depender de servicios externos.',
    idealFor: 'Organizaciones que necesitan reuniones virtuales privadas sin usar plataformas públicas.',
    includes: ['Videoconferencia en red local', 'Compartir pantalla y presencia', 'Subtítulos y actas', 'Señalización propia (WebRTC)', 'Sin dependencia de nube'],
    hardware: { vcpu: '4–8', ram: '8–16 GB', disco: '20–50 GB', gpu: 'Opcional 8–12 GB' },
    prices: [
      { concepto: 'Entrenamiento', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '300 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '25 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '250 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '30 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '300 USD', nota: 'al año' }
    ],
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80'
  }
];

export const services: Service[] = [
  { name: 'Entrenamiento', description: 'Formación y transferencia de conocimiento adaptada al equipo.', price: '40 USD', unit: 'por persona' },
  { name: 'Desarrollo seguro', description: 'Seguridad incorporada desde el diseño y durante todo el ciclo de vida.', price: '13 USD/hora', unit: 'consulta personalizada' },
  { name: 'Soluciones llave en mano', description: 'Diseño y entrega integral de una solución lista para operar.', price: '13 USD/hora', unit: 'consulta personalizada' },
  { name: 'Documentar políticas, procedimientos y PSI', description: 'Elaboración y revisión de políticas y plan de seguridad de la información.', price: '300 USD', unit: 'por unidad' },
  { name: 'Expediente de acreditación', description: 'Preparación y organización de evidencias para procesos de acreditación.', price: '500 USD', unit: 'por app' },
  { name: 'Análisis de código', description: 'Revisión de código para detectar problemas de seguridad y calidad.', price: '50 USD', unit: 'por app' },
  { name: 'Colaboración en ciberseguridad', description: 'Apoyo experto puntual o continuado integrado con tu equipo.', price: '20 USD', unit: 'por día' },
  { name: 'QA y rendimiento CI/CD', description: 'Pruebas de calidad y rendimiento automatizadas en tus pipelines.', price: '600 USD', unit: 'por mes (500 pruebas)' },
  { name: 'Análisis de infraestructura', description: 'Evaluación del estado de infraestructura para identificar riesgos y mejoras.', price: '130 / 120 / 110 USD', unit: '1 nodo / 1-10 / >11' },
  { name: 'Auditoría de seguridad', description: 'Revisión estructurada de la postura de seguridad frente a controles acordados.', price: '130 / 120 / 110 USD', unit: 'según escala' },
  { name: 'Acompañamiento en I+D', description: 'Soporte experto en iniciativas de investigación y desarrollo.', price: '130 / 120 / 110 USD', unit: 'según escala' },
  { name: 'Hacking ético', description: 'Pruebas de seguridad autorizadas que simulan ataques controlados.', price: '130 / 120 / 110 USD', unit: 'según escala' },
  { name: 'Análisis de trazas', description: 'Examen de logs y evidencias técnicas para reconstruir eventos.', price: '30 / 25 / 20 USD', unit: 'según escala' },
  { name: 'Análisis de incidentes, forense e investigación', description: 'Apoyo para identificar y entender incidentes con enfoque de evidencia.', price: '400 / 700 / 1.200 USD', unit: 'semana / quincena / mes' },
  { name: 'Dictamen de seguridad', description: 'Evaluación técnica independiente con conclusiones y nivel de riesgo.', price: 'Consulta personalizada', unit: 'según alcance' },
  { name: 'Asesoría para inversiones', description: 'Acompañamiento para evaluar y materializar proyectos de inversión.', price: 'Consulta personalizada', unit: 'según alcance' }
];

export const promos: Promo[] = [
  {
    id: 'promo-licencia-anual',
    title: 'Licencia anual con 2 meses de ventaja',
    type: 'licencia-especial',
    value: '2 meses incluidos',
    description: 'Al contratar la licencia anual de cualquier producto, el soporte del periodo queda cubierto con condición especial. Definido por el cliente según campaña.',
    appliesTo: 'Todos los productos con licencia anual',
    conditions: 'Aplican condiciones comerciales según producto y alcance. Promoción definida por OMNI.',
    active: true
  },
  {
    id: 'promo-pyme-shield',
    title: 'Bundle Escudo PYME',
    type: 'bundle',
    value: 'Pack especial',
    description: 'Combinación sugerida para pequeñas y medianas empresas: Omni-WebProtections + Omni-ClearMail + Omni-Sentinel. Descuento definido por el cliente.',
    appliesTo: 'WebProtections, ClearMail, Sentinel',
    conditions: 'Sujeto a evaluación de infraestructura y alcance. No acumulable con otras promociones salvo aprobación comercial.',
    active: true
  },
  {
    id: 'promo-despliegue',
    title: 'Descuento en despliegue inicial',
    type: 'descuento',
    value: '% definido por cliente',
    description: 'Descuento especial sobre el despliegue inicial para nuevos clientes o proyectos de múltiples productos.',
    appliesTo: 'Despliegue (pago único)',
    conditions: 'No acumulable con otras promociones salvo aprobación comercial.',
    active: true
  },
  {
    id: 'promo-soporte-anual',
    title: 'Primer año de soporte incluido',
    type: 'licencia-especial',
    value: '12 meses de soporte',
    description: 'Al contratar el despliegue de dos o más soluciones, el primer año de soporte nivel 3 queda incluido en la licencia.',
    appliesTo: 'Proyectos con dos o más productos desplegados',
    conditions: 'Válido durante el primer año desde el despliegue. Renovación según tarifa vigente.',
    active: true
  },
  {
    id: 'promo-sociedad-digital',
    title: 'Pack Sociedad Digital',
    type: 'bundle',
    value: '3 soluciones',
    description: 'Combinación para instituciones educativas y culturales: La Secretaría + La Galería + Omni-Scholl, con acompañamiento de puesta en marcha.',
    appliesTo: 'La Secretaría, La Galería, Omni-Scholl',
    conditions: 'Sujeto a evaluación de alcance y número de usuarios. Condiciones definidas por OMNI.',
    active: true
  },
  {
    id: 'promo-migracion',
    title: 'Migración asistida sin costo',
    type: 'descuento',
    value: 'Migración incluida',
    description: 'Acompañamos la migración desde tu solución actual hacia el ecosistema OMNI, sin costo adicional de puesta en marcha.',
    appliesTo: 'Clientes que sustituyen una solución existente',
    conditions: 'Incluye planificación y acompañamiento. No incluye licencias ni hardware.',
    active: true
  }
];

export const news: NewsItem[] = [
  {
    slug: 'omni-parque-cientifico',
    title: 'OMNI fortalece su trabajo desde el Parque Científico Tecnológico de La Habana',
    date: '2026-05-10',
    excerpt: 'OMNI continúa desarrollando soluciones de ciberseguridad e IA local orientadas a la soberanía tecnológica y la eficiencia de las organizaciones.',
    image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=80',
    tag: 'Institucional'
  },
  {
    slug: 'ia-local-soberania',
    title: 'IA local: proteger sin sacar los datos de tu infraestructura',
    date: '2026-05-02',
    excerpt: 'Las soluciones OMNI incorporan modelos y análisis dentro de la red del cliente, reduciendo exposición y aumentando el control.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=80',
    tag: 'Tecnología'
  },
  {
    slug: 'soporte-nivel-3',
    title: 'Soporte nivel 3 y acompañamiento: más allá del despliegue',
    date: '2026-04-20',
    excerpt: 'Cada sistema OMNI se entrega licenciado, con soporte y posibilidad de adecuación a las necesidades reales de cada organización.',
    image: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=80',
    tag: 'Servicios'
  },
  {
    slug: 'encuentro-innovacion',
    title: 'OMNI participa en el encuentro de innovación del Parque Tecnológico',
    date: '2026-04-08',
    excerpt: 'El equipo presentó casos de uso de IA local aplicados a la protección de infraestructuras críticas y a la gestión documental.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    tag: 'Institucional'
  },
  {
    slug: 'auditoria-encadenada',
    title: 'Nuevos módulos de auditoría con registro encadenado',
    date: '2026-03-22',
    excerpt: 'Las consolas OMNI incorporan trazabilidad verificable de cada acción, pensada para procesos de acreditación y control interno.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
    tag: 'Producto'
  },
  {
    slug: 'formacion-equipos',
    title: 'Formación en ciberseguridad para equipos no técnicos',
    date: '2026-03-05',
    excerpt: 'Un programa breve y práctico para que cualquier persona de la organización reconozca riesgos y actúe con criterio.',
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
    tag: 'Formación'
  }
];

export const principles = [
  'Trabajamos con respeto a las leyes de protección de datos.',
  'Utilizamos IA local siempre que sea razonablemente posible.',
  'Empleamos altos niveles de criptografía en todos nuestros productos.',
  'Estamos abiertos a la creación de proyectos a la medida y a la colaboración institucional.',
  'Creemos en una buena relación comercial donde ambas partes salgan ganando.',
  'Todos los sistemas son licenciados y cuentan con soporte nivel 3.',
  'Realizamos adecuaciones en función de las necesidades propias de las organizaciones.'
];

export const fieldById = Object.fromEntries(fields.map(f => [f.id, f])) as Record<FieldId, Field>;
export const productsByField = (field: FieldId) => products.filter(p => p.field === field);
export const getProduct = (slug: string) => products.find(p => p.slug === slug);
export const priceAnchor = (p: Product) => {
  const lic = p.prices.find(x => x.concepto.toLowerCase().includes('licencia (mensual)'));
  if (lic) return `${lic.valor}/mes`;
  const dep = p.prices.find(x => x.concepto.toLowerCase().includes('despliegue'));
  if (dep) return `desde ${dep.valor}`;
  return 'Consultar';
};

