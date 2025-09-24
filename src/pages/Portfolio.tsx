import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowRight, Filter, X, ChefHat, Bed, Sofa, Bath, UtensilsCrossed, Baby, Shirt, Sun, Palette, Home, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import kitchenUShape from '@/assets/kitchen-u-shape.jpg';
import kitchen3 from '@/assets/kitchen3.jpg';
import kitchen4 from '@/assets/kitchen4.jpg';
import bedroom2 from '@/assets/bedroom2.jpg';
import bedroom3 from '@/assets/bedroom3.jpg';
import bedroom4 from '@/assets/bedroom4.jpg';
import livingroom1 from '@/assets/livingroom1.jpg';
import livingroom2 from '@/assets/livingroom2.jpg';
import livingroom3 from  '@/assets/livingroom3.jpg';
import livingroom4 from '@/assets/livingroom4.jpg';
import kitchenLShape from '@/assets/kitchen-l-shape.jpg';
import bedroomLuxury from '@/assets/bedroom-luxury.jpg';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Projects', icon: Home },
    { id: 'kitchen', name: 'Kitchen', icon: ChefHat },
    { id: 'bedroom', name: 'Bedroom', icon: Bed },
    { id: 'living-room', name: 'Living Room', icon: Sofa },
    { id: 'bathroom', name: 'Bathroom', icon: Bath },
    // { id: 'dining', name: 'Dining Area', icon: UtensilsCrossed },
    // { id: 'kids', name: 'Kids Room', icon: Baby },
    // { id: 'closet', name: 'Walk-in Closet', icon: Shirt },
    // { id: 'balcony', name: 'Balcony', icon: Sun },
    // { id: 'wall', name: 'Wall Design', icon: Palette },
    // { id: 'commercial', name: 'Commercial', icon: Building }
  ];

  const portfolioItems = [
    // Kitchen Designs (4 photos)
    { id: 1, category: 'kitchen', title: 'Modern Kitchen Design', image: kitchenUShape, description: 'Contemporary kitchen with sleek design' },
    { id: 2, category: 'kitchen', title: 'Luxury Kitchen Design', image: kitchenLShape, description: 'High-end kitchen with luxury materials' },
    { id: 3, category: 'kitchen', title: 'Minimalist Kitchen', image: kitchen3, description: 'Clean and minimal kitchen design' },
    { id: 4, category: 'kitchen', title: 'Traditional Kitchen', image: kitchen4, description: 'Classic traditional kitchen design' },

    // L-Shape Kitchen Designs (4 photos)
    { id: 5, category: 'bedroom', title: 'L-Shape Bedroom Design', image: bedroomLuxury, description: 'Mordern Bedroom' },
    { id: 6, category: 'bedroom', title: 'Modern Bedroom Kitchen', image: bedroom2 , description: 'Contemporary Bedroom' },
    { id: 7, category: 'bedroom', title: 'Luxury Bedroom Kitchen', image: bedroom3, description: 'Premium Bedroom' },
    { id: 8, category: 'bedroom', title: 'Compact Bedroom Kitchen', image: bedroom4, description: 'Bedroom' },

    // U-Shape Kitchen Designs (4 photos)
    { id: 9, category: 'livingroom', title: 'LivingroomDesign', image: livingroom1, description: 'Modern Livingroom with premium finishes' },
    { id: 10, category: 'livingroom', title: 'Luxury Livingroom', image: livingroom2, description: 'High-Livingroom kitchen design' },
    { id: 11, category: 'livingroom', title: 'Spacious Livingroom', image: livingroom3,  description: 'Large Livingroom kitchen with island' },
    { id: 12, category: 'livingroom', title: 'Modern Livingroom ', image: livingroom4, description: 'Contemporary Livingroom design' },

    // Parallel Shape Kitchen Designs (4 photos)
    // { id: 13, category: 'kitchen', title: 'Parallel Kitchen Design', image: kitchenLShape, description: 'Efficient parallel kitchen layout' },
    // { id: 14, category: 'kitchen', title: 'Modern Parallel Kitchen', image: bedroomLuxury, description: 'Contemporary parallel kitchen design' },
    // { id: 15, category: 'kitchen', title: 'Luxury Parallel Kitchen', image: kitchenUShape, description: 'Premium parallel kitchen with island' },
    // { id: 16, category: 'kitchen', title: 'Compact Parallel Kitchen', image: kitchenLShape, description: 'Space-efficient parallel kitchen' },

    // // Straight Kitchen Designs (4 photos)
    // { id: 17, category: 'kitchen', title: 'Straight Kitchen Design', image: bedroomLuxury, description: 'Clean straight kitchen layout' },
    // { id: 18, category: 'kitchen', title: 'Modern Straight Kitchen', image: kitchenUShape, description: 'Contemporary straight kitchen design' },
    // { id: 19, category: 'kitchen', title: 'Luxury Straight Kitchen', image: kitchenLShape, description: 'High-end straight kitchen with premium finishes' },
    // { id: 20, category: 'kitchen', title: 'Minimalist Straight Kitchen', image: bedroomLuxury, description: 'Clean and minimal straight kitchen' },

    // // Bedroom Designs (4 photos)
    // { id: 21, category: 'bedroom', title: 'Master Bedroom Suite', image: bedroomLuxury, description: 'Luxurious master bedroom with walk-in closet' },
    // { id: 22, category: 'bedroom', title: 'Modern Bedroom Design', image: kitchenUShape, description: 'Contemporary bedroom with sleek design' },
    // { id: 23, category: 'bedroom', title: 'Luxury Bedroom Design', image: kitchenLShape, description: 'High-end bedroom with premium finishes' },
    // { id: 24, category: 'bedroom', title: 'Minimalist Bedroom', image: bedroomLuxury, description: 'Clean and minimal bedroom design' },

    // // Girls Room Designs (4 photos)
    // { id: 25, category: 'kids', title: 'Girls Room Design', image: bedroomLuxury, description: 'Beautiful girls room with feminine touches' },
    // { id: 26, category: 'kids', title: 'Modern Girls Room', image: kitchenUShape, description: 'Contemporary girls room design' },
    // { id: 27, category: 'kids', title: 'Princess Girls Room', image: kitchenLShape, description: 'Magical princess-themed girls room' },
    // { id: 28, category: 'kids', title: 'Study Girls Room', image: bedroomLuxury, description: 'Functional study space for girls' },

    // // Boys Room Designs (4 photos)
    // { id: 29, category: 'kids', title: 'Boys Room Design', image: bedroomLuxury, description: 'Adventure-themed boys room' },
    // { id: 30, category: 'kids', title: 'Modern Boys Room', image: kitchenUShape, description: 'Contemporary boys room design' },
    // { id: 31, category: 'kids', title: 'Sports Boys Room', image: kitchenLShape, description: 'Sports-themed boys room' },
    // { id: 32, category: 'kids', title: 'Study Boys Room', image: bedroomLuxury, description: 'Functional study space for boys' },

    // // Kids Room Designs (4 photos)
    // { id: 33, category: 'kids', title: 'Playful Kids Room', image: bedroomLuxury, description: 'Fun and colorful kids space' },
    // { id: 34, category: 'kids', title: 'Modern Kids Room', image: kitchenUShape, description: 'Contemporary kids room design' },
    // { id: 35, category: 'kids', title: 'Nursery Design', image: kitchenLShape, description: 'Beautiful nursery design' },
    // { id: 36, category: 'kids', title: 'Toddler Room Design', image: bedroomLuxury, description: 'Safe and fun toddler room' },

    // // Living Room Designs (4 photos)
    // { id: 37, category: 'living-room', title: 'Modern Living Room', image: bedroomLuxury, description: 'Contemporary living room design' },
    // { id: 38, category: 'living-room', title: 'Luxury Living Room', image: kitchenUShape, description: 'High-end living room with premium finishes' },
    // { id: 39, category: 'living-room', title: 'Family Living Room', image: kitchenLShape, description: 'Family-friendly living space' },
    // { id: 40, category: 'living-room', title: 'Minimalist Living Room', image: bedroomLuxury, description: 'Clean and minimal living room' },

    // // Dining Area Designs (4 photos)
    // { id: 41, category: 'dining', title: 'Formal Dining Room', image: bedroomLuxury, description: 'Elegant formal dining space' },
    // { id: 42, category: 'dining', title: 'Modern Dining Area', image: kitchenUShape, description: 'Contemporary dining area design' },
    // { id: 43, category: 'dining', title: 'Casual Dining Area', image: kitchenLShape, description: 'Relaxed dining area design' },
    // { id: 44, category: 'dining', title: 'Open Dining Space', image: bedroomLuxury, description: 'Open concept dining area' },

    // // Bathroom Designs (4 photos)
    // { id: 45, category: 'bathroom', title: 'Master Bathroom', image: kitchenLShape, description: 'Luxurious master bathroom design' },
    // { id: 46, category: 'bathroom', title: 'Modern Bathroom', image: bedroomLuxury, description: 'Contemporary bathroom design' },
    // { id: 47, category: 'bathroom', title: 'Guest Bathroom', image: kitchenUShape, description: 'Elegant guest bathroom' },
    // { id: 48, category: 'bathroom', title: 'Powder Room', image: kitchenLShape, description: 'Stylish powder room design' },

    // Walk-in Closet Designs (4 photos)
    // { id: 49, category: 'closet', title: 'Luxury Walk-in Closet', image: bedroomLuxury, description: 'High-end walk-in closet design' },
    // { id: 50, category: 'closet', title: 'Modern Closet Design', image: kitchenUShape, description: 'Contemporary closet organization' },
    // { id: 51, category: 'closet', title: 'Master Closet Design', image: kitchenLShape, description: 'Spacious master closet design' },
    // { id: 52, category: 'closet', title: 'Minimalist Closet', image: bedroomLuxury, description: 'Clean and organized closet design' },

    // // Balcony Designs (4 photos)
    // { id: 53, category: 'balcony', title: 'Outdoor Living Balcony', image: kitchenLShape, description: 'Beautiful outdoor living space' },
    // { id: 54, category: 'balcony', title: 'Modern Balcony Design', image: bedroomLuxury, description: 'Contemporary balcony design' },
    // { id: 55, category: 'balcony', title: 'Garden Balcony', image: kitchenUShape, description: 'Green and serene balcony design' },
    // { id: 56, category: 'balcony', title: 'Luxury Balcony', image: kitchenLShape, description: 'High-end balcony with premium finishes' },

    // // Wall Design (4 photos)
    // { id: 57, category: 'wall', title: 'Accent Wall Design', image: kitchenUShape, description: 'Stunning accent wall feature' },
    // { id: 58, category: 'wall', title: 'Modern Wall Design', image: bedroomLuxury, description: 'Contemporary wall design' },
    // { id: 59, category: 'wall', title: 'Wall Paneling Design', image: kitchenLShape, description: 'Elegant wall paneling design' },
    // { id: 60, category: 'wall', title: 'Textured Wall Design', image: kitchenUShape, description: 'Beautiful textured wall feature' },

    // // Commercial Designs (4 photos)
    // { id: 61, category: 'commercial', title: 'Office Interior Design', image: bedroomLuxury, description: 'Professional office space design' },
    // { id: 62, category: 'commercial', title: 'Modern Office Design', image: kitchenUShape, description: 'Contemporary office interior' },
    // { id: 63, category: 'commercial', title: 'Retail Space Design', image: kitchenLShape, description: 'Modern retail interior design' },
    // { id: 64, category: 'commercial', title: 'Restaurant Interior', image: bedroomLuxury, description: 'Stylish restaurant interior design' }
  ];

  const filteredItems = selectedCategory === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen pt-20">
    <Helmet>
        <title>Portfolio Gallery | HOMEEIISS Interiors</title>
        <meta name="description" content="Explore our comprehensive portfolio of interior design projects including kitchens, bedrooms, living rooms, bathrooms, and more in Noida." />
    </Helmet>

      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Badge className="mb-6 bg-white/20 border-0 text-primary-foreground">
            <Filter className="w-4 h-4 mr-2" />
            Portfolio Gallery
          </Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our Design Portfolio
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed">
            Explore our stunning collection of completed interior design projects. 
            From kitchens to bedrooms, see how we transform spaces into beautiful, functional homes.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-background border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`flex items-center space-x-2 ${
                    selectedCategory === category.id 
                      ? 'bg-gradient-hero text-primary-foreground' 
                      : 'hover:bg-muted'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{category.name}</span>
                </Button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">
              {selectedCategory === 'all' ? 'All Projects' : categories.find(c => c.id === selectedCategory)?.name}
            </h2>
            <p className="text-muted-foreground">
              {filteredItems.length} {filteredItems.length === 1 ? 'project' : 'projects'} found
            </p>
    </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item) => (
              <Card key={item.id} className="group overflow-hidden border-0 shadow-elegant hover:shadow-luxury transition-luxury bg-gradient-card">
                <div className="relative overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-64 object-cover transition-luxury group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-luxury"></div>
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-white/20 text-white border-0">
                      {categories.find(c => c.id === item.category)?.name}
                    </Badge>
      </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold text-card-foreground mb-2 group-hover:text-warm-gold transition-smooth">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            ))}
    </div>

          {filteredItems.length === 0 && (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-foreground mb-4">No projects found</h3>
              <p className="text-muted-foreground mb-8">
                Try selecting a different category to see more projects.
              </p>
              <Button 
                onClick={() => setSelectedCategory('all')}
                className="bg-gradient-hero hover:shadow-glow transition-luxury"
              >
                View All Projects
              </Button>
              </div>
          )}
              </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Ready to Create Your Dream Space?
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's discuss your vision and create something extraordinary together. 
              Get a free consultation and see how we can transform your space.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-gradient-hero hover:shadow-glow transition-luxury text-lg px-8 py-6 rounded-xl"
                asChild
              >
                <Link to="/contact">
                  Get Free Consultation
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button 
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 rounded-xl"
                asChild
              >
                <Link to="/contact">
                  Contact Us
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
  </div>
);
};

export default Portfolio;