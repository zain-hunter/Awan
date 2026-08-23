import { Star, Quote } from 'lucide-react';

interface Testimonial {
  quote: string;
  name: string;
  location: string;
}

const testimonials: Testimonial[] = [
  {
    quote: 'Excellent sofa quality and very professional finishing. The team was responsive and helpful throughout.',
    name: 'Sample Testimonial',
    location: 'Lahore',
  },
  {
    quote: 'The custom design was exactly what we wanted. Great fabric selection and comfortable seating.',
    name: 'Sample Testimonial',
    location: 'Islamabad',
  },
  {
    quote: 'Very good fabric quality and comfortable furniture. Happy with the overall experience.',
    name: 'Sample Testimonial',
    location: 'Karachi',
  },
];

export default function Testimonials() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <div className="container-luxury">
        <div className="mb-12 text-center">
          <p className="section-eyebrow">Customer Feedback</p>
          <h2 className="heading-2xl">What People Say</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-charcoal-500">
            Sample testimonials shown for demonstration. Real customer reviews will replace these.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial, idx) => (
            <figure
              key={idx}
              className="reveal relative flex flex-col rounded-2xl border border-charcoal-200/60 bg-cream-50 p-7 shadow-sm"
              style={{ transitionDelay: `${idx * 120}ms` }}
            >
              <Quote className="mb-4 h-8 w-8 text-gold-300" />
              <blockquote className="flex-1 text-sm leading-relaxed text-charcoal-700">
                "{testimonial.quote}"
              </blockquote>
              <div className="mt-5 flex items-center gap-1 text-gold-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <figcaption className="mt-4 border-t border-charcoal-200/50 pt-4">
                <p className="text-sm font-semibold text-charcoal-900">{testimonial.name}</p>
                <p className="text-xs text-charcoal-500">{testimonial.location}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
