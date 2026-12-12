import { profile } from '@/data/profile';

export default function About() {
  const about = profile.about;

  return (
    <section id="about" className="mx-auto max-w-5xl px-5 py-20">
      <div className="border-b border-border pb-8">
        <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {about.eyebrow}
        </span>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          {about.title}
        </h2>
      </div>

      <div className="mt-8 space-y-8">
        {about.blocks.map(block => (
          <div key={block.subtitle} className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">{block.subtitle}</h3>
            <p className="max-w-3xl leading-relaxed text-muted-foreground">{block.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
