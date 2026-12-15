import type { ElementType } from 'react';
import { FaBehance, FaGithub, FaGlobe, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import type { SocialLink, SocialPlatform } from '@/types/portfolio';

export const SOCIAL_PLATFORM_META: Record<SocialPlatform, { label: string; icon: ElementType }> = {
  linkedin: { label: 'LinkedIn', icon: FaLinkedin },
  github: { label: 'GitHub', icon: FaGithub },
  whatsapp: { label: 'WhatsApp', icon: FaWhatsapp },
  behance: { label: 'Behance', icon: FaBehance },
  x: { label: 'X', icon: FaXTwitter },
  portfolio: { label: 'Portfólio', icon: FaGlobe },
};

interface SocialLinksProps {
  links: SocialLink[];
}

export default function SocialLinks({ links }: SocialLinksProps) {
  return (
    <div className="flex items-center gap-4">
      {links.map(link => {
        const { label, icon: Icon } = SOCIAL_PLATFORM_META[link.name];
        return (
          <a
            key={link.name}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={link.username ?? label}
            className="text-muted-foreground transition-colors hover:text-foreground"
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </a>
        );
      })}
    </div>
  );
}
