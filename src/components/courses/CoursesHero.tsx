import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import coursesHero from "@/assets/courses-hero.jpg";

export function CoursesHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);

  return (
    <section ref={ref} className="relative max-w-7xl mx-auto px-6 pt-24 pb-32">
      <div className="grid md:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="md:col-span-7"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.3em] text-burgundy mb-8">
            Bible-Centered Learning
          </p>
          <h1 className="font-display text-6xl md:text-8xl leading-[0.9] text-balance mb-10">
            Courses That Shape <br />
            <span className="italic text-burgundy">Faith &amp; Leadership</span>
          </h1>
          <p className="text-lg text-ink/70 leading-relaxed max-w-xl mb-12">
            Explore carefully designed courses that guide believers through
            Scripture, leadership, ministry, discipleship, and lifelong
            spiritual growth.
          </p>
          <a
            href="#featured"
            className="inline-block px-10 py-4 bg-ink text-parchment rounded-full font-mono text-xs uppercase tracking-widest hover:bg-burgundy transition-colors"
          >
            Browse Courses
          </a>
        </motion.div>

        <motion.div style={{ y, opacity }} className="md:col-span-5 relative">
          <div className="aspect-[4/5] overflow-hidden border border-border-subtle bg-parchment">
            <img
              src={coursesHero}
              alt="An open Bible with quill, in classical fine-art style"
              className="w-full h-full object-cover"
              width={1024}
              height={1024}
            />
          </div>
          <div className="absolute -bottom-6 -left-6 bg-parchment px-6 py-2 border border-border-subtle font-mono text-[10px] uppercase tracking-widest">
            The Curriculum
          </div>
        </motion.div>
      </div>
    </section>
  );
}
