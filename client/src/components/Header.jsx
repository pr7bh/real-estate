import { FaSearch, FaTimes } from 'react-icons/fa';
import Avatar from './ui/Avatar';
import { HiMenuAlt3 } from 'react-icons/hi';
import { MdDarkMode, MdLightMode } from 'react-icons/md';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useEffect, useState } from 'react';

export default function Header() {
  const { currentUser } = useSelector((state) => state.user);
  const [searchTerm, setSearchTerm] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('theme') === 'dark'; } catch { return false; }
  });
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
  }, [dark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get('searchTerm');
    if (t) setSearchTerm(t);
  }, [location.search]);

  useEffect(() => { setMenuOpen(false); setSearchOpen(false); }, [location.pathname]);

  const transparent = isHome && !scrolled;
  const textCls = transparent ? 'text-white' : 'text-charcoal dark:text-ivory';
  const bgCls = transparent
    ? 'bg-transparent'
    : 'bg-ivory/95 dark:bg-charcoal/95 backdrop-blur-md shadow-sm border-b border-estate-border dark:border-estate-dark-border';

  const handleSubmit = (e) => {
    e.preventDefault();
    const p = new URLSearchParams();
    p.set('searchTerm', searchTerm);
    navigate(`/search?${p.toString()}`);
    setSearchOpen(false);
  };

  const navLinks = [['Home', '/'], ['Properties', '/search'], ['About', '/about']];

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${bgCls}`}>
        <div className='max-w-7xl mx-auto px-6 h-16 flex items-center justify-between'>
          {/* Logo */}
          <Link to='/' className='group flex flex-col shrink-0'>
            <span className={`font-serif text-xl font-semibold tracking-wide transition-colors duration-300 ${textCls}`}>
              Singh Estate
            </span>
            <span className='block h-px w-0 group-hover:w-full transition-all duration-500 bg-gold' />
          </Link>

          {/* Desktop nav */}
          <nav className='hidden md:flex items-center gap-8'>
            {navLinks.map(([label, path]) => (
              <Link
                key={path}
                to={path}
                className={`text-sm font-medium tracking-wide transition-colors duration-200 hover:text-gold ${
                  location.pathname === path ? 'text-gold' : textCls
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className='flex items-center gap-2'>
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className={`hidden md:flex w-9 h-9 items-center justify-center hover:text-gold transition-colors duration-200 ${textCls}`}
              aria-label='Toggle search'
            >
              {searchOpen ? <FaTimes size={15} /> : <FaSearch size={14} />}
            </button>

            <button
              onClick={() => setDark(!dark)}
              className={`hidden md:flex w-9 h-9 items-center justify-center hover:text-gold transition-colors duration-200 ${textCls}`}
              aria-label='Toggle theme'
            >
              {dark ? <MdLightMode size={18} /> : <MdDarkMode size={18} />}
            </button>

            {currentUser ? (
              <Link to='/profile' className='ml-1'>
                <Avatar
                  src={currentUser.avatar}
                  name={currentUser.username}
                  size='sm'
                  className='ring-2 ring-gold/40 hover:ring-gold transition-all duration-200'
                />
              </Link>
            ) : (
              <Link
                to='/sign-in'
                className={`hidden md:inline-flex ml-1 text-sm font-medium border px-4 py-1.5 transition-all duration-200 hover:bg-gold hover:border-gold hover:text-white ${
                  transparent
                    ? 'border-white/50 text-white'
                    : 'border-charcoal/30 text-charcoal dark:border-ivory/30 dark:text-ivory'
                }`}
              >
                Sign In
              </Link>
            )}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={`md:hidden w-9 h-9 flex items-center justify-center transition-colors duration-200 hover:text-gold ${textCls}`}
              aria-label='Toggle menu'
            >
              {menuOpen ? <FaTimes size={18} /> : <HiMenuAlt3 size={22} />}
            </button>
          </div>
        </div>

        {/* Search dropdown */}
        <div
          className={`hidden md:block border-t border-estate-border dark:border-estate-dark-border overflow-hidden transition-all duration-300 ${
            searchOpen ? 'max-h-16 opacity-100' : 'max-h-0 opacity-0'
          } bg-ivory dark:bg-charcoal`}
        >
          <form onSubmit={handleSubmit} className='max-w-7xl mx-auto px-6 py-3 flex items-center gap-3'>
            <FaSearch size={13} className='text-gold shrink-0' />
            <input
              type='text'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder='Search by location, property name...'
              className='flex-1 bg-transparent text-sm placeholder:text-estate-muted focus:outline-none text-charcoal dark:text-ivory'
              autoFocus={searchOpen}
            />
            <button type='submit' className='text-xs font-semibold text-gold hover:underline uppercase tracking-widest'>
              Search
            </button>
          </form>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-40 md:hidden ${menuOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <div
          className={`absolute inset-0 bg-charcoal/60 backdrop-blur-sm transition-opacity duration-300 ${menuOpen ? 'opacity-100' : 'opacity-0'}`}
          onClick={() => setMenuOpen(false)}
        />
        <div
          className={`absolute top-0 right-0 bottom-0 w-72 bg-ivory dark:bg-estate-dark-card shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            menuOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className='p-6 pt-20 flex flex-col gap-6 h-full overflow-y-auto'>
            <form onSubmit={handleSubmit} className='flex items-center gap-2 border-b border-estate-border dark:border-estate-dark-border pb-4'>
              <FaSearch size={13} className='text-gold shrink-0' />
              <input
                type='text'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder='Search properties...'
                className='flex-1 bg-transparent text-sm placeholder:text-estate-muted focus:outline-none text-charcoal dark:text-ivory'
              />
            </form>
            <nav className='flex flex-col gap-5'>
              {navLinks.map(([label, path]) => (
                <Link
                  key={path}
                  to={path}
                  className={`text-lg font-medium transition-colors duration-200 hover:text-gold ${
                    location.pathname === path ? 'text-gold' : 'text-charcoal dark:text-ivory'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>
            <div className='pt-4 border-t border-estate-border dark:border-estate-dark-border flex flex-col gap-3 mt-auto'>
              {currentUser ? (
                <Link to='/profile' className='flex items-center gap-3'>
                  <Avatar src={currentUser.avatar} name={currentUser.username} size='md' className='ring-2 ring-gold/30' />
                  <span className='font-medium text-charcoal dark:text-ivory'>{currentUser.username}</span>
                </Link>
              ) : (
                <>
                  <Link to='/sign-in' className='btn-gold text-center'>Sign In</Link>
                  <Link to='/sign-up' className='btn-outline text-center text-charcoal dark:text-ivory dark:border-ivory/30'>Create Account</Link>
                </>
              )}
              <button
                onClick={() => setDark(!dark)}
                className='flex items-center gap-2 text-sm text-estate-muted hover:text-gold transition-colors mt-2'
              >
                {dark ? <MdLightMode size={16} /> : <MdDarkMode size={16} />}
                {dark ? 'Light Mode' : 'Dark Mode'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
