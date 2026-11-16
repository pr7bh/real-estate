import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { signInStart, signInSuccess, signInFailure } from '../redux/user/userSlice';
import OAuth from '../components/OAuth';

const BG = 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&auto=format&fit=crop';

export default function SignIn() {
  const [formData, setFormData] = useState({});
  const { loading, error } = useSelector((state) => state.user);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.id]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      dispatch(signInStart());
      const res = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success === false) { dispatch(signInFailure(data.message)); return; }
      dispatch(signInSuccess(data));
      navigate('/');
    } catch (err) {
      dispatch(signInFailure(err.message));
    }
  };

  return (
    <div className='min-h-screen flex bg-ivory dark:bg-estate-dark-bg'>
      {/* Left image panel */}
      <div
        className='hidden lg:block flex-1 bg-cover bg-center relative'
        style={{ backgroundImage: `url(${BG})` }}
      >
        <div className='absolute inset-0 bg-charcoal/50' />
        <div className='absolute bottom-12 left-10 right-10'>
          <div className='w-8 h-px bg-gold mb-4' />
          <p className='font-serif text-3xl text-white leading-snug'>
            Find the home<br />you've always dreamed of.
          </p>
          <p className='text-white/50 text-sm mt-3'>Singh Estate — Luxury Real Estate</p>
        </div>
      </div>

      {/* Right form panel */}
      <div className='flex flex-col justify-center w-full lg:max-w-md px-8 sm:px-12 py-16'>
        <Link to='/' className='font-serif text-xl font-semibold text-charcoal dark:text-ivory mb-12 block lg:hidden'>
          Singh Estate
        </Link>

        <div className='w-6 h-px bg-gold mb-6' />
        <h1 className='font-serif text-3xl text-charcoal dark:text-ivory mb-2'>Welcome Back</h1>
        <p className='text-estate-muted text-sm mb-8'>Sign in to your account to continue.</p>

        <form onSubmit={handleSubmit} className='space-y-5'>
          <div>
            <label className='text-xs font-semibold tracking-widest uppercase text-estate-muted block mb-2'>
              Email Address
            </label>
            <input
              type='email'
              id='email'
              required
              onChange={handleChange}
              className='input-box'
              placeholder='you@example.com'
            />
          </div>
          <div>
            <label className='text-xs font-semibold tracking-widest uppercase text-estate-muted block mb-2'>
              Password
            </label>
            <input
              type='password'
              id='password'
              required
              onChange={handleChange}
              className='input-box'
              placeholder='••••••••'
            />
          </div>

          {error && (
            <p className='text-red-500 text-sm bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 px-4 py-2'>
              {error}
            </p>
          )}

          <button disabled={loading} className='btn-gold w-full mt-2'>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>

        <div className='relative my-6'>
          <div className='absolute inset-0 flex items-center'>
            <div className='w-full border-t border-estate-border dark:border-estate-dark-border' />
          </div>
          <div className='relative flex justify-center'>
            <span className='bg-ivory dark:bg-estate-dark-bg px-3 text-xs text-estate-muted'>or</span>
          </div>
        </div>

        <OAuth />

        <p className='text-sm text-estate-muted text-center mt-6'>
          Don't have an account?{' '}
          <Link to='/sign-up' className='text-gold hover:underline font-medium'>
            Create one
          </Link>
        </p>
      </div>
    </div>
  );
}
