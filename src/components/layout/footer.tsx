import { profile } from '@/data/profile';
import { contact } from '@/data/contact';
import SocialLinks from '@/components/layout/social-links';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-border bg-background">
      <div className="mx-auto max-w-5xl px-4 py-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <span className="block text-base font-bold tracking-tight text-foreground">
              {profile.name}
            </span>
            <span className="mt-1 block text-sm text-muted-foreground">{profile.headline}</span>
          </div>

          <SocialLinks links={contact.socialLinks} />
        </div>

        <div className="mt-8 flex flex-col justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>
            © {currentYear} {profile.name}. Todos os direitos reservados.
          </p>
          <span>Desenvolvido com Next.js</span>
        </div>
      </div>
    </footer>
  );
}
