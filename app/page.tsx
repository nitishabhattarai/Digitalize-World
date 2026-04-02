import Benefits from "@/components/Benefits";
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
      <section className="py-32 px-6 text-center">
        <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-8">
          READY TO <span className="serif text-blue-600">ascend?</span>
        </h2>
        <p className="text-gray-500 mb-10 max-w-sm mx-auto">
          We only take on 2 new partners per month to ensure maximum ROI. 
          Check if you qualify.
        </p>
        <button className="bg-black text-white px-12 py-5 rounded-full font-bold hover:bg-blue-600 transition-all duration-300">
          Apply to Work With Us
        </button>
      </section>
      
      {/* Quick Footer */}
     <Footer/>
    </main>
  );
}