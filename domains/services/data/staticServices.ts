import type { LegacyServiceDetail } from '~/composables/useServiceDetail'

export interface StaticServiceSummary {
  key: string
  slug: string
  title: string
  description: string
  features: string[]
  icon: string
  gradientClass: string
  link: string
}

const STATIC_SERVICES: Record<'en' | 'fr', StaticServiceSummary[]> = {
  "en": [
    {
      "key": "ai",
      "slug": "ai-intelligent-systems",
      "title": "AI & Intelligent Systems",
      "description": "Deploy advanced artificial intelligence solutions to predict outcomes, automate operations, enhance decision-making, and unlock value from your data.",
      "features": [
        "Machine Learning / Deep Learning",
        "Natural Language Processing (NLP)",
        "Computer Vision",
        "Generative AI",
        "Expert Systems & Decision Intelligence",
        "Recommendation Systems & Personalization"
      ],
      "icon": "bi bi-cpu",
      "gradientClass": "bg-gradient-primary",
      "link": "/services/ai-intelligent-systems"
    },
    {
      "key": "dataEngineering",
      "slug": "data-engineering-platforms",
      "title": "Data Engineering & Modern Data Platforms",
      "description": "Build scalable data ecosystems that enable reliable data flow, real-time insights, and advanced analytics across your organization.",
      "features": [
        "ETL / ELT Pipelines & Data Integration",
        "Real-Time & batch data processing",
        "Data Lake & Data Warehouse Architecture",
        "Data Modeling & Transformation",
        "Data Quality, Governance & Security"
      ],
      "icon": "bi bi-database",
      "gradientClass": "bg-gradient-info",
      "link": "/services/data-engineering-platforms"
    },
    {
      "key": "cloud",
      "slug": "cloud-strategy-engineering",
      "title": "Cloud Strategy & Engineering",
      "description": "Enable digital transformation through cloud-native architectures and scalable infrastructure platforms.",
      "features": [
        "Multi-Cloud Architecture (AWS, Azure, GCP)",
        "Cloud Migration & Application Modernization",
        "Serverless, Containers & Kubernetes",
        "DevOps & Infrastructure as Code (IaC)",
        "Security, Compliance & Governance",
        "Cost Management & FinOps"
      ],
      "icon": "bi bi-cloud",
      "gradientClass": "bg-gradient-success",
      "link": "/services/cloud-strategy-engineering"
    },
    {
      "key": "cybersecurity",
      "slug": "cybersecurity",
      "title": "Cybersecurity",
      "description": "We assess your security posture, identify vulnerabilities, and implement controls that satisfy regulatory requirements in financial services, healthcare, and government.",
      "features": [
        "Security architecture assessment",
        "Compliance frameworks (SOC 2, PIPEDA)",
        "Threat detection and IAM"
      ],
      "icon": "bi bi-shield-check",
      "gradientClass": "bg-gradient-danger",
      "link": "/services/cybersecurity"
    },
    {
      "key": "bi",
      "slug": "business-intelligence",
      "title": "Business Intelligence",
      "description": "Dashboards are only valuable when they answer the questions your team actually asks. We design BI solutions connected to your data infrastructure.",
      "features": [
        "Executive dashboard design",
        "Self-service analytics",
        "Power BI / Tableau / Looker"
      ],
      "icon": "bi bi-bar-chart",
      "gradientClass": "bg-gradient-warning",
      "link": "/services/business-intelligence"
    },
    {
      "key": "bigData",
      "slug": "big-data",
      "title": "Data Platform & Big Data",
      "description": "When your data volumes outgrow traditional databases, you need architecture designed for scale with modern distributed processing tools.",
      "features": [
        "Distributed processing (Spark)",
        "Data lakehouse design",
        "Stream processing"
      ],
      "icon": "bi bi-hdd-stack",
      "gradientClass": "bg-gradient-purple",
      "link": "/services/big-data"
    }
  ],
  "fr": [
    {
      "key": "ai",
      "slug": "ai-intelligent-systems",
      "title": "IA et systèmes intelligents",
      "description": "Déployez des solutions avancées d'intelligence artificielle pour prédire les résultats, automatiser les opérations, améliorer la prise de décision et libérer la valeur de vos données.",
      "features": [
        "Apprentissage machine / Apprentissage profond",
        "Traitement du langage naturel (TLN)",
        "Vision par ordinateur",
        "IA générative",
        "Systèmes experts et intelligence décisionnelle",
        "Systèmes de recommandation et personnalisation"
      ],
      "icon": "bi bi-cpu",
      "gradientClass": "bg-gradient-primary",
      "link": "/services/ai-intelligent-systems"
    },
    {
      "key": "dataEngineering",
      "slug": "data-engineering-platforms",
      "title": "Ingénierie des données et plateformes modernes",
      "description": "Bâtissez des écosystèmes de données évolutifs qui permettent un flux de données fiable, des insights en temps réel et des analyses avancées dans toute votre organisation.",
      "features": [
        "Pipelines ETL / ELT et intégration de données",
        "Traitement temps réel et par lots",
        "Architecture Data Lake et entrepôt de données",
        "Modélisation et transformation de données",
        "Qualité, gouvernance et sécurité des données"
      ],
      "icon": "bi bi-database",
      "gradientClass": "bg-gradient-info",
      "link": "/services/data-engineering-platforms"
    },
    {
      "key": "cloud",
      "slug": "cloud-strategy-engineering",
      "title": "Stratégie et ingénierie infonuagique",
      "description": "Permettez la transformation numérique grâce à des architectures natives infonuagiques et des plateformes d'infrastructure évolutives.",
      "features": [
        "Architecture multi-nuages (AWS, Azure, GCP)",
        "Migration infonuagique et modernisation d'applications",
        "Serverless, conteneurs et Kubernetes",
        "DevOps et infrastructure en tant que code (IaC)",
        "Sécurité, conformité et gouvernance",
        "Gestion des coûts et FinOps"
      ],
      "icon": "bi bi-cloud",
      "gradientClass": "bg-gradient-success",
      "link": "/services/cloud-strategy-engineering"
    },
    {
      "key": "cybersecurity",
      "slug": "cybersecurity",
      "title": "Cybersécurité",
      "description": "Nous évaluons votre posture de sécurité, identifions les vulnérabilités et mettons en place des contrôles conformes aux exigences réglementaires des services financiers, de la santé et du gouvernement.",
      "features": [
        "Évaluation de l'architecture de sécurité",
        "Cadres de conformité (SOC 2, LPRPDE)",
        "Détection des menaces et GIA"
      ],
      "icon": "bi bi-shield-check",
      "gradientClass": "bg-gradient-danger",
      "link": "/services/cybersecurity"
    },
    {
      "key": "bi",
      "slug": "business-intelligence",
      "title": "Intelligence d'affaires",
      "description": "Les tableaux de bord n'ont de valeur que lorsqu'ils répondent aux questions que votre équipe se pose réellement. Nous concevons des solutions BI connectées à votre infrastructure de données.",
      "features": [
        "Conception de tableaux de bord exécutifs",
        "Analytique en libre-service",
        "Power BI / Tableau / Looker"
      ],
      "icon": "bi bi-bar-chart",
      "gradientClass": "bg-gradient-warning",
      "link": "/services/business-intelligence"
    },
    {
      "key": "bigData",
      "slug": "big-data",
      "title": "Plateforme de données et Big Data",
      "description": "Lorsque vos volumes de données dépassent les bases de données traditionnelles, vous avez besoin d'une architecture conçue pour l'échelle avec des outils de traitement distribué modernes.",
      "features": [
        "Traitement distribué (Spark)",
        "Architecture lakehouse",
        "Traitement en flux continu"
      ],
      "icon": "bi bi-hdd-stack",
      "gradientClass": "bg-gradient-purple",
      "link": "/services/big-data"
    }
  ]
}

const STATIC_SERVICE_DETAILS: Record<'en' | 'fr', Record<string, LegacyServiceDetail>> = {
  "en": {
    "ai-intelligent-systems": {
      "name": "AI & Intelligent Systems",
      "icon": "bi-cpu",
      "hero": {
        "tagline": "Artificial Intelligence that Ships",
        "headline": "Build AI systems that deliver measurable business outcomes",
        "subheadline": "From machine learning to generative AI, we design, deploy, and scale production-grade AI for financial services, healthcare, and government organizations that demand accuracy, explainability, and regulatory compliance.",
        "ctaPrimary": "Start Your AI Initiative",
        "ctaSecondary": "See Our Methodology",
        "stats": []
      },
      "challenge": {
        "title": "Most AI pilots never reach production",
        "description": "According to Gartner, over 80% of AI projects fail to deliver business value. The gap isn't ideas, it's engineering rigour, data readiness, and operational maturity.",
        "painPoints": [
          "AI pilots demonstrate promise but stall in production due to fragile data pipelines and manual deployment",
          "Regulated industries require explainable models, audit trails, and bias testing, rarely built into pilots",
          "Model drift goes undetected without proper monitoring, degrading accuracy silently over months",
          "Integration with legacy systems (core banking, EMR, case management) is treated as an afterthought",
          "Business stakeholders can't distinguish high-impact use cases from interesting-but-unused technical demos"
        ]
      },
      "howWeDeliver": {
        "title": "How We Deliver AI Solutions",
        "description": "We take a practical, business-first approach to AI, engineering for production from day one, not bolting it on after the pilot.",
        "items": [
          "Identify high-impact AI opportunities grounded in measurable KPIs",
          "Build and train custom machine learning models with explainability built in",
          "Integrate AI into your existing systems and workflows (not siloed demos)",
          "Deploy scalable, production-ready solutions with MLOps automation",
          "Continuously monitor model drift and improve performance post-launch",
          "Establish governance frameworks for responsible, compliant AI"
        ]
      },
      "capabilities": {
        "title": "Comprehensive AI Capabilities",
        "groups": [
          {
            "name": "Machine Learning & Deep Learning",
            "icon": "bi-diagram-3",
            "items": [
              "Supervised, unsupervised, reinforcement learning",
              "Deep learning (CNNs, RNNs, Transformers)",
              "Time-series forecasting",
              "Anomaly detection",
              "Feature engineering at scale"
            ]
          },
          {
            "name": "Natural Language & Generative AI",
            "icon": "bi-chat-quote",
            "items": [
              "Large language model (LLM) integration",
              "Retrieval-augmented generation (RAG)",
              "Document intelligence & extraction",
              "Sentiment analysis & classification",
              "Custom fine-tuning & prompt engineering"
            ]
          },
          {
            "name": "Computer Vision & Decision Systems",
            "icon": "bi-camera",
            "items": [
              "Image classification & object detection",
              "Video analytics & quality inspection",
              "OCR & document understanding",
              "Expert systems & decision intelligence",
              "Recommendation engines"
            ]
          }
        ]
      },
      "keyUseCases": {
        "title": "Key Use Cases",
        "description": "We help organizations apply AI where it creates real value:",
        "items": [
          "Predict customer behavior and reduce churn",
          "Automate customer support with AI assistants",
          "Detect fraud and anomalies in real time",
          "Extract insights from documents and unstructured data",
          "Analyze images and video for quality and security",
          "Personalize products, services, and user experiences"
        ]
      },
      "ourApproach": {
        "title": "Our Approach",
        "description": "From idea to deployment, we support the full AI lifecycle, not just the fun parts.",
        "items": [
          {
            "title": "Discovery & Use Case Definition",
            "description": "Workshop-driven identification of AI opportunities with clear business KPIs, feasibility scoring, and ROI modeling."
          },
          {
            "title": "Data Preparation & Feature Engineering",
            "description": "Assess data readiness, address quality gaps, and engineer features that unlock predictive power."
          },
          {
            "title": "Model Development & Validation",
            "description": "Iterative model development with rigorous validation, bias testing, and explainability from day one."
          },
          {
            "title": "Deployment & Integration (MLOps)",
            "description": "Production deployment with CI/CD for models, automated testing, and seamless integration with your systems."
          },
          {
            "title": "Monitoring, Optimization & Scaling",
            "description": "Drift detection, performance dashboards, and continuous improvement loops to keep models sharp."
          }
        ]
      },
      "industryApplications": {
        "title": "AI Across Regulated Industries",
        "description": "Deep domain expertise in the regulated sectors where AI accuracy and compliance matter most.",
        "industries": [
          {
            "name": "Financial Services",
            "icon": "bi-bank",
            "description": "AI solutions aligned with OSFI guidelines, model risk management, and fair-lending requirements.",
            "useCases": [
              "Credit scoring & underwriting automation",
              "Fraud & AML transaction monitoring",
              "Algorithmic trading & risk analytics",
              "Customer churn & next-best-action"
            ]
          },
          {
            "name": "Healthcare",
            "icon": "bi-heart-pulse",
            "description": "PHIPA-compliant AI for clinical decision support and operational efficiency.",
            "useCases": [
              "Patient risk stratification",
              "Medical imaging & diagnostic support",
              "Clinical documentation extraction",
              "Hospital capacity forecasting"
            ]
          },
          {
            "name": "Government & Public Sector",
            "icon": "bi-building",
            "description": "Responsible AI for public services with transparency, fairness, and accountability built in.",
            "useCases": [
              "Service delivery automation",
              "Program integrity & fraud detection",
              "Policy analysis & scenario modeling",
              "Citizen inquiry triage & routing"
            ]
          }
        ]
      },
      "technologies": {
        "title": "Technologies & Platforms",
        "description": "We leverage modern AI and cloud ecosystems chosen for production robustness, not buzzwords.",
        "items": [
          "Python, TensorFlow, PyTorch, scikit-learn",
          "Hugging Face, LangChain, OpenAI, Anthropic",
          "AWS SageMaker, Azure ML, Google Vertex AI",
          "MLflow, Weights & Biases, Kubeflow",
          "Databricks, Snowflake, BigQuery",
          "Docker, Kubernetes, Terraform"
        ]
      },
      "businessImpact": {
        "title": "Business Impact",
        "description": "Our AI solutions are designed to deliver measurable outcomes, not vanity metrics.",
        "items": [
          "Increased operational efficiency through automation",
          "Faster, data-driven decision-making at every level",
          "Reduced costs and risks with predictive intervention",
          "Enhanced customer experience via personalization",
          "Competitive advantage through proprietary data assets",
          "Regulatory readiness with auditable model governance"
        ]
      },
      "differentiators": {
        "title": "Why Gamma Neutral Consulting for AI",
        "points": [
          {
            "title": "Engineering Discipline",
            "icon": "bi-gear-wide-connected",
            "description": "We bring software engineering rigour to data science, version control, testing, CI/CD, and observability for models from day one."
          },
          {
            "title": "Production-First Mindset",
            "icon": "bi-rocket-takeoff",
            "description": "We don't build Jupyter notebook demos. Every model we build is designed to run in production, at scale, with monitoring."
          },
          {
            "title": "Regulated Industry Expertise",
            "icon": "bi-shield-check",
            "description": "Deep understanding of OSFI, PIPEDA, PHIPA and the constraints that shape AI in regulated sectors."
          },
          {
            "title": "Explainability by Default",
            "icon": "bi-search",
            "description": "Every model ships with interpretability tools, bias testing, and audit trails, essentials for regulated deployment."
          }
        ]
      },
      "closing": {
        "title": "Ready to unlock the power of AI in your organization?",
        "subtitle": "Let's discuss how we can help you identify and implement high-impact AI solutions that actually ship."
      }
    },
    "data-engineering-platforms": {
      "name": "Data Engineering & Modern Data Platforms",
      "icon": "bi-database",
      "hero": {
        "tagline": "The Foundation Every AI Strategy Needs",
        "headline": "Turn fragmented data into a unified, trusted asset",
        "subheadline": "We design and implement modern data platforms that power analytics, AI, and decision-making at enterprise scale, with the governance, lineage, and quality that regulated industries demand.",
        "ctaPrimary": "Discuss Your Data Strategy",
        "ctaSecondary": "See Our Methodology",
        "stats": []
      },
      "challenge": {
        "title": "Your data is everywhere, and nowhere",
        "description": "Organizations collect more data than ever, yet struggle to make it trustworthy, accessible, and actionable. Data silos, inconsistent definitions, and fragile pipelines hold back analytics and AI initiatives.",
        "painPoints": [
          "Data lives in dozens of disconnected systems, no single source of truth",
          "Reports from different teams contradict each other because definitions drift",
          "Legacy data warehouses can't handle modern volume, variety, or velocity",
          "Data quality issues surface as broken dashboards and failed AI models",
          "Compliance (PIPEDA, PHIPA, OSFI) requires lineage you can't produce"
        ]
      },
      "howWeDeliver": {
        "title": "How We Build Modern Data Platforms",
        "description": "We design and implement scalable data architectures that transform raw data into trusted, analytics-ready assets.",
        "items": [
          "Assess your current data landscape and define a target architecture",
          "Build robust data pipelines for batch and real-time processing",
          "Integrate data across multiple systems and sources",
          "Ensure high data quality, reliability, and consistency",
          "Enable seamless access for analytics, BI, and AI use cases",
          "Establish data governance, lineage, and cataloging from day one"
        ]
      },
      "capabilities": {
        "title": "Full-Stack Data Engineering",
        "groups": [
          {
            "name": "Data Platforms & Architecture",
            "icon": "bi-diagram-2",
            "items": [
              "Lakehouse architecture (Databricks, Iceberg, Delta)",
              "Cloud data warehouses (Snowflake, BigQuery, Redshift)",
              "Data mesh & domain-driven design",
              "Star/snowflake dimensional modeling",
              "Medallion (bronze/silver/gold) patterns"
            ]
          },
          {
            "name": "Pipelines & Integration",
            "icon": "bi-arrow-left-right",
            "items": [
              "ETL/ELT pipelines (Airflow, dbt, Fivetran)",
              "Real-time streaming (Kafka, Kinesis, Flink)",
              "CDC & database replication",
              "API integration & ingestion",
              "Event-driven architectures"
            ]
          },
          {
            "name": "Governance & Quality",
            "icon": "bi-shield-lock",
            "items": [
              "Data catalogs & lineage (Collibra, Atlan)",
              "Data quality frameworks (Great Expectations)",
              "PII discovery & masking",
              "Access controls & row-level security",
              "Observability (Monte Carlo, Soda)"
            ]
          }
        ]
      },
      "keyUseCases": {
        "title": "Key Use Cases",
        "description": "We help organizations unlock the full value of their data:",
        "items": [
          "Create a unified data platform (single source of truth)",
          "Enable real-time dashboards and operational insights",
          "Support AI and machine learning initiatives with trusted data",
          "Modernize legacy data warehouses and infrastructure",
          "Improve reporting accuracy and data reliability",
          "Ensure compliance with data governance and security standards"
        ]
      },
      "ourApproach": {
        "title": "Our Approach",
        "description": "We cover the full data lifecycle, from strategy through operations.",
        "items": [
          {
            "title": "Data Strategy & Architecture Design",
            "description": "Current state assessment, target architecture blueprint, and platform selection grounded in your business KPIs."
          },
          {
            "title": "Data Ingestion & Integration (ETL/ELT)",
            "description": "Build reliable pipelines connecting source systems to your platform with proper error handling and recovery."
          },
          {
            "title": "Data Modeling & Transformation",
            "description": "Design dimensional models, semantic layers, and transformations that make data intuitive for analytics."
          },
          {
            "title": "Platform Deployment",
            "description": "Implement cloud data platforms with infrastructure-as-code, version control, and environment promotion."
          },
          {
            "title": "Data Governance, Quality & Security",
            "description": "Establish cataloging, lineage tracking, data quality monitoring, and access controls from day one."
          },
          {
            "title": "Monitoring, Optimization & Scaling",
            "description": "Pipeline observability, cost optimization, and performance tuning as data volumes and use cases grow."
          }
        ]
      },
      "industryApplications": {
        "title": "Data Platforms for Regulated Industries",
        "description": "Purpose-built data architectures that meet the compliance, reliability, and scale demands of regulated sectors.",
        "industries": [
          {
            "name": "Financial Services",
            "icon": "bi-bank",
            "description": "Risk data aggregation, regulatory reporting (BCBS 239), and customer 360 platforms built for Canadian banking.",
            "useCases": [
              "Regulatory reporting & data lineage",
              "Customer 360 & next-best-action data",
              "Transaction data lakes for analytics",
              "Risk data aggregation (BCBS 239)"
            ]
          },
          {
            "name": "Healthcare",
            "icon": "bi-heart-pulse",
            "description": "Clinical data platforms aligned with PHIPA, supporting population health and research.",
            "useCases": [
              "EMR/EHR integration & normalization",
              "Population health analytics",
              "Clinical research data platforms",
              "HL7/FHIR data pipelines"
            ]
          },
          {
            "name": "Government & Public Sector",
            "icon": "bi-building",
            "description": "Inter-departmental data sharing platforms and open-data infrastructure.",
            "useCases": [
              "Inter-department data sharing",
              "Open data platforms & APIs",
              "Program performance analytics",
              "Citizen data integration"
            ]
          }
        ]
      },
      "technologies": {
        "title": "Technologies & Platforms",
        "description": "We leverage modern data stack and cloud-native tools proven at enterprise scale.",
        "items": [
          "SQL, Python, Spark, Scala",
          "Snowflake, BigQuery, Redshift, Databricks",
          "AWS Glue, Azure Data Factory, GCP Dataflow",
          "Airflow, Prefect, Dagster, dbt",
          "Kafka, Kinesis, Flink, Spark Streaming",
          "Terraform, Docker, Kubernetes"
        ]
      },
      "businessImpact": {
        "title": "Business Impact",
        "description": "Our data solutions are designed to deliver transformative, measurable outcomes.",
        "items": [
          "Faster access to reliable data for every team",
          "Improved decision-making and reporting accuracy",
          "Scalable infrastructure for growth and new use cases",
          "Reduced data silos and operational inefficiencies",
          "Strong governance, security, and compliance posture",
          "Foundation for successful AI and ML initiatives"
        ]
      },
      "differentiators": {
        "title": "Why Gamma Neutral Consulting for Data Engineering",
        "points": [
          {
            "title": "Architecture That Lasts",
            "icon": "bi-bricks",
            "description": "We design data platforms to evolve, modular, cloud-native architectures that accommodate new sources, volumes, and use cases without rebuilds."
          },
          {
            "title": "Governance Built In, Not Bolted On",
            "icon": "bi-shield-check",
            "description": "Lineage, cataloging, quality, and access controls are part of the foundation, not a phase 2 afterthought."
          },
          {
            "title": "Reliability as a Discipline",
            "icon": "bi-activity",
            "description": "Pipeline observability, SLA monitoring, and automated recovery are standard in every platform we build."
          },
          {
            "title": "Regulated-Industry Proven",
            "icon": "bi-award",
            "description": "Deep experience with BCBS 239, PHIPA, PIPEDA, OSFI, and the audit requirements that shape Canadian data engineering."
          }
        ]
      },
      "closing": {
        "title": "Ready to build a modern data platform that scales with your business?",
        "subtitle": "Let's design a data architecture that turns your data into a strategic asset."
      }
    },
    "cloud-strategy-engineering": {
      "name": "Cloud Strategy & Engineering",
      "icon": "bi-cloud",
      "hero": {
        "tagline": "Cloud-Native, FinOps-Ready",
        "headline": "Scale infrastructure with performance, security, and cost discipline",
        "subheadline": "From multi-cloud architecture to application modernization, we help Canadian organizations adopt cloud strategically, aligned with OSFI B-10 guidelines, PHIPA, and government cloud-first policies.",
        "ctaPrimary": "Plan Your Cloud Journey",
        "ctaSecondary": "See Our Methodology",
        "stats": []
      },
      "challenge": {
        "title": "Cloud promises are easy. Cloud reality is hard.",
        "description": "Cloud adoption should deliver agility, scalability, and efficiency, yet many Canadian organizations end up with runaway costs, security concerns, and half-migrated workloads that work worse than what they replaced.",
        "painPoints": [
          "Cloud bills grow faster than the business, no FinOps discipline to reign them in",
          "Lift-and-shift migrations preserve legacy problems in more expensive infrastructure",
          "Shadow IT emerges when developers can't get fast, secure cloud provisioning",
          "OSFI B-10 and data residency requirements weren't fully considered upfront",
          "Without IaC and CI/CD, environments drift and releases become risky events"
        ]
      },
      "howWeDeliver": {
        "title": "How We Deliver Cloud Solutions",
        "description": "We help organizations adopt and scale cloud technologies with a focus on performance, security, and cost efficiency.",
        "items": [
          "Assess current infrastructure and define a cloud strategy",
          "Design scalable, cloud-native architectures",
          "Migrate applications and workloads with minimal disruption",
          "Implement DevOps and automation for faster delivery",
          "Continuously optimize performance, reliability, and costs",
          "Establish FinOps practices to keep spending aligned with value"
        ]
      },
      "capabilities": {
        "title": "End-to-End Cloud Capabilities",
        "groups": [
          {
            "name": "Architecture & Migration",
            "icon": "bi-diagram-3",
            "items": [
              "Cloud strategy & target architecture",
              "Landing zones & organization design",
              "6R migration (rehost, replatform, refactor, etc.)",
              "Application modernization",
              "Multi-cloud & hybrid design"
            ]
          },
          {
            "name": "DevOps & Automation",
            "icon": "bi-gear-wide-connected",
            "items": [
              "Infrastructure as Code (Terraform, Pulumi)",
              "CI/CD pipeline design",
              "Kubernetes & containerization",
              "GitOps & progressive delivery",
              "Platform engineering (internal developer platforms)"
            ]
          },
          {
            "name": "Security & FinOps",
            "icon": "bi-shield-lock",
            "items": [
              "Cloud security posture management",
              "Zero-trust network architecture",
              "Identity & access management",
              "Cost visibility & optimization",
              "Automated policy & compliance guardrails"
            ]
          }
        ]
      },
      "keyUseCases": {
        "title": "Key Use Cases",
        "description": "We enable cloud transformation across critical business needs:",
        "items": [
          "Migrate legacy systems to modern cloud platforms",
          "Build scalable, resilient applications and APIs",
          "Enable faster software delivery with CI/CD pipelines",
          "Support data and AI platforms with cloud infrastructure",
          "Improve disaster recovery and business continuity",
          "Optimize cloud usage and reduce operational costs"
        ]
      },
      "ourApproach": {
        "title": "Our Approach",
        "description": "We support the full cloud lifecycle from strategy to operations.",
        "items": [
          {
            "title": "Cloud Strategy & Roadmap",
            "description": "Assess current state, define target outcomes, and build a phased migration roadmap tied to business value."
          },
          {
            "title": "Architecture Design & Platform Selection",
            "description": "Design landing zones, choose appropriate cloud(s), and define reference architectures for your workloads."
          },
          {
            "title": "Migration & Modernization",
            "description": "Execute the 6R strategy, rehost what's right, refactor what matters, retire what's obsolete."
          },
          {
            "title": "DevOps Enablement & Automation (IaC)",
            "description": "Build CI/CD pipelines, Infrastructure as Code, and automation that make deploys safe and routine."
          },
          {
            "title": "Security, Compliance & Governance",
            "description": "Implement guardrails, identity management, and automated policy enforcement aligned with Canadian regulations."
          },
          {
            "title": "Monitoring, Optimization & FinOps",
            "description": "Establish cost visibility, rightsizing, and observability practices that keep cloud efficient at scale."
          }
        ]
      },
      "industryApplications": {
        "title": "Cloud for Regulated Industries",
        "description": "Compliant, secure cloud architectures for sectors where data residency and audit trails are non-negotiable.",
        "industries": [
          {
            "name": "Financial Services",
            "icon": "bi-bank",
            "description": "OSFI B-10 compliant cloud architectures for federally-regulated financial institutions.",
            "useCases": [
              "OSFI B-10 compliant architectures",
              "Data residency & sovereignty controls",
              "Cloud risk assessments & TRAs",
              "Third-party risk management"
            ]
          },
          {
            "name": "Healthcare",
            "icon": "bi-heart-pulse",
            "description": "PHIPA-compliant cloud infrastructure with data residency and encryption controls.",
            "useCases": [
              "PHIPA-compliant cloud architectures",
              "Canadian data residency (ca-central-1)",
              "PHI encryption & key management",
              "Clinical system modernization"
            ]
          },
          {
            "name": "Government & Public Sector",
            "icon": "bi-building",
            "description": "Aligned with Government of Canada cloud-first strategy and Protected B/C requirements.",
            "useCases": [
              "GC cloud-first strategy alignment",
              "Protected B/C workload design",
              "ITSG-33 security controls",
              "Shared Services Canada integration"
            ]
          }
        ]
      },
      "technologies": {
        "title": "Technologies & Platforms",
        "description": "We leverage leading cloud and DevOps ecosystems with deep expertise across all major providers.",
        "items": [
          "AWS, Azure, GCP (multi-cloud & hybrid)",
          "Kubernetes, Docker, serverless frameworks",
          "Terraform, Pulumi, CloudFormation",
          "GitHub Actions, GitLab CI, Jenkins, ArgoCD",
          "Datadog, New Relic, Prometheus, Grafana",
          "HashiCorp Vault, AWS IAM, Azure AD"
        ]
      },
      "businessImpact": {
        "title": "Business Impact",
        "description": "Our cloud solutions are designed to deliver lasting business transformation.",
        "items": [
          "Increased agility and faster time-to-market",
          "Scalable and resilient infrastructure",
          "Reduced infrastructure and operational costs (typically 30-50%)",
          "Enhanced security and regulatory compliance",
          "Strong foundation for data and AI initiatives",
          "Empowered engineering teams with self-service platforms"
        ]
      },
      "differentiators": {
        "title": "Why Gamma Neutral Consulting for Cloud",
        "points": [
          {
            "title": "Canadian Compliance Expertise",
            "icon": "bi-maple-leaf",
            "description": "Deep familiarity with OSFI B-10, PHIPA, PIPEDA, GC cloud policy, and the Canadian regulatory landscape."
          },
          {
            "title": "FinOps from Day One",
            "icon": "bi-graph-down",
            "description": "Cost discipline built into architecture decisions, not a cleanup project after the bills shock you."
          },
          {
            "title": "Multi-Cloud Reality",
            "icon": "bi-clouds",
            "description": "We work across AWS, Azure, and GCP based on what fits your workloads, not vendor allegiance."
          },
          {
            "title": "Platform Engineering Mindset",
            "icon": "bi-box-seam",
            "description": "We build internal developer platforms that make cloud self-service safe, empowering dev teams while maintaining guardrails."
          }
        ]
      },
      "closing": {
        "title": "Ready to modernize your infrastructure and accelerate your cloud journey?",
        "subtitle": "Let's design a cloud strategy tailored to your business goals and regulatory environment."
      }
    },
    "cybersecurity": {
      "name": "Cybersecurity",
      "icon": "bi-shield-check",
      "hero": {
        "tagline": "Risk-Based, Compliance-Ready Security",
        "headline": "Protect your business against evolving cyber threats",
        "subheadline": "We design and implement enterprise-grade security programs for Canadian organizations in financial services, healthcare, and government, aligned with OSFI, PIPEDA, PHIPA, SOC 2, and NIST frameworks.",
        "ctaPrimary": "Assess Your Security Posture",
        "ctaSecondary": "See Our Methodology",
        "stats": []
      },
      "challenge": {
        "title": "Cyber threats outpace traditional defenses",
        "description": "Canadian organizations face ransomware, supply-chain attacks, and insider threats on a weekly basis, while regulators demand stronger controls and faster breach notification. Legacy perimeter defenses no longer suffice.",
        "painPoints": [
          "Ransomware and supply-chain attacks target Canadian SMBs, healthcare, and municipalities relentlessly",
          "Cloud expansion widens the attack surface faster than security teams can keep up",
          "OSFI, PIPEDA, PHIPA, plus sector guidelines, create overlapping compliance obligations",
          "Board and leadership demand cyber risk quantification most teams can't provide",
          "Incident response plans exist on paper but break down in real events"
        ]
      },
      "howWeDeliver": {
        "title": "How We Secure Your Organization",
        "description": "We take a proactive, risk-based approach to cybersecurity, protecting your systems, data, and operations against evolving threats.",
        "items": [
          "Assess your current security posture and identify vulnerabilities",
          "Design and implement enterprise-grade security architectures",
          "Deploy advanced threat detection and response capabilities",
          "Establish continuous monitoring and incident response processes",
          "Ensure compliance with industry standards and regulations",
          "Build security awareness through training and tabletop exercises"
        ]
      },
      "capabilities": {
        "title": "Full-Spectrum Security Capabilities",
        "groups": [
          {
            "name": "Assessment & Architecture",
            "icon": "bi-clipboard-check",
            "items": [
              "Security posture assessments",
              "Threat & risk assessments (TRAs)",
              "Zero-trust architecture design",
              "Cloud security architecture",
              "Third-party risk assessments"
            ]
          },
          {
            "name": "Detection & Response",
            "icon": "bi-radar",
            "items": [
              "SIEM/SOAR implementation",
              "Managed detection & response (MDR)",
              "Incident response planning",
              "Threat hunting & intel integration",
              "Digital forensics readiness"
            ]
          },
          {
            "name": "Identity, Governance & Compliance",
            "icon": "bi-shield-lock",
            "items": [
              "Identity & access management (IAM)",
              "Privileged access management (PAM)",
              "ISO 27001, SOC 2, NIST CSF alignment",
              "PIPEDA/PHIPA compliance programs",
              "Security awareness training"
            ]
          }
        ]
      },
      "keyUseCases": {
        "title": "Key Use Cases",
        "description": "We help organizations strengthen security across critical areas:",
        "items": [
          "Detect and respond to cyber threats in real time",
          "Secure cloud environments and applications",
          "Protect sensitive data and customer information",
          "Achieve and maintain regulatory compliance",
          "Reduce risk of breaches, downtime, and financial loss",
          "Enhance security visibility across systems and networks"
        ]
      },
      "ourApproach": {
        "title": "Our Approach",
        "description": "We cover the full cybersecurity lifecycle from assessment through continuous improvement.",
        "items": [
          {
            "title": "Security Assessment & Risk Analysis",
            "description": "Current-state evaluation against frameworks like NIST CSF, ISO 27001, or CIS Controls, with risk quantification for the board."
          },
          {
            "title": "Security Architecture & Controls Implementation",
            "description": "Design and deploy technical and administrative controls aligned to your risk tolerance and regulatory obligations."
          },
          {
            "title": "Threat Detection & Incident Response",
            "description": "Stand up SIEM/SOAR capabilities, define runbooks, and conduct tabletop exercises so your team is ready when it matters."
          },
          {
            "title": "Identity & Access Management (IAM)",
            "description": "Implement zero-trust principles: least-privilege access, MFA everywhere, PAM for admins, and lifecycle governance."
          },
          {
            "title": "Compliance, Governance & Risk Management",
            "description": "Build audit-ready programs covering PIPEDA, PHIPA, OSFI, SOC 2, and sector-specific obligations."
          },
          {
            "title": "Continuous Monitoring & Improvement",
            "description": "Metrics, penetration testing, threat intel integration, and iterative hardening, security is not a project."
          }
        ]
      },
      "industryApplications": {
        "title": "Cybersecurity for Regulated Sectors",
        "description": "Security programs purpose-built for the compliance and operational realities of Canadian regulated industries.",
        "industries": [
          {
            "name": "Financial Services",
            "icon": "bi-bank",
            "description": "OSFI Cyber Security Guideline B-13 compliant programs, operational resilience, and third-party risk.",
            "useCases": [
              "OSFI B-13 cyber risk alignment",
              "Operational resilience frameworks",
              "Third-party risk management",
              "Fraud detection & AML integration"
            ]
          },
          {
            "name": "Healthcare",
            "icon": "bi-heart-pulse",
            "description": "PHIPA-compliant security programs protecting clinical data and medical devices.",
            "useCases": [
              "PHIPA compliance programs",
              "Medical device security (IoMT)",
              "Clinical system protection",
              "Ransomware readiness"
            ]
          },
          {
            "name": "Government & Public Sector",
            "icon": "bi-building",
            "description": "ITSG-33 aligned security controls for Protected A/B/C classifications.",
            "useCases": [
              "ITSG-33 control implementation",
              "Protected B/C workload security",
              "Citizen data protection",
              "Supply chain security"
            ]
          }
        ]
      },
      "technologies": {
        "title": "Technologies & Frameworks",
        "description": "We leverage modern security tools and industry frameworks aligned to Canadian regulatory requirements.",
        "items": [
          "SIEM platforms (Splunk, Sentinel, Chronicle)",
          "Cloud security (AWS Security Hub, Azure Defender, GCP SCC)",
          "IAM & PAM (Okta, CyberArk, BeyondTrust)",
          "Endpoint & network security (CrowdStrike, Palo Alto)",
          "Vulnerability management (Tenable, Qualys)",
          "Frameworks: ISO 27001, NIST CSF, SOC 2, CIS, ITSG-33"
        ]
      },
      "businessImpact": {
        "title": "Business Impact",
        "description": "Our cybersecurity solutions are designed to deliver measurable risk reduction.",
        "items": [
          "Reduced risk of cyberattacks and data breaches",
          "Stronger protection of critical assets and data",
          "Improved compliance and audit readiness",
          "Increased customer trust and brand reputation",
          "Resilient and secure business operations",
          "Faster recovery when incidents occur"
        ]
      },
      "differentiators": {
        "title": "Why Gamma Neutral Consulting for Cybersecurity",
        "points": [
          {
            "title": "Risk-Based, Not Checkbox",
            "icon": "bi-graph-up",
            "description": "We start with business risk, then design controls proportional to it. Not every organization needs the same security program."
          },
          {
            "title": "Canadian Regulatory Depth",
            "icon": "bi-maple-leaf",
            "description": "OSFI B-13, PIPEDA, PHIPA, ITSG-33, we navigate the Canadian compliance landscape your auditors and regulators actually assess against."
          },
          {
            "title": "Engineering + Security",
            "icon": "bi-shield-shaded",
            "description": "We bring software engineering discipline to security: IaC for controls, automated compliance, and DevSecOps practices."
          },
          {
            "title": "Board-Ready Risk Communication",
            "icon": "bi-file-bar-graph",
            "description": "We translate technical risk into language executives and boards can act on, no FUD, just clear trade-offs."
          }
        ]
      },
      "closing": {
        "title": "Ready to strengthen your security posture and protect your business?",
        "subtitle": "Let's build a cybersecurity strategy tailored to your risks, regulations, and goals."
      }
    },
    "business-intelligence": {
      "name": "Business Intelligence",
      "icon": "bi-bar-chart",
      "hero": {
        "tagline": "Dashboards That Actually Get Used",
        "headline": "Turn data into decisions your teams will act on",
        "subheadline": "We design BI solutions that answer the questions your team actually asks, executive dashboards, self-service analytics, and embedded reporting that drive measurable outcomes across finance, operations, and strategy.",
        "ctaPrimary": "Build Your BI Strategy",
        "ctaSecondary": "See Our Approach",
        "stats": []
      },
      "challenge": {
        "title": "Dashboards no one opens, reports no one trusts",
        "description": "Most organizations have plenty of dashboards. What they lack is dashboards that answer the right questions, built on data people trust, delivered where decisions actually happen.",
        "painPoints": [
          "Executives wait days for reports that should be real-time",
          "Different dashboards show different numbers for the same KPI",
          "Analysts spend 80% of their time wrangling data, 20% analyzing",
          "Self-service BI promises fail because of untrustworthy underlying data",
          "Reports sit unused because they don't surface next actions"
        ]
      },
      "howWeDeliver": {
        "title": "How We Deliver BI Solutions",
        "description": "We help organizations turn raw data into actionable insights that drive smarter decisions and measurable outcomes.",
        "items": [
          "Assess business goals and identify key metrics",
          "Design and implement interactive dashboards and reporting frameworks",
          "Integrate data from multiple sources for a unified view",
          "Automate reporting and KPI tracking for real-time visibility",
          "Enable predictive and scenario-based analytics for strategic planning",
          "Drive adoption through training, enablement, and iteration"
        ]
      },
      "capabilities": {
        "title": "Modern BI Capabilities",
        "groups": [
          {
            "name": "Dashboard & Reporting Design",
            "icon": "bi-clipboard-data",
            "items": [
              "Executive KPI dashboards",
              "Operational & tactical dashboards",
              "Regulatory & compliance reporting",
              "Mobile-friendly BI experiences",
              "Embedded analytics in products"
            ]
          },
          {
            "name": "Semantic Layer & Modeling",
            "icon": "bi-diagram-3",
            "items": [
              "Metric definitions & KPI catalogs",
              "Dimensional modeling (star/snowflake)",
              "Semantic layers (dbt metrics, LookML)",
              "Certified datasets & governance",
              "Row-level & column-level security"
            ]
          },
          {
            "name": "Advanced Analytics",
            "icon": "bi-graph-up-arrow",
            "items": [
              "Forecasting & what-if scenarios",
              "Cohort & funnel analysis",
              "Customer behavior analytics",
              "A/B testing frameworks",
              "Alerting & anomaly detection"
            ]
          }
        ]
      },
      "keyUseCases": {
        "title": "Key Use Cases",
        "description": "We empower businesses to act on insights quickly:",
        "items": [
          "Monitor sales, operations, and financial performance in real time",
          "Track KPIs and set alerts for critical thresholds",
          "Generate executive-ready strategic reports automatically",
          "Analyze customer behavior and trends",
          "Evaluate marketing campaign performance",
          "Support decision-making with predictive analytics"
        ]
      },
      "ourApproach": {
        "title": "Our Approach",
        "description": "From data to insight, we manage the full BI lifecycle with business outcomes front-and-center.",
        "items": [
          {
            "title": "Requirements Gathering & KPI Definition",
            "description": "Workshop decisions to be supported, define metric ownership, and establish a governed KPI catalog."
          },
          {
            "title": "Data Integration & Transformation",
            "description": "Connect source systems, build semantic models, and create certified datasets teams can trust."
          },
          {
            "title": "Dashboard & Report Design",
            "description": "Design-led dashboards that surface insights visually, with clear calls-to-action and drill-downs."
          },
          {
            "title": "Automation & Scheduling",
            "description": "Automate data refreshes, report distribution, and alerts so insights arrive when needed."
          },
          {
            "title": "User Training & Adoption Support",
            "description": "Enable analysts and business users with training, office hours, and documentation, adoption is a program, not an event."
          },
          {
            "title": "Continuous Improvement & Optimization",
            "description": "Usage analytics, feedback loops, and iterative enhancements based on what teams actually use."
          }
        ]
      },
      "industryApplications": {
        "title": "BI Across Regulated Industries",
        "description": "BI solutions designed for the reporting rigour and audit requirements of Canadian regulated sectors.",
        "industries": [
          {
            "name": "Financial Services",
            "icon": "bi-bank",
            "description": "Executive dashboards, regulatory reporting, and risk analytics aligned to OSFI requirements.",
            "useCases": [
              "Executive scorecards & balanced scorecards",
              "OSFI regulatory reporting automation",
              "Branch & channel performance analytics",
              "Customer 360 & LTV dashboards"
            ]
          },
          {
            "name": "Healthcare",
            "icon": "bi-heart-pulse",
            "description": "Clinical dashboards, operational analytics, and quality improvement reporting.",
            "useCases": [
              "Clinical quality indicators",
              "Hospital operational dashboards",
              "Wait-time & capacity analytics",
              "Population health reporting"
            ]
          },
          {
            "name": "Government & Public Sector",
            "icon": "bi-building",
            "description": "Public service performance dashboards and transparency reporting.",
            "useCases": [
              "Program performance measurement",
              "Public service delivery dashboards",
              "Open data & transparency reporting",
              "Budget & spend analytics"
            ]
          }
        ]
      },
      "technologies": {
        "title": "Technologies & Platforms",
        "description": "We leverage modern BI tools and platforms, matched to your team's skills and existing investments.",
        "items": [
          "Power BI, Tableau, Looker, Qlik Sense",
          "dbt, Cube.js, Metabase, Superset",
          "SQL, Python, R for advanced analytics",
          "Snowflake, BigQuery, Databricks SQL",
          "Google Analytics 4, Amplitude, Mixpanel",
          "Automated reporting pipelines"
        ]
      },
      "businessImpact": {
        "title": "Business Impact",
        "description": "Our BI solutions deliver transformation you can measure.",
        "items": [
          "Faster access to actionable insights (hours, not days)",
          "Improved decision-making and strategic planning",
          "Greater transparency across departments",
          "Reduced time spent on manual reporting (often 50-80%)",
          "Enhanced ability to spot trends and seize opportunities",
          "Single source of truth across the organization"
        ]
      },
      "differentiators": {
        "title": "Why Gamma Neutral Consulting for BI",
        "points": [
          {
            "title": "Business First, Tools Second",
            "icon": "bi-bullseye",
            "description": "We start with the decisions you need to make, not the dashboards you want to build. Tools follow strategy."
          },
          {
            "title": "Adoption as a Discipline",
            "icon": "bi-people",
            "description": "BI success is measured by usage, not delivery. We bake training, enablement, and feedback loops into every engagement."
          },
          {
            "title": "Platform-Agnostic Expertise",
            "icon": "bi-tools",
            "description": "Deep experience across Power BI, Tableau, Looker, and Qlik, we recommend what fits your team, not our familiarity."
          },
          {
            "title": "Data Engineering Foundations",
            "icon": "bi-bricks",
            "description": "We build BI on trustworthy data infrastructure, because dashboards built on bad data are worse than no dashboards."
          }
        ]
      },
      "closing": {
        "title": "Ready to transform your data into insights that drive results?",
        "subtitle": "Let's build a BI solution that your team will actually use and trust."
      }
    },
    "big-data": {
      "name": "Data Platform & Big Data",
      "icon": "bi-hdd-stack",
      "hero": {
        "tagline": "Scale Beyond Traditional Databases",
        "headline": "Process massive datasets at speed and scale",
        "subheadline": "When your data volumes outgrow traditional databases, you need architecture designed for scale. We build distributed data platforms that handle petabytes, stream millions of events, and power AI workloads without breaking.",
        "ctaPrimary": "Architect Your Data Platform",
        "ctaSecondary": "See Our Methodology",
        "stats": []
      },
      "challenge": {
        "title": "Your data outgrew your infrastructure",
        "description": "Transactional databases weren't built for petabyte-scale analytics. Traditional warehouses struggle with unstructured data, streaming events, and the compute demands of modern AI workloads.",
        "painPoints": [
          "Analytical queries on transactional databases slow down operations",
          "Batch ETL jobs can't keep up with data arrival rates",
          "Unstructured data (documents, images, logs) sits unused in cheap storage",
          "AI and ML initiatives stall because training data is everywhere but nowhere",
          "Scaling traditional data warehouses gets expensive fast"
        ]
      },
      "howWeDeliver": {
        "title": "How We Deliver Big Data Solutions",
        "description": "We help organizations process, store, and analyze massive datasets to uncover insights and support data-driven decision-making.",
        "items": [
          "Design and implement scalable distributed computing architectures",
          "Integrate and process structured and unstructured data at scale",
          "Optimize performance for high-volume, real-time, and batch data processing",
          "Build modern data lakes and analytics-ready platforms",
          "Enable AI and advanced analytics on massive datasets",
          "Establish governance and lineage for regulated data"
        ]
      },
      "capabilities": {
        "title": "Big Data Platform Capabilities",
        "groups": [
          {
            "name": "Distributed Storage & Compute",
            "icon": "bi-hdd-stack",
            "items": [
              "Data lakes (S3, ADLS, GCS)",
              "Lakehouse architecture (Delta, Iceberg, Hudi)",
              "Distributed processing (Spark, Flink)",
              "Query engines (Presto, Trino, Athena)",
              "Columnar formats (Parquet, ORC)"
            ]
          },
          {
            "name": "Streaming & Real-Time",
            "icon": "bi-broadcast",
            "items": [
              "Event streaming (Kafka, Kinesis, Pulsar)",
              "Stream processing (Flink, Spark Streaming)",
              "CDC & change streams",
              "Real-time analytics (Druid, Pinot)",
              "Low-latency data serving"
            ]
          },
          {
            "name": "Analytics & ML at Scale",
            "icon": "bi-cpu",
            "items": [
              "Distributed ML training (Spark MLlib, Ray)",
              "Feature stores for production ML",
              "Vector databases for GenAI workloads",
              "Graph analytics at scale",
              "Petabyte-scale ad-hoc analytics"
            ]
          }
        ]
      },
      "keyUseCases": {
        "title": "Key Use Cases",
        "description": "Our Big Data solutions unlock value across industries:",
        "items": [
          "Real-time analytics for operational efficiency",
          "Customer behavior and trend analysis",
          "Predictive maintenance and IoT data monitoring",
          "Fraud detection and risk analysis",
          "Marketing optimization through large-scale data analysis",
          "Supporting AI and machine learning initiatives with big datasets"
        ]
      },
      "ourApproach": {
        "title": "Our Approach",
        "description": "We manage the full lifecycle of Big Data projects from architecture to operations.",
        "items": [
          {
            "title": "Requirements Gathering & Architecture Planning",
            "description": "Quantify data volumes, velocity, and variety, design a platform that handles today's load and tomorrow's growth."
          },
          {
            "title": "Data Ingestion & Integration",
            "description": "Build scalable batch and streaming pipelines connecting source systems to the platform."
          },
          {
            "title": "Distributed Processing",
            "description": "Implement Spark, Flink, or serverless processing matched to your workload patterns and team skills."
          },
          {
            "title": "Data Lake & Warehouse Design",
            "description": "Design lakehouse architecture with proper partitioning, formats, and catalog, built to query efficiently."
          },
          {
            "title": "Optimization, Monitoring & Scalability",
            "description": "Tune for cost and performance; establish observability and autoscaling for elastic workloads."
          },
          {
            "title": "Governance, Security & Compliance",
            "description": "Implement cataloging, fine-grained access controls, and audit logging for regulated data at scale."
          }
        ]
      },
      "industryApplications": {
        "title": "Big Data Across Industries",
        "description": "Scale data platforms proven in Canada's most demanding regulated environments.",
        "industries": [
          {
            "name": "Financial Services",
            "icon": "bi-bank",
            "description": "Transaction analytics, risk computation, and fraud detection at the scale Canadian banking demands.",
            "useCases": [
              "Real-time transaction analytics",
              "Risk computation & stress testing",
              "Historical fraud pattern analysis",
              "Market data processing"
            ]
          },
          {
            "name": "Healthcare",
            "icon": "bi-heart-pulse",
            "description": "Genomics, imaging, and population data platforms for research and clinical operations.",
            "useCases": [
              "Genomics & sequencing pipelines",
              "Medical imaging archives (PACS)",
              "Population health data lakes",
              "Real-world evidence generation"
            ]
          },
          {
            "name": "Government & Public Sector",
            "icon": "bi-building",
            "description": "Census, statistical, and open-data platforms serving millions of queries.",
            "useCases": [
              "Census & statistical data platforms",
              "Open data infrastructure",
              "Inter-agency data sharing",
              "Program-level analytics at scale"
            ]
          }
        ]
      },
      "technologies": {
        "title": "Technologies & Platforms",
        "description": "We leverage leading Big Data tools and frameworks, prioritizing open standards and avoiding lock-in.",
        "items": [
          "Apache Spark, Flink, Hadoop, Beam",
          "Delta Lake, Apache Iceberg, Hudi",
          "Kafka, Kinesis, Pulsar, Pub/Sub",
          "Trino, Presto, Athena, Dremio",
          "Databricks, EMR, Dataproc, HDInsight",
          "Druid, Pinot, ClickHouse"
        ]
      },
      "businessImpact": {
        "title": "Business Impact",
        "description": "Our Big Data solutions deliver scale, performance, and flexibility.",
        "items": [
          "Faster processing and analysis of massive datasets",
          "Improved operational and business decision-making",
          "Scalable infrastructure for growing data volumes",
          "Support for advanced analytics and AI/ML initiatives",
          "Strong data governance and reliability",
          "Lower total cost of ownership than traditional warehouses at scale"
        ]
      },
      "differentiators": {
        "title": "Why Gamma Neutral Consulting for Big Data",
        "points": [
          {
            "title": "Open Standards First",
            "icon": "bi-unlock",
            "description": "We build on open formats (Parquet, Iceberg, Delta) and open engines (Spark, Trino), avoiding the vendor lock-in that kills long-term agility."
          },
          {
            "title": "Cost-Aware Architecture",
            "icon": "bi-calculator",
            "description": "Big data doesn't have to mean big bills. We engineer for storage/compute separation, intelligent tiering, and workload-appropriate infrastructure."
          },
          {
            "title": "Production Operations",
            "icon": "bi-activity",
            "description": "We don't stop at architecture, we implement observability, auto-scaling, and operational runbooks for reliable production systems."
          },
          {
            "title": "AI-Ready Foundations",
            "icon": "bi-cpu-fill",
            "description": "Our platforms are designed with AI/ML workloads in mind: feature stores, vector databases, and distributed training infrastructure."
          }
        ]
      },
      "closing": {
        "title": "Ready to unlock insights from your massive datasets?",
        "subtitle": "Let's design a Big Data solution that scales with your business needs, and your budget."
      }
    }
  },
  "fr": {
    "ai-intelligent-systems": {
      "name": "IA et systèmes intelligents",
      "icon": "bi-cpu",
      "hero": {
        "tagline": "L'intelligence artificielle qui livre",
        "headline": "Déployez des systèmes d'IA qui livrent des résultats d'affaires mesurables",
        "subheadline": "De l'apprentissage machine à l'IA générative, nous concevons, déployons et faisons évoluer des systèmes d'IA de production pour les services financiers, la santé et le secteur public canadien qui exigent précision, explicabilité et conformité réglementaire.",
        "ctaPrimary": "Démarrer votre initiative IA",
        "ctaSecondary": "Voir notre méthodologie",
        "stats": []
      },
      "challenge": {
        "title": "La plupart des pilotes IA n'atteignent jamais la production",
        "description": "Selon Gartner, plus de 80 % des projets IA échouent à livrer une valeur d'affaires. Le manque n'est pas les idées, c'est la rigueur d'ingénierie, la maturité des données et l'excellence opérationnelle.",
        "painPoints": [
          "Les pilotes IA démontrent du potentiel mais stagnent en production à cause de pipelines fragiles et de déploiements manuels",
          "Les industries réglementées exigent des modèles explicables, des pistes d'audit et des tests de biais, rarement présents dans les pilotes",
          "La dérive des modèles passe inaperçue sans surveillance adéquate, dégradant silencieusement la précision",
          "L'intégration avec les systèmes hérités (banque centrale, DSE, gestion de dossiers) est traitée comme un après-coup",
          "Les parties prenantes ne distinguent pas les cas d'usage à fort impact des démos techniques inutiles"
        ]
      },
      "howWeDeliver": {
        "title": "Comment nous livrons les solutions d'IA",
        "description": "Nous adoptons une approche pratique et orientée affaires de l'IA, en concevant pour la production dès le premier jour, sans l'ajouter après coup.",
        "items": [
          "Identifier les opportunités d'IA à fort impact fondées sur des KPI mesurables",
          "Concevoir et entraîner des modèles d'apprentissage machine sur mesure avec explicabilité intégrée",
          "Intégrer l'IA à vos systèmes et flux de travail existants (pas de démos isolées)",
          "Déployer des solutions évolutives et prêtes pour la production avec automatisation MLOps",
          "Surveiller la dérive des modèles et améliorer la performance après le lancement",
          "Établir des cadres de gouvernance pour une IA responsable et conforme"
        ]
      },
      "capabilities": {
        "title": "Capacités complètes en IA",
        "groups": [
          {
            "name": "Apprentissage machine et profond",
            "icon": "bi-diagram-3",
            "items": [
              "Apprentissage supervisé, non supervisé, par renforcement",
              "Apprentissage profond (CNN, RNN, Transformers)",
              "Prévision de séries chronologiques",
              "Détection d'anomalies",
              "Ingénierie de caractéristiques à grande échelle"
            ]
          },
          {
            "name": "IA générative et langage naturel",
            "icon": "bi-chat-quote",
            "items": [
              "Intégration de grands modèles de langage (LLM)",
              "Génération augmentée par récupération (RAG)",
              "Intelligence documentaire et extraction",
              "Analyse de sentiment et classification",
              "Ajustement fin personnalisé et ingénierie de prompts"
            ]
          },
          {
            "name": "Vision par ordinateur et systèmes décisionnels",
            "icon": "bi-camera",
            "items": [
              "Classification d'images et détection d'objets",
              "Analyse vidéo et inspection qualité",
              "OCR et compréhension documentaire",
              "Systèmes experts et intelligence décisionnelle",
              "Moteurs de recommandation"
            ]
          }
        ]
      },
      "keyUseCases": {
        "title": "Cas d'usage clés",
        "description": "Nous aidons les organisations à appliquer l'IA là où elle crée une valeur réelle :",
        "items": [
          "Prédire le comportement client et réduire l'attrition",
          "Automatiser le support client avec des assistants IA",
          "Détecter la fraude et les anomalies en temps réel",
          "Extraire des insights de documents et de données non structurées",
          "Analyser images et vidéos pour la qualité et la sécurité",
          "Personnaliser produits, services et expériences utilisateurs"
        ]
      },
      "ourApproach": {
        "title": "Notre approche",
        "description": "De l'idée au déploiement, nous couvrons tout le cycle de vie de l'IA, pas seulement les parties amusantes.",
        "items": [
          {
            "title": "Découverte et définition des cas d'usage",
            "description": "Identification des opportunités IA par ateliers avec KPI d'affaires clairs, notation de faisabilité et modélisation du ROI."
          },
          {
            "title": "Préparation des données et ingénierie de caractéristiques",
            "description": "Évaluer la maturité des données, combler les écarts de qualité et concevoir des caractéristiques qui libèrent la puissance prédictive."
          },
          {
            "title": "Développement et validation de modèles",
            "description": "Développement itératif avec validation rigoureuse, tests de biais et explicabilité dès le premier jour."
          },
          {
            "title": "Déploiement et intégration (MLOps)",
            "description": "Déploiement en production avec CI/CD pour les modèles, tests automatisés et intégration transparente à vos systèmes."
          },
          {
            "title": "Surveillance, optimisation et mise à l'échelle",
            "description": "Détection de dérive, tableaux de bord de performance et boucles d'amélioration continue pour maintenir les modèles performants."
          }
        ]
      },
      "industryApplications": {
        "title": "IA dans les industries réglementées",
        "description": "Expertise sectorielle profonde dans les secteurs réglementés où la précision et la conformité de l'IA comptent le plus.",
        "industries": [
          {
            "name": "Services financiers",
            "icon": "bi-bank",
            "description": "Solutions IA alignées aux lignes directrices du BSIF, à la gestion des risques de modèles et aux exigences de prêt équitable.",
            "useCases": [
              "Automatisation de la notation de crédit et de la souscription",
              "Surveillance des transactions fraude et LCBA",
              "Trading algorithmique et analyse de risque",
              "Attrition client et prochaine meilleure action"
            ]
          },
          {
            "name": "Santé",
            "icon": "bi-heart-pulse",
            "description": "IA conforme à la LPRPS pour l'aide à la décision clinique et l'efficacité opérationnelle.",
            "useCases": [
              "Stratification du risque patient",
              "Imagerie médicale et aide au diagnostic",
              "Extraction de documentation clinique",
              "Prévision de capacité hospitalière"
            ]
          },
          {
            "name": "Gouvernement et secteur public",
            "icon": "bi-building",
            "description": "IA responsable pour les services publics avec transparence, équité et reddition de comptes intégrées.",
            "useCases": [
              "Automatisation de la prestation de services",
              "Intégrité des programmes et détection de fraude",
              "Analyse de politiques et modélisation de scénarios",
              "Triage et routage des demandes citoyennes"
            ]
          }
        ]
      },
      "technologies": {
        "title": "Technologies et plateformes",
        "description": "Nous exploitons des écosystèmes IA et infonuagiques modernes choisis pour leur robustesse en production, pas pour les mots à la mode.",
        "items": [
          "Python, TensorFlow, PyTorch, scikit-learn",
          "Hugging Face, LangChain, OpenAI, Anthropic",
          "AWS SageMaker, Azure ML, Google Vertex AI",
          "MLflow, Weights & Biases, Kubeflow",
          "Databricks, Snowflake, BigQuery",
          "Docker, Kubernetes, Terraform"
        ]
      },
      "businessImpact": {
        "title": "Impact d'affaires",
        "description": "Nos solutions d'IA sont conçues pour livrer des résultats mesurables, pas des indicateurs vaniteux.",
        "items": [
          "Efficacité opérationnelle accrue grâce à l'automatisation",
          "Prise de décision plus rapide et fondée sur les données à tous les niveaux",
          "Coûts et risques réduits avec intervention prédictive",
          "Expérience client améliorée via la personnalisation",
          "Avantage concurrentiel grâce aux actifs de données propriétaires",
          "Préparation réglementaire avec gouvernance de modèles auditable"
        ]
      },
      "differentiators": {
        "title": "Pourquoi Gamma Neutral Consulting pour l'IA",
        "points": [
          {
            "title": "Rigueur d'ingénierie",
            "icon": "bi-gear-wide-connected",
            "description": "Nous apportons la rigueur du génie logiciel à la science des données, contrôle de version, tests, CI/CD et observabilité pour les modèles dès le premier jour."
          },
          {
            "title": "Mentalité production-first",
            "icon": "bi-rocket-takeoff",
            "description": "Nous ne construisons pas des démos Jupyter. Chaque modèle est conçu pour s'exécuter en production, à grande échelle, avec surveillance."
          },
          {
            "title": "Expertise en industries réglementées",
            "icon": "bi-shield-check",
            "description": "Compréhension approfondie du BSIF, de la LPRPDE, de la LPRPS et des contraintes qui façonnent l'IA dans les secteurs réglementés."
          },
          {
            "title": "Explicabilité par défaut",
            "icon": "bi-search",
            "description": "Chaque modèle livre des outils d'interprétabilité, des tests de biais et des pistes d'audit, essentiels pour le déploiement réglementé."
          }
        ]
      },
      "closing": {
        "title": "Prêt à libérer la puissance de l'IA dans votre organisation ?",
        "subtitle": "Discutons de la façon dont nous pouvons vous aider à identifier et déployer des solutions d'IA à fort impact qui livrent vraiment."
      }
    },
    "data-engineering-platforms": {
      "name": "Ingénierie des données et plateformes modernes",
      "icon": "bi-database",
      "hero": {
        "tagline": "La fondation dont votre stratégie IA a besoin",
        "headline": "Transformez des données fragmentées en un actif unifié et fiable",
        "subheadline": "Nous concevons et mettons en œuvre des plateformes de données modernes qui alimentent l'analyse, l'IA et la prise de décision à l'échelle de l'entreprise, avec la gouvernance, la traçabilité et la qualité exigées par les industries réglementées.",
        "ctaPrimary": "Discuter de votre stratégie de données",
        "ctaSecondary": "Voir notre méthodologie",
        "stats": []
      },
      "challenge": {
        "title": "Vos données sont partout, et nulle part",
        "description": "Les organisations collectent plus de données que jamais, mais peinent à les rendre fiables, accessibles et exploitables. Silos, définitions incohérentes et pipelines fragiles freinent les initiatives analytiques et d'IA.",
        "painPoints": [
          "Les données vivent dans des dizaines de systèmes déconnectés, aucune source unique de vérité",
          "Les rapports de différentes équipes se contredisent parce que les définitions dérivent",
          "Les entrepôts de données hérités ne peuvent gérer les volumes, variétés et vélocités modernes",
          "Les problèmes de qualité surfacent en tableaux de bord brisés et modèles IA défaillants",
          "La conformité (LPRPDE, LPRPS, BSIF) exige une traçabilité que vous ne pouvez produire"
        ]
      },
      "howWeDeliver": {
        "title": "Comment nous bâtissons des plateformes de données modernes",
        "description": "Nous concevons et mettons en œuvre des architectures de données évolutives qui transforment les données brutes en actifs fiables et prêts pour l'analyse.",
        "items": [
          "Évaluer votre paysage de données actuel et définir une architecture cible",
          "Construire des pipelines robustes pour le traitement par lots et temps réel",
          "Intégrer les données entre plusieurs systèmes et sources",
          "Assurer une qualité, fiabilité et cohérence élevées des données",
          "Permettre un accès fluide pour l'analyse, la BI et les cas d'usage IA",
          "Établir gouvernance, traçabilité et catalogage dès le premier jour"
        ]
      },
      "capabilities": {
        "title": "Ingénierie de données complète",
        "groups": [
          {
            "name": "Plateformes et architecture",
            "icon": "bi-diagram-2",
            "items": [
              "Architecture lakehouse (Databricks, Iceberg, Delta)",
              "Entrepôts infonuagiques (Snowflake, BigQuery, Redshift)",
              "Data mesh et conception par domaine",
              "Modélisation dimensionnelle (étoile/flocon)",
              "Patrons medallion (bronze/argent/or)"
            ]
          },
          {
            "name": "Pipelines et intégration",
            "icon": "bi-arrow-left-right",
            "items": [
              "Pipelines ETL/ELT (Airflow, dbt, Fivetran)",
              "Streaming temps réel (Kafka, Kinesis, Flink)",
              "CDC et réplication de bases de données",
              "Intégration et ingestion d'API",
              "Architectures événementielles"
            ]
          },
          {
            "name": "Gouvernance et qualité",
            "icon": "bi-shield-lock",
            "items": [
              "Catalogues et traçabilité (Collibra, Atlan)",
              "Cadres de qualité (Great Expectations)",
              "Découverte et masquage RPI",
              "Contrôles d'accès et sécurité au niveau des lignes",
              "Observabilité (Monte Carlo, Soda)"
            ]
          }
        ]
      },
      "keyUseCases": {
        "title": "Cas d'usage clés",
        "description": "Nous aidons les organisations à exploiter pleinement la valeur de leurs données :",
        "items": [
          "Créer une plateforme de données unifiée (source unique de vérité)",
          "Activer des tableaux de bord temps réel et des insights opérationnels",
          "Soutenir les initiatives d'IA et d'apprentissage machine avec des données fiables",
          "Moderniser les entrepôts et infrastructures de données hérités",
          "Améliorer la précision des rapports et la fiabilité des données",
          "Assurer la conformité avec les normes de gouvernance et de sécurité"
        ]
      },
      "ourApproach": {
        "title": "Notre approche",
        "description": "Nous couvrons tout le cycle de vie des données, de la stratégie aux opérations.",
        "items": [
          {
            "title": "Stratégie et conception d'architecture",
            "description": "Évaluation de l'état actuel, plan d'architecture cible et sélection de plateforme ancrés dans vos KPI d'affaires."
          },
          {
            "title": "Ingestion et intégration (ETL/ELT)",
            "description": "Construire des pipelines fiables reliant les systèmes sources à votre plateforme avec gestion d'erreurs et reprise."
          },
          {
            "title": "Modélisation et transformation",
            "description": "Concevoir des modèles dimensionnels, des couches sémantiques et des transformations qui rendent les données intuitives."
          },
          {
            "title": "Déploiement de plateforme",
            "description": "Implémenter des plateformes infonuagiques avec infrastructure-as-code, contrôle de version et promotion d'environnement."
          },
          {
            "title": "Gouvernance, qualité et sécurité",
            "description": "Établir catalogage, traçabilité, surveillance de qualité et contrôles d'accès dès le premier jour."
          },
          {
            "title": "Surveillance, optimisation et mise à l'échelle",
            "description": "Observabilité des pipelines, optimisation des coûts et ajustement de performance à mesure que les volumes croissent."
          }
        ]
      },
      "industryApplications": {
        "title": "Plateformes de données pour industries réglementées",
        "description": "Architectures de données conçues pour les exigences de conformité, fiabilité et échelle des secteurs réglementés.",
        "industries": [
          {
            "name": "Services financiers",
            "icon": "bi-bank",
            "description": "Agrégation de données de risque, rapports réglementaires (BCBS 239) et plateformes client 360 bâties pour la banque canadienne.",
            "useCases": [
              "Rapports réglementaires et traçabilité",
              "Données client 360 et prochaine meilleure action",
              "Lacs de données transactionnels pour l'analyse",
              "Agrégation de données de risque (BCBS 239)"
            ]
          },
          {
            "name": "Santé",
            "icon": "bi-heart-pulse",
            "description": "Plateformes de données cliniques alignées à la LPRPS, soutenant la santé publique et la recherche.",
            "useCases": [
              "Intégration et normalisation DSE/DME",
              "Analyses de santé populationnelle",
              "Plateformes de données pour recherche clinique",
              "Pipelines de données HL7/FHIR"
            ]
          },
          {
            "name": "Gouvernement et secteur public",
            "icon": "bi-building",
            "description": "Plateformes de partage de données interministériel et infrastructure de données ouvertes.",
            "useCases": [
              "Partage de données entre ministères",
              "Plateformes de données ouvertes et API",
              "Analyses de performance de programmes",
              "Intégration de données citoyennes"
            ]
          }
        ]
      },
      "technologies": {
        "title": "Technologies et plateformes",
        "description": "Nous exploitons la pile de données moderne et les outils natifs infonuagiques éprouvés à l'échelle entreprise.",
        "items": [
          "SQL, Python, Spark, Scala",
          "Snowflake, BigQuery, Redshift, Databricks",
          "AWS Glue, Azure Data Factory, GCP Dataflow",
          "Airflow, Prefect, Dagster, dbt",
          "Kafka, Kinesis, Flink, Spark Streaming",
          "Terraform, Docker, Kubernetes"
        ]
      },
      "businessImpact": {
        "title": "Impact d'affaires",
        "description": "Nos solutions de données sont conçues pour offrir des résultats transformateurs et mesurables.",
        "items": [
          "Accès plus rapide à des données fiables pour chaque équipe",
          "Prise de décision et précision des rapports améliorées",
          "Infrastructure évolutive pour la croissance et nouveaux cas d'usage",
          "Réduction des silos de données et inefficacités opérationnelles",
          "Posture de gouvernance, sécurité et conformité solide",
          "Fondation pour des initiatives IA et ML réussies"
        ]
      },
      "differentiators": {
        "title": "Pourquoi Gamma Neutral Consulting pour l'ingénierie de données",
        "points": [
          {
            "title": "Une architecture durable",
            "icon": "bi-bricks",
            "description": "Nous concevons des plateformes de données qui évoluent, architectures modulaires natives infonuagiques qui accommodent nouvelles sources, volumes et cas d'usage sans reconstruction."
          },
          {
            "title": "Gouvernance intégrée, pas ajoutée",
            "icon": "bi-shield-check",
            "description": "Traçabilité, catalogage, qualité et contrôles d'accès font partie des fondations, pas d'une phase 2 après coup."
          },
          {
            "title": "La fiabilité comme discipline",
            "icon": "bi-activity",
            "description": "Observabilité des pipelines, surveillance SLA et récupération automatisée sont standards dans chaque plateforme que nous construisons."
          },
          {
            "title": "Éprouvé en industries réglementées",
            "icon": "bi-award",
            "description": "Expérience approfondie avec BCBS 239, LPRPS, LPRPDE, BSIF et les exigences d'audit qui façonnent l'ingénierie de données canadienne."
          }
        ]
      },
      "closing": {
        "title": "Prêt à bâtir une plateforme de données moderne qui évolue avec votre entreprise ?",
        "subtitle": "Concevons une architecture de données qui transforme vos données en actif stratégique."
      }
    },
    "cloud-strategy-engineering": {
      "name": "Stratégie et ingénierie infonuagique",
      "icon": "bi-cloud",
      "hero": {
        "tagline": "Natif infonuagique, prêt pour FinOps",
        "headline": "Faites évoluer l'infrastructure avec discipline de performance, sécurité et coûts",
        "subheadline": "De l'architecture multi-nuages à la modernisation d'applications, nous aidons les organisations canadiennes à adopter le nuage stratégiquement, alignées aux lignes directrices BSIF B-10, à la LPRPS et aux politiques cloud-first gouvernementales.",
        "ctaPrimary": "Planifier votre parcours infonuagique",
        "ctaSecondary": "Voir notre méthodologie",
        "stats": []
      },
      "challenge": {
        "title": "Les promesses infonuagiques sont faciles. La réalité est difficile.",
        "description": "L'adoption infonuagique devrait livrer agilité, évolutivité et efficacité, pourtant, beaucoup d'organisations canadiennes se retrouvent avec des coûts incontrôlés, des préoccupations de sécurité et des charges de travail à moitié migrées qui fonctionnent moins bien qu'avant.",
        "painPoints": [
          "Les factures infonuagiques croissent plus vite que les affaires, aucune discipline FinOps pour les maîtriser",
          "Les migrations lift-and-shift préservent les problèmes hérités dans une infrastructure plus coûteuse",
          "Le Shadow IT émerge quand les développeurs ne peuvent obtenir un provisionnement infonuagique rapide et sécurisé",
          "Les exigences BSIF B-10 et de résidence de données n'ont pas été pleinement considérées au départ",
          "Sans IaC ni CI/CD, les environnements dérivent et les déploiements deviennent des événements risqués"
        ]
      },
      "howWeDeliver": {
        "title": "Comment nous livrons les solutions infonuagiques",
        "description": "Nous aidons les organisations à adopter et à faire évoluer les technologies infonuagiques en mettant l'accent sur performance, sécurité et efficacité des coûts.",
        "items": [
          "Évaluer l'infrastructure actuelle et définir une stratégie infonuagique",
          "Concevoir des architectures évolutives et natives infonuagiques",
          "Migrer applications et charges de travail avec un minimum de perturbations",
          "Implémenter DevOps et automatisation pour une livraison plus rapide",
          "Optimiser continuellement performance, fiabilité et coûts",
          "Établir des pratiques FinOps pour aligner les dépenses avec la valeur"
        ]
      },
      "capabilities": {
        "title": "Capacités infonuagiques de bout en bout",
        "groups": [
          {
            "name": "Architecture et migration",
            "icon": "bi-diagram-3",
            "items": [
              "Stratégie et architecture cible",
              "Zones d'atterrissage et conception d'organisation",
              "Migration 6R (rehost, replatform, refactor, etc.)",
              "Modernisation d'applications",
              "Conception multi-nuages et hybride"
            ]
          },
          {
            "name": "DevOps et automatisation",
            "icon": "bi-gear-wide-connected",
            "items": [
              "Infrastructure as Code (Terraform, Pulumi)",
              "Conception de pipelines CI/CD",
              "Kubernetes et conteneurisation",
              "GitOps et livraison progressive",
              "Plateformes internes de développeurs"
            ]
          },
          {
            "name": "Sécurité et FinOps",
            "icon": "bi-shield-lock",
            "items": [
              "Gestion de posture de sécurité infonuagique",
              "Architecture réseau zéro confiance",
              "Gestion des identités et accès",
              "Visibilité et optimisation des coûts",
              "Garde-fous de politique et conformité automatisés"
            ]
          }
        ]
      },
      "keyUseCases": {
        "title": "Cas d'usage clés",
        "description": "Nous permettons la transformation infonuagique pour vos besoins critiques :",
        "items": [
          "Migrer les systèmes hérités vers des plateformes infonuagiques modernes",
          "Construire des applications et API évolutives et résilientes",
          "Accélérer la livraison logicielle avec des pipelines CI/CD",
          "Soutenir les plateformes de données et d'IA avec une infrastructure infonuagique",
          "Améliorer la reprise après sinistre et la continuité des affaires",
          "Optimiser l'utilisation du nuage et réduire les coûts opérationnels"
        ]
      },
      "ourApproach": {
        "title": "Notre approche",
        "description": "Nous soutenons tout le cycle de vie infonuagique, de la stratégie aux opérations.",
        "items": [
          {
            "title": "Stratégie et feuille de route infonuagique",
            "description": "Évaluer l'état actuel, définir les résultats cibles et bâtir une feuille de route de migration par phases liée à la valeur d'affaires."
          },
          {
            "title": "Conception d'architecture et choix de plateforme",
            "description": "Concevoir des zones d'atterrissage, choisir le nuage approprié et définir des architectures de référence pour vos charges de travail."
          },
          {
            "title": "Migration et modernisation",
            "description": "Exécuter la stratégie 6R, rehost ce qui est correct, refactor ce qui importe, retirer ce qui est obsolète."
          },
          {
            "title": "Activation DevOps et automatisation (IaC)",
            "description": "Bâtir des pipelines CI/CD, de l'Infrastructure as Code et de l'automatisation qui rendent les déploiements sûrs et routiniers."
          },
          {
            "title": "Sécurité, conformité et gouvernance",
            "description": "Implémenter des garde-fous, de la gestion d'identité et application automatisée de politiques alignées à la réglementation canadienne."
          },
          {
            "title": "Surveillance, optimisation et FinOps",
            "description": "Établir visibilité des coûts, rightsizing et pratiques d'observabilité qui gardent le nuage efficace à grande échelle."
          }
        ]
      },
      "industryApplications": {
        "title": "Infonuagique pour industries réglementées",
        "description": "Architectures infonuagiques conformes et sécurisées pour les secteurs où la résidence de données et les pistes d'audit sont non négociables.",
        "industries": [
          {
            "name": "Services financiers",
            "icon": "bi-bank",
            "description": "Architectures infonuagiques conformes BSIF B-10 pour les institutions financières sous réglementation fédérale.",
            "useCases": [
              "Architectures conformes BSIF B-10",
              "Contrôles de résidence et souveraineté des données",
              "Évaluations de risque infonuagique et ÉMR",
              "Gestion de risque des tiers"
            ]
          },
          {
            "name": "Santé",
            "icon": "bi-heart-pulse",
            "description": "Infrastructure infonuagique conforme LPRPS avec contrôles de résidence et chiffrement.",
            "useCases": [
              "Architectures infonuagiques conformes LPRPS",
              "Résidence des données canadiennes (ca-central-1)",
              "Chiffrement RSP et gestion de clés",
              "Modernisation de systèmes cliniques"
            ]
          },
          {
            "name": "Gouvernement et secteur public",
            "icon": "bi-building",
            "description": "Aligné à la stratégie cloud-first du gouvernement du Canada et aux exigences Protégé B/C.",
            "useCases": [
              "Alignement à la stratégie cloud-first GC",
              "Conception de charges Protégé B/C",
              "Contrôles de sécurité ITSG-33",
              "Intégration avec Services partagés Canada"
            ]
          }
        ]
      },
      "technologies": {
        "title": "Technologies et plateformes",
        "description": "Nous exploitons les principaux écosystèmes infonuagiques et DevOps avec une expertise approfondie chez tous les grands fournisseurs.",
        "items": [
          "AWS, Azure, GCP (multi-nuages et hybride)",
          "Kubernetes, Docker, frameworks serverless",
          "Terraform, Pulumi, CloudFormation",
          "GitHub Actions, GitLab CI, Jenkins, ArgoCD",
          "Datadog, New Relic, Prometheus, Grafana",
          "HashiCorp Vault, AWS IAM, Azure AD"
        ]
      },
      "businessImpact": {
        "title": "Impact d'affaires",
        "description": "Nos solutions infonuagiques sont conçues pour offrir une transformation d'affaires durable.",
        "items": [
          "Agilité accrue et délai de mise en marché plus rapide",
          "Infrastructure évolutive et résiliente",
          "Coûts d'infrastructure et opérationnels réduits (typiquement 30-50 %)",
          "Sécurité et conformité réglementaire renforcées",
          "Base solide pour les initiatives de données et IA",
          "Équipes d'ingénierie autonomisées avec plateformes en libre-service"
        ]
      },
      "differentiators": {
        "title": "Pourquoi Gamma Neutral Consulting pour l'infonuagique",
        "points": [
          {
            "title": "Expertise en conformité canadienne",
            "icon": "bi-maple-leaf",
            "description": "Familiarité approfondie avec BSIF B-10, LPRPS, LPRPDE, politique infonuagique GC et le paysage réglementaire canadien."
          },
          {
            "title": "FinOps dès le premier jour",
            "icon": "bi-graph-down",
            "description": "Discipline de coûts intégrée aux décisions d'architecture, pas un projet de nettoyage après que les factures vous choquent."
          },
          {
            "title": "Réalité multi-nuages",
            "icon": "bi-clouds",
            "description": "Nous travaillons à travers AWS, Azure et GCP selon ce qui convient à vos charges, pas par allégeance à un fournisseur."
          },
          {
            "title": "Mentalité d'ingénierie de plateforme",
            "icon": "bi-box-seam",
            "description": "Nous construisons des plateformes internes qui rendent le libre-service infonuagique sûr, autonomisant les développeurs tout en maintenant les garde-fous."
          }
        ]
      },
      "closing": {
        "title": "Prêt à moderniser votre infrastructure et accélérer votre parcours infonuagique ?",
        "subtitle": "Concevons une stratégie infonuagique adaptée à vos objectifs d'affaires et votre environnement réglementaire."
      }
    },
    "cybersecurity": {
      "name": "Cybersécurité",
      "icon": "bi-shield-check",
      "hero": {
        "tagline": "Sécurité basée sur le risque, prête pour la conformité",
        "headline": "Protégez votre entreprise contre les cybermenaces évolutives",
        "subheadline": "Nous concevons et déployons des programmes de sécurité de niveau entreprise pour les organisations canadiennes en services financiers, santé et secteur public, alignés aux cadres BSIF, LPRPDE, LPRPS, SOC 2 et NIST.",
        "ctaPrimary": "Évaluer votre posture de sécurité",
        "ctaSecondary": "Voir notre méthodologie",
        "stats": []
      },
      "challenge": {
        "title": "Les cybermenaces dépassent les défenses traditionnelles",
        "description": "Les organisations canadiennes font face à rançongiciels, attaques de chaîne d'approvisionnement et menaces internes chaque semaine, pendant que les régulateurs exigent contrôles renforcés et notification de violation plus rapide. Les défenses périmétriques traditionnelles ne suffisent plus.",
        "painPoints": [
          "Rançongiciels et attaques de chaîne d'approvisionnement ciblent sans relâche les PME, la santé et les municipalités canadiennes",
          "L'expansion infonuagique élargit la surface d'attaque plus vite que les équipes de sécurité peuvent suivre",
          "BSIF, LPRPDE, LPRPS, plus les lignes directrices sectorielles, créent des obligations de conformité qui se chevauchent",
          "Conseils et direction exigent une quantification du risque cyber que la plupart des équipes ne peuvent fournir",
          "Les plans de réponse aux incidents existent sur papier mais s'effondrent en situations réelles"
        ]
      },
      "howWeDeliver": {
        "title": "Comment nous sécurisons votre organisation",
        "description": "Nous adoptons une approche proactive et basée sur le risque, protégeant vos systèmes, données et opérations contre les menaces évolutives.",
        "items": [
          "Évaluer votre posture de sécurité actuelle et identifier les vulnérabilités",
          "Concevoir et déployer des architectures de sécurité de niveau entreprise",
          "Déployer des capacités avancées de détection et réponse aux menaces",
          "Établir des processus continus de surveillance et réponse aux incidents",
          "Assurer la conformité aux normes et réglementations de l'industrie",
          "Bâtir la sensibilisation par formation et exercices théoriques"
        ]
      },
      "capabilities": {
        "title": "Capacités de sécurité complètes",
        "groups": [
          {
            "name": "Évaluation et architecture",
            "icon": "bi-clipboard-check",
            "items": [
              "Évaluations de posture de sécurité",
              "Évaluations de menaces et risques (ÉMR)",
              "Conception d'architecture zéro confiance",
              "Architecture de sécurité infonuagique",
              "Évaluations de risque des tiers"
            ]
          },
          {
            "name": "Détection et réponse",
            "icon": "bi-radar",
            "items": [
              "Implémentation SIEM/SOAR",
              "Détection et réponse gérées (MDR)",
              "Planification de réponse aux incidents",
              "Chasse aux menaces et intégration de renseignements",
              "Préparation à l'investigation numérique"
            ]
          },
          {
            "name": "Identité, gouvernance et conformité",
            "icon": "bi-shield-lock",
            "items": [
              "Gestion des identités et accès (IAM)",
              "Gestion des accès privilégiés (PAM)",
              "Alignement ISO 27001, SOC 2, NIST CSF",
              "Programmes de conformité LPRPDE/LPRPS",
              "Formation de sensibilisation à la sécurité"
            ]
          }
        ]
      },
      "keyUseCases": {
        "title": "Cas d'usage clés",
        "description": "Nous aidons les organisations à renforcer la sécurité dans des domaines critiques :",
        "items": [
          "Détecter et répondre aux cybermenaces en temps réel",
          "Sécuriser les environnements et applications infonuagiques",
          "Protéger les données sensibles et informations clients",
          "Atteindre et maintenir la conformité réglementaire",
          "Réduire le risque de violations, d'arrêts et pertes financières",
          "Améliorer la visibilité de sécurité sur systèmes et réseaux"
        ]
      },
      "ourApproach": {
        "title": "Notre approche",
        "description": "Nous couvrons tout le cycle de vie de la cybersécurité, de l'évaluation à l'amélioration continue.",
        "items": [
          {
            "title": "Évaluation et analyse des risques",
            "description": "Évaluation de l'état actuel contre des cadres comme NIST CSF, ISO 27001 ou CIS Controls, avec quantification du risque pour le conseil."
          },
          {
            "title": "Architecture de sécurité et implémentation",
            "description": "Concevoir et déployer des contrôles techniques et administratifs alignés à votre tolérance au risque et obligations réglementaires."
          },
          {
            "title": "Détection des menaces et réponse aux incidents",
            "description": "Mettre en place des capacités SIEM/SOAR, définir des runbooks et mener des exercices théoriques afin que votre équipe soit prête."
          },
          {
            "title": "Gestion des identités et accès (IAM)",
            "description": "Implémenter les principes zéro confiance : accès à moindre privilège, MFA partout, PAM pour admins et gouvernance du cycle de vie."
          },
          {
            "title": "Conformité, gouvernance et gestion des risques",
            "description": "Bâtir des programmes prêts pour audit couvrant LPRPDE, LPRPS, BSIF, SOC 2 et obligations sectorielles spécifiques."
          },
          {
            "title": "Surveillance continue et amélioration",
            "description": "Métriques, tests d'intrusion, intégration de renseignements sur les menaces et durcissement itératif, la sécurité n'est pas un projet."
          }
        ]
      },
      "industryApplications": {
        "title": "Cybersécurité pour secteurs réglementés",
        "description": "Programmes de sécurité conçus pour les réalités de conformité et opérationnelles des industries réglementées canadiennes.",
        "industries": [
          {
            "name": "Services financiers",
            "icon": "bi-bank",
            "description": "Programmes conformes à la ligne directrice BSIF B-13 sur la cybersécurité, résilience opérationnelle et risque des tiers.",
            "useCases": [
              "Alignement BSIF B-13 cyber-risque",
              "Cadres de résilience opérationnelle",
              "Gestion de risque des tiers",
              "Intégration détection fraude et LCBA"
            ]
          },
          {
            "name": "Santé",
            "icon": "bi-heart-pulse",
            "description": "Programmes de sécurité conformes LPRPS protégeant données cliniques et dispositifs médicaux.",
            "useCases": [
              "Programmes de conformité LPRPS",
              "Sécurité des dispositifs médicaux (IoMT)",
              "Protection des systèmes cliniques",
              "Préparation aux rançongiciels"
            ]
          },
          {
            "name": "Gouvernement et secteur public",
            "icon": "bi-building",
            "description": "Contrôles de sécurité alignés ITSG-33 pour classifications Protégé A/B/C.",
            "useCases": [
              "Implémentation des contrôles ITSG-33",
              "Sécurité des charges Protégé B/C",
              "Protection des données citoyennes",
              "Sécurité de la chaîne d'approvisionnement"
            ]
          }
        ]
      },
      "technologies": {
        "title": "Technologies et cadres",
        "description": "Nous exploitons outils de sécurité modernes et cadres reconnus alignés aux exigences réglementaires canadiennes.",
        "items": [
          "Plateformes SIEM (Splunk, Sentinel, Chronicle)",
          "Sécurité infonuagique (AWS Security Hub, Azure Defender, GCP SCC)",
          "IAM et PAM (Okta, CyberArk, BeyondTrust)",
          "Sécurité points terminaux et réseau (CrowdStrike, Palo Alto)",
          "Gestion de vulnérabilités (Tenable, Qualys)",
          "Cadres : ISO 27001, NIST CSF, SOC 2, CIS, ITSG-33"
        ]
      },
      "businessImpact": {
        "title": "Impact d'affaires",
        "description": "Nos solutions de cybersécurité sont conçues pour livrer une réduction de risque mesurable.",
        "items": [
          "Risque réduit de cyberattaques et violations de données",
          "Protection renforcée des actifs critiques et données",
          "Meilleure conformité et préparation aux audits",
          "Confiance client accrue et réputation de marque améliorée",
          "Opérations d'affaires résilientes et sécurisées",
          "Récupération plus rapide lors d'incidents"
        ]
      },
      "differentiators": {
        "title": "Pourquoi Gamma Neutral Consulting pour la cybersécurité",
        "points": [
          {
            "title": "Basé sur le risque, pas les cases à cocher",
            "icon": "bi-graph-up",
            "description": "Nous commençons par le risque d'affaires, puis concevons des contrôles proportionnels. Toutes les organisations n'ont pas besoin du même programme de sécurité."
          },
          {
            "title": "Profondeur réglementaire canadienne",
            "icon": "bi-maple-leaf",
            "description": "BSIF B-13, LPRPDE, LPRPS, ITSG-33, nous naviguons le paysage de conformité canadien que vos auditeurs et régulateurs évaluent vraiment."
          },
          {
            "title": "Ingénierie + sécurité",
            "icon": "bi-shield-shaded",
            "description": "Nous apportons la discipline d'ingénierie logicielle à la sécurité : IaC pour les contrôles, conformité automatisée et pratiques DevSecOps."
          },
          {
            "title": "Communication de risque prête pour le conseil",
            "icon": "bi-file-bar-graph",
            "description": "Nous traduisons le risque technique en langage que les dirigeants et conseils peuvent actionner, pas de peur, juste des compromis clairs."
          }
        ]
      },
      "closing": {
        "title": "Prêt à renforcer votre posture de sécurité et protéger votre entreprise ?",
        "subtitle": "Bâtissons une stratégie de cybersécurité adaptée à vos risques, réglementations et objectifs."
      }
    },
    "business-intelligence": {
      "name": "Intelligence d'affaires",
      "icon": "bi-bar-chart",
      "hero": {
        "tagline": "Des tableaux de bord réellement utilisés",
        "headline": "Transformez les données en décisions que vos équipes actionneront",
        "subheadline": "Nous concevons des solutions BI qui répondent aux questions que votre équipe pose réellement, tableaux de bord exécutifs, analytique libre-service et reporting intégré qui génèrent des résultats mesurables en finance, opérations et stratégie.",
        "ctaPrimary": "Bâtir votre stratégie BI",
        "ctaSecondary": "Voir notre approche",
        "stats": []
      },
      "challenge": {
        "title": "Des tableaux de bord que personne n'ouvre, des rapports auxquels personne ne se fie",
        "description": "La plupart des organisations ont beaucoup de tableaux de bord. Ce qui manque : des tableaux de bord qui répondent aux bonnes questions, bâtis sur des données fiables, livrés où les décisions se prennent vraiment.",
        "painPoints": [
          "Les dirigeants attendent des jours des rapports qui devraient être en temps réel",
          "Différents tableaux de bord affichent différents chiffres pour le même KPI",
          "Les analystes passent 80 % de leur temps à traiter les données, 20 % à analyser",
          "Les promesses de BI libre-service échouent à cause de données sous-jacentes peu fiables",
          "Les rapports restent inutilisés parce qu'ils ne font pas surgir les prochaines actions"
        ]
      },
      "howWeDeliver": {
        "title": "Comment nous livrons les solutions BI",
        "description": "Nous aidons les organisations à transformer des données brutes en insights actionnables qui guident des décisions intelligentes et résultats mesurables.",
        "items": [
          "Évaluer les objectifs d'affaires et identifier les indicateurs clés",
          "Concevoir et déployer des tableaux de bord interactifs et cadres de reporting",
          "Intégrer les données de sources multiples pour une vue unifiée",
          "Automatiser le reporting et suivi des KPI pour visibilité temps réel",
          "Permettre l'analyse prédictive et par scénarios pour la planification",
          "Favoriser l'adoption par formation, accompagnement et itération"
        ]
      },
      "capabilities": {
        "title": "Capacités BI modernes",
        "groups": [
          {
            "name": "Conception de tableaux de bord",
            "icon": "bi-clipboard-data",
            "items": [
              "Tableaux de bord KPI exécutifs",
              "Tableaux opérationnels et tactiques",
              "Reporting réglementaire et conformité",
              "Expériences BI adaptées aux mobiles",
              "Analytique intégrée dans les produits"
            ]
          },
          {
            "name": "Couche sémantique et modélisation",
            "icon": "bi-diagram-3",
            "items": [
              "Définitions de métriques et catalogues KPI",
              "Modélisation dimensionnelle (étoile/flocon)",
              "Couches sémantiques (dbt metrics, LookML)",
              "Jeux de données certifiés et gouvernance",
              "Sécurité au niveau des lignes et colonnes"
            ]
          },
          {
            "name": "Analytique avancée",
            "icon": "bi-graph-up-arrow",
            "items": [
              "Prévisions et scénarios what-if",
              "Analyse de cohortes et d'entonnoirs",
              "Analyse du comportement client",
              "Cadres de tests A/B",
              "Alertes et détection d'anomalies"
            ]
          }
        ]
      },
      "keyUseCases": {
        "title": "Cas d'usage clés",
        "description": "Nous permettons aux entreprises d'agir rapidement sur les insights :",
        "items": [
          "Suivre les ventes, opérations et performance financière en temps réel",
          "Suivre les KPI et configurer des alertes pour seuils critiques",
          "Générer automatiquement des rapports stratégiques pour la direction",
          "Analyser le comportement et tendances des clients",
          "Évaluer la performance des campagnes marketing",
          "Soutenir la prise de décision avec analyse prédictive"
        ]
      },
      "ourApproach": {
        "title": "Notre approche",
        "description": "Des données aux insights, nous gérons tout le cycle de vie BI avec les résultats d'affaires au premier plan.",
        "items": [
          {
            "title": "Recueil des besoins et définition des KPI",
            "description": "Atelier sur les décisions à soutenir, définir la propriété des métriques et établir un catalogue KPI gouverné."
          },
          {
            "title": "Intégration et transformation des données",
            "description": "Connecter les systèmes sources, bâtir des modèles sémantiques et créer des jeux de données certifiés fiables."
          },
          {
            "title": "Conception de tableaux de bord et rapports",
            "description": "Tableaux de bord conçus par le design qui font surgir les insights visuellement, avec appels à l'action clairs et drill-downs."
          },
          {
            "title": "Automatisation et planification",
            "description": "Automatiser les rafraîchissements de données, distribution de rapports et alertes afin que les insights arrivent à temps."
          },
          {
            "title": "Formation et adoption",
            "description": "Accompagner analystes et utilisateurs d'affaires par formation, heures de bureau et documentation, l'adoption est un programme, pas un événement."
          },
          {
            "title": "Amélioration continue",
            "description": "Analytique d'utilisation, boucles de rétroaction et améliorations itératives basées sur ce que les équipes utilisent vraiment."
          }
        ]
      },
      "industryApplications": {
        "title": "BI à travers les industries réglementées",
        "description": "Solutions BI conçues pour la rigueur de reporting et exigences d'audit des secteurs réglementés canadiens.",
        "industries": [
          {
            "name": "Services financiers",
            "icon": "bi-bank",
            "description": "Tableaux de bord exécutifs, reporting réglementaire et analytique de risque alignés aux exigences BSIF.",
            "useCases": [
              "Tableaux de bord équilibrés exécutifs",
              "Automatisation des rapports réglementaires BSIF",
              "Analytique de performance par succursale et canal",
              "Client 360 et tableaux de bord valeur à vie"
            ]
          },
          {
            "name": "Santé",
            "icon": "bi-heart-pulse",
            "description": "Tableaux de bord cliniques, analytique opérationnelle et reporting d'amélioration de qualité.",
            "useCases": [
              "Indicateurs de qualité clinique",
              "Tableaux de bord opérationnels hospitaliers",
              "Analytique temps d'attente et capacité",
              "Reporting de santé populationnelle"
            ]
          },
          {
            "name": "Gouvernement et secteur public",
            "icon": "bi-building",
            "description": "Tableaux de bord de performance des services publics et reporting de transparence.",
            "useCases": [
              "Mesure de performance des programmes",
              "Tableaux de bord de prestation de services",
              "Données ouvertes et reporting de transparence",
              "Analytique budgétaire et dépenses"
            ]
          }
        ]
      },
      "technologies": {
        "title": "Technologies et plateformes",
        "description": "Nous exploitons des outils et plateformes BI modernes, adaptés aux compétences de votre équipe et investissements existants.",
        "items": [
          "Power BI, Tableau, Looker, Qlik Sense",
          "dbt, Cube.js, Metabase, Superset",
          "SQL, Python, R pour analytique avancée",
          "Snowflake, BigQuery, Databricks SQL",
          "Google Analytics 4, Amplitude, Mixpanel",
          "Pipelines de reporting automatisés"
        ]
      },
      "businessImpact": {
        "title": "Impact d'affaires",
        "description": "Nos solutions BI livrent une transformation mesurable.",
        "items": [
          "Accès plus rapide aux insights actionnables (heures, pas jours)",
          "Prise de décision et planification stratégique améliorées",
          "Transparence accrue entre les départements",
          "Temps de reporting manuel réduit (souvent 50-80 %)",
          "Capacité accrue à repérer les tendances et saisir les opportunités",
          "Source unique de vérité à travers l'organisation"
        ]
      },
      "differentiators": {
        "title": "Pourquoi Gamma Neutral Consulting pour la BI",
        "points": [
          {
            "title": "Les affaires d'abord, les outils ensuite",
            "icon": "bi-bullseye",
            "description": "Nous commençons par les décisions à prendre, pas par les tableaux de bord à bâtir. Les outils suivent la stratégie."
          },
          {
            "title": "L'adoption comme discipline",
            "icon": "bi-people",
            "description": "Le succès BI se mesure par l'usage, pas la livraison. Nous intégrons formation, accompagnement et rétroaction dans chaque mandat."
          },
          {
            "title": "Expertise agnostique aux plateformes",
            "icon": "bi-tools",
            "description": "Expérience approfondie avec Power BI, Tableau, Looker et Qlik, nous recommandons ce qui convient à votre équipe."
          },
          {
            "title": "Fondations d'ingénierie de données",
            "icon": "bi-bricks",
            "description": "Nous bâtissons la BI sur une infrastructure de données fiable, car des tableaux de bord sur de mauvaises données sont pires que pas de tableaux."
          }
        ]
      },
      "closing": {
        "title": "Prêt à transformer vos données en insights qui génèrent des résultats ?",
        "subtitle": "Bâtissons une solution BI que votre équipe utilisera et à laquelle elle fera confiance."
      }
    },
    "big-data": {
      "name": "Plateforme de données et Big Data",
      "icon": "bi-hdd-stack",
      "hero": {
        "tagline": "Au-delà des bases de données traditionnelles",
        "headline": "Traitez des ensembles massifs de données avec vitesse et échelle",
        "subheadline": "Lorsque vos volumes de données dépassent les bases traditionnelles, il faut une architecture conçue pour l'échelle. Nous bâtissons des plateformes distribuées gérant des pétaoctets, des millions d'événements en streaming et alimentant les charges IA sans faillir.",
        "ctaPrimary": "Architecturer votre plateforme",
        "ctaSecondary": "Voir notre méthodologie",
        "stats": []
      },
      "challenge": {
        "title": "Vos données ont dépassé votre infrastructure",
        "description": "Les bases transactionnelles n'ont pas été conçues pour l'analyse à l'échelle du pétaoctet. Les entrepôts traditionnels peinent avec les données non structurées, les événements en streaming et les exigences de calcul des charges IA modernes.",
        "painPoints": [
          "Les requêtes analytiques sur les bases transactionnelles ralentissent les opérations",
          "Les travaux ETL par lots ne peuvent suivre le rythme d'arrivée des données",
          "Les données non structurées (documents, images, journaux) dorment dans du stockage bon marché",
          "Les initiatives IA et ML stagnent car les données d'entraînement sont partout mais nulle part",
          "Faire évoluer les entrepôts de données traditionnels devient rapidement coûteux"
        ]
      },
      "howWeDeliver": {
        "title": "Comment nous livrons les solutions Big Data",
        "description": "Nous aidons les organisations à traiter, stocker et analyser des ensembles massifs pour révéler des insights et soutenir la prise de décision fondée sur les données.",
        "items": [
          "Concevoir et déployer des architectures de calcul distribué évolutives",
          "Intégrer et traiter des données structurées et non structurées à grande échelle",
          "Optimiser la performance pour traitement haute volumétrie, temps réel et par lots",
          "Bâtir des lacs de données modernes et plateformes prêtes pour l'analyse",
          "Activer l'IA et l'analyse avancée sur des ensembles massifs",
          "Établir gouvernance et traçabilité pour les données réglementées"
        ]
      },
      "capabilities": {
        "title": "Capacités de plateforme Big Data",
        "groups": [
          {
            "name": "Stockage et calcul distribués",
            "icon": "bi-hdd-stack",
            "items": [
              "Lacs de données (S3, ADLS, GCS)",
              "Architecture lakehouse (Delta, Iceberg, Hudi)",
              "Traitement distribué (Spark, Flink)",
              "Moteurs de requête (Presto, Trino, Athena)",
              "Formats colonnaires (Parquet, ORC)"
            ]
          },
          {
            "name": "Streaming et temps réel",
            "icon": "bi-broadcast",
            "items": [
              "Streaming d'événements (Kafka, Kinesis, Pulsar)",
              "Traitement de flux (Flink, Spark Streaming)",
              "CDC et flux de changements",
              "Analytique temps réel (Druid, Pinot)",
              "Service de données à faible latence"
            ]
          },
          {
            "name": "Analytique et ML à grande échelle",
            "icon": "bi-cpu",
            "items": [
              "Entraînement ML distribué (Spark MLlib, Ray)",
              "Magasins de caractéristiques pour ML en production",
              "Bases vectorielles pour charges IA générative",
              "Analyse de graphes à grande échelle",
              "Analytique ad hoc à l'échelle pétaoctet"
            ]
          }
        ]
      },
      "keyUseCases": {
        "title": "Cas d'usage clés",
        "description": "Nos solutions Big Data créent de la valeur dans toutes les industries :",
        "items": [
          "Analyse en temps réel pour efficacité opérationnelle",
          "Analyse du comportement et tendances clients",
          "Maintenance prédictive et surveillance de données IoT",
          "Détection de fraude et analyse de risque",
          "Optimisation marketing par analyse à grande échelle",
          "Soutien aux initiatives IA et ML avec ensembles volumineux"
        ]
      },
      "ourApproach": {
        "title": "Notre approche",
        "description": "Nous gérons tout le cycle de vie des projets Big Data, de l'architecture aux opérations.",
        "items": [
          {
            "title": "Recueil des besoins et planification",
            "description": "Quantifier volumes, vélocité et variété des données, concevoir une plateforme gérant la charge actuelle et la croissance future."
          },
          {
            "title": "Ingestion et intégration",
            "description": "Bâtir des pipelines évolutifs par lots et streaming reliant les systèmes sources à la plateforme."
          },
          {
            "title": "Traitement distribué",
            "description": "Implémenter Spark, Flink ou traitement serverless adapté à vos patrons de charge et compétences d'équipe."
          },
          {
            "title": "Conception de lac et entrepôt",
            "description": "Concevoir l'architecture lakehouse avec partitionnement, formats et catalogue appropriés, bâtie pour requêter efficacement."
          },
          {
            "title": "Optimisation et évolutivité",
            "description": "Ajuster pour coût et performance ; établir observabilité et auto-scaling pour charges élastiques."
          },
          {
            "title": "Gouvernance, sécurité et conformité",
            "description": "Implémenter catalogage, contrôles d'accès granulaires et journalisation d'audit pour données réglementées à grande échelle."
          }
        ]
      },
      "industryApplications": {
        "title": "Big Data à travers les industries",
        "description": "Plateformes de données à grande échelle éprouvées dans les environnements réglementés les plus exigeants du Canada.",
        "industries": [
          {
            "name": "Services financiers",
            "icon": "bi-bank",
            "description": "Analytique transactionnelle, calcul de risque et détection de fraude à l'échelle que la banque canadienne exige.",
            "useCases": [
              "Analytique transactionnelle temps réel",
              "Calcul de risque et tests de stress",
              "Analyse historique de patrons de fraude",
              "Traitement de données de marché"
            ]
          },
          {
            "name": "Santé",
            "icon": "bi-heart-pulse",
            "description": "Génomique, imagerie et plateformes de données populationnelles pour la recherche et les opérations cliniques.",
            "useCases": [
              "Pipelines de génomique et séquençage",
              "Archives d'imagerie médicale (PACS)",
              "Lacs de données de santé populationnelle",
              "Génération de preuves concrètes"
            ]
          },
          {
            "name": "Gouvernement et secteur public",
            "icon": "bi-building",
            "description": "Plateformes de données de recensement, statistiques et données ouvertes servant des millions de requêtes.",
            "useCases": [
              "Plateformes de données de recensement",
              "Infrastructure de données ouvertes",
              "Partage de données inter-agences",
              "Analytique au niveau programme à grande échelle"
            ]
          }
        ]
      },
      "technologies": {
        "title": "Technologies et plateformes",
        "description": "Nous exploitons les principaux outils et cadres Big Data, privilégiant les standards ouverts et évitant le verrouillage.",
        "items": [
          "Apache Spark, Flink, Hadoop, Beam",
          "Delta Lake, Apache Iceberg, Hudi",
          "Kafka, Kinesis, Pulsar, Pub/Sub",
          "Trino, Presto, Athena, Dremio",
          "Databricks, EMR, Dataproc, HDInsight",
          "Druid, Pinot, ClickHouse"
        ]
      },
      "businessImpact": {
        "title": "Impact d'affaires",
        "description": "Nos solutions Big Data livrent échelle, performance et flexibilité.",
        "items": [
          "Traitement et analyse plus rapides d'ensembles massifs",
          "Prise de décision opérationnelle et d'affaires améliorée",
          "Infrastructure évolutive pour volumes croissants",
          "Soutien pour analytique avancée et initiatives IA/ML",
          "Gouvernance et fiabilité des données solides",
          "Coût total de possession inférieur aux entrepôts traditionnels à grande échelle"
        ]
      },
      "differentiators": {
        "title": "Pourquoi Gamma Neutral Consulting pour le Big Data",
        "points": [
          {
            "title": "Standards ouverts d'abord",
            "icon": "bi-unlock",
            "description": "Nous bâtissons sur formats ouverts (Parquet, Iceberg, Delta) et moteurs ouverts (Spark, Trino), évitant le verrouillage fournisseur qui tue l'agilité à long terme."
          },
          {
            "title": "Architecture soucieuse des coûts",
            "icon": "bi-calculator",
            "description": "Big data n'égale pas grosses factures. Nous concevons pour séparation stockage/calcul, tiering intelligent et infrastructure adaptée aux charges."
          },
          {
            "title": "Opérations de production",
            "icon": "bi-activity",
            "description": "Nous ne nous arrêtons pas à l'architecture, nous implémentons observabilité, auto-scaling et runbooks opérationnels pour systèmes de production fiables."
          },
          {
            "title": "Fondations prêtes pour l'IA",
            "icon": "bi-cpu-fill",
            "description": "Nos plateformes sont conçues avec les charges IA/ML en tête : magasins de caractéristiques, bases vectorielles et infrastructure d'entraînement distribué."
          }
        ]
      },
      "closing": {
        "title": "Prêt à révéler les insights de vos ensembles massifs ?",
        "subtitle": "Concevons une solution Big Data qui évolue avec les besoins de votre entreprise, et votre budget."
      }
    }
  }
}

function resolveLocale(locale: string | undefined): 'en' | 'fr' {
  return locale === 'fr' ? 'fr' : 'en'
}

export function getStaticServices(locale?: string): StaticServiceSummary[] {
  return STATIC_SERVICES[resolveLocale(locale)]
}

export function getStaticServiceDetail(slug: string, locale?: string): LegacyServiceDetail | null {
  const loc = resolveLocale(locale)
  return STATIC_SERVICE_DETAILS[loc][slug] || STATIC_SERVICE_DETAILS.en[slug] || null
}
