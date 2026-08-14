/**
 * @fileoverview Footer section component for Albert Innovation.
 * Professional multi-column footer containing company logo image,
 * quick links (including History and Team), contact information,
 * social media icons, and copyright notice.
 *
 * @module Footer
 */

import albertLogo from '../assets/albert_inno_logo_white.png';
import './Footer.css';

/**
 * Quick navigation links displayed in the footer.
 * Updated to include History and Team sections.
 * @type {Array<{label: string, href: string}>}
 */
const QUICK_LINKS = [
    { label: 'Home', href: '#home' },
    { label: 'History', href: '#history' },
    { label: 'Products', href: '#products' },
    { label: 'Future Innovations', href: '#future' },
    { label: 'Team', href: '#team' },
    { label: 'Contact', href: '#contact' },
];

/**
 * MapPinIcon - Location pin SVG icon.
 * @returns {JSX.Element} SVG icon element.
 */
function MapPinIcon() {
    return (
        <svg className="footer__contact-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path d="M10 11a3 3 0 100-6 3 3 0 000 6z" stroke="currentColor" strokeWidth="1.5" />
            <path d="M10 18s6-5.69 6-10A6 6 0 004 8c0 4.31 6 10 6 10z" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    );
}

/**
 * MailIcon - Envelope SVG icon.
 * @returns {JSX.Element} SVG icon element.
 */
function MailIcon() {
    return (
        <svg className="footer__contact-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <rect x="2" y="4" width="16" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
            <path d="M2 6l8 5 8-5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
    );
}

/**
 * PhoneIcon - Telephone SVG icon.
 * @returns {JSX.Element} SVG icon element.
 */
function PhoneIcon() {
    return (
        <svg className="footer__contact-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <path
                d="M3 5.5C3 4.67 3.67 4 4.5 4h2.09c.39 0 .74.24.88.6l.95 2.38c.15.37.05.8-.25 1.05l-1.32.99a10.08 10.08 0 004.13 4.13l.99-1.32c.25-.3.68-.4 1.05-.25l2.38.95c.36.14.6.49.6.88v2.09c0 .83-.67 1.5-1.5 1.5A13.5 13.5 0 013 5.5z"
                stroke="currentColor"
                strokeWidth="1.5"
            />
        </svg>
    );
}

/**
 * Footer - Professional company footer section.
 *
 * Layout (desktop):
 * - Column 1: Company logo image, brief description, social icons
 * - Column 2: Quick links to page sections (including History & Team)
 * - Column 3: Products list
 * - Column 4: Contact information (address, email, phone)
 *
 * Bottom bar: copyright notice and legal links.
 *
 * @returns {JSX.Element} The rendered Footer section.
 */
function Footer() {
    return (
        <footer id="contact" className="footer">
            <div className="container">
                {/* Main Footer Grid */}
                <div className="footer__grid">

                    {/* Column 1: Company Info with logo image */}
                    <div className="footer__brand">
                        <div className="footer__logo">
                            <img
                                src={albertLogo}
                                alt="Albert Innovation company logo"
                                className="footer__logo-img"
                            />
                        </div>
                        <p className="footer__desc">
                            Pioneering practical AI and Edge Computing solutions for a safer,
                            smarter world. We bridge cutting-edge research with real-world deployment.
                        </p>

                        {/* Social Media Icons */}
                        <div className="footer__social">
                            {/* LinkedIn */}
                            <a href="#" className="footer__social-link" aria-label="LinkedIn">
                                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </a>
                            {/* GitHub */}
                            <a href="#" className="footer__social-link" aria-label="GitHub">
                                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </a>
                            {/* X / Twitter */}
                            <a href="#" className="footer__social-link" aria-label="X">
                                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path d="M4 4l6.5 8L4 20h2l5.5-6.8L16 20h4l-6.8-8.4L20 4h-2l-5.2 6.4L8 4H4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h4 className="footer__column-title">Quick Links</h4>
                        <div className="footer__links">
                            {QUICK_LINKS.map((link) => (
                                <a key={link.href} href={link.href} className="footer__link">
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 3: Products */}
                    <div>
                        <h4 className="footer__column-title">Products</h4>
                        <div className="footer__links">
                            <a href="#products" className="footer__link">HelmetSense</a>
                            <a href="#products" className="footer__link">NPK-Sense</a>
                            <a href="#future" className="footer__link">R&D Pipeline</a>
                        </div>
                    </div>

                    {/* Column 4: Contact Information */}
                    <div>
                        <h4 className="footer__column-title">Contact Us</h4>
                        <div className="footer__contact-list">
                            <div className="footer__contact-item">
                                <MapPinIcon />
                                <span>Bangkok, Thailand</span>
                            </div>
                            <div className="footer__contact-item">
                                <MailIcon />
                                <span>albertinnovation.tech@gmail.com</span>
                            </div>
                            <div className="footer__contact-item">
                                <PhoneIcon />
                                <span>+66 (0) 2-XXX-XXXX</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Copyright Bottom Bar */}
                <div className="footer__bottom">
                    <span>&copy; 2026 Albert Innovation. All rights reserved.</span>
                    <div className="footer__bottom-links">
                        <a href="#" className="footer__bottom-link">Privacy Policy</a>
                        <a href="#" className="footer__bottom-link">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
