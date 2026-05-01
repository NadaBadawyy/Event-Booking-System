import { useLocation, Link, Navigate } from 'react-router-dom';
import { CheckCircle, Calendar, MapPin, Download, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Confirmation = () => {
  const location = useLocation();
  const orderData = location.state;

  if (!orderData) {
    return <Navigate to="/" />;
  }

  return (
    <div className="confirmation-page container section-padding">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        style={{ 
          maxWidth: '700px', 
          margin: '0 auto', 
          textAlign: 'center',
          background: 'white',
          padding: '4rem 3rem',
          borderRadius: '32px',
          border: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-lg)'
        }}
      >
        <div style={{ 
          width: '80px', 
          height: '80px', 
          background: '#f0fdf4', 
          borderRadius: '50%', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          margin: '0 auto 2rem',
          color: '#22c55e'
        }}>
          <CheckCircle size={48} />
        </div>

        <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '1rem' }}>Booking Confirmed!</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '3rem' }}>
          Your order <strong>#{orderData.orderId}</strong> has been successfully placed. We've sent a confirmation email with your digital tickets.
        </p>

        <div style={{ 
          background: '#f8fafc', 
          padding: '2rem', 
          borderRadius: '20px', 
          textAlign: 'left',
          marginBottom: '3rem'
        }}>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '1.5rem' }}>Order Details</h3>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Amount Paid</span>
            <span style={{ fontWeight: 700 }}>${orderData.total}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <span style={{ color: 'var(--text-muted)' }}>Status</span>
            <span style={{ color: '#22c55e', fontWeight: 700 }}>Confirmed</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-muted)' }}>Date</span>
            <span style={{ fontWeight: 600 }}>{new Date().toLocaleDateString()}</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}>
          <Link to="/" className="btn btn-primary" style={{ padding: '1rem 2rem' }}>
            Back to Home
          </Link>
          <button className="btn btn-outline" style={{ padding: '1rem 2rem' }}>
            <Download size={18} /> Download Tickets
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Confirmation;
