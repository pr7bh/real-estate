import { useState } from 'react';
import { getDownloadURL, getStorage, ref, uploadBytesResumable } from 'firebase/storage';
import { app } from '../firebase';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { FaCloudUploadAlt, FaTimes } from 'react-icons/fa';

export default function CreateListing() {
  const { currentUser } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [formData, setFormData] = useState({
    imageUrls: [], name: '', description: '', address: '',
    type: 'rent', bedrooms: 1, bathrooms: 1, regularPrice: 50,
    discountPrice: 0, offer: false, parking: false, furnished: false,
  });
  const [imageUploadError, setImageUploadError] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleImageSubmit = () => {
    if (files.length > 0 && files.length + formData.imageUrls.length < 7) {
      setUploading(true);
      setImageUploadError(false);
      Promise.all([...files].map(storeImage))
        .then((urls) => {
          setFormData({ ...formData, imageUrls: formData.imageUrls.concat(urls) });
          setImageUploadError(false);
          setUploading(false);
        })
        .catch(() => { setImageUploadError('Upload failed — max 2 MB per image'); setUploading(false); });
    } else {
      setImageUploadError('You can upload a maximum of 6 images');
      setUploading(false);
    }
  };

  const storeImage = (file) =>
    new Promise((resolve, reject) => {
      const storage = getStorage(app);
      const storageRef = ref(storage, new Date().getTime() + file.name);
      const task = uploadBytesResumable(storageRef, file);
      task.on('state_changed', null, reject, () =>
        getDownloadURL(task.snapshot.ref).then(resolve));
    });

  const handleRemoveImage = (i) =>
    setFormData({ ...formData, imageUrls: formData.imageUrls.filter((_, idx) => idx !== i) });

  const handleChange = (e) => {
    const { id, type, value, checked } = e.target;
    if (id === 'sale' || id === 'rent') return setFormData({ ...formData, type: id });
    if (['parking', 'furnished', 'offer'].includes(id)) return setFormData({ ...formData, [id]: checked });
    if (type === 'number' || type === 'text' || type === 'textarea') return setFormData({ ...formData, [id]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.imageUrls.length < 1) return setError('Upload at least one image');
    if (+formData.regularPrice < +formData.discountPrice) return setError('Discount must be below regular price');
    setLoading(true);
    setError(false);
    try {
      const res = await fetch('/api/listing/create', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, userRef: currentUser._id }),
      });
      const data = await res.json();
      setLoading(false);
      if (data.success === false) return setError(data.message);
      navigate(`/listing/${data._id}`);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const ToggleChip = ({ id, label, checked }) => (
    <label className={`flex items-center gap-2 px-4 py-2 border cursor-pointer transition-all duration-200 select-none text-sm ${
      checked
        ? 'border-gold bg-gold-pale text-gold dark:bg-gold/10'
        : 'border-estate-border dark:border-estate-dark-border text-estate-muted hover:border-gold'
    }`}>
      <input type='checkbox' id={id} className='sr-only' checked={checked} onChange={handleChange} />
      {label}
    </label>
  );

  return (
    <main className='min-h-screen bg-ivory dark:bg-estate-dark-bg pt-16'>
      <div className='bg-charcoal py-12 px-6'>
        <div className='max-w-5xl mx-auto'>
          <span className='section-label' style={{ color: '#D4AF6B' }}>Dashboard</span>
          <h1 className='font-serif text-3xl text-white mt-2'>Create a Listing</h1>
        </div>
      </div>

      <div className='max-w-5xl mx-auto px-6 py-10'>
        <form onSubmit={handleSubmit} className='grid md:grid-cols-2 gap-8'>
          {/* Left column */}
          <div className='space-y-6'>
            <div className='bg-white dark:bg-estate-dark-card shadow-card p-6 space-y-5'>
              <h2 className='font-serif text-lg text-charcoal dark:text-ivory border-b border-estate-border dark:border-estate-dark-border pb-3'>Property Details</h2>

              {[
                { id: 'name', label: 'Property Name', type: 'text', placeholder: 'Luxury Villa in Beverly Hills', maxLength: 62, minLength: 10 },
                { id: 'address', label: 'Address', type: 'text', placeholder: '123 Sunset Blvd, Los Angeles, CA' },
              ].map(({ id, label, type, placeholder, maxLength, minLength }) => (
                <div key={id}>
                  <label className='text-xs font-semibold tracking-widest uppercase text-estate-muted block mb-2'>{label}</label>
                  <input
                    type={type}
                    id={id}
                    required
                    maxLength={maxLength}
                    minLength={minLength}
                    value={formData[id]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    className='input-box'
                  />
                </div>
              ))}

              <div>
                <label className='text-xs font-semibold tracking-widest uppercase text-estate-muted block mb-2'>Description</label>
                <textarea
                  id='description'
                  required
                  value={formData.description}
                  onChange={handleChange}
                  rows={4}
                  placeholder='Describe the property...'
                  className='input-box resize-none'
                />
              </div>

              {/* Type */}
              <div>
                <label className='text-xs font-semibold tracking-widest uppercase text-estate-muted block mb-3'>Listing Type</label>
                <div className='flex gap-2'>
                  <ToggleChip id='sale' label='For Sale' checked={formData.type === 'sale'} />
                  <ToggleChip id='rent' label='For Rent' checked={formData.type === 'rent'} />
                </div>
              </div>

              {/* Amenities */}
              <div>
                <label className='text-xs font-semibold tracking-widest uppercase text-estate-muted block mb-3'>Amenities</label>
                <div className='flex flex-wrap gap-2'>
                  <ToggleChip id='parking' label='Parking' checked={formData.parking} />
                  <ToggleChip id='furnished' label='Furnished' checked={formData.furnished} />
                  <ToggleChip id='offer' label='Special Offer' checked={formData.offer} />
                </div>
              </div>
            </div>

            {/* Numbers */}
            <div className='bg-white dark:bg-estate-dark-card shadow-card p-6 space-y-5'>
              <h2 className='font-serif text-lg text-charcoal dark:text-ivory border-b border-estate-border dark:border-estate-dark-border pb-3'>Specifications</h2>
              <div className='grid grid-cols-2 gap-4'>
                {[
                  { id: 'bedrooms', label: 'Bedrooms', min: 1, max: 20 },
                  { id: 'bathrooms', label: 'Bathrooms', min: 1, max: 20 },
                ].map(({ id, label, min, max }) => (
                  <div key={id}>
                    <label className='text-xs font-semibold tracking-widest uppercase text-estate-muted block mb-2'>{label}</label>
                    <input
                      type='number'
                      id={id}
                      min={min}
                      max={max}
                      required
                      value={formData[id]}
                      onChange={handleChange}
                      className='input-box'
                    />
                  </div>
                ))}
              </div>

              <div>
                <label className='text-xs font-semibold tracking-widest uppercase text-estate-muted block mb-2'>
                  Regular Price {formData.type === 'rent' && <span className='text-estate-muted font-normal normal-case'>/ month</span>}
                </label>
                <div className='relative'>
                  <span className='absolute left-4 top-1/2 -translate-y-1/2 text-estate-muted text-sm'>$</span>
                  <input
                    type='number'
                    id='regularPrice'
                    min={50}
                    max={10000000}
                    required
                    value={formData.regularPrice}
                    onChange={handleChange}
                    className='input-box pl-8'
                  />
                </div>
              </div>

              {formData.offer && (
                <div>
                  <label className='text-xs font-semibold tracking-widest uppercase text-estate-muted block mb-2'>
                    Discounted Price {formData.type === 'rent' && <span className='font-normal normal-case'>/ month</span>}
                  </label>
                  <div className='relative'>
                    <span className='absolute left-4 top-1/2 -translate-y-1/2 text-estate-muted text-sm'>$</span>
                    <input
                      type='number'
                      id='discountPrice'
                      min={0}
                      max={10000000}
                      required
                      value={formData.discountPrice}
                      onChange={handleChange}
                      className='input-box pl-8'
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right column: images */}
          <div className='space-y-6'>
            <div className='bg-white dark:bg-estate-dark-card shadow-card p-6 space-y-5'>
              <h2 className='font-serif text-lg text-charcoal dark:text-ivory border-b border-estate-border dark:border-estate-dark-border pb-3'>
                Photos <span className='text-sm font-normal text-estate-muted font-sans'>(max 6)</span>
              </h2>

              <label className='block border-2 border-dashed border-estate-border dark:border-estate-dark-border hover:border-gold transition-colors duration-200 p-8 text-center cursor-pointer'>
                <FaCloudUploadAlt className='mx-auto text-gold mb-3' size={28} />
                <p className='text-sm text-charcoal dark:text-ivory font-medium'>Click to select images</p>
                <p className='text-xs text-estate-muted mt-1'>JPG, PNG, WebP — max 2 MB each</p>
                <input
                  type='file'
                  id='images'
                  accept='image/*'
                  multiple
                  className='sr-only'
                  onChange={(e) => setFiles(e.target.files)}
                />
              </label>

              <button
                type='button'
                disabled={uploading}
                onClick={handleImageSubmit}
                className='btn-outline w-full text-charcoal dark:text-ivory dark:border-ivory/30 text-sm'
              >
                {uploading ? 'Uploading...' : 'Upload Selected Images'}
              </button>

              {imageUploadError && (
                <p className='text-red-500 text-sm'>{imageUploadError}</p>
              )}

              {formData.imageUrls.length > 0 && (
                <div className='grid grid-cols-2 gap-3'>
                  {formData.imageUrls.map((url, i) => (
                    <div key={url} className='relative group'>
                      <img src={url} alt='listing' className='w-full h-24 object-cover' />
                      <button
                        type='button'
                        onClick={() => handleRemoveImage(i)}
                        className='absolute top-1.5 right-1.5 w-6 h-6 bg-charcoal/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600'
                        aria-label='Remove image'
                      >
                        <FaTimes size={10} className='text-white' />
                      </button>
                      {i === 0 && (
                        <span className='absolute bottom-1.5 left-1.5 bg-gold text-white text-[9px] font-bold tracking-widest uppercase px-1.5 py-0.5'>Cover</span>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            {error && (
              <p className='text-red-500 text-sm bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 px-4 py-3'>{error}</p>
            )}

            <button disabled={loading || uploading} className='btn-gold w-full text-base py-4'>
              {loading ? 'Creating...' : 'Publish Listing'}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
