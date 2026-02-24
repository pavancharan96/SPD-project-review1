import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useRole } from '../context/RoleContext';
import { Menu, X, ShoppingBag, Settings, LayoutDashboard, Feather, ChevronDown } from 'lucide-react';
import Button from './Button';
import './Navbar.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { currentRole, ROLES, isLoggedIn, setIsLoggedIn } = useRole();
    const location = useLocation();

    const getRoleDashboardLink = () => {
        switch (currentRole) {
            case ROLES.ADMIN: return '/admin';
            case ROLES.ARTISAN: return '/artisan';
            case ROLES.CONSULTANT: return '/consultant';
            default: return '/shop';
        }
    };

    const dashboardLink = getRoleDashboardLink();

    return (
        <nav className="navbar glass">
            <div className="container navbar-container flex justify-between items-center">
                <Link to="/" className="navbar-logo flex items-center gap-sm font-serif">
                    <Feather className="text-primary" />
                    <span>Roots & Weaves</span>
                </Link>

                {/* Desktop Nav */}
                <div className="navbar-links desktop-only flex items-center gap-lg">
                    <Link to="/" className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}>Home</Link>
                    <Link to="/shop" className={`nav-link ${location.pathname === '/shop' ? 'active' : ''}`}>Shop Collection</Link>
                    <Link to="/artisans" className={`nav-link ${location.pathname === '/artisans' ? 'active' : ''}`}>Our Artisans</Link>
                    <Link to="/heritage" className={`nav-link ${location.pathname === '/heritage' ? 'active' : ''}`}>Heritage</Link>

                    <div className="nav-divider"></div>

                    <div className="navbar-actions flex gap-sm items-center">
                        {isLoggedIn ? (
                            <>
                                <span className="text-secondary font-medium text-sm mr-sm px-sm py-xs bg-surface-hover rounded-full">
                                    <Feather size={14} className="inline mr-xs text-primary" />
                                    {currentRole}
                                </span>
                                {currentRole === ROLES.CUSTOMER && (
                                    <Button variant="ghost" icon={ShoppingBag}></Button>
                                )}
                                {(currentRole !== ROLES.CUSTOMER) && (
                                    <Link to={dashboardLink}>
                                        <Button variant="outline" size="sm" icon={LayoutDashboard}>Dashboard</Button>
                                    </Link>
                                )}
                                <Button variant="ghost" size="sm" onClick={() => setIsLoggedIn(false)}>Logout</Button>
                            </>
                        ) : (
                            <Link to="/login">
                                <Button variant="primary" size="sm" icon={Menu}>Log In</Button>
                            </Link>
                        )}
                    </div>
                </div>

                {/* Mobile menu toggle */}
                <button
                    className="mobile-btn mobile-only"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isOpen && (
                <div className="mobile-menu animate-fade-in">
                    <div className="container flex-col gap-md">
                        <Link to="/" className="nav-link" onClick={() => setIsOpen(false)}>Home</Link>
                        <Link to="/shop" className="nav-link" onClick={() => setIsOpen(false)}>Shop Collection</Link>
                        <Link to="/artisans" className="nav-link" onClick={() => setIsOpen(false)}>Our Artisans</Link>
                        <Link to="/heritage" className="nav-link" onClick={() => setIsOpen(false)}>Heritage</Link>

                        <div className="nav-divider my-sm"></div>

                        {isLoggedIn ? (
                            <>
                                <div className="flex justify-between items-center mb-sm px-sm">
                                    <span className="text-sm text-muted">Role: <span className="font-semibold text-primary">{currentRole}</span></span>
                                    <Button variant="ghost" size="sm" onClick={() => { setIsLoggedIn(false); setIsOpen(false); }}>Logout</Button>
                                </div>
                                {(currentRole !== ROLES.CUSTOMER) ? (
                                    <Link to={dashboardLink} onClick={() => setIsOpen(false)}>
                                        <Button variant="primary" fullWidth icon={LayoutDashboard}>Dashboard</Button>
                                    </Link>
                                ) : (
                                    <Button variant="primary" fullWidth icon={ShoppingBag}>Cart (0)</Button>
                                )}
                            </>
                        ) : (
                            <Link to="/login" onClick={() => setIsOpen(false)}>
                                <Button variant="primary" fullWidth>Log In</Button>
                            </Link>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
