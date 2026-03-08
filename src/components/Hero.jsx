/**
 * @fileoverview Hero section component for Albert Innovation.
 * Displays the main landing headline with animated gradient background,
 * a subheadline about the company mission, and two CTA buttons.
 *
 * @module Hero
 */

import './Hero.css';

/**
 * Hero - Full-viewport introductory section.
 *
 * Contains:
 * - Animated gradient background with floating orbs
 * - Grid pattern overlay for depth
 * - Bold headline with yellow accent text
 * - Subheadline describing AI specialization
 * - Two CTA buttons: primary (yellow) and outline (white)
 * - Scroll indicator at the bottom
 *
 * @returns {JSX.Element} The rendered Hero section.
 */
function Hero() {
    return (
        <section id="home" className="hero">
            {/* Animated gradient background orbs */}
            <div className="hero__bg" aria-hidden="true" />

            {/* Subtle grid pattern overlay */}
            <div className="hero__grid" aria-hidden="true" />

            {/* Main content */}
            <div className="hero__content">
                {/* Status pill label */}
                <div className="hero__label">
                    <span className="hero__label-dot" />
                    AI &amp; Edge Computing Solutions
                </div>

                {/* Primary headline */}
                <h1 className="hero__title">
                    Pioneering the Future with{' '}
                    <span className="hero__title-accent">Edge AI</span>{' '}
                    &amp; Computer Vision
                </h1>

                {/* Supporting subheadline */}
                <p className="hero__subtitle">
                    Albert Innovation specializes in practical AI solutions that bridge
                    the gap between cutting-edge research and real-world deployment,
                    delivering intelligent systems for safety and agriculture.
                </p>

                {/* Call-to-action buttons */}
                <div className="hero__actions">
                    <a href="#products" className="btn-primary">
                        View Our Products
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </a>
                    <a href="#future" className="hero__btn-outline">
                        Learn More
                    </a>
                </div>
            </div>

            {/* Scroll down indicator */}
            <div className="hero__scroll" aria-hidden="true">
                Scroll
                <div className="hero__scroll-arrow" />
            </div>
        </section>
    );
}

export default Hero;
