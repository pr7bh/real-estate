import { useSelector, useDispatch } from 'react-redux';
import { useRef, useState, useEffect } from 'react';
import { getDownloadURL, getStorage, ref, uploadBytesResumable } from 'firebase/storage';
import { app } from '../firebase';
import {
  updateUserStart, updateUserSuccess, updateUserFailure,
  deleteUserFailure, deleteUserStart, deleteUserSuccess,
  signOutUserStart, signOutUserFailure,
} from '../redux/user/userSlice';
import { Link } from 'react-router-dom';
import { FaCamera, FaPlus, FaEdit, FaTrash, FaSignOutAlt, FaUserAlt } from 'react-icons/fa';
import Avatar from '../components/ui/Avatar';
import { MdLocationOn } from 'react-icons/md';
import { FaBed, FaBath } from 'react-icons/fa';

export default function Profile() {
  const fileRef = useRef(null);
  const { currentUser, loading, error } = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [file, setFile] = useState(undefined);
  const [filePerc, setFilePerc] = useState(0);
  const [fileUploadError, setFileUploadError] = useState(false);
  const [formData, setFormData] = useState({});
  const [updateSuccess, setUpdateSuccess] = useState(false);
  const [userListings, setUserListings] = useState([]);
  const [listingsError, setListingsError] = useState(false);
  const [showListings, setShowListings] = useState(false);

  useEffect(() => {
    if (file) handleFileUpload(file);
  }, [file]);

  const handleFileUpload = (file) => {
    const storage = getStorage(app);
    const fileName = new Date().getTime() + file.name;
    const storageRef = ref(storage, fileName);
    const uploadTask = uploadBytesResumable(storageRef, file);
    uploadTask.on(
      'state_changed',
      (snap) => setFilePerc(Math.round((snap.bytesTransferred / snap.totalBytes) * 100)),
      () => setFileUploadError(true),
      () => getDownloadURL(uploadTask.snapshot.ref).then((url) => setFormData({ ...formData, avatar: url })),
    );
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.id]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      dispatch(updateUserStart());
      const res = await fetch(`/api/user/update/${currentUser._id}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success === false) { dispatch(updateUserFailure(data.message)); return; }
      dispatch(updateUserSuccess(data));
      setUpdateSuccess(true);
      setTimeout(() => setUpdateSuccess(false), 3000);
    } catch (err) {
      dispatch(updateUserFailure(err.message));
    }
  };

  const handleDeleteUser = async () => {
    if (!window.confirm('Delete your account? This cannot be undone.')) return;
    try {
      dispatch(deleteUserStart());
      const res = await fetch(`/api/user/delete/${currentUser._id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success === false) { dispatch(deleteUserFailure(data.message)); return; }
      dispatch(deleteUserSuccess());
    } catch (err) {
      dispatch(deleteUserFailure(err.message));
    }
  };

  const handleSignOut = async () => {
    try {
      dispatch(signOutUserStart());
      const res = await fetch('/api/auth/signout');
      const data = await res.json();
      if (data.success === false) { dispatch(signOutUserFailure(data.message)); return; }
      dispatch(deleteUserSuccess());
    } catch (err) {
      dispatch(signOutUserFailure(err.message));
    }
  };

  const handleShowListings = async () => {
    try {
      setListingsError(false);
      const res = await fetch(`/api/user/listings/${currentUser._id}`);
      const data = await res.json();
      if (data.success === false) { setListingsError(true); return; }
      setUserListings(data);
      setShowListings(true);
    } catch {
      setListingsError(true);
    }
  };

  const handleListingDelete = async (id) => {
    if (!window.confirm('Delete this listing?')) return;
    try {
      const res = await fetch(`/api/listing/delete/${id}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success === false) { console.log(data.message); return; }
      setUserListings((prev) => prev.filter((l) => l._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <main className='min-h-screen bg-ivory dark:bg-estate-dark-bg pt-16'>
      {/* Header band */}
      <div className='bg-charcoal py-12 px-6'>
        <div className='max-w-5xl mx-auto flex items-center gap-5'>
          <div className='relative shrink-0'>
            <Avatar
              src={formData.avatar || currentUser.avatar}
              name={currentUser.username}
              size='lg'
              className='ring-2 ring-gold/40'
            />
            <button
              onClick={() => fileRef.current.click()}
              className='absolute -bottom-1 -right-1 w-6 h-6 bg-gold flex items-center justify-center hover:bg-gold-dark transition-colors'
              aria-label='Change photo'
            >
              <FaCamera size={10} className='text-white' />
            </button>
            <input ref={fileRef} type='file' hidden accept='image/*' onChange={(e) => setFile(e.target.files[0])} />
          </div>
          <div>
            <h1 className='font-serif text-2xl text-white'>{currentUser.username}</h1>
            <p className='text-ivory/50 text-sm'>{currentUser.email}</p>
            {fileUploadError && <p className='text-red-400 text-xs mt-1'>Upload failed — image must be under 2 MB</p>}
            {filePerc > 0 && filePerc < 100 && <p className='text-gold text-xs mt-1'>Uploading {filePerc}%</p>}
            {filePerc === 100 && !fileUploadError && <p className='text-green-400 text-xs mt-1'>Photo updated</p>}
          </div>
        </div>
      </div>

      <div className='max-w-5xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8'>
        {/* Left: form */}
        <div className='md:col-span-2 space-y-8'>
          {/* Account settings */}
          <div className='bg-white dark:bg-estate-dark-card shadow-card p-6'>
            <div className='flex items-center gap-2 mb-6'>
              <FaUserAlt size={14} className='text-gold' />
              <h2 className='font-serif text-lg text-charcoal dark:text-ivory'>Account Settings</h2>
            </div>
            <form onSubmit={handleSubmit} className='space-y-5'>
              {[
                { id: 'username', label: 'Username', type: 'text', defaultValue: currentUser.username },
                { id: 'email', label: 'Email', type: 'email', defaultValue: currentUser.email },
                { id: 'password', label: 'New Password', type: 'password', placeholder: 'Leave blank to keep current' },
              ].map(({ id, label, type, defaultValue, placeholder }) => (
                <div key={id}>
                  <label className='text-xs font-semibold tracking-widest uppercase text-estate-muted block mb-2'>{label}</label>
                  <input
                    type={type}
                    id={id}
                    defaultValue={defaultValue}
                    placeholder={placeholder}
                    onChange={handleChange}
                    className='input-box'
                  />
                </div>
              ))}

              {error && (
                <p className='text-red-500 text-sm bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 px-4 py-2'>{error}</p>
              )}
              {updateSuccess && (
                <p className='text-green-600 text-sm bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-900 px-4 py-2'>Profile updated successfully.</p>
              )}

              <button disabled={loading} className='btn-gold'>
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </div>

          {/* Listings */}
          <div className='bg-white dark:bg-estate-dark-card shadow-card p-6'>
            <div className='flex items-center justify-between mb-6'>
              <h2 className='font-serif text-lg text-charcoal dark:text-ivory'>My Listings</h2>
              <Link to='/create-listing' className='btn-gold flex items-center gap-2 text-xs'>
                <FaPlus size={10} /> New Listing
              </Link>
            </div>

            {!showListings && (
              <button onClick={handleShowListings} className='btn-outline text-charcoal dark:text-ivory dark:border-ivory/30 text-sm'>
                Show My Listings
              </button>
            )}
            {listingsError && <p className='text-red-500 text-sm mt-2'>Failed to load listings.</p>}

            {showListings && userListings.length === 0 && (
              <p className='text-estate-muted text-sm'>No listings yet. Create your first one!</p>
            )}

            {showListings && userListings.length > 0 && (
              <div className='space-y-3'>
                {userListings.map((listing) => (
                  <div key={listing._id} className='flex items-center gap-4 p-3 border border-estate-border dark:border-estate-dark-border hover:border-gold transition-colors duration-200'>
                    <Link to={`/listing/${listing._id}`} className='shrink-0'>
                      <img src={listing.imageUrls[0]} alt={listing.name} className='w-16 h-16 object-cover' />
                    </Link>
                    <Link to={`/listing/${listing._id}`} className='flex-1 min-w-0'>
                      <p className='font-medium text-charcoal dark:text-ivory text-sm line-clamp-1'>{listing.name}</p>
                      <p className='text-estate-muted text-xs flex items-center gap-1 mt-0.5'>
                        <MdLocationOn size={11} className='text-gold' />
                        {listing.address}
                      </p>
                      <div className='flex items-center gap-3 text-xs text-estate-muted mt-1'>
                        <span className='flex items-center gap-1'><FaBed size={10} className='text-gold/70' />{listing.bedrooms}</span>
                        <span className='flex items-center gap-1'><FaBath size={10} className='text-gold/70' />{listing.bathrooms}</span>
                        <span className={`text-[10px] font-bold tracking-widest uppercase ${listing.type === 'rent' ? 'text-blue-500' : 'text-gold'}`}>
                          {listing.type}
                        </span>
                      </div>
                    </Link>
                    <div className='flex flex-col gap-2 shrink-0'>
                      <Link to={`/update-listing/${listing._id}`} className='text-estate-muted hover:text-gold transition-colors' aria-label='Edit'>
                        <FaEdit size={15} />
                      </Link>
                      <button onClick={() => handleListingDelete(listing._id)} className='text-estate-muted hover:text-red-500 transition-colors' aria-label='Delete'>
                        <FaTrash size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right: quick actions */}
        <aside className='space-y-4'>
          <div className='bg-white dark:bg-estate-dark-card shadow-card p-5'>
            <h3 className='font-serif text-base text-charcoal dark:text-ivory mb-4'>Quick Actions</h3>
            <div className='space-y-2'>
              <Link to='/create-listing' className='btn-gold w-full flex items-center justify-center gap-2 text-xs'>
                <FaPlus size={10} /> Create Listing
              </Link>
              <Link to='/search' className='btn-outline w-full text-charcoal dark:text-ivory dark:border-ivory/30 text-xs'>
                Browse Properties
              </Link>
            </div>
          </div>

          <div className='bg-white dark:bg-estate-dark-card shadow-card p-5'>
            <h3 className='font-serif text-base text-charcoal dark:text-ivory mb-4'>Danger Zone</h3>
            <div className='space-y-2'>
              <button
                onClick={handleSignOut}
                className='w-full flex items-center justify-center gap-2 text-xs font-medium border border-estate-border dark:border-estate-dark-border py-2.5 text-estate-muted hover:border-gold hover:text-gold transition-all duration-200'
              >
                <FaSignOutAlt size={12} /> Sign Out
              </button>
              <button
                onClick={handleDeleteUser}
                className='w-full flex items-center justify-center gap-2 text-xs font-medium border border-red-200 dark:border-red-900 py-2.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 transition-all duration-200'
              >
                <FaTrash size={11} /> Delete Account
              </button>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
