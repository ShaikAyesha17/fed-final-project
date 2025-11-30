// src/App.jsx
import React, { useState, useEffect } from 'react';
import './App.css';

// ---------- API utilities ----------
const API_URL = import.meta.env.PROD ? '/api' : 'http://localhost:3001/api';

async function loadState() {
  try {
    const response = await fetch(`${API_URL}/data`);
    if (!response.ok) return null;
    return await response.json();
  } catch (e) {
    console.error('loadState error', e);
    return null;
  }
}

async function saveState(state) {
  try {
    const response = await fetch(`${API_URL}/data`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state)
    });
    return response.ok;
  } catch (e) {
    console.error('saveState error', e);
    return false;
  }
}

// ---------- Mock starter data ----------
const starterState = {
  users: [
    { id: 'u_admin', role: 'admin', name: 'Admin', email: 'admin@farmvalue.com', password: 'admin123' },
    { id: 'u_farmer1', role: 'farmer', name: 'Farmer Ravi', email: 'ravi@farm.com', password: 'farmer123' },
    { id: 'u_buyer1', role: 'buyer', name: 'Buyer Asha', email: 'asha@buyer.com', password: 'buyer123' }
  ],
    products: [
    {
      id: 'p1',
      farmerId: 'u_farmer1',
      title: 'Homemade Mango Pickle (250g)',
      description: 'Traditionally fermented mango pickle. No preservatives.',
      price: 150,
      inventory: 30,
      images: ['/images/mango.jpg'],
      categories: ['Processed Food']
    },
    {
      id: 'p2',
      farmerId: 'u_farmer1',
      title: 'Chicken Pickle (350g)',
      description: 'Spicy chicken pickle made in small batches.',
      price: 500,
      inventory: 20,
      images: ['https://nirmalashomekitchen.com/wp-content/uploads/2025/06/chicken-pickle-6.jpg'],
      categories: ['Processed Food']
    },

    /* Handmade items (non-food) */
    {
      id: 'p3',
      farmerId: 'u_farmer1',
      title: 'Handwoven Jute Basket',
      description: 'Durable handwoven jute basket — perfect for storage or decor.',
      price: 850,
      inventory: 12,
      images: ['https://artycraftz.com/cdn/shop/files/Handmade_Jute_Basket_for_Accessories_-_ArtyCraftz.com-1820114.jpg?v=1730903277'],
      categories: ['Handmade', 'Home']
    },
    {
      id: 'p4',
      farmerId: 'u_farmer1',
      title: 'Terracotta Pottery Mug',
      description: 'Hand-thrown terracotta mug with a natural glaze — dishwasher safe.',
      price: 420,
      inventory: 18,
      images: ['https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=300&fit=crop'],
      categories: ['Handmade', 'Kitchen']
    },
    {
      id: 'p5',
      farmerId: 'u_farmer1',
      title: 'Embroidered Cotton Scarf',
      description: 'Soft cotton scarf hand-embroidered with traditional patterns.',
      price: 650,
      inventory: 25,
      images: ['https://koraindia.com/cdn/shop/products/BH-10-KORA11915_1024x.jpg?v=1628332578'],
      categories: ['Handmade', 'Textiles']
    },

    /* More food / value-added */
    {
      id: 'p6',
      farmerId: 'u_farmer1',
      title: 'Raw Wild Honey (500g)',
      description: 'Cold-extracted wild honey — unfiltered and 100% natural.',
      price: 420,
      inventory: 15,
      images: ['https://artycraftz.com/cdn/shop/files/Handmade_Jute_Basket_for_Accessories_-_ArtyCraftz.com-1820114.jpg?v=1730903277'],
      categories: ['Food', 'Honey']
    },
    {
      id: 'p7',
      farmerId: 'u_farmer1',
      title: 'Mixed Fruit Jam (250g)',
      description: 'Seasonal fruit jam made from local orchard fruits.',
      price: 220,
      inventory: 40,
      images: ['https://static.toiimg.com/thumb/54444128.cms?imgsize=83706&width=800&height=800'],
      categories: ['Processed Food']
    }
  ],

  orders: []
};

// ---------- Login Page ----------
function LoginPage({ onLogin, onSwitchToSignup }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      const data = await response.json();
      
      if (data.success) {
        onLogin(data.user);
      } else {
        setError(data.error || 'Invalid email or password');
      }
    } catch (err) {
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
      <div className="card" style={{ maxWidth: '420px', width: '100%', margin: '20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '12px' }}>
            <FarmLogo size={48} />
            <div className="logo-text" style={{ fontSize: '1.5rem' }}>FarmValue</div>
          </div>
          <h2 style={{ margin: '12px 0 8px' }}>Welcome Back</h2>
          <p className="muted" style={{ margin: 0 }}>Login to your account</p>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
          />
          {error && <div style={{ color: 'var(--danger)', fontSize: '0.9rem' }}>{error}</div>}
          <button type="submit" style={{ width: '100%', marginTop: '8px' }} disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem' }}>
          <span className="muted">Don't have an account? </span>
          <a href="#" onClick={(e) => { e.preventDefault(); onSwitchToSignup(); }} style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'none' }}>Sign up</a>
        </div>

        <div style={{ marginTop: '24px', padding: '12px', background: 'var(--accent-100)', borderRadius: '8px', fontSize: '0.85rem' }}>
          <strong>Demo Accounts:</strong><br/>
          Admin: admin@farmvalue.com / admin123<br/>
          Farmer: ravi@farm.com / farmer123<br/>
          Buyer: asha@buyer.com / buyer123
        </div>
      </div>
    </div>
  );
}

// ---------- Signup Page ----------
function SignupPage({ onSignup, onSwitchToLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('buyer');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      const response = await fetch(`${API_URL}/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role })
      });
      
      const data = await response.json();
      
      if (data.success) {
        onSignup(data.user);
      } else {
        setError(data.error || 'Failed to create account');
      }
    } catch (err) {
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
      <div className="card" style={{ maxWidth: '420px', width: '100%', margin: '20px' }}>
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '12px' }}>
            <FarmLogo size={48} />
            <div className="logo-text" style={{ fontSize: '1.5rem' }}>FarmValue</div>
          </div>
          <h2 style={{ margin: '12px 0 8px' }}>Create Account</h2>
          <p className="muted" style={{ margin: 0 }}>Join FarmValue today</p>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Password (min 6 characters)"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            minLength={6}
          />
          <select value={role} onChange={e => setRole(e.target.value)}>
            <option value="buyer">Buyer</option>
            <option value="farmer">Farmer</option>
          </select>
          {error && <div style={{ color: 'var(--danger)', fontSize: '0.9rem' }}>{error}</div>}
          <button type="submit" style={{ width: '100%', marginTop: '8px' }} disabled={loading}>
            {loading ? 'Creating account...' : 'Sign Up'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.9rem' }}>
          <span className="muted">Already have an account? </span>
          <a href="#" onClick={(e) => { e.preventDefault(); onSwitchToLogin(); }} style={{ color: 'var(--accent)', fontWeight: 600, textDecoration: 'none' }}>Login</a>
        </div>
      </div>
    </div>
  );
}

// ---------- Logo Component ----------
function FarmLogo({ size = 36 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Barn/House */}
      <path d="M50 15L20 40V75H80V40L50 15Z" fill="#d97706" stroke="#92400e" strokeWidth="2"/>
      <path d="M50 15L35 27V40H65V27L50 15Z" fill="#b45309"/>
      
      {/* Door */}
      <rect x="42" y="55" width="16" height="20" rx="2" fill="#78350f"/>
      
      {/* Window */}
      <rect x="30" y="48" width="10" height="10" rx="1" fill="#fef3c7" stroke="#92400e" strokeWidth="1"/>
      <line x1="35" y1="48" x2="35" y2="58" stroke="#92400e" strokeWidth="1"/>
      <line x1="30" y1="53" x2="40" y2="53" stroke="#92400e" strokeWidth="1"/>
      
      <rect x="60" y="48" width="10" height="10" rx="1" fill="#fef3c7" stroke="#92400e" strokeWidth="1"/>
      <line x1="65" y1="48" x2="65" y2="58" stroke="#92400e" strokeWidth="1"/>
      <line x1="60" y1="53" x2="70" y2="53" stroke="#92400e" strokeWidth="1"/>
      
      {/* Ground/Grass */}
      <ellipse cx="50" cy="80" rx="35" ry="8" fill="#16a34a" opacity="0.6"/>
      
      {/* Wheat stalks */}
      <g transform="translate(15, 70)">
        <line x1="0" y1="10" x2="0" y2="0" stroke="#ca8a04" strokeWidth="2"/>
        <path d="M-2 2 L0 0 L2 2" fill="#eab308"/>
        <path d="M-2 4 L0 2 L2 4" fill="#eab308"/>
        <path d="M-2 6 L0 4 L2 6" fill="#eab308"/>
      </g>
      
      <g transform="translate(85, 70)">
        <line x1="0" y1="10" x2="0" y2="0" stroke="#ca8a04" strokeWidth="2"/>
        <path d="M-2 2 L0 0 L2 2" fill="#eab308"/>
        <path d="M-2 4 L0 2 L2 4" fill="#eab308"/>
        <path d="M-2 6 L0 4 L2 6" fill="#eab308"/>
      </g>
    </svg>
  );
}

// ---------- Header / Navigation ----------
function Header({ darkMode, setDarkMode, currentUser, onLogout, currentPage, setCurrentPage }) {
  function toggleDark() {
    setDarkMode(prev => {
      const next = !prev;
      try { localStorage.setItem('fvf_theme', next ? 'dark' : 'light'); } catch {}
      return next;
    });
  }

  return (
    <header className="navbar">
      <div className="navbar-left">
        <div className="logo" style={{ cursor: 'pointer' }} onClick={() => setCurrentPage('explore')}>
          <FarmLogo size={40} />
          <div className="logo-text">FarmValue</div>
        </div>
      </div>

      <nav className="nav-center" aria-label="Main navigation">
        <a 
          className={`nav-item ${currentPage === 'explore' ? 'active' : ''}`}
          href="#explore" 
          onClick={(e) => { e.preventDefault(); setCurrentPage('explore'); }}
        >
          Explore
        </a>
        <a 
          className={`nav-item ${currentPage === 'farmers' ? 'active' : ''}`}
          href="#farmers" 
          onClick={(e) => { e.preventDefault(); setCurrentPage('farmers'); }}
        >
          Farmers
        </a>
        <a 
          className={`nav-item ${currentPage === 'orders' ? 'active' : ''}`}
          href="#orders" 
          onClick={(e) => { e.preventDefault(); setCurrentPage('orders'); }}
        >
          Orders
        </a>
        <a 
          className={`nav-item ${currentPage === 'about' ? 'active' : ''}`}
          href="#about" 
          onClick={(e) => { e.preventDefault(); setCurrentPage('about'); }}
        >
          About
        </a>
        {currentUser.role === 'farmer' && (
          <a 
            className={`nav-item ${currentPage === 'dashboard' ? 'active' : ''}`}
            href="#dashboard" 
            onClick={(e) => { e.preventDefault(); setCurrentPage('dashboard'); }}
          >
            Dashboard
          </a>
        )}
        {currentUser.role === 'admin' && (
          <a 
            className={`nav-item ${currentPage === 'admin' ? 'active' : ''}`}
            href="#admin" 
            onClick={(e) => { e.preventDefault(); setCurrentPage('admin'); }}
          >
            Admin
          </a>
        )}
      </nav>

      <div className="navbar-right">
        <button
          aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          className="icon-btn"
          onClick={toggleDark}
          title={darkMode ? "Light mode" : "Dark mode"}
          style={{ background: 'transparent', boxShadow: 'none', padding: '8px' }}
        >
          {darkMode ? (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M12 3v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M12 19v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M4.2 4.2l1.4 1.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M18.4 18.4l1.4 1.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M1 12h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M21 12h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M4.2 19.8l1.4-1.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M18.4 5.6l1.4-1.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          )}
        </button>

        <span className="muted" style={{ fontSize: '0.9rem' }}>Hi, {currentUser?.name}</span>
        
        <button onClick={onLogout} className="secondary" style={{ padding: '6px 12px' }}>Logout</button>
      </div>
    </header>
  );
}

// ---------- Farmers Page ----------
function FarmersPage({ state }) {
  const farmers = state.users.filter(u => u.role === 'farmer');
  
  return (
    <main>
      <div className="container fullwidth">
        <div className="page-head">
          <h2>Our Farmers</h2>
          <p className="muted">Meet the farmers behind our products</p>
        </div>

        <div className="grid mt-12">
          {farmers.map(farmer => {
            const farmerProducts = state.products.filter(p => p.farmerId === farmer.id);
            return (
              <div key={farmer.id} className="card">
                <h4>{farmer.name}</h4>
                <p className="muted">{farmer.email}</p>
                <div className="meta" style={{ marginTop: '12px' }}>
                  {farmerProducts.length} products listed
                </div>
                <div style={{ marginTop: '12px' }}>
                  {farmerProducts.slice(0, 3).map(p => (
                    <div key={p.id} className="small" style={{ marginTop: '4px' }}>• {p.title}</div>
                  ))}
                  {farmerProducts.length > 3 && (
                    <div className="small muted" style={{ marginTop: '4px' }}>+ {farmerProducts.length - 3} more</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}

// ---------- Orders Page ----------
function OrdersPage({ state, currentUser }) {
  const userOrders = currentUser.role === 'admin' 
    ? state.orders 
    : state.orders.filter(o => o.buyerId === currentUser.id);

  const totalSpent = userOrders.reduce((sum, order) => {
    return sum + order.items.reduce((orderSum, item) => orderSum + (item.price * item.qty), 0);
  }, 0);

  return (
    <main>
      <div className="container fullwidth">
        <div className="page-head">
          <h2>Orders</h2>
          <p className="muted">{currentUser.role === 'admin' ? 'All orders' : 'Your order history'}</p>
        </div>

        {userOrders.length > 0 && (
          <div className="grid mt-12" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            <div className="card">
              <div className="small muted">Total Orders</div>
              <div className="meta" style={{ fontSize: '1.5rem', marginTop: '8px' }}>{userOrders.length}</div>
            </div>
            <div className="card">
              <div className="small muted">Total Amount</div>
              <div className="meta" style={{ fontSize: '1.5rem', marginTop: '8px' }}>₹{totalSpent}</div>
            </div>
            <div className="card">
              <div className="small muted">Total Items</div>
              <div className="meta" style={{ fontSize: '1.5rem', marginTop: '8px' }}>
                {userOrders.reduce((sum, o) => sum + o.items.reduce((s, i) => s + i.qty, 0), 0)}
              </div>
            </div>
          </div>
        )}

        {userOrders.length === 0 ? (
          <div className="card mt-12">
            <p className="muted">No orders yet</p>
          </div>
        ) : (
          <div className="mt-12" style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {userOrders.map(order => {
              const buyer = state.users.find(u => u.id === order.buyerId);
              const total = order.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
              
              return (
                <div key={order.id} className="card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                    <div>
                      <h4>Order #{order.id}</h4>
                      {currentUser.role === 'admin' && (
                        <div>
                          <p className="muted" style={{ margin: '4px 0' }}>Buyer: {buyer?.name || 'Unknown'}</p>
                          <p className="small muted" style={{ margin: '4px 0' }}>Email: {buyer?.email || 'N/A'}</p>
                        </div>
                      )}
                      <p className="small muted">{new Date(order.date).toLocaleString()}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <div className="meta">₹{total}</div>
                      <div className="small muted">{order.items.length} items</div>
                      <div className="small" style={{ marginTop: '4px', padding: '4px 8px', background: 'var(--accent-100)', borderRadius: '4px', color: 'var(--accent-600)' }}>
                        {order.status || 'Completed'}
                      </div>
                    </div>
                  </div>
                  
                  <div style={{ marginTop: '12px', paddingTop: '12px', borderTop: '1px solid var(--surface-border)' }}>
                    {order.items.map((item, idx) => {
                      const product = state.products.find(p => p.id === item.productId);
                      return (
                        <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', marginTop: '6px' }}>
                          <span className="small">{product?.title || 'Product'} × {item.qty}</span>
                          <span className="small">₹{item.price * item.qty}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

// ---------- About Page ----------
function AboutPage() {
  return (
    <main>
      <div className="container" style={{ maxWidth: '800px', margin: '0 auto' }}>
        <div className="page-head">
          <h2>About FarmValue</h2>
        </div>

        <div className="card mt-12">
          <h3>Our Mission</h3>
          <p>FarmValue connects local farmers directly with buyers, eliminating middlemen and ensuring fair prices for both parties. We believe in sustainable agriculture and supporting local communities.</p>
        </div>

        <div className="card mt-12">
          <h3>What We Offer</h3>
          <ul style={{ marginTop: '12px', paddingLeft: '20px' }}>
            <li style={{ marginTop: '8px' }}>Fresh, locally-sourced products</li>
            <li style={{ marginTop: '8px' }}>Direct connection between farmers and buyers</li>
            <li style={{ marginTop: '8px' }}>Handmade and artisanal goods</li>
            <li style={{ marginTop: '8px' }}>Value-added farm products</li>
            <li style={{ marginTop: '8px' }}>Transparent pricing and quality assurance</li>
          </ul>
        </div>

        <div className="card mt-12">
          <h3>How It Works</h3>
          <div style={{ marginTop: '12px' }}>
            <div style={{ marginTop: '12px' }}>
              <strong>For Buyers:</strong>
              <p className="small" style={{ marginTop: '4px' }}>Browse products, add to cart, and place orders directly from local farmers.</p>
            </div>
            <div style={{ marginTop: '16px' }}>
              <strong>For Farmers:</strong>
              <p className="small" style={{ marginTop: '4px' }}>List your products, manage inventory, and reach customers in your community.</p>
            </div>
          </div>
        </div>

        <div className="card mt-12">
          <h3>Contact Us</h3>
          <p style={{ marginTop: '8px' }}>Email: support@farmvalue.com</p>
          <p style={{ marginTop: '4px' }}>Phone: +91 1234567890</p>
        </div>
      </div>
    </main>
  );
}

function ProductCard({ p, onAddToCart, onEdit, onDelete, onBuy, showFarmer }) {
  const img = p.images && p.images.length ? p.images[0] : null;

  return (
    <article className="card product-card">
      {img && (
        <div className="product-img-wrap">
          <img src={img} alt={p.title} className="product-img" />
        </div>
      )}

      <div className="product-body">
        <h4 className="title">{p.title}</h4>
        <p className="desc">{p.description}</p>
        <div className="meta">₹{p.price} · {p.inventory} in stock</div>

        <div className="card-bottom">
          <div className="row">
            {onAddToCart && <button onClick={() => onAddToCart(p)}>Add to cart</button>}
            {onBuy && <button onClick={() => onBuy(p)}>Buy</button>}
            {onEdit && <button onClick={() => onEdit(p)} className="secondary">Edit</button>}
            {onDelete && <button onClick={() => onDelete(p)} className="secondary">Delete</button>}
          </div>
          {showFarmer && <div className="farmer">Farmer: {p.farmerName || p.farmerId}</div>}
        </div>
      </div>
    </article>
  );
}


/* ---------- Buyer, Farmer, Admin components (unchanged from before) ----------
   For brevity these are unchanged from your last working version.
   (BuyerCatalog, FarmerDashboard, AdminPanel) 
   We'll reuse them exactly as earlier — scroll below to the App() function.
*/

// ---------- Buyer view (uses shared cart) ----------
function BuyerCatalog({ state, addToCart, cart, removeFromCart, placeOrder }) {
  const products = state.products.map(prod => ({ ...prod, farmerName: (state.users.find(u => u.id === prod.farmerId) || {}).name }));

  return (
    <main>
      <div className="container fullwidth">
        <div className="page-head">
          <h2 id="explore">Explore Products</h2>
          <div className="muted">Buyer view (frontend-only)</div>
        </div>

        <div className="grid mt-12">
          {products.map(p => <ProductCard key={p.id} p={p} onAddToCart={addToCart} showFarmer />)}
        </div>

        <section className="container mt-22">
          <h3>Your Cart</h3>
          {cart.length === 0 ? <div className="muted">Cart is empty</div> : (
            <div>
              {cart.map((c, idx) => (
                <div className="cart-item" key={c.productId}>
                  <div>
                    <div style={{ fontWeight: 700 }}>{c.title}</div>
                    <div className="small">Qty: {c.qty} · ₹{c.price} each</div>
                  </div>
                  <div className="row">
                    <button className="secondary" onClick={() => removeFromCart(c.productId)}>Remove</button>
                  </div>
                </div>
              ))}
              <div className="mt-10">
                <button onClick={placeOrder}>Place Order</button>
              </div>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

// ---------- Farmer view ----------
function FarmerDashboard({ state, setState, currentFarmerId = 'u_farmer1' }) {
  const farmer = state.users.find(u => u.id === currentFarmerId) || { name: 'Farmer' };
  const myProducts = state.products.filter(p => p.farmerId === currentFarmerId);

  const [form, setForm] = useState({ title: '', description: '', price: '', inventory: '', categories: '' });
  const [editingId, setEditingId] = useState(null);

  function saveProduct(e) {
    e.preventDefault();
    const payload = {
      id: editingId || 'p_' + Date.now(),
      farmerId: currentFarmerId,
      title: form.title,
      description: form.description,
      price: Number(form.price) || 0,
      inventory: Number(form.inventory) || 0,
      categories: form.categories.split(',').map(s => s.trim()).filter(Boolean),
      images: []
    };
    let newProducts;
    if (editingId) {
      newProducts = state.products.map(p => (p.id === editingId ? payload : p));
    } else {
      newProducts = [payload, ...state.products];
    }
    const newState = { ...state, products: newProducts };
    setState(newState);
    saveState(newState);
    setForm({ title: '', description: '', price: '', inventory: '', categories: '' });
    setEditingId(null);
  }

  function editProduct(p) {
    setEditingId(p.id);
    setForm({ title: p.title, description: p.description, price: p.price, inventory: p.inventory, categories: (p.categories || []).join(', ') });
  }

  function deleteProduct(p) {
    if (!confirm('Delete this product?')) return;
    const newState = { ...state, products: state.products.filter(x => x.id !== p.id) };
    setState(newState);
    saveState(newState);
  }

  return (
    <main>
      <div className="container fullwidth">
        <h2>{farmer.name} — Dashboard</h2>

        <div className="flex-row wrap mt-12">
          <div className="col-1">
            <h3>{editingId ? 'Edit product' : 'Add product'}</h3>
            <form onSubmit={saveProduct} className="form">
              <input placeholder="Title" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
              <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required />
              <div className="form-row">
                <input placeholder="Price (INR)" type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} required />
                <input placeholder="Inventory" type="number" value={form.inventory} onChange={e => setForm({ ...form, inventory: e.target.value })} required />
              </div>
              <input placeholder="Categories (comma separated)" value={form.categories} onChange={e => setForm({ ...form, categories: e.target.value })} />
              <div className="actions">
                <button type="submit">{editingId ? 'Save changes' : 'Add product'}</button>
                {editingId && <button type="button" className="secondary" onClick={() => { setEditingId(null); setForm({ title: '', description: '', price: '', inventory: '', categories: '' }); }}>Cancel</button>}
              </div>
            </form>
          </div>

          <div className="col-1">
            <h3>Your Products</h3>
            {myProducts.length === 0 ? <div className="muted">No products yet.</div> : (
              <div className="grid mt-10">
                {myProducts.map(p => (
                  <ProductCard key={p.id} p={{ ...p, farmerName: farmer.name }} onEdit={editProduct} onDelete={deleteProduct} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

// ---------- Admin view ----------
function AdminPanel({ state, setState }) {
  function deleteProduct(p) {
    if (!confirm('Admin: delete product?')) return;
    const newState = { ...state, products: state.products.filter(x => x.id !== p.id) };
    setState(newState);
    saveState(newState);
  }

  return (
    <main>
      <div className="container fullwidth">
        <h2>Admin Panel</h2>

        <section className="mt-10">
          <h3>All Users</h3>
          <ul>
            {state.users.map(u => <li key={u.id}>{u.name} — {u.role}</li>)}
          </ul>
        </section>

        <section className="mt-16">
          <h3>All Products</h3>
          <div className="grid mt-8">
            {state.products.map(p => {
              const farmer = state.users.find(u => u.id === p.farmerId) || {};
              return <ProductCard key={p.id} p={{ ...p, farmerName: farmer.name }} onDelete={deleteProduct} />;
            })}
          </div>
        </section>

        <section className="mt-20">
          <h3>Orders</h3>
          {state.orders.length === 0 ? <div className="muted">No orders yet.</div> : (
            <ul>
              {state.orders.map(o => <li key={o.id}>{o.id} • {o.items.length} items • {new Date(o.date).toLocaleString()}</li>)}
            </ul>
          )}
        </section>
      </div>
    </main>
  );
}

// ---------- Main App ----------
export default function App() {
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('fvf_current_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  
  const [showSignup, setShowSignup] = useState(false);
  const [currentPage, setCurrentPage] = useState('explore');
  
  const [state, setState] = useState(starterState);
  const [dataLoaded, setDataLoaded] = useState(false);

  // Load data from server on mount
  useEffect(() => {
    async function fetchData() {
      const serverData = await loadState();
      if (serverData) {
        // Merge server data with starter products to get latest images
        const mergedProducts = starterState.products.map(starterProd => {
          const savedProd = serverData.products.find(p => p.id === starterProd.id);
          return savedProd ? { ...starterProd, inventory: savedProd.inventory } : starterProd;
        });
        
        const newProducts = serverData.products.filter(p => !starterState.products.find(sp => sp.id === p.id));
        
        setState({
          ...serverData,
          products: [...mergedProducts, ...newProducts]
        });
      }
      setDataLoaded(true);
    }
    fetchData();
  }, []);

  // theme: detect saved / prefers-color-scheme fallback
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('fvf_theme');
      if (saved) return saved === 'dark';
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch (e) {
      return false;
    }
  });

  // cart (kept, but you previously said it's fine)
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem('fvf_cart_v1');
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  // Save state to server whenever it changes
  useEffect(() => {
    if (dataLoaded) {
      saveState(state);
    }
  }, [state, dataLoaded]);

  // theme effect: add/remove .dark on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try { localStorage.setItem('fvf_theme', darkMode ? 'dark' : 'light'); } catch {}
  }, [darkMode]);

  // persist cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem('fvf_cart_v1', JSON.stringify(cart));
    } catch (e) { /* ignore */ }
  }, [cart]);



  // add product to cart (merge qty if exists)
  function addToCart(product) {
    setCart(prev => {
      const found = prev.find(i => i.productId === product.id);
      if (found) {
        return prev.map(i => i.productId === product.id ? { ...i, qty: i.qty + 1 } : i);
      } else {
        return [{ productId: product.id, title: product.title, price: product.price, qty: 1 }, ...prev];
      }
    });
  }

  function removeFromCart(productId) {
    setCart(prev => prev.filter(i => i.productId !== productId));
  }

  function placeOrder() {
    if (cart.length === 0) return alert('Cart empty');
    
    if (!currentUser) {
      alert('Please login to place an order');
      return;
    }
    
    const order = {
      id: 'o_' + Date.now(),
      items: cart.map(c => ({ productId: c.productId, qty: c.qty, price: c.price })),
      buyerId: currentUser.id,
      buyerName: currentUser.name,
      buyerEmail: currentUser.email,
      date: new Date().toISOString(),
      status: 'Pending'
    };
    
    const newState = { ...state, orders: [...state.orders, order] };
    setState(newState);
    setCart([]);
    alert(`Order placed successfully! Order ID: ${order.id}`);
  }

  function handleLogin(user) {
    setCurrentUser(user);
    try {
      localStorage.setItem('fvf_current_user', JSON.stringify(user));
    } catch {}
  }

  function handleSignup(user) {
    setCurrentUser(user);
    try {
      localStorage.setItem('fvf_current_user', JSON.stringify(user));
    } catch {}
  }

  function handleLogout() {
    setCurrentUser(null);
    try {
      localStorage.removeItem('fvf_current_user');
    } catch {}
  }

  // Show loading while data is being fetched
  if (!dataLoaded) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--bg)' }}>
        <div>Loading...</div>
      </div>
    );
  }

  // Show login/signup if not logged in
  if (!currentUser) {
    if (showSignup) {
      return <SignupPage onSignup={handleSignup} onSwitchToLogin={() => setShowSignup(false)} />;
    }
    return <LoginPage onLogin={handleLogin} onSwitchToSignup={() => setShowSignup(true)} />;
  }

  // Render current page
  function renderPage() {
    switch (currentPage) {
      case 'explore':
        return <BuyerCatalog state={state} addToCart={addToCart} cart={cart} removeFromCart={removeFromCart} placeOrder={placeOrder} />;
      case 'farmers':
        return <FarmersPage state={state} />;
      case 'orders':
        return <OrdersPage state={state} currentUser={currentUser} />;
      case 'about':
        return <AboutPage />;
      case 'dashboard':
        return currentUser.role === 'farmer' ? <FarmerDashboard state={state} setState={setState} currentFarmerId={currentUser.id} /> : <BuyerCatalog state={state} addToCart={addToCart} cart={cart} removeFromCart={removeFromCart} placeOrder={placeOrder} />;
      case 'admin':
        return currentUser.role === 'admin' ? <AdminPanel state={state} setState={setState} /> : <BuyerCatalog state={state} addToCart={addToCart} cart={cart} removeFromCart={removeFromCart} placeOrder={placeOrder} />;
      default:
        return <BuyerCatalog state={state} addToCart={addToCart} cart={cart} removeFromCart={removeFromCart} placeOrder={placeOrder} />;
    }
  }

  return (
    <div>
      <Header 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
        currentUser={currentUser} 
        onLogout={handleLogout}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
      {renderPage()}

      <footer>
        <small className="small">FarmValue — Connecting farmers and buyers directly.</small>
      </footer>
    </div>
  );
}
