import { Link } from 'react-router-dom';
import { MdLocationOn } from 'react-icons/md';
import { FaBed, FaBath } from 'react-icons/fa';

export default function ListingItem({ listing }) {
  return (
    <Link to={`/listing/${listing._id}`} className='group block'>
      <article className='card-estate'>
        <div className='relative overflow-hidden aspect-[4/3]'>
          <img
            src={listing.imageUrls[0] || 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&auto=format&fit=crop'}
            alt={listing.name}
            loading='lazy'
            className='w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]'
          />
          <div className='absolute top-3 left-3 flex gap-1.5'>
            <span className={`px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase ${
              listing.type === 'rent' ? 'bg-charcoal text-ivory' : 'bg-gold text-white'
            }`}>
              {listing.type === 'rent' ? 'Rent' : 'Sale'}
            </span>
            {listing.offer && (
              <span className='bg-white text-gold px-2.5 py-1 text-[10px] font-bold tracking-widest uppercase'>
                Offer
              </span>
            )}
          </div>
        </div>
        <div className='p-4'>
          <p className='font-serif text-[1.05rem] font-medium text-charcoal dark:text-ivory leading-snug mb-1.5 line-clamp-1 group-hover:text-gold transition-colors duration-200'>
            {listing.name}
          </p>
          <div className='flex items-center gap-1 mb-3'>
            <MdLocationOn className='text-gold shrink-0' size={13} />
            <p className='text-xs text-estate-muted line-clamp-1'>{listing.address}</p>
          </div>
          <div className='flex items-center justify-between'>
            <p className='font-semibold text-charcoal dark:text-ivory text-sm'>
              ${listing.offer
                ? listing.discountPrice.toLocaleString('en-US')
                : listing.regularPrice.toLocaleString('en-US')}
              {listing.type === 'rent' && (
                <span className='text-xs font-normal text-estate-muted'> /mo</span>
              )}
            </p>
            <div className='flex items-center gap-3 text-estate-muted text-xs'>
              <span className='flex items-center gap-1'>
                <FaBed size={11} className='text-gold/70' />
                {listing.bedrooms}
              </span>
              <span className='flex items-center gap-1'>
                <FaBath size={11} className='text-gold/70' />
                {listing.bathrooms}
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
