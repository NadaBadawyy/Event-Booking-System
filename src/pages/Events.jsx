import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, X, ChevronDown, MapPin, Calendar } from 'lucide-react';
import { eventService } from '../services/api';
import EventCard from '../components/events/EventCard';
import { motion, AnimatePresence } from 'framer-motion';

const Events = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: searchParams.get('category') || 'All',
    location: '',
    date: ''
  });

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      try {
        const activeFilters = {};
        if (filters.search) activeFilters.search = filters.search;
        if (filters.category && filters.category !== 'All') activeFilters.category = filters.category;
        if (filters.location) activeFilters.location = filters.location;
        if (filters.date) activeFilters.date = filters.date;

        const data = await eventService.getEvents(activeFilters);
        setEvents(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchEvents, 300); // Debounce search
    return () => clearTimeout(timer);
  }, [filters]);

  const categories = ['All', 'Music', 'Tech', 'Sports', 'Food', 'Art', 'Business', 'Wellness', 'Film'];

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    if (key === 'category') {
      if (value === 'All') {
        searchParams.delete('category');
      } else {
        searchParams.set('category', value);
      }
      setSearchParams(searchParams);
    }
  };

  const clearFilters = () => {
    setFilters({ search: '', category: 'All', location: '', date: '' });
    setSearchParams({});
  };

  return (
    <div className="events-page container section-padding">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800 }}>Explore Events</h1>
          <p style={{ color: 'var(--text-muted)' }}>Found {events.length} events matching your criteria</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '3rem' }}>
        {/* Sidebar Filters */}
        <aside style={{ 
          position: 'sticky', 
          top: '100px', 
          height: 'fit-content',
          background: 'white',
          padding: '2rem',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color)',
          display: 'flex',
          flexDirection: 'column',
          gap: '2rem'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Filter size={18} /> Filters
            </h3>
            <button onClick={clearFilters} style={{ fontSize: '0.85rem', color: 'var(--primary)', fontWeight: 600 }}>Reset</button>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600, fontSize: '0.9rem' }}>Search</label>
            <div style={{ position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                placeholder="Event title..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                style={{ 
                  width: '100%', 
                  padding: '0.75rem 0.75rem 0.75rem 2.5rem', 
                  borderRadius: '10px', 
                  border: '1px solid var(--border-color)',
                  outline: 'none',
                  fontSize: '0.9rem'
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600, fontSize: '0.9rem' }}>Category</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => handleFilterChange('category', cat)}
                  style={{
                    textAlign: 'left',
                    padding: '0.5rem 0.75rem',
                    borderRadius: '8px',
                    fontSize: '0.9rem',
                    background: filters.category === cat ? 'var(--primary)' : 'transparent',
                    color: filters.category === cat ? 'white' : 'var(--text-main)',
                    fontWeight: filters.category === cat ? 600 : 400
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600, fontSize: '0.9rem' }}>Location</label>
            <div style={{ position: 'relative' }}>
              <MapPin size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                placeholder="City..."
                value={filters.location}
                onChange={(e) => handleFilterChange('location', e.target.value)}
                style={{ 
                  width: '100%', 
                  padding: '0.75rem 0.75rem 0.75rem 2.5rem', 
                  borderRadius: '10px', 
                  border: '1px solid var(--border-color)',
                  outline: 'none',
                  fontSize: '0.9rem'
                }}
              />
            </div>
          </div>

          <div>
            <label style={{ display: 'block', marginBottom: '0.75rem', fontWeight: 600, fontSize: '0.9rem' }}>Date</label>
            <div style={{ position: 'relative' }}>
              <Calendar size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="date" 
                value={filters.date}
                onChange={(e) => handleFilterChange('date', e.target.value)}
                style={{ 
                  width: '100%', 
                  padding: '0.75rem 0.75rem 0.75rem 2.5rem', 
                  borderRadius: '10px', 
                  border: '1px solid var(--border-color)',
                  outline: 'none',
                  fontSize: '0.9rem',
                  color: 'var(--text-main)'
                }}
              />
            </div>
          </div>
        </aside>

        {/* Results Grid */}
        <div style={{ flex: 1 }}>
          {loading ? (
            <div className="grid-events">
              {[1,2,3,4,5,6].map(i => (
                <div key={i} style={{ 
                  height: '400px', 
                  background: '#e2e8f0', 
                  borderRadius: 'var(--radius-lg)',
                  animation: 'pulse 1.5s infinite ease-in-out'
                }} />
              ))}
            </div>
          ) : events.length > 0 ? (
            <motion.div 
              layout
              className="grid-events"
            >
              <AnimatePresence>
                {events.map(event => (
                  <motion.div
                    key={event.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.2 }}
                  >
                    <EventCard event={event} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div style={{ 
              textAlign: 'center', 
              padding: '5rem 2rem', 
              background: 'white', 
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)'
            }}>
              <X size={48} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No events found</h3>
              <p style={{ color: 'var(--text-muted)' }}>Try adjusting your filters or search terms.</p>
              <button onClick={clearFilters} className="btn btn-primary" style={{ marginTop: '2rem' }}>
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0% { opacity: 0.5; }
          50% { opacity: 1; }
          100% { opacity: 0.5; }
        }
      `}</style>
    </div>
  );
};

export default Events;
