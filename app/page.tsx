import Benefits from "@/components/Benefits";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HeroV2 from "@/components/Hero2";
import Navbar from "@/components/Navbar";
import Process from "@/components/Process";
import Services from "@/components/Services";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#fafafa]">
      {/* 1. Global Navigation */}
      <Navbar />

      {/* 2. The Hook: Who we are and what we do */}
      <Hero />

      {/* 3. The Target: Who can benefit from our services */}
      <section className="border-y border-gray-100">
        <Benefits />
      </section>

      {/* 4. The Authority: How we actually deliver results */}
      <div className="px-4 pb-4">
        <Process />
      </div>

      {/* 5. Final Call to Action */}
      <CTA />

      {/* Quick Footer */}
      <Footer />
    </main>
  );
}
