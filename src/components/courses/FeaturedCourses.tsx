import { motion } from "framer-motion";
import foundationsImg from "@/assets/course-foundations.jpg";
import leadershipImg from "@/assets/course-leadership.jpg";
import discipleshipImg from "@/assets/course-discipleship.jpg";

const COURSES = [
  {
    img: foundationsImg,
    category: "Foundations of Faith",
    title: "The Whole Counsel of Scripture",
    desc: "A panoramic journey through the redemptive arc of the Bible — from Genesis to Revelation.",
    instructor: "Dr. Elias Whitcomb",
    duration: "12 weeks",
    level: "Beginner",
  },
  {
    img: leadershipImg,
    category: "Christian Leadership",
    title: "The Shepherd's Hand",
    desc: "Mentor-leadership rooted in the apostolic tradition of Paul and Timothy.",
    instructor: "Rev. Mara Olufemi",
    duration: "10 weeks",
    level: "Intermediate",
  },
  {
    img: discipleshipImg,
    category: "Discipleship",
    title: "Walking With Another",
    desc: "The disciplines, rhythms, and quiet labor of forming a believer over time.",
    instructor: "Pastor John Hidalgo",
    duration: "8 weeks",
    level: "Advanced",
  },
];

export function FeaturedCourses() {
  return (
    <section id="featured" className="bg-parchment border-y border-border-subtle py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-6">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-burgundy mb-4">
              The Featured Trimester
            </p>
            <h2 className="font-display text-5xl md:text-6xl leading-[0.95]">
              Hand-picked <br />
              <span className="italic">readings &amp; rounds.</span>
            </h2>
          </div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-60 md:max-w-xs">
            Three courses, three life-stages — chosen by the faculty for the
            coming season.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {COURSES.map((c, i) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/5] overflow-hidden mb-6 border border-border-subtle bg-ink/5">
                <img
                  src={c.img}
                  alt={c.title}
                  loading="lazy"
                  width={1024}
                  height={1024}
                  className="w-full h-full object-cover transition-transform duration-[1500ms] ease-out group-hover:scale-105"
                />
              </div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-burgundy mb-3">
                {c.category}
              </p>
              <h3 className="font-display text-3xl leading-tight mb-4 group-hover:italic transition-all">
                {c.title}
              </h3>
              <p className="text-sm text-ink/70 leading-relaxed mb-6">{c.desc}</p>
              <dl className="grid grid-cols-3 gap-3 text-[10px] font-mono uppercase tracking-widest border-t border-border-subtle pt-5 mb-6">
                <div>
                  <dt className="opacity-50 mb-1">Mentor</dt>
                  <dd className="text-ink normal-case tracking-normal font-sans">
                    {c.instructor}
                  </dd>
                </div>
                <div>
                  <dt className="opacity-50 mb-1">Duration</dt>
                  <dd className="text-ink normal-case tracking-normal font-sans">
                    {c.duration}
                  </dd>
                </div>
                <div>
                  <dt className="opacity-50 mb-1">Level</dt>
                  <dd className="text-ink normal-case tracking-normal font-sans">
                    {c.level}
                  </dd>
                </div>
              </dl>
              <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-ink group-hover:text-burgundy transition-colors">
                Learn More
                <span className="h-px w-8 bg-current transition-all group-hover:w-12" />
              </span>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
