import type { Profile } from '@/types/portfolio';

export const profile: Profile = {
  name: 'Eduardo Souza',
  headline: 'Backend Engineer',
  description:
    'Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad, dignissimos non, officia odio est natus cupiditate repudiandae tenetur corporis mollitia vero commodi nihil voluptas nobis labore alias, quo quas. Blanditiis?',
  avatar: 'https://github.com/Eduardoss45.png',
  socialLinks: [
    {
      name: 'github',
      url: 'https://github.com/Eduardoss45',
    },
  ],
  resumes: [
    {
      id: '1',
      title: 'Meu currículo',
      fileUrl: '../',
      language: 'pt-BR',
    },
  ],
  about: {
    eyebrow: 'ABOUT ME',
    title: 'Mais do que escrever código, construir sistemas.',
    blocks: [
      {
        subtitle: 'Perfil profissional',
        description:
          'Desenvolvedor backend focado na construção de APIs robustas, serviços escaláveis e arquiteturas bem estruturadas, priorizando contratos claros e facilidade de manutenção ao longo do tempo.',
      },
      {
        subtitle: 'Abordagem de desenvolvimento',
        description:
          'Busco estruturar soluções com separação clara de responsabilidades, decisões técnicas coerentes com o problema real e código previsível para evoluir com segurança.',
      },
      {
        subtitle: 'Interesses técnicos',
        description:
          'Tenho interesse especial em comunicação entre serviços, sistemas distribuídos, modelagem de dados, resiliência e escalabilidade de aplicações.',
      },
    ],
  },
};
