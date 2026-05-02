import { activities } from '@/data/activities';
import RevealOnScroll from '@/components/ui/RevealOnScroll';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';

export default function ActivitiesSection() {
  return (
    <section className="section-padding bg-ivory" aria-label="Ongoing Activities">
      <div className="container-wide mx-auto">
        <SectionHeading
          badge="Programs"
          title="Ongoing Activities"
          subtitle="IFBEC JATENG organizes structured programs that create real value for F&B professionals, brands, and the hospitality community."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {activities.map((activity, index) => (
            <RevealOnScroll key={activity.id} delay={index * 80}>
              <article className="group bg-white rounded-2xl border border-sand/20 overflow-hidden card-hover h-full flex flex-col">
                {/* Card Top */}
                <div className="p-6 md:p-8 flex-1">
                  <div className="flex items-start justify-between mb-4">
                    <span className="text-3xl">{activity.icon}</span>
                    <span
                      className={`badge ${
                        activity.status === 'active'
                          ? 'badge-forest'
                          : activity.status === 'seasonal'
                          ? 'badge-gold'
                          : 'badge-coffee'
                      }`}
                    >
                      {activity.status}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg md:text-xl font-semibold text-charcoal mb-1 group-hover:text-gold transition-colors">
                    {activity.title}
                  </h3>
                  <p className="text-xs text-gold font-medium uppercase tracking-wider mb-3">
                    {activity.category}
                  </p>
                  <p className="text-sm text-coffee-light leading-relaxed">
                    {activity.description}
                  </p>
                </div>

                {/* Card Bottom */}
                <div className="px-6 md:px-8 pb-6 md:pb-8 pt-0">
                  <Button
                    href="/activities"
                    variant="ghost"
                    size="sm"
                    className="w-full justify-center border border-sand/30 hover:border-gold/30"
                  >
                    Learn More
                  </Button>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
