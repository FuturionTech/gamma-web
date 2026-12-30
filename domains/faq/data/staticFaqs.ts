export interface StaticFaqItem {
  id: string
  question: string
  answer: string
  category: string
  is_active: boolean
}

const STATIC_FAQS: Record<'en' | 'fr', StaticFaqItem[]> = {
  en: [
    {
      id: 'faq-services',
      question: 'What services does Gamma Neutral Consulting offer?',
      answer:
        'We offer focused consulting across Artificial Intelligence and Intelligent Systems, Data Engineering and Platforms, Cloud Strategy and Engineering, Cybersecurity, Business Intelligence, and Big Data architectures, taking projects from strategy through production.',
      category: 'Services',
      is_active: true,
    },
    {
      id: 'faq-industries',
      question: 'Which industries do you serve?',
      answer:
        'We focus on regulated, data-intensive sectors including Banks and Financial Services, Healthcare Services, Governments and Public Services, Education and Learning, Business Management, and Non-Profit organizations.',
      category: 'General',
      is_active: true,
    },
    {
      id: 'faq-start',
      question: 'How do we get started with Gamma Neutral Consulting?',
      answer:
        'Reach out through our contact form or email us at info@gammaneutral.com. We will schedule a focused discovery call to review your objectives, data landscape, and practical next steps with no obligation.',
      category: 'General',
      is_active: true,
    },
    {
      id: 'faq-cloud',
      question: 'Do you support cloud migration and data platform modernization?',
      answer:
        'Yes. We design and deliver cloud architectures across AWS, Microsoft Azure, and Google Cloud, covering migration planning, modern data warehouses and lakehouses, infrastructure as code, reliability, and cost optimization.',
      category: 'Services',
      is_active: true,
    },
    {
      id: 'faq-security',
      question: 'How do you handle data security and regulatory compliance?',
      answer:
        'Security and governance are built into every architecture from day one. We align designs with frameworks commonly required across Canada and internationally, including OSFI, PIPEDA, PHIPA, SOC 2, ISO 27001, GDPR, and HIPAA.',
      category: 'Security',
      is_active: true,
    },
    {
      id: 'faq-transfer',
      question: 'Will our internal team be able to maintain what you build?',
      answer:
        'Yes. Clear documentation, Architecture Decision Records, automated testing, and structured knowledge transfer sessions are standard deliverables so your team owns and extends every system with confidence.',
      category: 'Approach',
      is_active: true,
    },
    {
      id: 'faq-delivery',
      question: 'How are engagements structured?',
      answer:
        'We work through a structured five-step process: Discovery, Solution Design, Development, Deployment, and Support. You receive regular working demos so priorities can be validated and adjusted early.',
      category: 'Approach',
      is_active: true,
    },
    {
      id: 'faq-timelines',
      question: 'What does a typical project timeline look like?',
      answer:
        'Discovery assessments and architecture blueprints generally run 2 to 6 weeks. Production engineering engagements vary by scope and integration complexity, typically progressing in measurable multi-week milestones.',
      category: 'Approach',
      is_active: true,
    },
  ],
  fr: [
    {
      id: 'faq-services',
      question: 'Quels services offre Gamma Neutral Consulting ?',
      answer:
        'Nous offrons des services-conseils spécialisés en systèmes intelligents et IA, ingénierie et plateformes de données, stratégie et ingénierie infonuagique, cybersécurité, intelligence d\'affaires et mégadonnées, de la stratégie jusqu\'à la mise en production.',
      category: 'Services',
      is_active: true,
    },
    {
      id: 'faq-industries',
      question: 'Quels secteurs d\'activité accompagnez-vous ?',
      answer:
        'Nous intervenons principalement dans les secteurs réglementés et riches en données : banques et services financiers, santé, gouvernements et services publics, éducation et formation, gestion d\'entreprise et organismes sans but lucratif.',
      category: 'Général',
      is_active: true,
    },
    {
      id: 'faq-start',
      question: 'Comment démarrer une collaboration avec Gamma Neutral Consulting ?',
      answer:
        'Écrivez-nous via le formulaire de contact ou à info@gammaneutral.com. Nous planifierons un appel de découverte ciblé pour comprendre vos enjeux, votre environnement de données et les prochaines étapes concrètes, sans engagement.',
      category: 'Général',
      is_active: true,
    },
    {
      id: 'faq-cloud',
      question: 'Accompagnez-vous la migration infonuagique et la modernisation des données ?',
      answer:
        'Oui. Nous concevons et déployons des architectures sur AWS, Microsoft Azure et Google Cloud : planification de migration, entrepôts et lacs de données modernes, infrastructure en tant que code, fiabilité et optimisation des coûts.',
      category: 'Services',
      is_active: true,
    },
    {
      id: 'faq-security',
      question: 'Quelle est votre approche en matière de sécurité et de conformité ?',
      answer:
        'La sécurité et la gouvernance sont intégrées dès la conception. Nous alignons nos architectures sur les cadres réglementaires canadiens et internationaux : OSFI, LPRPDE (PIPEDA), PHIPA, SOC 2, ISO 27001, RGPD et HIPAA.',
      category: 'Sécurité',
      is_active: true,
    },
    {
      id: 'faq-transfer',
      question: 'Notre équipe interne pourra-t-elle maintenir les systèmes livrés ?',
      answer:
        'Oui. La documentation complète, les dossiers de décisions d\'architecture, les tests automatisés et les séances de transfert de connaissances font partie intégrante de nos livrables afin d\'assurer l\'autonomie durable de vos équipes.',
      category: 'Approche',
      is_active: true,
    },
    {
      id: 'faq-delivery',
      question: 'Comment se déroulent vos mandats ?',
      answer:
        'Nous appliquons une méthodologie en cinq étapes : découverte, conception de la solution, développement, déploiement et accompagnement. Des démonstrations régulières permettent de valider l\'avancement et d\'ajuster les priorités rapidement.',
      category: 'Approche',
      is_active: true,
    },
    {
      id: 'faq-timelines',
      question: 'Quelle est la durée habituelle d\'un projet ?',
      answer:
        'Les diagnostics initiaux et feuilles de route d\'architecture durent généralement de 2 à 6 semaines. Les mandats de réalisation en production avancent par jalons mesurables adaptés à votre portée et à vos intégrations.',
      category: 'Approche',
      is_active: true,
    },
  ],
}

export function getStaticFaqs(locale?: string): StaticFaqItem[] {
  return locale === 'fr' ? STATIC_FAQS.fr : STATIC_FAQS.en
}
