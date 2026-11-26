export default function ImageBanner() {
  return (
    <section className="relative h-[500px] overflow-hidden">
      {/* Background image */}
      <img
        src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=1920&q=80&auto=format&fit=crop"
        alt="Large solar farm aerial"
        className="w-full h-full object-cover"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0f] via-[#0a0a0f]/70 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 flex items-center">
        <div className="max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-xl">
            <p className="text-orange-400 font-semibold text-sm uppercase tracking-widest mb-4">
              The Future is Now
            </p>
            <h2 className="text-5xl md:text-6xl font-black text-white leading-tight mb-6">
              500 MW of Clean<br />
              <span className="text-gradient">Energy Installed</span>
            </h2>
            <p className="text-gray-400 text-lg mb-8">
              From single-home rooftops to sprawling commercial solar farms — SolarVolt delivers at every scale.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-yellow-400 hover:from-orange-400 hover:to-yellow-300 text-black font-bold px-7 py-3.5 rounded-full transition-all duration-300 glow"
            >
              Start Your Project
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
