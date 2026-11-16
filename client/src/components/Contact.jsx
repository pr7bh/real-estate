import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPaperPlane } from 'react-icons/fa';

export default function Contact({ listing }) {
  const [landlord, setLandlord] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchLandlord = async () => {
      try {
        const res = await fetch(`/api/user/${listing.userRef}`);
        const data = await res.json();
        setLandlord(data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchLandlord();
  }, [listing.userRef]);

  if (!landlord) return null;

  return (
    <div className='space-y-4'>
      <div className='flex items-center gap-3'>
        <img
          src={landlord.avatar}
          alt={landlord.username}
          className='w-10 h-10 rounded-full object-cover ring-2 ring-gold/30'
        />
        <div>
          <p className='text-sm font-medium text-charcoal dark:text-ivory'>{landlord.username}</p>
          <p className='text-xs text-estate-muted'>Property Agent</p>
        </div>
      </div>

      <p className='text-xs text-estate-muted'>
        Send a message about{' '}
        <span className='text-charcoal dark:text-ivory font-medium'>{listing.name}</span>
      </p>

      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        rows={4}
        placeholder='Hi, I am interested in this property and would like to arrange a viewing...'
        className='input-box resize-none text-sm'
      />

      <Link
        to={`mailto:${landlord.email}?subject=Enquiry: ${listing.name}&body=${encodeURIComponent(message)}`}
        className='btn-gold w-full flex items-center justify-center gap-2'
      >
        <FaPaperPlane size={13} />
        Send Message
      </Link>
    </div>
  );
}
