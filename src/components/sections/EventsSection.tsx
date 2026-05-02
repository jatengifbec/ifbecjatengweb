import { getUpcomingEvents } from '@/data/events';
import { getEventWhatsAppUrl } from '@/data/site';
import RevealOnScroll from '@/components/ui/RevealOnScroll';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import Link from 'next/link';

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function formatDateShort(dateStr: string): { day: string; month: string } {
  const date = new Date(dateStr);
  return {
    day: date.getDate().toString(),
    month: date.toLocaleDateString('id-ID', { month: 'short' }).toUpperCase(),
  };
}

export default function EventsSection() {
  const upcomingEvents = getUpcomingEvents();

  return (
    <section className="section-padding bg-charcoal texture-overlay" aria-label="Upcoming Events">
      <div className="container-wide mx-auto relative z-10">
        <SectionHeading
          badge="Events"
          title="Upcoming Events"
          subtitle="Join us at our next event. Connect with F&B professionals, discover new opportunities, and be part of the hospitality community."
          dark
        />

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {upcomingEvents.slice(0, 4).map((event, index) => {
            const dateShort = formatDateShort(event.date);
            const whatsappUrl = getEventWhatsAppUrl(event.title);

            return (
              <RevealOnScroll key={event.slug} delay={index * 100}>
                <article className="group bg-charcoal-light rounded-2xl border border-ivory/10 overflow-hidden card-hover hover:border-gold/20 flex flex-col h-full">
                  <div className="p-6 md:p-8 flex-1">
                    <div className="flex items-start gap-5">
                      {/* Date Badge */}
                      <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-gold/10 flex flex-col items-center justify-center">
                        <span className="font-heading text-xl font-bold text-gold leading-none">
                          {dateShort.day}
                        </span>
                        <span className="text-[10px] font-medium text-gold/70 tracking-wider">
                          {dateShort.month}
                        </span>
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <span className="badge badge-gold mb-2">{event.category}</span>
                        <h3 className="font-heading text-lg font-semibold text-ivory mb-2 group-hover:text-gold transition-colors">
                          <Link href={`/events/${event.slug}`} className="hover:underline underline-offset-4">
                            {event.title}
                          </Link>
                        </h3>
                        <p className="text-sm text-ivory/50 leading-relaxed line-clamp-2">
                          {event.description}
                        </p>
                      </div>
                    </div>

                    {/* Meta */}
                    <div className="mt-4 pt-4 border-t border-ivory/5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ivory/40">
                      <span className="flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        {formatDate(event.date)}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {event.venue}, {event.city}
                      </span>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="px-6 md:px-8 pb-6 md:pb-8 flex gap-3">
                    <Button
                      href={`/events/${event.slug}`}
                      variant="ghost"
                      size="sm"
                      className="flex-1 justify-center text-ivory/60 border border-ivory/10 hover:border-ivory/20 hover:text-ivory hover:bg-ivory/5"
                    >
                      Details
                    </Button>
                    <Button
                      id={`event-whatsapp-${event.slug}`}
                      href={whatsappUrl}
                      external
                      variant="primary"
                      size="sm"
                      className="flex-1 justify-center"
                      ariaLabel={`Ask about ${event.title} via WhatsApp`}
                    >
                      {event.registrationOpen ? 'Register' : 'Ask Admin'}
                    </Button>
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>

        <RevealOnScroll delay={400}>
          <div className="text-center mt-10">
            <Button href="/events" variant="outline" size="md" className="border-ivory/30 text-ivory hover:bg-ivory hover:text-charcoal">
              View All Events
            </Button>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
