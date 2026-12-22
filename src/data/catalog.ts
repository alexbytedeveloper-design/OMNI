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
  /** Additional fields where the product is also listed (e.g. EchoTranscribe in Sociedad). */
  fields?: FieldId[];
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
    name: 'Omni-SocIA v2.0',
    tag: 'SOC por equipamiento',
    short: 'Centraliza supervisión, detección y respuesta de seguridad en una sola consola con IA local.',
    description: 'Omni-SocIA v2.0 es una plataforma de operaciones de seguridad que reúne eventos de perímetro, red, endpoints y aplicaciones para convertirlos en alertas priorizadas y casos gestionables. Cubre el ciclo completo del incidente: detección, correlación, triage, escalamiento, respuesta asistida y cierre con evidencia. Incorpora inventario de activos, seguimiento de vulnerabilidades, control de conexiones externas y recomendaciones configurables con validación humana. Se despliega en tu infraestructura con MFA TOTP, SSO OIDC, permisos por rol en ingesta y análisis, deduplicación de alertas, alta disponibilidad, TLS con Caddy y copias de seguridad cifradas. Incluye Honey-Omni-AI para enriquecer la detección temprana.',
    idealFor: 'Empresas que necesitan operar su seguridad con disciplina, trazabilidad y respuesta coordinada desde una sola consola.',
    includes: [
      'Detección, correlación, triage y respuesta asistida',
      'Inventario de activos y seguimiento de vulnerabilidades',
      'MFA TOTP y SSO OIDC',
      'Permisos por rol en ingesta y análisis',
      'Deduplicación de alertas y casos gestionables',
      'Almacén SQL con migraciones seguras',
      'Alta disponibilidad, TLS con Caddy y copias cifradas',
      'Integración con Honey-Omni-AI'
    ],
    hardware: { vcpu: '8–16', ram: '16–32 GB', disco: '100 GB', gpu: 'Opcional 8 GB' },
    prices: [
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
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
    name: 'Omni-SocIA v2.0 for Business',
    tag: 'SOC por equipamiento',
    short: 'La edición avanzada de SocIA v2.0 para grandes organizaciones con varias sedes y activos críticos.',
    description: 'Omni-SocIA v2.0 for Business lleva las capacidades de la edición base a entornos de mayor escala. Añade controles enterprise, arranque estricto configurable sin licencia, verificación de integridad en tiempo de ejecución y auditoría avanzada. Mantiene el despliegue local, la soberanía total de los datos y las mejoras de v2.0: MFA TOTP, SSO OIDC, permisos por rol, deduplicación de alertas, alta disponibilidad y copias cifradas. Incluye Honey-Omni-AI y recomendaciones de IA con validación humana para cada incidente.',
    idealFor: 'Grandes organizaciones, operadores y entidades con múltiples sedes o infraestructura crítica.',
    includes: [
      'Todo lo de Omni-SocIA v2.0',
      'Controles enterprise por funciones',
      'Arranque estricto configurable sin licencia',
      'Verificación de integridad en tiempo de ejecución',
      'Auditoría avanzada y trazabilidad de acciones',
      'Multi-sede y activos críticos',
      'Alta disponibilidad y copias cifradas',
      'Integración con Honey-Omni-AI'
    ],
    hardware: { vcpu: '8–16', ram: '16–32 GB', disco: '100 GB', gpu: 'Opcional 8 GB' },
    prices: [
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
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
    name: 'El_Vigilante',
    tag: 'Inteligencia por análisis',
    short: 'Convierte un dato suelto en una investigación OSINT completa, trazable y lista para presentar.',
    description: 'El_Vigilante es una plataforma unificada de inteligencia de fuentes abiertas (OSINT) que inicia una investigación desde un nombre, correo, teléfono, dominio, usuario o imagen. Detecta el tipo de entidad y orquesta de forma recursiva los motores de búsqueda y recopilación hasta la profundidad configurada, conectando hallazgos sin duplicados en un grafo de conocimiento. Gestiona casos, organizaciones, usuarios, historial y lotes de consultas con seguimiento de estado. Los hallazgos se clasifican por severidad, conservan huella de integridad y se documentan en informes de comprobación exportables en PDF, DOC, CSV, MD y ZIP. Opera completamente en local para proteger la confidencialidad de la investigación.',
    idealFor: 'Equipos de seguridad, analistas y áreas de prevención de fraude que necesitan investigar información pública con rigor probatorio.',
    includes: [
      'Análisis automático del tipo de entidad',
      '34 motores de búsqueda y consultas recursivas',
      'Grafo visual de relaciones y hallazgos',
      'Gestión de casos, organizaciones y lotes',
      'Clasificación por severidad con huella de integridad',
      'Informes de comprobación con evidencia y conclusión',
      'Exportación en PDF, DOC, CSV, MD y ZIP',
      'Operación local en contenedor único'
    ],
    hardware: { vcpu: '8–16', ram: '16–32 GB', disco: '100–250 GB', gpu: 'Opcional 8–12 GB' },
    prices: [
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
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
    short: 'Atrae atacantes reales con señuelos creíbles y convierte su actividad en inteligencia útil para la defensa.',
    description: 'Honey-Omni-AI es una plataforma de decepción cibernética que despliega señuelos para simular servicios y activos creíbles, registrar el comportamiento del atacante y mostrarlo en una consola central. Observa técnicas, credenciales probadas, comandos ejecutados y movimientos de reconocimiento antes de que impacten sistemas productivos. Incluye puertos trampa, señuelos de TI, red e IoT, análisis por atacante, protocolo, puerto y tipo de acción, y enriquecimiento de orígenes con reputación. Soporta escucha segura con TLS opcional, exportación de IOC, notificaciones web con cola de reintentos, health check, métricas para Prometheus y límite de frecuencia en tráfico UDP. Se ejecuta en contenedor endurecido sin privilegios de administrador y se integra con Omni-SocIA.',
    idealFor: 'Organizaciones que quieren anticiparse al atacante, detectar reconocimiento temprano y enriquecer su capacidad de respuesta sin exponer sistemas productivos.',
    includes: [
      'Señuelos para servicios de TI, red e IoT',
      'Escucha segura con TLS opcional',
      'Análisis por atacante, protocolo y acción',
      'Exportación de indicadores de compromiso (IOC)',
      'Notificaciones web con cola de reintentos',
      'Health check y métricas para Prometheus',
      'Límite de frecuencia en tráfico UDP',
      'Contenedor seguro sin privilegios de administrador'
    ],
    hardware: { vcpu: '4–16', ram: '8–32 GB', disco: '25–100 GB', gpu: 'Opcional 12 GB' },
    prices: [
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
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
    short: 'Mapea la red local y prioriza vulnerabilidades en una vista visual para decidir acciones de pentesting autorizadas.',
    description: 'Look-Omni-AI es una herramienta web de pruebas de penetración autorizadas orientada a descubrir y comprender la superficie de exposición dentro de una red local. Escanea dispositivos alcanzables y presenta la información en un diagrama interactivo con IP, MAC, fabricante, sistema estimado, tipo de dispositivo, puertos abiertos, servicios detectados y vulnerabilidades asociadas. Incorpora metodologías de referencia como PTES, OWASP WSTG, NIST SP 800-115 y MITRE ATT&CK. Genera planes de post-explotación y documentación sin ejecutar acciones remotas, lo que facilita preparar auditorías y comunicar hallazgos a perfiles no técnicos. Opera dentro de tu entorno y limita las consultas hacia fuera.',
    idealFor: 'Equipos técnicos que necesitan evaluar la seguridad de su red y ordenar el trabajo de pentesting sin exponer datos a terceros.',
    includes: [
      'Escaneo de dispositivos alcanzables',
      'Diagrama interactivo de activos y relaciones',
      'Inventario con IP, MAC, fabricante y sistema estimado',
      'Puertos abiertos, servicios y vulnerabilidades (CVEs)',
      'Metodologías PTES, OWASP WSTG, NIST SP 800-115 y MITRE ATT&CK',
      'Planes de post-explotación y documentación',
      'Reportes de riesgo sin acciones remotas',
      'Operación local controlada'
    ],
    hardware: { vcpu: '4–8', ram: '4–16 GB', disco: '10–25 GB', gpu: 'Opcional 8 GB' },
    prices: [
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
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
    short: 'Protege sitios web y aplicaciones con defensa gestionada que sigue disponible incluso ante fallos del filtrado.',
    description: 'Omni-WebProtections es una plataforma de protección web gestionada para pymes y proveedores de servicios administrados. Combina firewall de aplicaciones web (WAF), mitigación anti-DDoS, control anti-bot, CrowdSec y Cloudflare, operando exclusivamente en capas gratuitas para reducir la barrera de entrada. Puede desplegarse en VPS, infraestructura propia o nube, y ofrece modos de operación según los recursos disponibles. Incluye observabilidad con métricas y registros, políticas de protección y una regla clave: apertura segura ante falla, para que la web siga disponible si un componente de filtrado falla. Un panel multi-sitio permite administrar varios sitios, ver métricas y recibir alertas.',
    idealFor: 'Pymes y organizaciones que publican sitios o aplicaciones web y necesitan protección profesional sin costos elevados ni riesgo de indisponibilidad.',
    includes: [
      'WAF, anti-DDoS y control anti-bot',
      'Integración con CrowdSec y Cloudflare',
      'Operación en capas gratuitas',
      'Apertura segura ante falla del filtrado',
      'Panel multi-sitio con métricas y registros',
      'Políticas de protección y alertas',
      'Reglas de bloqueo automáticas',
      'Despliegue en VPS, infraestructura propia o nube'
    ],
    hardware: { vcpu: '4–8', ram: '8–16 GB', disco: '25–50 GB', gpu: 'No' },
    prices: [
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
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
    short: 'Centraliza la seguridad del correo y decide por cada mensaje si entregarlo, aislarlo o bloquearlo con evidencia auditable.',
    description: 'Omni-ClearMail es una plataforma de gobierno y filtrado inteligente del correo que opera dentro de la infraestructura del cliente. Analiza cada mensaje entrante y saliente con reglas YARA, modelo local de aprendizaje automático, ClamAV, análisis en entorno aislado, inspección estática de adjuntos y validación SPF, DKIM, DMARC y KSMG, y emite un veredicto explicable: entregar, poner en cuarentena o bloquear. Detecta automáticamente los servidores hijos a partir de cabeceras y direcciones internas, y ofrece un tablero por servidor con vista consolidada y exportación filtrable en CSV o JSON. Incluye cuarentena centralizada con evidencia por motor, liberación controlada, purificación de adjuntos, informes por buzón y reportes diarios o mensuales. Sus herramientas se actualizan en sitio con respaldo y reversión, el instalador de Windows valida licencia y archivo .env, y el licenciamiento OMNI-Lic funciona fuera de línea con firma Ed25519.',
    idealFor: 'Empresas que necesitan controlar el correo corporativo, reducir phishing y fraude, y demostrar cada decisión con evidencia auditable.',
    includes: [
      'Análisis multi-motor con reglas YARA, IA local y ClamAV',
      'Validación SPF, DKIM, DMARC y KSMG',
      'Veredicto explicable: entregar, aislar o bloquear',
      'Servidores hijos detectados automáticamente',
      'Tablero por servidor con vista consolidada',
      'Exportación filtrable en CSV y JSON',
      'Cuarentena centralizada y liberación controlada',
      'Actualizaciones en sitio, instalador Windows y licencia OMNI-Lic'
    ],
    hardware: { vcpu: '4–8', ram: '8–16 GB', disco: '25–50 GB', gpu: 'No' },
    prices: [
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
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
    short: 'Centraliza la trazabilidad operativa de seguridad en TraceLens para seguir evidencias y acciones en un solo punto.',
    description: 'Omni-Traze es un módulo del ecosistema orientado a centralizar la trazabilidad operativa de seguridad bajo el componente TraceLens. Reúne registros, evidencias y acciones en una estructura común que facilita el seguimiento, la consulta y el control de lo ocurrido. Su base incluye el servicio, la configuración de despliegue y la preparación del almacenamiento para construir sobre una estructura técnica definida. Permite responder qué ocurrió, cuándo ocurrió y qué se hizo al respecto con una secuencia verificable. También analiza trazas con IA local, admite consultas en lenguaje natural (chat RAG) y genera informes en Markdown, JSON, HTML o PDF.',
    idealFor: 'Equipos que necesitan coordinar la respuesta, analizar incidentes y preparar evidencia para auditoría con trazabilidad verificable.',
    includes: [
      'Trazabilidad operativa bajo TraceLens',
      'Registro unificado de eventos, evidencias y acciones',
      'Secuencia verificable de lo ocurrido',
      'Análisis de trazas con IA local',
      'Chat RAG para consultar evidencia',
      'Informes en Markdown, JSON, HTML y PDF',
      'Panel de métricas',
      'Coordinación entre equipos y soporte a auditorías'
    ],
    hardware: { vcpu: '2–4', ram: '2–4 GB', disco: '10–25 GB', gpu: 'No (opcional)' },
    prices: [
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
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
    short: 'Detecta y contiene ataques en múltiples sitios con respuesta controlada, cola offline y aviso inmediato.',
    description: 'Omni-Sentinel es un sistema multi-sitio de detección, notificación y respuesta ante ataques, para infraestructura propia o entornos gestionados de varios clientes. Combina agentes ligeros en cada sitio, una central de análisis y un tablero web de administración; los agentes leen señales locales, aplican reglas con umbrales y envían eventos relevantes para su correlación. Permite aprobar o descartar acciones, ejecutar bloqueos y desbloqueos con lista blanca y tiempo límite, y mantiene una cola fuera de línea para no perder eventos cuando falla la conectividad. Integra bloqueo con ipset/nftables, deduplicación de alertas por cliente, IA local con salida segura, notificaciones por Telegram, panel con roles y auditoría.',
    idealFor: 'Organizaciones con varios servidores o sedes que necesitan detección, control humano y respuesta coordinada ante ataques.',
    includes: [
      'Agente ligero por sitio y central de análisis',
      'Reglas con umbrales y correlación de eventos',
      'Cola fuera de línea para no perder eventos',
      'Bloqueo y desbloqueo con lista blanca y tiempo límite',
      'Bloqueo automático con ipset/nftables',
      'Notificaciones por Telegram',
      'IA local con salida segura',
      'Dashboard con roles, auditoría y visión por cliente'
    ],
    hardware: { vcpu: '0,5–1,5 (2–4 con IA)', ram: '0,5 GB en reposo / 4–7 GB con modelo 7B', disco: '5–6 GB', gpu: 'No (opcional 6–8 GB VRAM)', nota: 'Los requisitos de RAM dependen del modelo de IA elegido.' },
    prices: [
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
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
    short: 'Infraestructura de certificados propia con autoridad raíz offline, OCSP, CRL y sellado de tiempo.',
    description: 'Omni-PKI es una plataforma de infraestructura de clave pública para emitir y gestionar certificados digitales X.509 con criterios de seguridad empresarial. Su arquitectura de tres niveles separa la autoridad raíz fuera de línea, la autoridad intermedia en operación y los servicios de validación OCSP, CRL y sellado de tiempo, reduciendo riesgo y controlando el ciclo de vida de los certificados. Incluye API, portal web, despliegue en contenedores y componentes de soporte para operación continua. Permite emitir, revocar y consultar el estado de certificados para usuarios, servicios, dispositivos o sistemas internos, con firma digital CAdES/XAdES/PAdES, MFA, control por roles y auditoría encadenada. Todo opera en red interna con enfoque BYOK.',
    idealFor: 'Organizaciones que necesitan certificados propios, firma digital y control criptográfico interno sin depender de terceros.',
    includes: [
      'Autoridad raíz fuera de línea y autoridad intermedia',
      'Emisión, revocación y consulta de certificados X.509',
      'Validación con OCSP y CRL',
      'Sellado de tiempo y firma CAdES/XAdES/PAdES',
      'API, portal web y despliegue en contenedores',
      'MFA y control de acceso por roles',
      'Auditoría hash-encadenada',
      'Operación en red interna con enfoque BYOK'
    ],
    hardware: { vcpu: '4–8', ram: '8–16 GB', disco: '25–50 GB', gpu: 'No (+HSM opcional)' },
    prices: [
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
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
    short: 'Organiza planes de trabajo, sistemas de gestión, proyectos y cumplimiento con evidencia trazable por organización.',
    description: 'Omni-Plan es una plataforma multi-organización para planificación estratégica, operación y cumplimiento que conecta la ejecución diaria con la dirección institucional. Gestiona planes de trabajo individuales y empresariales vinculados a objetivos, responsables, plazos y resultados, además de proyectos y mejoras con el mismo criterio de control. Permite configurar sistemas de gestión como calidad (ISO 9001), seguridad y salud en el trabajo o seguridad de la información, estructurando responsabilidades, controles, evidencias y seguimientos. Sus auditorías y controles internos o externos se sustentan en evidencias, y una tarea solo se cierra cuando el responsable aporta la evidencia correspondiente. Aplica cifrado en reposo y en tránsito, separación estricta por organización, roles, doble factor, auditoría inmutable y reportes gerenciales.',
    idealFor: 'Empresas e instituciones que necesitan ordenar su sistema de gestión, cerrar brechas con evidencia y responder con solvencia ante auditorías.',
    includes: [
      'Planes de trabajo individuales y empresariales',
      'Objetivos, KPIs, riesgos y acciones de mejora',
      'Sistemas de gestión configurables (ISO 9001, SST, SGSI)',
      'Proyectos y gestión de mejoras',
      'Auditorías y controles sustentados en evidencias',
      'Cierre de tareas solo con evidencia aportada',
      'Cifrado, separación por organización, roles y 2FA',
      'Auditoría inmutable y reportes gerenciales'
    ],
    hardware: { vcpu: '8–16', ram: '16–32 GB', disco: '100–250 GB', gpu: 'No' },
    prices: [
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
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
    short: 'Crea consultores expertos por área que responden con base en la documentación propia de la organización.',
    description: 'Omni-Consult es una plataforma de consultoría multi-dominio con recuperación aumentada de conocimiento (RAG) que permite construir asistentes expertos por área sin desarrollo a medida. Cada dominio tiene su propia base documental, instrucciones, modelo y responsables, lo que asegura respuestas alineadas al contexto correcto y evita mezclar información entre áreas como legal, médico, técnico o recursos humanos. Incluye publicación controlada de dominios, aislamiento de colecciones de conocimiento, administración por roles y gestión del ciclo de vida de contenidos con borrado seguro y restauración cuando aplica. Los equipos consultan en lenguaje natural y reciben respuestas basadas en el conocimiento corporativo sin enviar datos a internet.',
    idealFor: 'Organizaciones con mucho conocimiento interno que quieren convertirlo en un servicio de consulta seguro, consistente y trazable.',
    includes: [
      'Asistentes expertos por dominio sin desarrollo a medida',
      'Base documental, instrucciones y modelo por dominio',
      'Aislamiento de colecciones de conocimiento',
      'Publicación controlada de dominios',
      'Administración por roles y responsables',
      'Ciclo de vida de contenidos con borrado seguro',
      'Consultas en lenguaje natural sin internet',
      'Trazabilidad de respuestas'
    ],
    hardware: { vcpu: '4–8', ram: '8–16 GB', disco: '50 GB', gpu: 'Opcional 8 GB' },
    prices: [
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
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
    short: 'Ayuda a fabricantes IoT a cumplir el Reglamento Europeo de Ciberresiliencia con orden, controles y evidencia.',
    description: 'Omni-IoTCRA es una plataforma para fabricantes de dispositivos IoT que necesitan prepararse y operar bajo el Reglamento Europeo de Resiliencia Cibernética (CRA) y NIS2. Ordena el proceso de cumplimiento centralizando configuración, datos y flujos técnicos en una base preparada para ambientes exigentes. Aplica validación estricta de configuración al arranque y opera con PostgreSQL y Redis, gestión de licencias, avisos y controles de calidad desde el propio ciclo de desarrollo y despliegue. Funciona con licenciamiento offline (fail-closed) y se despliega como instancia por cliente.',
    idealFor: 'Fabricantes IoT que necesitan reducir incertidumbre regulatoria, preparar evidencias técnicas y mantener el cumplimiento CRA/NIS2.',
    includes: [
      'Gestión de evidencias CRA y NIS2',
      'Controles y procesos trazables',
      'Validación estricta de configuración al arranque',
      'PostgreSQL y Redis para persistencia y servicio',
      'Licenciamiento offline (fail-closed)',
      'Gestión de licencias y avisos',
      'Controles de calidad en desarrollo y despliegue',
      'Instancia por cliente y acompañamiento'
    ],
    hardware: { vcpu: '4–8', ram: '8–16 GB', disco: '50 GB', gpu: 'No' },
    prices: [
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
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
    includes: [
      'VPN con cifrado fuerte',
      'Registro de auditoría de sesiones',
      'Trazabilidad de conexiones',
      'Control por organización',
      'Despliegue en tu infraestructura'
    ],
    hardware: { vcpu: '2–4', ram: '4–8 GB', disco: '25 GB', gpu: 'No' },
    prices: [
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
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
    short: 'Digitaliza el transporte de punta a punta, desde la ruta del conductor hasta el seguimiento del cliente.',
    description: 'Traxia es una plataforma de gestión de transporte y logística de ciclo completo que conecta operación, conductores y clientes en un mismo ecosistema. Incluye panel web de administración, API REST documentada, aplicaciones móviles para conductor y cliente y base de datos PostgreSQL/PostGIS para información operativa y geográfica. Cubre planificación, seguimiento de envíos, entregas, control de cobros, rutas y geocercas, dando visibilidad del estado del servicio a todos los actores. También incorpora tareas para correo, pagos y mapas, y opera con trazabilidad y control total.',
    idealFor: 'Empresas de transporte y logística que necesitan controlar operaciones, flota y clientes en un solo sistema.',
    includes: [
      'Panel web de administración (19 pantallas, 10 idiomas)',
      'API REST documentada y segura',
      'Apps para conductor y cliente',
      'Base de datos PostgreSQL/PostGIS',
      'Rutas, entregas y geocercas',
      'Seguimiento de envíos y visibilidad para el cliente',
      'Control de cobros, pagos y correo',
      'Geolocalización y mapas'
    ],
    hardware: { vcpu: '~5 (pico)', ram: '4,7–5,2 GB', disco: '20–50 GB', gpu: 'No', nota: '6 procesos: API, worker, web, nginx, PostgreSQL, Redis.' },
    prices: [
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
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
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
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
    name: 'omni-scholl',
    tag: 'Formación por unidad',
    short: 'Pone en marcha una escuela virtual en español, lista para impartir, evaluar y certificar.',
    description: 'omni-scholl es una plataforma de escuela virtual en español, empaquetada con los servicios necesarios para operar de forma estable y reproducible. Incluye servidor web, base de datos, correo de pruebas y tareas programadas, junto con guiones de instalación, verificación y activación de conexión segura. Incorpora gestión de cursos, usuarios y certificados, verificaciones rápidas del flujo principal y despliegue en contenedores para una puesta en marcha ordenada. Es una base confiable para programas de capacitación presencial, virtual o mixta bajo operación controlada por la propia organización.',
    idealFor: 'Instituciones y empresas que necesitan capacitar personas con un campus virtual propio, sin depender de la nube.',
    includes: [
      'Campus virtual en español listo para operar',
      'Servidor web, base de datos, correo de pruebas y tareas programadas',
      'Gestión de cursos, usuarios y certificados',
      'Guiones de instalación, verificación y conexión segura',
      'Verificaciones rápidas del flujo principal',
      'Despliegue en contenedores',
      'Evaluaciones y curso demo listo',
      'Formación presencial, virtual o mixta'
    ],
    hardware: { vcpu: '2–4', ram: '2–4 GB', disco: '10–25 GB', gpu: 'No' },
    prices: [
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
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
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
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
    short: 'Convierte grabaciones de reuniones en actas claras y accionables, sin sacar datos a la nube.',
    description: 'Omni-Conf es una aplicación web para grabar reuniones y generar informes estructurados de forma local, pensada para organizaciones que necesitan productividad sin comprometer la confidencialidad. Permite capturar audio, transcribir en tiempo real o de manera diferida con Whisper local y producir resúmenes con temas, decisiones, acciones y riesgos. Incorpora personalización de actas, diarización por hablantes en planes avanzados, exportación a PDF, DOCX y HTML y gestión multiusuario por invitación y roles. Funciona sin conexión y puede desplegarse en contenedores; también ofrece videoconferencia privada con WebRTC, compartición de pantalla y subtítulos dentro de tu red.',
    idealFor: 'Comités, proyectos, áreas legales y equipos directivos que requieren registro confiable de acuerdos sin usar plataformas públicas.',
    includes: [
      'Grabación y transcripción local con Whisper',
      'Transcripción en tiempo real o diferida',
      'Resúmenes con temas, decisiones, acciones y riesgos',
      'Personalización de actas y diarización por hablantes',
      'Exportación en PDF, DOCX y HTML',
      'Gestión multiusuario por invitación y roles',
      'Videoconferencia privada con WebRTC y compartición de pantalla',
      'Operación sin conexión y despliegue en contenedores'
    ],
    hardware: { vcpu: '4–8', ram: '8–16 GB', disco: '20–50 GB', gpu: 'Opcional 8–12 GB' },
    prices: [
      { concepto: 'Capacitación', valor: '40 USD', nota: 'por persona' },
      { concepto: 'Despliegue', valor: '300 USD', nota: 'pago único' },
      { concepto: 'Soporte nivel 3 (mensual)', valor: '25 USD', nota: 'al mes' },
      { concepto: 'Soporte nivel 3 (anual)', valor: '250 USD', nota: 'al año' },
      { concepto: 'Licencia (mensual)', valor: '30 USD', nota: 'al mes' },
      { concepto: 'Licencia (anual)', valor: '300 USD', nota: 'al año' }
    ],
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80'
  },

  // NUEVOS PRODUCTOS (Fase 1 de contenido)
  {
    slug: 'omni-audit',
    field: 'empresarial',
    name: 'Omni-Audit',
    tag: 'Cumplimiento y auditoría',
    short: 'Digitaliza auditorías normativas y entrega evidencia defendible de cumplimiento de principio a fin.',
    description: 'Omni-Audit es un sistema multi-organización de gobernanza y cumplimiento normativo que convierte auditorías dispersas en procesos controlados y trazables. Permite definir normativas, construir listas de verificación dinámicas, registrar evidencias y generar informes en PDF con un flujo claro para auditoría, cumplimiento y dirección. Separa los datos por organización y aplica controles de acceso y aislamiento para operar con seguridad en escenarios corporativos. Refuerza la confianza en la evidencia mediante cadena de custodia con huella SHA-256 encadenada y firma ECDSA, además de un motor de reglas basado en datos para evaluar cumplimiento. Contempla operación en infraestructura propia y despliegues aislados para entornos regulados.',
    idealFor: 'Equipos de auditoría, cumplimiento y dirección que necesitan transformar el cumplimiento en una capacidad continua, medible y demostrable.',
    includes: [
      'Gestión de normativas y listas de verificación dinámicas',
      'Registro de evidencias con cadena de custodia',
      'Huella SHA-256 encadenada y firma ECDSA',
      'Motor de reglas basado en datos',
      'Informes en PDF para auditoría y dirección',
      'Separación de datos por organización',
      'Controles de acceso y aislamiento',
      'Despliegue en infraestructura propia o aislada'
    ],
    hardware: { vcpu: 'Consultar', ram: 'Consultar', disco: 'Consultar', gpu: 'Consultar', nota: 'Requisitos definidos según alcance y despliegue.' },
    prices: [{ concepto: 'Precio', valor: 'Consultar', nota: 'según alcance' }],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'omni-authgw',
    field: 'empresarial',
    name: 'omni-authgw',
    tag: 'Autenticación centralizada',
    short: 'Una sola puerta de acceso protege todos los paneles OMNI sin modificar cada aplicación.',
    description: 'omni-authgw es la puerta de autenticación del ecosistema OMNI para paneles y consolas de operación. Publica el acceso del panel, exige inicio de sesión y enruta las solicitudes al sistema interno, evitando que cada aplicación resuelva por separado el control de acceso. Concentra la administración de usuarios en perfiles autorizados: altas controladas, cambio obligatorio de clave en el primer acceso, baja lógica con cierre de sesión inmediato y reactivación trazable. Reserva rutas propias para sesión, salud y gestión, manteniendo separadas la lógica de acceso y la lógica de negocio. Unifica la experiencia de entrada y reduce errores de configuración que podrían dejar interfaces expuestas.',
    idealFor: 'Organizaciones y equipos que operan varios paneles OMNI y necesitan estandarizar la seguridad de acceso y simplificar la administración.',
    includes: [
      'Puerta de acceso única para paneles y consolas OMNI',
      'Inicio de sesión obligatorio antes de enrutar al sistema interno',
      'Altas controladas y cambio obligatorio de clave',
      'Baja lógica con cierre de sesión inmediato',
      'Reactivación trazable de usuarios',
      'Rutas separadas de sesión, salud y gestión',
      'Administración centralizada de perfiles autorizados',
      'Reducción de errores de configuración'
    ],
    hardware: { vcpu: 'Consultar', ram: 'Consultar', disco: 'Consultar', gpu: 'Consultar', nota: 'Requisitos definidos según alcance y despliegue.' },
    prices: [{ concepto: 'Precio', valor: 'Consultar', nota: 'según alcance' }],
    image: 'https://images.unsplash.com/photo-1633265486064-086b219458ec?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'omni-cctv',
    field: 'empresarial',
    name: 'omni-cctv',
    tag: 'Videovigilancia inteligente',
    short: 'Convierte cámaras existentes en una plataforma de videovigilancia inteligente sin reemplazar la infraestructura.',
    description: 'omni-cctv es una plataforma multi-organización de videovigilancia con analítica local y control de acceso que se integra sobre cámaras, NVR y VMS ya instalados. Aprovecha la infraestructura disponible para añadir una capa de gestión, visualización e inteligencia, manteniendo por defecto el video, los metadatos y la inferencia dentro de la red local. Reúne captura, procesamiento, analítica y visualización en un despliegue segmentado, con componentes preparados para operación por servicios y evolución por fases. Protege la inversión existente y mejora la capacidad de supervisión con un enfoque de privacidad y operación en infraestructura propia.',
    idealFor: 'Organizaciones que necesitan más valor de su sistema de cámaras sin sustituir equipos ni aumentar la complejidad de forma desordenada.',
    includes: [
      'Integración sobre cámaras, NVR y VMS existentes',
      'Analítica local con procesamiento en la red',
      'Video y metadatos dentro de la infraestructura propia',
      'Gestión multi-organización con control de acceso',
      'Despliegue segmentado por servicios',
      'Captura, procesamiento, analítica y visualización',
      'Evolución por fases sin reemplazar equipos',
      'Enfoque de privacidad y soberanía de datos'
    ],
    hardware: { vcpu: 'Consultar', ram: 'Consultar', disco: 'Consultar', gpu: 'Consultar', nota: 'Requisitos definidos según alcance y despliegue.' },
    prices: [{ concepto: 'Precio', valor: 'Consultar', nota: 'según alcance' }],
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'omni-count',
    field: 'empresarial',
    name: 'Omni-Count',
    tag: 'Conteo y cuadre',
    short: 'Controla conteos y cuadres con trazabilidad completa para operaciones que no admiten diferencias.',
    description: 'Omni-Count es un sistema de conteo y cuadre diseñado para operaciones donde la precisión y la trazabilidad son críticas. Permite registrar y supervisar procesos de conteo con control de usuarios y roles, manteniendo un historial claro de acciones y resultados. Su arquitectura incluye API, interfaz web, base de datos PostgreSQL y componentes de observación para seguir la salud operativa del servicio. Está preparado para despliegue en contenedores y para trabajar con flujos de verificación que facilitan implantar, mantener y auditar la solución. Ayuda a reducir diferencias, detectar desvíos con rapidez y sostener controles confiables en áreas financieras, logísticas o administrativas.',
    idealFor: 'Áreas financieras, logísticas y administrativas que necesitan procesos de conteo confiables, transparentes y auditables.',
    includes: [
      'Registro y supervisión de conteos y cuadres',
      'Control de usuarios y roles',
      'Historial trazable de acciones y resultados',
      'API e interfaz web',
      'Base de datos PostgreSQL',
      'Componentes de observación y salud operativa',
      'Despliegue en contenedores',
      'Flujos de verificación para auditoría'
    ],
    hardware: { vcpu: 'Consultar', ram: 'Consultar', disco: 'Consultar', gpu: 'Consultar', nota: 'Requisitos definidos según alcance y despliegue.' },
    prices: [{ concepto: 'Precio', valor: 'Consultar', nota: 'según alcance' }],
    image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'omni-echotranscribe',
    field: 'empresarial',
    fields: ['sociedad'],
    name: 'Omni-EchoTranscribe V2.0',
    tag: 'Transcripción y actas en segundo plano',
    short: 'Transcribe y resume reuniones en segundo plano, incluso cuando se combinan varias sesiones en un solo acta.',
    description: 'Omni-EchoTranscribe V2.0 amplía la capacidad de transcripción y actas para equipos con alta carga de reuniones. La plataforma graba, transcribe localmente y genera informes estructurados como tareas en segundo plano, permitiendo seguir el progreso sin bloquear el trabajo del usuario. Une varias reuniones en un solo acta con orden definido, guarda el contenido cifrado en reposo y ofrece diarización por hablantes. Incluye exportación a múltiples formatos y gestión multiusuario con licenciamiento por plan. Todo el procesamiento ocurre dentro del entorno del cliente para proteger la confidencialidad.',
    idealFor: 'Equipos directivos, comités y profesionales con muchas reuniones que necesitan actas confiables sin sacrificar confidencialidad.',
    includes: [
      'Grabación y transcripción local',
      'Procesamiento en segundo plano con seguimiento de progreso',
      'Unión de varias reuniones en un solo acta ordenada',
      'Guardado cifrado del contenido en reposo',
      'Diarización por hablantes',
      'Informes estructurados y exportación a múltiples formatos',
      'Gestión multiusuario con licenciamiento por plan',
      'Privacidad: procesamiento dentro del entorno del cliente'
    ],
    hardware: { vcpu: 'Consultar', ram: 'Consultar', disco: 'Consultar', gpu: 'Consultar', nota: 'Requisitos definidos según alcance y despliegue.' },
    prices: [{ concepto: 'Precio', valor: 'Consultar', nota: 'según alcance' }],
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'omni-lic',
    field: 'empresarial',
    name: 'Omni-Lic',
    tag: 'Licenciamiento del ecosistema',
    short: 'Emite y controla las licencias del ecosistema OMNI con firma segura y gestión centralizada.',
    description: 'Omni-Lic es el servicio web de emisión, validación y administración de licencias del ecosistema OMNI. Permite gestionar clientes, solicitudes y licencias desde un panel central con una base técnica orientada a seguridad y trazabilidad. La firma criptográfica Ed25519 sustenta la confianza en cada licencia emitida y facilita operar el ciclo completo desde la solicitud hasta la activación. Soporta SQLite o PostgreSQL según el escenario de despliegue y ofrece herramientas para generación de claves y administración operativa. Al integrarse con los demás productos, actúa como pieza transversal que conecta operación técnica y control comercial.',
    idealFor: 'Equipos internos y socios que necesitan monetización ordenada, control de activaciones y reducción del uso no autorizado.',
    includes: [
      'Emisión, validación y administración de licencias',
      'Panel central de clientes, solicitudes y licencias',
      'Firma criptográfica Ed25519',
      'Flujo completo desde la solicitud hasta la activación',
      'Soporte para SQLite y PostgreSQL',
      'Herramientas de generación de claves',
      'Administración operativa y trazabilidad',
      'Integración transversal con los productos OMNI'
    ],
    hardware: { vcpu: 'Consultar', ram: 'Consultar', disco: 'Consultar', gpu: 'Consultar', nota: 'Requisitos definidos según alcance y despliegue.' },
    prices: [{ concepto: 'Precio', valor: 'Consultar', nota: 'según alcance' }],
    image: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80'
  },
  {
    slug: 'omni-secaas',
    field: 'empresarial',
    name: 'omni-SECaaS',
    tag: 'Seguridad física como servicio',
    short: 'Unifica seguridad física de varios sitios (video, alarmas, incendio y acceso) en una sola plataforma escalable.',
    description: 'omni-SECaaS es una plataforma de seguridad física como servicio, multi-organización y orientada al borde, diseñada para integrar CCTV, alarmas, incendio y control de acceso en una operación centralizada. No reemplaza los sistemas existentes: se apoya en componentes ya presentes y los coordina mediante pasarelas, motor de reglas y despliegues por sitio y central. Permite crecer por sedes y mantener operación local incluso en escenarios distribuidos. Incluye gestión de eventos, priorización por riesgo, control de acceso y flujos específicos para incidentes críticos como incendio, con una base técnica preparada para escalar e integrar capacidades de forma ordenada.',
    idealFor: 'Operadores, integradores y clientes corporativos que buscan reducir la fragmentación de sus sistemas de seguridad física y mejorar tiempos de respuesta.',
    includes: [
      'Integración de CCTV, alarmas, incendio y control de acceso',
      'Arquitectura multi-organización orientada al borde',
      'Pasarelas y motor de reglas',
      'Despliegue por sitio y central',
      'Gestión de eventos y priorización por riesgo',
      'Flujos para incidentes críticos como incendio',
      'Operación local en escenarios distribuidos',
      'Base escalable por sedes y capacidades de integración'
    ],
    hardware: { vcpu: 'Consultar', ram: 'Consultar', disco: 'Consultar', gpu: 'Consultar', nota: 'Requisitos definidos según alcance y despliegue.' },
    prices: [{ concepto: 'Precio', valor: 'Consultar', nota: 'según alcance' }],
    image: 'https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=1200&q=80'
  }
];

export const services: Service[] = [
  { name: 'Capacitación', description: 'Formación práctica para equipos técnicos y usuarios, orientada a reducir riesgos y mejorar la operación diaria.', price: '40 USD', unit: 'por persona' },
  { name: 'Desarrollo seguro', description: 'Construcción de soluciones con controles de seguridad incorporados desde el diseño y durante todo el ciclo de vida.', price: '13 USD/hora', unit: 'consulta personalizada' },
  { name: 'Soluciones llave en mano', description: 'Entrega integral de soluciones listas para operar, desde el análisis y la implementación hasta la puesta en marcha.', price: '13 USD/hora', unit: 'consulta personalizada' },
  { name: 'Documentación de políticas, procedimientos y PSI', description: 'Elaboración y actualización de documentos normativos y operativos para ordenar la gestión de seguridad de la información.', price: '300 USD', unit: 'por unidad' },
  { name: 'Expediente de acreditación', description: 'Preparación y organización de evidencias y documentos para procesos de acreditación y evaluación.', price: '500 USD', unit: 'por app' },
  { name: 'Análisis de código', description: 'Revisión de código fuente para identificar vulnerabilidades, debilidades y oportunidades de mejora antes de su despliegue.', price: '50 USD', unit: 'por app' },
  { name: 'Colaboración en ciberseguridad', description: 'Acompañamiento especializado para reforzar equipos internos en tareas de protección, monitoreo y respuesta.', price: '20 USD', unit: 'por día' },
  { name: 'Aseguramiento de calidad y rendimiento en aplicaciones', description: 'Verificación continua de calidad y rendimiento, con pruebas automatizables integradas al flujo de integración y entrega continua.', price: '600 USD', unit: 'por mes (500 pruebas)' },
  { name: 'Análisis de infraestructura (diagnóstico)', description: 'Evaluación técnica de la infraestructura para detectar brechas, riesgos y prioridades de mejora.', price: '130 / 120 / 110 USD', unit: '1 nodo / 1-10 / >11' },
  { name: 'Auditoría de seguridad', description: 'Revisión sistemática de controles, procesos y evidencias para validar el nivel de seguridad y cumplimiento.', price: '130 / 120 / 110 USD', unit: 'según escala' },
  { name: 'Acompañamiento en I + D', description: 'Apoyo técnico para iniciativas de investigación y desarrollo con criterios de seguridad y viabilidad.', price: '130 / 120 / 110 USD', unit: 'según escala' },
  { name: 'Hacking ético', description: 'Evaluación controlada de defensas mediante técnicas de ataque autorizadas para descubrir debilidades reales.', price: '130 / 120 / 110 USD', unit: 'según escala' },
  { name: 'Análisis de trazas', description: 'Revisión de rastros y registros técnicos para reconstruir eventos, identificar anomalías y respaldar decisiones.', price: '30 / 25 / 20 USD', unit: 'según escala' },
  { name: 'Análisis de incidentes, análisis forense e investigación', description: 'Atención especializada para determinar causa, alcance e impacto de incidentes, con preservación y análisis de evidencia.', price: '400 / 700 / 1.200 USD', unit: 'semana / quincena / mes' },
  { name: 'Socio de seguridad', description: 'Acompañamiento continuo como aliado estratégico para planificar, ejecutar y mejorar la seguridad de la organización.', price: 'Consultar', unit: 'según alcance' },
  { name: 'Pruebas de penetración a móviles, programas y sistemas', description: 'Pruebas de intrusión autorizadas sobre aplicaciones móviles, programas y sistemas para validar su resistencia ante ataques reales.', price: 'Consultar', unit: 'según alcance' },
  { name: 'Integración en su proceso de desarrollo seguro integrado en operaciones', description: 'Incorporación de controles de seguridad dentro del flujo de desarrollo y operación para detectar riesgos de forma temprana y continua.', price: 'Consultar', unit: 'según alcance' },
  { name: 'Pruebas de suplantación al personal', description: 'Ejercicios controlados de suplantación para medir la preparación del personal y fortalecer su capacidad de respuesta.', price: 'Consultar', unit: 'según alcance' },
  { name: 'Servicio de equipo rojo', description: 'Simulaciones adversarias realistas para evaluar la capacidad de detección, respuesta y resiliencia de la organización.', price: 'Consultar', unit: 'según alcance' },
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
    description: 'Combinación para instituciones educativas y culturales: La Secretaria + La Galería + omni-scholl, con acompañamiento de puesta en marcha.',
    appliesTo: 'La Secretaria, La Galería, omni-scholl',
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
export const productsByField = (field: FieldId) =>
  products.filter((p) => p.field === field || p.fields?.includes(field));
export const getProduct = (slug: string) => products.find(p => p.slug === slug);
export const priceAnchor = (p: Product) => {
  const lic = p.prices.find(x => x.concepto.toLowerCase().includes('licencia (mensual)'));
  if (lic) return `${lic.valor}/mes`;
  const dep = p.prices.find(x => x.concepto.toLowerCase().includes('despliegue'));
  if (dep) return `desde ${dep.valor}`;
  return 'Consultar';
};

