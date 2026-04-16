export default function Navbar() {
  return (
    <nav className="fixed w-full z-50 bg-[#fdfdfc]/80 backdrop-blur-xl border-b border-zinc-100">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo: Refined and Bold */}
        <div className="text-lg font-black tracking-[-0.05em] text-zinc-900 uppercase">
          AGENCY<span className="text-[#ea580c]">.X</span>
        </div>

        {/* Navigation: Editorial Spacing */}
        <div className="hidden md:flex gap-10">
          {[
            { name: 'Services', href: '#services' },
            { name: 'Expertise', href: '#' },
            { name: 'Case Studies', href: '#' }
          ].map((link) => (
            <a 
              key={link.name}
              href={link.href} 
              className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500 hover:text-[#ea580c] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Action Button: Precise & Sophisticated */}
        <button className="bg-[#ea580c] text-white px-6 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-widest hover:bg-[#c2410c] hover:shadow-lg hover:shadow-orange-100 transition-all duration-300">
          Get Started
        </button>
      </div>
    </nav>
  );
}