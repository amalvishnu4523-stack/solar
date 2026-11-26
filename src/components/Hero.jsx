export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0f]">

      {/* Full-bleed background image with dark overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1920&q=80&auto=format&fit=crop"
          alt="Solar panels on rooftop"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0a0f]/60 via-[#0a0a0f]/40 to-[#0a0a0f]" />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,black,transparent)]" />

      {/* Ambient glows */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-orange-600/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 pt-32 pb-24 flex flex-col items-center text-center">

        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium px-5 py-2 rounded-full mb-8">
          <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
          Clean Energy Revolution — Join 5,000+ Households
        </div>

        {/* Headline */}
        <h1 className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-6 max-w-5xl">
          <span className="text-white">Harness the</span>
          <br />
          <span className="text-gradient">Power of the Sun</span>
        </h1>

        <p className="text-gray-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
          Cut electricity bills by up to <span className="text-white font-semibold">80%</span> with premium solar panels, expert installation, and lifetime support — all backed by a 25-year warranty.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mb-20">
          <a
            href="#contact"
            className="group flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-yellow-400 hover:from-orange-400 hover:to-yellow-300 text-black font-bold px-8 py-4 rounded-full text-lg transition-all duration-300 glow"
          >
            Get Free Quote
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="#projects"
            className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-semibold px-8 py-4 rounded-full text-lg transition-all duration-300"
          >
            View Projects
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-px bg-white/8 rounded-2xl overflow-hidden border border-white/8 w-full max-w-2xl">
          {[
            { value: '5,000+', label: 'Installations' },
            { value: '80%', label: 'Average Bill Savings' },
            { value: '25 yr', label: 'Panel Warranty' },
          ].map((stat, i) => (
            <div key={i} className="bg-[#0a0a0f]/80 backdrop-blur-sm px-6 py-6 text-center">
              <p className="text-3xl font-black text-gradient mb-1">{stat.value}</p>
              <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="mt-16 flex flex-col items-center gap-2 text-gray-600">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-gray-600 to-transparent" />
        </div>
      </div>
    </section>
  )
}
