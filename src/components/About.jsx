const highlights = [
  { value: '5,000+', label: 'Installations Completed', icon: '🏠' },
  { value: '12,500t', label: 'CO₂ Emissions Saved', icon: '🌱' },
  { value: '98%', label: 'Customer Satisfaction', icon: '⭐' },
  { value: '14 yr', label: 'Average Payback Period', icon: '💰' },
]

const features = [
  { title: 'NABCEP Certified', desc: 'Industry-leading certifications for every installer on our team.' },
  { title: '25-Year Warranty', desc: 'Full coverage on panels, inverters, and workmanship.' },
  { title: '24/7 Support', desc: 'Dedicated customer success team, always reachable.' },
  { title: 'Premium Panels', desc: 'High-efficiency monocrystalline silicon from top-tier brands.' },
]

export default function About() {
  return (
    <section id="about" className="py-32 bg-[#0d0d14] relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="absolute right-0 top-1/2 w-96 h-96 bg-orange-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
          {highlights.map((h) => (
            <div key={h.label} className="card-glass rounded-2xl p-6 text-center hover:border-orange-500/20 transition-colors">
              <div className="text-3xl mb-3">{h.icon}</div>
              <p className="text-3xl font-black text-gradient mb-1">{h.value}</p>
              <p className="text-gray-500 text-sm">{h.label}</p>
            </div>
          ))}
        </div>

        {/* Two columns */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left text */}
          <div>
            <span className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium px-5 py-2 rounded-full mb-6">
              About SolarVolt
            </span>
            <h2 className="text-5xl md:text-6xl font-black tracking-tight leading-tight mb-6">
              <span className="text-white">Powering a</span>
              <br />
              <span className="text-gradient">Greener Future</span>
            </h2>
            <p className="text-gray-400 leading-relaxed mb-5 text-lg">
              Founded in 2010, SolarVolt has been at the forefront of renewable energy in the US. We've helped over 5,000 families and businesses transition to clean, affordable solar power.
            </p>
            <p className="text-gray-500 leading-relaxed mb-10">
              Our mission is simple: make solar energy accessible to everyone while delivering world-class installation and lifetime service you can count on.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              {features.map((f) => (
                <div key={f.title} className="flex items-start gap-3">
                  <div className="w-5 h-5 mt-0.5 rounded-full bg-orange-500/20 border border-orange-500/40 flex items-center justify-center flex-shrink-0">
                    <div className="w-1.5 h-1.5 rounded-full bg-orange-400" />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">{f.title}</p>
                    <p className="text-gray-500 text-xs mt-0.5 leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — real image collage */}
          <div className="relative grid grid-cols-2 gap-4">
            {/* Large image top-left */}
            <div className="col-span-2 rounded-2xl overflow-hidden h-56 relative">
              <img
                src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80&auto=format&fit=crop"
                alt="Solar farm aerial view"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            {/* Bottom left */}
            <div className="rounded-2xl overflow-hidden h-40 relative">
              <img
                src="https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?w=600&q=80&auto=format&fit=crop"
                alt="Solar panel installation"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            {/* Bottom right — stat card */}
            <div className="rounded-2xl bg-gradient-to-br from-orange-500/20 to-yellow-500/5 border border-orange-500/20 h-40 flex flex-col items-center justify-center text-center p-4">
              <p className="text-4xl font-black text-gradient mb-1">12,500<span className="text-orange-400">t</span></p>
              <p className="text-gray-400 text-sm">CO₂ Offset</p>
              <p className="text-gray-600 text-xs mt-1">≈ 500,000 trees</p>
            </div>

            {/* Award badge overlay */}
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 bg-[#0d0d14] border border-white/10 rounded-2xl px-5 py-3 flex items-center gap-3 shadow-xl whitespace-nowrap">
              <span className="text-2xl">🏆</span>
              <div>
                <p className="text-white font-bold text-sm">Best Solar Company</p>
                <p className="text-gray-500 text-xs">2024 Award Winner</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
