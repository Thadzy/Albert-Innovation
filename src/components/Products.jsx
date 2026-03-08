/**
 * @fileoverview Products section component for Albert Innovation.
 * Displays the two core completed products (HelmetSense and NPK-Sense)
 * in an alternating layout with project logos, feature lists, tech stack
 * badges, product images, and "Completed" status badges.
 *
 * @module Products
 */

import { useEffect, useRef } from 'react';
import helmetSenseImg from '../assets/helmetsense.png';
import npkSenseImg from '../assets/npksense.png';
import helmetSenseLogo from '../assets/helmet_sense_logo.png';
import npkSenseLogo from '../assets/NPK-Sense_logo.png';
import './Products.css';

/**
 * Product data for the two core offerings.
 * Each product includes metadata, a description, feature list,
 * technology stack, product image, and project logo.
 *
 * Note: Both project logos are rectangular (landscape orientation).
 * The rendering uses object-fit: contain to prevent stretching or cropping.
 *
 * @type {Array<Object>}
 */
const PRODUCTS = [
    {
        id: 'helmetsense',
        tag: 'Edge AI Safety',
        badge: '✓ Completed',
        title: 'HelmetSense',
        description:
            'An intelligent Edge-AI safety system designed for real-time traffic monitoring and helmet compliance enforcement. HelmetSense operates autonomously at the edge, requiring no cloud dependency for critical safety decisions. Successfully pilot-tested at KMUTT and KMITL, and submitted for the PM Health Awards 2025.',
        features: [
            'AI Computer Vision powered by YOLO object detection models',
            'Deployed on Nvidia Jetson Nano for real-time edge processing',
            'Automatic motorcycle detection and rider identification',
            'Helmet presence verification with high-confidence scoring',
            'Integrated OCR engine for license plate recognition and logging',
        ],
        tech: ['YOLO', 'Nvidia Jetson Nano', 'Edge AI', 'OCR', 'Computer Vision'],
        image: helmetSenseImg,
        logo: helmetSenseLogo,
    },
    {
        id: 'npksense',
        tag: 'Smart Agriculture',
        badge: '✓ Completed',
        title: 'NPK-Sense',
        description:
            'A smart agricultural web application developed for Siam Forestry (a subsidiary of SCGP) that leverages Computer Vision and AI Segmentation to analyze chemical fertilizer nutrients from a single image. NPK-Sense democratizes precision agriculture through accessible vision AI technology via a web application.',
        features: [
            'YOLO segmentation models for precise fertilizer filler analysis',
            'Mobile camera integration for instant image capture and analysis',
            'N, P, K component segmentation with visual boundary mapping',
            'Automated volume estimation from segmented image data',
            'Nutritional value calculation based entirely on vision AI output',
        ],
        tech: ['YOLO Segmentation', 'Web App', 'Mobile Camera', 'Vision AI'],
        image: npkSenseImg,
        logo: npkSenseLogo,
    },
];

/**
 * CheckIcon - Inline SVG checkmark used in feature list items.
 * @returns {JSX.Element} A black checkmark SVG icon.
 */
function CheckIcon() {
    return (
        <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path
                d="M11.5 3.5L5.5 10L2.5 7"
                stroke="#0a0a0a"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

/**
 * ProductCard - Renders a single product in the alternating layout.
 *
 * Each card displays:
 * - Product screenshot with a completion badge overlay
 * - Project logo (landscape format, rendered with object-fit: contain)
 * - Title, description, features list, and tech stack badges
 *
 * @param {Object} props
 * @param {Object} props.product - Product configuration data.
 * @param {boolean} props.reverse - Whether to reverse the column order.
 * @returns {JSX.Element} The rendered product card.
 */
function ProductCard({ product, reverse }) {
    const cardRef = useRef(null);

    /**
     * Intersection Observer for fade-in animation.
     * Adds the 'visible' class when the card enters the viewport.
     */
    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.15 }
        );

        if (cardRef.current) observer.observe(cardRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={cardRef}
            className={`product-card fade-in ${reverse ? 'product-card--reverse' : ''}`}
        >
            {/* Product Image */}
            <div className="product-card__image-wrap">
                {product.image ? (
                    <img
                        src={product.image}
                        alt={`${product.title} product visualization`}
                        className="product-card__image"
                        loading="lazy"
                    />
                ) : (
                    /* Placeholder gradient for products without an image */
                    <div
                        className="product-card__image"
                        style={{
                            background: 'linear-gradient(135deg, #171717 0%, #262626 50%, #171717 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '3rem',
                            fontWeight: 800,
                            color: 'rgba(245, 197, 24, 0.15)',
                            letterSpacing: '-0.02em',
                        }}
                    >
                        {product.title}
                    </div>
                )}
                <div className="product-card__image-overlay" />

                {/* Completed badge — styled with green accent to indicate project status */}
                {/* <span className="product-card__badge product-card__badge--completed">
                    {product.badge}
                </span> */}
            </div>

            {/* Product Information */}
            <div className="product-card__info">


                {/*
                 * Project Logo — rendered with object-fit: contain to properly
                 * display the rectangular landscape-oriented logos without
                 * stretching, squashing, or cropping.
                 */}
                {/* {product.logo && (
                    <img
                        src={product.logo}
                        alt={`${product.title} project logo`}
                        className="product-card__logo"
                        loading="lazy"
                    />
                )} */}

                <h3 className="product-card__title">{product.title}</h3>
                <div className="product-card__tag">
                    <span className="product-card__tag-dot" />
                    {product.tag}
                </div>
                <p className="product-card__desc">{product.description}</p>


                {/* Feature List */}
                <div className="product-card__features">
                    {product.features.map((feature, i) => (
                        <div key={i} className="product-card__feature">
                            <div className="product-card__feature-icon">
                                <CheckIcon />
                            </div>
                            <span className="product-card__feature-text">{feature}</span>
                        </div>
                    ))}
                </div>

                {/* Technology Stack Badges */}
                <div className="product-card__tech">
                    {product.tech.map((t) => (
                        <span key={t} className="product-card__tech-badge">{t}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}

/**
 * Products - Section displaying all Albert Innovation products.
 *
 * Renders a centered header followed by product cards in an
 * alternating image-left / image-right layout pattern.
 * Both products are marked as "Completed" with their official project logos.
 *
 * @returns {JSX.Element} The rendered Products section.
 */
function Products() {
    return (
        <section id="products" className="section products">
            <div className="container">
                {/* Section Header */}
                <div className="products__header">
                    <span className="section-label">Our Products</span>
                    <h2 className="section-title">Intelligent Solutions, Real-World Impact</h2>
                    <p className="section-subtitle">
                        From road safety to precision agriculture, our AI products are
                        engineered for deployment where it matters most.
                    </p>
                </div>

                {/* Product Cards */}
                {PRODUCTS.map((product, index) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        reverse={index % 2 !== 0}
                    />
                ))}
            </div>
        </section>
    );
}

export default Products;
