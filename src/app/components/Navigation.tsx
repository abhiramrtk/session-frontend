import { Link, useLocation } from 'react-router';
import { Calendar, Home as HomeIcon } from 'lucide-react';

export function Navigation() {
  const location = useLocation();
  
  const isActive = (path: string) => {
    return location.pathname === path;
  };
  
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-teal-100 z-50 pb-safe">
      <div className="grid grid-cols-2 h-16">
        <Link 
          to="/" 
          className={`flex flex-col items-center justify-center gap-1 transition-colors ${
            isActive('/') 
              ? 'text-teal-600' 
              : 'text-slate-400'
          }`}
        >
          <HomeIcon className="w-6 h-6" />
          <span className="text-xs font-medium">Home</span>
        </Link>
        
        <Link 
          to="/book" 
          className={`flex flex-col items-center justify-center gap-1 transition-colors ${
            isActive('/book') 
              ? 'text-teal-600' 
              : 'text-slate-400'
          }`}
        >
          <Calendar className="w-6 h-6" />
          <span className="text-xs font-medium">Book</span>
        </Link>
      </div>
    </nav>
  );
}