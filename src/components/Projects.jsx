const projects = [
  {
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80&auto=format&fit=crop',
    title: 'Smith Family Residence',
    location: 'Austin, TX',
    capacity: '12 kW',
    savings: '$220/mo',
    type: 'Residential',
    border: 'border-orange-500/20',
    tagColor: 'bg-orange-500/20 text-orange-300',
  },
  {
    image: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=700&q=80&auto=format&fit=crop',
    title: 'GreenTech Manufacturing',
    location: 'Dallas, TX',
    capacity: '250 kW',
    savings: '$4,500/mo',
    type: 'Commercial',
    border: 'border-blue-500/20',
    tagColor: 'bg-blue-500/20 text-blue-300',
  },
  {
    image: 'https://images.unsplash.com/photo-1548337138-e87d889cc369?w=700&q=80&auto=format&fit=crop',
    title: 'Riverside High School',
    location: 'Phoenix, AZ',
    capacity: '80 kW',
    savings: '$1,800/mo',
    type: 'Educational',
    border: 'border-green-500/20',
    tagColor: 'bg-green-500/20 text-green-300',
  },
  {
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=700&q=80&auto=format&fit=crop',
    title: 'Sunrise Shopping Mall',
    location: 'Las Vegas, NV',
    capacity: '400 kW',
    savings: '$7,200/mo',
    type: 'Commercial',
    border: 'border-purple-500/20',
    tagColor: 'bg-purple-500/20 text-purple-300',
  },
  {
    image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=700&q=80&auto=format&fit=crop',
    title: 'Maple Grove Community',
    location: 'Denver, CO',
    capacity: '500 kW',
    savings: '$9,000/mo',
    type: 'Community Solar',
    border: 'border-rose-500/20',
    tagColor: 'bg-rose-500/20 text-rose-300',
  },
  {
    image: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=700&q=80&auto=format&fit=crop',
    title: 'Sunnyside Farm',
    location: 'Fresno, CA',
    capacity: '150 kW',
    savings: '$3,200/mo',
    type: 'Agricultural',
    border: 'border-yellow-500/20',
    tagColor: 'bg-yellow-500/20 text-yellow-300',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="py-32 bg-[#0a0a0f] relative overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-white/5 to-transparent" />
      <div className="absolute left-1/2 top-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 bg-orange-600/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium px-5 py-2 rounded-full mb-6">
            Our Work
          </span>
          <h2 className="text-5xl md:text-6xl font-black tracking-tight text-white mb-5">
            Featured <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-xl mx-auto">
            Real installations across America. Real savings, real impact.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div
              key={p.title}
              className={`group relative bg-[#0d0d14] border ${p.border} rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-300 hover:shadow-2xl hover:shadow-orange-500/5`}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d14] via-transparent to-transparent" />
                {/* Type badge over image */}
                <span className={`absolute top-4 left-4 text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm ${p.tagColor}`}>
                  {p.type}
                </span>
              </div>

              {/* Body */}
              <div className="p-6">
                <h3 className="text-lg font-bold text-white mb-1">{p.title}</h3>
                <p className="text-gray-500 text-sm flex items-center gap-1 mb-5">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                  {p.location}
                </p>

                <div className="flex justify-between pt-4 border-t border-white/5">
                  <div>
                    <p className="text-xs text-gray-600 mb-1">System Size</p>
                    <p className="text-white font-bold">{p.capacity}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-gray-600 mb-1">Monthly Savings</p>
                    <p className="font-bold text-green-400">{p.savings}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
