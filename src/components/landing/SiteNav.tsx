import { Link } from "@tanstack/react-router";

export function SiteNav() {
  return (
    <nav className="sticky top-0 z-50 bg-parchment/80 backdrop-blur-md border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex flex-col leading-tight">
          <span className="font-mono text-[10px] uppercase tracking-widest text-burgundy">
            Word-Life Foundation
          </span>
          <span className="font-display text-xl font-semibold italic text-ink">
            Paul &amp; Timothy Center
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-[11px] font-mono uppercase tracking-tighter">
          <a href="/#vision" className="hover:text-burgundy transition-colors">The Vision</a>
          <a href="/#dialogue" className="hover:text-burgundy transition-colors">The Dialogue</a>
          <Link
            to="/courses"
            className="hover:text-burgundy transition-colors"
            activeProps={{ className: "text-burgundy" }}
          >
            Courses
          </Link>
          <a href="/#locations" className="hover:text-burgundy transition-colors">Locations</a>
          <a href="/#certificates" className="hover:text-burgundy transition-colors">Certificates</a>
          <a
            href="/#assessment"
            className="bg-ink text-parchment px-4 py-1.5 rounded-full hover:bg-burgundy transition-colors"
          >
            Get Started
          </a>
        </div>
      </div>
    </nav>
  );
}
