import { motion } from "framer-motion";
import {
  BookOpen,
  Scroll,
  Crown,
  Users,
  Heart,
  Sparkles,
  Shield,
  GraduationCap,
} from "lucide-react";

const CATEGORIES = [
  { icon: BookOpen, name: "Foundations of Faith", desc: "Core doctrines for new believers and seekers." },
  { icon: Scroll, name: "Biblical Studies", desc: "Deep exegesis of Old and New Testaments." },
  { icon: Crown, name: "Christian Leadership", desc: "Shepherding with wisdom and conviction." },
  { icon: Users, name: "Discipleship", desc: "The art of walking alongside another." },
  { icon: Heart, name: "Family & Marriage", desc: "Building covenant homes that endure." },
  { icon: Sparkles, name: "Youth Ministry", desc: "Forming the next generation of believers." },
  { icon: Shield, name: "Apologetics", desc: "A reasoned defense of the faith." },
  { icon: GraduationCap, name: "Teacher Training", desc: "Equipping those who equip others." },
];

export function CourseCategories() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-32">
      <div className="mb-20 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-widest text-burgundy mb-4">
          Areas of Study
        </p>
        <h2 className="font-display text-5xl md:text-6xl leading-[0.95]">
          Eight disciplines, <br />
          <span className="italic">one calling.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-border-subtle border border-border-subtle">
        {CATEGORIES.map((cat, i) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-parchment p-10 min-h-[220px] hover:bg-burgundy/[0.04] transition-colors duration-500 cursor-pointer"
            >
              <Icon className="text-burgundy mb-6 group-hover:scale-110 transition-transform duration-500" size={28} strokeWidth={1.25} />
              <h3 className="font-display text-2xl mb-3 group-hover:italic transition-all">
                {cat.name}
              </h3>
              <p className="text-sm text-ink/60 leading-relaxed">{cat.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
