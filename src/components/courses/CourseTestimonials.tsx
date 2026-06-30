import { motion } from "framer-motion";
import t1 from "@/assets/testimonial-1.jpg";
import t2 from "@/assets/testimonial-2.jpg";
import t3 from "@/assets/testimonial-3.jpg";

const TESTIMONIALS = [
  {
    img: t1,
    quote:
      "The Shepherd's Hand reshaped how I lead our women's ministry. Not techniques — but a posture.",
    name: "Adaeze Okoro",
    role: "Lay Leader, Lagos",
  },
  {
    img: t2,
    quote:
      "I have studied theology for thirty years. These mentors still taught me how to listen again.",
    name: "Hiroshi Tanaka",
    role: "Pastor, Tokyo",
  },
  {
    img: t3,
    quote:
      "I came in skeptical and left with a vocation. The cohort became my second family.",
    name: "Lucia Reyes",
    role: "Missionary, Lima",
  },
];

export function CourseTestimonials() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-32">
      <div className="mb-20 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-burgundy mb-4">
          Voices from the Cohort
        </p>
        <h2 className="font-display text-5xl md:text-6xl leading-[0.95]">
          What our students <span className="italic">say.</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 gap-12">
        {TESTIMONIALS.map((t, i) => (
          <motion.figure
            key={t.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.9, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-ink/15 pt-8"
          >
            <span className="font-display italic text-5xl text-burgundy block leading-none mb-4">
              &ldquo;
            </span>
            <blockquote className="font-display text-xl md:text-2xl leading-snug text-pretty mb-8">
              {t.quote}
            </blockquote>
            <figcaption className="flex items-center gap-4">
              <img
                src={t.img}
                alt={t.name}
                loading="lazy"
                width={96}
                height={96}
                className="size-14 rounded-full object-cover grayscale"
              />
              <div>
                <p className="font-display italic text-lg">{t.name}</p>
                <p className="font-mono text-[10px] uppercase tracking-widest opacity-60">
                  {t.role}
                </p>
              </div>
            </figcaption>
          </motion.figure>
        ))}
      </div>
    </section>
  );
}
