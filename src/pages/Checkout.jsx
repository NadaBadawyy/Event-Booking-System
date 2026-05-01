import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { eventService } from '../services/api';
import { ChevronLeft, CreditCard, Lock, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    cardName: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData = {
        customer: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone
        },
        items: cart,
        total: cartTotal,
        status: 'Confirmed'
      };

      const result = await eventService.createOrder(orderData);
      
      // Clear cart and redirect to confirmation
      clearCart();
      navigate('/confirmation', { state: { orderId: result.orderId, total: cartTotal } });
    } catch (error) {
      console.error(error);
      alert('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="checkout-page container section-padding">
      <button onClick={() => navigate('/cart')} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', fontWeight: 600, color: 'var(--text-muted)' }}>
        <ChevronLeft size={20} /> Back to Cart
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 400px', gap: '4rem' }}>
        {/* Checkout Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <form onSubmit={handleSubmit}>
            <section style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Personal Information</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>First Name</label>
                  <input required name="firstName" value={formData.firstName} onChange={handleInputChange} type="text" placeholder="John" style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid var(--border-color)', outline: 'none' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>Last Name</label>
                  <input required name="lastName" value={formData.lastName} onChange={handleInputChange} type="text" placeholder="Doe" style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid var(--border-color)', outline: 'none' }} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>Email Address</label>
                  <input required name="email" value={formData.email} onChange={handleInputChange} type="email" placeholder="john@example.com" style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid var(--border-color)', outline: 'none' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>Phone Number</label>
                  <input required name="phone" value={formData.phone} onChange={handleInputChange} type="tel" placeholder="+1 (555) 000-0000" style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid var(--border-color)', outline: 'none' }} />
                </div>
              </div>
            </section>

            <section style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '1.5rem' }}>Payment Details</h2>
              <div style={{ background: '#f8fafc', padding: '2rem', borderRadius: '20px', border: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
                  <CreditCard color="var(--primary)" />
                  <span style={{ fontWeight: 600 }}>Credit or Debit Card</span>
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>Cardholder Name</label>
                  <input required name="cardName" value={formData.cardName} onChange={handleInputChange} type="text" placeholder="JOHN DOE" style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid var(--border-color)', outline: 'none', background: 'white' }} />
                </div>
                <div style={{ marginBottom: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>Card Number</label>
                  <input required name="cardNumber" value={formData.cardNumber} onChange={handleInputChange} type="text" placeholder="0000 0000 0000 0000" style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid var(--border-color)', outline: 'none', background: 'white' }} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>Expiry Date</label>
                    <input required name="expiry" value={formData.expiry} onChange={handleInputChange} type="text" placeholder="MM/YY" style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid var(--border-color)', outline: 'none', background: 'white' }} />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 600 }}>CVV</label>
                    <input required name="cvv" value={formData.cvv} onChange={handleInputChange} type="text" placeholder="123" style={{ width: '100%', padding: '0.75rem', borderRadius: '10px', border: '1px solid var(--border-color)', outline: 'none', background: 'white' }} />
                  </div>
                </div>
              </div>
            </section>

            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem', background: '#f0fdf4', borderRadius: '12px', color: '#166534', fontSize: '0.9rem' }}>
              <ShieldCheck size={20} />
              <p>Your payment information is encrypted and secure. We never store your full card details.</p>
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className="btn btn-primary" 
              style={{ width: '100%', justifyContent: 'center', padding: '1.2rem', marginTop: '2rem', fontSize: '1.1rem' }}
            >
              {loading ? 'Processing...' : `Confirm & Pay $${cartTotal}`}
            </button>
          </form>
        </motion.div>

        {/* Order Summary Sidebar */}
        <aside>
          <div style={{ 
            background: 'white', 
            padding: '2rem', 
            borderRadius: '24px', 
            border: '1px solid var(--border-color)',
            position: 'sticky',
            top: '120px'
          }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem' }}>Booking Summary</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
              {cart.map(item => (
                <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{item.title} x {item.quantity}</span>
                  <span style={{ fontWeight: 600 }}>${item.price * item.quantity}</span>
                </div>
              ))}
            </div>
            <div style={{ paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1.2rem' }}>
              <span>Total Amount</span>
              <span>${cartTotal}</span>
            </div>
            
            <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
              <Lock size={12} /> Secure Checkout
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
