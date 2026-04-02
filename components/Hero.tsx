export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        <span className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-widest text-blue-600 uppercase bg-blue-50 rounded-full">
          Digital Growth Partners
        </span>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-gray-900 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          We build the <span className="text-blue-600">future</span> <br className="hidden md:block" /> of your digital brand.
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Specializing in performance marketing and bespoke digital experiences that turn visitors into lifelong customers.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button className="bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 transition-all duration-300">
            Start Your Project
          </button>
          <button className="bg-white border border-gray-200 text-gray-900 px-8 py-4 rounded-xl font-semibold hover:bg-gray-50 transition-all">
            View Our Work
          </button>
        </div>
      </div>
    </section>
  );
}