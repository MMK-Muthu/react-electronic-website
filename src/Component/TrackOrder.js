import React, { useState, useEffect } from 'react';
import './TrackOrder.css';

const TrackOrder = () => {
    const [orderId, setOrderId] = useState('');
    const [orders, setOrders] = useState([]);
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [searchError, setSearchError] = useState('');

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = () => {
        const savedOrders = localStorage.getItem('electrohub_orders');
        if (savedOrders) {
            setOrders(JSON.parse(savedOrders));
        }
    };

    const searchOrder = (e) => {
        e.preventDefault();
        setSearchError('');
        
        const found = orders.find(order => 
            order.orderId.toLowerCase() === orderId.toLowerCase()
        );
        
        if (found) {
            setSelectedOrder(found);
        } else {
            setSearchError('Order not found. Please check the order ID and try again.');
            setSelectedOrder(null);
        }
    };

    const selectOrder = (order) => {
        setSelectedOrder(order);
        setOrderId(order.orderId);
        setSearchError('');
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'Pending';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'confirmed': return '#3fb950';
            case 'processing': return '#58a6ff';
            case 'shipped': return '#a371f7';
            case 'out-for-delivery': return '#f0c000';
            case 'delivered': return '#3fb950';
            default: return '#8b949e';
        }
    };

    const getStatusIcon = (status, completed) => {
        if (completed) return '✓';
        switch (status) {
            case 'confirmed': return '📋';
            case 'processing': return '⚙️';
            case 'shipped': return '🚚';
            case 'out-for-delivery': return '📦';
            case 'delivered': return '🏠';
            default: return '○';
        }
    };

    // Simulate order progress (for demo purposes)
    const simulateProgress = (order) => {
        const updatedOrders = orders.map(o => {
            if (o.orderId === order.orderId) {
                const currentIndex = o.timeline.findIndex(t => !t.completed);
                if (currentIndex !== -1 && currentIndex < o.timeline.length) {
                    o.timeline[currentIndex].completed = true;
                    o.timeline[currentIndex].date = new Date().toISOString();
                    o.status = o.timeline[currentIndex].status;
                }
            }
            return o;
        });
        
        setOrders(updatedOrders);
        localStorage.setItem('electrohub_orders', JSON.stringify(updatedOrders));
        
        const updated = updatedOrders.find(o => o.orderId === order.orderId);
        setSelectedOrder(updated);
    };

    return (
        <div className="track-container">
            <div className="track-header">
                <h1>
                    <span className="track-icon">📦</span>
                    Track Your Order
                </h1>
                <p>Enter your order ID to track your shipment</p>
            </div>

            <div className="track-content">
                <div className="search-section">
                    <form onSubmit={searchOrder} className="search-form">
                        <div className="search-input-wrapper">
                            <span className="search-icon">🔍</span>
                            <input
                                type="text"
                                placeholder="Enter Order ID (e.g., EH...)"
                                value={orderId}
                                onChange={(e) => setOrderId(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="search-btn">
                            Track Order
                        </button>
                    </form>
                    {searchError && <p className="search-error">{searchError}</p>}
                </div>

                {orders.length > 0 && !selectedOrder && (
                    <div className="recent-orders">
                        <h3>Your Recent Orders</h3>
                        <div className="orders-list">
                            {orders.slice().reverse().map(order => (
                                <div 
                                    key={order.orderId} 
                                    className="order-card"
                                    onClick={() => selectOrder(order)}
                                >
                                    <div className="order-card-header">
                                        <span className="order-id">{order.orderId}</span>
                                        <span 
                                            className="order-status"
                                            style={{ background: `${getStatusColor(order.status)}20`, color: getStatusColor(order.status) }}
                                        >
                                            {order.status.replace('-', ' ')}
                                        </span>
                                    </div>
                                    <div className="order-card-body">
                                        <p className="order-date">
                                            Ordered: {formatDate(order.orderDate)}
                                        </p>
                                        <p className="order-items">
                                            {order.items.length} item(s) • ${order.total.toFixed(2)}
                                        </p>
                                    </div>
                                    <div className="order-card-preview">
                                        {order.items.slice(0, 4).map((item, idx) => (
                                            <span key={idx} className="preview-icon">
                                                {item.isImg ? (
                                                    <img src={item.image} alt={item.name} />
                                                ) : (
                                                    item.image
                                                )}
                                            </span>
                                        ))}
                                        {order.items.length > 4 && (
                                            <span className="preview-more">+{order.items.length - 4}</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {orders.length === 0 && !selectedOrder && (
                    <div className="no-orders">
                        <span className="no-orders-icon">📭</span>
                        <h3>No Orders Yet</h3>
                        <p>You haven't placed any orders yet. Start shopping to track your orders here!</p>
                    </div>
                )}

                {selectedOrder && (
                    <div className="order-details">
                        <div className="order-details-header">
                            <div className="order-info">
                                <h2>Order #{selectedOrder.orderId}</h2>
                                <p>Placed on {formatDate(selectedOrder.orderDate)}</p>
                            </div>
                            <button className="back-to-list" onClick={() => setSelectedOrder(null)}>
                                ← All Orders
                            </button>
                        </div>

                        <div className="tracking-section">
                            <div className="current-status">
                                <span 
                                    className="status-badge"
                                    style={{ background: getStatusColor(selectedOrder.status) }}
                                >
                                    {selectedOrder.status.replace('-', ' ').toUpperCase()}
                                </span>
                                <p className="delivery-estimate">
                                    Estimated Delivery: <strong>{formatDate(selectedOrder.estimatedDelivery)}</strong>
                                </p>
                            </div>

                            <div className="timeline">
                                {selectedOrder.timeline.map((step, index) => (
                                    <div 
                                        key={index} 
                                        className={`timeline-item ${step.completed ? 'completed' : ''}`}
                                    >
                                        <div 
                                            className="timeline-icon"
                                            style={{ 
                                                background: step.completed ? getStatusColor(step.status) : 'transparent',
                                                borderColor: step.completed ? getStatusColor(step.status) : '#30363d'
                                            }}
                                        >
                                            {getStatusIcon(step.status, step.completed)}
                                        </div>
                                        <div className="timeline-content">
                                            <h4>{step.title}</h4>
                                            <p>{step.description}</p>
                                            {step.date && (
                                                <span className="timeline-date">{formatDate(step.date)}</span>
                                            )}
                                        </div>
                                        {index < selectedOrder.timeline.length - 1 && (
                                            <div 
                                                className="timeline-line"
                                                style={{ 
                                                    background: step.completed ? getStatusColor(step.status) : '#30363d'
                                                }}
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>

                            {/* Demo button to simulate progress */}
                            {selectedOrder.status !== 'delivered' && (
                                <button 
                                    className="simulate-btn"
                                    onClick={() => simulateProgress(selectedOrder)}
                                >
                                    🚀 Simulate Next Step (Demo)
                                </button>
                            )}
                        </div>

                        <div className="order-items-section">
                            <h3>Order Items</h3>
                            <div className="order-items-list">
                                {selectedOrder.items.map(item => (
                                    <div key={item.id} className="order-item">
                                        <span className="item-icon">
                                            {item.isImg ? (
                                                <img src={item.image} alt={item.name} />
                                            ) : (
                                                item.image
                                            )}
                                        </span>
                                        <div className="item-info">
                                            <h4>{item.name}</h4>
                                            <p>{item.type}</p>
                                        </div>
                                        <span className="item-qty">×{item.quantity}</span>
                                        <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="order-summary-grid">
                            <div className="summary-card">
                                <h4>Shipping Address</h4>
                                <p>{selectedOrder.customer.name}</p>
                                <p>{selectedOrder.customer.address}</p>
                                <p>{selectedOrder.customer.city}, {selectedOrder.customer.zipCode}</p>
                                <p>{selectedOrder.customer.phone}</p>
                            </div>
                            <div className="summary-card">
                                <h4>Payment Summary</h4>
                                <div className="payment-row">
                                    <span>Subtotal</span>
                                    <span>${selectedOrder.subtotal.toFixed(2)}</span>
                                </div>
                                <div className="payment-row">
                                    <span>Shipping</span>
                                    <span>{selectedOrder.shipping === 0 ? 'FREE' : `$${selectedOrder.shipping.toFixed(2)}`}</span>
                                </div>
                                <div className="payment-row">
                                    <span>Tax</span>
                                    <span>${selectedOrder.tax.toFixed(2)}</span>
                                </div>
                                <div className="payment-row total">
                                    <span>Total</span>
                                    <span>${selectedOrder.total.toFixed(2)}</span>
                                </div>
                                <p className="payment-method">
                                    Paid via: {selectedOrder.customer.paymentMethod === 'cod' ? 'Cash on Delivery' : 
                                              selectedOrder.customer.paymentMethod === 'card' ? 'Credit/Debit Card' : 'UPI'}
                                </p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TrackOrder;

