import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import SwiperCore from 'swiper';
import { useSelector } from 'react-redux';
import { Navigation, Thumbs } from 'swiper/modules';
import 'swiper/css/bundle';
import {
  FaBath, FaBed, FaChair, FaMapMarkerAlt, FaParking, FaShare, FaCheck,
} from 'react-icons/fa';
import Contact from '../components/Contact';

SwiperCore.use([Navigation, Thumbs]);

function SkeletonDetail() {
  return (
    <div className='min-h-screen bg-ivory dark:bg-estate-dark-bg pt-16 animate-pulse'>
      <div className='h-[55vh] skeleton' />
      <div className='max-w-5xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8'>
        <div className='md:col-span-2 space-y-4'>
          <div className='h-8 skeleton rounded w-3/4' />
          <div className='h-4 skeleton rounded w-1/2' />
          <div className='h-24 skeleton rounded' />
        </div>
        <div className='h-48 skeleton rounded' />
      </div>
    </div>
  );
}

export default function Listing() {
  const [listing, setListing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [contact, setContact] = useState(false);
  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  const params = useParams();
  const { currentUser } = useSelector((state) => state.user);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        setLoading(true);
        const res = await fetch(`/api/listing/get/${params.listingId}`);
        const data = await res.json();
        if (data.success === false) { setError(true); setLoading(false); return; }
        setListing(data);
        setLoading(false);
      } catch {
        setError(true);
        setLoading(false);
      }
    };
    fetchListing();
  }, [params.listingId]);

  if (loading) return <SkeletonDetail />;
  if (error) return (
    <div className='min-h-screen bg-ivory dark:bg-estate-dark-bg pt-32 flex flex-col items-center justify-center gap-4'>
      <div className='w-10 h-px bg-gold' />
      <p className='font-serif text-2xl text-charcoal dark:text-ivory'>Property not found</p>
      <p className='text-estate-muted text-sm'>This listing may have been removed.</p>
    </div>
  );
  if (!listing) return null;

  const displayPrice = listing.offer ? listing.discountPrice : listing.regularPrice;

  return (
    <main className='min-h-screen bg-ivory dark:bg-estate-dark-bg'>
      {/* Gallery */}
      <div className='relative pt-16 group/gallery'>
        {/* custom nav */}
        <button
          id='listing-prev'
          className='absolute left-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center bg-charcoal/70 backdrop-blur-sm border border-gold/40 text-gold hover:bg-gold hover:text-white hover:border-gold transition-all duration-200 opacity-0 group-hover/gallery:opacity-100'
          aria-label='Previous'
        >
          <svg width='14' height='14' viewBox='0 0 14 14' fill='none'><path d='M9 2L4 7L9 12' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round'/></svg>
        </button>
        <button
          id='listing-next'
          className='absolute right-4 top-1/2 -translate-y-1/2 z-10 w-11 h-11 flex items-center justify-center bg-charcoal/70 backdrop-blur-sm border border-gold/40 text-gold hover:bg-gold hover:text-white hover:border-gold transition-all duration-200 opacity-0 group-hover/gallery:opacity-100'
          aria-label='Next'
        >
          <svg width='14' height='14' viewBox='0 0 14 14' fill='none'><path d='M5 2L10 7L5 12' stroke='currentColor' strokeWidth='1.8' strokeLinecap='round' strokeLinejoin='round'/></svg>
        </button>

        <Swiper
          navigation={{ prevEl: '#listing-prev', nextEl: '#listing-next' }}
          thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
          className='h-[55vh] min-h-[380px]'
        >
          {listing.imageUrls.map((url, i) => (
            <SwiperSlide key={i}>
              <div
                className='h-full bg-cover bg-center'
                style={{ backgroundImage: `url(${url})` }}
              />
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Share button */}
        <button
          onClick={() => {
            navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2500);
          }}
          className='absolute top-24 right-5 z-10 w-10 h-10 bg-white/90 dark:bg-charcoal/90 backdrop-blur-sm shadow-card flex items-center justify-center hover:bg-white transition-colors duration-200'
          aria-label='Share listing'
        >
          <FaShare size={14} className='text-charcoal dark:text-ivory' />
        </button>
        {copied && (
          <div className='absolute top-36 right-5 z-10 bg-charcoal text-white text-xs px-3 py-1.5 shadow-card'>
            Link copied!
          </div>
        )}

        {/* Thumbnails */}
        {listing.imageUrls.length > 1 && (
          <Swiper
            onSwiper={setThumbsSwiper}
            slidesPerView={Math.min(listing.imageUrls.length, 5)}
            spaceBetween={4}
            watchSlidesProgress
            className='h-16 mt-1'
          >
            {listing.imageUrls.map((url, i) => (
              <SwiperSlide key={i} className='cursor-pointer opacity-60 hover:opacity-100 transition-opacity'>
                <div className='h-full bg-cover bg-center' style={{ backgroundImage: `url(${url})` }} />
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </div>

      {/* Detail */}
      <div className='max-w-6xl mx-auto px-6 py-12'>
        <div className='grid md:grid-cols-3 gap-10'>
          {/* Left: main info */}
          <div className='md:col-span-2 space-y-7'>
            {/* Badges + title */}
            <div>
              <div className='flex gap-2 mb-3'>
                <span className={`px-3 py-1 text-xs font-bold tracking-widest uppercase ${
                  listing.type === 'rent' ? 'bg-charcoal text-ivory' : 'bg-gold text-white'
                }`}>
                  {listing.type === 'rent' ? 'For Rent' : 'For Sale'}
                </span>
                {listing.offer && (
                  <span className='bg-gold-pale text-gold px-3 py-1 text-xs font-bold tracking-widest uppercase'>
                    ${(+listing.regularPrice - +listing.discountPrice).toLocaleString()} Off
                  </span>
                )}
              </div>
              <h1 className='font-serif text-3xl md:text-4xl text-charcoal dark:text-ivory leading-tight'>
                {listing.name}
              </h1>
              <p className='flex items-center gap-1.5 mt-3 text-estate-muted text-sm'>
                <FaMapMarkerAlt className='text-gold shrink-0' size={13} />
                {listing.address}
              </p>
            </div>

            {/* Price (mobile) */}
            <div className='md:hidden'>
              <p className='font-serif text-3xl font-semibold text-gold'>
                ${displayPrice.toLocaleString('en-US')}
                {listing.type === 'rent' && <span className='text-sm font-normal text-estate-muted'> / month</span>}
              </p>
            </div>

            {/* Specs */}
            <div className='grid grid-cols-2 sm:grid-cols-4 gap-3'>
              {[
                { icon: FaBed, label: `${listing.bedrooms} ${listing.bedrooms > 1 ? 'Beds' : 'Bed'}` },
                { icon: FaBath, label: `${listing.bathrooms} ${listing.bathrooms > 1 ? 'Baths' : 'Bath'}` },
                { icon: FaParking, label: listing.parking ? 'Parking' : 'No Parking', muted: !listing.parking },
                { icon: FaChair, label: listing.furnished ? 'Furnished' : 'Unfurnished', muted: !listing.furnished },
              ].map(({ icon: Icon, label, muted }) => (
                <div key={label} className={`flex flex-col items-center gap-1.5 p-3 bg-white dark:bg-estate-dark-card shadow-card text-center ${muted ? 'opacity-50' : ''}`}>
                  <Icon className='text-gold' size={18} />
                  <span className='text-xs text-charcoal dark:text-ivory font-medium'>{label}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            <div>
              <div className='w-6 h-px bg-gold mb-4' />
              <h2 className='font-serif text-xl text-charcoal dark:text-ivory mb-3'>About This Property</h2>
              <p className='text-estate-muted leading-relaxed text-sm'>{listing.description}</p>
            </div>

            {/* Features list */}
            <div>
              <h2 className='font-serif text-xl text-charcoal dark:text-ivory mb-4'>Features & Amenities</h2>
              <ul className='grid grid-cols-2 gap-2'>
                {[
                  listing.parking && 'Dedicated Parking',
                  listing.furnished && 'Fully Furnished',
                  'Modern Kitchen',
                  'Natural Lighting',
                  listing.bedrooms > 3 && 'Multiple Bedrooms',
                  listing.bathrooms > 2 && 'Ensuite Bathrooms',
                ].filter(Boolean).map((feat) => (
                  <li key={feat} className='flex items-center gap-2 text-sm text-charcoal dark:text-ivory'>
                    <FaCheck size={10} className='text-gold shrink-0' />
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: sticky price + contact */}
          <aside className='md:sticky md:top-24 self-start space-y-5'>
            <div className='bg-white dark:bg-estate-dark-card shadow-card p-6'>
              <p className='font-serif text-3xl font-semibold text-gold'>
                ${displayPrice.toLocaleString('en-US')}
              </p>
              {listing.type === 'rent' && (
                <p className='text-estate-muted text-xs mt-1'>per month</p>
              )}
              {listing.offer && (
                <p className='text-sm text-estate-muted line-through mt-1'>
                  ${listing.regularPrice.toLocaleString('en-US')}
                </p>
              )}

              <div className='w-full h-px bg-estate-border dark:bg-estate-dark-border my-5' />

              <div className='space-y-2 text-sm'>
                <div className='flex justify-between text-charcoal dark:text-ivory'>
                  <span className='text-estate-muted'>Type</span>
                  <span className='capitalize'>{listing.type}</span>
                </div>
                <div className='flex justify-between text-charcoal dark:text-ivory'>
                  <span className='text-estate-muted'>Bedrooms</span>
                  <span>{listing.bedrooms}</span>
                </div>
                <div className='flex justify-between text-charcoal dark:text-ivory'>
                  <span className='text-estate-muted'>Bathrooms</span>
                  <span>{listing.bathrooms}</span>
                </div>
              </div>

              {currentUser && listing.userRef !== currentUser._id && !contact && (
                <button
                  onClick={() => setContact(true)}
                  className='btn-gold w-full mt-5'
                >
                  Contact Agent
                </button>
              )}
              {!currentUser && (
                <p className='text-xs text-estate-muted mt-4 text-center'>
                  <a href='/sign-in' className='text-gold hover:underline'>Sign in</a> to contact the agent.
                </p>
              )}
            </div>

            {contact && (
              <div className='bg-white dark:bg-estate-dark-card shadow-card p-6'>
                <Contact listing={listing} />
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
