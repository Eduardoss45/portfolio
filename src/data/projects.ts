import type { Project } from '@/types/portfolio';

export const projects: Project[] = [
  {
    id: '0',
    title: 'Gateway Failover API',
    description:
      'API de roteamento resiliente com suporte a circuit breaker, retry exponencial e fallback automático entre provedores de pagamento para garantir alta disponibilidade.',
    category: 'engineering-lab',
    status: 'completed',
    technologies: ['TypeScript', 'Node.js', 'NestJS', 'Redis', 'Docker'],
    repositoryUrl: 'https://github.com',
    demoUrl: 'https://example.com',
    coverImage: '/images/project-fallback.svg',
  },
  {
    id: '1',
    title: 'LinkSwift',
    description:
      'Encurtador de URLs de baixa latência com geração de QR Code, análise de métricas de cliques em tempo real e proteção contra links maliciosos.',
    category: 'personal-product',
    status: 'in-development',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
    repositoryUrl: 'https://github.com',
    coverImage: '/images/project-fallback.svg',
  },
  {
    id: '2',
    title: 'Order Processing Engine',
    description:
      'Sistema assíncrono de processamento de pedidos aplicando Outbox Pattern, idempotência e mensageria para evitar perda de transações em cenários de falha.',
    category: 'technical-challenge',
    status: 'completed',
    technologies: ['Java', 'Spring Boot', 'RabbitMQ', 'PostgreSQL'],
    repositoryUrl: 'https://github.com',
    coverImage: '/images/project-fallback.svg',
  },
];
