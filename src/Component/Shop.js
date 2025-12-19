import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Shop.css';

const shopProducts = [
    // Resistors (8 items)
    { id: 1, name: '100Ω Resistor', category: 'Resistor', type: 'Through-hole', resistance: '100Ω', tolerance: '±5%', power: '0.25W', price: 0.05, stock: 500, image: '/images/10ohm-Resistor_29e4e241-d4fd-4b77-b4bb-a5f3e6539223_1024x1024@2x.webp', isImg: true },
    { id: 2, name: '1KΩ Resistor', category: 'Resistor', type: 'Through-hole', resistance: '1KΩ', tolerance: '±1%', power: '0.5W', price: 0.08, stock: 450, image: '/images/10ohm-Resistor_29e4e241-d4fd-4b77-b4bb-a5f3e6539223_1024x1024@2x.webp', isImg: true },
    { id: 3, name: '10KΩ Resistor', category: 'Resistor', type: 'Through-hole', resistance: '10KΩ', tolerance: '±5%', power: '0.25W', price: 0.05, stock: 600, image: '/images/10ohm-Resistor_29e4e241-d4fd-4b77-b4bb-a5f3e6539223_1024x1024@2x.webp', isImg: true },
    { id: 4, name: '100KΩ Resistor', category: 'Resistor', type: 'Through-hole', resistance: '100KΩ', tolerance: '±1%', power: '0.5W', price: 0.10, stock: 300, image: '/images/1.5M-ohm-Resistor_270x270.avif', isImg: true },
    { id: 5, name: '1MΩ Resistor', category: 'Resistor', type: 'Through-hole', resistance: '1MΩ', tolerance: '±5%', power: '0.25W', price: 0.06, stock: 400, image: '/images/1.5M-ohm-Resistor_270x270.avif', isImg: true },
    { id: 6, name: '220Ω SMD 0805', category: 'Resistor', type: 'SMD 0805', resistance: '220Ω', tolerance: '±1%', power: '0.125W', price: 0.02, stock: 1000, image: '/images/315-800x800.jpg', isImg: true },
    { id: 7, name: '4.7KΩ SMD 0603', category: 'Resistor', type: 'SMD 0603', resistance: '4.7KΩ', tolerance: '±1%', power: '0.1W', price: 0.02, stock: 1200, image: '/images/315-800x800.jpg', isImg: true },
    { id: 8, name: '10KΩ SMD 1206', category: 'Resistor', type: 'SMD 1206', resistance: '10KΩ', tolerance: '±5%', power: '0.25W', price: 0.03, stock: 800, image: '/images/315-800x800.jpg', isImg: true },

    // Capacitors (8 items)
    { id: 9, name: '68pF Ceramic', category: 'Capacitor', type: 'Ceramic', capacitance: '68pF', voltage: '50V', tolerance: '±5%', price: 0.10, stock: 350, image: '/images/68pFCeramicCapacitor_Packof5_1024x1024@2x.webp', isImg: true },
    { id: 10, name: '82pF Ceramic', category: 'Capacitor', type: 'Ceramic', capacitance: '82pF', voltage: '50V', tolerance: '±5%', price: 0.12, stock: 280, image: '/images/82pF-Ceramic-Capacitor_1024x1024@2x.webp', isImg: true },
    { id: 11, name: '470µF Electrolytic', category: 'Capacitor', type: 'Electrolytic', capacitance: '470µF', voltage: '16V', tolerance: '±20%', price: 0.35, stock: 400, image: '/images/470uF16VElectrolyticCapacitor_270x270.avif', isImg: true },
    { id: 12, name: '100µF Electrolytic', category: 'Capacitor', type: 'Electrolytic', capacitance: '100µF', voltage: '25V', tolerance: '±20%', price: 0.30, stock: 250, image: '/images/470uF16VElectrolyticCapacitor_270x270.avif', isImg: true },
    { id: 13, name: '68nF Polyester', category: 'Capacitor', type: 'Polyester', capacitance: '68nF', voltage: '100V', tolerance: '±10%', price: 0.25, stock: 150, image: '/images/68000pF-Polyester-Capacitor_270x270.avif', isImg: true },
    { id: 14, name: '100nF Polyester', category: 'Capacitor', type: 'Polyester', capacitance: '100nF', voltage: '63V', tolerance: '±10%', price: 0.20, stock: 300, image: '/images/68000pF-Polyester-Capacitor_270x270.avif', isImg: true },
    { id: 15, name: '22pF Ceramic', category: 'Capacitor', type: 'Ceramic', capacitance: '22pF', voltage: '50V', tolerance: '±5%', price: 0.08, stock: 500, image: '/images/68pFCeramicCapacitor_Packof5_1024x1024@2x.webp', isImg: true },
    { id: 16, name: '1000µF Electrolytic', category: 'Capacitor', type: 'Electrolytic', capacitance: '1000µF', voltage: '25V', tolerance: '±20%', price: 0.80, stock: 200, image: '/images/470uF16VElectrolyticCapacitor_270x270.avif', isImg: true },

    // Inductors (6 items)
    { id: 17, name: '33µH Inductor', category: 'Inductor', type: 'Axial', inductance: '33µH', current: '0.5A', dcr: '0.3Ω', price: 0.25, stock: 300, image: '/images/33-uh-inductor_270x270.avif', isImg: true },
    { id: 18, name: '100µH Inductor', category: 'Inductor', type: 'Axial', inductance: '100µH', current: '0.3A', dcr: '1.2Ω', price: 0.35, stock: 250, image: '/images/33-uh-inductor_270x270.avif', isImg: true },
    { id: 19, name: '220µH Inductor', category: 'Inductor', type: 'Radial', inductance: '220µH', current: '0.5A', dcr: '0.8Ω', price: 0.45, stock: 180, image: '/images/220uH-Inductor_f8565196-2f4f-4514-9ecc-304bab9ba5b0_1024x1024@2x.webp', isImg: true },
    { id: 20, name: '470µH Inductor', category: 'Inductor', type: 'Radial', inductance: '470µH', current: '0.3A', dcr: '1.5Ω', price: 0.50, stock: 200, image: '/images/220uH-Inductor_f8565196-2f4f-4514-9ecc-304bab9ba5b0_1024x1024@2x.webp', isImg: true },
    { id: 21, name: '1mH Inductor', category: 'Inductor', type: 'Ferrite Core', inductance: '1mH', current: '0.2A', dcr: '2.5Ω', price: 0.60, stock: 150, image: '/images/33-uh-inductor_270x270.avif', isImg: true },
    { id: 22, name: '10µH Inductor', category: 'Inductor', type: 'Axial', inductance: '10µH', current: '1A', dcr: '0.1Ω', price: 0.30, stock: 350, image: '/images/220uH-Inductor_f8565196-2f4f-4514-9ecc-304bab9ba5b0_1024x1024@2x.webp', isImg: true },

    // Diodes (5 items)
    { id: 23, name: '1N4148 Signal Diode', category: 'Diode', type: 'Signal', voltage: '100V', current: '200mA', recovery: '4ns', price: 0.05, stock: 800, image: '/images/1N4743A12V-Zener-Diode_1024x1024@2x.webp', isImg: true },
    { id: 24, name: '1N4007 Rectifier', category: 'Diode', type: 'Rectifier', voltage: '1000V', current: '1A', recovery: '2µs', price: 0.08, stock: 600, image: '/images/1N4743A12V-Zener-Diode_1024x1024@2x.webp', isImg: true },
    { id: 25, name: '1N5819 Schottky', category: 'Diode', type: 'Schottky', voltage: '40V', current: '1A', recovery: '10ns', price: 0.15, stock: 400, image: '/images/1N4743A12V-Zener-Diode_1024x1024@2x.webp', isImg: true },
    { id: 26, name: '1N4743A Zener 12V', category: 'Diode', type: 'Zener', voltage: '12V', current: '500mA', power: '1W', price: 0.15, stock: 350, image: '/images/1N4743A12V-Zener-Diode_1024x1024@2x.webp', isImg: true },
    { id: 27, name: '5.1V Zener Diode', category: 'Diode', type: 'Zener', voltage: '5.1V', current: '500mA', power: '0.5W', price: 0.12, stock: 700, image: '/images/1N4743A12V-Zener-Diode_1024x1024@2x.webp', isImg: true },

    // Transistors (5 items)
    { id: 28, name: '2N2222 NPN', category: 'Transistor', type: 'NPN BJT', voltage: '40V', current: '600mA', gain: '100-300', price: 0.10, stock: 500, image: '/images/IMG_3965_46a53871-10f0-496d-8bf9-174dc8c6f3b4_270x270.avif', isImg: true },
    { id: 29, name: '2N3906 PNP', category: 'Transistor', type: 'PNP BJT', voltage: '40V', current: '200mA', gain: '100-300', price: 0.10, stock: 450, image: '/images/IMG_3965_46a53871-10f0-496d-8bf9-174dc8c6f3b4_270x270.avif', isImg: true },
    { id: 30, name: 'IRF540N MOSFET', category: 'Transistor', type: 'N-Channel MOSFET', voltage: '100V', current: '33A', rdsOn: '44mΩ', price: 1.50, stock: 200, image: '/images/IMG_3965_46a53871-10f0-496d-8bf9-174dc8c6f3b4_270x270.avif', isImg: true },
    { id: 31, name: 'IRLZ44N Logic MOSFET', category: 'Transistor', type: 'N-Channel MOSFET', voltage: '55V', current: '47A', rdsOn: '22mΩ', price: 1.80, stock: 180, image: '/images/IMG_3965_46a53871-10f0-496d-8bf9-174dc8c6f3b4_270x270.avif', isImg: true },
    { id: 32, name: 'BC547 NPN', category: 'Transistor', type: 'NPN BJT', voltage: '45V', current: '100mA', gain: '110-800', price: 0.05, stock: 900, image: '/images/IMG_3965_46a53871-10f0-496d-8bf9-174dc8c6f3b4_270x270.avif', isImg: true },

    // ICs (6 items)
    { id: 33, name: 'NE555 Timer IC', category: 'IC', type: 'Timer', pins: '8-pin DIP', voltage: '4.5-16V', freq: '500kHz', price: 0.30, stock: 400, image: '/images/555-Timer-IC_270x270.avif', isImg: true },
    { id: 34, name: 'LM556 Dual Timer', category: 'IC', type: 'Dual Timer', pins: '14-pin DIP', voltage: '4.5-16V', freq: '500kHz', price: 0.50, stock: 300, image: '/images/lm556-dual-timer_270x270.avif', isImg: true },
    { id: 35, name: 'LM7805 Regulator', category: 'IC', type: 'Voltage Regulator', pins: 'TO-220', output: '5V/1.5A', dropout: '2V', price: 0.50, stock: 300, image: '/images/555-Timer-IC_270x270.avif', isImg: true },
    { id: 36, name: 'LM358 Op-Amp', category: 'IC', type: 'Op-Amp', pins: '8-pin DIP', channels: 'Dual', bandwidth: '1MHz', price: 0.25, stock: 350, image: '/images/lm556-dual-timer_270x270.avif', isImg: true },
    { id: 37, name: 'CD4017 Decade Counter', category: 'IC', type: 'Logic', pins: '16-pin DIP', outputs: '10', voltage: '3-15V', price: 0.35, stock: 250, image: '/images/555-Timer-IC_270x270.avif', isImg: true },
    { id: 38, name: 'ATmega328P', category: 'IC', type: 'Microcontroller', pins: '28-pin DIP', flash: '32KB', speed: '20MHz', price: 3.50, stock: 100, image: '/images/lm556-dual-timer_270x270.avif', isImg: true },

    // SMD Components Mix (4 items)
    { id: 39, name: 'SMD LED Red 0805', category: 'SMD', type: 'LED', color: 'Red', voltage: '2V', current: '20mA', price: 0.03, stock: 2000, image: '🔴' },
    { id: 40, name: 'SMD LED Green 0603', category: 'SMD', type: 'LED', color: 'Green', voltage: '3.2V', current: '20mA', price: 0.04, stock: 1800, image: '🟢' },
    { id: 41, name: '16MHz SMD Crystal', category: 'SMD', type: 'Crystal', frequency: '16MHz', tolerance: '±20ppm', load: '18pF', price: 0.25, stock: 500, image: '💠' },
    { id: 42, name: 'USB Type-C Connector', category: 'SMD', type: 'Connector', pins: '16-pin', current: '3A', standard: 'USB 2.0', price: 0.80, stock: 300, image: '🔌' }
];

const categories = ['All', 'Resistor', 'Capacitor', 'Inductor', 'Diode', 'Transistor', 'IC', 'SMD'];
const priceRanges = [
    { label: 'All Prices', min: 0, max: Infinity },
    { label: 'Under $0.10', min: 0, max: 0.10 },
    { label: '$0.10 - $0.50', min: 0.10, max: 0.50 },
    { label: '$0.50 - $1.00', min: 0.50, max: 1.00 },
    { label: 'Over $1.00', min: 1.00, max: Infinity }
];

const Shop = () => {
    const navigate = useNavigate();
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [selectedPriceRange, setSelectedPriceRange] = useState(priceRanges[0]);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);
    const [cart, setCart] = useState([]);
    const [showCart, setShowCart] = useState(false);
    const [sortBy, setSortBy] = useState('name');

    // Load cart from localStorage on component mount
    useEffect(() => {
        const savedCart = localStorage.getItem('electrohub_cart');
        if (savedCart) {
            setCart(JSON.parse(savedCart));
        }
    }, []);

    // Save cart to localStorage and dispatch event for header update
    const updateCart = (newCart) => {
        setCart(newCart);
        localStorage.setItem('electrohub_cart', JSON.stringify(newCart));
        window.dispatchEvent(new Event('cartUpdated'));
    };

    const filteredProducts = useMemo(() => {
        let filtered = shopProducts;

        // Filter by category
        if (selectedCategory !== 'All') {
            filtered = filtered.filter(p => p.category === selectedCategory);
        }

        // Filter by price range
        filtered = filtered.filter(p => 
            p.price >= selectedPriceRange.min && p.price < selectedPriceRange.max
        );

        // Filter by search
        if (searchQuery) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(query) || 
                p.type.toLowerCase().includes(query)
            );
        }

        // Sort
        switch (sortBy) {
            case 'price-low':
                filtered = [...filtered].sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                filtered = [...filtered].sort((a, b) => b.price - a.price);
                break;
            case 'name':
            default:
                filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
        }

        return filtered;
    }, [selectedCategory, selectedPriceRange, searchQuery, sortBy]);

    const openProductModal = (product) => {
        setSelectedProduct(product);
        setQuantity(1);
    };

    const closeModal = () => {
        setSelectedProduct(null);
        setQuantity(1);
    };

    const addToCart = (product, qty, goToCart = true) => {
        const existingIndex = cart.findIndex(item => item.id === product.id);
        let newCart;
        if (existingIndex >= 0) {
            newCart = [...cart];
            newCart[existingIndex].quantity += qty;
        } else {
            newCart = [...cart, { ...product, quantity: qty }];
        }
        updateCart(newCart);
        closeModal();
        if (goToCart) {
            navigate('/cart');
        }
    };

    const buyNow = (product, qty) => {
        addToCart(product, qty, true);
    };

    const removeFromCart = (productId) => {
        const newCart = cart.filter(item => item.id !== productId);
        updateCart(newCart);
    };

    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    const getProductSpecs = (product) => {
        const specs = [];
        const excludeKeys = ['id', 'name', 'category', 'price', 'stock', 'image'];
        Object.entries(product).forEach(([key, value]) => {
            if (!excludeKeys.includes(key)) {
                specs.push({ label: key.charAt(0).toUpperCase() + key.slice(1), value });
            }
        });
        return specs;
    };

    return (
        <div className="shop-container">
            {/* Header */}
            <div className="shop-header">
                <h1 className="shop-title">
                    <span className="title-accent">⚡</span>
                    Electronic Components Shop
                    <span className="title-accent">⚡</span>
                </h1>
                <p className="shop-subtitle">Quality components for your projects</p>
            </div>

            {/* Filters Section */}
            <div className="filters-section">
                <div className="search-box">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Search components..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className="filter-group">
                    <label>Category:</label>
                    <div className="category-buttons">
                        {categories.map(cat => (
                            <button
                                key={cat}
                                className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                                onClick={() => setSelectedCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="filter-row">
                    <div className="filter-select">
                        <label>Price Range:</label>
                        <select 
                            value={priceRanges.indexOf(selectedPriceRange)}
                            onChange={(e) => setSelectedPriceRange(priceRanges[e.target.value])}
                        >
                            {priceRanges.map((range, idx) => (
                                <option key={idx} value={idx}>{range.label}</option>
                            ))}
                        </select>
                    </div>

                    <div className="filter-select">
                        <label>Sort By:</label>
                        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                            <option value="name">Name (A-Z)</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                        </select>
                    </div>

                    <button className="cart-btn" onClick={() => setShowCart(true)}>
                        🛒 Cart ({cartCount})
                    </button>
                </div>

                <div className="results-count">
                    Showing {filteredProducts.length} of {shopProducts.length} products
                </div>
            </div>

            {/* Products Grid */}
            <div className="products-grid">
                {filteredProducts.map((product, index) => (
                    <div 
                        key={product.id} 
                        className="product-card"
                        onClick={() => openProductModal(product)}
                        style={{ animationDelay: `${index * 0.05}s` }}
                    >
                        <div className="product-image">
                            {product.isImg ? (
                                <img src={product.image} alt={product.name} />
                            ) : (
                                product.image
                            )}
                        </div>
                        <div className="product-category">{product.category}</div>
                        <h3 className="product-name">{product.name}</h3>
                        <p className="product-type">{product.type}</p>
                        <div className="product-footer">
                            <span className="product-price">${product.price.toFixed(2)}</span>
                            <span className={`product-stock ${product.stock < 100 ? 'low' : ''}`}>
                                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            {filteredProducts.length === 0 && (
                <div className="no-results">
                    <span className="no-results-icon">🔌</span>
                    <h3>No components found</h3>
                    <p>Try adjusting your filters or search query</p>
                </div>
            )}

            {/* Product Modal */}
            {selectedProduct && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={closeModal}>×</button>
                        
                        <div className="modal-header">
                            <div className="modal-image">
                                {selectedProduct.isImg ? (
                                    <img src={selectedProduct.image} alt={selectedProduct.name} />
                                ) : (
                                    selectedProduct.image
                                )}
                            </div>
                            <div className="modal-title-section">
                                <span className="modal-category">{selectedProduct.category}</span>
                                <h2 className="modal-title">{selectedProduct.name}</h2>
                                <p className="modal-type">{selectedProduct.type}</p>
                            </div>
                        </div>

                        <div className="modal-body">
                            <div className="specs-section">
                                <h4>Specifications</h4>
                                <div className="specs-list">
                                    {getProductSpecs(selectedProduct).map((spec, idx) => (
                                        <div key={idx} className="spec-row">
                                            <span className="spec-label">{spec.label}</span>
                                            <span className="spec-value">{spec.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="purchase-section">
                                <div className="price-display">
                                    <span className="price-label">Unit Price</span>
                                    <span className="price-amount">${selectedProduct.price.toFixed(2)}</span>
                                </div>

                                <div className="stock-display">
                                    <span className={`stock-badge ${selectedProduct.stock < 100 ? 'low' : 'available'}`}>
                                        {selectedProduct.stock > 0 ? `${selectedProduct.stock} Available` : 'Out of Stock'}
                                    </span>
                                </div>

                                <div className="quantity-selector">
                                    <label>Quantity:</label>
                                    <div className="qty-controls">
                                        <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button>
                                        <input 
                                            type="number" 
                                            value={quantity} 
                                            min="1" 
                                            max={selectedProduct.stock}
                                            onChange={(e) => setQuantity(Math.min(selectedProduct.stock, Math.max(1, parseInt(e.target.value) || 1)))}
                                        />
                                        <button onClick={() => setQuantity(Math.min(selectedProduct.stock, quantity + 1))}>+</button>
                                    </div>
                                </div>

                                <div className="total-display">
                                    <span>Total:</span>
                                    <span className="total-amount">${(selectedProduct.price * quantity).toFixed(2)}</span>
                                </div>

                                <button 
                                    className="buy-btn"
                                    onClick={() => addToCart(selectedProduct, quantity)}
                                    disabled={selectedProduct.stock === 0}
                                >
                                    <span className="btn-icon">🛒</span>
                                    Add to Cart
                                </button>

                                <button 
                                    className="buy-now-btn" 
                                    disabled={selectedProduct.stock === 0}
                                    onClick={() => buyNow(selectedProduct, quantity)}
                                >
                                    <span className="btn-icon">⚡</span>
                                    Buy Now
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Cart Sidebar */}
            {showCart && (
                <div className="cart-overlay" onClick={() => setShowCart(false)}>
                    <div className="cart-sidebar" onClick={(e) => e.stopPropagation()}>
                        <div className="cart-header">
                            <h3>🛒 Shopping Cart</h3>
                            <button className="cart-close" onClick={() => setShowCart(false)}>×</button>
                        </div>

                        <div className="cart-items">
                            {cart.length === 0 ? (
                                <div className="cart-empty">
                                    <span>🛒</span>
                                    <p>Your cart is empty</p>
                                </div>
                            ) : (
                                cart.map(item => (
                                    <div key={item.id} className="cart-item">
                                        <span className="cart-item-image">{item.image}</span>
                                        <div className="cart-item-info">
                                            <h4>{item.name}</h4>
                                            <p>${item.price.toFixed(2)} × {item.quantity}</p>
                                        </div>
                                        <span className="cart-item-total">${(item.price * item.quantity).toFixed(2)}</span>
                                        <button className="cart-item-remove" onClick={() => removeFromCart(item.id)}>×</button>
                                    </div>
                                ))
                            )}
                        </div>

                        {cart.length > 0 && (
                            <div className="cart-footer">
                                <div className="cart-total">
                                    <span>Total:</span>
                                    <span className="cart-total-amount">${cartTotal.toFixed(2)}</span>
                                </div>
                                <button className="checkout-btn" onClick={() => navigate('/cart')}>
                                    Proceed to Checkout
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Shop;
