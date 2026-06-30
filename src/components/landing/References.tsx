const QUOTES = [
  {
    text: "A Christ-centered curriculum that treats the Word as both ancient and living. A rare and necessary work.",
    who: "Dr. M. Halverson",
    role: "Torchbearers International",
  },
  {
    text: "The mentorship model here recovers something the modern church has forgotten — patience.",
    who: "Pastor S. Okafor",
    role: "RightNow Media Pastors+",
  },
];

export function References() {
  return (
    <section className="py-32 border-t border-border-subtle">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <h3 className="font-display text-3xl md:text-4xl italic">In good company.</h3>
          <span className="font-mono text-[10px] uppercase tracking-widest opacity-60">
            References &amp; Endorsements
          </span>
        </div>
        <div className="grid md:grid-cols-2 gap-12">
          {QUOTES.map((q) => (
            <blockquote key={q.who} className="border-l-2 border-gold pl-8">
              <p className="font-display text-2xl italic text-ink/85 leading-snug mb-6">
                "{q.text}"
              </p>
              <footer className="font-mono text-[10px] uppercase tracking-widest">
                <div className="text-ink">{q.who}</div>
                <div className="text-burgundy mt-1">{q.role}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
