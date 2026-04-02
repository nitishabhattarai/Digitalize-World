// export default function Hero() {
//   return (
//     <section className="relative pt-40 pb-24 px-6 max-w-7xl mx-auto">
//       <div className="grid lg:grid-cols-2 gap-16 items-start">
//         <div>
//           <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-[0.85] mb-8">
//             SCALE <br /> 
//             <span className="serif text-blue-600 font-medium lowercase">elegantly.</span>
//           </h1>
//           <p className="text-xl text-gray-500 max-w-md leading-relaxed text-balance">
//             We build high-converting digital funnels for <span className="text-black font-semibold">SaaS Founders</span> and <span className="text-black font-semibold">E-commerce Brands</span> who have hit a ceiling.
//           </p>
//         </div>

//         <div className="space-y-12 border-l border-gray-200 pl-8">
//           <div>
//             <h3 className="text-sm uppercase tracking-widest font-bold text-blue-600 mb-2">What we do</h3>
//             <p className="text-gray-600">We replace "guessing" with data. From creative direction to technical SEO, we handle the entire growth stack so you can focus on your product.</p>
//           </div>
//           <div className="flex gap-4">
//             <button className="bg-black text-white px-8 py-4 rounded-full font-medium hover:scale-105 transition-transform">
//               Book a Strategy Call
//             </button>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

export default function Hero() {
  return (
    <section className="relative pt-44 pb-32 px-6 bg-[#fafafa]">
      <div className="max-w-4xl mx-auto text-center">
        {/* Subtle Label */}
        <div className="flex justify-center mb-10">
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-600 border border-blue-100 px-3 py-1 rounded-full bg-white shadow-sm">
            Performance First
          </span>
        </div>

        {/* Scaled Down, Elegant Header */}
        <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-zinc-900 mb-8">
          We build digital systems that <br />
          <span className="serif italic font-normal text-zinc-500">accelerate</span> your revenue.
        </h1>

        {/* Balanced Body Text */}
        <p className="text-lg md:text-xl text-zinc-500 max-w-2xl mx-auto mb-12 leading-relaxed">
          A bespoke marketing laboratory for SaaS and E-commerce. We combine high-level creative direction with rigorous data science.
        </p>

        {/* Refined Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <button className="bg-zinc-900 text-white px-8 py-3.5 rounded-full text-sm font-medium hover:bg-blue-600 transition-all duration-300">
            Start a Conversation
          </button>
          <button className="text-zinc-900 px-8 py-3.5 rounded-full text-sm font-medium border border-zinc-200 hover:bg-zinc-50 transition-all">
            View Methodology
          </button>
        </div>
      </div>

      {/* Elegant, Small Social Proof */}
      <div className="mt-24 max-w-5xl mx-auto border-t border-zinc-100 pt-10">
        <p className="text-[10px] uppercase tracking-[0.3em] text-zinc-400 text-center mb-8">Trusted by industry leaders</p>
        <div className="flex flex-wrap justify-center gap-12 opacity-40 grayscale">
          {/* Use simple text-based logos for a clean look */}
          <span className="font-bold tracking-tighter text-xl">LUMINA</span>
          <span className="font-serif italic text-xl">Velvet</span>
          <span className="font-mono text-lg font-bold underline decoration-blue-600">FORGE</span>
          <span className="font-sans font-black tracking-widest text-lg">MODERN.</span>
        </div>
      </div>
    </section>
  );
}