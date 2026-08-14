/**
 * @fileoverview Team Members section component for Albert Innovation.
 * Displays a grid of team member cards with avatars, names, roles,
 * and taglines. Each card is clickable and navigates to a dedicated
 * personal profile page using React Router.
 *
 * @module Members
 */

import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import ceoPhoto from '../assets/member-ceo-apichet.jpg';
import cooPhoto from '../assets/member-coo-apiphol.png';
import ctoPhoto from '../assets/member-cto-thanakorn.png';
import './Members.css';

/**
 * Team member data.
 * Each entry contains profile information displayed on the card and
 * used for the detailed profile page. The `id` field is used as the
 * URL parameter for routing to /member/:memberId.
 *
 * @type {Array<Object>}
 */
const TEAM_MEMBERS = [
    {
        id: 'ceo',
        name: 'Apichet Liawpirojh',
        role: 'Chief Executive Officer',
        tagline: 'Visionary leader driving AI innovation from research to deployment',
        initials: 'AL',
        photo: ceoPhoto,
        gradientFrom: '#f5c518',
        gradientTo: '#e0b400',
        featured: true,
    },
    {
        id: 'coo',
        name: 'Apiphol Suwanchaisakul',
        role: 'Chief Operating Officer',
        tagline: 'Operations strategist ensuring project excellence and delivery',
        initials: 'AS',
        photo: cooPhoto,
        gradientFrom: '#3b82f6',
        gradientTo: '#2563eb',
    },
    {
        id: 'cto',
        name: 'Thanakorn Chareonlertkamol',
        role: 'Full stack Software Engineer & Technical Architect',
        tagline: 'Full stack architect building our web applications and AI-powered tools',
        initials: 'TC',
        photo: ctoPhoto,
        gradientFrom: '#10b981',
        gradientTo: '#059669',
    },
];

/**
 * MemberCard - Individual team member card.
 *
 * Renders a clickable card showing the member's avatar placeholder (gradient
 * circle with initials), name, role, and a short tagline. Clicking the card
 * navigates to the dedicated profile page at /member/:memberId.
 *
 * @param {Object} props
 * @param {Object} props.member - Member data object.
 * @returns {JSX.Element} The rendered member card.
 */
function MemberCard({ member }) {
    const navigate = useNavigate();

    /**
     * Navigates to the individual member's profile page.
     * Uses React Router's programmatic navigation.
     */
    const handleClick = () => {
        navigate(`/member/${member.id}`);
    };

    /**
     * Keyboard accessibility — triggers navigation on Enter or Space key.
     * @param {React.KeyboardEvent} e - Keyboard event.
     */
    const handleKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleClick();
        }
    };

    return (
        <div
            className={`member-card${member.featured ? ' member-card--featured' : ''}`}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            role="button"
            tabIndex={0}
            aria-label={`View ${member.name}'s profile`}
        >
            {/* Avatar — profile photo on a white backing, falls back to gradient initials */}
            <div
                className="member-card__avatar"
                style={
                    member.photo
                        ? undefined
                        : { background: `linear-gradient(135deg, ${member.gradientFrom}, ${member.gradientTo})` }
                }
            >
                {member.photo ? (
                    <img src={member.photo} alt={member.name} className="member-card__avatar-img" />
                ) : (
                    <span className="member-card__initials">{member.initials}</span>
                )}
            </div>

            <h3 className="member-card__name">{member.name}</h3>
            <span className="member-card__role">{member.role}</span>
            <p className="member-card__tagline">{member.tagline}</p>

            {/* "View Profile" link indicator */}
            <span className="member-card__link">
                View Profile
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                    <path
                        d="M2 7h10M8 3l4 4-4 4"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </span>
        </div>
    );
}

/**
 * Members - Team showcase section.
 *
 * Renders a centered header followed by a responsive grid of
 * team member cards. Uses IntersectionObserver for staggered
 * fade-in entrance animations.
 *
 * @returns {JSX.Element} The rendered Members section.
 */
function Members() {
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
        <section id="team" className="section members" ref={sectionRef}>
            <div className="container">
                {/* Section Header */}
                <div className="members__header fade-in">
                    <span className="section-label">Our Team</span>
                    <h2 className="section-title">Meet the People Behind the Innovation</h2>
                    <p className="section-subtitle">
                        Our team combines deep technical expertise in AI and computer vision
                        with strategic business acumen to deliver solutions that make a real difference.
                    </p>
                </div>

                {/* Team Member Grid */}
                <div className="members__grid">
                    {TEAM_MEMBERS.map((member, index) => (
                        <div
                            key={member.id}
                            className="fade-in"
                            style={{ transitionDelay: `${index * 100}ms` }}
                        >
                            <MemberCard member={member} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Members;
