// // const targets = [
// //   {
// //     who: "SaaS Founders",
// //     benefit: "Lower your CAC (Customer Acquisition Cost) by 40% through targeted LinkedIn and Search funnels.",
// //   },
// //   {
// //     who: "E-comm Brands",
// //     benefit: "Scale from 6 to 7 figures monthly using our proprietary 'Creative Testing Framework'.",
// //   },
// //   {
// //     who: "B2B Enterprises",
// //     benefit: "Generate high-intent leads that actually close, not just 'clicks' and 'impressions'.",
// //   }
// // ];

// // export default function Benefits() {
// //   return (
// //     <section className="py-24 bg-white px-6">
// //       <div className="max-w-7xl mx-auto">
// //         <h2 className="text-4xl font-bold mb-16 tracking-tight">Who thrives with us —</h2>
// //         <div className="grid md:grid-cols-3 gap-12">
// //           {targets.map((item, i) => (
// //             <div key={i} className="group border-t border-black pt-8">
// //               <span className="text-5xl font-extrabold text-gray-100 group-hover:text-blue-50 transition-colors duration-500">0{i+1}</span>
// //               <h4 className="text-2xl font-bold mt-4 mb-4">{item.who}</h4>
// //               <p className="text-gray-500 leading-relaxed">{item.benefit}</p>
// //             </div>
// //           ))}
// //         </div>
// //       </div>
// //     </section>
// //   );
// // }

// const audiences = [
//   {
//     category: "SaaS & Tech",
//     title: "Velocity for Founders",
//     benefit: "We reduce churn and lower CAC through behavioral-led ad funnels. Perfect for Series A+ startups needing to prove scalable unit economics.",
//     tags: ["LTV Optimization", "Product-Led Growth"]
//   },
//   {
//     category: "E-commerce",
//     title: "Scale for Modern Brands",
//     benefit: "Moving beyond 'boosted posts'. We build full-funnel ecosystems on Meta, TikTok, and Google that maintain 4x+ ROAS at scale.",
//     tags: ["Creative Testing", "Retention"]
//   },
//   {
//     category: "B2B Enterprise",
//     title: "Precision Lead Gen",
//     benefit: "Forget 'mqls'. We build systems that generate high-intent pipeline for sales teams using account-based marketing (ABM).",
//     tags: ["ABM", "LinkedIn Mastery"]
//   }
// ];

// export default function Benefits() {
//   return (
//     <section className="py-32 px-6 bg-[#fafafa]">
//       <div className="max-w-5xl mx-auto">
//         {/* Section Header */}
//         <div className="mb-24">
//           <h2 className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-600 mb-6">
//             The Advantage
//           </h2>
//           <h3 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900 max-w-xl">
//             Strategic growth for <br />
//             <span className="serif italic font-normal text-zinc-500">ambitious</span> organizations.
//           </h3>
//         </div>

//         {/* Benefits List */}
//         <div className="space-y-24">
//           {audiences.map((item, i) => (
//             <div key={i} className="grid md:grid-cols-12 gap-8 items-start border-b border-zinc-100 pb-16 last:border-0">
//               {/* Left Column: The "Who" */}
//               <div className="md:col-span-4">
//                 <span className="text-[10px] font-mono text-zinc-400 block mb-2">0{i + 1} //</span>
//                 <h4 className="text-lg font-bold text-zinc-900 uppercase tracking-tight">{item.category}</h4>
//               </div>

//               {/* Right Column: The "Benefit" */}
//               <div className="md:col-span-8">
//                 <h5 className="text-2xl font-medium text-zinc-900 mb-4">{item.title}</h5>
//                 <p className="text-lg text-zinc-500 leading-relaxed mb-6 max-w-2xl">
//                   {item.benefit}
//                 </p>
                
//                 {/* Subtle Tags */}
//                 <div className="flex gap-3">
//                   {item.tags.map(tag => (
//                     <span key={tag} className="text-[10px] font-medium text-zinc-400 border border-zinc-200 px-2 py-1 rounded">
//                       {tag}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

const audiences = [
  {
    category: "SaaS & Tech",
    title: "Scale Beyond Series A",
    benefit: "We architect growth engines that turn user acquisition into a predictable science. By optimizing every stage of the funnel, we help you hit your next milestone with efficiency.",
    metrics: "40% Lower CAC",
  },
  {
    category: "E-commerce",
    title: "Direct-to-Consumer Mastery",
    benefit: "From creative-first ad strategies to high-performance landing pages. We build the infrastructure that allows brands to scale from 6 to 8 figures.",
    metrics: "4.5x Avg. ROAS",
  },
  {
    category: "B2B Enterprise",
    title: "Precision Pipeline",
    benefit: "Account-based marketing for complex sales cycles. We generate the high-intent conversations your sales team actually wants to have.",
    metrics: "3x Pipeline Velocity",
  }
];

export default function Benefits() {
  return (
    <section className="py-32 px-6 bg-white border-t border-zinc-100">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-20">
          
          {/* Left Side: Sticky Content */}
          <div className="lg:w-1/3 lg:sticky lg:top-32 h-fit">
            <span className="text-[10px] font-bold tracking-[0.3em] text-blue-600 uppercase mb-6 block">
              Strategic Alignment
            </span>
            <h2 className="text-4xl font-light tracking-tight text-zinc-900 mb-6 leading-tight">
              We partner with <br />
              <span className="serif italic">the ambitious.</span>
            </h2>
            <p className="text-zinc-500 text-sm leading-relaxed max-w-xs">
              Generic strategies produce generic results. We build bespoke systems for three specific verticals.
            </p>
          </div>

          {/* Right Side: The Reveal Cards */}
          <div className="lg:w-2/3 space-y-12">
            {audiences.map((item, i) => (
              <div 
                key={i} 
                className="group relative p-10 rounded-[2rem] border border-zinc-100 bg-[#fafafa] hover:bg-white hover:border-blue-100 hover:shadow-2xl hover:shadow-blue-50/50 transition-all duration-500"
              >
                <div className="flex justify-between items-start mb-12">
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">
                    Vertical / 0{i + 1}
                  </span>
                  <div className="px-3 py-1 rounded-full bg-white border border-zinc-100 text-[10px] font-bold text-blue-600 shadow-sm">
                    {item.metrics}
                  </div>
                </div>

                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-400 mb-4 group-hover:text-zinc-900 transition-colors">
                  {item.category}
                </h3>
                
                <h4 className="text-3xl font-medium text-zinc-900 mb-6 tracking-tight">
                  {item.title}
                </h4>

                <p className="text-zinc-500 leading-relaxed max-w-xl group-hover:text-zinc-600 transition-colors">
                  {item.benefit}
                </p>

                {/* Subtle Arrow Detail */}
                <div className="mt-8 flex items-center gap-2 text-zinc-400 group-hover:text-blue-600 transition-all">
                  <span className="text-[10px] font-bold uppercase tracking-widest">Explore Solutions</span>
                  <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}