export type CertificationCategory = 'backend' | 'frontend' | 'deployment' | 'database';

export type CertificationKind = 'course' | 'pdf' | 'image';

export interface Certification {
  id: string;
  category: CertificationCategory;
  title: string;
  provider: string;
  hours: number;
  url: string;
  kind: CertificationKind;
}

export const certifications: Certification[] = [
  {
    id: 'spring-boot-microservices',
    category: 'backend',
    title: 'Spring Boot Microservices with Spring Cloud Beginner to Guru',
    provider: 'Udemy',
    hours: 39,
    url: 'https://ude.my/UC-21e67b08-12c0-4c57-a039-176964ec8723',
    kind: 'course',
  },
  {
    id: 'reactive-rest-apis',
    category: 'backend',
    title: 'Build Reactive RESTFUL APIs using Spring Boot/WebFlux',
    provider: 'Udemy',
    hours: 18,
    url: 'https://ude.my/UC-76967e9e-7809-4698-8392-1cbdd4d63e0a',
    kind: 'course',
  },
  {
    id: 'design-patterns-java',
    category: 'backend',
    title: 'Design Patterns in Java',
    provider: 'Udemy',
    hours: 10.5,
    url: 'https://ude.my/UC-65b16583-4e34-4aba-93b2-81e38b42917f/',
    kind: 'course',
  },
  {
    id: 'spring-framework-5',
    category: 'backend',
    title: 'Spring Framework 5: Beginner to Guru',
    provider: 'Udemy',
    hours: 57.5,
    url: 'https://ude.my/UC-DUPCLHRI',
    kind: 'course',
  },
  {
    id: 'react',
    category: 'frontend',
    title: 'Web Development with React',
    provider: 'Indra',
    hours: 25,
    url: '/assets/certs/react.pdf',
    kind: 'pdf',
  },
  {
    id: 'angular-2',
    category: 'frontend',
    title: 'Angular 2.0',
    provider: 'Indra',
    hours: 30,
    url: '/assets/certs/angular.pdf',
    kind: 'pdf',
  },
  {
    id: 'angular-jasmine',
    category: 'frontend',
    title: 'Testing Angular 4 Apps with Jasmine',
    provider: 'Udemy',
    hours: 2,
    url: 'https://ude.my/UC-D0ROPFON',
    kind: 'course',
  },
  {
    id: 'angularjs',
    category: 'frontend',
    title: 'Advanced Web Development with AngularJS',
    provider: 'Indra',
    hours: 24,
    url: '/assets/certs/angularjs.pdf',
    kind: 'pdf',
  },
  {
    id: 'docker-java',
    category: 'deployment',
    title: 'Docker for Java Developers',
    provider: 'Udemy',
    hours: 10.5,
    url: 'https://ude.my/UC-Z6NW6PM4',
    kind: 'course',
  },
  {
    id: 'aws-technical-essentials',
    category: 'deployment',
    title: 'AWS Technical Essentials',
    provider: 'Indra',
    hours: 7,
    url: '/assets/images/aws.png',
    kind: 'image',
  },
  {
    id: 'neo4j-cypher',
    category: 'database',
    title: 'Neo4j: GraphDB Foundations with Cypher',
    provider: 'Udemy',
    hours: 4.5,
    url: 'https://ude.my/UC-0ICPZ6E6',
    kind: 'course',
  },
];

export const certificationTotalHours = certifications.reduce(
  (total, certification) => total + certification.hours,
  0,
);
