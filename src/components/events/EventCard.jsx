import { Link } from 'react-router-dom';
import { Calendar, MapPin, Tag } from 'lucide-react';

const EventCard = ({ event }) => {
  const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <Link to={`/events/${event.id}`} className="card">
      <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
        <img 
          src={event.image} 
          alt={event.title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{
          position: 'absolute',
          top: '1rem',
          right: '1rem',
          background: 'rgba(255, 255, 255, 0.9)',
          padding: '0.4rem 0.8rem',
          borderRadius: '8px',
          fontWeight: 700,
          color: 'var(--primary)',
          fontSize: '0.9rem'
        }}>
          ${event.price}
        </div>
        <div style={{
          position: 'absolute',
          bottom: '1rem',
          left: '1rem',
          background: 'var(--primary)',
          color: 'white',
          padding: '0.25rem 0.75rem',
          borderRadius: '50px',
          fontSize: '0.75rem',
          fontWeight: 600
        }}>
          {event.category}
        </div>
      </div>
      
      <div style={{ padding: '1.5rem' }}>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', fontWeight: 700, color: '#1e293b', lineHeight: 1.3 }}>
          {event.title}
        </h3>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <Calendar size={14} />
            <span>{formattedDate}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
            <MapPin size={14} />
            <span>{event.location}</span>
          </div>
        </div>
        
        <div style={{ 
          marginTop: '1.5rem', 
          paddingTop: '1rem', 
          borderTop: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            {event.ticketsAvailable} tickets left
          </span>
          <span style={{ fontWeight: 600, color: 'var(--primary)', fontSize: '0.9rem' }}>
            Book Now
          </span>
        </div>
      </div>
    </Link>
  );
};

export default EventCard;
