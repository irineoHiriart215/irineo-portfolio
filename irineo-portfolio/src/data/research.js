export const researchWorks = [
  {
    id: "network-digital-twins-mcp",
    kind: "research",
    statusKey: "completed",
    initial: "N",
    year: "2026",
    tags: ["MCP", "Digital Twins", "GNS3", "MikroTik RouterOS", "OSPF", "Python", "Network Security"],
    images: ["/research/Poster-mcp.jpg"],
    githubUrl: "https://github.com/Shelldaza/goys-tp4-integrador",
    liveUrl: "",
    pdfUrl: "/docs/TP 4 - Integrador - Daza, Hiriart.pdf",

    title: {
      es: "Gemelos digitales de redes e IA mediante MCP",
      en: "Network Digital Twins & AI via MCP",
    },
    type: {
      es: "Proyecto integrador y demo en vivo · Gestión Operativa y Seguridad en Redes",
      en: "Integrative project & live demo · Network Operations & Security",
    },
    status: { es: "Completado · Presentado en feria", en: "Completed · Presented at academic fair" },
    description: {
      es: "Revisión del estado del arte y demostración en vivo en GNS3 donde un agente de IA conectado por Model Context Protocol (MCP) diagnostica fallas en una red operativa (solo lectura), valida correcciones en un gemelo digital y recomienda cambios con aprobación humana. Trabajo en equipo de 2 personas.",
      en: "State-of-the-art review and live GNS3 demonstration where an AI agent connected via Model Context Protocol (MCP) diagnoses faults in an operational network (read-only), validates fixes in a digital twin, and recommends changes with human approval. 2-person team.",
    },
    role: {
      es: "Coautor: investigación y redacción del paper, arquitectura GNS3, hardening de routers y servidor MCP en Python",
      en: "Co-author: state-of-the-art research & paper writing, GNS3 lab architecture, router hardening & Python MCP server",
    },
    fullDescription: {
      es: "Proyecto integrador de la cátedra Gestión Operativa y Seguridad en Redes (UTN FRLP), realizado en pareja y presentado en feria académica con póster y demostración en vivo. Analiza la combinación de gemelos digitales de redes con modelos de lenguaje mediante Model Context Protocol (MCP) bajo principios de mínimo privilegio (OWASP LLM Top 10). Para validar el enfoque, implementamos dos entornos aislados en GNS3 con routers MikroTik CHR y enrutamiento OSPFv2 autenticado: EMPRESA (red operativa donde la IA solo posee permisos de lectura vía SSH) y GEMELO (entorno de pruebas con permisos administrativos donde el servidor MCP en Python reproduce fallas, valida correcciones mediante pruebas ICMP y contadores de firewall, y emite recomendaciones sin alterar producción). El artículo completo está en español.",
      en: "Integrative project for the Network Operations & Security course (UTN FRLP), done as a pair and presented at an academic fair with a poster and live demonstration. Explores combining network digital twins with LLMs through the Model Context Protocol (MCP) under least-privilege security controls (OWASP LLM Top 10). To validate the approach, we built two isolated GNS3 environments running MikroTik CHR routers with authenticated OSPFv2 routing: EMPRESA (production network where the AI has strict read-only SSH access) and GEMELO (sandbox twin where a local Python MCP server reproduces faults, validates firewall fixes via ICMP tests and packet counters, and recommends changes without touching production). The full paper is in Spanish.",
    },
    contributions: {
      es: [
        "Revisión del estado del arte sobre automatización basada en intenciones (RFC 9315), gemelos digitales de red (IRTF), verificación de LLMs y riesgos de exceso de agencia (OWASP).",
        "Diseño y despliegue de dos topologías independientes en GNS3 (EMPRESA y GEMELO) con routers MikroTik CHR, enrutamiento OSPFv2 con autenticación HMAC-SHA256 y segmentación de gestión.",
        "Hardening de routers RouterOS: cuentas con permisos granulares (solo lectura vs. administración), restricción de origen SSH, deshabilitación de servicios innecesarios y filtrado IPv4/IPv6.",
        "Desarrollo de un servidor MCP local en Python integrado mediante túnel seguro para consultar routers por SSH, ejecutar pruebas en consolas VPCS y validar correcciones de firewall antes de recomendar su aplicación.",
        "Presentación del póster académico y demostración en vivo del flujo completo de diagnóstico y validación.",
      ],
      en: [
        "State-of-the-art review covering intent-based networking (RFC 9315), network digital twins (IRTF), LLM configuration verification, and excessive agency risks (OWASP).",
        "Design and deployment of two isolated GNS3 topologies (EMPRESA and GEMELO) running MikroTik CHR routers, HMAC-SHA256 authenticated OSPFv2 routing, and management network segmentation.",
        "RouterOS hardening: granular role-based accounts (read-only vs. admin), source-restricted SSH access, disabling unused services, and IPv4/IPv6 firewall filtering.",
        "Development of a local Python MCP server connected via a secure tunnel to query routers over SSH, run diagnostics on VPCS endpoints, and validate firewall fixes prior to human approval.",
        "Academic poster presentation and live demonstration of the end-to-end fault diagnosis and validation workflow.",
      ],
    },
    featuresTitle: { es: "Arquitectura y controles de seguridad", en: "Architecture & security controls" },
    features: {
      es: [
        { title: "Aislamiento EMPRESA / GEMELO", desc: "Dos proyectos GNS3 independientes con redes de datos separadas y direccionamiento/MAC de gestión diferenciados para ejecución simultánea sin interferencias." },
        { title: "Seguridad por diseño (Mínimo Privilegio)", desc: "La IA consulta EMPRESA con una cuenta de solo lectura (mcp_ro) y ejecuta cambios únicamente en GEMELO, exigiendo aprobación humana para aplicar cambios en producción." },
        { title: "Servidor MCP en Python", desc: "Expone herramientas generales sobre SSH y consolas VPCS para que el modelo diagnostique reglas de firewall mediante contadores de paquetes sin soluciones preprogramadas." },
      ],
      en: [
        { title: "EMPRESA / GEMELO isolation", desc: "Two independent GNS3 projects with separated data planes and distinct management IPs/MACs enabling simultaneous execution without interference." },
        { title: "Security by design (Least Privilege)", desc: "The AI queries EMPRESA using a read-only account (mcp_ro) and executes changes exclusively in GEMELO, requiring human approval before modifying production." },
        { title: "Python MCP server", desc: "Exposes general-purpose SSH and VPCS console tools so the model diagnoses firewall rules using packet counters without hardcoded fixes." },
      ],
    },
  },
  {
    id: "edge-cloud-iiot-anomaly-detection",
    kind: "research",
    statusKey: "completed",
    initial: "A",
    year: "2026",
    tags: ["Edge Computing", "IIoT", "Autoencoders", "OPC UA", "MQTT", "Predictive Maintenance"],
    images: [],
    githubUrl: "",
    liveUrl: "",
    pdfUrl: "/docs/Informe Final - SI40 - Hiriart, Sarria.pdf",

    title: {
      es: "Arquitectura Edge-Cloud para detección de anomalías en IIoT",
      en: "Edge-Cloud Architecture for IIoT Anomaly Detection",
    },
    type: {
      es: "Trabajo final · Sistemas en la Industria 4.0",
      en: "Final project · Industry 4.0 Systems",
    },
    status: { es: "Completado", en: "Completed" },
    description: {
      es: "Diseño de una arquitectura Edge-Cloud de cuatro capas para mantenimiento predictivo en equipos rotativos mediante analítica de vibraciones. Reduce el tráfico hacia la nube un 99,5% y cumple un presupuesto de latencia de peor caso de 59 ms (< 100 ms). Trabajo en equipo de 2 personas.",
      en: "Design of a four-layer Edge-Cloud architecture for predictive maintenance on rotating machinery via vibration analytics. Cuts cloud traffic by 99.5% and meets a 59 ms worst-case latency budget (< 100 ms). 2-person team.",
    },
    role: {
      es: "Coautor: investigación y redacción del informe técnico, diseño de arquitectura, cálculo de latencia y dimensionamiento de red",
      en: "Co-author: state-of-the-art research & technical report writing, architecture design, latency budget & network sizing",
    },
    fullDescription: {
      es: "Trabajo final de la materia Sistemas en la Industria 4.0 (UTN FRLP), realizado en pareja. Propone una arquitectura distribuida de cuatro capas (campo, borde de equipo, borde de planta y nube) alineada con ISA-95/RAMI 4.0 para detectar fallas tempranas en bombas, motores y compresores a partir de acelerómetros triaxiales de 25,6 kHz. El nodo de borde resuelve la detección en dos caminos paralelos: un camino rápido basado en indicadores temporales sobre ventanas de 20 ms que solicita parada controlada al PLC vía OPC UA, y un camino predictivo sobre ventanas de 1 s que combina FFT, zonas ISO 20816-3 y un autoencoder cuantizado para emitir alertas tempranas por MQTT. La nube se reserva para almacenamiento histórico, reentrenamiento y despliegue de modelos firmados. El informe completo está en español.",
      en: "Final project for the Industry 4.0 Systems course (UTN FRLP), done as a pair. Proposes a four-layer distributed architecture (field, device edge, plant edge, and cloud) aligned with ISA-95/RAMI 4.0 to detect early faults in pumps, motors, and compressors using 25.6 kHz triaxial accelerometers. The edge node splits detection into two parallel paths: a fast path using time-domain indicators over 20 ms windows to request controlled stops from the PLC via OPC UA, and a predictive path over 1 s windows combining FFT, ISO 20816-3 zones, and a quantized autoencoder to publish early alerts via MQTT. The cloud handles historical storage, retraining, and signed model distribution. The full report is in Spanish.",
    },
    contributions: {
      es: [
        "Diseño de una arquitectura de cuatro capas alineada con ISA-95/RAMI 4.0, separando el lazo crítico en el borde del entrenamiento histórico en la nube.",
        "Especificación del procesamiento dual en el gateway (Linux PREEMPT_RT): ventanas de 20 ms para eventos abruptos y ventanas de 1 s con FFT y autoencoder cuantizado para degradación progresiva.",
        "Elaboración del presupuesto de latencia de peor caso (59 ms estimados frente al límite de 100 ms) y dimensionamiento de red: reducción de 13 GB a 65 MB diarios por equipo (99,5% menos tráfico).",
        "Definición de protocolos industriales (OPC UA, MQTT con QoS diferenciados) y criterios de ciberseguridad bajo IEC 62443 (TLS, modelos firmados y operación autónoma ante caída de internet).",
      ],
      en: [
        "Designing a four-layer architecture aligned with ISA-95/RAMI 4.0, decoupling the time-critical edge loop from historical cloud training.",
        "Specifying dual-path edge processing (Linux PREEMPT_RT): 20 ms windows for abrupt transients and 1 s windows with FFT and a quantized autoencoder for progressive degradation.",
        "Building the worst-case latency budget (59 ms estimated vs. 100 ms target) and network sizing: cutting daily traffic from 13 GB to 65 MB per machine (99.5% reduction).",
        "Defining industrial communication protocols (OPC UA, MQTT with tiered QoS) and IEC 62443 cybersecurity controls (TLS, signed models, and offline resilience with a 72-hour buffer).",
      ],
    },
    featuresTitle: { es: "Aspectos clave del diseño", en: "Key design highlights" },
    features: {
      es: [
        { title: "Procesamiento dual en el borde", desc: "Camino rápido (ventanas de 20 ms, salto de 5 ms) para paradas controladas en el PLC y camino predictivo (ventanas de 1 s, resolución de 1 Hz) con autoencoder e ISO 20816-3." },
        { title: "Presupuesto de latencia (< 100 ms)", desc: "Descomposición etapa por etapa desde la adquisición hasta el ciclo del PLC, logrando un peor caso estimado de 59 ms con 41 ms de margen." },
        { title: "Reducción de ancho de banda y resiliencia", desc: "Baja el tráfico de 61 Mbit/s a 0,3 Mbit/s en una planta de 50 equipos y mantiene la detección activa hasta 72 horas sin conexión a internet." },
      ],
      en: [
        { title: "Dual-path edge processing", desc: "Fast path (20 ms windows, 5 ms hop) for controlled PLC stops and predictive path (1 s windows, 1 Hz resolution) combining an autoencoder with ISO 20816-3." },
        { title: "Latency budget (< 100 ms)", desc: "End-to-end breakdown from data acquisition to PLC scan cycle, achieving a 59 ms worst-case estimate with a 41 ms safety margin." },
        { title: "Bandwidth reduction & offline resilience", desc: "Cuts sustained plant traffic from 61 Mbit/s to 0.3 Mbit/s across 50 machines while buffering data locally for up to 72 hours during WAN outages." },
      ],
    },
  },
  {
    id: "db-performance-benchmark",
    kind: "research",
    statusKey: "completed",
    initial: "B",
    year: "2025",
    tags: ["PostgreSQL", "DuckDB", "OLAP", "Benchmark", "SQL"],
    images: [],
    githubUrl: "",
    liveUrl: "",
    pdfUrl: "/docs/G13 - Paper.pdf",

    title: {
      es: "Benchmark: almacenamiento por filas vs. columnar",
      en: "Benchmark: Row vs. Columnar Storage",
    },
    type: {
      es: "Trabajo de cátedra · Administración de Bases de Datos",
      en: "Coursework · Database Administration",
    },
    status: { es: "Completado", en: "Completed" },
    description: {
      es: "Comparación de PostgreSQL (almacenamiento por filas) y DuckDB (columnar) en consultas analíticas OLAP sobre 3,48 millones de registros, midiendo latencia de consulta y espacio en disco. Trabajo en equipo de 4 personas, presentado como paper.",
      en: "Comparison of PostgreSQL (row-oriented) and DuckDB (columnar) on OLAP analytical queries over 3.48 million records, measuring query latency and disk usage. 4-person team, presented as a paper.",
    },
    fullDescription: {
      es: "Trabajo de investigación de la materia Administración de Bases de Datos (UTN FRLP), realizado en un equipo de cuatro personas y presentado como paper. Compara un motor tradicional orientado a filas (PostgreSQL) con uno columnar moderno (DuckDB) ejecutando consultas analíticas sobre el dataset NYC Taxi Trip (3,48 millones de registros). El principal desafío fue lograr una comparación justa entre paradigmas de almacenamiento distintos, lo que exigió convertir los datos de Parquet a CSV y normalizar las condiciones de hardware. El paper completo está en español.",
      en: "Research project for the Database Administration course (UTN FRLP), done by a team of four and presented as a paper. It compares a traditional row-oriented engine (PostgreSQL) with a modern columnar one (DuckDB) by running analytical queries over the NYC Taxi Trip dataset (3.48 million records). The main challenge was making a fair comparison between different storage paradigms, which required converting the data from Parquet to CSV and normalizing hardware conditions. The full paper is in Spanish.",
    },
    contributions: {
      es: [
        "Diseño, en equipo, de una metodología experimental controlada para comparar los dos motores.",
        "Procesamiento y normalización del dataset NYC Taxi Trip (3,48 millones de registros) en PostgreSQL y DuckDB.",
        "Ejecución de las pruebas de rendimiento y verificación de la consistencia de los datos: DuckDB resultó hasta 15 veces más rápido en conteos analíticos.",
        "Análisis de cuellos de botella de E/S: la dependencia de PostgreSQL del buffer pool frente a la lectura selectiva de columnas de DuckDB.",
        "Redacción de los hallazgos sobre cómo las optimizaciones de hardware (localidad de caché L1) explican las ventajas de los motores analíticos modernos.",
      ],
      en: [
        "Designing, as a team, a controlled experimental methodology to compare the two engines.",
        "Processing and normalizing the NYC Taxi Trip dataset (3.48 million records) in PostgreSQL and DuckDB.",
        "Running the performance tests and verifying data consistency: DuckDB was up to 15x faster on analytical counts.",
        "Analyzing I/O bottlenecks: PostgreSQL's reliance on the buffer pool versus DuckDB's selective column reading.",
        "Writing up how hardware optimizations (L1 cache locality) explain the advantages of modern analytical engines.",
      ],
    },
    featuresTitle: { es: "Enfoque", en: "Approach" },
    features: {
      es: [
        { title: "Pruebas de estrés de arquitectura", desc: "Consultas analíticas idénticas (agregaciones y conteos) para aislar los cuellos de botella de cada motor." },
        { title: "Eficiencia de almacenamiento", desc: "Impacto de la compresión liviana (RLE, Delta Encoding) en el espacio en disco, con una reducción de hasta 10 veces en formato columnar." },
        { title: "Impacto de la vectorización", desc: "Comparación entre el procesamiento vectorizado con SIMD de DuckDB y el modelo iterador tradicional (Volcano) en tareas intensivas de CPU." },
      ],
      en: [
        { title: "Architectural stress testing", desc: "Identical analytical queries (aggregations and counts) to isolate each engine's bottlenecks." },
        { title: "Storage efficiency", desc: "Impact of lightweight compression (RLE, Delta Encoding) on disk usage, with up to a 10x reduction in columnar format." },
        { title: "Vectorization impact", desc: "Comparison between DuckDB's SIMD vectorized processing and the traditional iterator (Volcano) model on CPU-intensive tasks." },
      ],
    },
  },{
    id: "google-borg-simulation",
    kind: "research",
    statusKey: "completed",
    initial: "G",
    year: "2025",
    tags: ["BigQuery", "SQL", "MATLAB", "Simulink", "Queueing Theory"],
    images: [],
    githubUrl: "",
    liveUrl: "",
    pdfUrl: "/docs/TFI - Hiriart, Irineo - Ensayo Final.pdf",

    title: {
      es: "Simulación del clúster de Google con teoría de colas",
      en: "Google Cluster Simulation with Queueing Theory",
    },
    type: {
      es: "Trabajo final individual · Simulación",
      en: "Individual final project · Simulation",
    },
    status: { es: "Completado", en: "Completed" },
    description: {
      es: "Análisis y simulación del comportamiento de los trabajos de un clúster a partir de un dataset público de Google, con teoría de colas y la ley de Little. Datos extraídos con SQL en BigQuery y modelado en MATLAB y Simulink. Trabajo individual.",
      en: "Analysis and simulation of the jobs of a cluster from a public Google dataset, using queueing theory and Little's law. Data extracted with SQL in BigQuery and modeled in MATLAB and Simulink. Individual work.",
    },
    role: {
      es: "Autor único: extracción de datos, modelado y simulación",
      en: "Sole author: data extraction, modeling and simulation",
    },
    fullDescription: {
      es: "Trabajo final individual de la materia Simulación. Parte de un dataset público de Google sobre la ejecución de trabajos en un clúster. Con SQL en Google BigQuery extraje muestras representativas: filtré los eventos de envío y finalización de trabajos para calcular tiempos de permanencia y tasas de arribo, asegurando una muestra estadísticamente significativa para el ajuste de distribuciones. El modelado se apoya en teoría de colas y en la ley de Little, y se trabajó con MATLAB y Simulink. Incluye un marco referencial con fuentes. El trabajo completo está en español.",
      en: "Individual final project for the Simulation course. It starts from a public Google dataset about job execution in a cluster. Using SQL in Google BigQuery, I extracted representative samples: I filtered job submission and completion events to compute residence times and arrival rates, ensuring a statistically significant sample for distribution fitting. The modeling relies on queueing theory and Little's law, and was done with MATLAB and Simulink. It includes a reference framework with sources. The full paper is in Spanish.",
    },
    contributions: {
      es: [
        "Extracción de muestras representativas con consultas SQL en Google BigQuery sobre un dataset masivo.",
        "Cálculo de tiempos de permanencia y tasas de arribo a partir de los eventos de envío y finalización de trabajos.",
        "Modelado con teoría de colas y la ley de Little, y simulación con MATLAB y Simulink.",
        "Elaboración de un marco referencial con fuentes.",
      ],
      en: [
        "Extracting representative samples with SQL queries in Google BigQuery over a massive dataset.",
        "Computing residence times and arrival rates from job submission and completion events.",
        "Modeling with queueing theory and Little's law, and simulating with MATLAB and Simulink.",
        "Writing a reference framework with sources.",
      ],
    },
    featuresTitle: { es: "Enfoque", en: "Approach" },
    features: {
      es: [
        { title: "Extracción de datos en BigQuery", desc: "Consultas SQL que filtran los eventos de envío y finalización de trabajos para obtener una muestra estadísticamente significativa." },
        { title: "Modelo de teoría de colas", desc: "Tiempos de permanencia y tasas de arribo analizados con teoría de colas y la ley de Little, con muestras preparadas para ajustar distribuciones." },
        { title: "Simulación en MATLAB y Simulink", desc: "Modelo desarrollado con MATLAB y Simulink a partir de los datos extraídos." },
      ],
      en: [
        { title: "Data extraction in BigQuery", desc: "SQL queries that filter job submission and completion events to obtain a statistically significant sample." },
        { title: "Queueing theory model", desc: "Residence times and arrival rates analyzed with queueing theory and Little's law, with samples prepared for distribution fitting." },
        { title: "Simulation in MATLAB and Simulink", desc: "Model built with MATLAB and Simulink from the extracted data." },
      ],
    },
  },

  {
    id: "cybersecurity-numerical-analysis",
    kind: "research",
    statusKey: "completed",
    initial: "C",
    year: "2024",
    tags: ["Numerical Analysis", "Least Squares", "Regression", "Spreadsheets"],
    images: [],
    githubUrl: "",
    liveUrl: "",
    pdfUrl: "/docs/Trabajo final -  S32 - Burgos e Hiriart. AN .pdf",

    title: {
      es: "Pérdidas por ciberataques: modelos de regresión",
      en: "Cyberattack Losses: Regression Models",
    },
    type: {
      es: "Trabajo de cátedra · Análisis Numérico",
      en: "Coursework · Numerical Analysis",
    },
    status: { es: "Completado", en: "Completed" },
    description: {
      es: "Ajuste lineal y exponencial por mínimos cuadrados sobre 23 años de pérdidas económicas por ciberataques en Estados Unidos (en millones de dólares), calculado en hojas de cálculo. Trabajo en equipo de 2 personas, presentado como paper.",
      en: "Linear and exponential least-squares fits over 23 years of economic losses from cyberattacks in the United States (in millions of dollars), computed in spreadsheets. 2-person team, presented as a paper.",
    },
    fullDescription: {
      es: "Trabajo de la materia Análisis Numérico (UTN FRLP), realizado en pareja y presentado como paper. Analiza 23 períodos (2001–2023) de pérdidas monetarias por ciberataques en Estados Unidos, con datos del FBI y del IC3, expresadas en millones de dólares. Se ajustaron un modelo lineal y uno exponencial por el método de mínimos cuadrados y se compararon; los cálculos se hicieron en hojas de cálculo. El principal desafío fue mantener el rigor estadístico al linealizar el modelo exponencial mediante transformaciones logarítmicas. El paper completo está en español.",
      en: "Coursework for Numerical Analysis (UTN FRLP), done as a pair and presented as a paper. It analyzes 23 periods (2001–2023) of monetary losses from cyberattacks in the United States, using FBI and IC3 data, expressed in millions of dollars. A linear and an exponential model were fitted with the least-squares method and compared; the calculations were done in spreadsheets. The main challenge was keeping statistical rigor when linearizing the exponential model through logarithmic transformations. The full paper is in Spanish.",
    },
    contributions: {
      es: [
        "Recolección y parametrización, en equipo de dos, de datos longitudinales del FBI y el IC3 (2001–2023).",
        "Planteo de los sistemas de ecuaciones normales para obtener los parámetros de cada modelo.",
        "Linealización del modelo exponencial mediante transformaciones logarítmicas.",
        "Comparación de los ajustes con el coeficiente de determinación (R²): el modelo exponencial alcanzó 0,9989.",
        "Redacción del paper con los resultados matemáticos.",
      ],
      en: [
        "Collecting and parametrizing, as a team of two, longitudinal data from the FBI and IC3 (2001–2023).",
        "Setting up the systems of normal equations to obtain each model's parameters.",
        "Linearizing the exponential model through logarithmic transformations.",
        "Comparing the fits with the coefficient of determination (R²): the exponential model reached 0.9989.",
        "Writing the paper with the mathematical results.",
      ],
    },
    featuresTitle: { es: "Enfoque", en: "Approach" },
    features: {
      es: [
        { title: "Comparación de modelos", desc: "Ajuste lineal y exponencial por mínimos cuadrados para identificar cuál describe mejor la evolución de las pérdidas." },
        { title: "Linealización y proyección", desc: "Transformaciones logarítmicas para aplicar regresión lineal al modelo exponencial y proyectar valores futuros." },
        { title: "Validación estadística", desc: "Coeficiente de determinación (R²) para medir la precisión de cada ajuste sobre los datos históricos." },
      ],
      en: [
        { title: "Model comparison", desc: "Linear and exponential least-squares fits to identify which one better describes the evolution of losses." },
        { title: "Linearization and forecasting", desc: "Logarithmic transformations to apply linear regression to the exponential model and project future values." },
        { title: "Statistical validation", desc: "Coefficient of determination (R²) to measure each fit's accuracy over the historical data." },
      ],
    },
  },
];