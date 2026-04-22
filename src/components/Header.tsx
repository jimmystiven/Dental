import { Link, useLocation } from 'react-router-dom';
import { UserCircle } from 'lucide-react';
import Button from './shared/Button';

export default function Header() {
  const location = useLocation();
  
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Team', path: '/team' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm transition-all h-20">
      <div className="max-w-[1280px] mx-auto h-full px-8 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-indigo-100 group-hover:scale-110 transition-transform">
            <div className="w-5 h-5 bg-white rounded-sm"></div>
          </div>
          <span className="text-xl font-bold text-secondary uppercase tracking-tight">
            PureDental
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-bold tracking-tight transition-colors hover:text-primary ${
                location.pathname === link.path ? 'text-primary' : 'text-on-surface-variant'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>
        
        <div className="flex items-center gap-4">
          <Link to="/booking">
            <Button variant="secondary" size="sm">
              Book Appointment
            </Button>
          </Link>
          <Link to="/portal" className="p-2 text-on-surface-variant hover:bg-surface-container rounded-full transition-all group">
            <UserCircle className="w-6 h-6 group-hover:text-primary" />
          </Link>
        </div>
      </div>
    </header>
  );
}
