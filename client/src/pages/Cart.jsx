import { Link, useNavigate } from 'react-router-dom';
import { useCart, PRODUCTS } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

// Fix: hooks must be called at component level, not inside event handlers

export default function Cart() {
  const { items, removeItem, subtotal, tax, total, clearCart, addItem } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h1 className="section-title mb-8">🛒 Your Cart</h1>

      {items.length === 0 ? (
        <div className="card text-center py-16">
          <p className="text-4xl mb-4">🛒</p>
          <p className="text-xl font-semibold text-white mb-2">Your cart is empty</p>
          <p className="text-gray-400 mb-6">Add premium plans or job posting credits to get started</p>
          <Link to="/pricing" className="btn-primary">Browse Plans</Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart items */}
          <div className="flex-1 space-y-4">
            {items.map((item) => (
              <div key={item.id} className="card flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-600/30 to-accent-600/30 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
                  {item.type.includes('premium') ? '⭐' : '🎯'}
                </div>
                <div className="flex-1">
                  <p className="text-white font-semibold">{item.name}</p>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                  {item.tag && <span className="badge badge-purple mt-1">{item.tag}</span>}
                </div>
                <div className="text-right">
                  <p className="text-accent-400 font-bold text-lg">₹{item.price.toLocaleString()}</p>
                  <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-300 text-xs transition-colors mt-1" id={`remove-${item.id}`}>
                    ✕ Remove
                  </button>
                </div>
              </div>
            ))}

            <button onClick={clearCart} className="text-gray-500 hover:text-red-400 text-sm transition-colors" id="clear-cart-btn">
              🗑 Clear cart
            </button>
          </div>

          {/* Order summary */}
          <div className="w-full lg:w-72 flex-shrink-0">
            <div className="card border border-white/20 sticky top-20">
              <h2 className="text-white font-bold mb-4">Order Summary</h2>
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-400">Subtotal ({items.length} item{items.length > 1 ? 's' : ''})</span>
                  <span className="text-white">₹{subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">GST (18%)</span>
                  <span className="text-white">₹{tax.toLocaleString()}</span>
                </div>
                <div className="border-t border-white/10 pt-2 flex justify-between font-bold">
                  <span className="text-white">Total</span>
                  <span className="text-accent-400 text-lg">₹{total.toLocaleString()}</span>
                </div>
              </div>

              {/* Benefits */}
              <div className="mb-4 p-3 bg-green-500/10 border border-green-500/20 rounded-xl">
                <p className="text-green-400 text-xs font-semibold mb-1">✅ What you'll get:</p>
                <ul className="space-y-1">
                  {items.map((item) => (
                    <li key={item.id} className="text-gray-300 text-xs flex items-start gap-1">
                      <span className="text-green-400">→</span>
                      {item.type === 'premium_monthly' && 'Premium access for 30 days + AI feedback'}
                      {item.type === 'premium_annual' && 'Premium access for 365 days + AI feedback'}
                      {item.type === 'credits_5' && '5 job posting credits for employers'}
                      {item.type === 'credits_20' && '20 job posting credits for employers'}
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => { if (!user) { navigate('/login'); return; } navigate('/checkout'); }}
                className="btn-primary w-full justify-center"
                id="proceed-checkout-btn"
              >
                Proceed to Checkout →
              </button>
              <Link to="/pricing" className="block text-center text-gray-400 text-sm mt-3 hover:text-white transition-colors">
                + Add more items
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Also show the pricing plans */}
      <div className="mt-12">
        <h2 className="text-xl font-bold text-white mb-4">Add to Cart</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.values(PRODUCTS).map((product) => (
            <div key={product.id} className="card-hover border border-white/10">
              <div className="text-2xl mb-2">{product.type.includes('premium') ? '⭐' : '🎯'}</div>
              <p className="font-semibold text-white mb-1">{product.name}</p>
              <p className="text-gray-400 text-xs mb-3">{product.description}</p>
              <p className="text-accent-400 font-bold mb-3">₹{product.price.toLocaleString()}</p>
              <button onClick={() => addItem(product)} className="btn-primary text-sm w-full justify-center" id={`add-${product.id}`}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
