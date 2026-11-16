import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import OAuth from '../components/OAuth';

const BG = 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200&auto=format&fit=crop';

export default function SignUp() {
  const [formData, setFormData] = useState({});
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.id]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const res = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success === false) { setError(data.message); setLoading(false); return; }
      setLoading(false);
      setError(null);
      navigate('/sign-in');
    } catch (err) {
      setLoading(false);
      setError(err.message);
    }
  };

  return (
    <div className='min-h-screen flex bg-ivory dark:bg-estate-dark-bg'>
      <div
        className='hidden lg:block flex-1 bg-cover bg-center relative'
        style={{ backgroundImage: `url(${BG})` }}
      >
        <div className='absolute inset-0 bg-charcoal/50' />
        <div className='absolute bottom-12 left-10 right-10'>
          <div className='w-8 h-px bg-gold mb-4' />
          <p className='font-serif text-3xl text-white leading-snug'>
            Begin your journey<br />to exceptional living.
          </p>
          <p className='text-white/50 text-sm mt-3'>Singh Estate — Luxury Real Estate</p>
        </div>
      </div>

      <div className='flex flex-col justify-center w-full lg:max-w-md px-8 sm:px-12 py-16'>
        <Link to='/' className='font-serif text-xl font-semibold text-charcoal dark:text-ivory mb-12 block lg:hidden'>
          Singh Estate
        </Link>

        <div className='w-6 h-px bg-gold mb-6' />
        <h1 className='font-serif text-3xl text-charcoal dark:text-ivory mb-2'>Create Account</h1>
        <p className='text-estate-muted text-sm mb-8'>Join Singh Estate to discover exceptional properties.</p>

        <form onSubmit={handleSubmit} className='space-y-5'>
          {[
            { id: 'username', label: 'Username', type: 'text', placeholder: 'yourname' },
            { id: 'email', label: 'Email Address', type: 'email', placeholder: 'you@example.com' },
            { id: 'password', label: 'Password', type: 'password', placeholder: '••••••••' },
          ].map(({ id, label, type, placeholder }) => (
            <div key={id}>
              <label className='text-xs font-semibold tracking-widest uppercase text-estate-muted block mb-2'>
                {label}
              </label>
              <input
                type={type}
                id={id}
                required
                onChange={handleChange}
                className='input-box'
                placeholder={placeholder}
              />
            </div>
          ))}

          {error && (
            <p className='text-red-500 text-sm bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 px-4 py-2'>
              {error}
            </p>
          )}

          <button disabled={loading} className='btn-gold w-full mt-2'>
            {loading ? 'Creating account...' : 'Create Account'}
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
          Already have an account?{' '}
          <Link to='/sign-in' className='text-gold hover:underline font-medium'>Sign in</Link>
        </p>
      </div>
    </div>
  );
}
