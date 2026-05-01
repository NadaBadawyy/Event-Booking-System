const Footer = () => {
  return (
    <footer style={{
      background: 'white',
      borderTop: '1px solid var(--border-color)',
      padding: '4rem 0 2rem 0',
      marginTop: 'auto'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '3rem',
          marginBottom: '3rem'
        }}>
          <div>
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--primary)' }}>EVENTLY</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              The leading platform for discovering and booking incredible experiences worldwide.
            </p>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.25rem' }}>Platform</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <li>Browse Events</li>
              <li>Categories</li>
              <li>Pricing</li>
              <li>Venues</li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.25rem' }}>Support</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <li>Help Center</li>
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
              <li>Cookie Settings</li>
            </ul>
          </div>
          <div>
            <h4 style={{ marginBottom: '1.25rem' }}>Connect</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <li>Instagram</li>
              <li>Twitter</li>
              <li>LinkedIn</li>
              <li>Facebook</li>
            </ul>
          </div>
        </div>
        <div style={{
          paddingTop: '2rem',
          borderTop: '1px solid var(--border-color)',
          textAlign: 'center',
          color: 'var(--text-muted)',
          fontSize: '0.85rem'
        }}>
          &copy; 2024 Evently Inc. All rights reserved. Built with passion for experiences.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
