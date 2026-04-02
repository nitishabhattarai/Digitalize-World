import Hero from "@/components/Hero";
import HeroV2 from "@/components/Hero2";
import Navbar from "@/components/Navbar";
import Services from "@/components/Services";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <HeroV2 />
      <Services />
      
      {/* Quick Footer */}
      <footer className="py-12 border-t border-gray-100 text-center text-gray-500 text-sm">
        <p>© 2024 Agency.X Digital Marketing. All rights reserved.</p>
      </footer>
    </main>
  );
}