/**
 * @fileoverview Root application component for Albert Innovation landing page.
 * Defines client-side routes:
 *   - "/" renders the full landing page with all sections
 *   - "/member/:memberId" renders an individual team member profile
 *
 * Uses React Router v6 for declarative routing. Each section component
 * is self-contained with its own styles and state management.
 *
 * @module App
 */

import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CompanyHistory from './components/CompanyHistory';
import Products from './components/Products';
import FutureInnovations from './components/FutureInnovations';
import Members from './components/Members';
import Footer from './components/Footer';
import MemberProfile from './components/MemberProfile';

/**
 * LandingPage - Assembles all landing page sections in order.
 *
 * Section order:
 * 1. Hero (full-viewport introduction)
 * 2. CompanyHistory (milestones timeline)
 * 3. Products (HelmetSense and NPK-Sense showcase)
 * 4. FutureInnovations (upcoming product teasers)
 * 5. Members (team member showcase grid)
 *
 * @returns {JSX.Element} The complete landing page content.
 */
function LandingPage() {
  return (
    <main>
      <Hero />
      <CompanyHistory />
      <Products />
      <FutureInnovations />
      <Members />
    </main>
  );
}

/**
 * App - Root component that handles routing and persistent layout.
 *
 * The Navbar and Footer are rendered outside of Routes so they
 * persist across all pages. The main content area switches between
 * the landing page and individual member profile pages.
 *
 * @returns {JSX.Element} The routed application shell.
 */
function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/member/:memberId" element={<MemberProfile />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
