'use client';
import { useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const STORY_CHAPTERS = [
  {
    number: '01',
    eyebrow: 'THE ORIGIN',
    headline: 'Born from the Hustle.\nRooted in Nature.',
    paragraphs: [
      'We were two founders — one Gujarati, one Marwari — with a shared love for food, a sweet tooth, and lives consumed by the corporate grind.',
      'Like most of us, we wanted to eat better. But we never wanted to give up the things we loved.',
      'That’s where SUMOSTA began.',
    ],
    imageRight: false,
    image: '/images/yatin.jpeg',
    imageAlt: 'Yatin Narechania — Co-founder',
    image2: '/images/rishabh.jpeg',
    imageAlt2: 'Rishabh Makharia — Co-founder',
    imagePosition: 'center 20%',
    imagePosition2: 'center top',
  },
  {
    number: '02',
    eyebrow: 'THE SUMOSTA PHILOSOPHY',
    headline: 'Indulgence that cares.',
    paragraphs: [
      'We believe eating well shouldn’t mean eating less of what you love. It should mean choosing better ingredients, more honest food, and goodness that feels as good as it tastes.',
      'Not restriction. Not compromise. Just a more thoughtful way to indulge.',
    ],
    imageRight: true,
    image: '/images/our-story/2.png',
    imageAlt: 'Raw honeycomb in a stoneware bowl — a mindful, thoughtful indulgence',
  },
  {
    number: '03',
    eyebrow: 'FROM NATURE, WITH NOTHING TO HIDE',
    headline: 'Real ingredients.\nNo shortcuts.',
    paragraphs: [
      'From wild, raw honey gathered from India’s forest ecosystems, to 100% natural botanical flower teas, to wholesome, high-protein and fibre-rich Edma beans — every SUMOSTA product begins with nature and stays true to it.',
      'No unnecessary additives. No shortcuts. Just real ingredients, thoughtfully sourced and made for everyday living.',
    ],
    imageRight: false,
    image: '/images/our-story/4.png',
    imageAlt: 'SUMOSTA products with forest elements — honey, botanical teas, Edma beans',
  },
  {
    number: '04',
    eyebrow: 'A LITTLE MORE GOOD IN EVERY DAY',
    headline: 'Different rituals.\nOne philosophy.',
    paragraphs: [
      'A spoonful of honey. A cup of flowers steeped in warmth. A bowl of nourishing Edma beans.',
      'Different rituals. One philosophy.',
      'SUMOSTA is for those who want to savour life, nourish themselves, and never feel that choosing better means giving something up.',
    ],
    imageRight: true,
    image: '/images/our-story/5.png',
    imageAlt: 'SUMOSTA honey being drizzled onto sourdough — a daily ritual',
  },
];

const FOUNDERS = [
  {
    name: 'Yatin Narechania',
    title: 'Founder & CEO',
    badge: 'The Brain of SUMOSTA',
    image: '/images/yatin.jpeg',
    imageFit: 'cover' as const,
    imagePosition: 'center 20%',
    stance: 'Handling the heavy lifting behind Strategy, Product Development, and Finance.',
    profile: 'If SUMOSTA were a perfectly balanced recipe, Yatin is the master chef holding the measuring spoons. As the strategic brain, he refuses to compromise on lab-tested purity, obsesses over product formulations, and ensures unit economics are as clean as the ingredient labels — a classic Gujarati superpower. He channels the true Sumo mindset by bringing absolute calm, focus, and structural vision to the product roadmap.',
    fueledBy: 'A morning ritual of cup of botanical tea with raw honey and plans bigger than the morning.',
  },
  {
    name: 'Rishabh Makharia',
    title: 'Co-Founder & COO',
    badge: 'The Soul of SUMOSTA',
    image: '/images/rishabh.jpeg',
    imageFit: 'cover' as const,
    imagePosition: 'center top',
    stance: 'Dominating the ring in Business Operations, Logistics, and Sales.',
    profile: 'If Yatin is the blueprint, Rishabh is the engine that drives it forward. As the living soul of the brand, Rishabh turns grand ideas into reality, manages the wild logistics of sourcing from India\'s most remote forests, and makes sure SUMOSTA products land seamlessly on your dining table. With an inherent Marwari drive for relentless hustle and relationship-building, he\'s the energetic force making sure our "indulgence that cares" reaches every corner of the country.',
    fueledBy: 'Pure adrenaline, sales hustle, crunchy Edma Beans and a sweet tooth with zero chill.',
  },
];

export default function AboutPage() {
  useEffect(() => {
    const reveal = () => {
      document.querySelectorAll('[data-reveal]').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92 && r.bottom > 0) {
          el.classList.add('revealed');
        }
      });
    };
    window.addEventListener('scroll', reveal, { passive: true });
    reveal();
    return () => window.removeEventListener('scroll', reveal);
  }, []);

  return (
    <div className="bg-cream text-charcoal font-satoshi min-h-screen">

      {/* Dark hero */}
      <section className="relative h-[48vh] min-h-[340px] md:h-[60vh] md:min-h-[420px] bg-midnight overflow-hidden">
        <Image
          src="/images/home/about-hero-honeycomb.jpg"
          fill
          alt="Dark honeycomb close-up"
          priority
          sizes="100vw"
          style={{ objectFit: 'cover' }}
        />
        <div
          className="absolute inset-0"
          aria-hidden="true"
          style={{ background: 'linear-gradient(to bottom, rgba(26,21,14,0.35), rgba(26,21,14,0.2) 45%, rgba(26,21,14,0.75))' }}
        />
        <div className="relative h-full flex items-center justify-center text-center px-5 md:px-6">
          <div data-reveal>
            <p className="font-satoshi uppercase tracking-[0.2em] text-honey-300 font-bold text-[11px] md:text-[13px] mb-3 md:mb-4">
              Our Story
            </p>
            <h1 className="font-clash font-extrabold text-cream leading-[1.1] m-0" style={{ fontSize: 'clamp(1.75rem,6vw,4.5rem)' }}>
              Goodness, without giving up<br />the good stuff.
            </h1>
          </div>
        </div>
      </section>

      {/* Story chapters — mobile: consistent image → text rhythm across all
          five chapters (natural DOM order). Desktop: alternates image left /
          right via CSS `order` in the sum-story-row media query below. */}
      <div className="max-w-content mx-auto px-5 md:px-6 py-14 md:py-20">
        {STORY_CHAPTERS.map((ch, i) => (
          <div
            key={i}
            data-image-right={ch.imageRight ? 'true' : 'false'}
            className={`sum-story-row grid grid-cols-1 gap-6 md:gap-10 ${
              i < STORY_CHAPTERS.length - 1 ? 'mb-14 md:mb-24' : ''
            }`}
          >
            <div data-reveal className="sum-story-image">
              {ch.image2 ? (
                <div className="relative aspect-[4/3] rounded-xl md:rounded-2xl overflow-hidden grid grid-cols-2 gap-1.5 md:gap-2 bg-sand">
                  <div className="relative">
                    <Image
                      src={ch.image}
                      fill
                      alt={ch.imageAlt}
                      sizes="(min-width: 768px) 25vw, 50vw"
                      style={{ objectFit: 'cover', objectPosition: ch.imagePosition ?? 'center' }}
                    />
                  </div>
                  <div className="relative">
                    <Image
                      src={ch.image2}
                      fill
                      alt={ch.imageAlt2 ?? ''}
                      sizes="(min-width: 768px) 25vw, 50vw"
                      style={{ objectFit: 'cover', objectPosition: ch.imagePosition2 ?? 'center' }}
                    />
                  </div>
                </div>
              ) : (
                <div className="relative aspect-[4/3] rounded-xl md:rounded-2xl overflow-hidden">
                  <Image
                    src={ch.image}
                    fill
                    alt={ch.imageAlt}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              )}
            </div>
            <div
              data-reveal
              className="sum-story-text flex flex-col justify-center"
            >
              <div className="flex items-center gap-2.5 md:gap-3 mb-3 md:mb-4">
                <span className="font-clash font-extrabold text-sand text-4xl md:text-5xl leading-none">
                  {ch.number}
                </span>
                <p className="font-satoshi uppercase tracking-[0.15em] text-honey-500 font-bold text-[11px] m-0">
                  {ch.eyebrow}
                </p>
              </div>
              <h2
                className="font-clash font-extrabold text-charcoal mb-4 md:mb-6 whitespace-pre-line leading-[1.15]"
                style={{ fontSize: 'clamp(1.5rem,3vw,2.5rem)' }}
              >
                {ch.headline}
              </h2>
              {ch.paragraphs.map((para, pi) => (
                <p
                  key={pi}
                  className={`font-satoshi text-[14px] md:text-[15px] leading-[1.65] md:leading-[1.8] text-bark ${
                    pi < ch.paragraphs.length - 1 ? 'mb-3 md:mb-4' : ''
                  }`}
                >
                  {para}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Pull quote — the signature line from Our Story */}
      <div className="bg-cream-warm px-5 md:px-6 py-10 md:py-12">
        <div data-reveal className="max-w-[760px] mx-auto text-center">
          <p
            className="font-bespoke italic text-charcoal leading-[1.4] m-0 font-bold"
            style={{ fontSize: 'clamp(1.1rem,2.4vw,1.75rem)' }}
          >
            Because the best kind of indulgence is the kind that cares.
          </p>
          <p className="font-satoshi text-[12px] md:text-[13px] text-earth mt-3 md:mt-4 font-semibold italic">
            — Yatin &amp; Rishabh, Founders of SUMOSTA
          </p>
        </div>
      </div>

      {/* Founders */}
      <div className="bg-cream py-14 md:py-20 px-5 md:px-6">
        <div className="max-w-content mx-auto">
          <div data-reveal className="text-center mb-10 md:mb-16">
            <p className="font-satoshi uppercase tracking-[0.15em] text-honey-500 font-bold text-[11px] md:text-xs mb-3 md:mb-4">
              Meet the Founders
            </p>
            <h2
              className="font-clash font-extrabold text-charcoal mb-4 md:mb-5 leading-[1.15]"
              style={{ fontSize: 'clamp(1.5rem,4vw,3.2rem)' }}
            >
              Meet the Heavyweights Behind SUMOSTA.
            </h2>
            <p className="font-satoshi text-sm md:text-base text-bark max-w-[680px] mx-auto leading-[1.6] md:leading-[1.75]">
              When a Gujarati and a Marwari team up to launch a food brand, two things are absolutely guaranteed: the numbers will always balance, and the food will always taste phenomenal. We stepped into the SUMOSTA ring to prove that you can conquer the modern daily hustle without giving up the joy of eating.
            </p>
          </div>

          <div className="sum-founders-grid grid grid-cols-1 gap-6 md:gap-8 items-stretch auto-rows-fr">
            {FOUNDERS.map((f) => (
              <div
                key={f.name}
                data-reveal
                className="bg-cream-warm rounded-[16px] md:rounded-[20px] border border-sand p-6 md:p-10 flex flex-col gap-4 md:gap-5 h-full"
              >
                <div className="flex items-center gap-4 md:gap-5">
                  <div
                    className="relative w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden shrink-0 border-2 border-honey-400 bg-honey-200"
                  >
                    <Image
                      src={f.image}
                      fill
                      alt={f.name}
                      sizes="80px"
                      style={{ objectFit: f.imageFit, objectPosition: f.imagePosition }}
                    />
                  </div>
                  <div>
                    <h3 className="font-clash font-extrabold text-charcoal text-lg md:text-xl mb-0.5">
                      {f.name}
                    </h3>
                    <p className="font-satoshi text-[12px] md:text-[13px] text-honey-500 font-bold mb-1">
                      {f.title}
                    </p>
                    <span className="inline-block bg-honey-100 text-honey-600 font-satoshi text-[10px] md:text-[11px] font-bold px-2 md:px-2.5 py-0.5 rounded-full tracking-[0.05em]">
                      {f.badge}
                    </span>
                  </div>
                </div>
                <div className="bg-cream rounded-lg px-3 md:px-4 py-2.5 md:py-3 border-l-[3px] border-honey-400">
                  <p className="font-satoshi uppercase tracking-[0.12em] text-honey-500 font-bold text-[10px] md:text-[11px] mb-1">
                    The Sumo Stance
                  </p>
                  <p className="font-satoshi text-[13px] md:text-sm text-bark leading-[1.55] md:leading-[1.6] m-0">{f.stance}</p>
                </div>
                <p className="font-satoshi text-[14px] md:text-[15px] text-bark leading-[1.65] md:leading-[1.8] m-0">{f.profile}</p>
                <p className="font-satoshi text-[12px] md:text-[13px] text-earth m-0 mt-auto">
                  <span className="font-bold text-charcoal">Fueled By: </span>
                  {f.fueledBy}
                </p>
              </div>
            ))}
          </div>

          <div
            data-reveal
            className="text-center mt-10 md:mt-14 px-5 md:px-6 py-8 md:py-10 bg-charcoal rounded-[16px] md:rounded-[20px]"
          >
            <p
              className="font-bespoke italic text-cream leading-[1.6] md:leading-[1.75] max-w-[720px] mx-auto m-0"
              style={{ fontSize: 'clamp(0.9375rem,1.8vw,1.25rem)' }}
            >
              &ldquo;We&apos;re not just building SUMOSTA; we&apos;re living it. Born from our own sweet teeth and a desire to feel good about what we eat, we&apos;re bringing together nature&apos;s finest ingredients for indulgences that love you back. Good taste. Good ingredients. Good energy. Welcome to the ring!&rdquo;
            </p>
            <p className="font-satoshi text-[12px] md:text-[13px] text-honey-400 mt-4 md:mt-5 font-semibold">
              — Yatin &amp; Rishabh, Co-Founders
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-charcoal py-14 md:py-20 px-5 md:px-6 text-center">
        <h2
          className="font-clash font-extrabold text-cream mb-4 md:mb-5 leading-[1.15]"
          style={{ fontSize: 'clamp(1.5rem,3.5vw,2.8rem)' }}
        >
          Ready to indulge a little better?
        </h2>
        <p className="font-satoshi text-sm md:text-base text-earth-light mb-6 md:mb-8 max-w-[640px] mx-auto leading-[1.65]">
          Discover nature-inspired goodness that brings together delicious indulgence, thoughtful ingredients, and everyday nourishment.
        </p>
        <Link
          href="/shop"
          className="btn-honey inline-flex items-center gap-2.5"
        >
          Shop the SUMOSTA Collection →
        </Link>
      </div>

      <style>{`
        [data-reveal] { opacity: 0; transform: translateY(28px); transition: opacity 0.7s ease, transform 0.7s ease; }
        [data-reveal].revealed { opacity: 1; transform: none; }
        @media (prefers-reduced-motion: reduce) {
          [data-reveal] { opacity: 1; transform: none; transition: none; }
        }
        @media (min-width: 768px) {
          .sum-founders-grid { grid-template-columns: repeat(2,1fr) !important; }
          .sum-story-row { grid-template-columns: 1fr 1fr !important; gap: 64px !important; }
          /* Desktop-only alternation. On mobile, DOM order (image, then text)
             is preserved so the whole page reads image → text × 5. */
          .sum-story-row[data-image-right="true"]  .sum-story-image { order: 2; }
          .sum-story-row[data-image-right="true"]  .sum-story-text  { order: 1; }
          .sum-story-row[data-image-right="false"] .sum-story-image { order: 1; }
          .sum-story-row[data-image-right="false"] .sum-story-text  { order: 2; }
        }
      `}</style>
    </div>
  );
}
