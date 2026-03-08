/**
 * @fileoverview Future Innovations section component.
 * Displays upcoming R&D initiatives with detailed descriptions,
 * replacing generic placeholders with real planned projects:
 * Inline QC for chemical fertilizers and Smart Entry-Exit Detection.
 *
 * @module FutureInnovations
 */

import { useEffect, useRef } from 'react';
import './FutureInnovations.css';

/**
 * Data for upcoming innovation initiatives.
 * Each entry represents a real planned project currently in the R&D pipeline.
 * @type {Array<{id: string, icon: string, title: string, subtitle: string, desc: string}>}
 */
const UPCOMING = [
    {
        id: 'inline-qc',
        icon: '⚙',
        title: 'Inline QC for Chemical Fertilizers',
        subtitle: 'Expanding NPKSense Technology',
        desc: 'A continuous inspection system designed for conveyor belts, expanding upon the proven NPKSense computer vision technology. This next-generation system will enable real-time, inline quality control of chemical fertilizer production — automatically analyzing composition, detecting inconsistencies, and flagging defects as products move through the manufacturing line. The goal is to replace manual spot-checking with 100% automated inspection at production speed.',
    },
    {
        id: 'smart-entry-exit',
        icon: '◎',
        title: 'Smart Entry-Exit Detection',
        subtitle: 'Impact Muang Thong Thani',
        desc: 'A people-counting and movement detection system currently being planned for Impact Muang Thong Thani, one of Thailand\'s largest exhibition and convention centers. Using AI-powered vision systems, this solution will provide real-time occupancy tracking, flow analysis, and entry-exit monitoring across multiple zones — enabling smarter crowd management, enhanced security, and data-driven venue operations.',
    },
];

/**
 * FutureInnovations - Section showcasing upcoming R&D initiatives.
 *
 * Displays a grid of two cards highlighting real planned projects.
 * Each card has a semi-transparent glass-morphism style with a
 * "Coming Soon" overlay badge, hover lift effect, and staggered
 * fade-in entrance animation via IntersectionObserver.
 *
 * @returns {JSX.Element} The rendered Future Innovations section.
 */
function FutureInnovations() {
    const sectionRef = useRef(null);

    /**
     * Intersection Observer for fade-in entrance animation.
     * Targets all child elements with the 'fade-in' class.
     */
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        const elements = sectionRef.current?.querySelectorAll('.fade-in');
        elements?.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <section id="future" className="section future" ref={sectionRef}>
            {/* Ambient background glow */}
            <div className="future__glow" aria-hidden="true" />

            <div className="container">
                {/* Section Header */}
                <div className="future__header fade-in">
                    <span className="section-label">Coming Soon</span>
                    <h2 className="section-title">Future Innovations</h2>
                    <p className="section-subtitle">
                        Building on our proven track record with HelmetSense and NPKSense,
                        we are actively developing next-generation AI solutions for industrial
                        quality control and smart infrastructure management.
                    </p>
                </div>

                {/* Initiative Card Grid — 2 columns for 2 real projects */}
                <div className="future__grid">
                    {UPCOMING.map((item, index) => (
                        <div
                            key={item.id}
                            className="future__card fade-in"
                            style={{ transitionDelay: `${index * 150}ms` }}
                        >
                            {/* Blur overlay with "Coming Soon" badge */}
                            <div className="future__card-blur">
                                <span className="future__card-coming">Coming Soon</span>
                            </div>

                            {/* Card content (partially visible behind the blur overlay) */}
                            <div className="future__card-icon">{item.icon}</div>
                            <div className="future__card-subtitle">{item.subtitle}</div>
                            <div className="future__card-title">{item.title}</div>
                            <div className="future__card-desc">{item.desc}</div>
                            <div className="future__card-lines">
                                <div className="future__card-line" />
                                <div className="future__card-line" />
                                <div className="future__card-line" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="future__cta fade-in">
                    <p className="future__cta-text">
                        Interested in partnering with us on next-generation AI research?
                    </p>
                    <a href="#contact" className="btn-primary">
                        Get in Touch
                    </a>
                </div>
            </div>
        </section>
    );
}

export default FutureInnovations;
