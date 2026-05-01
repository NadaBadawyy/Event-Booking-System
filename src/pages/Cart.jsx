import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingCart, ArrowRight, ChevronLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="container section-padding" style={{ textAlign: 'center' }}>
        <div style={{ 
          background: 'white', 
          padding: '5rem 2rem', 
          borderRadius: '24px', 
          border: '1px solid var(--border-color)',
          maxWidth: '600px',
          margin: '0 auto'
        }}>
          <div style={{ background: '#f1f5f9', width: '80px', height: '80px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 2rem' }}>
            <ShoppingCart size={40} color="var(--text-muted)" />
          </div>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Your cart is empty</h2>
          <p style={{ color: 'var(--text-muted)', marginBottom: '2.5rem' }}>Looks like you haven't added any events to your cart yet.</p>
          <Link to="/events" className="btn btn-primary">
            Explore Events
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page container section-padding">
      <h1 style={{ fontSize: '2.5rem', fontWeight: 800, marginBottom: '3rem' }}>Shopping Cart</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '3rem' }}>
        {/* Cart Items */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {cart.map((item) => (
            <motion.div 
              layout
              key={item.id} 
              style={{ 
                background: 'white', 
                padding: '1.5rem', 
                borderRadius: '20px', 
                border: '1px solid var(--border-color)',
                display: 'flex',
                gap: '1.5rem',
                alignItems: 'center'
              }}
            >
              <img 
                src={item.image} 
                alt={item.title} 
                style={{ width: '120px', height: '120px', borderRadius: '12px', objectFit: 'cover' }}
              />
              
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, marginBottom: '0.5rem' }}>{item.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1rem' }}>{item.location}</p>
                <p style={{ fontWeight: 700, color: 'var(--primary)' }}>${item.price}</p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', background: '#f8fafc', padding: '0.5rem', borderRadius: '10px' }}>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  style={{ width: '28px', height: '28px', borderRadius: '6px', background: 'white', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Minus size={14} />
                </button>
                <span style={{ fontWeight: 700, minWidth: '20px', textAlign: 'center' }}>{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  style={{ width: '28px', height: '28px', borderRadius: '6px', background: 'white', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Plus size={14} />
                </button>
              </div>

              <div style={{ textAlign: 'right', minWidth: '100px' }}>
                <p style={{ fontWeight: 800, fontSize: '1.1rem' }}>${item.price * item.quantity}</p>
                <button 
                  onClick={() => removeFromCart(item.id)}
                  style={{ color: '#ef4444', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '0.85rem', fontWeight: 600 }}
                >
                  <Trash2 size={14} /> Remove
                </button>
              </div>
            </motion.div>
          ))}

          <Link to="/events" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontWeight: 600, marginTop: '1rem' }}>
            <ChevronLeft size={18} /> Continue Shopping
          </Link>
        </div>

        {/* Order Summary */}
        <aside style={{ height: 'fit-content' }}>
          <div style={{ 
            background: 'white', 
            padding: '2rem', 
            borderRadius: '24px', 
            border: '1px solid var(--border-color)',
            boxShadow: 'var(--shadow-md)'
          }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '1.5rem' }}>Order Summary</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Subtotal</span>
                <span>${cartTotal}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>Service Fee</span>
                <span>$0.00</span>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: 800, marginBottom: '2rem' }}>
              <span>Total</span>
              <span>${cartTotal}</span>
            </div>

            <button 
              onClick={() => navigate('/checkout')}
              className="btn btn-primary" 
              style={{ width: '100%', justifyContent: 'center', padding: '1rem' }}
            >
              Proceed to Checkout <ArrowRight size={18} />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
