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
 * - Personal contact & social links (Line, Facebook, Instagram)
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
    Facebook,
    Instagram,
    MessageCircle,
    Briefcase,
    Award,
    User,
} from 'lucide-react';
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
    ceo: {
        name: 'Thanawat Lertvilai',
        role: 'Chief Executive Officer',
        initials: 'TL',
        gradientFrom: '#f5c518',
        gradientTo: '#e0b400',
        biography:
            'Thanawat Lertvilai is the visionary founder and CEO of Albert Innovation, bringing a unique blend of engineering expertise and entrepreneurial mindset to the AI industry. With a deep background in computer vision and edge computing, Thanawat founded Albert Innovation with the conviction that advanced AI technology should be practical, deployable, and accessible to businesses of all sizes. His leadership philosophy centers on bridging the gap between academic research and real-world impact — ensuring every project delivers measurable value. Under his direction, Albert Innovation has successfully delivered two flagship products (HelmetSense and NPKSense) and established partnerships with leading institutions and enterprises across Thailand.',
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
            email: 'thanawat@albertinnovation.com',
            phone: '+66 (0) XX-XXX-XXXX',
            line: '@thanawat_ai',
            facebook: 'thanawat.lertvilai',
            instagram: '@thanawat_ai',
        },
    },
    coo: {
        name: 'Sirawit Pratoomsuwan',
        role: 'Chief Operating Officer',
        initials: 'SP',
        gradientFrom: '#3b82f6',
        gradientTo: '#2563eb',
        biography:
            'Sirawit Pratoomsuwan serves as the Chief Operating Officer of Albert Innovation, responsible for ensuring operational excellence across all company initiatives. With a strong foundation in strategic planning and business management, Sirawit brings structure and discipline to the fast-paced world of AI development. His working mindset revolves around creating scalable processes that enable the team to deliver complex AI projects on time and within scope. Sirawit\'s meticulous attention to detail in project management and his ability to coordinate cross-functional teams have been instrumental in the successful delivery of both HelmetSense and NPKSense.',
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
            email: 'sirawit@albertinnovation.com',
            phone: '+66 (0) XX-XXX-XXXX',
            line: '@sirawit_ops',
            facebook: 'sirawit.pratoomsuwan',
            instagram: '@sirawit_ops',
        },
    },
    cto: {
        name: 'Kittipat Sudprasert',
        role: 'Chief Technology Officer',
        initials: 'KS',
        gradientFrom: '#10b981',
        gradientTo: '#059669',
        biography:
            'Kittipat Sudprasert is the Chief Technology Officer at Albert Innovation, serving as the principal architect behind the company\'s AI and computer vision systems. With deep expertise in YOLO-based object detection, image segmentation, and edge deployment on platforms like Nvidia Jetson, Kittipat transforms complex research prototypes into production-ready systems. His engineering philosophy focuses on building reliable, maintainable AI pipelines that perform consistently in real-world conditions. Kittipat\'s hands-on technical leadership ensures that every model, API, and deployment pipeline meets rigorous quality standards before going live.',
        expertise: [
            'AI & Deep Learning',
            'Computer Vision (YOLO, Segmentation)',
            'Edge Computing (Nvidia Jetson)',
            'Python & Backend Engineering',
            'MLOps & Model Deployment',
            'System Architecture',
            'Performance Optimization',
            'Technical Documentation',
        ],
        portfolio: [
            {
                name: 'HelmetSense',
                role: 'Lead AI Engineer',
                desc: 'Designed and implemented the complete AI pipeline — from YOLO model training and optimization to Jetson Nano deployment, OCR integration, and edge inference optimization.',
            },
            {
                name: 'NPKSense',
                role: 'Lead Developer',
                desc: 'Built the AI segmentation engine using YOLO segmentation models, developed the web application backend, and engineered the mobile camera integration for real-time analysis.',
            },
            {
                name: 'Inline QC System (R&D)',
                role: 'Technical Architect',
                desc: 'Designing the real-time conveyor belt inspection pipeline, adapting NPKSense segmentation models for continuous high-throughput manufacturing environments.',
            },
        ],
        contact: {
            email: 'kittipat@albertinnovation.com',
            phone: '+66 (0) XX-XXX-XXXX',
            line: '@kittipat_tech',
            facebook: 'kittipat.sudprasert',
            instagram: '@kittipat_tech',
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
                    style={{
                        background: `linear-gradient(135deg, ${member.gradientFrom}, ${member.gradientTo})`,
                    }}
                >
                    <span className="profile__initials">{member.initials}</span>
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
                            {/* Line */}
                            <a
                                href={`https://line.me/ti/p/${member.contact.line}`}
                                className="profile__social-link"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Line"
                            >
                                <MessageCircle size={20} />
                                <span>Line</span>
                            </a>

                            {/* Facebook */}
                            <a
                                href={`https://facebook.com/${member.contact.facebook}`}
                                className="profile__social-link"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                            >
                                <Facebook size={20} />
                                <span>Facebook</span>
                            </a>

                            {/* Instagram */}
                            <a
                                href={`https://instagram.com/${member.contact.instagram?.replace('@', '')}`}
                                className="profile__social-link"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                            >
                                <Instagram size={20} />
                                <span>Instagram</span>
                            </a>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default MemberProfile;
