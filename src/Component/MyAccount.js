import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './MyAccount.css';

const MyAccount = () => {
    const navigate = useNavigate();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [activeTab, setActiveTab] = useState('profile');
    const [isRegistering, setIsRegistering] = useState(false);
    const [user, setUser] = useState(null);
    const [orders, setOrders] = useState([]);
    const [editingProfile, setEditingProfile] = useState(false);

    const [loginForm, setLoginForm] = useState({ email: '', password: '' });
    const [registerForm, setRegisterForm] = useState({
        name: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });
    const [profileForm, setProfileForm] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        zipCode: ''
    });

    useEffect(() => {
        checkLoginStatus();
        loadOrders();
    }, []);

    const checkLoginStatus = () => {
        const savedUser = localStorage.getItem('electrohub_user');
        if (savedUser) {
            const userData = JSON.parse(savedUser);
            setUser(userData);
            setProfileForm(userData);
            setIsLoggedIn(true);
        }
    };

    const loadOrders = () => {
        const savedOrders = localStorage.getItem('electrohub_orders');
        if (savedOrders) {
            setOrders(JSON.parse(savedOrders));
        }
    };

    const handleLogin = (e) => {
        e.preventDefault();
        // Check if user exists in localStorage
        const users = JSON.parse(localStorage.getItem('electrohub_users') || '[]');
        const foundUser = users.find(u => u.email === loginForm.email && u.password === loginForm.password);
        
        if (foundUser) {
            const { password, ...userWithoutPassword } = foundUser;
            localStorage.setItem('electrohub_user', JSON.stringify(userWithoutPassword));
            setUser(userWithoutPassword);
            setProfileForm(userWithoutPassword);
            setIsLoggedIn(true);
        } else {
            alert('Invalid email or password. Please try again or register.');
        }
    };

    const handleRegister = (e) => {
        e.preventDefault();
        if (registerForm.password !== registerForm.confirmPassword) {
            alert('Passwords do not match!');
            return;
        }

        const users = JSON.parse(localStorage.getItem('electrohub_users') || '[]');
        const exists = users.find(u => u.email === registerForm.email);
        
        if (exists) {
            alert('User with this email already exists!');
            return;
        }

        const newUser = {
            id: Date.now(),
            name: registerForm.name,
            email: registerForm.email,
            phone: registerForm.phone,
            password: registerForm.password,
            address: '',
            city: '',
            zipCode: '',
            joinDate: new Date().toISOString()
        };

        users.push(newUser);
        localStorage.setItem('electrohub_users', JSON.stringify(users));

        const { password, ...userWithoutPassword } = newUser;
        localStorage.setItem('electrohub_user', JSON.stringify(userWithoutPassword));
        setUser(userWithoutPassword);
        setProfileForm(userWithoutPassword);
        setIsLoggedIn(true);
    };

    const handleLogout = () => {
        localStorage.removeItem('electrohub_user');
        setUser(null);
        setIsLoggedIn(false);
        setLoginForm({ email: '', password: '' });
    };

    const handleProfileUpdate = (e) => {
        e.preventDefault();
        const updatedUser = { ...user, ...profileForm };
        
        // Update in users list
        const users = JSON.parse(localStorage.getItem('electrohub_users') || '[]');
        const updatedUsers = users.map(u => 
            u.id === user.id ? { ...u, ...profileForm } : u
        );
        localStorage.setItem('electrohub_users', JSON.stringify(updatedUsers));
        
        // Update current user
        localStorage.setItem('electrohub_user', JSON.stringify(updatedUser));
        setUser(updatedUser);
        setEditingProfile(false);
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed': return '#3fb950';
            case 'processing': return '#58a6ff';
            case 'shipped': return '#a371f7';
            case 'delivered': return '#3fb950';
            default: return '#8b949e';
        }
    };

    // Login/Register Form
    if (!isLoggedIn) {
        return (
            <div className="account-container">
                <div className="auth-wrapper">
                    <div className="auth-card">
                        <div className="auth-header">
                            <div className="auth-logo">⚡</div>
                            <h1>{isRegistering ? 'Create Account' : 'Welcome Back'}</h1>
                            <p>{isRegistering ? 'Join ElectroHub today' : 'Sign in to your account'}</p>
                        </div>

                        {!isRegistering ? (
                            <form onSubmit={handleLogin} className="auth-form">
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        value={loginForm.email}
                                        onChange={(e) => setLoginForm({...loginForm, email: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Password</label>
                                    <input
                                        type="password"
                                        placeholder="••••••••"
                                        value={loginForm.password}
                                        onChange={(e) => setLoginForm({...loginForm, password: e.target.value})}
                                        required
                                    />
                                </div>
                                <button type="submit" className="auth-btn primary">
                                    Sign In
                                </button>
                                <p className="auth-switch">
                                    Don't have an account?{' '}
                                    <button type="button" onClick={() => setIsRegistering(true)}>
                                        Register
                                    </button>
                                </p>
                            </form>
                        ) : (
                            <form onSubmit={handleRegister} className="auth-form">
                                <div className="form-group">
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        value={registerForm.name}
                                        onChange={(e) => setRegisterForm({...registerForm, name: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Email Address</label>
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        value={registerForm.email}
                                        onChange={(e) => setRegisterForm({...registerForm, email: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Phone Number</label>
                                    <input
                                        type="tel"
                                        placeholder="+1 234 567 8900"
                                        value={registerForm.phone}
                                        onChange={(e) => setRegisterForm({...registerForm, phone: e.target.value})}
                                        required
                                    />
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <label>Password</label>
                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                            value={registerForm.password}
                                            onChange={(e) => setRegisterForm({...registerForm, password: e.target.value})}
                                            required
                                        />
                                    </div>
                                    <div className="form-group">
                                        <label>Confirm Password</label>
                                        <input
                                            type="password"
                                            placeholder="••••••••"
                                            value={registerForm.confirmPassword}
                                            onChange={(e) => setRegisterForm({...registerForm, confirmPassword: e.target.value})}
                                            required
                                        />
                                    </div>
                                </div>
                                <button type="submit" className="auth-btn primary">
                                    Create Account
                                </button>
                                <p className="auth-switch">
                                    Already have an account?{' '}
                                    <button type="button" onClick={() => setIsRegistering(false)}>
                                        Sign In
                                    </button>
                                </p>
                            </form>
                        )}
                    </div>

                    <div className="auth-features">
                        <h3>Why Join ElectroHub?</h3>
                        <ul>
                            <li><span className="feature-icon">🚀</span> Fast checkout experience</li>
                            <li><span className="feature-icon">📦</span> Track your orders easily</li>
                            <li><span className="feature-icon">💰</span> Exclusive member discounts</li>
                            <li><span className="feature-icon">❤️</span> Save your favorite items</li>
                            <li><span className="feature-icon">🔔</span> Get notified on deals</li>
                        </ul>
                    </div>
                </div>
            </div>
        );
    }

    // Logged In View
    return (
        <div className="account-container">
            <div className="account-header">
                <h1>
                    <span className="header-icon">👤</span>
                    My Account
                </h1>
                <button className="logout-btn" onClick={handleLogout}>
                    <span>🚪</span> Logout
                </button>
            </div>

            <div className="account-content">
                {/* Sidebar */}
                <div className="account-sidebar">
                    <div className="user-card">
                        <div className="user-avatar">
                            {user?.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <h3>{user?.name}</h3>
                        <p>{user?.email}</p>
                        <span className="member-badge">
                            ⚡ Member since {formatDate(user?.joinDate)}
                        </span>
                    </div>

                    <nav className="account-nav">
                        <button 
                            className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
                            onClick={() => setActiveTab('profile')}
                        >
                            <span className="nav-icon">👤</span>
                            Profile
                        </button>
                        <button 
                            className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
                            onClick={() => setActiveTab('orders')}
                        >
                            <span className="nav-icon">📦</span>
                            My Orders
                            {orders.length > 0 && <span className="nav-badge">{orders.length}</span>}
                        </button>
                        <button 
                            className={`nav-item ${activeTab === 'addresses' ? 'active' : ''}`}
                            onClick={() => setActiveTab('addresses')}
                        >
                            <span className="nav-icon">📍</span>
                            Addresses
                        </button>
                        <button 
                            className={`nav-item ${activeTab === 'wishlist' ? 'active' : ''}`}
                            onClick={() => setActiveTab('wishlist')}
                        >
                            <span className="nav-icon">❤️</span>
                            Wishlist
                        </button>
                        <button 
                            className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
                            onClick={() => setActiveTab('settings')}
                        >
                            <span className="nav-icon">⚙️</span>
                            Settings
                        </button>
                    </nav>
                </div>

                {/* Main Content */}
                <div className="account-main">
                    {/* Profile Tab */}
                    {activeTab === 'profile' && (
                        <div className="tab-content">
                            <div className="tab-header">
                                <h2>Profile Information</h2>
                                {!editingProfile && (
                                    <button className="edit-btn" onClick={() => setEditingProfile(true)}>
                                        ✏️ Edit Profile
                                    </button>
                                )}
                            </div>

                            {!editingProfile ? (
                                <div className="profile-info">
                                    <div className="info-grid">
                                        <div className="info-item">
                                            <label>Full Name</label>
                                            <p>{user?.name || '-'}</p>
                                        </div>
                                        <div className="info-item">
                                            <label>Email</label>
                                            <p>{user?.email || '-'}</p>
                                        </div>
                                        <div className="info-item">
                                            <label>Phone</label>
                                            <p>{user?.phone || '-'}</p>
                                        </div>
                                        <div className="info-item">
                                            <label>Address</label>
                                            <p>{user?.address || 'Not set'}</p>
                                        </div>
                                        <div className="info-item">
                                            <label>City</label>
                                            <p>{user?.city || 'Not set'}</p>
                                        </div>
                                        <div className="info-item">
                                            <label>ZIP Code</label>
                                            <p>{user?.zipCode || 'Not set'}</p>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleProfileUpdate} className="profile-form">
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label>Full Name</label>
                                            <input
                                                type="text"
                                                value={profileForm.name}
                                                onChange={(e) => setProfileForm({...profileForm, name: e.target.value})}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Email</label>
                                            <input
                                                type="email"
                                                value={profileForm.email}
                                                onChange={(e) => setProfileForm({...profileForm, email: e.target.value})}
                                                required
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Phone</label>
                                            <input
                                                type="tel"
                                                value={profileForm.phone}
                                                onChange={(e) => setProfileForm({...profileForm, phone: e.target.value})}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Address</label>
                                            <input
                                                type="text"
                                                value={profileForm.address}
                                                onChange={(e) => setProfileForm({...profileForm, address: e.target.value})}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>City</label>
                                            <input
                                                type="text"
                                                value={profileForm.city}
                                                onChange={(e) => setProfileForm({...profileForm, city: e.target.value})}
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>ZIP Code</label>
                                            <input
                                                type="text"
                                                value={profileForm.zipCode}
                                                onChange={(e) => setProfileForm({...profileForm, zipCode: e.target.value})}
                                            />
                                        </div>
                                    </div>
                                    <div className="form-actions">
                                        <button type="submit" className="save-btn">Save Changes</button>
                                        <button type="button" className="cancel-btn" onClick={() => setEditingProfile(false)}>
                                            Cancel
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    )}

                    {/* Orders Tab */}
                    {activeTab === 'orders' && (
                        <div className="tab-content">
                            <div className="tab-header">
                                <h2>My Orders</h2>
                            </div>

                            {orders.length === 0 ? (
                                <div className="empty-state">
                                    <span className="empty-icon">📦</span>
                                    <h3>No orders yet</h3>
                                    <p>Your order history will appear here</p>
                                    <button className="shop-btn" onClick={() => navigate('/shop')}>
                                        Start Shopping
                                    </button>
                                </div>
                            ) : (
                                <div className="orders-list">
                                    {orders.slice().reverse().map(order => (
                                        <div key={order.orderId} className="order-card">
                                            <div className="order-header">
                                                <div className="order-id">
                                                    <span className="label">Order</span>
                                                    <span className="value">#{order.orderId}</span>
                                                </div>
                                                <span 
                                                    className="order-status"
                                                    style={{ 
                                                        background: `${getStatusColor(order.status)}20`,
                                                        color: getStatusColor(order.status)
                                                    }}
                                                >
                                                    {order.status}
                                                </span>
                                            </div>
                                            <div className="order-details">
                                                <div className="order-date">
                                                    <span className="label">Ordered on</span>
                                                    <span className="value">{formatDate(order.orderDate)}</span>
                                                </div>
                                                <div className="order-items-preview">
                                                    {order.items.slice(0, 3).map((item, idx) => (
                                                        <span key={idx} className="item-preview">
                                                            {item.isImg ? (
                                                                <img src={item.image} alt={item.name} />
                                                            ) : (
                                                                item.image
                                                            )}
                                                        </span>
                                                    ))}
                                                    {order.items.length > 3 && (
                                                        <span className="more-items">+{order.items.length - 3}</span>
                                                    )}
                                                </div>
                                                <div className="order-total">
                                                    <span className="label">Total</span>
                                                    <span className="value">${order.total.toFixed(2)}</span>
                                                </div>
                                            </div>
                                            <button 
                                                className="track-btn"
                                                onClick={() => navigate('/track-order')}
                                            >
                                                Track Order →
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Addresses Tab */}
                    {activeTab === 'addresses' && (
                        <div className="tab-content">
                            <div className="tab-header">
                                <h2>Saved Addresses</h2>
                                <button className="add-btn">+ Add Address</button>
                            </div>

                            <div className="addresses-grid">
                                {user?.address ? (
                                    <div className="address-card default">
                                        <span className="default-badge">Default</span>
                                        <h4>{user.name}</h4>
                                        <p>{user.address}</p>
                                        <p>{user.city}, {user.zipCode}</p>
                                        <p>{user.phone}</p>
                                        <div className="address-actions">
                                            <button onClick={() => { setActiveTab('profile'); setEditingProfile(true); }}>
                                                Edit
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="empty-state small">
                                        <span className="empty-icon">📍</span>
                                        <h3>No addresses saved</h3>
                                        <p>Add your address in the profile section</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Wishlist Tab */}
                    {activeTab === 'wishlist' && (
                        <div className="tab-content">
                            <div className="tab-header">
                                <h2>My Wishlist</h2>
                            </div>

                            <div className="empty-state">
                                <span className="empty-icon">❤️</span>
                                <h3>Your wishlist is empty</h3>
                                <p>Save items you love to buy them later</p>
                                <button className="shop-btn" onClick={() => navigate('/shop')}>
                                    Explore Products
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Settings Tab */}
                    {activeTab === 'settings' && (
                        <div className="tab-content">
                            <div className="tab-header">
                                <h2>Account Settings</h2>
                            </div>

                            <div className="settings-section">
                                <h3>Notifications</h3>
                                <div className="setting-item">
                                    <div className="setting-info">
                                        <h4>Email Notifications</h4>
                                        <p>Receive order updates and promotions</p>
                                    </div>
                                    <label className="toggle">
                                        <input type="checkbox" defaultChecked />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                                <div className="setting-item">
                                    <div className="setting-info">
                                        <h4>SMS Notifications</h4>
                                        <p>Get delivery updates via SMS</p>
                                    </div>
                                    <label className="toggle">
                                        <input type="checkbox" />
                                        <span className="slider"></span>
                                    </label>
                                </div>
                            </div>

                            <div className="settings-section">
                                <h3>Security</h3>
                                <div className="setting-item clickable">
                                    <div className="setting-info">
                                        <h4>Change Password</h4>
                                        <p>Update your password regularly</p>
                                    </div>
                                    <span className="arrow">→</span>
                                </div>
                                <div className="setting-item clickable">
                                    <div className="setting-info">
                                        <h4>Two-Factor Authentication</h4>
                                        <p>Add an extra layer of security</p>
                                    </div>
                                    <span className="arrow">→</span>
                                </div>
                            </div>

                            <div className="settings-section danger">
                                <h3>Danger Zone</h3>
                                <div className="setting-item">
                                    <div className="setting-info">
                                        <h4>Delete Account</h4>
                                        <p>Permanently delete your account and data</p>
                                    </div>
                                    <button className="delete-btn">Delete</button>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default MyAccount;

