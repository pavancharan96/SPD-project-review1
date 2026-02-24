import React from 'react';
import './Footer.css';
import { Feather, Heart } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-grid grid grid-cols-4 gap-xl">
                <div className="footer-brand flex-col gap-md">
                    <div className="flex items-center gap-sm font-serif text-xl text-primary font-bold">
                        <Feather />
                        <span>Roots & Weaves</span>
                    </div>
                    <p className="text-sm text-muted">
                        Empowering tribal artisans by bringing their authentic, handcrafted heritage to a global audience.
                    </p>
                </div>

                <div className="footer-links">
                    <h4 className="font-sans font-semibold mb-md">Explore</h4>
                    <ul className="flex-col gap-sm">
                        <li><a href="#" className="text-sm text-muted hover-link">Shop Collection</a></li>
                        <li><a href="#" className="text-sm text-muted hover-link">Our Artisans</a></li>
                        <li><a href="#" className="text-sm text-muted hover-link">Heritage Stories</a></li>
                        <li><a href="#" className="text-sm text-muted hover-link">Custom Orders</a></li>
                    </ul>
                </div>

                <div className="footer-links">
                    <h4 className="font-sans font-semibold mb-md">Support</h4>
                    <ul className="flex-col gap-sm">
                        <li><a href="#" className="text-sm text-muted hover-link">Shipping & Returns</a></li>
                        <li><a href="#" className="text-sm text-muted hover-link">FAQ</a></li>
                        <li><a href="#" className="text-sm text-muted hover-link">Contact Us</a></li>
                        <li><a href="#" className="text-sm text-muted hover-link">Artisan Portal</a></li>
                    </ul>
                </div>

                <div className="footer-newsletter flex-col gap-sm">
                    <h4 className="font-sans font-semibold mb-sm">Stay Connected</h4>
                    <p className="text-xs text-muted mb-sm">Join our newsletter to discover new artisan stories and distinct crafts.</p>
                    <div className="newsletter-form flex">
                        <input type="email" placeholder="Your email address" className="newsletter-input" />
                        <button className="newsletter-btn">Subscribe</button>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <div className="container flex justify-between items-center text-xs text-muted">
                    <p>&copy; {new Date().getFullYear()} Roots & Weaves. All rights reserved.</p>
                    <p className="flex items-center gap-xs">Made with <Heart size={12} className="text-primary" /> to preserve cultural heritage.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
