import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/landing/SiteNav";
import { SiteFooter } from "@/components/landing/SiteFooter";
import { CoursesHero } from "@/components/courses/CoursesHero";
import { CourseCategories } from "@/components/courses/CourseCategories";
import { FeaturedCourses } from "@/components/courses/FeaturedCourses";
import { LearningJourney } from "@/components/courses/LearningJourney";
import { WhyLearnHere } from "@/components/courses/WhyLearnHere";
import { CourseTestimonials } from "@/components/courses/CourseTestimonials";
import { CourseFAQ } from "@/components/courses/CourseFAQ";
import { CoursesCTA } from "@/components/courses/CoursesCTA";

export const Route = createFileRoute("/courses")({
  head: () => ({
    meta: [
      { title: "Courses — Paul & Timothy Center | Word-Life Foundation" },
      {
        name: "description",
        content:
          "Bible-centered courses in Scripture, leadership, ministry, discipleship, and lifelong spiritual growth. Sealed certificates from the Word-Life Foundation network.",
      },
      { property: "og:title", content: "Courses — Paul & Timothy Center" },
      {
        property: "og:description",
        content:
          "Courses that shape faith and leadership — across every life stage.",
      },
    ],
  }),
  component: CoursesPage,
});

function CoursesPage() {
  return (
    <main className="min-h-screen bg-parchment text-ink font-sans selection:bg-gold/30">
      <SiteNav />
      <CoursesHero />
      <CourseCategories />
      <FeaturedCourses />
      <LearningJourney />
      <WhyLearnHere />
      <CourseTestimonials />
      <CourseFAQ />
      <CoursesCTA />
      <SiteFooter />
    </main>
  );
}
