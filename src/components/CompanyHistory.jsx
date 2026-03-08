/**
 * @fileoverview Company History section component for Albert Innovation.
 * Presents the company narrative as a professional timeline of milestones,
 * highlighting key AI projects and achievements. Uses intersection observer
 * for staggered fade-in animations on each timeline entry.
 *
 * @module CompanyHistory
 */

import { useEffect, useRef } from 'react';
import './CompanyHistory.css';

/**
 * Milestone data for the company timeline.
 * Each milestone includes a year, title, and rich description paragraph.
 * @type {Array<{id: string, year: string, title: string, description: string}>}
 */
const MILESTONES = [
    {
        id: 'founding',
        year: '2024',
        title: 'Albert Innovation Founded',
        description:
            'Albert Innovation was established with a clear mission: to bridge the gap between cutting-edge AI research and real-world deployment. Founded by a team of engineers and strategists passionate about practical intelligence, the company set out to deliver AI-driven solutions that create tangible impact across industries — from road safety to precision agriculture.',
    },
    {
        id: 'helmetsense',
        year: '2024',
        title: 'HelmetSense — AI Helmet Detection System',
        description:
            'Successfully developed HelmetSense, an intelligent Edge-AI safety system for real-time traffic monitoring and helmet compliance enforcement. The system underwent rigorous pilot testing at two of Thailand\'s leading engineering universities: King Mongkut\'s University of Technology Thonburi (KMUTT) and King Mongkut\'s Institute of Technology Ladkrabang (KMITL). Demonstrating proven reliability and impact, the HelmetSense project was submitted for the prestigious PM Health Awards 2025, recognizing its contribution to public health and road safety.',
    },
    {
        id: 'npksense',
        year: '2025',
        title: 'NPKSense — AI Fertilizer Analysis for SCGP',
        description:
            'Developed NPKSense, a smart agricultural web application created in partnership with Siam Forestry, a subsidiary of SCGP (SCG Packaging). The system leverages Computer Vision and AI Segmentation to analyze chemical fertilizer nutrients from a single photograph captured via a web application. By automating the analysis process that was previously manual and time-consuming, NPKSense empowers agricultural professionals with instant, data-driven insights for precision fertilizer management.',
    },
    {
        id: 'growth',
        year: '2025',
        title: 'Expanding Our AI Portfolio',
        description:
            'With two successfully delivered projects and growing client trust, Albert Innovation continues to push the boundaries of practical AI deployment. Our team is actively developing next-generation solutions including continuous quality control systems and smart infrastructure monitoring, solidifying our position as a leading AI solutions company in Southeast Asia.',
    },
];

/**
 * CompanyHistory - Timeline section showcasing company milestones.
 *
 * Renders an introductory paragraph about the company followed by
 * a vertical timeline with alternating left/right milestone cards.
 * Each card animates in via IntersectionObserver when scrolled into view.
 *
 * @returns {JSX.Element} The rendered Company History section.
 */
function CompanyHistory() {
    const sectionRef = useRef(null);

    /**
     * Intersection Observer for staggered fade-in animations.
     * Targets all child elements with the 'fade-in' class and adds
     * the 'visible' class when they enter the viewport (15% threshold).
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
            { threshold: 0.15 }
        );

        const elements = sectionRef.current?.querySelectorAll('.fade-in');
        elements?.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    return (
        <section id="history" className="section history" ref={sectionRef}>
            <div className="container">
                {/* Section Header */}
                <div className="history__header fade-in">
                    <span className="section-label">Our Journey</span>
                    <h2 className="section-title">Company History</h2>
                    <p className="section-subtitle">
                        Albert Innovation is a leading AI solutions company dedicated to transforming
                        industries through practical, deployable artificial intelligence. From our founding,
                        we have pursued a singular vision — making advanced AI accessible, reliable,
                        and impactful where it matters most.
                    </p>
                </div>

                {/* Timeline */}
                <div className="history__timeline">
                    {/* Vertical connecting line (purely decorative) */}
                    <div className="history__timeline-line" aria-hidden="true" />

                    {MILESTONES.map((milestone, index) => (
                        <div
                            key={milestone.id}
                            className={`history__entry fade-in ${index % 2 !== 0 ? 'history__entry--right' : ''}`}
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            {/* Year marker on the timeline center axis */}
                            <div className="history__year-marker" aria-hidden="true">
                                <span className="history__year">{milestone.year}</span>
                                <div className="history__dot" />
                            </div>

                            {/* Milestone content card */}
                            <div className="history__card">
                                <h3 className="history__card-title">{milestone.title}</h3>
                                <p className="history__card-desc">{milestone.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default CompanyHistory;
