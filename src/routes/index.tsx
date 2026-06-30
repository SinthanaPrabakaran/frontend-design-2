import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/landing/SiteNav";
import { Hero } from "@/components/landing/Hero";
import { PaulTimothyDialogue } from "@/components/landing/PaulTimothyDialogue";
import { VisionMission } from "@/components/landing/VisionMission";
import { LocationsAtlas } from "@/components/landing/LocationsAtlas";
import { CertificatesShowcase } from "@/components/landing/CertificatesShowcase";
import { AssessmentForm } from "@/components/landing/AssessmentForm";
import { References } from "@/components/landing/References";
import { SiteFooter } from "@/components/landing/SiteFooter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Paul & Timothy Center — Bible-Centered Training | Word-Life Foundation" },
      {
        name: "description",
        content:
          "A Christian educational platform delivering Bible-centered teachings, mentorship, and certified training across all life stages. A ministry of the Word-Life Foundation.",
      },
      { property: "og:title", content: "Paul & Timothy Center" },
      {
        property: "og:description",
        content:
          "Bible-centered teachings and mentorship for every life stage. A ministry of the Word-Life Foundation.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <main className="min-h-screen bg-parchment text-ink font-sans selection:bg-gold/30">
      <SiteNav />
      <Hero />
      <PaulTimothyDialogue />
      <VisionMission />
      <LocationsAtlas />
      <CertificatesShowcase />
      <AssessmentForm />
      <References />
      <SiteFooter />
    </main>
  );
}
