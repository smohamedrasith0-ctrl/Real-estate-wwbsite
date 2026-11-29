import React, { useState, useEffect } from 'react';
import { Property, Testimonial, TeamMember, Settings } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';
import { WishlistDrawer } from './components/WishlistDrawer';

import { Home } from './pages/Home';
import { PropertiesPage } from './pages/PropertiesPage';
import { PropertyDetailsPage } from './pages/PropertyDetailsPage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { TestimonialsPage } from './pages/TestimonialsPage';
import { TeamPage } from './pages/TeamPage';
import { FaqsPage } from './pages/FaqsPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { AdminLogin } from './pages/AdminLogin';
import { AdminDashboard } from './pages/AdminDashboard';

const defaultSettings: Settings = {
  company_name: 'Aurelia Residences & Estates',
  tagline: 'Exquisite Properties for Discerning Clients',
  hero_headline: 'Discover Extraordinary Luxury Living',
  hero_description: 'Representing the world’s most prestigious residential and commercial estates with unparalleled elegance, discretion, and expertise.',
  hero_image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=2000',
  about_intro: 'Aurelia Residences & Estates is a premier global luxury real estate firm specializing in exceptional architectural properties, iconic penthouses, and high-yield commercial investments.',
  about_history: 'Founded in 2012 by a syndicate of luxury property advisors, Aurelia has grown into an international powerhouse with transactions exceeding $4 Billion across prime global capitals.',
  mission: 'To deliver uncompromising excellence, curated exclusivity, and elite representation to elite buyers and sellers worldwide.',
  vision: 'To redefine luxury real estate advisory through bespoke technology, utmost discretion, and timeless integrity.',
  phone: '+1 (800) 555-0199',
  whatsapp: '+18005550199',
  email: 'concierge@aurelia-estates.com',
  address: '742 Evergreen Terrace, Penthouse Suite 400, Beverly Hills, CA 90210',
  facebook: 'https://facebook.com',
  instagram: 'https://instagram.com',
  twitter: 'https://twitter.com',
  linkedin: 'https://linkedin.com',
  footer_info: 'Aurelia Residences & Estates is a registered luxury brokerage. All rights reserved.'
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('admin') === 'true' || window.location.hash === '#admin') {
      return 'admin-login';
    }
    return 'home';
  });
  const [settings, setSettings] = useState<Settings | null>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [team, setTeam] = useState<TeamMember[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [searchFilters, setSearchFilters] = useState<any>(null);

  // Favorites (Wishlist) state in localStorage
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('aurelia_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Modals
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [wishlistDrawerOpen, setWishlistDrawerOpen] = useState(false);

  // Admin state
  const [adminToken, setAdminToken] = useState<string | null>(() => localStorage.getItem('aurelia_admin_token'));
  const [adminUser, setAdminUser] = useState<any>(null);

  useEffect(() => {
    fetchAllData();
    if (adminToken) {
      verifyAdminToken(adminToken);
    }
  }, [adminToken]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setCurrentPage(adminToken ? 'admin' : 'admin-login');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [adminToken]);

  useEffect(() => {
    try {
      localStorage.setItem('aurelia_favorites', JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  const fetchAllData = async () => {
    try {
      const parseJsonSafe = async (res: Response) => {
        const contentType = res.headers.get('content-type');
        if (res.ok && contentType && contentType.includes('application/json')) {
          return await res.json();
        }
        return null;
      };

      const [setRes, propRes, testRes, teamRes] = await Promise.all([
        fetch('/api/settings'),
        fetch('/api/properties'),
        fetch('/api/testimonials'),
        fetch('/api/team'),
      ]);

      const sData = await parseJsonSafe(setRes);
      if (sData) setSettings(sData);

      const pData = await parseJsonSafe(propRes);
      if (pData) setProperties(pData);

      const tData = await parseJsonSafe(testRes);
      if (tData) setTestimonials(tData);

      const teamData = await parseJsonSafe(teamRes);
      if (teamData) setTeam(teamData);
    } catch (err) {
      console.error('Error loading app data, retrying in 2s...', err);
      setTimeout(fetchAllData, 2000);
    }
  };

  const verifyAdminToken = async (token: string) => {
    try {
      const res = await fetch('/api/auth/verify', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setAdminUser(data.admin);
      } else {
        localStorage.removeItem('aurelia_admin_token');
        setAdminToken(null);
        setAdminUser(null);
      }
    } catch {
      setAdminToken(null);
      setAdminUser(null);
    }
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectProperty = (property: Property) => {
    setSelectedProperty(property);
    setCurrentPage('property-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (filters: any) => {
    setSearchFilters(filters);
    setCurrentPage('properties');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const favoriteProperties = properties.filter((p) => favorites.includes(p.id));

  // Render current page content
  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home
            settings={settings || defaultSettings}
            properties={properties}
            testimonials={testimonials}
            onSelectProperty={handleSelectProperty}
            onSearchSubmit={handleSearchSubmit}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            setCurrentPage={setCurrentPage}
            openEnquiryModal={() => setEnquiryModalOpen(true)}
          />
        );
      case 'properties':
        return (
          <PropertiesPage
            properties={properties}
            onSelectProperty={handleSelectProperty}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            initialFilters={searchFilters}
          />
        );
      case 'property-details':
        return selectedProperty ? (
          <PropertyDetailsPage
            property={selectedProperty}
            onBack={() => setCurrentPage('properties')}
            allProperties={properties}
            onSelectProperty={handleSelectProperty}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        ) : (
          <PropertiesPage
            properties={properties}
            onSelectProperty={handleSelectProperty}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
          />
        );
      case 'about':
        return <AboutPage settings={settings || defaultSettings} team={team} />;
      case 'services':
        return (
          <ServicesPage
            setCurrentPage={setCurrentPage}
            openEnquiryModal={() => setEnquiryModalOpen(true)}
          />
        );
      case 'testimonials':
        return <TestimonialsPage testimonials={testimonials} />;
      case 'team':
        return <TeamPage team={team} />;
      case 'faqs':
        return <FaqsPage />;
      case 'contact':
        return <ContactPage settings={settings || defaultSettings} />;
      case 'privacy':
        return <PrivacyPage />;
      case 'terms':
        return <TermsPage />;
      case 'admin-login':
        return (
          <AdminLogin
            onLoginSuccess={(token, admin) => {
              setAdminToken(token);
              setAdminUser(admin);
            }}
            setCurrentPage={setCurrentPage}
          />
        );
      case 'admin':
        return adminToken ? (
          <AdminDashboard
            token={adminToken}
            onLogout={() => {
              localStorage.removeItem('aurelia_admin_token');
              setAdminToken(null);
              setAdminUser(null);
              setCurrentPage('home');
            }}
            onDataRefresh={fetchAllData}
          />
        ) : (
          <AdminLogin
            onLoginSuccess={(token, admin) => {
              setAdminToken(token);
              setAdminUser(admin);
            }}
            setCurrentPage={setCurrentPage}
          />
        );
      default:
        return <NotFoundPage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white text-stone-900 flex flex-col font-sans selection:bg-sky-500 selection:text-white">
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        wishlistCount={favorites.length}
        openWishlist={() => setWishlistDrawerOpen(true)}
        adminUser={adminUser}
        onLogout={() => {
          localStorage.removeItem('aurelia_admin_token');
          setAdminToken(null);
          setAdminUser(null);
          setCurrentPage('home');
        }}
        settings={settings || defaultSettings}
      />

      <main className="flex-1">{renderPage()}</main>

      <Footer setCurrentPage={setCurrentPage} settings={settings || defaultSettings} />

      {/* Modals & Drawers */}
      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        property={selectedProperty}
      />

      <WishlistDrawer
        isOpen={wishlistDrawerOpen}
        onClose={() => setWishlistDrawerOpen(false)}
        favoriteProperties={favoriteProperties}
        onRemoveFavorite={handleToggleFavorite}
        onSelectProperty={handleSelectProperty}
      />
    </div>
  );
}
