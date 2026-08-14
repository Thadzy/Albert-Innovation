/**
 * @fileoverview Individual Member Profile page component.
 * Renders a full-page profile for a specific team member, resolved
 * by the :memberId URL parameter via React Router's useParams().
 *
 * Profile sections:
 * - Hero banner with avatar and name
 * - Short biography
 * - Expertise & skills (visual badges)
 * - Portfolio (list of projects managed/contributed to)
 * - Personal contact & social links (LinkedIn)
 *
 * Uses lucide-react for social media and contact icons.
 *
 * @module MemberProfile
 */

import { useParams, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import {
    ArrowLeft,
    Mail,
    Phone,
    Linkedin,
    Briefcase,
    Award,
    User,
} from 'lucide-react';
import ceoPhoto from '../assets/member-ceo-apichet.jpg';
import cooPhoto from '../assets/member-coo-apiphol.png';
import ctoPhoto from '../assets/member-cto-thanakorn.png';
import './MemberProfile.css';

/**
 * Detailed profile data for each team member.
 * Keyed by the URL-safe member ID used in routing.
 *
 * Each profile contains:
 * - Personal info (name, role, avatar gradient)
 * - Short biography
 * - Expertise & skills array
 * - Portfolio of past projects
 * - Contact info and social media handles (placeholders)
 *
 * @type {Object<string, Object>}
 */
const MEMBER_PROFILES = {
    coo: {
        name: 'Apiphol Suwanchaisakul',
        role: 'Chief Operating Officer',
        initials: 'AS',
        photo: cooPhoto,
        gradientFrom: '#3b82f6',
        gradientTo: '#2563eb',
        biography:
            'Apiphol Suwanchaisakul serves as the Chief Operating Officer of Albert Innovation, responsible for ensuring operational excellence across all company initiatives. With a strong foundation in strategic planning and business management, Apiphol brings structure and discipline to the fast-paced world of AI development. Their working mindset revolves around creating scalable processes that enable the team to deliver complex AI projects on time and within scope. Apiphol\'s meticulous attention to detail in project management and their ability to coordinate cross-functional teams have been instrumental in the successful delivery of both HelmetSense and NPKSense.',
        expertise: [
            'Operations Management',
            'Strategic Planning',
            'Business Development',
            'Project Coordination',
            'Risk Assessment',
            'Financial Planning',
            'Team Leadership',
            'Client Relations',
        ],
        portfolio: [
            {
                name: 'HelmetSense',
                role: 'Operations Manager',
                desc: 'Managed pilot testing logistics at KMUTT and KMITL, coordinated university partnerships, and oversaw deployment timelines and resource allocation.',
            },
            {
                name: 'NPKSense',
                role: 'Project Coordinator',
                desc: 'Coordinated the development workflow between Albert Innovation and Siam Forestry, managed sprint cycles, and ensured deliverable quality at each milestone.',
            },
            {
                name: 'Smart Entry-Exit Detection (R&D)',
                role: 'Partnership Lead',
                desc: 'Leading partnership discussions with Impact Muang Thong Thani for the upcoming people-counting and movement detection system deployment.',
            },
        ],
        contact: {
            email: 'apiphol@albertinnovation.com',
            phone: '+66 (0) XX-XXX-XXXX',
            linkedin: 'https://linkedin.com/in/TEMPLATE',
        },
    },
        ceo: {
        name: 'Apichet Liawpirojh',
        role: 'Chief Executive Officer',
        initials: 'AL',
        photo: ceoPhoto,
        gradientFrom: '#f5c518',
        gradientTo: '#e0b400',
        biography:
            'Apichet Liawpirojh is the visionary founder and CEO of Albert Innovation, bringing a unique blend of engineering expertise and entrepreneurial mindset to the AI industry. With a deep background in computer vision and edge computing, Apichet founded Albert Innovation with the conviction that advanced AI technology should be practical, deployable, and accessible to businesses of all sizes. Their leadership philosophy centers on bridging the gap between academic research and real-world impact — ensuring every project delivers measurable value. Under their direction, Albert Innovation has successfully delivered two flagship products (HelmetSense and NPKSense) and established partnerships with leading institutions and enterprises across Thailand.',
        expertise: [
            'Business Strategy & Leadership',
            'AI & Machine Learning',
            'Computer Vision Systems',
            'Edge Computing Architecture',
            'Product Management',
            'Stakeholder Communication',
            'Project Quality Assurance',
            'Partnership Development',
        ],
        portfolio: [
            {
                name: 'HelmetSense',
                role: 'Project Lead & QA Director',
                desc: 'Led the full product lifecycle from concept to pilot deployment at KMUTT and KMITL. Managed technical QA, client relations, and the PM Health Awards 2025 submission.',
            },
            {
                name: 'NPKSense',
                role: 'Business Lead & Technical Advisor',
                desc: 'Secured the partnership with Siam Forestry (SCGP subsidiary), oversaw project scope definition, and provided engineering QA for the AI segmentation pipeline.',
            },
            {
                name: 'Inline QC System (R&D)',
                role: 'Strategic Planner',
                desc: 'Leading the R&D initiative to expand NPKSense technology into continuous inline quality control for fertilizer manufacturing.',
            },
        ],
        contact: {
            email: 'apichet@albertinnovation.com',
            phone: '+66 (0) XX-XXX-XXXX',
            linkedin: 'https://www.linkedin.com/in/firmapichet/',
        },
    },
    cto: {
        name: 'Thanakorn Chareonlertkamol',
        role: 'Full stack Software Engineer & Technical Architect',
        initials: 'TC',
        photo: ctoPhoto,
        gradientFrom: '#10b981',
        gradientTo: '#059669',
        biography:
            'Thanakorn Chareonlertkamol is the Full stack Software Engineer & Technical Architect at Albert Innovation, responsible for designing and building the company\'s web applications and AI-powered tools from front to back. With expertise spanning frontend interface design, backend architecture, and AI agent integration, Thanakorn turns product ideas into fully working systems — from HelmetSense\'s detection web app to Propliot, an AI agent that automates real estate listing posts on Facebook. Their engineering philosophy centers on building clean, maintainable full stack systems that are easy to extend and reliable in production. Thanakorn\'s hands-on technical leadership ensures every interface, API, and deployment meets a high bar for quality before going live.',
        expertise: [
            'Frontend Development',
            'Backend Engineering',
            'Full Stack Architecture',
            'AI Agent Integration',
            'API Design & Development',
            'Database Design',
            'System Architecture',
            'Technical Documentation',
        ],
        portfolio: [
            {
                name: 'Propliot',
                role: 'Fullstack Developer',
                desc: 'Built an AI agent for real estate agents that automatically generates and publishes property sale listings to Facebook, streamlining the post-sale marketing workflow end to end.',
            },
            {
                name: 'HelmetSense',
                role: 'Fullstack Developer',
                desc: 'Designed and built the web application end to end, covering both frontend interface design and backend architecture for managing detection data and pilot deployments.',
            },
        ],
        contact: {
            email: 't.chareonlertkamol@gmail.com',
            phone: '+66 (0) 62-491-3982',
            linkedin: 'https://www.linkedin.com/in/thanakornchareonlertkamol/',
        },
    },
};

/**
 * MemberProfile - Full personal profile page for a team member.
 *
 * Resolves the member data from the URL parameter :memberId.
 * If the member ID is not found, displays a "not found" message
 * with a link back to the homepage.
 *
 * Scroll-to-top behavior is enforced on mount to ensure the profile
 * page starts from the top when navigated to.
 *
 * @returns {JSX.Element} The rendered member profile page.
 */
function MemberProfile() {
    const { memberId } = useParams();
    const navigate = useNavigate();
    const member = MEMBER_PROFILES[memberId];

    /**
     * Scroll to top on mount.
     * Without this, navigating from a scrolled-down landing page
     * would show the profile page at the same scroll position.
     */
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [memberId]);

    /* 404 fallback for invalid member IDs */
    if (!member) {
        return (
            <div className="profile-not-found">
                <h2>Member Not Found</h2>
                <p>The team member you are looking for does not exist.</p>
                <button className="btn-primary" onClick={() => navigate('/')}>
                    Back to Home
                </button>
            </div>
        );
    }

    return (
        <div className="profile">
            {/* Back Navigation Button */}
            <button className="profile__back" onClick={() => navigate('/')}>
                <ArrowLeft size={18} />
                Back to Home
            </button>

            {/* Profile Hero Banner */}
            <div className="profile__hero">
                <div
                    className="profile__avatar"
                    style={
                        member.photo
                            ? undefined
                            : { background: `linear-gradient(135deg, ${member.gradientFrom}, ${member.gradientTo})` }
                    }
                >
                    {member.photo ? (
                        <img src={member.photo} alt={member.name} className="profile__avatar-img" />
                    ) : (
                        <span className="profile__initials">{member.initials}</span>
                    )}
                </div>
                <h1 className="profile__name">{member.name}</h1>
                <span className="profile__role">{member.role}</span>
            </div>

            {/* Profile Content Sections */}
            <div className="profile__content">

                {/* Biography Section */}
                <section className="profile__section">
                    <div className="profile__section-header">
                        <User size={20} className="profile__section-icon" />
                        <h2 className="profile__section-title">Biography</h2>
                    </div>
                    <p className="profile__bio">{member.biography}</p>
                </section>

                {/* Expertise & Skills Section */}
                <section className="profile__section">
                    <div className="profile__section-header">
                        <Award size={20} className="profile__section-icon" />
                        <h2 className="profile__section-title">Expertise & Skills</h2>
                    </div>
                    <div className="profile__skills">
                        {member.expertise.map((skill) => (
                            <span key={skill} className="profile__skill-badge">
                                {skill}
                            </span>
                        ))}
                    </div>
                </section>

                {/* Portfolio Section */}
                <section className="profile__section">
                    <div className="profile__section-header">
                        <Briefcase size={20} className="profile__section-icon" />
                        <h2 className="profile__section-title">Portfolio</h2>
                    </div>
                    <div className="profile__portfolio">
                        {member.portfolio.map((project) => (
                            <div key={project.name} className="profile__project">
                                <h3 className="profile__project-name">{project.name}</h3>
                                <span className="profile__project-role">{project.role}</span>
                                <p className="profile__project-desc">{project.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Contact & Socials Section */}
                <section className="profile__section">
                    <div className="profile__section-header">
                        <Mail size={20} className="profile__section-icon" />
                        <h2 className="profile__section-title">Contact & Socials</h2>
                    </div>
                    <div className="profile__contact">
                        {/* Email */}
                        <a href={`mailto:${member.contact.email}`} className="profile__contact-item">
                            <Mail size={18} />
                            <span>{member.contact.email}</span>
                        </a>

                        {/* Phone */}
                        <a href={`tel:${member.contact.phone}`} className="profile__contact-item">
                            <Phone size={18} />
                            <span>{member.contact.phone}</span>
                        </a>

                        {/* Social Media Links */}
                        <div className="profile__socials">
                            {/* LinkedIn */}
                            <a
                                href={member.contact.linkedin}
                                className="profile__social-link"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={20} />
                                <span>LinkedIn</span>
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default MemberProfile;
