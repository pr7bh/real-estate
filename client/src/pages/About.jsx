import { Link } from 'react-router-dom';
import AnimatedSection from '../components/ui/AnimatedSection';

const VALUES = [
  { title: 'Curatorial Excellence', body: 'Every property in our portfolio is hand-selected by our team. We list fewer homes so each one receives the attention it deserves.' },
  { title: 'Transparent Service', body: 'No hidden fees, no surprises. We believe great real estate relationships are built on honest communication and clear expectations.' },
  { title: 'Lasting Relationships', body: 'Our clients return for every transaction because we treat each one as a long-term partner, not a single sale.' },
];

const TEAM = [
  { name: 'Prabhjot Singh', role: 'Founder & Principal Broker', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop' },
  { name: 'Aisha Kapoor', role: 'Head of Acquisitions', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop' },
  { name: 'Marcus Chen', role: 'Senior Property Advisor', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop' },
];

export default function About() {
  return (
    <main className='min-h-screen bg-ivory dark:bg-estate-dark-bg pt-16'>
      {/* Hero */}
      <section className='relative h-[55vh] min-h-[400px] flex items-end overflow-hidden'>
        <img
          src='https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&auto=format&fit=crop'
          alt='About Singh Estate'
          className='absolute inset-0 w-full h-full object-cover'
        />
        <div className='absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-transparent' />
        <div className='relative z-10 max-w-5xl mx-auto px-6 pb-14 w-full'>
          <span className='section-label' style={{ color: '#D4AF6B' }}>Our Story</span>
          <h1 className='font-serif text-4xl md:text-5xl text-white mt-3 leading-tight'>
            A Different Kind<br />of Estate Agency
          </h1>
        </div>
      </section>

      {/* Mission */}
      <AnimatedSection>
        <section className='max-w-5xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center'>
          <div>
            <div className='w-8 h-px bg-gold mb-8' />
            <p className='font-serif text-2xl text-charcoal dark:text-ivory leading-relaxed'>
              "We founded Singh Estate on a simple belief: buying or selling a home should feel exceptional — not stressful."
            </p>
            <p className='text-estate-muted mt-6 leading-relaxed'>
              Since 2018 we have helped hundreds of families and investors find their perfect property across the country. Our approach combines deep market expertise with the kind of attentive, personalised service that larger agencies simply cannot offer.
            </p>
          </div>
          <div className='relative'>
            <img
              src='https://images.unsplash.com/photo-1560185893-a55cbc8c57e8?w=800&auto=format&fit=crop'
              alt='Interior'
              className='w-full aspect-[4/3] object-cover shadow-card-hover'
            />
            <div className='absolute -bottom-5 -left-5 w-28 h-28 bg-gold/10 border border-gold/30 hidden md:block' />
          </div>
        </section>
      </AnimatedSection>

      {/* Values */}
      <AnimatedSection>
        <section className='bg-white dark:bg-estate-dark-card py-20'>
          <div className='max-w-5xl mx-auto px-6'>
            <div className='text-center mb-14'>
              <span className='section-label'>What We Stand For</span>
              <h2 className='font-serif text-3xl text-charcoal dark:text-ivory mt-3'>Our Core Values</h2>
            </div>
            <div className='grid md:grid-cols-3 gap-8'>
              {VALUES.map(({ title, body }) => (
                <div key={title} className='border-t-2 border-gold pt-6'>
                  <h3 className='font-serif text-lg text-charcoal dark:text-ivory mb-3'>{title}</h3>
                  <p className='text-estate-muted text-sm leading-relaxed'>{body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* Stats */}
      <AnimatedSection>
        <section className='bg-charcoal py-16'>
          <div className='max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center'>
            {[
              { value: '500+', label: 'Properties Sold' },
              { value: '$2B+', label: 'Total Value Transacted' },
              { value: '98%', label: 'Client Satisfaction' },
              { value: '7+', label: 'Years of Excellence' },
            ].map(({ value, label }) => (
              <div key={label}>
                <p className='font-serif text-4xl text-gold'>{value}</p>
                <p className='text-ivory/50 text-xs tracking-widest uppercase mt-2'>{label}</p>
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      {/* Team */}
      <AnimatedSection>
        <section className='max-w-5xl mx-auto px-6 py-20'>
          <div className='text-center mb-14'>
            <span className='section-label'>The People Behind It</span>
            <h2 className='font-serif text-3xl text-charcoal dark:text-ivory mt-3'>Meet Our Team</h2>
          </div>
          <div className='grid md:grid-cols-3 gap-8'>
            {TEAM.map(({ name, role, img }) => (
              <div key={name} className='group text-center'>
                <div className='overflow-hidden mb-5'>
                  <img
                    src={img}
                    alt={name}
                    className='w-full aspect-[3/4] object-cover object-top group-hover:scale-105 transition-transform duration-700'
                  />
                </div>
                <p className='font-serif text-lg text-charcoal dark:text-ivory'>{name}</p>
                <p className='text-estate-muted text-sm mt-1'>{role}</p>
                <div className='w-6 h-px bg-gold mx-auto mt-3' />
              </div>
            ))}
          </div>
        </section>
      </AnimatedSection>

      {/* CTA */}
      <AnimatedSection>
        <section className='bg-white dark:bg-estate-dark-card py-20 text-center'>
          <div className='max-w-xl mx-auto px-6'>
            <div className='w-8 h-px bg-gold mx-auto mb-8' />
            <h2 className='font-serif text-3xl text-charcoal dark:text-ivory mb-4'>Ready to Find Your Home?</h2>
            <p className='text-estate-muted mb-8'>Browse our curated portfolio of exceptional properties or get in touch with our team today.</p>
            <div className='flex flex-col sm:flex-row gap-3 justify-center'>
              <Link to='/search' className='btn-gold'>Browse Properties</Link>
              <Link to='/search' className='btn-outline text-charcoal dark:text-ivory dark:border-ivory/30'>Contact Us</Link>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </main>
  );
}
