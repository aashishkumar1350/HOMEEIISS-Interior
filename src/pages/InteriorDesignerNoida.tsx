import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import heroImage from '@/assets/hero-interior.jpg';

const InteriorDesignerNoida = () => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'HOMEEIISS - Interior Designer in Noida',
    image: 'https://lovable.dev/opengraph-image-p98pqg.png',
    '@id': 'https://example.com/interior-designer-in-noida',
    url: 'https://example.com/interior-designer-in-noida',
    telephone: ['+91-9971873193','+91-9220165612'],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'H - 140, Sector 63',
      addressLocality: 'Noida',
      postalCode: '201301',
      addressCountry: 'IN',
      addressRegion: 'UP'
    },
    areaServed: 'Noida, Greater Noida, Ghaziabad, Delhi NCR',
    sameAs: [
      'https://www.facebook.com/',
      'https://www.instagram.com/',
      'https://www.linkedin.com/'
    ],
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'], opens: '10:00', closes: '19:00' }],
    priceRange: '₹₹₹'
  };

  const pageTitle = 'Interior Designer in Noida | HOMEEIISS Interiors';
  const pageDescription = 'Top-rated interior designer in Noida for modular kitchens, luxury bedrooms, living rooms, and commercial interiors. Free site visit and 3D design.';
  const keywords = 'interior designer in noida, noida interior design, modular kitchen noida, bedroom interior noida, commercial interior noida, best interior designer noida, affordable interior noida, interior decorator noida';

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta name="keywords" content={keywords} />
        <link rel="canonical" href="https://example.com/interior-designer-in-noida" />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:type" content="website" />
        <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
      </Helmet>

      <section 
        className="relative h-[70vh] md:h-[75vh] flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.35)), url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40"></div>
        <div className="container mx-auto px-4 z-10 text-center text-white">
          <Badge className="mb-4 bg-gradient-hero border-0 text-primary-foreground">Interior Designer in Noida</Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Best Interior Designer in Noida</h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto">
            End-to-end interior design services in Noida: space planning, 3D designs, premium materials, and on-time execution.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-gradient-hero">
              <Link to="/contact">Book Free Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-white border-white/50 bg-white/10">
              <Link to="/portfolio">View Secvices</Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4 grid md:grid-cols-3 gap-6">
          {[
            { t: 'Modular Kitchen in Noida', d: 'U-shaped, L-shaped, island kitchens with soft-close hardware and quartz/granite tops.' },
            { t: 'Bedroom Interiors', d: 'Wardrobes, TV walls, study, false ceiling, and ambient lighting.' },
            { t: 'Living Room & Commercial', d: 'Luxury living spaces, retail, office, and restaurant interiors.' }
          ].map((item, i) => (
            <Card key={i} className="border-0 shadow-elegant bg-gradient-card">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold mb-2">{item.t}</h3>
                <p className="text-muted-foreground">{item.d}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us in Noida</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-8">Fixed timelines, warranty on fittings, transparent pricing, and expert site supervision.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-gradient-hero">
              <Link to="/contact">Get Quote</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <a href="tel:+919999999999">Call Now</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default InteriorDesignerNoida;


