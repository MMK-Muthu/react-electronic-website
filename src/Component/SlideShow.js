import React, { useState, useEffect } from 'react';
import './SlideShow.css';

const electronicComponents = [
    {
        id: 1,
        name: 'Through-hole Resistor',
        image: '/images/10ohm-Resistor_29e4e241-d4fd-4b77-b4bb-a5f3e6539223_1024x1024@2x.webp',
        isImg: true,
        icon: 'R',
        specs: {
            resistance: '1Ω - 10MΩ',
            tolerance: '±1% to ±5%',
            power: '0.25W - 2W',
            type: 'Carbon Film / Metal Film'
        },
        price: '$0.05 - $0.50',
        description: 'Limits current flow in electronic circuits'
    },
    {
        id: 2,
        name: 'SMD Resistor',
        image: '/images/315-800x800.jpg',
        isImg: true,
        icon: 'SMD',
        specs: {
            resistance: '1Ω - 10MΩ',
            tolerance: '±1% to ±5%',
            power: '0.1W - 0.25W',
            package: '0402 / 0603 / 0805 / 1206'
        },
        price: '$0.01 - $0.10',
        description: 'Surface mount resistors for compact PCB designs'
    },
    {
        id: 3,
        name: 'Electrolytic Capacitor',
        image: '/images/470uF16VElectrolyticCapacitor_270x270.avif',
        isImg: true,
        icon: 'C',
        specs: {
            capacitance: '10µF - 10,000µF',
            voltage: '6.3V - 450V',
            type: 'Aluminum Electrolytic',
            tolerance: '±20%'
        },
        price: '$0.20 - $5.00',
        description: 'High capacitance for power filtering'
    },
    {
        id: 4,
        name: 'Ceramic Capacitor',
        image: '/images/68pFCeramicCapacitor_Packof5_1024x1024@2x.webp',
        isImg: true,
        icon: 'C',
        specs: {
            capacitance: '1pF - 100nF',
            voltage: '16V - 100V',
            type: 'Ceramic Disc',
            tolerance: '±5% to ±20%'
        },
        price: '$0.05 - $0.50',
        description: 'High frequency filtering and decoupling'
    },
    {
        id: 5,
        name: 'Polyester Capacitor',
        image: '/images/68000pF-Polyester-Capacitor_270x270.avif',
        isImg: true,
        icon: 'C',
        specs: {
            capacitance: '1nF - 10µF',
            voltage: '50V - 400V',
            type: 'Polyester Film',
            tolerance: '±5% to ±10%'
        },
        price: '$0.15 - $1.00',
        description: 'Stable capacitance for audio and timing circuits'
    },
    {
        id: 6,
        name: 'Inductor / Coil',
        image: '/images/220uH-Inductor_f8565196-2f4f-4514-9ecc-304bab9ba5b0_1024x1024@2x.webp',
        isImg: true,
        icon: 'L',
        specs: {
            inductance: '1µH - 100mH',
            current: '0.1A - 10A',
            dcr: '0.01Ω - 1Ω',
            type: 'Ferrite Core / Air Core'
        },
        price: '$0.20 - $3.00',
        description: 'Stores energy in magnetic field for filtering'
    },
    {
        id: 7,
        name: 'Axial Inductor',
        image: '/images/33-uh-inductor_270x270.avif',
        isImg: true,
        icon: 'L',
        specs: {
            inductance: '10µH - 1mH',
            current: '0.2A - 2A',
            dcr: '0.1Ω - 5Ω',
            type: 'Axial Lead'
        },
        price: '$0.15 - $0.80',
        description: 'Through-hole inductor for power applications'
    },
    {
        id: 8,
        name: 'Zener Diode',
        image: '/images/1N4743A12V-Zener-Diode_1024x1024@2x.webp',
        isImg: true,
        icon: 'D',
        specs: {
            type: 'Zener / Signal / Rectifier',
            voltage: '1V - 100V',
            current: '0.1A - 5A',
            power: '0.5W - 5W'
        },
        price: '$0.05 - $2.00',
        description: 'Voltage regulation and circuit protection'
    },
    {
        id: 9,
        name: '555 Timer IC',
        image: '/images/555-Timer-IC_270x270.avif',
        isImg: true,
        icon: 'IC',
        specs: {
            type: 'Timer / Oscillator',
            voltage: '4.5V - 16V',
            frequency: 'Up to 500kHz',
            package: '8-pin DIP'
        },
        price: '$0.30 - $1.00',
        description: 'Versatile timer and pulse generator IC'
    },
    {
        id: 10,
        name: 'LM556 Dual Timer',
        image: '/images/lm556-dual-timer_270x270.avif',
        isImg: true,
        icon: 'IC',
        specs: {
            type: 'Dual Timer IC',
            pins: '14-pin DIP',
            voltage: '4.5V - 16V',
            frequency: 'Up to 500kHz'
        },
        price: '$0.50 - $1.50',
        description: 'Two independent 555 timers in one package'
    }
];

const SlideShow = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused) return;
        
        const interval = setInterval(() => {
            setIsAnimating(true);
            setTimeout(() => {
                setCurrentSlide((prev) => (prev + 1) % electronicComponents.length);
                setIsAnimating(false);
            }, 500);
        }, 4000);

        return () => clearInterval(interval);
    }, [isPaused]);

    const goToSlide = (index) => {
        if (index === currentSlide) return;
        setIsAnimating(true);
        setTimeout(() => {
            setCurrentSlide(index);
            setIsAnimating(false);
        }, 300);
    };

    const nextSlide = () => {
        setIsAnimating(true);
        setTimeout(() => {
            setCurrentSlide((prev) => (prev + 1) % electronicComponents.length);
            setIsAnimating(false);
        }, 300);
    };

    const prevSlide = () => {
        setIsAnimating(true);
        setTimeout(() => {
            setCurrentSlide((prev) => (prev - 1 + electronicComponents.length) % electronicComponents.length);
            setIsAnimating(false);
        }, 300);
    };

    const component = electronicComponents[currentSlide];

    return (
        <div className="slideshow-container">
            <div className="circuit-bg">
                {[...Array(20)].map((_, i) => (
                    <div key={i} className="circuit-line" style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDelay: `${Math.random() * 2}s`
                    }} />
                ))}
            </div>

            <h2 className="slideshow-title">
                <span className="title-icon">⚡</span>
                Electronic Components
                <span className="title-icon">⚡</span>
            </h2>

            {/* Site Description Section */}
            <div className="site-description">
                <div className="description-content">
                    <p className="tagline">Your One-Stop Destination for Quality Electronics</p>
                    <p className="main-description">
                        Welcome to <span className="highlight">ElectroHub</span> — where innovation meets reliability. 
                        We supply premium electronic components to hobbyists, engineers, students, and businesses worldwide. 
                        From basic resistors to advanced microcontrollers, find everything you need to bring your projects to life.
                    </p>
                    <div className="features-row">
                        <div className="feature-item">
                            <span className="feature-icon">🚀</span>
                            <span className="feature-text">Fast Shipping</span>
                        </div>
                        <div className="feature-item">
                            <span className="feature-icon">✓</span>
                            <span className="feature-text">Genuine Parts</span>
                        </div>
                        <div className="feature-item">
                            <span className="feature-icon">💰</span>
                            <span className="feature-text">Best Prices</span>
                        </div>
                        <div className="feature-item">
                            <span className="feature-icon">🛡️</span>
                            <span className="feature-text">Quality Assured</span>
                        </div>
                        <div className="feature-item">
                            <span className="feature-icon">📞</span>
                            <span className="feature-text">24/7 Support</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="slide-wrapper">
                <button className="nav-btn prev-btn" onClick={prevSlide}>
                    <span>‹</span>
                </button>

                <div 
                    className={`slide-card ${isAnimating ? 'slide-exit' : 'slide-enter'}`}
                    onMouseEnter={() => setIsPaused(true)}
                    onMouseLeave={() => setIsPaused(false)}
                >
                    <div className="card-header">
                        <div className="component-icon">{component.icon}</div>
                        <div className="component-visual">
                            {component.isImg ? (
                                <img src={component.image} alt={component.name} />
                            ) : (
                                component.image
                            )}
                        </div>
                        <h3 className="component-name">{component.name}</h3>
                        <p className="component-desc">{component.description}</p>
                    </div>

                    <div className="card-body">
                        <div className="specs-grid">
                            {Object.entries(component.specs).map(([key, value]) => (
                                <div key={key} className="spec-item">
                                    <span className="spec-label">{key.charAt(0).toUpperCase() + key.slice(1)}</span>
                                    <span className="spec-value">{value}</span>
                                </div>
                            ))}
                        </div>

                        <div className="price-section">
                            <span className="price-label">Price Range</span>
                            <span className="price-value">{component.price}</span>
                        </div>
                    </div>

                    <div className="card-glow"></div>
                </div>

                <button className="nav-btn next-btn" onClick={nextSlide}>
                    <span>›</span>
                </button>
            </div>

            <div className="slide-indicators">
                {electronicComponents.map((_, index) => (
                    <button
                        key={index}
                        className={`indicator ${index === currentSlide ? 'active' : ''}`}
                        onClick={() => goToSlide(index)}
                    />
                ))}
            </div>

            <div className="slide-counter">
                {currentSlide + 1} / {electronicComponents.length}
            </div>
        </div>
    );
};

export default SlideShow;