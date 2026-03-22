import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Code } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Project', path: '/project' },
    { name: 'Math & Science', path: '/math-science' },
    { name: 'Reading', path: '/reading' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      height: 'var(--nav-height)',
      backgroundColor: scrolled ? 'rgba(255, 255, 255, 0.9)' : 'var(--surface-color)',
      backdropFilter: scrolled ? 'blur(10px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border-color)' : 'none',
      zIndex: 1000,
      transition: 'all var(--transition-normal)'
    }}>
      <div className="container" style={{
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 700, fontSize: '1.25rem', color: 'var(--primary-blue)' }}>
          <Code size={24} />
          <span>Log-In to Growth</span>
        </Link>

        {/* Desktop Menu */}
        <div style={{ display: 'none', gap: '2rem' }} className="desktop-menu">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              style={{
                color: location.pathname === link.path ? 'var(--primary-blue)' : 'var(--text-main)',
                fontWeight: location.pathname === link.path ? 600 : 500,
                transition: 'color var(--transition-fast)'
              }}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="mobile-toggle"
          onClick={() => setIsOpen(!isOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-main)', display: 'block' }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div style={{
          position: 'absolute',
          top: '100%',
          left: 0,
          width: '100%',
          background: 'var(--surface-color)',
          borderBottom: '1px solid var(--border-color)',
          padding: '1rem 0',
          boxShadow: 'var(--shadow-md)'
        }}>
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              onClick={() => setIsOpen(false)}
              style={{
                display: 'block',
                padding: '1rem 2rem',
                color: location.pathname === link.path ? 'var(--primary-blue)' : 'var(--text-main)',
                fontWeight: location.pathname === link.path ? 600 : 500
              }}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}
      
      <style>{`
        @media (min-width: 768px) {
          .desktop-menu { display: flex !important; }
          .mobile-toggle { display: none !important; }
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
