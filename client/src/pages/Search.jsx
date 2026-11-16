import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaSearch, FaTimes, FaSlidersH } from 'react-icons/fa';
import ListingItem from '../components/ListingItem';
import AnimatedSection from '../components/ui/AnimatedSection';

function SkeletonCard() {
  return (
    <div className='card-estate'>
      <div className='aspect-[4/3] skeleton' />
      <div className='p-4 space-y-2'>
        <div className='h-4 skeleton rounded w-3/4' />
        <div className='h-3 skeleton rounded w-1/2' />
        <div className='h-4 skeleton rounded w-1/3 mt-3' />
      </div>
    </div>
  );
}

export default function Search() {
  const navigate = useNavigate();
  const [sidebardata, setSidebardata] = useState({
    searchTerm: '', type: 'all', parking: false,
    furnished: false, offer: false, sort: 'createdAt', order: 'desc',
  });
  const [loading, setLoading] = useState(false);
  const [listings, setListings] = useState([]);
  const [showMore, setShowMore] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(location.search);
    setSidebardata({
      searchTerm: p.get('searchTerm') || '',
      type: p.get('type') || 'all',
      parking: p.get('parking') === 'true',
      furnished: p.get('furnished') === 'true',
      offer: p.get('offer') === 'true',
      sort: p.get('sort') || 'createdAt',
      order: p.get('order') || 'desc',
    });
    const fetchListings = async () => {
      setLoading(true);
      setShowMore(false);
      const res = await fetch(`/api/listing/get?${p.toString()}`);
      const data = await res.json();
      setShowMore(data.length > 8);
      setListings(data);
      setLoading(false);
    };
    fetchListings();
  }, [location.search]);

  const handleChange = (e) => {
    const { id, value, checked } = e.target;
    if (['all', 'rent', 'sale'].includes(id)) return setSidebardata({ ...sidebardata, type: id });
    if (['parking', 'furnished', 'offer'].includes(id)) return setSidebardata({ ...sidebardata, [id]: checked });
    if (id === 'searchTerm') return setSidebardata({ ...sidebardata, searchTerm: value });
    if (id === 'sort_order') {
      const [sort, order] = value.split('_');
      return setSidebardata({ ...sidebardata, sort: sort || 'createdAt', order: order || 'desc' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    p.set('searchTerm', sidebardata.searchTerm);
    p.set('type', sidebardata.type);
    p.set('parking', sidebardata.parking);
    p.set('furnished', sidebardata.furnished);
    p.set('offer', sidebardata.offer);
    p.set('sort', sidebardata.sort);
    p.set('order', sidebardata.order);
    navigate(`/search?${p.toString()}`);
    setDrawerOpen(false);
  };

  const onShowMoreClick = async () => {
    const p = new URLSearchParams(location.search);
    p.set('startIndex', listings.length);
    const data = await (await fetch(`/api/listing/get?${p.toString()}`)).json();
    if (data.length < 9) setShowMore(false);
    setListings([...listings, ...data]);
  };

  const FilterContent = () => (
    <form onSubmit={handleSubmit} className='flex flex-col gap-7'>
      {/* Search */}
      <div>
        <label className='text-xs font-semibold tracking-widest uppercase text-estate-muted block mb-3'>Search</label>
        <div className='flex items-center gap-2 border-b border-estate-border dark:border-estate-dark-border pb-2'>
          <FaSearch size={12} className='text-gold shrink-0' />
          <input
            type='text'
            id='searchTerm'
            value={sidebardata.searchTerm}
            onChange={handleChange}
            placeholder='Location, property...'
            className='flex-1 bg-transparent text-sm placeholder:text-estate-muted focus:outline-none text-charcoal dark:text-ivory'
          />
          {sidebardata.searchTerm && (
            <button type='button' onClick={() => setSidebardata({ ...sidebardata, searchTerm: '' })}>
              <FaTimes size={11} className='text-estate-muted hover:text-gold' />
            </button>
          )}
        </div>
      </div>

      {/* Type */}
      <div>
        <label className='text-xs font-semibold tracking-widest uppercase text-estate-muted block mb-3'>Property Type</label>
        <div className='space-y-2.5'>
          {[['all', 'All Types'], ['sale', 'For Sale'], ['rent', 'For Rent']].map(([val, label]) => (
            <label key={val} className='flex items-center gap-3 cursor-pointer group'>
              <div className={`w-4 h-4 border flex items-center justify-center transition-all duration-200 ${
                sidebardata.type === val ? 'border-gold bg-gold' : 'border-estate-border dark:border-estate-dark-border group-hover:border-gold'
              }`}>
                {sidebardata.type === val && <div className='w-1.5 h-1.5 bg-white' />}
              </div>
              <input type='checkbox' id={val} className='sr-only' checked={sidebardata.type === val} onChange={handleChange} />
              <span className='text-sm text-charcoal dark:text-ivory'>{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Amenities */}
      <div>
        <label className='text-xs font-semibold tracking-widest uppercase text-estate-muted block mb-3'>Amenities</label>
        <div className='space-y-2.5'>
          {[['parking', 'Parking'], ['furnished', 'Furnished'], ['offer', 'Special Offer']].map(([id, label]) => (
            <label key={id} className='flex items-center gap-3 cursor-pointer group'>
              <div className={`w-4 h-4 border flex items-center justify-center transition-all duration-200 ${
                sidebardata[id] ? 'border-gold bg-gold' : 'border-estate-border dark:border-estate-dark-border group-hover:border-gold'
              }`}>
                {sidebardata[id] && <div className='w-1.5 h-1.5 bg-white' />}
              </div>
              <input type='checkbox' id={id} className='sr-only' checked={sidebardata[id]} onChange={handleChange} />
              <span className='text-sm text-charcoal dark:text-ivory'>{label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <label className='text-xs font-semibold tracking-widest uppercase text-estate-muted block mb-3'>Sort By</label>
        <select
          id='sort_order'
          onChange={handleChange}
          value={`${sidebardata.sort}_${sidebardata.order}`}
          className='w-full bg-transparent border-b border-estate-border dark:border-estate-dark-border pb-2 text-sm text-charcoal dark:text-ivory focus:outline-none focus:border-gold cursor-pointer appearance-none'
        >
          <option value='regularPrice_desc'>Price: High to Low</option>
          <option value='regularPrice_asc'>Price: Low to High</option>
          <option value='createdAt_desc'>Newest First</option>
          <option value='createdAt_asc'>Oldest First</option>
        </select>
      </div>

      <button type='submit' className='btn-gold w-full'>Apply Filters</button>
    </form>
  );

  return (
    <div className='min-h-screen bg-ivory dark:bg-estate-dark-bg pt-16'>
      {/* Page header */}
      <div className='bg-charcoal py-14 px-6'>
        <div className='max-w-7xl mx-auto'>
          <span className='section-label' style={{ color: '#D4AF6B' }}>Discover</span>
          <h1 className='font-serif text-4xl text-white mt-2'>Property Listings</h1>
          <p className='text-ivory/50 mt-2 text-sm'>
            {loading ? 'Searching...' : `${listings.length} ${listings.length === 1 ? 'property' : 'properties'} found`}
          </p>
        </div>
      </div>

      <div className='max-w-7xl mx-auto px-6 py-10 flex gap-8'>
        {/* Desktop sidebar */}
        <aside className='hidden lg:block w-72 shrink-0'>
          <div className='sticky top-24 bg-white dark:bg-estate-dark-card p-6 shadow-card'>
            <h2 className='font-serif text-lg text-charcoal dark:text-ivory mb-6'>Filters</h2>
            <FilterContent />
          </div>
        </aside>

        {/* Results */}
        <div className='flex-1 min-w-0'>
          {/* Mobile filter toggle */}
          <div className='lg:hidden mb-5'>
            <button
              onClick={() => setDrawerOpen(true)}
              className='flex items-center gap-2 btn-outline text-charcoal dark:text-ivory dark:border-ivory/30'
            >
              <FaSlidersH size={14} /> Filters
            </button>
          </div>

          {loading ? (
            <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'>
              {[...Array(6)].map((_, i) => <SkeletonCard key={i} />)}
            </div>
          ) : listings.length === 0 ? (
            <div className='text-center py-20'>
              <div className='w-12 h-px bg-gold mx-auto mb-6' />
              <h3 className='font-serif text-2xl text-charcoal dark:text-ivory'>No Properties Found</h3>
              <p className='text-estate-muted mt-2 text-sm'>Try adjusting your search filters.</p>
            </div>
          ) : (
            <>
              <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5'>
                {listings.map((listing, i) => (
                  <AnimatedSection key={listing._id} delay={i * 50}>
                    <ListingItem listing={listing} />
                  </AnimatedSection>
                ))}
              </div>
              {showMore && (
                <div className='text-center mt-10'>
                  <button
                    onClick={onShowMoreClick}
                    className='btn-outline text-charcoal dark:text-ivory dark:border-ivory/30'
                  >
                    Load More Properties
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Mobile filter drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${drawerOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <div
          className={`absolute inset-0 bg-charcoal/60 backdrop-blur-sm transition-opacity duration-300 ${drawerOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setDrawerOpen(false)}
        />
        <div
          className={`absolute top-0 left-0 bottom-0 w-80 bg-white dark:bg-estate-dark-card shadow-2xl p-6 overflow-y-auto transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            drawerOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div className='flex items-center justify-between mb-6'>
            <h2 className='font-serif text-lg text-charcoal dark:text-ivory'>Filters</h2>
            <button onClick={() => setDrawerOpen(false)} className='text-estate-muted hover:text-gold transition-colors'>
              <FaTimes size={18} />
            </button>
          </div>
          <FilterContent />
        </div>
      </div>
    </div>
  );
}
