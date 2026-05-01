import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Calendar, MapPin, ArrowRight, Music, Cpu, Trophy, Utensils } from 'lucide-react';
import { eventService } from '../services/api';
import EventCard from '../components/events/EventCard';
import { motion } from 'framer-motion';

const Home = () => {
  const [featuredEvents, setFeaturedEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await eventService.getEvents();
        setFeaturedEvents(data.slice(0, 3));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const categories = [
    { name: 'Music', icon: <Music />, color: '#8b5cf6' },
    { name: 'Tech', icon: <Cpu />, color: '#3b82f6' },
    { name: 'Sports', icon: <Trophy />, color: '#f59e0b' },
    { name: 'Food', icon: <Utensils />, color: '#ef4444' },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section style={{
        padding: '6rem 0',
        background: 'linear-gradient(135deg, #fdfcfb 0%, #e2d1c3 100%)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{ maxWidth: '700px' }}
          >
            <span style={{ 
              background: 'white', 
              padding: '0.5rem 1rem', 
              borderRadius: '50px', 
              fontSize: '0.85rem', 
              fontWeight: 700, 
              color: 'var(--primary)',
              boxShadow: 'var(--shadow-sm)',
              marginBottom: '1.5rem',
              display: 'inline-block'
            }}>
              Discover the Best Events
            </span>
            <h1 style={{ fontSize: '4rem', fontWeight: 800, lineHeight: 1.1, marginBottom: '1.5rem', color: '#1e293b' }}>
              Create Memories That <span style={{ color: 'var(--primary)' }}>Last Forever.</span>
            </h1>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '2.5rem' }}>
              Find and book the hottest events in your city. From sold-out concerts to exclusive tech summits.
            </p>
            
            <div className="glass" style={{
              padding: '0.75rem',
              borderRadius: '20px',
              display: 'flex',
              gap: '1rem',
              maxWidth: '600px',
              boxShadow: 'var(--shadow-lg)',
              alignItems: 'center'
            }}>
              <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '0.75rem', paddingLeft: '1rem' }}>
                <Search size={20} color="var(--text-muted)" />
                <input 
                  type="text" 
                  placeholder="What are you looking for?" 
                  style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '1rem' }}
                />
              </div>
              <Link to="/events" className="btn btn-primary" style={{ padding: '0.75rem 2rem' }}>
                Search
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Decorative elements */}
        <div style={{
          position: 'absolute',
          right: '-100px',
          top: '50px',
          width: '500px',
          height: '500px',
          background: 'var(--primary)',
          opacity: 0.1,
          borderRadius: '50%',
          filter: 'blur(100px)',
          zIndex: 0
        }} />
      </section>

      {/* Categories Section */}
      <section className="section-padding">
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
            <div>
              <h2 style={{ fontSize: '2.5rem', fontWeight: 700 }}>Explore by Category</h2>
              <p style={{ color: 'var(--text-muted)' }}>Find events that match your interests</p>
            </div>
            <Link to="/events" style={{ color: 'var(--primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              View All <ArrowRight size={18} />
            </Link>
          </div>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem'
          }}>
            {categories.map((cat) => (
              <Link key={cat.name} to={`/events?category=${cat.name}`} className="card" style={{
                padding: '2rem',
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem',
                border: '1px solid var(--border-color)'
              }}>
                <div style={{
                  width: '60px',
                  height: '60px',
                  borderRadius: '50%',
                  background: `${cat.color}20`,
                  color: cat.color,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {cat.icon}
                </div>
                <h3 style={{ fontSize: '1.1rem' }}>{cat.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="section-padding" style={{ background: '#fff' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', fontWeight: 700 }}>Featured Events</h2>
            <p style={{ color: 'var(--text-muted)' }}>Handpicked experiences you shouldn't miss</p>
          </div>
          
          {loading ? (
            <div style={{ textAlign: 'center', padding: '3rem' }}>Loading events...</div>
          ) : (
            <div className="grid-events">
              {featuredEvents.map(event => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
          
          <div style={{ textAlign: 'center', marginTop: '4rem' }}>
            <Link to="/events" className="btn btn-outline" style={{ padding: '1rem 3rem' }}>
              Explore All Events
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
