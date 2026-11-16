import { Link } from 'react-router-dom';
import { FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className='bg-charcoal text-ivory dark:bg-black'>
      <div className='max-w-7xl mx-auto px-6 pt-16 pb-8'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-12 border-b border-ivory/10'>
          <div>
            <Link to='/' className='block mb-4'>
              <h3 className='font-serif text-2xl font-semibold'>Singh Estate</h3>
              <div className='w-8 h-px bg-gold mt-2' />
            </Link>
            <p className='text-sm leading-relaxed text-ivory/50 mb-6'>
              Curating exceptional properties for discerning clients. Where luxury meets lifestyle.
            </p>
            <div className='flex gap-3'>
              {[FaInstagram, FaTwitter, FaLinkedinIn].map((Icon, i) => (
                <a key={i} href='#' className='w-9 h-9 border border-ivory/20 flex items-center justify-center hover:border-gold hover:text-gold transition-colors duration-200'>
                  <Icon size={13} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className='text-xs font-semibold tracking-[0.25em] uppercase text-ivory/40 mb-5'>Properties</h4>
            <ul className='space-y-3'>
              {[['For Sale', '/search?type=sale'], ['For Rent', '/search?type=rent'], ['Exclusive Offers', '/search?offer=true'], ['Latest Listings', '/search?sort=createdAt&order=desc']].map(([l, p]) => (
                <li key={l}><Link to={p} className='text-sm text-ivory/60 hover:text-gold transition-colors duration-200'>{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className='text-xs font-semibold tracking-[0.25em] uppercase text-ivory/40 mb-5'>Company</h4>
            <ul className='space-y-3'>
              {[['About', '/about'], ['Properties', '/search'], ['Sign In', '/sign-in'], ['Create Account', '/sign-up']].map(([l, p]) => (
                <li key={l}><Link to={p} className='text-sm text-ivory/60 hover:text-gold transition-colors duration-200'>{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className='text-xs font-semibold tracking-[0.25em] uppercase text-ivory/40 mb-5'>Contact</h4>
            <address className='not-italic space-y-2 text-sm text-ivory/50'>
              <p>Beverly Hills, CA 90210</p>
              <p className='pt-1'>hello@singhestate.com</p>
              <p>+1 (310) 555 0192</p>
            </address>
          </div>
        </div>
        <div className='pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-ivory/30'>
          <p>© {new Date().getFullYear()} Singh Estate. All rights reserved.</p>
          <div className='flex gap-5'>
            <a href='#' className='hover:text-gold transition-colors'>Privacy</a>
            <a href='#' className='hover:text-gold transition-colors'>Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
