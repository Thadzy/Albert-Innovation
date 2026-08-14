/**
 * @fileoverview Navbar component for Albert Innovation landing page.
 * Features a fixed navigation bar with scroll-triggered background,
 * responsive hamburger menu for mobile, and smooth-scroll navigation.
 * Uses the company logo image from local assets instead of a text placeholder.
 *
 * @module Navbar
 */

import { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import albertLogo from '../assets/albert_inno_logo_white.png';
import ThemeToggle from './ThemeToggle';
import './Navbar.css';

/**
 * Navigation link configuration.
 * Each object defines a visible label and its corresponding section anchor.
 * These anchors use hash-based scrolling on the landing page.
 * @type {Array<{label: string, href: string}>}
 */
const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'History', href: '#history' },
  { label: 'Products', href: '#products' },
  { label: 'Future Innovations', href: '#future' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
];

/**
 * Navbar - Fixed top navigation bar.
 *
 * Behavior:
 * - Transparent on page load, transitions to solid black on scroll.
 * - Desktop: horizontal link list with yellow CTA.
 * - Mobile (<768px): hamburger icon toggles a full-screen overlay menu.
 * - On member profile pages, hash links navigate back to "/" first,
 *   then the browser scrolls to the target anchor.
 *
 * @returns {JSX.Element} The rendered Navbar component.
 */
function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  /**
   * Scroll event handler.
   * Sets `isScrolled` to true when the page is scrolled beyond 50px,
   * triggering the solid background style on the navbar.
   */
  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 50);
  }, []);

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  /**
   * Toggles the mobile menu open/close state.
   * Also locks body scroll when the menu is open to prevent background scrolling.
   */
  const toggleMobile = useCallback(() => {
    setIsMobileOpen((prev) => {
      const next = !prev;
      document.body.style.overflow = next ? 'hidden' : '';
      return next;
    });
  }, []);

  /**
   * Closes the mobile menu and restores body scroll.
   * Called when a mobile navigation link is clicked.
   */
  const closeMobile = useCallback(() => {
    setIsMobileOpen(false);
    document.body.style.overflow = '';
  }, []);

  /**
   * Handles navigation link clicks.
   * If the user is on a sub-page (e.g., /member/:id), navigates back to "/"
   * with the target hash so the browser can scroll to the correct section.
   *
   * @param {React.MouseEvent} e - Click event from the anchor element.
   * @param {string} href - The target hash (e.g., "#products").
   */
  const handleNavClick = useCallback(
    (e, href) => {
      if (location.pathname !== '/') {
        e.preventDefault();
        navigate('/' + href);
      }
      closeMobile();
    },
    [location.pathname, navigate, closeMobile]
  );

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="container navbar__inner">

        {/* Company Logo — uses the actual albert_inno_logo.jpg image */}
        <a
          href="#home"
          className="navbar__logo"
          aria-label="Albert Innovation Home"
          onClick={(e) => handleNavClick(e, '#home')}
        >
          <img
            src={albertLogo}
            alt="Albert Innovation company logo"
            className="navbar__logo-img"
          />
        </a>

        {/* Desktop Navigation Links */}
        <div className="navbar__links">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar__link"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA + Theme Toggle */}
        <div className="navbar__actions">
          <ThemeToggle />
          <a
            href="#contact"
            className="navbar__cta"
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Contact Us
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          className={`navbar__toggle ${isMobileOpen ? 'open' : ''}`}
          onClick={toggleMobile}
          aria-label="Toggle mobile menu"
          aria-expanded={isMobileOpen}
        >
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
          <span className="navbar__toggle-bar" />
        </button>

        {/* Mobile Full-Screen Overlay Menu */}
        <div className={`navbar__mobile-menu ${isMobileOpen ? 'open' : ''}`}>
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="navbar__mobile-link"
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="navbar__mobile-cta"
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Contact Us
          </a>
          <ThemeToggle className="theme-toggle--mobile" />
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
