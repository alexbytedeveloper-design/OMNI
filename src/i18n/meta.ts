import type { Lang } from "./config";
import type { RouteKey } from "./routes";

export type RouteMeta = {
  title: string;
  description: string;
  keywords: string[];
  noIndex?: boolean;
};

export const ROUTE_META: Record<Lang, Record<RouteKey, RouteMeta>> = {
  es: {
    home: {
      title: "OMNI | Ciberseguridad asegurada e IA local en Cuba",
      description:
        "OMNI incorpora ciberseguridad asegurada e IA local en Cuba dentro de tu infraestructura. Auditoría de seguridad en La Habana, SOC y soporte nivel 3.",
      keywords: [
        "OMNI",
        "ciberseguridad Cuba",
        "ciberseguridad asegurada",
        "auditoría de seguridad La Habana",
        "auditoría de seguridad",
        "IA local",
        "inteligencia artificial local",
        "soberanía tecnológica",
        "soluciones on-premise",
        "Parque Científico Tecnológico de La Habana",
        "seguridad informática Cuba",
      ],
    },
    about: {
      title: "Sobre Nosotros | OMNI, ciberseguridad cubana e IA local",
      description:
        "Conoce a OMNI, empresa cubana del Parque Científico Tecnológico de La Habana: ciberseguridad asegurada, auditoría en La Habana e IA local.",
      keywords: [
        "OMNI Cuba",
        "empresa cubana de ciberseguridad",
        "ciberseguridad asegurada",
        "auditoría de seguridad La Habana",
        "Parque Científico Tecnológico de La Habana",
        "red de socios",
        "IA local",
        "soberanía tecnológica",
        "soporte nivel 3",
      ],
    },
    services: {
      title: "Servicios de ciberseguridad en Cuba e IA local | OMNI",
      description:
        "Catálogo OMNI con 26 soluciones de ciberseguridad asegurada, IA local, auditoría de seguridad en La Habana, SOC, backup y soporte nivel 3.",
      keywords: [
        "servicios de ciberseguridad Cuba",
        "ciberseguridad asegurada",
        "auditoría de seguridad La Habana",
        "IA local",
        "inteligencia artificial on-premise",
        "Omni-SocIA",
        "Honey-Omni-AI",
        "OSINT",
        "protección web",
        "respaldo y backup",
        "firewall",
        "auditoría de seguridad",
        "hacking ético",
      ],
    },
    contact: {
      title: "Contacto OMNI | Hablemos de tu proyecto de ciberseguridad",
      description:
        "Cuéntanos qué necesitas proteger. Evaluamos tu infraestructura y te proponemos ciberseguridad asegurada e IA local. Escríbenos a contacto@omni.cu.",
      keywords: [
        "contacto OMNI",
        "contacto@omni.cu",
        "ciberseguridad Cuba",
        "ciberseguridad asegurada",
        "auditoría de seguridad La Habana",
        "IA local Cuba",
        "solicitar información OMNI",
        "evaluación de infraestructura",
      ],
    },
    news: {
      title: "Noticias | Ciberseguridad asegurada, IA local y soberanía | OMNI",
      description:
        "Novedades de OMNI sobre ciberseguridad asegurada, inteligencia artificial local, soberanía tecnológica y auditoría de seguridad en La Habana, Cuba.",
      keywords: [
        "noticias OMNI",
        "ciberseguridad Cuba",
        "ciberseguridad asegurada",
        "auditoría de seguridad La Habana",
        "IA local",
        "soberanía tecnológica",
        "inteligencia artificial",
        "noticias tecnológicas Cuba",
      ],
    },
    promos: {
      title: "Promociones | Licencias especiales y descuentos | OMNI",
      description:
        "Promociones OMNI vigentes: licencias anuales especiales, bundles y descuentos en ciberseguridad asegurada, IA local y auditoría de seguridad.",
      keywords: [
        "promociones OMNI",
        "licencia anual OMNI",
        "descuentos ciberseguridad",
        "ciberseguridad asegurada",
        "auditoría de seguridad La Habana",
        "bundles OMNI",
        "ofertas IA local",
        "licencias especiales",
      ],
    },
    faq: {
      title: "Preguntas frecuentes sobre OMNI, IA local y ciberseguridad",
      description:
        "Resolvemos dudas sobre OMNI: ciberseguridad asegurada, auditoría de seguridad en La Habana, IA local, soporte nivel 3, licencias y precios.",
      keywords: [
        "FAQ OMNI",
        "preguntas frecuentes OMNI",
        "ciberseguridad asegurada",
        "auditoría de seguridad La Habana",
        "IA local",
        "soporte nivel 3",
        "licencias OMNI",
        "ciberseguridad Cuba",
      ],
    },
    login: {
      title: "Acceso y registro | Espacio de clientes OMNI en Cuba",
      description:
        "Accede o crea tu cuenta en el espacio de clientes OMNI para gestionar licencias, soporte y documentación de tu organización.",
      keywords: ["acceso OMNI", "login OMNI", "registro OMNI", "clientes OMNI", "ciberseguridad asegurada"],
      noIndex: true,
    },
  },
  en: {
    home: {
      title: "OMNI | Assured cybersecurity and on-premise local AI in Cuba",
      description:
        "OMNI embeds assured cybersecurity and local AI in Cuba inside your infrastructure. Security audit in Havana, SOC and level 3 support.",
      keywords: [
        "OMNI",
        "cybersecurity Cuba",
        "assured cybersecurity",
        "security audit Havana",
        "security audit",
        "local AI",
        "local artificial intelligence",
        "technological sovereignty",
        "on-premise solutions",
        "Science and Technology Park of Havana",
        "cybersecurity company Cuba",
      ],
    },
    about: {
      title: "About Us | OMNI, Cuban cybersecurity and local AI experts",
      description:
        "Meet OMNI, a Cuban company at the Science and Technology Park of Havana: assured cybersecurity, security audits in Havana and local AI.",
      keywords: [
        "OMNI Cuba",
        "Cuban cybersecurity company",
        "assured cybersecurity",
        "security audit Havana",
        "Science and Technology Park of Havana",
        "partner network",
        "local AI",
        "technological sovereignty",
        "level 3 support",
      ],
    },
    services: {
      title: "Cybersecurity services in Cuba and local AI | OMNI",
      description:
        "OMNI catalogue with 26 assured cybersecurity solutions, local AI, security audit in Havana, SOC, backup and level 3 support.",
      keywords: [
        "cybersecurity services Cuba",
        "assured cybersecurity",
        "security audit Havana",
        "local AI",
        "on-premise artificial intelligence",
        "Omni-SocIA",
        "Honey-Omni-AI",
        "OSINT",
        "web protection",
        "backup",
        "firewall",
        "security audit",
        "ethical hacking",
      ],
    },
    contact: {
      title: "Contact OMNI | Let us talk about your cybersecurity project",
      description:
        "Tell us what you need to protect. We assess your infrastructure and propose assured cybersecurity and local AI. Write to contacto@omni.cu.",
      keywords: [
        "contact OMNI",
        "contacto@omni.cu",
        "cybersecurity Cuba",
        "assured cybersecurity",
        "security audit Havana",
        "local AI Cuba",
        "request OMNI information",
        "infrastructure assessment",
      ],
    },
    news: {
      title: "News | Assured cybersecurity, local AI and sovereignty | OMNI",
      description:
        "OMNI updates on assured cybersecurity, local artificial intelligence, technological sovereignty and security audits in Havana, Cuba.",
      keywords: [
        "OMNI news",
        "cybersecurity Cuba",
        "assured cybersecurity",
        "security audit Havana",
        "local AI",
        "technological sovereignty",
        "artificial intelligence",
        "Cuba tech news",
      ],
    },
    promos: {
      title: "Promotions | Special licences and discounts | OMNI",
      description:
        "Current OMNI promotions: special annual licences, bundles and discounts on assured cybersecurity, local AI and security audits.",
      keywords: [
        "OMNI promotions",
        "OMNI annual licence",
        "cybersecurity discounts",
        "assured cybersecurity",
        "security audit Havana",
        "OMNI bundles",
        "local AI offers",
        "special licences",
      ],
    },
    faq: {
      title: "Frequently asked questions about OMNI, local AI and security",
      description:
        "Answers about OMNI: assured cybersecurity, security audit in Havana, local AI, level 3 support, licences, pricing and on-premise deployment.",
      keywords: [
        "OMNI FAQ",
        "OMNI frequently asked questions",
        "assured cybersecurity",
        "security audit Havana",
        "local AI",
        "level 3 support",
        "OMNI licences",
        "cybersecurity Cuba",
      ],
    },
    login: {
      title: "Login and registration | OMNI secure client area in Cuba",
      description:
        "Access or create your account in the OMNI client area to manage your organisation's licences, support and technical documentation.",
      keywords: ["OMNI access", "OMNI login", "OMNI registration", "OMNI clients", "assured cybersecurity"],
      noIndex: true,
    },
  },
  ptbr: {
    home: {
      title: "OMNI | Cibersegurança assegurada e IA local em Cuba",
      description:
        "A OMNI incorpora cibersegurança assegurada e IA local em Cuba dentro da sua infraestrutura. Auditoria de segurança em Havana, SOC e suporte nível 3.",
      keywords: [
        "OMNI",
        "cibersegurança Cuba",
        "cibersegurança assegurada",
        "auditoria de segurança Havana",
        "auditoria de segurança",
        "IA local",
        "inteligência artificial local",
        "soberania tecnológica",
        "soluções on-premise",
        "Parque Científico e Tecnológico de Havana",
        "segurança informática Cuba",
      ],
    },
    about: {
      title: "Sobre Nós | OMNI, empresa cubana de cibersegurança e IA local",
      description:
        "Conheça a OMNI, empresa cubana do Parque Científico e Tecnológico de Havana: cibersegurança assegurada, auditoria em Havana e IA local.",
      keywords: [
        "OMNI Cuba",
        "empresa cubana de cibersegurança",
        "cibersegurança assegurada",
        "auditoria de segurança Havana",
        "Parque Científico e Tecnológico de Havana",
        "rede de parceiros",
        "IA local",
        "soberania tecnológica",
        "suporte nível 3",
      ],
    },
    services: {
      title: "Serviços de cibersegurança em Cuba e IA local | OMNI",
      description:
        "Catálogo OMNI com 26 soluções de cibersegurança assegurada, IA local, auditoria de segurança em Havana, SOC, backup e suporte nível 3.",
      keywords: [
        "serviços de cibersegurança Cuba",
        "cibersegurança assegurada",
        "auditoria de segurança Havana",
        "IA local",
        "inteligência artificial on-premise",
        "Omni-SocIA",
        "Honey-Omni-AI",
        "OSINT",
        "proteção web",
        "backup",
        "firewall",
        "auditoria de segurança",
        "hacking ético",
      ],
    },
    contact: {
      title: "Contato OMNI | Vamos falar do seu projeto de cibersegurança",
      description:
        "Conte-nos o que você precisa proteger. Avaliamos sua infraestrutura e propomos cibersegurança assegurada e IA local. Escreva para contacto@omni.cu.",
      keywords: [
        "contato OMNI",
        "contacto@omni.cu",
        "cibersegurança Cuba",
        "cibersegurança assegurada",
        "auditoria de segurança Havana",
        "IA local Cuba",
        "solicitar informações OMNI",
        "avaliação de infraestrutura",
      ],
    },
    news: {
      title: "Notícias | Cibersegurança, IA local e soberania | OMNI",
      description:
        "Novidades da OMNI sobre cibersegurança assegurada, inteligência artificial local, soberania tecnológica e auditoria de segurança em Havana, Cuba.",
      keywords: [
        "notícias OMNI",
        "cibersegurança Cuba",
        "cibersegurança assegurada",
        "auditoria de segurança Havana",
        "IA local",
        "soberania tecnológica",
        "inteligência artificial",
        "notícias de tecnologia Cuba",
      ],
    },
    promos: {
      title: "Promoções | Licenças especiais, bundles e descontos | OMNI",
      description:
        "Promoções OMNI vigentes: licenças anuais especiais, bundles e descontos em cibersegurança assegurada, IA local e auditoria de segurança.",
      keywords: [
        "promoções OMNI",
        "licença anual OMNI",
        "descontos cibersegurança",
        "cibersegurança assegurada",
        "auditoria de segurança Havana",
        "bundles OMNI",
        "ofertas IA local",
        "licenças especiais",
      ],
    },
    faq: {
      title: "Perguntas frequentes sobre a OMNI, IA local e cibersegurança",
      description:
        "Tire suas dúvidas sobre a OMNI: cibersegurança assegurada, auditoria de segurança em Havana, IA local, suporte nível 3, licenças e preços.",
      keywords: [
        "FAQ OMNI",
        "perguntas frequentes OMNI",
        "cibersegurança assegurada",
        "auditoria de segurança Havana",
        "IA local",
        "suporte nível 3",
        "licenças OMNI",
        "cibersegurança Cuba",
      ],
    },
    login: {
      title: "Acesso e registro | Área de clientes OMNI em Cuba",
      description:
        "Acesse ou crie sua conta na área de clientes OMNI para gerenciar licenças, suporte e documentação técnica da sua organização.",
      keywords: ["acesso OMNI", "login OMNI", "registro OMNI", "clientes OMNI", "cibersegurança assegurada"],
      noIndex: true,
    },
  },
  ptang: {
    home: {
      title: "OMNI | Cibersegurança assegurada e IA local em Cuba",
      description:
        "A OMNI incorpora cibersegurança assegurada e IA local em Cuba dentro da sua infraestrutura. Auditoria de segurança em Havana, SOC e suporte nível 3.",
      keywords: [
        "OMNI",
        "cibersegurança Cuba",
        "cibersegurança assegurada",
        "auditoria de segurança Havana",
        "auditoria de segurança",
        "IA local",
        "inteligência artificial local",
        "soberania tecnológica",
        "soluções on-premise",
        "Parque Científico e Tecnológico de Havana",
        "segurança informática Cuba",
      ],
    },
    about: {
      title: "Sobre Nós | OMNI, empresa cubana de cibersegurança e IA local",
      description:
        "Conheça a OMNI, empresa cubana do Parque Científico e Tecnológico de Havana: cibersegurança assegurada, auditoria em Havana e IA local.",
      keywords: [
        "OMNI Cuba",
        "empresa cubana de cibersegurança",
        "cibersegurança assegurada",
        "auditoria de segurança Havana",
        "Parque Científico e Tecnológico de Havana",
        "rede de parceiros",
        "IA local",
        "soberania tecnológica",
        "suporte nível 3",
      ],
    },
    services: {
      title: "Serviços de cibersegurança em Cuba e IA local | OMNI",
      description:
        "Catálogo OMNI com 26 soluções de cibersegurança assegurada, IA local, auditoria de segurança em Havana, SOC, backup e suporte nível 3.",
      keywords: [
        "serviços de cibersegurança Cuba",
        "cibersegurança assegurada",
        "auditoria de segurança Havana",
        "IA local",
        "inteligência artificial on-premise",
        "Omni-SocIA",
        "Honey-Omni-AI",
        "OSINT",
        "proteção web",
        "backup",
        "firewall",
        "auditoria de segurança",
        "hacking ético",
      ],
    },
    contact: {
      title: "Contacto OMNI | Falemos do seu projeto de cibersegurança",
      description:
        "Diga-nos o que precisa de proteger. Avaliamos a sua infraestrutura e propomos cibersegurança assegurada e IA local. Escreva para contacto@omni.cu.",
      keywords: [
        "contacto OMNI",
        "contacto@omni.cu",
        "cibersegurança Cuba",
        "cibersegurança assegurada",
        "auditoria de segurança Havana",
        "IA local Cuba",
        "solicitar informação OMNI",
        "avaliação de infraestrutura",
      ],
    },
    news: {
      title: "Notícias | Cibersegurança, IA local e soberania | OMNI",
      description:
        "Novidades da OMNI sobre cibersegurança assegurada, inteligência artificial local, soberania tecnológica e auditoria de segurança em Havana, Cuba.",
      keywords: [
        "notícias OMNI",
        "cibersegurança Cuba",
        "cibersegurança assegurada",
        "auditoria de segurança Havana",
        "IA local",
        "soberania tecnológica",
        "inteligência artificial",
        "notícias de tecnologia Cuba",
      ],
    },
    promos: {
      title: "Promoções | Licenças especiais, bundles e descontos | OMNI",
      description:
        "Promoções OMNI em vigor: licenças anuais especiais, bundles e descontos em cibersegurança assegurada, IA local e auditoria de segurança.",
      keywords: [
        "promoções OMNI",
        "licença anual OMNI",
        "descontos cibersegurança",
        "cibersegurança assegurada",
        "auditoria de segurança Havana",
        "bundles OMNI",
        "ofertas IA local",
        "licenças especiais",
      ],
    },
    faq: {
      title: "Perguntas frequentes sobre a OMNI, IA local e cibersegurança",
      description:
        "Esclareça dúvidas sobre a OMNI: cibersegurança assegurada, auditoria de segurança em Havana, IA local, suporte nível 3, licenças e preços.",
      keywords: [
        "FAQ OMNI",
        "perguntas frequentes OMNI",
        "cibersegurança assegurada",
        "auditoria de segurança Havana",
        "IA local",
        "suporte nível 3",
        "licenças OMNI",
        "cibersegurança Cuba",
      ],
    },
    login: {
      title: "Acesso e registo | Área segura de clientes OMNI em Cuba",
      description:
        "Aceda ou crie a sua conta na área de clientes OMNI para gerir licenças, suporte e documentação técnica da sua organização.",
      keywords: ["acesso OMNI", "login OMNI", "registo OMNI", "clientes OMNI", "cibersegurança assegurada"],
      noIndex: true,
    },
  },
};

/** Human-readable route names used in breadcrumbs. */
export const ROUTE_NAMES: Record<Lang, Record<RouteKey, string>> = {
  es: {
    home: "Inicio",
    about: "Sobre Nosotros",
    services: "Servicios",
    contact: "Contacto",
    news: "Noticias",
    promos: "Promociones",
    faq: "Preguntas frecuentes",
    login: "Acceso",
  },
  en: {
    home: "Home",
    about: "About Us",
    services: "Services",
    contact: "Contact",
    news: "News",
    promos: "Promotions",
    faq: "FAQ",
    login: "Login",
  },
  ptbr: {
    home: "Início",
    about: "Sobre Nós",
    services: "Serviços",
    contact: "Contato",
    news: "Notícias",
    promos: "Promoções",
    faq: "FAQ",
    login: "Acesso",
  },
  ptang: {
    home: "Início",
    about: "Sobre Nós",
    services: "Serviços",
    contact: "Contacto",
    news: "Notícias",
    promos: "Promoções",
    faq: "FAQ",
    login: "Acesso",
  },
};
