import { demoHomepage } from "@/data/demo";
import { SectionShell } from "@/components/home/section-shell";

export function AuthorStrip() {
  return (
    <SectionShell
      eyebrow="Authors"
      title="Voices behind the publication"
      description="Setiap author mendapat ruang yang jelas lewat profile, analytics, follower system, dan workflow editorial yang transparan."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {demoHomepage.authors.map((author) => (
          <div key={author.name} className="glass-panel rounded-[1.75rem] p-6">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/15 text-lg font-semibold text-primary">
              {author.name.charAt(0)}
            </div>
            <h3 className="text-xl font-semibold">{author.name}</h3>
            <p className="mt-2 text-sm text-foreground/65">{author.speciality}</p>
          </div>
        ))}
      </div>
    </SectionShell>
  );
}
