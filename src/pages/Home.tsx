import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Award, Users, MessageCircle, Calculator, Sparkles, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from '@/components/ui/carousel';
import GetEstimation from '@/components/GetEstimation';
import ThreeSixtyIframe from '@/components/ThreeSixtyIframe';
import heroImage from '@/assets/hero-interior.jpg';
import kitchenUShape from '@/assets/kitchen-u-shape.jpg';
import kitchenLShape from '@/assets/kitchen-l-shape.jpg';
import bedroomLuxury from '@/assets/bedroom-luxury.jpg';

const Home = () => {//
  const featuredProjects = [
    {
      title: 'U-Shape Kitchen',
      description: 'Maximize space and functionality with our elegant U-shaped kitchen designs',
      image: kitchenUShape,
      link: 'https://images.unsplash.com/photo-1605774337664-7a846e9cdf17?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MjF8fGludGVyaW9yfGVufDB8fDB8fHww',
      badge: 'Popular'
    },
    {
      title: 'L-Shape Kitchen', 
      description: 'Perfect for open-plan living with seamless flow and modern aesthetics',
      image: kitchenLShape,
      link: 'https://media.istockphoto.com/id/2175973061/photo/modern-living-room-with-open-sliding-doors-to-patio-and-garden.webp?a=1&b=1&s=612x612&w=0&k=20&c=XAnRRDu3m4fqXJYA5QW0hjdzueKTB5BTwXBES1tVOps=',
      badge: 'Trending'
    },
    {
      title: 'Luxury Bedrooms',
      description: 'Create your personal sanctuary with sophisticated bedroom designs',
      image: bedroomLuxury,
      link: 'https://plus.unsplash.com/premium_photo-1675615667752-2ccda7042e7e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fGludGVyaW9yJTIwYmVkcm9vbUx1eHVyeXxlbnwwfHwwfHx8MA%3D%3D',
      badge: 'Premium'
    }
  ];
 
  const stats = [
    { number: '100+', label: 'Happy Clients' },
    { number: '1000+', label: 'Projects Completed' },
    { number: '15+', label: 'Years Experience' },
    { number: '30+', label: 'Design Awards' }
  ];

  const openWhatsApp = () => {
    const message = encodeURIComponent("Hi HOMEEIISS! I'm interested in your interior design services. Can you help me get started?");
    window.open(`https://wa.me/919971873193?text=${message}`, '_blank');
  };

  const [carouselApi, setCarouselApi] = React.useState<CarouselApi | null>(null);
  const [isHovered, setIsHovered] = React.useState(false);

  // Additional hero slide images from external sources
  const heroSlides = [
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1470&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1616486338815-3bb275d982c8?q=80&w=1470&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1470&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1616486338815-3bb275d982c8?q=80&w=1470&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1470&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1616486338815-3bb275d982c8?q=80&w=1470&auto=format&fit=crop',
    heroImage,
    kitchenUShape,
    kitchenLShape,
    bedroomLuxury,
  ];

  React.useEffect(() => {
    if (!carouselApi || isHovered) return;
    const intervalId = setInterval(() => {
      if (carouselApi && !isHovered) {
        carouselApi.scrollNext();
      }
    }, 3000); // Faster auto-swipe (3 seconds)
    return () => clearInterval(intervalId);
  }, [carouselApi, isHovered]);

  return (
    <div className="min-h-screen">
      <Helmet>
        <title>Best Interior Designer in Noida, Delhi NCR | HOMEEIISS Interiors</title>
        <meta name="description" content="Top interior designer in Noida, Delhi NCR. Expert in modular kitchens, bedroom design, living room interiors, bathroom design, kids room, balcony design. Free consultation & 3D visualization. Call +91-9971873193" />
        <meta name="keywords" content="interior designer noida, interior designer delhi ncr, modular kitchen noida, bedroom design noida, living room design noida, bathroom design noida, kids room design noida, balcony design noida, walk in closet noida, wall design noida, L shape kitchen noida, U shape kitchen noida, parallel kitchen noida, straight kitchen noida, interior design gurgaon, interior design faridabad, interior design ghaziabad, home interior noida, office interior noida, commercial interior noida, 3D design noida, free consultation noida" />
        <meta name="robots" content="index, follow" />
        <meta name="author" content="HOMEEIISS Interiors" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="canonical" href="https://HOMEEIISS.com/" />
        
        {/* Open Graph Tags */}
        <meta property="og:title" content="Best Interior Designer in Noida, Delhi NCR | HOMEEIISS Interiors" />
        <meta property="og:description" content="Top interior designer in Noida, Delhi NCR. Expert in modular kitchens, bedroom design, living room interiors, bathroom design, kids room, balcony design. Free consultation & 3D visualization." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://HOMEEIISS.com/" />
        <meta property="og:image" content="https://HOMEEIISS.com/og-image.jpg" />
        <meta property="og:site_name" content="HOMEEIISS Interiors" />
        <meta property="og:locale" content="en_IN" />
        
        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Best Interior Designer in Noida, Delhi NCR | HOMEEIISS Interiors" />
        <meta name="twitter:description" content="Top interior designer in Noida, Delhi NCR. Expert in modular kitchens, bedroom design, living room interiors, bathroom design, kids room, balcony design." />
        <meta name="twitter:image" content="https://HOMEEIISS.com/twitter-image.jpg" />
        
        {/* Local Business Schema */}
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'LocalBusiness',
          name: 'HOMEEIISS Interiors',
          alternateName: 'HOMEEIISS',
          url: 'https://HOMEEIISS.com',
          telephone: ['+91-9971873193', '+91-9220165612'],
          address: { 
            '@type': 'PostalAddress', 
            streetAddress: 'H - 140, Sector 63', 
            addressLocality: 'Noida', 
            addressRegion: 'Uttar Pradesh', 
            postalCode: '201301', 
            addressCountry: 'IN' 
          },

          
          email: 'interiors@HOMEEIISS.com',
          description: 'Leading interior designer in Noida, Delhi NCR specializing in modular kitchens, bedroom design, living room interiors, bathroom design, kids room, balcony design, walk-in closet, wall design, L-shape kitchen, U-shape kitchen, parallel kitchen, straight kitchen. Free consultation and 3D visualization.',
          serviceArea: {
            '@type': 'GeoCircle',
            geoMidpoint: {
              '@type': 'GeoCoordinates',
              latitude: 28.5355,
              longitude: 77.3910
            },
            geoRadius: '50000'
          },
          areaServed: ['Noida', 'Delhi', 'Gurgaon', 'Faridabad', 'Ghaziabad', 'Greater Noida', 'Delhi NCR'],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'Interior Design Services',
            itemListElement: [
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Modular Kitchen Design',
                  description: 'L-shape, U-shape, parallel, straight kitchen designs'
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Bedroom Design',
                  description: 'Master bedroom, kids room, girls room, boys room design'
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Living Room Design',
                  description: 'Modern living room interior design'
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Bathroom Design',
                  description: 'Master bathroom, guest bathroom, powder room design'
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Balcony Design',
                  description: 'Outdoor living balcony design'
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Walk-in Closet Design',
                  description: 'Luxury walk-in closet organization'
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: 'Wall Design',
                  description: 'Accent wall, wall paneling, textured wall design'
                }
              },
              {
                '@type': 'Offer',
                itemOffered: {
                  '@type': 'Service',
                  name: '3D Visualization',
                  description: 'Photorealistic 3D renders and virtual walkthroughs'
                }
              }
            ]
          },
          openingHours: 'Mo-Sa 09:00-18:00',
          priceRange: '₹₹₹',
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: '4.9',
            reviewCount: '500'
          },
          sameAs: [
            'https://www.facebook.com/HOMEEIISS',
            'https://www.instagram.com/HOMEEIISS',
            'https://www.linkedin.com/company/HOMEEIISS'
          ]
        })}</script>
        
        {/* FAQ Schema */}
        <script type="application/ld+json">{JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What are the best interior design services in Noida?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'HOMEEIISS Interiors offers comprehensive interior design services in Noida including modular kitchen design (L-shape, U-shape, parallel, straight), bedroom design, living room design, bathroom design, kids room design, balcony design, walk-in closet design, wall design, and 3D visualization.'
              }
            },
            {
              '@type': 'Question',
              name: 'How much does interior design cost in Noida?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Interior design costs in Noida vary based on project scope. Kitchen design starts from bedroom design from living room from bathroom from. We provide free consul tation and detailed cost estimates.'
              }
            },
            {
              '@type': 'Question',
              name: 'Do you provide 3D design visualization in Noida?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Yes, HOMEEIISS Interiors provides photorealistic 3D visualization and virtual walkthroughs for all interior design projects in Noida and Delhi NCR. This helps clients visualize their space before construction begins.'
              }
            },
            {
              '@type': 'Question',
              name: 'What areas do you serve in Delhi NCR?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'We serve all areas in Delhi NCR including Noida, Delhi, Gurgaon, Faridabad, Ghaziabad, Greater Noida, and surrounding areas. Our team provides interior design services across the entire NCR region.'
              }
            }
          ]
        })}</script>
      </Helmet>
      {/* Hero Section with Carousel */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
        <div className="absolute inset-0">
          <Carousel 
            className="h-full touch-pan-y cursor-grab active:cursor-grabbing" 
            opts={{ loop: true, dragFree: false }} 
            setApi={setCarouselApi}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <CarouselContent className="h-full">
              {heroSlides.map((img, i) => (
                <CarouselItem key={i} className="h-full">
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url(${img})` }}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-4 top-1/2 -translate-y-1/2 bg-white/20 border-white/30 text-white hover:bg-white/40" />
            <CarouselNext className="right-4 top-1/2 -translate-y-1/2 bg-white/20 border-white/30 text-white hover:bg-white/40" />
          </Carousel>
        </div>
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-32 h-32 bg-warm-gold/20 rounded-full animate-float blur-xl"></div>
          <div className="absolute bottom-32 right-32 w-40 h-40 bg-luxury-bronze/20 rounded-full animate-bounce-slow blur-xl"></div>
          <div className="absolute top-1/2 left-10 w-24 h-24 bg-accent/20 rounded-full animate-pulse blur-xl"></div>
          <div className="absolute top-1/4 right-1/4 w-20 h-20 bg-warm-gold/15 rounded-full animate-float blur-lg" style={{ animationDelay: '1s' }}></div>
          <div className="absolute bottom-1/4 left-1/3 w-28 h-28 bg-luxury-bronze/15 rounded-full animate-bounce-slow blur-lg" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-3/4 right-1/3 w-16 h-16 bg-accent/25 rounded-full animate-pulse blur-lg" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute top-1/6 right-1/6 w-12 h-12 bg-warm-gold/30 rounded-full animate-float blur-md" style={{ animationDelay: '3s' }}></div>
          <div className="absolute bottom-1/6 left-1/6 w-18 h-18 bg-luxury-bronze/25 rounded-full animate-bounce-slow blur-md" style={{ animationDelay: '1.5s' }}></div>
        </div>

        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/40"></div>
        
        <div className="container mx-auto px-4 z-10 text-center text-white relative">
          {/* Floating Elements */}
          <div className="absolute -top-20 left-1/4 w-16 h-16 bg-warm-gold/30 rounded-full animate-float"></div>
          <div className="absolute -top-10 right-1/3 w-12 h-12 bg-luxury-bronze/40 rounded-full animate-bounce-slow"></div>
          
          <Badge className="mb-6 bg-gradient-hero border-0 text-primary-foreground shadow-glow animate-fade-in hover:scale-110 transition-luxury">
            <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
            ✨ Interior Design Excellence Since 2008
          </Badge>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight animate-scale-in">
            Transform Your
            <span className="block bg-gradient-to-r from-warm-gold via-luxury-bronze to-warm-gold bg-clip-text text-transparent animate-glow">
              Dream Space
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in">
            Experience luxury interior design with our expert team. From kitchens to complete home makeovers, 
            we create spaces that inspire and delight.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-scale-in">
            <Button 
              size="lg"
              className="bg-gradient-hero hover:shadow-glow transition-luxury text-lg px-8 py-6 rounded-xl group hover:scale-105"
              asChild
            >
              <Link to="/portfolio" className="flex items-center space-x-2">
                <span>View Portfolio</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-smooth" />
              </Link>
            </Button>


          </div>

          {/* Interactive Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto animate-fade-in">
            {[
              { number: '500+', label: 'Happy Clients', icon: '😊' },
              { number: '1000+', label: 'Projects Done', icon: '🏠' },
              { number: '15+', label: 'Years Exp.', icon: '⭐' },
              { number: '50+', label: 'Awards Won', icon: '🏆' }
            ].map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 hover:bg-white/20 transition-luxury group hover:scale-105">
                <div className="text-2xl mb-1 group-hover:animate-bounce">{stat.icon}</div>
                <div className="text-2xl md:text-3xl font-bold mb-1">{stat.number}</div>
                <div className="text-sm opacity-90">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Floating Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center hover:border-warm-gold transition-luxury cursor-pointer group"
               onClick={() => document.getElementById('featured-projects-section')?.scrollIntoView({ behavior: 'smooth' })}>
            <div className="w-1 h-3 bg-white/70 rounded-full mt-2 animate-pulse group-hover:bg-warm-gold transition-luxury"></div>
          </div>
        </div>

        {/* Hero Right Form Panel */}
        <div className="hidden md:block absolute top-24 right-6 z-10">
  <Card className="w-[380px] bg-gradient-to-br from-white/95 via-cream/90 to-warm-gold/10 backdrop-blur-md text-foreground shadow-luxury border border-warm-gold/20 animate-fade-in hover:shadow-glow transition-luxury">
    <CardContent className="p-6">
      <h3 className="text-xl font-semibold mb-4">Meet a designer</h3>
      <form
        className="space-y-3"
        onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
          e.preventDefault();
          console.log('Form submitted!'); // Debug log
          
          const form = e.currentTarget as HTMLFormElement;
          const data = new FormData(form);
          const payload = Object.fromEntries(data.entries()) as Record<string, FormDataEntryValue>;

          const name = String(payload.name || '');
          const email = String(payload.email || '');
          const phone = String(payload.phone || '');
          const pincode = String(payload.pincode || '');
          const updatesOnWhatsapp = String(payload.whatsapp || '') === 'on' ? 'Yes' : 'No';

          console.log('Form data:', { name, email, phone, pincode, updatesOnWhatsapp }); // Debug log

          const message = `
🏠 *Meet Interior Designer - New Inquiry*

👤 *Client Details:*
• Name: ${name}
• Email: ${email}
• Phone: ${phone}
• Location: ${pincode}

📱 *Preferences:*
• WhatsApp Updates: ${updatesOnWhatsapp}

💬 *Message:* Hi! I'm interested in discussing my interior design project. Please connect with me to schedule a consultation.

---
*Sent via Website Hero Section*
          `.trim();

          const encodedMessage = encodeURIComponent(message);
          const whatsappNumber = '919971873193';

          console.log('Opening WhatsApp with:', whatsappNumber); // Debug log
          console.log('Message:', message); // Debug log

          window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');

          form.reset();
        }}
      >
        <Input name="name" placeholder="Enter your name" required />
        <Input name="email" type="email" placeholder="Enter your email" required />
        <div className="space-y-2">
          <Input name="phone" placeholder="Enter your mobile number" required />
          <label className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Send me updates on WhatsApp</span>
            <Switch name="whatsapp" />
          </label>
        </div>
        <Input name="pincode" placeholder="Enter your current residence pincode" />

        
        {/* Test Button */}
        <Button 
          type="button"
          onClick={() => {
            const testMessage = `🏠 * Meet Interior Designer*

👤 *Client Details:*
• Name: Test User
• Email: test@example.com
• Phone: 9876543210
• Location: 110001

📱 *Preferences:*
• WhatsApp Updates: Yes

💬 *Message:* Hi! This is a test message to verify WhatsApp integration.

---
*Sent via Website Hero Section*`;

            const encodedMessage = encodeURIComponent(testMessage);
            const whatsappNumber = '919971873193';
            
            console.log('Test button clicked!');
            console.log('Opening WhatsApp with:', whatsappNumber);
            
            window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
          }}
          className="w-full bg-green-600 text-white hover:bg-green-700 transition-luxury mt-2"
        >
          Test WhatsApp (Click to verify)
        </Button>
        <p className="text-[11px] text-muted-foreground leading-snug">
          By submitting, you agree to our privacy policy and terms of use, allowing us to use your
          information as outlined.
        </p>
      </form>
    </CardContent>
  </Card>
</div>
      </section>

      {/* Featured Projects Preview */}
      <section id="featured-projects-section" className="py-20 bg-background relative overflow-hidden">
        {/* Background Bubbles */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-16 h-16 bg-warm-gold/10 rounded-full animate-float blur-lg"></div>
          <div className="absolute top-1/3 right-20 w-24 h-24 bg-luxury-bronze/10 rounded-full animate-bounce-slow blur-lg"></div>
          <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-accent/10 rounded-full animate-pulse blur-lg"></div>
          <div className="absolute top-2/3 right-1/3 w-12 h-12 bg-warm-gold/15 rounded-full animate-float blur-md" style={{ animationDelay: '2s' }}></div>
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gradient-accent border-0 animate-fade-in">Featured Projects</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-scale-in">
              Featured Design Solutions
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in">
              Discover our most popular interior design projects crafted with precision and passion
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <Card 
                key={index} 
                className="group overflow-hidden border-0 shadow-elegant hover:shadow-luxury transition-luxury bg-gradient-card animate-fade-in hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-64 object-cover transition-luxury group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-gradient-hero border-0 text-primary-foreground shadow-glow animate-pulse">
                      {project.badge}
                    </Badge>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-luxury"></div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-luxury">
                    <Button variant="outline" className="bg-white/90 text-foreground border-0 hover:bg-white">
                      <Play className="w-4 h-4 mr-2" />
                      View Gallery
                    </Button>
                  </div>
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-2xl font-bold text-card-foreground mb-3 group-hover:text-warm-gold transition-smooth">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <Button 
                    variant="outline"
                    className="w-full group-hover:bg-gradient-hero group-hover:text-primary-foreground group-hover:border-transparent transition-luxury"
                    asChild
                  >
                    <a href={project.link} target="_blank" rel="noreferrer">
                      Learn More
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-smooth" />
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Gallery Section */}
      <section className="py-20 bg-gradient-to-br from-muted/30 to-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gradient-accent border-0">Our Portfolio</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Stunning Interior Designs
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our latest projects showcasing creativity, functionality, and exceptional craftsmanship
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
            {/* Kitchen Designs */}
            <div className="group cursor-pointer">
              <img src={kitchenUShape} alt="U-Shape Kitchen Design" className="w-full h-48 object-cover rounded-lg shadow-elegant group-hover:shadow-luxury transition-luxury group-hover:scale-105" />
              <div className="mt-2 text-center">
                <span className="text-sm font-medium text-card-foreground">U-Shape Kitchen</span>
              </div>
            </div>
            <div className="group cursor-pointer">
              <img src={kitchenLShape} alt="L-Shape Kitchen Design" className="w-full h-48 object-cover rounded-lg shadow-elegant group-hover:shadow-luxury transition-luxury group-hover:scale-105" />
              <div className="mt-2 text-center">
                <span className="text-sm font-medium text-card-foreground">L-Shape Kitchen</span>
              </div>
            </div>
            <div className="group cursor-pointer">
              <img src={bedroomLuxury} alt="Luxury Bedroom Design" className="w-full h-48 object-cover rounded-lg shadow-elegant group-hover:shadow-luxury transition-luxury group-hover:scale-105" />
              <div className="mt-2 text-center">
                <span className="text-sm font-medium text-card-foreground">Luxury Bedroom</span>
              </div>
            </div>
            <div className="group cursor-pointer">
              <img src={heroImage} alt="Modern Living Room" className="w-full h-48 object-cover rounded-lg shadow-elegant group-hover:shadow-luxury transition-luxury group-hover:scale-105" />
              <div className="mt-2 text-center">
                <span className="text-sm font-medium text-card-foreground">Modern Living Room</span>
              </div>
            </div>
            
            {/* Additional Portfolio Images */}
            <div className="group cursor-pointer">
              <img src="https://i.pinimg.com/736x/04/d7/dc/04d7dc5699a588d29f8189a23f960054.jpg" />
              <div className="mt-2 text-center">
                <span className="text-sm font-medium text-card-foreground">Modern Bathroom</span>
              </div>
            </div>
            <div className="group cursor-pointer">
              <img src="https://i.pinimg.com/1200x/92/f1/62/92f162ceb40ff17685bebb2b879091e3.jpg" />
              <div className="mt-2 text-center">
                <span className="text-sm font-medium text-card-foreground">Kids Room</span>
              </div>
            </div>
            <div className="group cursor-pointer">
              <img src="https://i.pinimg.com/736x/8d/21/95/8d2195a08381ad9a9819747eeaf73d40.jpg" alt="Dining Area Design" className="w-full h-48 object-cover rounded-lg shadow-elegant group-hover:shadow-luxury transition-luxury group-hover:scale-105" />
              <div className="mt-2 text-center">
                <span className="text-sm font-medium text-card-foreground">Dining Area</span>
              </div>
            </div>
            <div className="group cursor-pointer">
              <img src="https://i.pinimg.com/1200x/58/2a/8a/582a8a33bdbb76e54a7a8e25fd7b2c89.jpg" alt="Balcony Design" className="w-full h-48 object-cover rounded-lg shadow-elegant group-hover:shadow-luxury transition-luxury group-hover:scale-105" />
              <div className="mt-2 text-center">
                <span className="text-sm font-medium text-card-foreground">Balcony Design</span>
              </div>
            </div>
          </div>

          <div className="text-center">
            <Button
              size="lg"
              className="bg-gradient-hero hover:shadow-glow transition-luxury text-lg px-8 py-6 rounded-xl"
              asChild
            >
              <Link to="/portfolio">
                View Complete Portfolio
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Get Estimation Section */}
      <div id="estimation-section">
        <GetEstimation />
      </div>

      {/* 360 Virtual Tour */}
      <ThreeSixtyIframe />

      {/* Why Choose Us */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gradient-accent border-0">Why Choose Us</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Design. Quality. On Time.</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Trusted interior designers in Noida delivering transparent pricing, premium materials, and guaranteed timelines.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[ 
              { title: 'Transparent Pricing', desc: 'Itemized BOQs with no hidden costs.' },
              { title: 'Warranty Support', desc: 'Assured warranty on hardware and finishes.' },
              { title: 'Project Management', desc: 'Dedicated supervisor and regular updates.' },
              { title: '3D Visualization', desc: 'Photorealistic renders before execution.' }
            ].map((f, i) => (
              <Card key={i} className="border-0 shadow-elegant bg-gradient-card">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{f.title}</h3>
                  <p className="text-muted-foreground">{f.desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

     

      {/* Brands We Work With */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-gradient-accent border-0">Trusted Partners</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Brands We Work With
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We partner with leading brands to bring you the best materials and finishes
            </p>
          </div>

          <div className="relative">
            <Carousel 
              className="w-full" 
              opts={{ 
                loop: true, 
                dragFree: false,
                align: "start",
                slidesToScroll: 1
              }}
            >
              <CarouselContent className="-ml-2 md:-ml-4">
                {[
                  { name: "Asian Paints", logo: "//images.seeklogo.com/logo-png/31/2/asian-paints-logo-png_seeklogo-315813.png", category: "Paints & Coatings" },
                  { name: "APF", logo: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxEHBhUIExITFhIWFhsWGBYYGBkWHBseHhoWHh4ZHxoYHTQhGBoxHxgfIjEiJTUrLzAwFyszODMsNygtLisBCgoKDg0OGxAQGy8lICMvNS0rNy0tLy8tLS0tLS0tLS8tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIAOAA4AMBEQACEQEDEQH/xAAcAAEAAgMBAQEAAAAAAAAAAAAABAUDBgcCCAH/xABGEAACAQIDBAcCCAsIAwAAAAAAAQIDEQQFIQYSMUEHEyJRYXGRFIEjMnKSobHR0hUXUlRic4KTsrPBFjQ1QlNjosIkNkP/xAAaAQEAAwEBAQAAAAAAAAAAAAAAAgMEBQEG/8QAMREBAAIBAwEGBAUEAwAAAAAAAAECAwQREjEFExQhQVEVMjNxIjRSYYEjkaGxQsHh/9oADAMBAAIRAxEAPwDTj559uAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAutktnp7SZt7Gm4wScpztfdXLTm29PXuL8OHvJ2ZNZqo09N/VvT6JIW0xc/wB2vvGvwVfdy/jFv0w8S6I420xj/dL7554GPd78Yt+n/KLiuiWrCk5U8XCUuUZUnBP9pTdvQ8nQ+XlKde2I3/FX/LQ80y2tlOMeErQcJrk+a701o14ox3xzWdpdfDmpljlWUQrWAAAAAAAAAAAAAAAAAAAAAAAAAA6x0NYmi8vrYZK1ZTUpP8qNrRt4J3VvG/M6mimOMvnu1q37yJ9G6bTYuvl+TVMZQjGdSC3tySbTS+Nbdd72u15GrJM1rvDnYK1veK2naJcy/Gvi/wDRw/8Az+8YfGW9na+D4/1S2vY7b+nn+JWBqQ6qu/iq94ztfRO2krK9n6svw6mt/L1YNX2ffBHKPOFjtxs7HaDJnTSXXQTlTlzv+T5O1vR8izNj51n3U6PUThyRPp6uCHGmNn1kTvARegAAAAAAAAAAAAAAAAAAAAAAABbbLZy8gzynj9d1Pdmlzg/jL+q8YovwZOFolm1mCM2Oa+vo+hoVFXoqomnFq6fFNPmdnyl8lMcZ2cE27yL8AbQSoRVqU/hKfk+Mfc9PKxydRi4WfUaDUd9i8+sKGjXlha0cTF2lBqcX4p3X0oppMxMS15Kxak1l9N0Z9ZRjU70n6o7kecPjLRtOz502noLC7R4iiuCrTt75N/1OJmja8vrtJabYazPsrCpoAAAAAAAAAAAAAAAAAAAAAAB6A2eg2HYeiXPfbcqeUyfbo/F8ab4ej08rHV0uXlXjPo+a7T0/DJzjpKz6SMh/DWz7nFXrUr1Id7X+aPvX0pE9Rj50U6DUd1ljfpPVxXK8vnm2PhgaablUe7pyXOXkld+45lKcrbQ+kz5Yx0m0vpSmlCmorglY7XSHx8zvO75x2gxSx2fV8UuE6s2vLedn6HFyzveZfX6anDDWP2V5SvAAAAAAAAAAAAAAAAAAAAAALTZnKnnee0sv1tKXaa5RWsn4aK3my7DTnbZm1ebucU2dUXRZgLfHxHz4/cOj4TG4XxTP7x/Z+/irwH5eI+fH7g8JjefFNR7x/ZOyTYHC5JmUcfSnX34pqzlFppqzTW7qufmkTpp60neFWbW5c1eN+jat3SxeyKrKtncLk9adajSjCU23KWrbu27XfCP6K08CFcdazvELcmfJk8rSoukTaiOS5W8JCX/kVU1FJ6xT0c33acO9+TKdRlitdo6tOg0k5r7z0hxDgrHI3fUh4AAAAAAAAAAAAAAAAAAAAAAHUuhvJ7U6ucyXxvgqfkneb8r2X7LOno8flNnB7WzbzGOPTq3Da7aWnsxgY4mUXNykoxgmk3o23d8kkacuWMcby52m01s9uNWqfjcpfmtX58fsKPG09m74Rk/VB+Nyl+a1Pnx+weNp7PfhGT3hsGyG2tLaavOgoSpzglJRk095Xs2rdztf5SLcOeuSdoZNVor6fabdJWm0yxDyOr7NLdrqN4aJ3a1aSel2rpeLLcm/GdlGDh3kc+j54r4iWKrPETlKUpO7lJ3b82zh2tMz5vsMda1javRjIJAAAAAAAAAAAAAAAAAAAAAAGbB4WeNxcMLBXnOSjFeLdvQnSs2nZDJeMdZtPo+jMmy+GU5ZTwEPi04qPn3vzbu/edukRWsQ+Oy5JyXm0+rkPSrm34Q2k9kT7NCO5+1Kzk/4V+yc7V5N7bez6DsrDxxc59WlmOXUDwWGz+ayyTOKeYx/yPVflReko+n02LsOThbdRqcMZsc1l9E4TERxmFjiYO8JpSi+9NXTO1ExMbvkLVmszEuJ9JeRfgfaB14q1KvecfCWm/H1d/2vA5Wqx8bb+76Ts3Ud5j4z1hqRkdIAAAAAAAAAAAAAAAAAAAAAA6F0Q5L7Tmc83kuzS7EPlyWr90X/AMzoaPHvPKXG7Wz7RGOP5dPzvMY5RlNTHy4U4OVu98l73Ze83XnjWZlxMVJyXisPnGtVlXrSrSd5yblJ97bu36s4l53nd9ljpFKxWHggkAD2B1fohz7rsLLJJvWnedPxi32o+5u/lLwOno8u8cZfPdq6fjfvI9eraNt8i/D+QTwyXwse3Tf6S5e9Xj7zRmx86bMWkz9zlizgDVtGrPuehxZjZ9bWYmN4CL0AAAAAAAAAAAAAej1KDhxTV1dXVrrv14o9msx1eRaLdJIQdSe4k23ySu/RCK79CbRWN5e6mHnShvyhOK73FperR73dvZCMtJ6TH92IjssfqV3ZcREbm8R1ZvY6v+lU+ZL7Cfd29lffY/1QmYfN8ZldL2aFavSjx3FKUFrzsT55KeXRTOnwZp5TES8YzPMXjqDoVcRWnB2bjKba0d1o/EjOa8+UylTS4qTyrXaVeVtIePAABMyp11jovD9Z12u71d97g723deBbj5b/AIeqnPGPj/U22TP7UY/87xH7yX2k+/ye6qNFp5jfjCqq1ZVqrqybcpNtt8W3q2/Epmd+rVWsVjaHgi9AAAAAAAAAAAAAn5DlrzjOaWXL/wCk0m+6PGT+amW4q8rbKNTljFjtZuG2daltBks8dSSXsdZ0bLnSlZRl5by095szTF6bx6OXouWDLEX/AOUbqTo4125w3yp/yapRpfqNvaP5aWbFbcZjhczqWxLcY1JrclGDi0pPR9m9rLz8Sds9+WyumgwWxRO207eh0iYOnh82pYmnBU+voQrSprRRk7305cPW75kNVWImJ9zs3Ja1JrPpKiyP/HMP+vpfzIlWL54bNT9K32ltm2m1eOwO1NfC08TOFOMkoxSjZLci+cb8Was+a9bzES5+j0eC+GLWrvKgwscTthn1PDTrb1WacVOfBKMZTt2V4P1M8cst9pa793pcc2rHkqK1Pqasqb4xbXo7Fc12nZqrblWLJ2fZRPI5whOUZb9KNZbt+Er6O646E74uMxE+qjBqK5omYjpK4r7FzwOJlDEYihRpxaSqybtNuKlaEbXlZPV8EW+G2+admaO0ItH4KzM+3siZdstWzWlWq0JU5xo1FBu+7vJtrrFfRQSW878u8jXBy329FmTW1xcYvExv5/8AiZR2NWMTpYfG4atWSb6qLabtx3ZPSX1E/DRPy2iVXxCa/PSYj3QtjsPia+fxo4aqqNfdnaUloklqmmn3c0Qw1tz2hdrL4+65WjeE/o9ySnnOc9dVnScY7zdKcrzm93427zinJNvvRPBi5Wndn1upmmOIrHVVZhkkcH1cIYvDV3OSj8FNzte2r04akL4YidondoxaqbxMzSY2j1R88yuWS5tUy2coylTaTcb2d4xlpfXhIrvj4W2ldgzRlxxeIesRlE6GRUs3co7lWcoRWu8nHeu3pa3ZPZx7Vi/ujTURbLOPbosMNslWrYKlj3UpQoVISnKpNtRppSUe1prJt6JcSyunmYiZU219YtNOMzMeUbeqJPJHXzqOWYapDEOdt2cE4x53vvcLJXbITi3txr5pxqtsc5MkTVarYzrpvC0cbhauISfwMW021xUZPST9C3w0elo3UfEJj8VqTFfdq04OnNwaaabTT4prRrzMto28nRraLRvDyRegAAAAHsDddhIUssy3EZ7Wm6cWvZqc1FykpSV5SUebSt9JtwRFKzezk6+1sl64qRv6ym7JU8soYueWwxdWaxVPqHCdFwTv8V73JrW3yizF3cTMRPVTqvEzEXtWI4/up9hcLPA9ItHBz0nCpVg/NUqyv5faU4K8cuzXrMkZNJNo/Z6xWfYLCZlUnDK6bqKpLtVMRVqq6k9erlG3HWxK2WlZ8q+aGPS5r443yeUx7KDN80q5xmEsdVlvTl7kkuEUuSM2TJN53lvw4K4acamR/wCOYf8AX0v5kTzF88PNT9K32luO2G0NPB7UV8O8BgqjjJLfqU25S7EXdu+r1t7jbmzRF5jjDl6PSWvii3OYQtiMYsf0h4euqVOknvrcprdirUamtirFaLZYmI2W6zF3elmN5n7tVzD++1H+nP8AiZRf5pdDF9OPtDZek9buLw6fLBU/+5o1Pz1YOzvOl/uzdK9WU9qlTb0jRgoruvvN/T9RHVz+KI/ZLsuv9OZ/dj2eqOj0f5jJc3Rj7pTUWvRsljnbDZHVV5arHCDsC7baYV/7j/gmV6f6kL+0fy9l1sQrdJtRf7mJ+uZbi+tLLq/ydf4Q+ir/ANpX6ip9UTzT/UlLX/Qr94avlP8AfKPy4fxIoj5/5dDN9K32X3SPrtxiflU/5NIs1P1Gbs78vX+f9pOaq3Rngn34ir9dQlk+jVVg/OX+zJtPWkthMto37LVWTXe4tJP0k/UZZ2xVhHSxHiskvfRooRnjK83JbuFlrC2+ot9pxvpvaIlpIjz3O1N/wRHuwZbVyfLsdTxsKuYb1OUZq8aNtHe2nLkKzhi2+8mWNZkpwmsbKXaXG08yz+tjaaap1J7yTVnqle6T77mfNaLXmYbdLjtjxRW3WFYUtAAAAAB7Ei5zXOY4rJcNlVODjCipOV2nv1JO7npw4u3yi7Jli1YrHoyYNPNctslp85/0qKdR0qiqRdpRaafc07p+pXFtp3abVi0bS2mW1dN7aU9o1Rkml8JC67UurnDeT5KzXHuNPf17yL7Of4K/cTimfs1nFVevxU61rb0pSt5tv+pmtbeZlvx141ivsxEE2fL8R7JmFPEtXUKkJ2792SdvoJ0txndDLSb0mvul7R5ks4zyrmKi4qpJPderXZiuXkTy5ItaZhXpsU4scUn0YsmzKeT5rTzGCTlTlvJPg9GmvC6bXvI47zS3KEs+KMtJpPqvcVm2VVcS8csHXdWT3nSlUiqO83d3a7Tjflw5cDROXFvy282Kun1UV4c42+3mr9r8+/tJioYlw3JKjGnLuclvNtLkteBXlzRe0Tsu0mmnDWazO+5tdncdoM5ePjBwW5GNm032U9dCObJF53T0eCcFOMvOAzmOF2axOUuDcq8qbUrq0dySlqufA9jJEY5r7o5NPNs1cm/Rg2ezJZRndLMXFyVOW9urRvRrn5kcV4pbdZqsU5sU0hPyLaGOV7VyzpwlKMpVZbiaT7bk+Phcspmit5spzaW18EYonpsh7MZxLIM4hmCjvbqalHheLVmr8nz9xDHl425J6jTd7i4bvec4jBT3Z4SniKUt676yUWl3KNnfjzfcSyXx9aQjgxZoia5ZiYXGP2gy/O6qxuKw2I9o3UpujOKhOysm97WOi5a+Lsi2c2K/naPNRTS6jFHHHaNv3Q9oNpo5vkdHLI0FSjRm3FKW8lGzSjd6uWt23xZXkzxasViOizTaS2LLN5tvui5tnUcfkeEy5QaeHU05Nq0t5xendwI3yxakV9lmHTzTNe8z1R8gzipkWZLHU7NpNSi+EovjF+H9URx5OE7rNRgrmrxlbSx2Tzn13smLTevVRqR6vyUr7yRfzwT57Mvc6uI2i8f9tdxM41MRKcIbkW24wu5bqvorvV2WlzLaYmfJvpExERad5YiKQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//2Q==", category: "Furniture" },
                  { name: "JD", logo: "data:image/png;base64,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", category: "Interior Solutions" },
                 
                  { name: "Hafele", logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAACUCAMAAAAj+tKkAAAAbFBMVEX////MIinIAADlpqbLExzJFhjLDhjfi43MICfZcHPJAA7im5vMKiv89fXps7PRSEnVZmbLGCHXaWzvycnx0NH67e335ebUVVndg4ThkpTrvb3koaHRT0/nrKvOPD3PRETUXl7NLDLaenn02NldMZyKAAAC90lEQVR4nO2X65qqIBhG0YyIMoc8dDBLp/u/x+HgAdC0npm9f73rR8HnJ6wIEAkBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAP6JaKcq4qxcmcNWBgyrGXdIqJSSuJFedmZarEeXT3ONxIEXZXna4TuRWnuA61BRdPaO6XivB+CZLUUGeJicUMSm4/L7pzE04wY7cJ6IPkppC6XZeT+SuPcE9C4KAiUFQB6KjFjyxgDUFOUaBhp5JIS+L2gjSYARfkYSNouImBVUhXLmdf4lRLtsvCQa2oGCiyVPe9snYs5AfriCzCXtBO7ok6DTxkWDN13Sf31UzQn3QuhDrNbcFZd1C/oeJadCO8nlBJ5c2HwgaKtV2dNmo/zm8DndqQXHy2jOCdOdFZwSjs9/EZ4L5Q7USxrnqgiWD+Kzg5QPB73cE815w7wnuuGpZjshO9cGHofm/gpedoTx7I1gIWZcrRQ6lmovWWGtBdt+cB9SeqQVFXe56ynxWkN3s3IJ47M2io7yF6voguOX9uK2UET06ggHjtCf86gQDwXvC5jkraOdykb0Q9OgFM+XHHroW31R7vFsn430w2vaC9s52XxC0c5tXgq9GcKvX7sFUdC9RHTsjGA3w4zCCQ5QujaDVBGXTgkxsLi3fzhy86qUbZakme6hrYWUJsmY7cLx0giyxwt/F/By827ne03q8ip+NLdiYn9g9J5mpxYPgX+yDb63i6X3wEE5NUH5eFvzzbWZSsLhPriDG0kXBFyPonaV+K6j36MA9DelH8teSoDhtbHatYFS7UTMHk4uT/L5goeYc42lu8TQPvsOCYCCoBU9aQScso+0qtnOpeF9Q79F0Gzv5K7N24wVBd050pxkHeevvzoOZHn+RuvnxvZtj7wuK3wj6R/6Ut0f++KQLRy9fbo2ajJz1d+Jfnz3ye9F3jvwHw/DSZOopySv1XY0e3uaOKiOZLlxHl2demvzoOy9NAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+DN+AGUZPmzOJAttAAAAAElFTkSuQmCC", category: "Hardware" },
                  { name: "Blum", logo: "data:image/png;base64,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", category: "Kitchen Hardware" },
                  { name: "Hettich", logo: "data:image/png;base64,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", category: "Furniture Hardware" },
                  { name: "Plycraft", logo: "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAkGBxAHBhITERMQFRUSFxIZGBYTERISERYSGBUWFxcVFhUYKCkgGB0nJxYWITEhJTU3Li4vFx8zODMtQygtLjcBCgoKDg0OGxAQGi0lICQrKy8tLS0rNy0tNy0rKy0rKy0tLS0tLS0tLS0tKy0rLS0tLS0tLS0tLS0tLS0tLS0tLf/AABEIAMgAyAMBEQACEQEDEQH/xAAcAAEAAgMBAQEAAAAAAAAAAAAABQYDBAcCAQj/xABBEAACAQIDAwcIBwYHAAAAAAAAAQIDEQQFBhIhMQcTIkFRkaEUUmFxgZKxwRYjMkJTcrIXVGKCosIVY3PR0uHw/8QAGgEBAAIDAQAAAAAAAAAAAAAAAAQFAgMGAf/EADMRAQACAQIEAggGAgMBAAAAAAABAgMEEQUSIVExYRVBUnGRobHhExQiMsHRgfAjJELx/9oADAMBAAIRAxEAPwDuB68AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACtaz1E9OYGE4wjNzns2k2kkott7vZ3mnLk5I6J+g0cam81mdoiFR/alW/d6XvyNH5i3Za+gqe3PwTGSco1DHYiMK0JUXJpKW1t07+l2TibK6iJ6TCJqOD5Mdeak823+JbutdVy05OkoQjN1FNvak1ZR2bcPW+4yy5ZpO0NPD9BGpi0zO22zBo7WNXUWYypypQhGEHJtSbd9qKt4vuMcWWbW2Z6/h1NNji0W3mZ2XUkqlQNT6+llGcTo06UJqGzduTXTau1u7Loi5M8xbaF1o+ExmxRktbbd60rrqpnecwoypQipKbupSbvGLfX6hjz2taIk1nC64MU5ItMo7FcpdfDYqcJYeleEpRfTlxi7Mw/MW7JFOC47Vi0Xnr5LBi9XeT6Qp4twjt1bKMNp7O1tNPf2JRbNs5pikW9aBTh/Nqpwb9I9aGyjlAxObZlToww9K83a+1OyS3yk/UrswrnvM7RCXn4Tiw45va89PJ0clqFG5nmdPLaV5XbfCK+0/wDr0kTVavHp43t49kjT6a+adq+HdX6uq6rn0YU0ux7Un8UU9uM5d/01j5/ZaV4Xj26zLalqScMBCbhG85TXF2tFLf28X4G+eKXjFW81jrM/Lb+2mOHUnJNYtPSI+bD9LZ/hw95mr01f2I+Lb6Kp7U/BuYHU1OvVUZxcL2s7qUb+nsJWDi2O88t42+iPl4besb1ndYi3Viq4vVDpYmUYwi1FtJuTu7FFm4vNLzWtd4hb4+GRakTa3Vu5HnUszryjKMY2jfc2777EnQ6+2otNZjbZo1ejrgrExL5nmdPLa8YqMZXV97tbfYa7Xzp7xWI33g0mijNWbTOyP+ls/wAOHvSIPpq/sQl+iqe1L09UTVFS5uO9tfafUk7+Jn6Yvyxblhj6Mrzbc0vP0tn+HD3pGHpq/sQy9FU9qX2Gqqk5pKnDe1959plXjF5naKQ8nhlIjfmlXeWDEXr4an2KpJ+1xiv0stNTPWISOB06Xt7oQOh9O09QYqrGpKcVCCacLfbbsr3TutzNWOkXnaU3iOstpq1mu07z6+yu4inzOIlG99lyV1wdna5rWFbc1YnusWucY8TWwik7uOFw+1+eUdp/FGy877e6EDh2OKReY9d5+XRY+R/D7sTU/wBOK/qk/kbdNHWZV/HL/sr75X3MsXHAYGpVnwpxlJ+xXsSrW5YmVHixzkvFI9c7OA1Z1Myx05PfObnN+M5P4lZPd3NYripEeqNo/hMaAqc3q7Dvtc13wkjZin9cInE430t/8fWHrlAwfkmq63ZNqa/mV347QyxteXnDMnPpq+XT4fZHY7NXisow1Dfahzr9cpzb8FbxMZtvER2SMeCK5b5Pa2+UOgcluR+T4OWKmulV6MPRTT3v2td0fSSdPT/0ouM6rmtGGvhHj7/svtWapwbe5JNv4ki1orEzPqUtYmZiIc7zDFyx2LlN9fBdkepHG6jPObJN5dRhxRipFIS+U6d8qw6nUk4qXBJK9u13LHScL/FpF7ztv4IOp4h+HblpG+3i1c/oLBypUk7qEW7uy3yk31eo0cQxxhmuKJ32j6y3aO85YtkmPGfpD3p/LIZhGrt3SilZp2s3ff4GXD9JTPFpv6mOt1NsM1ivrQ74FX609e8di3g8l239rYil+dpI67Nm/C0vPPjtHxc3ixRk1HLHhv8AJRowck7dSu/VdL5nJxWbRO3qdHMxGyb0fLZzOS7YP9US04PP/PMeX9K/icf8Ue/+2HVVTnM4kvNUV4X+Zr4rffUTHbZs4fXbBHnu95LkazLDObm42lbck+pf7mei4fGopNpnbrsw1etnDfliN+iQraXTppKrZRvxgnxd+3/1iZfhETERF+keX3Rq8TneZ5PHzVV8TnpXKzZVpy6pVXPzJ7Oz6na9y+0vC/2ZZt2nbb7qjUcQ/djiveN91E5UMRz2qXH8OFOPenL+4n553utOD0202/eZn+P4QWWZziMqo1I0Z7CqpKTSjtNK9rSe9cXwNcWmPBNzabHmmJvG+3gy6dyKrnuPUIJ7N1tzt0YR62329i6xSk2naGOr1VNPTmt4+qO7NrSop6mrqPCDUEuxU4xhb+k9v+6f98OjDh8TGnrM+vr8eronJXh+Z01tfiVJv2K0f7WSdPH6VDxm++o27RH9tflVzPybKIUE99aV3+SG/wAXs9zPNRbpsz4Ng5ss5J/8/Wfsp2jMBz9DG1mt1HDVkvzzhJLwUjRSu+89oW2vy8tsdO9o+ET/APGhpCfN6nwr/wA2C73b5mNP3R74SNdG+nv7pWvlewezisPVX3oyg/5XtL9TN+oj9USq+B5P03p/n/fgqGnMplnWb06K4Sd5PzYLfJ93i0aK15p2ha6vURgxTkn/AB73ecPSjh6MYxSUYpJJcEkkkiyiNo2hxNrTaZtPjLT1BU5vJ6vqt3tL5sh6+3Lp7T5fVI0Vd89feoSW1JI5Gsbzs6WZ2h0uEVTgkuq1vgdzERWNocjMzM7yo2pKnOZzU9Gyu5I5TiV+bU28nR6Gu2CvxalHG1KGHlCMrRnxsld9XE0U1GSlJpWdonxbrYaWtFrR1jwSORZLLGuNSVlTT4Xu5W6vQTdDoJzTF7ft+qJrNZGKJpX930besMXecKS6uk/XwXzJHGM3WuKPf/TTwvF0nJPu/toYPD2yLEVH1uEV7JRb+XcQ8OPbSZMk+UfOErLk/wCxSnvn5S9aVlbOI+lTXhf5HvCp/wCxEeUvOIx/wT74aWa1OezKq+2cu5O3yI2rvz57T5y36evLirHk143bsr7/AFmmvN4Q2zt4y6Bj5eS5VP8Ahg+/Zsvkdfnn8PT28q/w5nDHPmjzlz6Mdppdu446ImZ2h08zt1dLpR5uml2JJexHcUry1iOzkrTzTM93CNX4nyrU2Jlx+skvZHor9JAvO9pl2mhpyaekeX16r9oPTWFxWnadStRpznNzd5JvdtNL0dRIw4qzXeVHxLW5aZ5pS0xEbfRdqFCnhKOzCMIRXVGKjFexcCRERWOiote153tO8vz3j6/lWOqT8+c5e9Jsrd93dYq8lIr2iIXfTWvI5bltHDxw8pOPRvziV5Sk3wt/EbqZ+Su23zU+r4VbLktlm/y+6E5QMz/xLUtWz6NL6uP8t9rx2jDLbmvMpnDMP4Wnr3nr8fsiaFbE4fCyUHWjTmukoucYSVrdK25qxhvslWritaJttMx4eG5kdTms6w8vNq0n/XERO0mpjfDaPKfouvK/iL4vD0/NjOXvSSX6WSNRPWIU/A6fpvb3R/vxYOSOhtZtWqeZTUfbKS/4s808fq3Z8cvtirXvP0j7usE1zKMz6lz+U1UuNr9zT+TIevpN9PaI7fTqk6O8VzVme/1UE490y25dqNV5QhKEtuTUW1bZv2nSafikZJrSazvO0eSjz8OmkWvE9I6qzjqvPYypLzpSfiUOe/PltbvMrjFXlx1jtEM2YYfmcNQfn02/btN/CSN2oxclMc96/wAy14cnNe8dp/hN6PxNqFSDdtm0vY9z+CLTg+X9NqT6uqv4pj61tHr6IDMcS8Zjpz85u35eC8Cn1OX8XLa/dZ4Mf4eOKPDnVjh9m9RQ7Okod3A8m2WKcs77fJ7FaTbfpv8ANtZDV5nNYSfVt/okbdBbkz1t7/o1ayvNhtHu+sNBy2m327yJM7ykxG3R0TLqXM4GnHshHvsjs9PTlxVjtEOWz35slp7zLS1TU5vJ5/xOK8U/kRuKX5dPPns38Prvnjy3VHK6fO5lSXbOPcnf5HO6SnPnrHnC81NuXFafKXR1wOzcs5dW5Mq9atKTxFK8m2+hLi3chflrd3R143jiIiKT083QMjwH+F5TSo3TdOKTa3JvrfiSaV5a7KPUZfxctr95Z8bTdbCTjF2lKMkm96Tasn4mVo3iY8muloraJn1S5t+y2t+8UvckRfy1u7ofTtPYn4smF5Na2GxMZrEUrwakuhLindHn5a3djfjWO1ZryT183iXJfXm23iKd3x6EuI/LW7wyjjmOI2ik/FesXlHOadlhYNL6rm4tp2XRUbtIkTT9HLCkpqNs/wCNaN+u/wA1Ho8mNalWjLyil0Wn9iXU7kf8tbuurcbx2iY5J+KX1fourqDNudVWEUoRiouLb3Nv4tmzJhta2/RE0PEqabFyTWZnfdIaK0xLTdGqpTjN1HB3jFqyinu3+tmWHFNN92jiGujUzXaNtlpN6ufGro8FYzHTCqVXKlJRv92SeyvU0Uuo4RzTzYp28pW2DiW0bZI383zLNO1cJjFOUqfRvbZ2nv2Wl1LtMdLwzLiyRe0x0/3s91HEMeSk1rE9WL6JVPxIe7I1+hb+1DZ6Vp7MpHNMjeNw1KMZRXNK29N33JcF6vEnarQTmpSsTtyomn1sYrWtMeLTw2nKuG2tmrDpxcX0XwZGxcLy49+W8dY2b8nEMd9t6z0ndjp6VkqivUi1dXSi7tbrowrwa0WiZtDK3FK7TtWU5nGBeOwThFpXae9Nrc/QWmrwTnxckTsrtNmjFk55jdBw0rUpyuqsOv7suyxV14Pkid4vCxnidJjbll8Wk5pr6yPV918DyODW362h7PFK7dKytiVkX6mRmeZdLMsNGMZKKTu7r0NfMha3S21FIrE7dd0rSaiuG02mN+jQyrT0sDjo1JTi9m+5J8WrX8SJpeGWw5YvNt9knUcQrlxzSI23WQuVWAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//Z", category: "Plywood" },
                  { name: "Greenply", logo: "data:image/jpeg;base64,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", category: "Plywood & Laminates" },
                  { name: "Century Ply", logo: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAOEAAADhCAMAAAAJbSJIAAAAw1BMVEX////uQkLuQEDtMzPuPz/tNzfuPT3//PztNDT84uLuPDzvTk7tMDD2pKTuOjrtLS360tL5w8PvUlL97OzwX1/2qqrxcHD4uLjyeXnuRkb+9/f0iYnvS0v5yMj96urxbGz0kZHwXFz73Nz1n5/3sbHzhIT1mpr4vr7yfX35zc3wZWX61dU/Pz93d3fFxcXwXl7c3NztJCTtJSVfX1+VlZXDw8OBgYFpaWlLS0snJyfy8vJ7e3tQUFCsrKwODg7V1dXsFBT23o88AAAKdUlEQVR4nO2ceX+iOhfHQ1gEjOBuxQ2trdUut+2d6cwzz7135v2/qpsFSFhUtAtl7vn+0Y+ERM6vOWQ9ESEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAID/IIF60WhUZcb70dZmylW461VmyTvRIpYla3FLPNyp0Jq3Z77TNc0bxpc9zdCwH/5GntqxXI2iD6LroccuzaVTqVVvSEgwU6Rhc8Wv14RfapY9qtiyt8FpmlqENWUJKx1H19i/CI4V//ysPUtLMCe0o1gqCd70tmoDX0njgmBNgXTQxFQTDL1VtY2voq15Wgo8HpBMil7nrvHSNrSMHm2S0Uw9NTUWqBO9hY6zaqx+z8+maZiEVdt6Fh0vV1u0qWmhvpVPtmvYNTZCkqtAClmhgVmQbnl16xqdpV2gQzO69JZZJB2Tq1oN4kZ+gSsyJ72mN4vclN0bt6s2uzyr56Jqovhs2NYqclOKa1Vt9wlc6oUasMZuOqT4JtlWbfYp7AraUdrzhfzmH4Vuql9Wa/KJzHGRn9riTbssclN3V7HJp7LJd+wanormclV0j9Ru7BbmKypyUoSm+QrWa7io0c29bUlTcp1Tz6ZVtWNlZ2oKj+Pp7m22qbW6tZwJj/Q0z1fJrSlJ3bHN+g1LKb31xXbWUZkn925T6bPNYlu7Ouyth6ZthiUz7zyi3XRqJNIZ9H3bom+hOV2VyL5hg1js6fpwU4seY97qm2bcjFr24Fj+4CqeZmFXN4ajz1+TnWdLaUMxObJeuGqqPQf2/M9fjcE43Ul43qFJ0SAzzXIvPszQ87nJLq/p1/uyBsPsSo6++UhTz6ST7c6xvWe9cDvOzUD8z/8a0ooxcqNO1yyqmtDPrjVq1uLDzT2HrJtyT51kV2Hmu4KVnJps1WwKJvj4KeuohdMrb174jZ+NoGAdMe9+QcEcuSZOitAwv0pR4H4FzmyvK7D2HEa5N6zI/fLOjO16OCkdSVtZByxyv7wz18ZJC9xUcb9gfy7z6CD207DOuCnWE/e79pKttJwz+3VxUuqmma0JK14pnC9tGWWSdWZjWZnBp7NIO2DsfhsedZJEmWRz1Wm/O+OmkftNorbFMkcFubBdZrr8WUhv9LI9tdRMMJo1pp3ZqpOTIqRGlAj3G5ippCaLMkm5qVmvfYvURi91v+Am0/tZdiuTi9TJSdMbvbSNzEWdME9d9FRnrlVLypAbvZhcD0huJkjxxu2+l/wjzL0rAZ+UaKMXe8QLF9n1/UT75ILokUi/Xk4qNnoNjzTDduFcI6q3NQo2N5hQkXhctcUns7TtbnjLhy/7FfKRQNC5Ges1DBpqRfLQUYWUYHZT6xjF4wrrDiisP6Cw/vz+Che2V4xfpznvIVqTPVzVMIgG+BB+/nl3d/9YtRXvyJe7h8fHn3dfq7bj3Xi4f/n2cv/9x/9+VG3Je/H9B/PQ748PL1Vb8l7cof9/+/LyJ/rxV9WWvBd36P7vh39+oMZvq5B66U/0+A/6esRLG+pp60YKJUG5mcuWzpcvoD4hfV3wjShnzL5i6Ov9F/oevvx9d6ClaYyudt1ms381EoXX46ZkzNbEogSNjUkG7GJMR5gOnqpYDr3Hk8YXCO3G7JMxQuhWi7+quwujaKLFlF1jsfPm8G/HW4RWOM66XEyieLAZLz5dMtP6vNhYhAg4/Ia2RV++UW2Ph3qLta57loGx5eliK2xgYwkPONQN/tm7QeyAGv3E1ncdNRvGhCps8SR2xHnpsk86VdgmcQ7D8vwuX2Lj34GJiEnhFxaLCV/5SlbbZ09GHV7cajKFLbVYKyn28Nfd3bcDPX5LWZ02dLZ8klqa5sHa0XovZmdA+LohW7h30rHNXCFPsobx+inbzm+ndrctfjZYxLZ7IhS6a8SPWaVOZmDC1v1FQFK0FcK3djwRmcufkISSH6Dnc+uxxxdx+RmBSKFBGM8TqZAvciYKV0+6Hu8m2br+dFghtsUyuNtnT9XYFxq8YuZcrX8rFeJooxHbDamQv6ZNZiTmxcQqOymxoCUOQ+BuuOQSWRiWUGj021uGoyhkwhKFQWc2Gwmz7dFsxiJi9yvE484Vz4t5BHTIP/OtC/40LM5EE5F1p6waq3UYFePbcgP2zy21NSCCQKjFYhPad2KF1lBmihWy2IJEIfcAUYlxDOUhhQ0k/oc6a222PJHPiPmGlNiIihR2aePDH6jPMgq3JCnWl8WOcOGeoBB7wdkKA7TjaTo7oyBiNtk/jG8qYtuRCo1mbJWqkDfzAfdutokuNnn8MhHxJynUyOxtFArXwUZPbAxb/OU8qFA8QHg6fZW4teU2WU9TSNuut1EoDKcS+KJOFDx9XGFSjGcoF1N1mkL6pLdR2OONiRcGFpbBUUe9FAVE/J8DF5cO/JMKiUE5ohCb81crvJXPxd0O+wI3etTxOhRVbiw3dsbCMgo34y5FO6yQ2jx4nUJsibzCZYw+a1/1UWmFUdjRkhlUMoQ6UYiSYe0hhe7N+kyFaM4bQj2MSoodb96Fk+C4wmi8PRddJfuD3XIh1FJhglCIp8MF5aKRUoi1S+8chZq2YzvDhp8E5++SdWMvTitRh0o8hyfPVZ2nkPoTxZumFdLOyDhPIW9SdtKxZPyQHoe+lVEoi5GSPz6xX6GQ2cwo5A5yjkJe9kqOI5PwDXmKL1LYRfP8mCaeFc7jr8NmOYEHFPKRt4+lwgu5H3G6QjHydp/l0cr4ALSXJMXj0r69Z1zKiKM+ykwrDis0drdtBooVuiNZt2e0NDPxKyckeVJ8slTOD7JzC71RoDAuZpf9wYK9CnNtqem4Mhrm7JG39EkxjFYcMDM/FM1u1kuTYs2yvzqRKHRGG8oo2KtQb8iwoFf0+ElIYiAafmV+ECtkk3zX9HkznqtDMaw5ISwuUbh+sim/VnsVEuVg/WvGNLF3NbpJc5JWiKfT5nJ4LZw3p1DMntViZRUeHZeSRjvxorMU9tVRG1NoFCrETRRID8x56bsqbCQn8V6hMPHSfQpZfyj50DoM5KmQsxSKOf7nVpiE279CYXJS/TSFH+KlgYx2fo3CT12HqGnU1ksHaFNGYeiVVWjkFUaqj7Wlb61QrO0Y/Y2IglEULoIeI1AVbvWDCsXpLewOLsXYgLRVhWLik5h2ikLc5bb0Gmco3ESDIJs/HmMkZ0+YLWvwyVuiUCzn7VU4F0NmbMYRww1VoXCX5ODeKQqFMRYfwp6qEHWVoHPsb6RCTezGpBSioXtIIQrVkSX22VqYVBh6atHTFApj9LMU9nbE5ec7sWVjPkFN7cy4sUKx1hBNQKVCnFKIJsQTJ5+xYYrFPqlQ+HDyfp+mkMNbqZMV0i8ZTk06FfSWLTHsbz0Ric8M4gm/2F1H3HuKxr1zcflLLuutwq6rE6Jby2uRuBVZTNbXcOIjwo2xz8vKQKnVL/5ETTVuoxrzxOpQF4887eclg7njOEk99BwVZqf4xG9GqbGV0WVqJtNz1G8LnKS0+LCKb0U35HqSkjWXJvPmigEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANSAfwGbudqcY3AOWQAAAABJRU5ErkJggg==", category: "Plywood" },
                  { name: "Kajaria", logo: "data:image/png;base64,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", category: "Tiles" },
                  { name: "Johnson Tiles", logo: "data:image/jpeg;base64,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", category: "Tiles" }
                ].map((brand, index) => (
                  <CarouselItem key={index} className="pl-2 md:pl-4 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/6">
                    <div className="group">
                      <Card className="border-0 shadow-elegant hover:shadow-luxury transition-luxury bg-gradient-card group-hover:scale-105">
                        <CardContent className="p-4 text-center">
                          <div className="h-16 flex items-center justify-center mb-3">
                            <img 
                              src={brand.logo} 
                              alt={brand.name}
                              className="max-h-12 max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                              onError={(e) => {
                                (e.target as HTMLImageElement).src = `https://via.placeholder.com/200x100/4A90E2/FFFFFF?text=${brand.name}`;
                              }}
                            />
                          </div>
                          <h3 className="font-semibold text-sm text-card-foreground mb-1 group-hover:text-warm-gold transition-smooth">
                            {brand.name}
                          </h3>
                          <p className="text-xs text-muted-foreground">
                            {brand.category}
                          </p>
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="left-2 bg-white/80 border-white/30 text-foreground hover:bg-white/90" />
              <CarouselNext className="right-2 bg-white/80 border-white/30 text-foreground hover:bg-white/90" />
            </Carousel>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 fill-warm-gold text-warm-gold" />
                ))}
              </div>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Ready to Transform Your Space?
            </h2>
            
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Join hundreds of satisfied clients who trusted us with their dream interiors. 
              Get a free consultation and cost estimate today.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-gradient-hero hover:shadow-glow transition-luxury text-lg px-8 py-6 rounded-xl"
                asChild
              >
                <Link to="/contact">
                  <Award className="w-5 h-5 mr-2" />
                  Free Consultation
                </Link>
              </Button>
              
              <Button
                size="lg"
                variant="outline"
                onClick={openWhatsApp}
                className="hover:bg-gradient-hero hover:text-primary-foreground hover:border-transparent text-lg px-8 py-6 rounded-xl transition-luxury"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                Quick WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;