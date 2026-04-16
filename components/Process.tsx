const steps = [
  { title: "Audit", desc: "We tear down your current funnels to find the leaks." },
  { title: "Strategy", desc: "A 90-day roadmap focused on ROI, not vanity metrics." },
  { title: "Execute", desc: "Our team deploys creative, ads, and code in weekly sprints." }
];

export default function Process() {
  return (
    <section className="py-24 px-6 bg-zinc-900 text-white rounded-[3rem] mx-4 mb-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
        <h2 className="text-5xl font-bold max-w-lg tracking-tighter">How we deliver <span className="serif text-[#ea580c]">results.</span></h2>
        <p className="text-zinc-400 max-w-xs uppercase text-xs tracking-widest leading-loose">
          A systematic approach to growth. No fluff. Just numbers.
        </p>
      </div>
      
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-16">
        {steps.map((step, i) => (
          <div key={i} className="relative">
            <div className="text-zinc-700 text-8xl font-black absolute -top-10 -left-4 select-none opacity-50">
              {i + 1}
            </div>
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}