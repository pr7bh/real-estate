import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import SwiperCore from 'swiper';
import 'swiper/css/bundle';
import { FaSearch, FaArrowRight } from 'react-icons/fa';
import { MdLocationOn } from 'react-icons/md';
import ListingItem from '../components/ListingItem';
import AnimatedSection from '../components/ui/AnimatedSection';
import CountUp from '../components/ui/CountUp';

SwiperCore.use([Navigation, Autoplay]);

const FALLBACK = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&auto=format&fit=crop';

export default function Home() {
  const [offerListings, setOfferListings] = useState([]);
  const [saleListings, setSaleListings] = useState([]);
  const [rentListings, setRentListings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [searchType, setSearchType] = useState('all');
  const heroRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [offerRes, rentRes, saleRes] = await Promise.all([
          fetch('/api/listing/get?offer=true&limit=4'),
          fetch('/api/listing/get?type=rent&limit=4'),
          fetch('/api/listing/get?type=sale&limit=4'),
        ]);
        const [offerData, rentData, saleData] = await Promise.all([
          offerRes.json(), rentRes.json(), saleRes.json(),
        ]);
        setOfferListings(offerData);
        setRentListings(rentData);
        setSaleListings(saleData);
      } catch (err) {
        console.log(err);
      }
    };
    fetchAll();
  }, []);

  // Anime.js hero entrance
  useEffect(() => {
    let cleanup;
    import('animejs').then(({ animate, stagger }) => {
      if (!heroRef.current) return;
      const els = heroRef.current.querySelectorAll('[data-hero]');
      if (!els.length) return;
      const anim = animate(els, {
        opacity: [0, 1],
        translateY: [32, 0],
        delay: stagger(120, { start: 300 }),
        duration: 900,
        ease: 'outExpo',
      });
      cleanup = () => anim?.pause?.();
    });
    return () => cleanup?.();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (searchTerm) p.set('searchTerm', searchTerm);
    if (searchType !== 'all') p.set('type', searchType);
    navigate(`/search?${p.toString()}`);
  };

  const heroImage = offerListings[0]?.imageUrls[0] || FALLBACK;

  return (
    <main className='bg-ivory dark:bg-estate-dark-bg'>
      {/* ── Hero ── */}
      <section className='relative h-screen min-h-[600px] overflow-hidden flex items-center'>
        <div
          className='absolute inset-0 bg-cover bg-center animate-hero-zoom'
          style={{ backgroundImage: `url(${heroImage})` }}
        />
        <div className='absolute inset-0 bg-gradient-to-b from-charcoal/60 via-charcoal/50 to-charcoal/70' />

        <div ref={heroRef} className='relative z-10 w-full max-w-7xl mx-auto px-6 pt-16'>
          <span data-hero className='section-label opacity-0' style={{ color: '#D4AF6B' }}>
            Premium Real Estate
          </span>

          <h1 data-hero className='font-serif text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-semibold text-white mt-4 leading-[1.05] tracking-tight opacity-0'>
            Find Your Next<br />
            <em className='not-italic text-gold-light'>Dream</em> Property
          </h1>

          <p data-hero className='text-white/70 mt-5 text-base sm:text-lg max-w-lg opacity-0'>
            Where luxury meets lifestyle — discover exceptional homes curated for discerning tastes.
          </p>

          {/* Search bar */}
          <form
            data-hero
            onSubmit={handleSearch}
            className='mt-8 flex flex-col sm:flex-row gap-0 max-w-2xl opacity-0 bg-white/10 backdrop-blur-md border border-white/20'
          >
            <div className='flex items-center gap-3 flex-1 px-5 py-4'>
              <FaSearch size={14} className='text-gold shrink-0' />
              <input
                type='text'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder='City, neighborhood or property name...'
                className='flex-1 bg-transparent text-white placeholder:text-white/50 text-sm focus:outline-none'
              />
            </div>
            <div className='flex border-t sm:border-t-0 sm:border-l border-white/20'>
              <select
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
                className='bg-transparent text-white text-sm px-4 py-4 focus:outline-none cursor-pointer appearance-none'
              >
                <option value='all' className='text-charcoal'>All Types</option>
                <option value='sale' className='text-charcoal'>For Sale</option>
                <option value='rent' className='text-charcoal'>For Rent</option>
              </select>
            </div>
            <button
              type='submit'
              className='bg-gold text-white px-8 py-4 text-sm font-medium tracking-widest uppercase hover:bg-gold-dark transition-colors duration-200 shrink-0'
            >
              Search
            </button>
          </form>

          {/* Scroll indicator */}
          <div data-hero className='mt-16 flex flex-col items-start gap-2 opacity-0'>
            <span className='text-white/40 text-xs tracking-widest uppercase'>Scroll to discover</span>
            <div className='w-px h-10 bg-gradient-to-b from-white/40 to-transparent animate-scroll-down' />
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className='bg-charcoal dark:bg-black'>
        <div className='max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8'>
          {[
            { end: 500, suffix: '+', label: 'Properties' },
            { end: 12, suffix: '', label: 'Cities' },
            { end: 98, suffix: '%', label: 'Client Satisfaction' },
            { end: 150, suffix: '+', label: 'Agents' },
          ].map(({ end, suffix, label }) => (
            <div key={label} className='text-center'>
              <p className='font-serif text-4xl font-semibold text-gold'>
                <CountUp end={end} suffix={suffix} />
              </p>
              <p className='text-ivory/50 text-xs tracking-widest uppercase mt-1'>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Swiper hero carousel ── */}
      {offerListings.length > 0 && (
        <div className='w-full h-[420px] relative group/carousel'>
          {/* custom nav buttons */}
          <button
            id='home-prev'
            className='absolute left-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center bg-charcoal/70 backdrop-blur-sm border border-gold/40 text-gold hover:bg-gold hover:text-white hover:border-gold transition-all duration-200 opacity-0 group-hover/carousel:opacity-100'
            aria-label='Previous'
          >
            <svg width='14' height='14' viewBox='0 0 14 14' fill='none'><path d='M9 2L4 7L9 12' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round'/></svg>
          </button>
          <button
            id='home-next'
            className='absolute right-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center bg-charcoal/70 backdrop-blur-sm border border-gold/40 text-gold hover:bg-gold hover:text-white hover:border-gold transition-all duration-200 opacity-0 group-hover/carousel:opacity-100'
            aria-label='Next'
          >
            <svg width='14' height='14' viewBox='0 0 14 14' fill='none'><path d='M5 2L10 7L5 12' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round'/></svg>
          </button>

          <Swiper
            navigation={{ prevEl: '#home-prev', nextEl: '#home-next' }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop={offerListings.length > 1}
            className='h-full'
          >
            {offerListings.map((listing) => (
              <SwiperSlide key={listing._id}>
                <Link to={`/listing/${listing._id}`} className='block h-full relative group'>
                  <div
                    className='h-full bg-cover bg-center group-hover:scale-[1.01] transition-transform duration-700'
                    style={{ backgroundImage: `url(${listing.imageUrls[0]})` }}
                  />
                  <div className='absolute inset-0 bg-gradient-to-t from-charcoal/70 via-transparent to-transparent' />
                  <div className='absolute bottom-0 left-0 p-8'>
                    <span className='section-label block mb-2' style={{ color: '#D4AF6B' }}>Featured Property</span>
                    <h3 className='font-serif text-2xl text-white font-medium'>{listing.name}</h3>
                    <p className='text-white/60 flex items-center gap-1 mt-1 text-sm'>
                      <MdLocationOn size={14} className='text-gold' />
                      {listing.address}
                    </p>
                  </div>
                </Link>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}

      {/* ── Listings sections ── */}
      <div className='max-w-7xl mx-auto px-6 py-20 space-y-20'>
        {offerListings.length > 0 && (
          <AnimatedSection>
            <div className='flex items-end justify-between mb-8'>
              <div>
                <span className='section-label'>Special Offers</span>
                <h2 className='font-serif text-3xl md:text-4xl text-charcoal dark:text-ivory mt-2'>Exclusive Deals</h2>
              </div>
              <Link to='/search?offer=true' className='flex items-center gap-2 text-sm text-gold hover:gap-3 transition-all duration-200 font-medium'>
                View all <FaArrowRight size={12} />
              </Link>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
              {offerListings.map((listing, i) => (
                <AnimatedSection key={listing._id} delay={i * 80}>
                  <ListingItem listing={listing} />
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>
        )}

        {rentListings.length > 0 && (
          <AnimatedSection>
            <div className='flex items-end justify-between mb-8'>
              <div>
                <span className='section-label'>For Rent</span>
                <h2 className='font-serif text-3xl md:text-4xl text-charcoal dark:text-ivory mt-2'>Places to Live</h2>
              </div>
              <Link to='/search?type=rent' className='flex items-center gap-2 text-sm text-gold hover:gap-3 transition-all duration-200 font-medium'>
                View all <FaArrowRight size={12} />
              </Link>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
              {rentListings.map((listing, i) => (
                <AnimatedSection key={listing._id} delay={i * 80}>
                  <ListingItem listing={listing} />
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>
        )}

        {saleListings.length > 0 && (
          <AnimatedSection>
            <div className='flex items-end justify-between mb-8'>
              <div>
                <span className='section-label'>For Sale</span>
                <h2 className='font-serif text-3xl md:text-4xl text-charcoal dark:text-ivory mt-2'>Properties to Own</h2>
              </div>
              <Link to='/search?type=sale' className='flex items-center gap-2 text-sm text-gold hover:gap-3 transition-all duration-200 font-medium'>
                View all <FaArrowRight size={12} />
              </Link>
            </div>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5'>
              {saleListings.map((listing, i) => (
                <AnimatedSection key={listing._id} delay={i * 80}>
                  <ListingItem listing={listing} />
                </AnimatedSection>
              ))}
            </div>
          </AnimatedSection>
        )}
      </div>

      {/* ── Trust / Brand section ── */}
      <AnimatedSection>
        <section className='bg-gold-pale dark:bg-charcoal-light py-20'>
          <div className='max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center'>
            <div>
              <span className='section-label'>Why Singh Estate</span>
              <h2 className='font-serif text-4xl md:text-5xl text-charcoal dark:text-ivory mt-3 leading-tight'>
                A Legacy of<br />Exceptional Living
              </h2>
              <p className='text-estate-muted mt-5 leading-relaxed max-w-md'>
                We don't just sell properties — we match people with places where extraordinary life happens. Our team of specialists brings deep market knowledge, discretion, and a genuine passion for architecture and design.
              </p>
              <div className='mt-8 flex flex-col sm:flex-row gap-4'>
                <Link to='/search' className='btn-gold'>Explore Properties</Link>
                <Link to='/about' className='btn-outline text-charcoal dark:text-ivory dark:border-ivory/30'>Our Story</Link>
              </div>
            </div>
            <div className='grid grid-cols-2 gap-4'>
              {[
                { title: 'Curated Listings', desc: 'Every property personally vetted by our specialists.' },
                { title: 'Expert Agents', desc: 'Seasoned professionals with local market mastery.' },
                { title: 'Private Viewings', desc: 'Exclusive, appointment-only property tours.' },
                { title: 'Full Support', desc: "From search to keys — we're with you every step." },
              ].map(({ title, desc }) => (
                <div key={title} className='bg-white dark:bg-estate-dark-card p-5 shadow-card'>
                  <div className='w-6 h-px bg-gold mb-3' />
                  <h4 className='font-serif text-sm font-semibold text-charcoal dark:text-ivory mb-1'>{title}</h4>
                  <p className='text-xs text-estate-muted leading-relaxed'>{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </AnimatedSection>

      {/* ── CTA ── */}
      <AnimatedSection>
        <section className='bg-charcoal dark:bg-black py-20 text-center'>
          <div className='max-w-2xl mx-auto px-6'>
            <span className='section-label' style={{ color: '#D4AF6B' }}>Get Started</span>
            <h2 className='font-serif text-4xl text-white mt-3'>Ready to Find Your Home?</h2>
            <p className='text-ivory/50 mt-4'>
              Browse hundreds of exceptional properties and connect with expert agents today.
            </p>
            <div className='flex flex-col sm:flex-row gap-4 justify-center mt-8'>
              <Link to='/search' className='btn-gold'>Browse Properties</Link>
              <Link to='/sign-up' className='inline-flex items-center justify-center border border-ivory/30 text-ivory px-6 py-3 text-sm font-medium tracking-widest uppercase hover:bg-ivory hover:text-charcoal transition-all duration-200'>
                Create Account
              </Link>
            </div>
          </div>
        </section>
      </AnimatedSection>
    </main>
  );
}
