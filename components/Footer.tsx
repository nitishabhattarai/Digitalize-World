export default function Footer() {
  return (
    <footer className="bg-white pt-24 pb-12 px-6 border-t border-gray-100 mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-20">
          
          {/* Brand Column */}
          <div className="md:col-span-5">
            <h2 className="text-3xl font-bold tracking-tighter mb-6">
              AGENCY<span className="text-blue-600">.X</span>
            </h2>
            <p className="text-gray-500 max-w-sm leading-relaxed mb-8 text-balance">
              We engineer growth for the next generation of digital-native brands. 
              Built on data, driven by creativity.
            </p>
            <div className="flex gap-4">
              {/* Simple Social Icons (Placeholders) */}
              {['Twitter', 'LinkedIn', 'Instagram'].map((social) => (
                <a key={social} href="#" className="text-sm font-semibold hover:text-blue-600 transition-colors uppercase tracking-widest">
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Links Column 1 */}
          <div className="md:col-span-2 md:col-start-8">
            <h4 className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-6">Expertise</h4>
            <ul className="space-y-4 text-gray-600 font-medium">
              <li><a href="#" className="hover:text-black transition">Performance</a></li>
              <li><a href="#" className="hover:text-black transition">SEO Strategy</a></li>
              <li><a href="#" className="hover:text-black transition">Creative</a></li>
              <li><a href="#" className="hover:text-black transition">Development</a></li>
            </ul>
          </div>

          {/* Links Column 2 */}
          <div className="md:col-span-2">
            <h4 className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-6">Agency</h4>
            <ul className="space-y-4 text-gray-600 font-medium">
              <li><a href="#" className="hover:text-black transition">About Us</a></li>
              <li><a href="#" className="hover:text-black transition">Process</a></li>
              <li><a href="#" className="hover:text-black transition">Careers</a></li>
              <li><a href="#" className="hover:text-black transition">Contact</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-100 flex flex-col md:row justify-between items-center gap-6">
          <p className="text-sm text-gray-400 font-medium">
            © 2026 Agency.X — All rights reserved.
          </p>
          <div className="flex gap-8 text-sm text-gray-400">
            <a href="#" className="hover:text-black transition">Privacy Policy</a>
            <a href="#" className="hover:text-black transition">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}