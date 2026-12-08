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
};
