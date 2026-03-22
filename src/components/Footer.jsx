import { Github, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: 'var(--surface-color)',
      borderTop: '1px solid var(--border-color)',
      padding: '3rem 0',
      marginTop: '4rem'
    }}>
      <div className="container" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1rem',
        textAlign: 'center'
      }}>
        <h3 style={{ fontSize: '1.25rem', color: 'var(--primary-blue)' }}>Log-In to My Growth</h3>
        <p style={{ maxWidth: '500px' }}>
          수학으로 생각하고, 코딩으로 해결하며, 책으로 세상을 넓히는 양해미입니다.
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
          <a href="#" style={{ color: 'var(--text-muted)', transition: 'color var(--transition-fast)' }} onMouseOver={e => e.currentTarget.style.color = 'var(--primary-blue)'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-muted)'}>
            <Github size={24} />
          </a>
          <a href="/contact" style={{ color: 'var(--text-muted)', transition: 'color var(--transition-fast)' }} onMouseOver={e => e.currentTarget.style.color = 'var(--primary-blue)'} onMouseOut={e => e.currentTarget.style.color = 'var(--text-muted)'}>
            <Mail size={24} />
          </a>
        </div>
        
        <p style={{ marginTop: '2rem', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          © {new Date().getFullYear()} Haemi Yang. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
