import { Link } from 'react-router-dom';
import Button from '../components/ui/Button';

export default function NotFound() {
  return (
    <div className="grid min-h-[70vh] place-items-center px-6 text-center">
      <div>
        <div className="font-display text-7xl font-extrabold text-gradient">404</div>
        <h1 className="mt-2 text-2xl font-extrabold">Page not found</h1>
        <p className="mt-2 text-slate-500">The page you’re looking for doesn’t exist or has moved.</p>
        <Button as={Link} to="/" className="mt-6">Back to Home</Button>
      </div>
    </div>
  );
}
