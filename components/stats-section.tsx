import { Users, Briefcase, Building2, MapPin } from "lucide-react"

const stats = [
  {
    icon: Users,
    value: "5,000+",
    label: "Registered Users",
    description: "Job seekers, employers & freelancers",
  },
  {
    icon: Briefcase,
    value: "1,200+",
    label: "Jobs Matched",
    description: "Successful local connections",
  },
  {
    icon: Building2,
    value: "800+",
    label: "Local Businesses",
    description: "Actively hiring through HypeSkill",
  },
  {
    icon: MapPin,
    value: "50+",
    label: "Cities Covered",
    description: "Across multiple states in India",
  },
]

export function StatsSection() {
  return (
    <section className="py-12 sm:py-16 bg-primary">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="w-14 h-14 sm:w-16 sm:h-16 mx-auto bg-[#6B9071]/30 rounded-2xl flex items-center justify-center mb-3 sm:mb-4">
                <stat.icon className="w-7 h-7 sm:w-8 sm:h-8 text-[#AEC3B0]" />
              </div>
              <div className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-1">
                {stat.value}
              </div>
              <div className="text-sm sm:text-base font-medium text-primary-foreground mb-1">
                {stat.label}
              </div>
              <div className="text-xs sm:text-sm text-primary-foreground/60 hidden sm:block">
                {stat.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
