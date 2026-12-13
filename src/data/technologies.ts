import type { TechnologySection } from '@/types/portfolio';

export const technologies: TechnologySection = {
  eyebrow: 'Stack & Ferramentas',
  title: 'Tecnologias que utilizo no dia a dia',
  description:
    'Conjunto de linguagens, frameworks, bancos de dados e ferramentas de infraestrutura voltados para o desenvolvimento de sistemas escaláveis e resilientes.',
  groups: [
    {
      name: 'Linguagens',
      technologies: ['TypeScript', 'JavaScript', 'Java', 'Python', 'SQL', 'Bash'],
    },
    {
      name: 'Backend & Frameworks',
      technologies: [
        'Node.js',
        'NestJS',
        'Express',
        'Spring Boot',
        'Fastify',
        'Prisma ORM',
        'TypeORM',
        'GraphQL',
        'gRPC',
      ],
    },
    {
      name: 'Bancos de Dados & Cache',
      technologies: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL', 'Elasticsearch', 'DynamoDB'],
    },
    {
      name: 'Mensageria & Streaming',
      technologies: ['Apache Kafka', 'RabbitMQ', 'Amazon SQS', 'Amazon SNS', 'WebSockets'],
    },
    {
      name: 'Cloud, DevOps & Infraestrutura',
      technologies: [
        'Docker',
        'Kubernetes',
        'AWS',
        'GitHub Actions',
        'Terraform',
        'Nginx',
        'Linux',
      ],
    },
    {
      name: 'Testes & Observabilidade',
      technologies: [
        'Jest',
        'Vitest',
        'k6',
        'Prometheus',
        'Grafana',
        'OpenTelemetry',
        'Swagger / OpenAPI',
      ],
    },
  ],
};
