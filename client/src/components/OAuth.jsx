import { GoogleAuthProvider, getAuth, signInWithPopup } from 'firebase/auth';
import { app } from '../firebase';
import { useDispatch } from 'react-redux';
import { signInSuccess } from '../redux/user/userSlice';
import { useNavigate } from 'react-router-dom';
import { FcGoogle } from 'react-icons/fc';

export default function OAuth() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleGoogleClick = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const auth = getAuth(app);
      const result = await signInWithPopup(auth, provider);
      const res = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: result.user.displayName,
          email: result.user.email,
          photo: result.user.photoURL,
        }),
      });
      const data = await res.json();
      dispatch(signInSuccess(data));
      navigate('/');
    } catch (err) {
      console.log('Google sign-in error', err);
    }
  };

  return (
    <button
      type='button'
      onClick={handleGoogleClick}
      className='w-full flex items-center justify-center gap-3 border border-estate-border dark:border-estate-dark-border py-3 text-sm font-medium text-charcoal dark:text-ivory hover:border-gold hover:text-gold transition-all duration-200'
    >
      <FcGoogle size={18} />
      Continue with Google
    </button>
  );
}
