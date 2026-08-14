/**
 * @fileoverview Light/dark theme toggle control.
 * Reads the theme already applied by the pre-paint script in index.html
 * (localStorage preference, falling back to system preference), then
 * lets the visitor override it. The choice is persisted to localStorage
 * and applied via the `data-theme` attribute on the document root, which
 * every stylesheet's semantic color tokens key off of.
 *
 * @module ThemeToggle
 */

import { useEffect, useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import './ThemeToggle.css';

/**
 * Resolves the theme already set on <html> by the inline boot script,
 * falling back to system preference if that script did not run.
 * @returns {'light'|'dark'}
 */
function getInitialTheme() {
    const applied = document.documentElement.getAttribute('data-theme');
    if (applied === 'light' || applied === 'dark') return applied;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

/**
 * ThemeToggle - Icon button that switches between light and dark mode.
 *
 * @param {Object} props
 * @param {string} [props.className] - Additional class names for placement/sizing.
 * @returns {JSX.Element} The rendered toggle button.
 */
function ThemeToggle({ className = '' }) {
    const [theme, setTheme] = useState(getInitialTheme);

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        window.localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => setTheme((current) => (current === 'dark' ? 'light' : 'dark'));

    return (
        <button
            type="button"
            className={`theme-toggle ${className}`}
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'dark'}
        >
            {theme === 'dark' ? <Sun size={18} strokeWidth={2} /> : <Moon size={18} strokeWidth={2} />}
        </button>
    );
}

export default ThemeToggle;
