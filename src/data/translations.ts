export type Language = 'es' | 'en'

export const translations = {
  es: {
    nav: {
      about: 'Sobre mí',
      projects: 'Proyectos',
      corporate: 'Corporativo',
      skills: 'Skills',
      certs: 'Certificados',
      experience: 'Experiencia',
      contact: 'Contacto'
    },
    hero: {
      headline: "Construyo productos de punta a punta.",
      subtitle: "Product Engineer con base backend en .NET y Azure. Uso agentes de IA para pasar de una idea a un producto en producción, y mido si funciona.",
      cta: "Contáctame",
      github: "GitHub →",
      yearsExp: "Años construyendo software",
      dailyRequests: "Peticiones diarias en producción",
      latencyCut: "Latencia tras optimizar consultas"
    },
    about: {
      title: "Sobre mí",
      subtitle: "Product Engineer · Backend .NET & Azure",
      bio: "Empecé como desarrollador backend con curiosidad por entender cómo funcionaba todo. Con los años he aprendido que el código es solo la mitad del trabajo: la otra mitad es entender qué problema resolvemos y para quién.\n\nHe trabajado codo con codo con áreas de negocio para convertir sus necesidades en funcionalidades, he construido cuadros de mando para que los equipos decidan con datos y he diseñado buscadores y APIs que usan equipos de negocio cada día. Me gusta llevar una idea de principio a fin: entender al usuario, prototipar, ponerlo en producción y comprobar si de verdad ha servido.\n\nMi base es el backend con .NET y Azure, y eso me da algo que muchos perfiles de producto no tienen: saber qué decisiones técnicas permiten crecer sin reescribir. Además, trabajo a diario con agentes de IA como Claude Code y Codex: con ellos genero prototipos y aplicaciones en días, dedico menos tiempo a teclear y más a decidir qué merece la pena construir y a revisar que lo construido sea sólido.",
      howIWork: "Cómo trabajo",
      steps: [
        { title: "Entender el problema", description: "Antes de escribir código hablo con quien lo va a usar. Una buena pregunta ahorra semanas de desarrollo." },
        { title: "Prototipar con agentes de IA", description: "Con Claude Code o Codex llevo una idea a un prototipo funcional en días, no en meses. Valido con usuarios antes de invertir en la versión definitiva." },
        { title: "Construir para que aguante", description: "Cuando algo funciona, lo hago sólido: APIs limpias, datos bien modelados y una arquitectura que crece sin reescribirse." },
        { title: "Medir e iterar", description: "Lanzar no es el final. Miro cómo se usa, aprendo qué funciona y ajusto." }
      ]
    },
    projects: {
      title: 'Trabajo Destacado',
      subtitle: 'Selección de sistemas y arquitecturas construidas con tecnologías modernas.',
      featured: 'Destacado',
      viewGithub: 'Ver en GitHub →',
      problem: "Problema",
      solution: "Qué construí",
      result: "Resultado",
      privateRepo: 'Repositorio privado',
      viewPublicPart: 'Ver worker de ingesta en GitHub →',
      more: 'Más Proyectos'
    },
    corporate: {
      title: 'Proyectos Corporativos',
      subtitle: 'Soluciones empresariales construidas para organizaciones grandes y requisitos complejos.'
    },
    skills: {
      title: 'Skills Técnicos',
      architecture: 'Escalabilidad Primero',
      performance: 'Performance',
      reliability: 'Confiabilidad & Uptime',
      code: 'Arquitectura Limpia',
      architectureDesc: 'Diseñando microservicios, sistemas distribuidos y arquitecturas cloud-native escalables.',
      performanceDesc: 'Optimizando para latencia, throughput y eficiencia de recursos. Profiling y benchmarking como práctica estándar.',
      reliabilityDesc: 'Construyendo sistemas enfocándose en observabilidad, monitoreo y recuperación automática.'
    },
    certs: {
      title: 'Certificaciones',
      subtitle: 'Certificaciones reconocidas internacionalmente que validan expertise en plataformas cloud y DevOps.',
      viewCred: 'Ver Credencial →',
      issued: 'Expedido',
      expires: 'Expira'
    },
    experience: {
      title: 'Experiencia'
    },
    cv: {
      title: 'Experiencia Laboral',
      name: 'Mario Canales Sánchez',
      jobTitle: 'Desarrollador Backend & Arquitecto Cloud',
      location: 'Madrid, España',
      bio: 'Desarrollador Backend especializado en .NET, Azure y sistemas distribuidos. Construyo arquitecturas escalables y de alto rendimiento que alimentan sistemas en producción.',
      skills: {
        backendCloud: 'Backend & Cloud',
        databases: 'Bases de Datos',
        frontend: 'Frontend',
        devops: 'DevOps & Herramientas',
        aiDev: 'Desarrollo con IA'
      },
      jobs: [
        {
          title: 'Senior Backend Engineer',
          company: 'Flowww',
          period: 'Septiembre 2026 - Diciembre 2026',
          description: "- Incorporación a toda la plataforma a través de la resolución de bugs en los distintos proyectos e infraestructura de la compañía, para conocer el producto de punta a punta.\n- Uso de Claude Code para localizar la causa de los errores y preparar las correcciones, con revisión manual de cada cambio antes de integrarlo para evitar regresiones.\n- Un segundo agente de IA analizando el resto de la infraestructura para detectar otros posibles fallos relacionados con cada corrección."
        },
        {
          title: 'Senior Backend Engineer',
          company: 'CEF.-UDIMA',
          period: 'Enero 2026 - Septiembre 2026',
          description: "- Liderazgo técnico de un equipo en la migración de un aplicativo hacia una arquitectura limpia y microservicios, soportando más de 10M de peticiones diarias.\
                        - Optimización de consultas en bases de datos que redujo la latencia en un 60% y aplicación de principios SOLID para eliminar deuda técnica.\
                        - Diseño de Pipelines CI/CD para despliegue continuo y mentoría de 5 ingenieros junior en buenas prácticas y SCRUM."
        },
        {
          title: 'Junior Backend Engineer',
          company: 'El Corte Inglés Travel Group',
          period: 'Marzo 2024 - Diciembre 2025',
          description: "- Desarrollo y mantenimiento de evolutivos utilizando ASP.NET Core, Visual Basic y JavaScript.\
                        - Comunicación directa con áreas de negocio para traducir necesidades en funcionalidades y resolución de incidencias complejas."
        },
        {
          title: 'Junior .NET and SQL Server Developer',
          company: 'Pepper Asset Services',
          period: 'Febrero 2022 - Febrero 2024',
          description: "- Desarrollo de APIs REST en ASP.NET Core y resolución de incidencias críticas optimizando procedimientos en SQL Server.\
                        - Creación de cuadros de mando en tiempo real utilizando React.\
                        - Comunicación del estado de evolutivos e incidencias a stakeholders de negocio."
        },
        {
          title: 'Junior FullStack Developer',
          company: 'Quality Compusoft',
          period: 'Julio 2021 - Enero 2022',
          description: "- Diseño y desarrollo de APIs en .NET Core bajo una arquitectura orientada a microservicios.\
                        - Creación de componentes dinámicos en Angular integrados con servicios REST.\
                        - Modelado y adaptación de tablas de bases de datos según los nuevos requisitos del negocio."
        }
      ]
    },
    projectsData: {
      'analytics-platform': {
        title: "Plataforma de Trading en Mercados de Predicción",
        description: "Sistema event-driven de trading en mercados de predicción: modelos que generan señales, dimensionado con criterio de Kelly y trazabilidad de cada operación hasta su PnL. Construido con .NET, Python, RabbitMQ, PostgreSQL y React. El código de la plataforma es privado; el worker de ingesta es público.",
        caseStudy: {
          problem: "En un mercado de predicción el precio se mueve rápido y una oportunidad solo vale si se detecta, se dimensiona y se ejecuta antes de que desaparezca. Además, sin un registro completo de cada decisión es imposible saber qué estrategia funciona de verdad.",
          solution: "Un sistema event-driven: modelos que generan señales con su probabilidad estimada, edge y confianza; tamaño de posición calculado con el criterio de Kelly y salidas con stop-loss y take-profit; señales y posiciones publicadas en RabbitMQ y consumidas por workers en Python con reintentos y backoff exponencial que las guardan en PostgreSQL; backend en .NET y un panel en React para revisar señales, posiciones y resultados.",
          result: "Más de 4000 eventos diarios con consultas por debajo de 500 ms y un 90 % de compresión de datos. Cada operación queda trazada de principio a fin, del precio de mercado y el edge estimado a la orden y el PnL realizado, para evaluar con datos reales qué modelos funcionan."
        }
      },
      'Video-Travel-Manager': {
        title: 'Video Travel Manager',
        description: 'Una aplicación privada de tipo YouTube, autohospedada, para tus vídeos. Funciona totalmente sin conexión dentro de tu red doméstica y cuenta con una interfaz atractiva y adaptativa.',
        caseStudy: {
          problem: "Los vídeos de viaje acaban repartidos en carpetas y discos: difíciles de encontrar y de ver con comodidad. Y subirlos a una plataforma externa supone renunciar a la privacidad.",
          solution: "Una aplicación autohospedada tipo YouTube: API en ASP.NET Core 8 con EF Core y SQLite, frontend en React + Vite, y todo dockerizado para arrancar con un solo docker compose up. Importa carpetas enteras de forma recursiva, evita duplicados y genera miniaturas automáticamente.",
          result: "Funciona totalmente sin conexión en la red de casa, en escritorio, tablet y móvil: búsqueda por texto y categorías, reproducción con saltos rápidos en archivos grandes (HTTP range requests) y estadísticas de lo más visto."
        }
      },
      'gestion-fundae': {
        title: 'Gestión Fundae',
        description: 'Desarrollé la API para la gestión de expedientes de cursos subvencionados por el Estado. Implementé un buscador de cursos que permite filtrar más de 1500 cursos en menos de 0,5 segundos. También implementé la generación de expedientes y el envío por correo. Apliqué los principios SOLID para garantizar la estabilidad de los módulos nuevos.',
        caseStudy: {
          problem: "Gestionar expedientes de cursos subvencionados por el Estado: encontrar el curso adecuado entre más de 1500 y preparar y enviar la documentación de cada expediente.",
          solution: "La API en ASP.NET Core que da soporte a la gestión: un buscador de cursos con filtros, la generación de expedientes y su envío por correo. Los módulos nuevos siguen principios SOLID para poder evolucionar sin romper lo existente.",
          result: "Búsqueda entre más de 1500 cursos en menos de 0,5 segundos, y expedientes generados y enviados desde la propia aplicación."
        }
      },
      metrics: {
        throughput: 'Throughput',
        latency: 'Latencia',
        uptime: 'Uptime',
        dailyVolume: 'Volumen Diario',
        processingTime: 'Tiempo de Procesamiento',
        successRate: 'Tasa de Éxito',
        eventsDay: 'Eventos/Día',
        queryLatency: 'Latencia de Query',
        compression: 'Compresión',
        concurrentConns: 'Conexiones Concurrentes',
        gatewayLatency: 'Latencia Gateway',
        availability: 'Disponibilidad',
        dataPoints: 'Puntos de Datos/s',
        retention: 'Retención',
        overhead: 'Overhead',
        shards: 'Shards',
        dataSize: 'Tamaño de Datos',
        latencyReduction: 'Reducción de Latencia',
        appsMigrated: 'Apps Migradas',
        costReduction: 'Reducción de Costos',
        downtime: 'Downtime',
        trainingTime: 'Tiempo de Entrenamiento',
        modelsInProd: 'Modelos en Prod',
        deploymentSuccess: 'Éxito de Despliegue',
        concurrentUsers: '',
        messageLatency: 'Latencia de Mensajes'
      }
    },
    footer: {
      getInTouch: 'Ponte en Contacto',
      touchMessage: 'Siéntete libre de contactarme para colaboraciones u oportunidades.',
      follow: 'Sígueme',
      copyright: 'Construido con React + TypeScript.'
    }
  },
  en: {
    nav: {
      about: 'About',
      projects: 'Projects',
      corporate: 'Corporate',
      skills: 'Skills',
      certs: 'Certs',
      experience: 'Experience',
      contact: 'Contact'
    },
    hero: {
      headline: "I build products end to end.",
      subtitle: "Product Engineer with a backend foundation in .NET and Azure. I use AI agents to go from an idea to a product in production, and I measure whether it works.",
      cta: "Get in Touch",
      github: "GitHub →",
      yearsExp: "Years building software",
      dailyRequests: "Daily requests in production",
      latencyCut: "Latency cut by query tuning"
    },
    about: {
      title: "About Me",
      subtitle: "Product Engineer · Backend .NET & Azure",
      bio: "I started as a backend developer, curious to understand how everything worked. Over the years I've learned that code is only half the job: the other half is understanding which problem we're solving and for whom.\n\nI've worked side by side with business teams to turn their needs into features, built dashboards so teams can decide with data, and designed search engines and APIs that business teams use every day. I like taking an idea from start to finish: understanding the user, prototyping, shipping it to production and checking whether it actually helped.\n\nMy foundation is backend with .NET and Azure, which gives me something many product profiles lack: knowing which technical decisions let a product grow without a rewrite. I also work daily with AI agents such as Claude Code and Codex: with them I build prototypes and applications in days, spend less time typing and more time deciding what is worth building and checking that what gets built is solid.",
      howIWork: "How I work",
      steps: [
        { title: "Understand the problem", description: "Before writing code, I talk to the people who will use it. A good question saves weeks of development." },
        { title: "Prototype with AI agents", description: "With Claude Code or Codex I turn an idea into a working prototype in days, not months. I validate with users before investing in the final version." },
        { title: "Build it to last", description: "Once something works, I make it solid: clean APIs, well-modelled data and an architecture that grows without a rewrite." },
        { title: "Measure and iterate", description: "Shipping is not the end. I look at how it's used, learn what works and adjust." }
      ]
    },
    projects: {
      title: 'Featured Work',
      subtitle: 'A selection of production systems and architectures built with modern technologies.',
      featured: 'Featured',
      viewGithub: 'View on GitHub →',
      problem: "Problem",
      solution: "What I built",
      result: "Result",
      privateRepo: 'Private repository',
      viewPublicPart: 'View ingest worker on GitHub →',
      more: 'More Projects'
    },
    corporate: {
      title: 'Corporate Projects',
      subtitle: 'Enterprise solutions built for large-scale organizations and complex business requirements.'
    },
    skills: {
      title: 'Technical Skills',
      architecture: 'Scalability First',
      performance: 'Performance Obsessed',
      reliability: 'Reliability & Uptime',
      code: 'Clean Architecture',
      architectureDesc: 'Designing microservices, distributed systems, and cloud-native architectures that scale to millions of users.',
      performanceDesc: 'Optimizing for latency, throughput, and resource efficiency. Profiling and benchmarking as standard practice.',
      reliabilityDesc: 'Building systems with 99.99% uptime. Focusing on observability, monitoring, and automatic recovery.'
    },
    certs: {
      title: 'Certifications',
      subtitle: 'Industry-recognized certifications validating technical expertise across cloud platforms and DevOps.',
      viewCred: 'View Credential →',
      issued: 'Issued',
      expires: 'Expires'
    },
    experience: {
      title: 'Experience'
    },
    cv: {
      title: 'Work Experience',
      name: 'Mario Canales Sánchez',
      jobTitle: 'Backend Engineer & Cloud Architect',
      location: 'Madrid, Spain',
      bio: 'Backend-focused engineer with deep expertise in .NET, Azure, and distributed systems. I build scalable, high-throughput architectures that power production systems.',
      skills: {
        backendCloud: 'Backend & Cloud',
        databases: 'Databases',
        frontend: 'Frontend',
        devops: 'DevOps & Tools',
        aiDev: 'AI-Assisted Development'
      },
      jobs: [
  {
    title: 'Senior Backend Engineer',
    company: 'Flowww',
    period: 'September 2026 - December 2026',
    description: "- Ramped up across the whole platform by fixing bugs in the company's projects and infrastructure, learning the product end to end.\n- Used Claude Code to find the root cause of errors and prepare fixes, reviewing every change by hand before merging it to prevent regressions.\n- Ran a second AI agent across the rest of the infrastructure to catch other possible failures related to each fix."
  },
  {
    title: 'Senior Backend Engineer',
    company: 'CEF.-UDIMA',
    period: 'January 2026 - September 2026',
    description: `- Technical leadership of a team migrating an application to clean architecture and microservices, handling over 10M daily requests.
                  - Optimized database queries, reducing latency by 60%, and applied SOLID principles to eliminate technical debt.
                  - Designed CI/CD pipelines for continuous deployment and mentored 5 junior engineers in best practices and SCRUM.`
  },
  {
    title: 'Junior Backend Engineer',
    company: 'El Corte Inglés Travel Group',
    period: 'March 2024 - December 2025',
    description: `- Developed and maintained application enhancements using ASP.NET Core, Visual Basic and JavaScript.
                  - Worked directly with business areas to translate their needs into features and resolved complex incidents.`
  },
  {
    title: 'Junior .NET and SQL Server Developer',
    company: 'Pepper Asset Services',
    period: 'February 2022 - February 2024',
    description: `- Developed REST APIs in ASP.NET Core and resolved critical incidents by optimizing SQL Server procedures.
                  - Created real-time dashboards using React.
                  - Communicated project status and incident updates to business stakeholders.`
  },
  {
    title: 'Junior FullStack Developer',
    company: 'Quality Compusoft',
    period: 'July 2021 - January 2022',
    description: `- Designed and developed APIs in .NET Core under a microservices-oriented architecture.
                  - Created dynamic Angular components integrated with REST services.
                  - Modeled and adapted database tables according to new business requirements.`
  }
      ]
    },
    projectsData: {

      'analytics-platform': {
        title: "Prediction-Market Trading Platform",
        description: "Event-driven trading system for prediction markets: models that generate signals, Kelly-criterion sizing and full traceability of every trade down to its PnL. Built with .NET, Python, RabbitMQ, PostgreSQL and React. The platform code is private; the ingest worker is public.",
        caseStudy: {
          problem: "In a prediction market prices move fast, and an opportunity is only worth something if it is spotted, sized and executed before it disappears. And without a complete record of every decision, there is no way to know which strategy actually works.",
          solution: "An event-driven system: models that generate signals with their estimated probability, edge and confidence; position size computed with the Kelly criterion and exits with stop-loss and take-profit; signals and positions published to RabbitMQ and consumed by Python workers with retries and exponential backoff that store them in PostgreSQL; a .NET backend and a React dashboard to review signals, positions and results.",
          result: "More than 4,000 events a day with queries under 500 ms and 90% data compression. Every trade is traced end to end, from market price and estimated edge to the order and realised PnL, so real data shows which models work."
        }
      },
      'Video-Travel-Manager': {
        title: 'Video Travel Manager',
        description: 'A self-hosted, private YouTube-like application for your videos. Run it entirely offline within your home network with a beautiful, responsive interface.',
        caseStudy: {
          problem: "Travel videos end up scattered across folders and drives: hard to find and awkward to watch. Uploading them to an external platform means giving up privacy.",
          solution: "A self-hosted, YouTube-like app: an ASP.NET Core 8 API with EF Core and SQLite, a React + Vite frontend, all dockerized to start with a single docker compose up. It imports whole folders recursively, skips duplicates and generates thumbnails automatically.",
          result: "It runs fully offline on the home network, on desktop, tablet and mobile: text and category search, fast seeking in large files (HTTP range requests) and most-viewed statistics."
        }
      },
      'gestion-fundae': {
        title: 'Gestión Fundae',
        description: 'I developed the API for managing records of courses subsidised by the Spanish government. I implemented a course search engine that allows users to filter through more than 1,500 courses in under 0.5 seconds using various databases. I also implemented the generation of records and their dispatch by post. I applied the SOLID principles to ensure the stability of the new modules.',
        caseStudy: {
          problem: "Managing case files for state-subsidised courses: finding the right course among more than 1,500 and preparing and sending the paperwork for each case.",
          solution: "The ASP.NET Core API behind the process: a course search engine with filters, case-file generation and delivery by email. New modules follow SOLID principles so they can evolve without breaking what already works.",
          result: "Search across more than 1,500 courses in under 0.5 seconds, with case files generated and sent from the application itself."
        }
      },
      metrics: {
        throughput: 'Throughput',
        latency: 'Latency',
        uptime: 'Uptime',
        dailyVolume: 'Daily Volume',
        processingTime: 'Processing Time',
        successRate: 'Success Rate',
        eventsDay: 'Events/Day',
        queryLatency: 'Query Latency',
        compression: 'Compression',
        concurrentConns: 'Concurrent Conns',
        gatewayLatency: 'Gateway Latency',
        availability: 'Availability',
        dataPoints: 'Data Points/s',
        retention: 'Retention',
        overhead: 'Overhead',
        shards: 'Shards',
        dataSize: 'Data Size',
        latencyReduction: 'Latency Reduction',
        appsMigrated: 'Apps Migrated',
        costReduction: 'Cost Reduction',
        downtime: 'Downtime',
        trainingTime: 'Training Time',
        modelsInProd: 'Models in Prod',
        deploymentSuccess: 'Deployment Success',
        concurrentUsers: '',
        messageLatency: 'Message Latency'
      }
    },
    footer: {
      getInTouch: 'Get in Touch',
      touchMessage: 'Feel free to reach out for collaborations or opportunities.',
      follow: 'Follow',
      copyright: 'Built with React + TypeScript.'
    }
  }
}
