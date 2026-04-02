// const services = [
//   {
//     title: "Search Strategy",
//     desc: "Dominating search results with advanced SEO and keyword intelligence.",
//     icon: (
//       <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
//       </svg>
//     ),
//   },
//   {
//     title: "Paid Acquisition",
//     desc: "Scaling revenue through high-intent PPC and social advertising campaigns.",
//     icon: (
//       <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
//       </svg>
//     ),
//   },
//   {
//     title: "Content Marketing",
//     desc: "Creating stories that resonate and drive organic community growth.",
//     icon: (
//       <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
//       </svg>
//     ),
//   },
// ];

// export default function Services() {
//   return (
//     <section id="services" className="py-24 bg-gray-50 px-6">
//       <div className="max-w-7xl mx-auto">
//         <div className="mb-16">
//           <h2 className="text-3xl font-bold mb-4">Our Services</h2>
//           <p className="text-gray-600">Tailored solutions for modern businesses.</p>
//         </div>
//         <div className="grid md:grid-cols-3 gap-8">
//           {services.map((item, idx) => (
//             <div key={idx} className="group p-10 bg-white rounded-3xl border border-gray-100 transition-all duration-300 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-100/50">
//               <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
//                 {item.icon}
//               </div>
//               <h3 className="text-xl font-bold mb-3">{item.title}</h3>
//               <p className="text-gray-500 leading-relaxed">{item.desc}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

const services = [
  { id: '01', name: 'Paid Acquisition', desc: 'Direct response campaigns that scale profitably.' },
  { id: '02', name: 'SEO & Content', desc: 'Owning the organic real estate in your niche.' },
  { id: '03', name: 'Conversion Design', desc: 'High-performance landing pages that close.' }
];

export default function Services() {
  return (
    <section className="py-32 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 border-b border-zinc-100 pb-20">
          <div className="md:col-span-4">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-blue-600 mb-4">Expertise</h2>
            <p className="text-2xl font-medium tracking-tight">How we help you win.</p>
          </div>
          <div className="md:col-span-8 space-y-12">
            {services.map((item) => (
              <div key={item.id} className="group flex gap-8 items-start">
                <span className="text-xs font-mono text-zinc-300 mt-1">{item.id}</span>
                <div>
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-blue-600 transition-colors">{item.name}</h3>
                  <p className="text-zinc-500 max-w-md">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}