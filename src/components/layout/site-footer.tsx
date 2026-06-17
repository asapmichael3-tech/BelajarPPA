export function SiteFooter() {
  return (
    <footer className="border-t border-border/60 bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-14 md:grid-cols-4 md:px-6">
        <div className="space-y-3">
          <h3 className="font-display text-2xl">E-Aham</h3>
          <p className="text-sm text-foreground/65">
            Premium digital publication platform for stories, culture, technology, and bold magazine experiences.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-foreground/50">Platform</h4>
          <ul className="space-y-2 text-sm text-foreground/70">
            <li>Articles</li>
            <li>Editions</li>
            <li>Authors</li>
            <li>Analytics</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-foreground/50">Company</h4>
          <ul className="space-y-2 text-sm text-foreground/70">
            <li>About</li>
            <li>Advertise</li>
            <li>Guidelines</li>
            <li>Contact</li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-foreground/50">Editorial</h4>
          <p className="text-sm text-foreground/70">Curated articles, magazine editions, author profiles, and reader-first publishing tools.</p>
        </div>
      </div>
    </footer>
  );
}
