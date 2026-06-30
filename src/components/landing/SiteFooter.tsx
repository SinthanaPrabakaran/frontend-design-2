export function SiteFooter() {
  return (
    <footer className="bg-parchment border-t border-ink/10">
      <div className="max-w-7xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-2 gap-24">
          <div>
            <h2 className="font-display text-5xl md:text-6xl mb-8 italic">
              Begin your <br />
              journey today.
            </h2>
            <p className="text-lg opacity-70 mb-12 max-w-md">
              The next generation of leaders is being forged in the fire of
              discipleship. Will you be among them?
            </p>
            <a
              href="#assessment"
              className="inline-block px-12 py-4 bg-ink text-parchment rounded-full font-mono text-xs uppercase tracking-widest hover:bg-burgundy transition-colors"
            >
              Assessment Form
            </a>
          </div>
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-8 font-mono text-[10px] uppercase tracking-widest">
              <div className="space-y-3">
                <p className="text-burgundy">Contact</p>
                <p className="text-ink normal-case tracking-normal font-sans text-sm">
                  office@paul-timothy.org
                </p>
                <p className="text-ink normal-case tracking-normal font-sans text-sm">
                  +44 20 7946 0101
                </p>
              </div>
              <div className="space-y-3">
                <p className="text-burgundy">Heritage</p>
                <p className="text-ink normal-case tracking-normal font-sans text-sm">
                  Torchbearers Int.
                </p>
                <p className="text-ink normal-case tracking-normal font-sans text-sm">
                  RightNow Media+
                </p>
              </div>
            </div>
            <div className="pt-8 border-t border-border-subtle">
              <p className="font-mono text-[9px] opacity-50 uppercase tracking-widest leading-relaxed">
                © {new Date().getFullYear()} Paul &amp; Timothy Center. A ministry of
                the Word-Life Foundation. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
