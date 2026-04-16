export default function CTA() {
  return (
    <section className="py-40 px-6 text-center bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Subtle decorative element */}
        <div className="w-12 h-[1px] bg-[#c5a059] mx-auto mb-10" />

        <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-zinc-900 mb-8 leading-tight">
          Ready to engineer <br /> 
          <span className="serif italic font-normal text-[#ea580c]">your digital dominance?</span>
        </h2>

        <p className="text-zinc-500 mb-12 max-w-xl mx-auto text-base md:text-lg leading-relaxed">
          We combine bespoke development, technical SEO, and social strategy 
          to build high-growth systems. We are currently accepting 
          <span className="text-zinc-900 font-semibold"> two new partners</span> for the upcoming quarter.
        </p>

        <div className="flex flex-col items-center gap-6">
          <button className="bg-[#ea580c] text-white px-12 py-4 rounded-full text-sm font-bold hover:bg-[#c2410c] hover:shadow-[0_15px_30px_rgba(234,88,12,0.15)] transition-all duration-300">
            Apply for a Strategy Audit
          </button>
          
          <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-400 font-bold">
            Average response time: 24 Hours
          </p>
        </div>
      </div>
    </section>
  );
}