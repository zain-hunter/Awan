interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description?: string;
  image?: string;
}

export default function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  return (
    <section className="relative flex min-h-[44vh] items-end overflow-hidden pt-16 sm:min-h-[40vh] lg:pt-20">
      <div className="absolute inset-0">
        {image && (
          <img
            src={image}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover"
            loading="eager"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950/90 via-charcoal-950/60 to-charcoal-950/40" />
      </div>

      <div className="container-luxury relative z-10 px-5 py-11 sm:py-14 lg:px-8">
        {eyebrow && (
          <p className="animate-fade-up mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-300 sm:text-xs sm:tracking-[0.3em]">
            {eyebrow}
          </p>
        )}
        <h1
          className="animate-fade-up font-display text-3xl font-bold leading-[1.08] text-cream-50 sm:text-4xl lg:text-5xl"
          style={{ animationDelay: '0.1s' }}
        >
          {title}
        </h1>
        {description && (
          <p
            className="animate-fade-up mt-3 max-w-2xl text-sm leading-relaxed text-cream-100/80 sm:mt-4 sm:text-base"
            style={{ animationDelay: '0.2s' }}
          >
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
