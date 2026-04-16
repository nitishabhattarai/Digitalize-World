export default function Footer() {
  return (
    <footer className="bg-white pt-24 pb-12 px-6 border-t border-zinc-100 mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          
          {/* Brand Column */}
          <div className="md:col-span-5">
            <h2 className="text-2xl font-bold tracking-tighter mb-6 uppercase">
              AGENCY<span className="text-[#ea580c]">.X</span>
            </h2>
            <p className="text-zinc-500 max-w-sm leading-relaxed mb-8 text-sm">
              We architect high-performance digital systems. Built on 
              <span className="text-zinc-900 font-medium"> precision engineering</span>, driven by 
              <span className="text-zinc-900 font-medium"> strategic growth</span>.
            </p>
            <div className="flex gap-6">
              {['Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                <a key={social} href="#" className="text-[10px] font-bold text-zinc-400 hover:text-[#ea580c] transition-colors uppercase tracking-[0.2em]">
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Links Column 1: Expertise */}
          <div className="md:col-span-2 md:col-start-8">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#c5a059] mb-8">Expertise</h4>
            <ul className="space-y-4 text-sm text-zinc-600 font-medium">
              <li><a href="#" className="hover:text-[#ea580c] transition">Web Development</a></li>
              <li><a href="#" className="hover:text-[#ea580c] transition">SEO Strategy</a></li>
              <li><a href="#" className="hover:text-[#ea580c] transition">Social Marketing</a></li>
              <li><a href="#" className="hover:text-[#ea580c] transition">Conversion Design</a></li>
            </ul>
          </div>

          {/* Links Column 2: Agency */}
          <div className="md:col-span-2">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#c5a059] mb-8">Agency</h4>
            <ul className="space-y-4 text-sm text-zinc-600 font-medium">
              <li><a href="#" className="hover:text-[#ea580c] transition">Our Process</a></li>
              <li><a href="#" className="hover:text-[#ea580c] transition">Case Studies</a></li>
              <li><a href="#" className="hover:text-[#ea580c] transition">Contact</a></li>
              <li><a href="#" className="hover:text-[#ea580c] transition">Privacy</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Measured & Clean */}
        <div className="pt-8 border-t border-zinc-100 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[11px] text-zinc-400 font-medium tracking-wide uppercase">
            © 2026 Agency.X — Precision in Performance.
          </p>
          <div className="flex gap-8 text-[11px] text-zinc-400 uppercase tracking-widest font-bold">
            <span className="text-zinc-200">/</span>
            <a href="#" className="hover:text-[#ea580c] transition">Built with Next.js</a>
            <span className="text-zinc-200">/</span>
            <a href="#" className="hover:text-[#ea580c] transition">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}