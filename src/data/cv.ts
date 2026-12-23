import type { CertificationCategory } from './certifications';

export const locales = ['en', 'es'] as const;

export type Locale = (typeof locales)[number];

export interface SectionMeta {
  index: string;
  title: string;
  meta?: string;
}

export interface ExperienceSection {
  heading?: string;
  paragraphs?: string[];
  items?: { name: string; text: string }[];
}

export interface Experience {
  id: string;
  period: string;
  title: string;
  company: string;
  location: string;
  summary: string;
  sections?: ExperienceSection[];
  tags?: string[];
}

export interface SkillGroup {
  title: string;
  items: string[];
}

export interface EducationEntry {
  period: string;
  title: string;
  translation?: string;
  institution: string;
  note?: string;
}

export interface CertificationGroupLabel {
  id: CertificationCategory;
  label: string;
}

export interface CvContent {
  htmlLang: string;
  ogLocale: string;
  meta: {
    title: string;
    description: string;
    role: string;
  };
  skipLink: string;
  nav: {
    label: string;
    items: { href: string; label: string }[];
    pdfShort: string;
    downloadAria: string;
    openMenu: string;
    closeMenu: string;
    switchToDark: string;
    switchToLight: string;
    languageLabel: string;
    currentLanguage: string;
    otherLanguageLabel: string;
    otherLanguageCode: string;
  };
  doc: {
    eyebrow: string;
    titleFirst: string;
    titleLast: string;
    role: string;
    location: string;
    statement: string;
    imageAlt: string;
    pdfHref: string;
    pdfName: string;
    pdfLabel: string;
  };
  sections: {
    experience: SectionMeta;
    skills: SectionMeta;
    education: SectionMeta;
    contact: SectionMeta;
  };
  experience: {
    stackLabel: string;
    roles: Experience[];
  };
  skills: {
    groups: SkillGroup[];
    languagesTitle: string;
    languages: { name: string; level: string }[];
    interestsTitle: string;
    interests: string[];
  };
  education: {
    educationTitle: string;
    certificationsTitle: string;
    certificationsSummary: string;
    entries: EducationEntry[];
    certificationGroups: CertificationGroupLabel[];
    credentialLinkLabel: string;
  };
  contact: {
    emailLabel: string;
    phoneLabel: string;
    locationLabel: string;
    locationValue: string;
    linkedinLabel: string;
    githubLabel: string;
    pdfLabel: string;
    pdfHref: string;
    pdfName: string;
  };
  footer: {
    rights: string;
    backToTop: string;
  };
}

const contact = {
  email: 'kronenr@gmail.com',
  phoneDisplay: '+34 625 830 257',
  phoneHref: 'tel:+34625830257',
  linkedin: 'https://www.linkedin.com/in/alberto-lagos',
  linkedinDisplay: 'linkedin.com/in/alberto-lagos',
  github: 'https://github.com/Kronen',
  githubDisplay: 'github.com/Kronen',
  pdfEn: '/assets/pdf/CV_Alberto_Gonzalez_Lagos.pdf',
  pdfEs: '/assets/pdf/CV_Alberto_Gonzalez_Lagos_ES.pdf',
} as const;

export const site = {
  url: 'https://kronen.github.io',
  name: 'Alberto González Lagos',
  email: contact.email,
  phone: contact.phoneDisplay,
  phoneHref: contact.phoneHref,
  linkedin: contact.linkedin,
  github: contact.github,
} as const;

const sharedRoleTags = [
  'Java',
  'JavaScript',
  'TypeScript',
  'SQL',
  'HTML',
  'CSS',
  'XML',
  'Spring Boot',
  'Angular',
  'AngularJS',
  'MongoDB',
  'Couchbase',
  'JSF',
  'Hibernate',
  'JPA',
  'REST',
  'JUnit',
];

export const cv: Record<Locale, CvContent> = {
  en: {
    htmlLang: 'en',
    ogLocale: 'en_GB',
    meta: {
      title: 'Alberto González Lagos — Senior Java Developer',
      description:
        'Curriculum vitae of Alberto González Lagos, Senior Java Developer in Málaga. Java, Spring Boot microservices and SQL/NoSQL databases.',
      role: 'Senior Java Developer',
    },
    skipLink: 'Skip to content',
    nav: {
      label: 'Sections',
      items: [
        { href: '#experience', label: 'Experience' },
        { href: '#skills', label: 'Skills' },
        { href: '#education', label: 'Education' },
        { href: '#contact', label: 'Contact' },
      ],
      pdfShort: 'PDF',
      downloadAria: 'Download CV as PDF',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
      switchToDark: 'Switch to dark theme',
      switchToLight: 'Switch to light theme',
      languageLabel: 'Language',
      currentLanguage: 'English',
      otherLanguageLabel: 'Ver el currículum en español',
      otherLanguageCode: 'ES',
    },
    doc: {
      eyebrow: 'Curriculum Vitae',
      titleFirst: 'Alberto',
      titleLast: 'González Lagos',
      role: 'Senior Java Developer',
      location: 'Málaga, Spain',
      statement:
        'Backend-focused developer working mainly with Java and Spring Boot to build services, APIs and the data layers behind them.',
      imageAlt: 'Portrait of Alberto González Lagos',
      pdfHref: contact.pdfEn,
      pdfName: 'Alberto Gonzalez Lagos - CV (English)',
      pdfLabel: 'Download PDF',
    },
    sections: {
      experience: {
        index: '01',
        title: 'Experience',
        meta: '4 roles · 2013 — Present',
      },
      skills: {
        index: '02',
        title: 'Skills',
        meta: 'Java · Spring Boot · Data · Tooling',
      },
      education: {
        index: '03',
        title: 'Education & certifications',
        meta: '2010 — 2017',
      },
      contact: {
        index: '04',
        title: 'Contact',
        meta: 'Málaga, Spain',
      },
    },
    experience: {
      stackLabel: 'Stack',
      roles: [
        {
          id: 'plexus-tech',
          period: '2022 — Present',
          title: 'Senior Java Developer',
          company: 'Plexus Tech',
          location: 'Remote',
          summary:
            'Senior backend developer building and maintaining logistics management applications for Inditex.',
          tags: ['Java', 'Spring Boot', 'Backend', 'Logistics'],
        },
        {
          id: 'indra',
          period: '2017 — 2022',
          title: 'Full-Stack Developer',
          company: 'Indra Producción SW, S.L.',
          location: 'Málaga, Spain',
          summary:
            'Backend-focused development for Vodafone’s Mi Vodafone app and digital services for Spanish public administrations.',
          sections: [
            {
              heading: 'Vodafone',
              paragraphs: [
                'Worked in a Scrum squad inside a microservices architecture, focusing on backend development with Spring Boot and contributing frontend work in Angular.',
                'The squad improved customer onboarding, reduced inbound call volume and automated order tracking to shorten handling times in the Mi Vodafone app.',
              ],
            },
            {
              heading: 'Public administrations',
              items: [
                {
                  name: 'AESA — Agencia Estatal de Seguridad Aérea',
                  text: 'Implemented the Cl@ve electronic access system.',
                },
                {
                  name: 'Madrid City Council — IT department (IAM)',
                  text: 'Contributed to several projects.',
                },
                {
                  name: 'Spanish Social Security',
                  text: 'Contributed to several projects.',
                },
              ],
            },
          ],
          tags: sharedRoleTags,
        },
        {
          id: 'motivocreativo',
          period: '2014 — 2016',
          title: 'Frontend Developer',
          company: 'MotivoCreativo',
          location: 'Málaga, Spain',
          summary:
            'Built, adapted and maintained client websites from design through implementation, following each client’s specifications.',
          tags: ['HTML', 'CSS', 'JavaScript', 'Frontend'],
        },
        {
          id: 'freelance',
          period: '2013 — 2014',
          title: 'Frontend Developer',
          company: 'Freelance',
          location: 'Spain',
          summary: 'Independent front-end development for clients.',
        },
      ],
    },
    skills: {
      groups: [
        {
          title: 'Backend',
          items: [
            'Java',
            'Spring Boot',
            'Spring Framework',
            'Java EE',
            'Hibernate',
            'JPA',
            'JUnit',
            'REST services',
            'Microservices',
          ],
        },
        {
          title: 'Frontend',
          items: ['JavaScript', 'TypeScript', 'Angular', 'AngularJS', 'React', 'HTML', 'CSS', 'SASS', 'XML'],
        },
        {
          title: 'Data & storage',
          items: ['SQL', 'PostgreSQL', 'Oracle', 'MySQL', 'MongoDB', 'Couchbase', 'Neo4j'],
        },
        {
          title: 'Languages & tooling',
          items: [
            'Python',
            'C++',
            'Bash',
            'Django',
            'Flask',
            'Qt',
            'Docker',
            'AWS',
            'Git (GitHub · GitLab · Bitbucket)',
            'Jenkins',
            'Linux',
            'Windows',
          ],
        },
      ],
      languagesTitle: 'Languages',
      languages: [
        { name: 'Spanish', level: 'Native' },
        { name: 'English', level: 'High comprehension · Medium speaking' },
      ],
      interestsTitle: 'Interests',
      interests: ['Travel', 'Art and culture', 'Science and technology'],
    },
    education: {
      educationTitle: 'Education',
      certificationsTitle: 'Certifications',
      certificationsSummary: '11 certifications · 228 hours',
      entries: [
        {
          period: '2015 — 2017',
          title: 'Grado Superior en Desarrollo de Aplicaciones Web',
          translation: 'Higher Degree in Web Application Development',
          institution: 'I.E.S. Martín Rivero · Ronda, Spain',
        },
        {
          period: '2010',
          title: 'Ingeniería Técnica en Informática de Gestión',
          translation: 'Technical Computer Engineering in Management',
          institution: 'University of Málaga (UMA) · Málaga, Spain',
          note: '≈ 90 credits passed · Not completed',
        },
      ],
      certificationGroups: [
        { id: 'backend', label: 'Backend' },
        { id: 'frontend', label: 'Frontend' },
        { id: 'deployment', label: 'Deployment' },
        { id: 'database', label: 'Database' },
      ],
      credentialLinkLabel: 'Opens in a new tab',
    },
    contact: {
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      locationLabel: 'Location',
      locationValue: 'Málaga, Spain',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      pdfLabel: 'CV',
      pdfHref: contact.pdfEn,
      pdfName: 'Alberto Gonzalez Lagos - CV (English)',
    },
    footer: {
      rights: '© 2026 Alberto González Lagos',
      backToTop: 'Back to top',
    },
  },
  es: {
    htmlLang: 'es',
    ogLocale: 'es_ES',
    meta: {
      title: 'Alberto González Lagos — Desarrollador Java Senior',
      description:
        'Currículum de Alberto González Lagos, Desarrollador Java Senior en Málaga. Java, microservicios Spring Boot y bases de datos SQL y NoSQL.',
      role: 'Desarrollador Java Senior',
    },
    skipLink: 'Saltar al contenido',
    nav: {
      label: 'Secciones',
      items: [
        { href: '#experience', label: 'Experiencia' },
        { href: '#skills', label: 'Competencias' },
        { href: '#education', label: 'Formación' },
        { href: '#contact', label: 'Contacto' },
      ],
      pdfShort: 'PDF',
      downloadAria: 'Descargar el currículum en PDF',
      openMenu: 'Abrir menú de navegación',
      closeMenu: 'Cerrar menú de navegación',
      switchToDark: 'Cambiar a tema oscuro',
      switchToLight: 'Cambiar a tema claro',
      languageLabel: 'Idioma',
      currentLanguage: 'Español',
      otherLanguageLabel: 'View CV in English',
      otherLanguageCode: 'EN',
    },
    doc: {
      eyebrow: 'Currículum',
      titleFirst: 'Alberto',
      titleLast: 'González Lagos',
      role: 'Desarrollador Java Senior',
      location: 'Málaga, España',
      statement:
        'Desarrollador con foco backend que trabaja principalmente con Java y Spring Boot para construir servicios, APIs y las capas de datos que los sustentan.',
      imageAlt: 'Retrato de Alberto González Lagos',
      pdfHref: contact.pdfEs,
      pdfName: 'Alberto Gonzalez Lagos - CV (Espanol)',
      pdfLabel: 'Descargar PDF',
    },
    sections: {
      experience: {
        index: '01',
        title: 'Experiencia',
        meta: '4 puestos · 2013 — Actualidad',
      },
      skills: {
        index: '02',
        title: 'Competencias',
        meta: 'Java · Spring Boot · Datos · Herramientas',
      },
      education: {
        index: '03',
        title: 'Formación y certificaciones',
        meta: '2010 — 2017',
      },
      contact: {
        index: '04',
        title: 'Contacto',
        meta: 'Málaga, España',
      },
    },
    experience: {
      stackLabel: 'Stack',
      roles: [
        {
          id: 'plexus-tech',
          period: '2022 — Actualidad',
          title: 'Desarrollador Java Senior',
          company: 'Plexus Tech',
          location: 'Remoto',
          summary:
            'Desarrollador backend senior construyendo y manteniendo aplicaciones de gestión logística para Inditex.',
          tags: ['Java', 'Spring Boot', 'Backend', 'Logística'],
        },
        {
          id: 'indra',
          period: '2017 — 2022',
          title: 'Desarrollador Full-Stack',
          company: 'Indra Producción SW, S.L.',
          location: 'Málaga, España',
          summary:
            'Desarrollo con foco backend para la app Mi Vodafone y servicios digitales para administraciones públicas españolas.',
          sections: [
            {
              heading: 'Vodafone',
              paragraphs: [
                'Trabajé en un squad Scrum dentro de una arquitectura de microservicios, centrado en el desarrollo backend con Spring Boot y con contribuciones de frontend en Angular.',
                'El squad mejoró los procesos de alta de clientes, redujo el volumen de llamadas entrantes y automatizó el seguimiento de pedidos para acortar los tiempos de gestión en la app Mi Vodafone.',
              ],
            },
            {
              heading: 'Administración pública',
              items: [
                {
                  name: 'AESA — Agencia Estatal de Seguridad Aérea',
                  text: 'Implementé el sistema de acceso electrónico Cl@ve.',
                },
                {
                  name: 'Ayuntamiento de Madrid — Informática (IAM)',
                  text: 'Participación en varios proyectos.',
                },
                {
                  name: 'Seguridad Social',
                  text: 'Participación en varios proyectos.',
                },
              ],
            },
          ],
          tags: sharedRoleTags,
        },
        {
          id: 'motivocreativo',
          period: '2014 — 2016',
          title: 'Desarrollador Frontend',
          company: 'MotivoCreativo',
          location: 'Málaga, España',
          summary:
            'Diseñé, adapté y mantuve sitios web de cliente desde el diseño hasta la implementación, siguiendo las especificaciones de cada cliente.',
          tags: ['HTML', 'CSS', 'JavaScript', 'Frontend'],
        },
        {
          id: 'freelance',
          period: '2013 — 2014',
          title: 'Desarrollador Frontend',
          company: 'Freelance',
          location: 'España',
          summary: 'Desarrollo front-end independiente para clientes.',
        },
      ],
    },
    skills: {
      groups: [
        {
          title: 'Backend',
          items: [
            'Java',
            'Spring Boot',
            'Spring Framework',
            'Java EE',
            'Hibernate',
            'JPA',
            'JUnit',
            'Servicios REST',
            'Microservicios',
          ],
        },
        {
          title: 'Frontend',
          items: ['JavaScript', 'TypeScript', 'Angular', 'AngularJS', 'React', 'HTML', 'CSS', 'SASS', 'XML'],
        },
        {
          title: 'Datos y almacenamiento',
          items: ['SQL', 'PostgreSQL', 'Oracle', 'MySQL', 'MongoDB', 'Couchbase', 'Neo4j'],
        },
        {
          title: 'Lenguajes y herramientas',
          items: [
            'Python',
            'C++',
            'Bash',
            'Django',
            'Flask',
            'Qt',
            'Docker',
            'AWS',
            'Git (GitHub · GitLab · Bitbucket)',
            'Jenkins',
            'Linux',
            'Windows',
          ],
        },
      ],
      languagesTitle: 'Idiomas',
      languages: [
        { name: 'Español', level: 'Nativo' },
        { name: 'Inglés', level: 'Comprensión alta · Expresión oral media' },
      ],
      interestsTitle: 'Intereses',
      interests: ['Viajar', 'Arte y cultura', 'Ciencia y tecnología'],
    },
    education: {
      educationTitle: 'Educación',
      certificationsTitle: 'Certificaciones',
      certificationsSummary: '11 certificaciones · 228 horas',
      entries: [
        {
          period: '2015 — 2017',
          title: 'Grado Superior en Desarrollo de Aplicaciones Web',
          institution: 'I.E.S. Martín Rivero · Ronda, España',
        },
        {
          period: '2010',
          title: 'Ingeniería Técnica en Informática de Gestión',
          institution: 'Universidad de Málaga (UMA) · Málaga, España',
          note: '≈ 90 créditos superados · No finalizado',
        },
      ],
      certificationGroups: [
        { id: 'backend', label: 'Backend' },
        { id: 'frontend', label: 'Frontend' },
        { id: 'deployment', label: 'Despliegue' },
        { id: 'database', label: 'Bases de datos' },
      ],
      credentialLinkLabel: 'Se abre en una pestaña nueva',
    },
    contact: {
      emailLabel: 'Correo',
      phoneLabel: 'Teléfono',
      locationLabel: 'Ubicación',
      locationValue: 'Málaga, España',
      linkedinLabel: 'LinkedIn',
      githubLabel: 'GitHub',
      pdfLabel: 'CV',
      pdfHref: contact.pdfEs,
      pdfName: 'Alberto Gonzalez Lagos - CV (Espanol)',
    },
    footer: {
      rights: '© 2026 Alberto González Lagos',
      backToTop: 'Volver arriba',
    },
  },
};

export const contactInfo = contact;
