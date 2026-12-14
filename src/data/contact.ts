import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import type { ContactSection } from '@/types/portfolio';

export const contact: ContactSection = {
  eyebrow: 'Contato',
  title: 'Vamos conversar',
  description:
    'Estou aberto a oportunidades como Backend Engineer, projetos freelance ou trocas técnicas sobre arquitetura e sistemas distribuídos.',
  email: 'santos934510@gmail.com',
  location: 'Franca, SP — Brasil',
  socialLinks: [
    {
      name: 'linkedin',
      url: 'https://linkedin.com',
      username: 'eduardo-souza432',
      icon: FaLinkedin,
    },
    {
      name: 'github',
      url: 'https://github.com',
      username: 'Eduardoss45',
      icon: FaGithub,
    },
    {
      name: 'whatsapp',
      url: 'https://wa.me',
      username: '+55 16 99772-4259',
      icon: FaWhatsapp,
    },
  ],
};
