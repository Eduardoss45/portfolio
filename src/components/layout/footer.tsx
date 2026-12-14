import { profile } from '@/data/profile';
import { contact } from '@/data/contact';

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

          <div className="flex items-center gap-4">
            {contact.socialLinks.map(link => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  title={link.username ?? link.name}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {Icon ? <Icon className="h-5 w-5" /> : <span>{link.name}</span>}
                </a>
              );
            })}
          </div>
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
