// components/BentoServices.tsx
export default function BentoServices() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-6 md:grid-rows-2 gap-4 h-full">
        
        {/* Main Focus Card */}
        <div className="md:col-span-4 md:row-span-2 bg-zinc-900 rounded-[2.5rem] p-12 text-white relative overflow-hidden group">
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div>
              <span className="text-blue-400 font-mono text-sm uppercase tracking-widest">Core Strategy</span>
              <h3 className="text-4xl md:text-6xl font-medium mt-4 tracking-tight">Performance <br/> Marketing.</h3>
            </div>
            <p className="text-zinc-400 max-w-sm text-lg">We don't just buy ads; we engineer growth through behavioral data and creative testing.</p>
          </div>
          {/* Subtle Background Glow */}
          <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-blue-600/20 blur-[100px] group-hover:bg-blue-600/40 transition-all duration-700" />
        </div>

        {/* SEO Card */}
        <div className="md:col-span-2 bg-blue-50 rounded-[2.5rem] p-8 border border-blue-100 flex flex-col justify-between hover:bg-blue-100 transition-colors cursor-pointer">
          <div className="bg-white w-12 h-12 rounded-2xl flex items-center justify-center shadow-sm">
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
          </div>
          <div>
            <h4 className="text-2xl font-bold text-zinc-900">SEO</h4>
            <p className="text-zinc-600 mt-2">Visibility that converts.</p>
          </div>
        </div>

        {/* Content Card */}
        <div className="md:col-span-2 bg-zinc-100 rounded-[2.5rem] p-8 flex flex-col justify-between hover:scale-[0.98] transition-transform">
          <div className="bg-zinc-900 w-12 h-12 rounded-2xl flex items-center justify-center text-white">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
          </div>
          <h4 className="text-2xl font-bold text-zinc-900 mt-4">Content</h4>
        </div>

      </div>
    </section>
  );
}