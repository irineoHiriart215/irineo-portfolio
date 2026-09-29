export const projects = [
  {
    id: "lapf-management-platform",
    kind: "project",
    statusKey: "in-progress",
    initial: "L",
    year: "2026",
    tags: ["PHP", "Laravel", "Tailwind CSS", "MariaDB", "SQLite", "GitLab"],
    images: [],
    githubUrl: "",
    liveUrl: "",
    pdfUrl: "",
    featuresTitle: { es: "Alcance del proyecto", en: "Project scope" },
    title: {
      es: "Extensión del Sistema Administrativo de la LAPF",
      en: "LAPF Administrative System Extension",
    },
    type: {
      es: "Proyecto final · Cliente real",
      en: "Capstone project · Real client",
    },
    status: { es: "En curso", en: "In progress" },
    description: {
      es: "Módulos de sanciones, pagos y estados de cuenta sobre el sistema existente de la Liga Amateur Platense de Fútbol. Equipo de 5 personas, convenio formal con la UTN y más de 30 instituciones.",
      en: "Sanctions, payments and account-statement modules built on top of the Liga Amateur Platense de Fútbol's existing system. 5-person team, formal agreement with UTN, 30+ institutions.",
    },
    role: {
      es: "Módulo de sanciones, relevamiento de requerimientos y análisis de código heredado",
      en: "Sanctions module, requirements gathering and legacy code analysis",
    },
    fullDescription: {
      es: "Proyecto final de carrera de un equipo de 5 estudiantes de Ingeniería en Sistemas, desarrollado bajo un convenio formal entre la UTN FRLP y la Liga Amateur Platense de Fútbol (LAPF). Extiende el sistema administrativo web de la liga con módulos de sanciones, conciliación económica, pagos y estados de cuenta para más de 30 instituciones afiliadas de 5 jurisdicciones, con el objetivo de reemplazar procesos manuales de tesorería y control disciplinario. Se gestiona bajo PMBOK v6: antes de comenzar el desarrollo, el equipo completó ocho entregas teóricas de planificación, entre ellas los planes de gestión de riesgos y de presupuesto. El código se versiona en GitLab. La base de datos del sistema es MariaDB y el equipo desarrolla con SQLite, el motor por defecto de Laravel. Actualmente está en desarrollo y todavía no se usa en producción.",
      en: "Capstone project by a team of 5 Systems Engineering students, developed under a formal agreement between UTN FRLP and the Liga Amateur Platense de Fútbol (LAPF). It extends the league's existing web administrative system with sanctions, financial reconciliation, payments and account-statement modules for more than 30 affiliated institutions across 5 jurisdictions, aiming to replace manual treasury and disciplinary processes. It is managed under PMBOK v6: before development started, the team completed eight theoretical planning deliverables, including the risk and budget management plans. The code is versioned in GitLab. The system's database is MariaDB, and the team develops with SQLite, Laravel's default engine. It is currently under development and not yet in production use.",
    },
    contributions: {
      es: [
        "Desarrollo del módulo de aplicación de sanciones, que continúo ampliando a medida que avanza el proyecto.",
        "Elicitación de requisitos junto al equipo.",
        "Interpretación del código heredado sobre el que se construye la extensión.",
        "Participación, junto a todo el equipo, en ocho entregas teóricas previas al desarrollo bajo PMBOK v6, entre ellas los planes de gestión de riesgos y de presupuesto.",
      ],
      en: [
        "Developing the sanctions module, which I keep extending as the project advances.",
        "Requirements elicitation together with the team.",
        "Interpreting the legacy code the extension builds on.",
        "Taking part, with the whole team, in eight theoretical deliverables before development under PMBOK v6, including the risk and budget management plans.",
      ],
    },
    features: {
      es: [
        { title: "Estados de cuenta y comprobantes", desc: "Carga de comprobantes de pago por parte de los clubes y actualización del saldo de cada cuenta." },
        { title: "Control de mora", desc: "Notificaciones por email de deudas próximas a vencer o vencidas, y restricción de operaciones administrativas (como el pase de jugadores) para clubes con más de 60 días de deuda." },
        { title: "Sanciones disciplinarias", desc: "Aplicación y seguimiento de sanciones, incluidas las categorías juveniles (de sexta división a infantiles)." },
        { title: "Habilitación de jugadores", desc: "Validación de aptos médicos de jugadores de categorías mayores." },
        { title: "Registro público de pases", desc: "Digitalización de los libros físicos en un registro público y consultable de pases entre ligas." },
      ],
      en: [
        { title: "Account statements and receipts", desc: "Clubs upload payment receipts and each account balance is updated." },
        { title: "Arrears control", desc: "Email notifications for upcoming or overdue debts, and restriction of administrative operations (such as player transfers) for clubs with more than 60 days of debt." },
        { title: "Disciplinary sanctions", desc: "Application and tracking of sanctions, including youth categories (from 6th division to infants)." },
        { title: "Player eligibility", desc: "Validation of medical clearances for senior-category players." },
        { title: "Public transfer registry", desc: "Digitization of the physical record books into a public, searchable registry of inter-league transfers." },
      ],
    },
  },
  {
    id: "incident-requirements-manager",
    kind: "project",
    statusKey: "completed",
    initial: "R",
    year: "2024",
    tags: ["Node.js", "Express", "React", "Sequelize", "MySQL", "JWT"],
    images: [
      "/projects/Requirement/MLogIn.png",
      "/projects/Requirement/MReqFilters.png",
      "/projects/Requirement/MNewReq.png",
      "/projects/Requirement/MBurguer.png",
      "/projects/Requirement/ReqHome.png",
      "/projects/Requirement/UsersHome.png",
      "/projects/Requirement/ReqFilters.png",
      "/projects/Requirement/MReqHome.png",
      "/projects/Requirement/NewReq.png",
    ],
    githubUrl: "https://github.com/bekermanmatias/G10-RAIM-Disenio",
    liveUrl: "",

    title: {
      es: "Sistema de Gestión de Requerimientos e Incidencias",
      en: "Requirements & Incident Management System",
    },
    type: {
      es: "Proyecto universitario · Full-stack",
      en: "University project · Full-stack",
    },
    status: { es: "Completado", en: "Completed" },
    description: {
      es: "Sistema web para gestionar requerimientos e incidencias técnicas, con trazabilidad entre ambos, estados con reglas de transición y control de acceso por roles. API REST de más de 40 endpoints, desarrollada en pareja con React, Node.js y MySQL.",
      en: "Web system for managing technical requirements and incidents, with traceability between the two, states with transition rules and role-based access control. REST API with 40+ endpoints, built as a pair with React, Node.js and MySQL.",
    },
    role: {
      es: "Base de datos, API REST y autenticación; revisión del frontend",
      en: "Database, REST API and authentication; frontend review",
    },
    fullDescription: {
      es: "Sistema web para gestionar requerimientos e incidencias técnicas a lo largo de su ciclo de vida, desarrollado en pareja con React, Node.js, Express y MySQL. Los requerimientos del sistema fueron definidos por la cátedra; el trabajo consistió en diseñarlo y construirlo. El desarrollo se dividió entre backend y frontend, y cada integrante revisó el código de la parte del otro. El backend expone una API REST de más de 40 endpoints, con autenticación basada en tokens JWT y control de acceso por roles validado en el servidor. Las incidencias siguen estados con reglas de transición y pueden vincularse con requerimientos. El frontend en React consume la API e incluye una versión adaptada a celular.",
      en: "Web system for managing technical requirements and incidents across their lifecycle, built as a pair with React, Node.js, Express and MySQL. The system's requirements were defined by the course; the work was to design and build it. Development was split between backend and frontend, and each of us reviewed the other's code. The backend exposes a REST API with more than 40 endpoints, with JWT token authentication and role-based access control validated on the server. Incidents follow states with transition rules and can be linked to requirements. The React frontend consumes the API and includes a mobile-adapted version.",
    },
    contributions: {
      es: [
        "Modelado de la base de datos en MySQL con Sequelize (8 modelos), con esquema entidad-relación e integridad referencial.",
        "Desarrollo de una API REST con Node.js y Express de más de 40 endpoints.",
        "Implementación de autenticación con JWT y control de acceso por roles (RBAC), validado en el servidor y consumido desde React.",
        "Trabajo en pareja con Git: división entre backend y frontend y revisión cruzada del código de la parte del otro.",
      ],
      en: [
        "Modeling the MySQL database with Sequelize (8 models), with an entity-relationship schema and referential integrity.",
        "Building a REST API with Node.js and Express with more than 40 endpoints.",
        "Implementing JWT authentication and role-based access control (RBAC), validated on the server and consumed from React.",
        "Working as a pair with Git: backend/frontend split and cross code review of each other's work.",
      ],
    },
    features: {
      es: [
        { title: "Estados con reglas de transición", desc: "Las incidencias solo pueden pasar de un estado a los estados permitidos, y no se pueden saltear pasos.", image: null },
        { title: "Trazabilidad", desc: "Vinculación entre requerimientos e incidencias.", image: "/projects/Requirement/ReqHome.png" },
        { title: "Autenticación y roles", desc: "Inicio de sesión con JWT y permisos por rol validados en el servidor.", image: "/projects/Requirement/UsersHome.png" },
        { title: "Filtrado de listados", desc: "Filtros por prioridad, estado y tipo sobre los listados.", image: "/projects/Requirement/ReqFilters.png" },
        { title: "Interfaz adaptada a celular", desc: "Versión móvil de las pantallas principales, con menú desplegable.", image: "/projects/Requirement/MReqHome.png" },
      ],
      en: [
        { title: "State transition rules", desc: "Incidents can only move from one state to the allowed ones, and steps cannot be skipped.", image: null },
        { title: "Traceability", desc: "Links between requirements and incidents.", image: "/projects/Requirement/ReqHome.png" },
        { title: "Authentication and roles", desc: "JWT login and role permissions validated on the server.", image: "/projects/Requirement/UsersHome.png" },
        { title: "List filtering", desc: "Filters by priority, status and type over the lists.", image: "/projects/Requirement/ReqFilters.png" },
        { title: "Mobile-adapted interface", desc: "Mobile version of the main screens, with a dropdown menu.", image: "/projects/Requirement/MReqHome.png" },
      ],
    },
  },
  {
    id: "event-management-platform",
    kind: "project",
    statusKey: "completed",
    initial: "E",
    year: "2025",
    tags: ["Django", "Python", "Playwright", "GitHub Actions", "Docker"],
    images: [],
    githubUrl: "https://github.com/irineoHiriart215/eventhub",
    liveUrl: "",

    title: {
      es: "Plataforma de Gestión de Eventos y Entradas",
      en: "Event & Ticket Management Platform",
    },
    type: {
      es: "Proyecto universitario · Full-stack y testing",
      en: "University project · Full-stack and testing",
    },
    status: { es: "Completado", en: "Completed" },
    description: {
      es: "Plataforma web para gestionar eventos y vender entradas, desarrollada con Django en un equipo de 5 personas. Incluye tests unitarios, de integración y end-to-end, y CI/CD con GitHub Actions y Docker.",
      en: "Web platform for managing events and selling tickets, built with Django by a 5-person team. Includes unit, integration and end-to-end tests, and CI/CD with GitHub Actions and Docker.",
    },
    role: {
      es: "Backend, testing y pipeline de CI/CD",
      en: "Backend, testing and CI/CD pipeline",
    },
    fullDescription: {
      es: "Plataforma web de gestión de eventos y venta de entradas desarrollada por un equipo de 5 personas con Django (arquitectura MVC) y una base de datos relacional. Incorpora testing en tres niveles y un pipeline de integración continua que ejecuta las pruebas en cada pull request. El trabajo en equipo se organizó con Git y pull requests.",
      en: "Web platform for event management and ticket sales, built by a 5-person team with Django (MVC architecture) and a relational database. It includes three levels of testing and a continuous integration pipeline that runs the tests on every pull request. The team worked with Git and pull requests.",
    },
    contributions: {
      es: [
        "Escritura de tests unitarios, de integración y end-to-end con Playwright.",
        "Configuración de un pipeline de CI/CD con GitHub Actions, integrado con Docker y Docker Compose, que ejecuta los tests automáticamente en cada pull request.",
        "Desarrollo en equipo de 5 personas con Git y pull requests.",
      ],
      en: [
        "Writing unit, integration and end-to-end tests with Playwright.",
        "Setting up a CI/CD pipeline with GitHub Actions, integrated with Docker and Docker Compose, that runs the tests automatically on every pull request.",
        "Working in a 5-person team with Git and pull requests.",
      ],
    },
    features: {
      es: [
        { title: "Arquitectura MVC", desc: "Aplicación Django con base de datos relacional." },
        { title: "Testing en tres niveles", desc: "Pruebas unitarias, de integración y end-to-end con Playwright." },
        { title: "Integración continua", desc: "Pipeline con GitHub Actions y Docker que valida cada pull request." },
      ],
      en: [
        { title: "MVC architecture", desc: "Django application with a relational database." },
        { title: "Three-level testing", desc: "Unit, integration and end-to-end tests with Playwright." },
        { title: "Continuous integration", desc: "GitHub Actions and Docker pipeline that validates every pull request." },
      ],
    },
  },
  {
    id: "measured-parking-app",
    kind: "project",
    statusKey: "completed",
    initial: "E",
    year: "2025",
    tags: ["React Native", "Expo", "Context API", "Google Directions API", "AsyncStorage"],
    images: [
      "/projects/Parking/Home.jpg",
      "/projects/Parking/UserInfo.jpeg",
      "/projects/Parking/ZoneSelection.jpeg",
      "/projects/Parking/UserHome.jpeg",
      "/projects/Parking/Parking.jpeg",
      "/projects/Parking/Advise.jpeg",
      "/projects/Parking/NewZone.jpeg",
    ],
    githubUrl: "",
    liveUrl: "",

    title: {
      es: "Aplicación Móvil de Estacionamiento Medido",
      en: "Metered Parking Mobile App",
    },
    type: {
      es: "Proyecto universitario · Desarrollo móvil",
      en: "University project · Mobile development",
    },
    status: { es: "Completado", en: "Completed" },
    description: {
      es: "App móvil que guarda dónde estacionaste, calcula y muestra la ruta de regreso al vehículo y deriva a la app oficial del SEM La Plata para pagar. Equipo de 3 personas, con roles de usuario y administrador.",
      en: "Mobile app that saves where you parked, calculates and shows the route back to your vehicle, and redirects to the official SEM La Plata app for payment. 3-person team, with user and admin roles.",
    },
    role: {
      es: "Desarrollo de la app móvil en equipo de 3 personas",
      en: "Mobile app development in a 3-person team",
    },
    fullDescription: {
      es: "App móvil multiplataforma desarrollada por un equipo de 3 personas con React Native y Expo. Guarda la ubicación donde se estacionó el vehículo y calcula la ruta de regreso: envía el origen y el destino a una API de direcciones de Google y decodifica la respuesta con polyline para dibujar el recorrido. Tiene roles de usuario y administrador, con gestión de las zonas de pago a cargo del administrador. No procesa pagos: deriva al usuario a la app oficial del SEM La Plata, o a su descarga.",
      en: "Cross-platform mobile app built by a 3-person team with React Native and Expo. It saves the location where the vehicle was parked and calculates the route back: it sends the origin and destination to a Google directions API and decodes the response with polyline to draw the path. It has user and admin roles, with payment-zone management handled by the admin. It does not process payments: it redirects the user to the official SEM La Plata app, or to its download page.",
    },
    contributions: {
      es: [
        "Desarrollo de la app en equipo de 3 personas con React Native y Expo, con control de versiones en Git.",
        "Cálculo y visualización de la ruta de regreso al vehículo mediante una API de direcciones de Google, decodificando la respuesta con polyline.",
        "Manejo de estado global con Context API para controlar el inicio y el fin del estacionamiento.",
        "Implementación de roles de administrador y usuario, con gestión de zonas de pago a cargo del administrador.",
        "Redirección a la app oficial del SEM La Plata, o a su descarga, para realizar el pago.",
      ],
      en: [
        "Building the app in a 3-person team with React Native and Expo, with Git version control.",
        "Calculating and displaying the route back to the vehicle through a Google directions API, decoding the response with polyline.",
        "Managing global state with Context API to control the start and end of a parking session.",
        "Implementing admin and user roles, with payment-zone management handled by the admin.",
        "Redirecting to the official SEM La Plata app, or to its download page, to make the payment.",
      ],
    },
    features: {
      es: [
        { title: "Ubicación y ruta de regreso", desc: "Guarda dónde se estacionó el vehículo y dibuja el camino para volver a él a partir de una API de direcciones de Google." },
        { title: "Derivación al pago oficial", desc: "Abre la app oficial del SEM La Plata o su página de descarga." },
        { title: "Zonas de pago", desc: "Los administradores gestionan las zonas de pago." },
      ],
      en: [
        { title: "Location and route back", desc: "Saves where the vehicle was parked and draws the way back to it using a Google directions API." },
        { title: "Redirect to official payment", desc: "Opens the official SEM La Plata app or its download page." },
        { title: "Payment zones", desc: "Admins manage the payment zones." },
      ],
    },
  },
];