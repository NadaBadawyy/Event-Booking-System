import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, MapPin, Clock, Users, ChevronLeft, Plus, Minus, ShoppingBag } from 'lucide-react';
import { eventService } from '../services/api';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const data = await eventService.getEventById(id);
        setEvent(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvent();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(event, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return <div className="container section-padding">Loading event details...</div>;
  if (!event) return <div className="container section-padding">Event not found.</div>;

  const formattedDate = new Date(event.date).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const formattedTime = new Date(event.date).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="event-details-page container section-padding">
      <button onClick={() => navigate(-1)} style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '0.5rem', 
        marginBottom: '2rem',
        fontWeight: 600,
        color: 'var(--text-muted)'
      }}>
        <ChevronLeft size={20} /> Back to Events
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '4rem' }}>
        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div style={{ height: '450px', borderRadius: '24px', overflow: 'hidden', marginBottom: '2.5rem', boxShadow: 'var(--shadow-lg)' }}>
            <img 
              src={event.image} 
              alt={event.title} 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>

          <h1 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.1 }}>{event.title}</h1>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem', marginBottom: '3rem' }}>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ background: '#f1f5f9', p: '0.75rem', borderRadius: '12px', width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Calendar color="var(--primary)" size={20} />
              </div>
              <div>
                <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>{formattedDate}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{formattedTime}</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ background: '#f1f5f9', p: '0.75rem', borderRadius: '12px', width: '45px', height: '45px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MapPin color="var(--primary)" size={20} />
              </div>
              <div>
                <p style={{ fontWeight: 700, fontSize: '0.95rem' }}>{event.location}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>View on Map</p>
              </div>
            </div>
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '2rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1rem' }}>About this event</h3>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '1.1rem' }}>
              {event.description}
            </p>
          </div>
        </motion.div>

        {/* Booking Sidebar */}
        <motion.aside
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          style={{ height: 'fit-content' }}
        >
          <div style={{ 
            background: 'white', 
            padding: '2.5rem', 
            borderRadius: '24px', 
            border: '1px solid var(--border-color)',
            boxShadow: 'var(--shadow-md)',
            position: 'sticky',
            top: '120px'
          }}>
            <div style={{ marginBottom: '2rem' }}>
              <p style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Ticket Price</p>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 800 }}>${event.price} <span style={{ fontSize: '1rem', color: 'var(--text-muted)', fontWeight: 400 }}>/ ticket</span></h2>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <label style={{ display: 'block', marginBottom: '1rem', fontWeight: 600 }}>Select Tickets</label>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                background: '#f8fafc',
                padding: '0.75rem 1rem',
                borderRadius: '12px',
                border: '1px solid var(--border-color)'
              }}>
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)' }}
                >
                  <Minus size={16} />
                </button>
                <span style={{ fontWeight: 700, fontSize: '1.2rem' }}>{quantity}</span>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  style={{ width: '32px', height: '32px', borderRadius: '8px', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-color)' }}
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: 700, fontSize: '1.2rem' }}>
              <span>Total</span>
              <span>${event.price * quantity}</span>
            </div>

            <button 
              onClick={handleAddToCart}
              className={`btn btn-primary`}
              style={{ 
                width: '100%', 
                justifyContent: 'center', 
                padding: '1.2rem',
                fontSize: '1.1rem',
                background: added ? 'var(--secondary)' : 'var(--primary)'
              }}
            >
              {added ? 'Added to Cart!' : <><ShoppingBag size={20} /> Add to Cart</>}
            </button>

            <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                <Users size={14} /> Only {event.ticketsAvailable} tickets left
              </p>
            </div>
          </div>
        </motion.aside>
      </div>
    </div>
  );
};

export default EventDetails;
