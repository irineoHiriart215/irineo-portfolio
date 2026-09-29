export const researchWorks = [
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