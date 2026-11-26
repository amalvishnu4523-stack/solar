const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Homeowner · Austin, TX',
    avatar: 'SJ',
    rating: 5,
    text: "SolarVolt transformed our home's energy completely. Our electricity bill dropped from $280 to just $40 a month. The installation team was professional and finished in a single day.",
    color: 'from-orange-500 to-yellow-500',
  },
  {
    name: 'Michael Chen',
    role: 'Business Owner · San Diego, CA',
    avatar: 'MC',
    rating: 5,
    text: "Best investment we ever made for our warehouse. ROI was achieved in under 4 years, and the savings keep growing. I can't recommend SolarVolt's commercial team enough.",
    color: 'from-blue-500 to-cyan-500',
  },
  {
    name: 'Lisa Martinez',
    role: 'Homeowner · Phoenix, AZ',
    avatar: 'LM',
    rating: 5,
    text: "The monitoring dashboard is incredible — I see exactly how much energy I'm generating in real time. Customer support has been outstanding from day one.",
    color: 'from-purple-500 to-pink-500',
  },
]

export default function Testimonials() {
  return (
    <section className="py-32 bg-[#0d0d14] relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-orange-500/20 to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-orange-600/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium px-5 py-2 rounded-full mb-6">
            Customer Stories
          </span>
          <h2 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-5">
            Loved by <span className="text-gradient">Thousands</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Don't take our word for it — here's what real customers have to say.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="card-glass rounded-3xl p-8 hover:border-white/15 hover:-translate-y-1 transition-all duration-300 flex flex-col"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>

              <p className="text-gray-300 leading-relaxed mb-8 flex-1">"{t.text}"</p>

              <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-sm font-bold flex-shrink-0`}>
                  {t.avatar}
                </div>
                <div>
                  <p className="font-bold text-white text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs mt-0.5">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className="mt-16 flex flex-wrap justify-center items-center gap-8 text-gray-600 text-sm">
          {['Google ★ 4.9', 'Trustpilot ★ 4.8', 'Yelp ★ 4.9', 'BBB A+ Rated', 'NABCEP Certified'].map((item) => (
            <span key={item} className="flex items-center gap-2">
              <span className="w-1 h-1 rounded-full bg-gray-700" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
