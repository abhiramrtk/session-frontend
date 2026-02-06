import { Link } from 'react-router';
import { Navigation } from '@/app/components/Navigation';
import { Button } from '@/app/components/ui/button';
import { Home } from 'lucide-react';

export function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-blue-50 pb-20 flex items-center justify-center">
      <div className="px-4 text-center">
        <div className="text-8xl font-light text-teal-200 mb-4">404</div>
        <h2 className="text-2xl font-medium text-slate-800 mb-2">Page Not Found</h2>
        <p className="text-slate-600 mb-8 max-w-sm">
          The page you're looking for doesn't exist.
        </p>
        <Link to="/">
          <Button className="bg-teal-600 hover:bg-teal-700 text-white h-12 px-8 rounded-xl">
            <Home className="w-4 h-4 mr-2" />
            Go Home
          </Button>
        </Link>
      </div>
      
      <Navigation />
    </div>
  );
}