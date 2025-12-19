import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Cart.css';

const Cart = () => {
    const navigate = useNavigate();
    const [cartItems, setCartItems] = useState([]);
    const [showCheckout, setShowCheckout] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);
    const [orderDetails, setOrderDetails] = useState(null);
    const [customerInfo, setCustomerInfo] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        zipCode: '',
        paymentMethod: 'cod'
    });

    useEffect(() => {
        loadCart();
    }, []);

    const loadCart = () => {
        const savedCart = localStorage.getItem('electrohub_cart');
        if (savedCart) {
            setCartItems(JSON.parse(savedCart));
        }
    };

    const updateCart = (newCart) => {
        setCartItems(newCart);
        localStorage.setItem('electrohub_cart', JSON.stringify(newCart));
        // Dispatch custom event to update header cart count
        window.dispatchEvent(new Event('cartUpdated'));
    };

    const updateQuantity = (productId, newQuantity) => {
        if (newQuantity < 1) return;
        const newCart = cartItems.map(item => 
            item.id === productId ? { ...item, quantity: newQuantity } : item
        );
        updateCart(newCart);
    };

    const removeItem = (productId) => {
        const newCart = cartItems.filter(item => item.id !== productId);
        updateCart(newCart);
    };

    const clearCart = () => {
        updateCart([]);
    };

    const cartSubtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = cartSubtotal > 10 ? 0 : 2.99;
    const tax = cartSubtotal * 0.08;
    const cartTotal = cartSubtotal + shipping + tax;

    const handleInputChange = (e) => {
        setCustomerInfo({
            ...customerInfo,
            [e.target.name]: e.target.value
        });
    };

    const generateOrderId = () => {
        return 'EH' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase();
    };

    const placeOrder = (e) => {
        e.preventDefault();
        
        const orderId = generateOrderId();
        const orderDate = new Date();
        const estimatedDelivery = new Date(orderDate.getTime() + (5 * 24 * 60 * 60 * 1000)); // 5 days from now

        const order = {
            orderId,
            items: cartItems,
            customer: customerInfo,
            subtotal: cartSubtotal,
            shipping,
            tax,
            total: cartTotal,
            status: 'confirmed',
            orderDate: orderDate.toISOString(),
            estimatedDelivery: estimatedDelivery.toISOString(),
            timeline: [
                {
                    status: 'confirmed',
                    title: 'Order Confirmed',
                    description: 'Your order has been placed successfully',
                    date: orderDate.toISOString(),
                    completed: true
                },
                {
                    status: 'processing',
                    title: 'Processing',
                    description: 'We are preparing your order',
                    date: null,
                    completed: false
                },
                {
                    status: 'shipped',
                    title: 'Shipped',
                    description: 'Your order is on the way',
                    date: null,
                    completed: false
                },
                {
                    status: 'out-for-delivery',
                    title: 'Out for Delivery',
                    description: 'Your order will be delivered today',
                    date: null,
                    completed: false
                },
                {
                    status: 'delivered',
                    title: 'Delivered',
                    description: 'Order delivered successfully',
                    date: null,
                    completed: false
                }
            ]
        };

        // Save order to localStorage
        const existingOrders = JSON.parse(localStorage.getItem('electrohub_orders') || '[]');
        existingOrders.push(order);
        localStorage.setItem('electrohub_orders', JSON.stringify(existingOrders));

        // Clear cart
        updateCart([]);

        // Show success
        setOrderDetails(order);
        setOrderPlaced(true);
    };

    if (orderPlaced && orderDetails) {
        return (
            <div className="cart-container">
                <div className="order-success">
                    <div className="success-icon">✓</div>
                    <h1>Order Placed Successfully!</h1>
                    <p className="order-id-display">Order ID: <strong>{orderDetails.orderId}</strong></p>
                    <p className="success-message">
                        Thank you for your purchase! You will receive a confirmation email shortly.
                    </p>
                    
                    <div className="order-summary-card">
                        <h3>Order Summary</h3>
                        <div className="summary-items">
                            {orderDetails.items.map(item => (
                                <div key={item.id} className="summary-item">
                                    <span className="summary-item-info">
                                        {item.isImg ? (
                                            <img src={item.image} alt={item.name} className="summary-item-img" />
                                        ) : (
                                            <span className="summary-item-emoji">{item.image}</span>
                                        )}
                                        {item.name}
                                    </span>
                                    <span>×{item.quantity}</span>
                                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="summary-total">
                            <span>Total Paid:</span>
                            <span>${orderDetails.total.toFixed(2)}</span>
                        </div>
                    </div>

                    <div className="success-actions">
                        <button className="track-btn" onClick={() => navigate('/track-order')}>
                            📦 Track Your Order
                        </button>
                        <button className="continue-btn" onClick={() => navigate('/shop')}>
                            🛒 Continue Shopping
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="cart-container">
            <div className="cart-header">
                <h1>
                    <span className="cart-icon">🛒</span>
                    Shopping Cart
                </h1>
                {cartItems.length > 0 && (
                    <button className="clear-cart-btn" onClick={clearCart}>
                        Clear Cart
                    </button>
                )}
            </div>

            {cartItems.length === 0 ? (
                <div className="empty-cart">
                    <div className="empty-icon">🛒</div>
                    <h2>Your cart is empty</h2>
                    <p>Looks like you haven't added any components yet</p>
                    <button className="shop-now-btn" onClick={() => navigate('/shop')}>
                        Browse Components
                    </button>
                </div>
            ) : (
                <div className="cart-content">
                    <div className="cart-items-section">
                        <div className="cart-items-list">
                            {cartItems.map(item => (
                                <div key={item.id} className="cart-item-card">
                                    <div className="item-image">
                                        {item.isImg ? (
                                            <img src={item.image} alt={item.name} />
                                        ) : (
                                            item.image
                                        )}
                                    </div>
                                    <div className="item-details">
                                        <span className="item-category">{item.category}</span>
                                        <h3 className="item-name">{item.name}</h3>
                                        <p className="item-type">{item.type}</p>
                                    </div>
                                    <div className="item-price">
                                        <span className="unit-price">${item.price.toFixed(2)} each</span>
                                    </div>
                                    <div className="item-quantity">
                                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                                        <span>{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                                    </div>
                                    <div className="item-total">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </div>
                                    <button className="remove-btn" onClick={() => removeItem(item.id)}>
                                        ×
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="cart-summary-section">
                        {!showCheckout ? (
                            <div className="cart-summary">
                                <h3>Order Summary</h3>
                                <div className="summary-row">
                                    <span>Subtotal ({cartItems.reduce((sum, i) => sum + i.quantity, 0)} items)</span>
                                    <span>${cartSubtotal.toFixed(2)}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Shipping</span>
                                    <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                                </div>
                                <div className="summary-row">
                                    <span>Tax (8%)</span>
                                    <span>${tax.toFixed(2)}</span>
                                </div>
                                {shipping === 0 && (
                                    <div className="free-shipping-badge">
                                        ✓ Free shipping on orders over $10
                                    </div>
                                )}
                                <div className="summary-total">
                                    <span>Total</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <button className="checkout-btn" onClick={() => setShowCheckout(true)}>
                                    Proceed to Checkout
                                </button>
                                <button className="continue-shopping-btn" onClick={() => navigate('/shop')}>
                                    Continue Shopping
                                </button>
                            </div>
                        ) : (
                            <div className="checkout-form">
                                <h3>Checkout</h3>
                                <form onSubmit={placeOrder}>
                                    <div className="form-section">
                                        <h4>Contact Information</h4>
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="Full Name"
                                            value={customerInfo.name}
                                            onChange={handleInputChange}
                                            required
                                        />
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Email Address"
                                            value={customerInfo.email}
                                            onChange={handleInputChange}
                                            required
                                        />
                                        <input
                                            type="tel"
                                            name="phone"
                                            placeholder="Phone Number"
                                            value={customerInfo.phone}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>

                                    <div className="form-section">
                                        <h4>Shipping Address</h4>
                                        <input
                                            type="text"
                                            name="address"
                                            placeholder="Street Address"
                                            value={customerInfo.address}
                                            onChange={handleInputChange}
                                            required
                                        />
                                        <div className="form-row">
                                            <input
                                                type="text"
                                                name="city"
                                                placeholder="City"
                                                value={customerInfo.city}
                                                onChange={handleInputChange}
                                                required
                                            />
                                            <input
                                                type="text"
                                                name="zipCode"
                                                placeholder="ZIP Code"
                                                value={customerInfo.zipCode}
                                                onChange={handleInputChange}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="form-section">
                                        <h4>Payment Method</h4>
                                        <div className="payment-options">
                                            <label className={`payment-option ${customerInfo.paymentMethod === 'cod' ? 'selected' : ''}`}>
                                                <input
                                                    type="radio"
                                                    name="paymentMethod"
                                                    value="cod"
                                                    checked={customerInfo.paymentMethod === 'cod'}
                                                    onChange={handleInputChange}
                                                />
                                                <span className="payment-icon">💵</span>
                                                <span>Cash on Delivery</span>
                                            </label>
                                            <label className={`payment-option ${customerInfo.paymentMethod === 'card' ? 'selected' : ''}`}>
                                                <input
                                                    type="radio"
                                                    name="paymentMethod"
                                                    value="card"
                                                    checked={customerInfo.paymentMethod === 'card'}
                                                    onChange={handleInputChange}
                                                />
                                                <span className="payment-icon">💳</span>
                                                <span>Credit/Debit Card</span>
                                            </label>
                                            <label className={`payment-option ${customerInfo.paymentMethod === 'upi' ? 'selected' : ''}`}>
                                                <input
                                                    type="radio"
                                                    name="paymentMethod"
                                                    value="upi"
                                                    checked={customerInfo.paymentMethod === 'upi'}
                                                    onChange={handleInputChange}
                                                />
                                                <span className="payment-icon">📱</span>
                                                <span>UPI Payment</span>
                                            </label>
                                        </div>
                                    </div>

                                    <div className="checkout-total">
                                        <span>Total to Pay:</span>
                                        <span className="total-amount">${cartTotal.toFixed(2)}</span>
                                    </div>

                                    <button type="submit" className="place-order-btn">
                                        ⚡ Place Order
                                    </button>
                                    <button type="button" className="back-btn" onClick={() => setShowCheckout(false)}>
                                        ← Back to Cart
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;

