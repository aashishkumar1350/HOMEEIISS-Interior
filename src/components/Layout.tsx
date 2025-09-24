import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import ChatBot from '@/components/ChatBot';
import Footer from '@/components/Footer';
import FloatingWhatsApp from '@/components/FloatingWhatsApp';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://www.ihomemaster.com';
  const canonicalUrl = `${origin}${location.pathname}${location.search}`;

  const organizationJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'Home Masters Interiors',
    url: origin,
    logo: `${origin}/lovable-uploads/bf786575-d534-4444-9637-8feb3c85fcfd.png`,
    sameAs: [
      'https://www.facebook.com/',
      'https://www.instagram.com/',
      'https://www.linkedin.com/'
      
    ]
  };

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Interior Designer in Noida | Home Masters Interiors</title>
        <meta name="description" content="Top interior designer in Noida for modular kitchens, bedrooms, living rooms and commercial spaces. Transparent pricing, 3D designs, and on-time delivery." />
        <meta name="keywords" content="interior designer in noida, modular kitchen noida, bedroom design, living room interior, commercial interior, home interiors, interior design firm noida" />
        <meta name="robots" content="index,follow" />
        <link rel="canonical" href={canonicalUrl} />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="Home Masters Interiors" />
        <meta property="og:title" content="Interior Designer in Noida | Home Masters Interiors" />
        <meta property="og:description" content="Premium home and commercial interiors in Noida. Get free consultation and detailed 3D designs." />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={`${origin}/lovable-uploads/bf786575-d534-4444-9637-8feb3c85fcfd.png`} />

        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Interior Designer in Noida | Home Masters Interiors" />
        <meta name="twitter:description" content="Premium home and commercial interiors in Noida. Get free consultation and detailed 3D designs." />
        <meta name="twitter:image" content={`${origin}/lovable-uploads/bf786575-d534-4444-9637-8feb3c85fcfd.png`} />

        {/* Organization JSON-LD */}
        <script type="application/ld+json">{JSON.stringify(organizationJsonLd)}</script>
      </Helmet>

      <Navbar />
      <main>{children}</main>
      <Footer />
      <ChatBot />
      <FloatingWhatsApp />
    </div>
  );
};

export default Layout;