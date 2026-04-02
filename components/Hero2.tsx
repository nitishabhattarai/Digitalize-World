// components/HeroV2.tsx
export default function HeroV2() {
  return (
    <section className="min-h-screen flex items-center px-6 pt-20">
      <div className="max-w-7xl mx-auto w-full grid md:grid-cols-12 gap-12 items-end">
        
        {/* Large Headline */}
        <div className="md:col-span-8">
          <h1 className="text-[12vw] md:text-[8vw] leading-[0.9] font-black tracking-tighter text-zinc-900 uppercase">
            Make <br />
            <span className="text-zinc-400">Noise.</span> <br />
            Get <span className="italic font-serif text-blue-600">Paid.</span>
          </h1>
        </div>

        {/* Descriptive Text & CTA */}
        <div className="md:col-span-4 pb-4">
          <div className="border-l-2 border-blue-600 pl-6">
            <p className="text-xl text-zinc-600 mb-8 leading-relaxed">
              We are a creative-first digital agency that treats marketing like high-frequency trading. Fast, aggressive, and profitable.
            </p>
            <button className="group flex items-center gap-3 text-lg font-bold hover:gap-5 transition-all">
              WORK WITH US 
              <span className="bg-zinc-900 text-white p-3 rounded-full group-hover:bg-blue-600 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
              </span>
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}