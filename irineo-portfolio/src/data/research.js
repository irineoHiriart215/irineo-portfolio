export const researchWorks = [
  {
    id: "google-borg-simulation",
    title: "Orchestration & Resource Management: Google Cluster Analysis",
    type: "Technical Research // SIM-01", // We combine Type and RefID here
    year: "2025",
    status: "Completed",
    // We map 'abstract' to 'description' for the header
    description: "A quantitative simulation and architectural analysis using Google's public cluster datasets (Borg). The study focuses on evaluating task scheduling efficiency, priority-preemption behaviors, and resource utilization in hyperscale data centers.",
    // We rename 'methodologies' to 'tags' for the sidebar
    tags: ["Discrete Event Simulation", "BigQuery", "SQL", "Data Modeling", "Cluster Orchestration"],
    color: "bg-blue-600/15",
    // Ensure you have at least 4 images for the 'User Flow' section and 1 per feature
    images: [],
    githubUrl: "", 
    liveUrl: "",
    features: [
      { 
        title: "Priority-Preemption Logic Analysis", 
        desc: "Modeled how high-priority production tasks displace non-production work, calculating the impact on system throughput and task latency." 
      },
      { 
        title: "BigQuery Resource Orchestration", 
        desc: "Processed terabytes of Google cluster events using optimized SQL queries to reconstruct task lifecycles and identify bottleneck patterns." 
      }
    ],
    contributions: [
      "Engineered a discrete event simulation model to replicate cluster behavior under varying load conditions.",
      "Performed statistical data mining on large-scale datasets to extract mean-time-to-preemption (MTTP) metrics.",
      "Documented architectural insights regarding resource overcommitment strategies in cloud environments.",
      "Designed data visualization dashboards to present complex scheduling outcomes to academic stakeholders."
    ],
    userFlowDesc: "The research methodology involved data extraction from Google BigQuery, followed by statistical modeling and a secondary simulation phase to validate theoretical resource efficiency."
  },
  {
    id: "db-performance-benchmark",
    title: "Performance Benchmark: Row vs. Columnar Storage",
    type: "Technical Research / Database Engineering",
    year: "2025",
    status: "Completed",
    description: "A quantitative research paper comparing PostgreSQL and DuckDB architectures for OLAP workloads, focusing on query latency and storage efficiency.",
    tags: ["PostgreSQL", "DuckDB", "OLAP", "Database Engineering", "Benchmark", "Data Analysis"],
    color: "bg-zinc-500/20",
    images:[],
    fullDescription: "Developed as a research project for Database Administration at UTN FRLP in a team of four. The study conducts a comparative analysis between traditional row-oriented storage (PostgreSQL) and modern columnar engines (DuckDB). By executing analytical queries against a dataset of 3.48 million records, we quantified how vectorized execution and specialized compression impact performance in real-world OLAP scenarios.",
    features: [
      { 
        title: "Architectural Stress Testing", 
        desc: "Designed and executed identical analytical queries (aggregations and counts) to isolate performance bottlenecks in row-based vs. columnar engines." 
      },
      { 
        title: "Storage Efficiency Analysis", 
        desc: "Evaluated the impact of lightweight compression (RLE, Delta Encoding) on storage footprint, identifying a 10x reduction in disk usage with columnar formats" 
      },
      { 
        title: "Vectorization Impact Study", 
        desc: "Analyzed how SIMD instructions and vectorized processing in DuckDB outperform the traditional 'Volcano' iterator model in CPU-intensive tasks." 
      }
    ],
    contributions: [
      "Collaborated in a team of four to design a controlled experimental methodology for database benchmarking.",
      "Processed and normalized the **NYC Taxi Trip dataset (3.48M records) across PostgreSQL and DuckDB environments.",
      "Executed performance tests and verified data consistency, identifying DuckDB speeds up to 15x faster for analytical counts.",
      "Analyzed I/O bottlenecks, specifically documenting PostgreSQL's dependence on the buffer pool compared to DuckDB's selective column reading.",
      "Drafted technical findings on how hardware optimizations (L1 cache locality) contribute to performance gains in modern analytical engines."
    ],
    engineeringChallenges: "The primary challenge was ensuring a fair comparison between inherently different storage paradigms, which required careful data conversion from Parquet to CSV and normalizing hardware conditions to isolate architectural impact[cite: 246, 253]."
},
{
    id: "cybersecurity-numerical-analysis",
    title: "Cybersecurity Trends: Numerical Growth Modeling",
    type: "Technical Research / Numerical Analysis",
    year: "2024",
    status: "Completed",
    description: "Predictive modeling of global cyberattack economic impacts using least squares regression to forecast infrastructure and security talent demand.",
    tags: ["Numerical Analysis", "Cybersecurity", "Least Squares", "Predictive Modeling", "Data Analysis"],
    color: "bg-teal-600/15",
    fullDescription: "A joint research project conducted for Numerical Analysis at UTN FRLP. The study analyzes 22 years of historical data on cyberattack-related monetary losses in the United States. By implementing and comparing linear, saturated growth, and exponential regression models through the least squares method, we quantified the accelerated expansion of the digital attack surface and its socio-economic consequences.",
    features: [
      { 
        title: "Multi-Model Regression Analysis", 
        desc: "Comparative evaluation of linear, ratio, and exponential fit models to identify the most accurate predictor for cybersecurity economic trends." 
      },
      { 
        title: "Data Linearization & Forecasting", 
        desc: "Applied logarithmic transformations to non-linear datasets to perform numerical regression and project future economic impacts." 
      },
      { 
        title: "Statistical Accuracy Validation", 
        desc: "Utilized the coefficient of determination (R^2) to validate the exponential model's 0.9989 precision rate in reflecting historical growth." 
      }
    ],
    contributions: [
      "Collaborated in a team of two to collect and parametrize longitudinal data from the FBI and IC3 (2001–2023).",
      "Implemented systems of normal equations to derive optimal regression parameters for each predictive model.",
      "Performed numerical linearization of exponential growth patterns to improve the reliability of future projections.",
      "Analyzed the correlation between technological adoption rates and the rising demand for specialized cybersecurity professionals.",
      "Authored a technical paper documenting the mathematical findings and their strategic implications for global security policy."
    ],
    engineeringChallenges: "The primary challenge was maintaining statistical integrity while linearizing non-linear growth patterns (such as exponential and saturated growth), requiring precise application of logarithmic and inverse transformations to the raw data sets."
}
];