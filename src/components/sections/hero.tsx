import { SOCIAL_PLATFORM_META } from '@/components/layout/social-links';
import Image from 'next/image';
import type { Profile } from '@/types/portfolio';

interface HeroProps {
  profile: Profile;
}

function Hero({ profile }: HeroProps) {
  const resumeFilePrefix = profile.name.trim().replace(/\s+/g, '-');

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 flex flex-col-reverse md:flex-row items-center justify-between gap-8">
      <div className="flex-1 flex flex-col items-start text-left">
        <span className="text-lg font-medium text-muted-foreground">{profile.name}</span>
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight mt-1">{profile.headline}</h1>
        <p className="mt-4 max-w-xl text-base text-muted-foreground leading-relaxed">
          {profile.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {profile.resumes.map(resume => (
            <a
              className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
              key={resume.id}
              href={resume.fileUrl}
              download={`Curriculo-${resumeFilePrefix}-${resume.language}.pdf`}
            >
              Baixar CV
            </a>
          ))}
        </div>
        <ul className="mt-6 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          {profile.socialLinks.map(social => (
            <li key={social.url}>
              <a
                className="rounded-md bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:bg-secondary/80 transition-colors"
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                {SOCIAL_PLATFORM_META[social.name].label}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="shrink-0">
        <Image
          src={profile.avatar}
          alt={`Foto de perfil de ${profile.name}`}
          width={300}
          height={300}
          priority
          className="rounded-full h-50 w-50 md:h-75 md:w-75 object-cover"
        />
      </div>
    </section>
  );
}

export default Hero;
