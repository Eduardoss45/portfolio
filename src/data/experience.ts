import type { WorkExperience } from '@/types/portfolio';

export const experiences: WorkExperience[] = [
  {
    id: '0',
    company: 'NovaTech Soluções Digitais',
    role: 'Desenvolvedor Full Stack',
    employmentType: 'Tempo integral',
    startDate: 'Jan 2025',
    endDate: 'Atual',
    description:
      'Atuação no desenvolvimento e manutenção de aplicações web escaláveis voltadas para gestão financeira, participando desde a arquitetura do banco de dados até a construção de interfaces responsivas.',
    responsibilities: [
      'Desenvolvimento de APIs RESTful e microsserviços utilizando Node.js e TypeScript.',
      'Criação de interfaces modernas e acessíveis com Next.js e Tailwind CSS.',
      'Implementação de testes automatizados e otimização de consultas SQL.',
    ],
    technologies: ['TypeScript', 'Next.js', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
  },
  {
    id: '1',
    company: 'CloudPulse Sistemas',
    role: 'Backend Engineer',
    employmentType: 'Temporário',
    startDate: 'Jun 2024',
    endDate: 'Dez 2024',
    description:
      'Responsável pela integração de serviços em nuvem e refatoração de sistemas legados para melhorar a performance e a segurança das transações internas.',
    responsibilities: [
      'Integração de gateways de pagamento e webhooks de terceiros.',
      'Containerização de aplicações com Docker para padronização de ambientes.',
      'Monitoramento de logs e resolução de gargalos de performance em produção.',
    ],
    technologies: ['TypeScript', 'Node.js', 'Express', 'Docker', 'Redis'],
  },
  {
    id: '2',
    company: 'StartLab Incubadora',
    role: 'Desenvolvedor Web Júnior',
    employmentType: 'Estágio',
    startDate: 'Ago 2023',
    endDate: 'Mai 2024',
    description:
      'Colaboração em equipe ágil no desenvolvimento de MVPs para startups em estágio inicial, focando na entrega rápida de funcionalidades e boas práticas de versionamento.',
    responsibilities: [
      'Construção de landing pages e painéis administrativos responsivos.',
      'Consumo de APIs externas e gerenciamento de estado no front-end.',
      'Participação em code reviews e cerimônias Scrum com a equipe.',
    ],
    technologies: ['JavaScript', 'React', 'HTML/CSS', 'Git', 'REST API'],
  },
];
