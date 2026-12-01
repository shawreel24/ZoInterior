import { ABOUT_IMAGE } from '../data/projects';

const PHILOSOPHY_POINTS = [
  {
    number: '01',
    title: 'Personal',
    description: 'Designed around your needs and way of life.',
  },
  {
    number: '02',
    title: 'Timeless',
    description: 'Natural palettes and enduring materials.',
  },
  {
    number: '03',
    title: 'Thoughtful',
    description: 'Every detail has a reason to be there.',
  },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-t border-[#E2DDD4] bg-[#F2EFE9]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 py-20 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Large Interior Photograph */}
          <div className="lg:col-span-6">
            <div className="aspect-[4/5] sm:aspect-[4/4] lg:aspect-[4/5] w-full overflow-hidden bg-[#EAE5DC]">
              <img
                src={ABOUT_IMAGE.src}
                alt={ABOUT_IMAGE.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.015]"
              />
            </div>
          </div>

          {/* Right Column: Studio Story & Philosophy */}
          <div className="lg:col-span-6">
            <p className="text-[11px] tracking-[0.22em] uppercase text-[#7A6F61] mb-4">
              A Little About Us
            </p>

            <h2
              id="about-heading"
              className="font-serif text-4xl sm:text-5xl leading-[1.12] tracking-[-0.01em] text-[#22201E] mb-7"
            >
              Design with feeling.
              <br />
              Made for living.
            </h2>

            <div className="space-y-4 text-[15.5px] leading-[1.75] text-[#5C5750] mb-10">
              <p>
                Based in Aizawl, Mizoram, ZO INTERIOR &amp; CO. is an interior
                design studio creating homes and commercial spaces that feel warm,
                calm, and luxurious &ndash; spaces that are beautiful to look at,
                and comfortable to live in every day.
              </p>
              <p>
                Our work is defined by light-filled rooms, warm neutrals, natural
                wood, stone, and thoughtful details. We take the time to listen to
                how you live, how you work, what you love, and how you want your
                space to feel.
              </p>
              <p>
                We don&apos;t just deliver a project &ndash; we build long-term
                trust. At ZO INTERIOR &amp; CO., you are not just a client; you
                are a partner in the design, and a part of our story.
              </p>
            </div>

            {/* Three Philosophy Pillars */}
            <div className="border-t border-[#D8D0C5] pt-8 grid grid-cols-1 sm:grid-cols-3 gap-7">
              {PHILOSOPHY_POINTS.map((point) => (
                <div key={point.number}>
                  <h3 className="font-serif text-lg text-[#22201E] mb-2">
                    {point.number} &middot; {point.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#5C5750]">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
