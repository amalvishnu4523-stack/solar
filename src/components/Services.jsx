const services = [
  {
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80&auto=format&fit=crop',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
        <polyline strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} points="9 22 9 12 15 12 15 22"/>
      </svg>
    ),
    title: 'Residential Solar',
    desc: "Custom rooftop systems tailored to your home's exact energy profile. Slash bills, raise property value, go green.",
    tag: 'Most Popular',
    iconColor: 'text-orange-400',
    iconBg: 'bg-orange-500/15 border-orange-500/20',
    border: 'border-orange-500/20 hover:border-orange-500/40',
  },
  {
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=600&q=80&auto=format&fit=crop',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-6 h-6">
        <rect strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} x="2" y="7" width="20" height="14" rx="2"/>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/>
      </svg>
    ),
    title: 'Commercial Solar',
    desc: 'Large-scale solutions for businesses and warehouses. Maximize ROI with smart, scalable solar infrastructure.',
    tag: null,
    iconColor: 'text-blue-400',
    iconBg: 'bg-blue-500/15 border-blue-500/20',
    border: 'border-blue-500/20 hover:border-blue-500/40',
  },
  {
    image: 'https://images.unsplash.com/photo-1593941707874-ef25b8b4a92b?w=600&q=80&auto=format&fit=crop',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
      </svg>
    ),
    title: 'Battery Storage',
    desc: 'Store surplus solar energy with next-gen battery systems. Keep your power flowing day and night.',
    tag: null,
    iconColor: 'text-green-400',
    iconBg: 'bg-green-500/15 border-green-500/20',
    border: 'border-green-500/20 hover:border-green-500/40',
  },
  {
    image: 'https://images.unsplash.com/photo-1548337138-e87d889cc369?w=600&q=80&auto=format&fit=crop',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-6 h-6">
        <circle strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} cx="12" cy="12" r="3"/>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14"/>
      </svg>
    ),
    title: 'Energy Monitoring',
    desc: 'Real-time dashboards track generation, consumption, and savings. Know exactly what your system is doing.',
    tag: null,
    iconColor: 'text-purple-400',
    iconBg: 'bg-purple-500/15 border-purple-500/20',
    border: 'border-purple-500/20 hover:border-purple-500/40',
  },
  {
    image: 'https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?w=600&q=80&auto=format&fit=crop',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-6 h-6">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z"/>
      </svg>
    ),
    title: 'Maintenance & Repair',
    desc: 'Expert servicing and panel cleaning to keep your system at peak efficiency every season of the year.',
    tag: null,
    iconColor: 'text-yellow-400',
    iconBg: 'bg-yellow-500/15 border-yellow-500/20',
    border: 'border-yellow-500/20 hover:border-yellow-500/40',
  },
  {
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80&auto=format&fit=crop',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-6 h-6">
        <circle strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} cx="12" cy="12" r="10"/>
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
      </svg>
    ),
    title: 'Grid Integration',
    desc: 'Connect seamlessly to the grid. Earn credits by selling surplus energy through net metering programs.',
    tag: null,
    iconColor: 'text-rose-400',
    iconBg: 'bg-rose-500/15 border-rose-500/20',
    border: 'border-rose-500/20 hover:border-rose-500/40',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-32 bg-[#0a0a0f] relative overflow-hidden">
      <div className="absolute left-0 top-1/2 w-96 h-96 bg-orange-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium px-5 py-2 rounded-full mb-6">
            What We Offer
          </span>
          <h2 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-5">
            End-to-End <span className="text-gradient">Solar Services</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto leading-relaxed">
            Everything you need to go solar — from the first consultation to decades of support.
          </p>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className={`group relative bg-[#0d0d14] border ${s.border} rounded-3xl overflow-hidden hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40 transition-all duration-300`}
            >
              {/* Image */}
              <div className="relative h-40 overflow-hidden">
                <img
                  src={s.image}
                  alt={s.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d14] via-[#0d0d14]/30 to-transparent" />
                {s.tag && (
                  <span className="absolute top-3 right-3 text-xs font-bold bg-orange-500 text-white px-3 py-1 rounded-full">
                    {s.tag}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-6 pt-5">
                <div className={`w-11 h-11 ${s.iconBg} ${s.iconColor} border rounded-xl flex items-center justify-center mb-4`}>
                  {s.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{s.desc}</p>
                <div className="mt-5 flex items-center gap-1 text-sm font-semibold text-gray-600 group-hover:text-orange-400 transition-colors">
                  Learn more
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
