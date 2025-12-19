import React from 'react';
import {BrowserRouter as Router, Link, Routes, Route } from 'react-router-dom';
import './Header.css';
import Shop from './Shop';
import Home from './Home';
import Cart from './Cart';
import TrackOrder from './TrackOrder';
import MyAccount from './MyAccount';

class Header extends React.Component {
    constructor() {
        super();
        this.state = {
            title: "Welcome to Worldwide Electronics Store",
            cartCount: 0
        }
    }

    componentDidMount() {
        this.updateCartCount();
        window.addEventListener('cartUpdated', this.updateCartCount);
        window.addEventListener('storage', this.updateCartCount);
    }

    componentWillUnmount() {
        window.removeEventListener('cartUpdated', this.updateCartCount);
        window.removeEventListener('storage', this.updateCartCount);
    }

    updateCartCount = () => {
        const savedCart = localStorage.getItem('electrohub_cart');
        if (savedCart) {
            const cart = JSON.parse(savedCart);
            const count = cart.reduce((sum, item) => sum + item.quantity, 0);
            this.setState({ cartCount: count });
        } else {
            this.setState({ cartCount: 0 });
        }
    }

    render() {
        return (
<Router>

            <header className='header'>
                {/* Left Side - Navigation */}
                <nav className='nav-left'>
                    <div className='logo'>
                        <span className='logo-icon'>⚡</span>
                        <span className='logo-text'>ElectroHub</span>
                    </div>
                    <div className='nav-links'>
                        <Link to="/" className='nav-link'>
                            <span className='nav-icon'>🏠</span>
                            Home
                        </Link>
                        <Link to="/shop" className='nav-link'>
                            <span className='nav-icon'>🛒</span>
                            Shop
                        </Link>
                        <Link to="/cart" className='nav-link'>
                            <span className='nav-icon'>🛍️</span>
                            Cart
                        </Link>
                        <Link to="/track-order" className='nav-link'>
                            <span className='nav-icon'>📦</span>
                            Track Order
                        </Link>
                        <Link to="/account" className='nav-link'>
                            <span className='nav-icon'>👤</span>
                            My Account
                        </Link>
                    </div>
                </nav>

                {/* Right Side - Welcome */}
                <div className='welcome-section'>
                    <div className='welcome-text'>
                        <span className='welcome-icon'>👋</span>
                        <span>{this.state.title}</span>
                    </div>
                    <div className='header-actions'>
                        <Link to="/cart" className='cart-btn-link'>
                            <span>🛒</span>
                            <span className='cart-badge'>{this.state.cartCount}</span>
                        </Link>
                    </div>
                </div>
            </header>
            <Routes>
                <Route path="/shop" element={<Shop/>}></Route>
                <Route path="/" element={<Home/>}></Route>
                <Route path="/cart" element={<Cart/>}></Route>
                <Route path="/track-order" element={<TrackOrder/>}></Route>
                <Route path="/account" element={<MyAccount/>}></Route>
            </Routes>
</Router>

        )
    }
}

export default Header;
