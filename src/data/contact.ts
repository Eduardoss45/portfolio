import type { ContactSection } from '@/types/portfolio';

const whatsappMessage =
  'Olá, Eduardo! Acessei seu portfólio e gostaria de conversar sobre uma possível oportunidade ou colaboração profissional.';

export const contact: ContactSection = {
  eyebrow: 'Contato',
  title: 'Vamos conversar',
  description:
    'Estou aberto a oportunidades como Backend Engineer, projetos freelance ou trocas técnicas sobre arquitetura e sistemas distribuídos.',
  email: 'santos934510@gmail.com',
  socialLinks: [
    {
      name: 'linkedin',
      url: 'https://www.linkedin.com/in/eduardo-souza432/',
      username: 'eduardo-souza432',
    },
    {
      name: 'github',
      url: 'https://github.com/Eduardoss45',
      username: 'Eduardoss45',
    },
    {
      name: 'whatsapp',
      url: `https://wa.me/5516997724259?text=${encodeURIComponent(whatsappMessage)}`,
      username: '+55 16 99772-4259',
    },
  ],
};
