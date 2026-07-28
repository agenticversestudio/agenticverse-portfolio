'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useTheme } from '@/components/theme/ThemeProvider';
import { Sun, Moon, Laptop, ChevronDown, Menu, X } from 'lucide-react';
import styles from './Navbar.module.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'solutions' | 'products' | null>(null);
  
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on path changes
  useEffect(() => {
    setMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Click outside listener for dropdowns
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDropdown = (type: 'solutions' | 'products') => {
    setActiveDropdown(activeDropdown === type ? null : type);
  };

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.inner}`}>
          {/* Logo */}
          <Link href="/" className={styles.logo}>
            <span className={styles.logoIcon}>◉</span>
            <span className={styles.logoText}>AgenticVerse</span>
          </Link>

          {/* Desktop Nav */}
          <nav className={styles.nav} aria-label="Main navigation" ref={dropdownRef}>
            {/* Solutions Dropdown */}
            <div className={styles.navItemContainer}>
              <button 
                className={`${styles.navLinkButton} ${activeDropdown === 'solutions' ? styles.active : ''}`}
                onClick={() => toggleDropdown('solutions')}
                aria-expanded={activeDropdown === 'solutions'}
              >
                Solutions <ChevronDown size={14} className={styles.chevron} />
              </button>
              {activeDropdown === 'solutions' && (
                <div className={styles.dropdownMenu}>
                  <Link href="/services#ai-agents" className={styles.dropdownItem}>
                    <span className={styles.itemTitle}>AI Workers</span>
                    <span className={styles.itemDesc}>Custom AI agents acting as 24/7 team members</span>
                  </Link>
                  <Link href="/services#automation" className={styles.dropdownItem}>
                    <span className={styles.itemTitle}>Workflow Automation</span>
                    <span className={styles.itemDesc}>Connect tools to eliminate repetitive manual work</span>
                  </Link>
                  <Link href="/services#web-development" className={styles.dropdownItem}>
                    <span className={styles.itemTitle}>Websites &amp; Software</span>
                    <span className={styles.itemDesc}>Fast, modern Next.js platforms &amp; custom software</span>
                  </Link>
                  <Link href="/services#seo-geo" className={styles.dropdownItem}>
                    <span className={styles.itemTitle}>SEO / GEO</span>
                    <span className={styles.itemDesc}>Optimize presence for Google &amp; AI answer engines</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Products Dropdown */}
            <div className={styles.navItemContainer}>
              <button 
                className={`${styles.navLinkButton} ${activeDropdown === 'products' ? styles.active : ''}`}
                onClick={() => toggleDropdown('products')}
                aria-expanded={activeDropdown === 'products'}
              >
                Products <ChevronDown size={14} className={styles.chevron} />
              </button>
              {activeDropdown === 'products' && (
                <div className={styles.dropdownMenu}>
                  <Link href="/products/hotelos" className={styles.dropdownItem}>
                    <span className={styles.itemTitle}>HotelOS <span className={styles.badgeOrange}>Beta</span></span>
                    <span className={styles.itemDesc}>Operating system for bookings and hotel operations</span>
                  </Link>
                  <Link href="/products/content-factory" className={styles.dropdownItem}>
                    <span className={styles.itemTitle}>Content Factory <span className={styles.badgeMuted}>Internal</span></span>
                    <span className={styles.itemDesc}>AI-powered social media generation engine</span>
                  </Link>
                  <Link href="/products/leadbot" className={styles.dropdownItem}>
                    <span className={styles.itemTitle}>LeadBot <span className={styles.badgeSoon}>Soon</span></span>
                    <span className={styles.itemDesc}>WhatsApp qualifying lead capture assistant</span>
                  </Link>
                  <div className={styles.dropdownDivider} />
                  <Link href="/marketplace" className={`${styles.dropdownItem} ${styles.itemHighlight}`}>
                    <span className={styles.itemTitle}>View Marketplace &rarr;</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Flat Links */}
            <Link href="/tools" className={`${styles.link} ${pathname === '/tools' ? styles.linkActive : ''}`}>
              Tools
            </Link>
            <Link href="/portfolio" className={`${styles.link} ${pathname === '/portfolio' ? styles.linkActive : ''}`}>
              Work
            </Link>
            <Link href="/about" className={`${styles.link} ${pathname === '/about' ? styles.linkActive : ''}`}>
              About
            </Link>
          </nav>

          {/* Desktop Right Actions */}
          <div className={styles.actions}>
            {/* Theme Toggle Button */}
            <div className={styles.themeToggleContainer}>
              <button 
                onClick={() => setTheme(theme === 'dark' ? 'light' : theme === 'light' ? 'system' : 'dark')}
                className={styles.themeBtn}
                title={`Theme: ${theme}`}
                aria-label="Change Color Theme"
              >
                {theme === 'light' && <Sun size={18} />}
                {theme === 'dark' && <Moon size={18} />}
                {theme === 'system' && <Laptop size={18} />}
              </button>
            </div>

            <Link href="/contact" className="btn-primary" style={{ padding: '10px 20px', fontSize: '0.875rem' }}>
              Start a Project
            </Link>
            
            {/* Mobile Hamburger Toggle */}
            <button
              className={styles.hamburger}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer menu */}
      <div className={`${styles.overlay} ${menuOpen ? styles.overlayOpen : ''}`} onClick={() => setMenuOpen(false)} aria-hidden />
      
      <div className={`${styles.drawer} ${menuOpen ? styles.drawerOpen : ''}`} role="dialog" aria-label="Mobile navigation">
        <div className={styles.drawerHeader}>
          <Link href="/" className={styles.logo} onClick={() => setMenuOpen(false)}>
            <span className={styles.logoIcon}>◉</span>
            <span className={styles.logoText}>AgenticVerse</span>
          </Link>
          <button className={styles.closeBtn} onClick={() => setMenuOpen(false)} aria-label="Close menu">
            <X size={20} />
          </button>
        </div>

        <nav className={styles.drawerNav}>
          <div className={styles.drawerSectionTitle}>Solutions</div>
          <Link href="/services#ai-agents" className={styles.drawerLink} onClick={() => setMenuOpen(false)}>AI Workers</Link>
          <Link href="/services#automation" className={styles.drawerLink} onClick={() => setMenuOpen(false)}>Workflow Automation</Link>
          <Link href="/services#web-development" className={styles.drawerLink} onClick={() => setMenuOpen(false)}>Websites &amp; Software</Link>
          <Link href="/services#seo-geo" className={styles.drawerLink} onClick={() => setMenuOpen(false)}>SEO / GEO</Link>

          <div className={styles.drawerSectionTitle} style={{ marginTop: 'var(--space-6)' }}>Products</div>
          <Link href="/products/hotelos" className={styles.drawerLink} onClick={() => setMenuOpen(false)}>HotelOS</Link>
          <Link href="/products/content-factory" className={styles.drawerLink} onClick={() => setMenuOpen(false)}>Content Factory</Link>
          <Link href="/products/leadbot" className={styles.drawerLink} onClick={() => setMenuOpen(false)}>LeadBot</Link>
          <Link href="/marketplace" className={`${styles.drawerLink} ${styles.drawerLinkHighlight}`} onClick={() => setMenuOpen(false)}>Marketplace &rarr;</Link>

          <div className={styles.drawerSectionTitle} style={{ marginTop: 'var(--space-6)' }}>Menu</div>
          <Link href="/tools" className={styles.drawerLink} onClick={() => setMenuOpen(false)}>Tools</Link>
          <Link href="/portfolio" className={styles.drawerLink} onClick={() => setMenuOpen(false)}>Work</Link>
          <Link href="/about" className={styles.drawerLink} onClick={() => setMenuOpen(false)}>About</Link>
        </nav>

        <div className={styles.drawerFooter}>
          {/* Mobile Theme Selector Segments */}
          <div className={styles.mobileThemeSelector}>
            <button onClick={() => setTheme('light')} className={`${styles.themeOption} ${theme === 'light' ? styles.optionActive : ''}`}>
              <Sun size={16} /> Light
            </button>
            <button onClick={() => setTheme('dark')} className={`${styles.themeOption} ${theme === 'dark' ? styles.optionActive : ''}`}>
              <Moon size={16} /> Dark
            </button>
            <button onClick={() => setTheme('system')} className={`${styles.themeOption} ${theme === 'system' ? styles.optionActive : ''}`}>
              <Laptop size={16} /> System
            </button>
          </div>
          <Link href="/contact" className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: 'var(--space-4)' }} onClick={() => setMenuOpen(false)}>
            Start a Project
          </Link>
        </div>
      </div>
    </>
  );
}
