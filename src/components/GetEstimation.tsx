import React, { useState } from 'react';
import { Calculator, Home, ArrowRight, CheckCircle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';

const GetEstimation = () => {
  const [selectedRoom, setSelectedRoom] = useState('');
  const [selectedStyle, setSelectedStyle] = useState('');
  const [budgetRange, setBudgetRange] = useState([250000]);
  const [showEstimate, setShowEstimate] = useState(false);

  const roomTypes = [
    { value: 'kitchen', label: 'Kitchen', basePrice: 150000, multiplier: 1.2 },
    { value: 'kitchen-l-shape', label: 'L-Shape Kitchen', basePrice: 180000, multiplier: 1.3 },
    { value: 'kitchen-u-shape', label: 'U-Shape Kitchen', basePrice: 200000, multiplier: 1.4 },
    { value: 'living-room', label: 'Living Room', basePrice: 80000, multiplier: 1.0 },
    { value: 'bedroom', label: 'Bedroom', basePrice: 60000, multiplier: 0.8 },
    { value: 'bathroom', label: 'Bathroom', basePrice: 100000, multiplier: 1.1 },
    { value: 'dining-area', label: 'Dining Area', basePrice: 70000, multiplier: 0.9 },
    { value: 'kids-room', label: 'Kids Room', basePrice: 50000, multiplier: 0.7 },
    { value: 'girls-room', label: 'Girls Room', basePrice: 55000, multiplier: 0.75 },
    { value: 'boys-room', label: 'Boys Room', basePrice: 55000, multiplier: 0.75 },
    { value: 'walk-in-closet', label: 'Walk-in Closet', basePrice: 120000, multiplier: 1.2 },
    { value: 'balcony', label: 'Balcony', basePrice: 40000, multiplier: 0.6 },
    { value: 'wall-design', label: 'Wall Design', basePrice: 30000, multiplier: 0.5 },
    { value: 'full-home', label: 'Full Home', basePrice: 250000, multiplier: 1.5 },
    { value: 'commercial', label: 'Commercial Space', basePrice: 200000, multiplier: 1.8 }
  ];

  const designStyles = [
    { value: 'modern', label: 'Modern Contemporary', multiplier: 1.0 },
    { value: 'luxury', label: 'Luxury Premium', multiplier: 1.4 },
    { value: 'minimalist', label: 'Minimalist', multiplier: 0.9 },
    { value: 'traditional', label: 'Traditional Classic', multiplier: 1.1 },
    { value: 'industrial', label: 'Industrial Chic', multiplier: 1.2 },
    { value: 'scandinavian', label: 'Scandinavian', multiplier: 1.0 }
  ];

  const calculateEstimate = () => {
    if (!selectedRoom || !selectedStyle) return 0;

    const roomData = roomTypes.find(r => r.value === selectedRoom);
    const styleData = designStyles.find(s => s.value === selectedStyle);
    
    if (!roomData || !styleData) return 0;

    const baseEstimate = roomData.basePrice * roomData.multiplier * styleData.multiplier;
    const budgetFactor = budgetRange[0] / 250000; // Normalize around ₹2.5L baseline
    
    return Math.round(baseEstimate * budgetFactor);
  };

  const handleGetEstimate = () => {
    setShowEstimate(true);
  };

  const estimate = calculateEstimate();

  return (
    <section className="py-20 bg-gradient-to-br from-background via-muted/20 to-background relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-warm-gold rounded-full animate-float"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-luxury-bronze rounded-full animate-bounce-slow"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-accent rounded-full animate-pulse"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-hero rounded-full mb-6 animate-glow">
            <Calculator className="w-10 h-10 text-primary-foreground" />
          </div>
          
          <Badge className="mb-6 bg-gradient-accent border-0 animate-fade-in">
            <Sparkles className="w-4 h-4 mr-2" />
            Quick Estimation Tool
          </Badge>
          
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 animate-scale-in">
            Get Your Design Estimate
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-fade-in">
            Get an instant estimate for your interior design project. Professional results in just a few clicks.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="border-0 shadow-luxury bg-gradient-card animate-scale-in">
            <CardHeader className="text-center pb-6">
              <CardTitle className="text-2xl font-bold text-card-foreground flex items-center justify-center">
                <Home className="w-6 h-6 mr-3 text-warm-gold" />
                Design Estimation Calculator
              </CardTitle>
              <p className="text-muted-foreground">
                Select your preferences to get a personalized estimate
              </p>
            </CardHeader>

            <CardContent className="space-y-8">
              <div className="grid md:grid-cols-2 gap-8">
                {/* Room Type Selection */}
                <div className="space-y-4 animate-fade-in">
                  <label className="text-lg font-semibold text-card-foreground block">
                    What space are you designing?
                  </label>
                  <Select value={selectedRoom} onValueChange={setSelectedRoom}>
                    <SelectTrigger className="h-12 text-lg">
                      <SelectValue placeholder="Select room type" />
                    </SelectTrigger>
                    <SelectContent>
                      {roomTypes.map((room) => (
                        <SelectItem key={room.value} value={room.value} className="text-lg">
                          <div className="flex items-center justify-between w-full">
                            <span>{room.label}</span>
                            <span className="text-sm text-muted-foreground ml-4">
                              From ₹{room.basePrice.toLocaleString('en-IN')}
                            </span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Design Style Selection */}
                <div className="space-y-4 animate-fade-in">
                  <label className="text-lg font-semibold text-card-foreground block">
                    What's your design style?
                  </label>
                  <Select value={selectedStyle} onValueChange={setSelectedStyle}>
                    <SelectTrigger className="h-12 text-lg">
                      <SelectValue placeholder="Select design style" />
                    </SelectTrigger>
                    <SelectContent>
                      {designStyles.map((style) => (
                        <SelectItem key={style.value} value={style.value} className="text-lg">
                          {style.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Budget Range */}
              <div className="space-y-6 animate-fade-in">
                <div className="text-center">
                  <label className="text-lg font-semibold text-card-foreground block mb-4">
                    Your Budget Range
                  </label>
                  <div className="text-3xl font-bold text-warm-gold mb-4">
                    ₹{budgetRange[0].toLocaleString('en-IN')}
                  </div>
                </div>
                
                <div className="px-6">
                  <Slider
                    value={budgetRange}
                    onValueChange={setBudgetRange}
                    max={2000000}
                    min={50000}
                    step={10000}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground mt-2">
                    <span>₹50,000</span>
                    <span>₹20,00,000+</span>
                  </div>
                </div>
              </div>

              {/* Get Estimate Button */}
              <div className="text-center pt-6 animate-scale-in">
                <Button
                  onClick={handleGetEstimate}
                  disabled={!selectedRoom || !selectedStyle}
                  className="bg-gradient-hero hover:shadow-glow transition-luxury text-lg px-12 py-6 group"
                >
                  <Calculator className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                  Get My Estimate
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-smooth" />
                </Button>
              </div>

              {/* Estimate Result */}
              {showEstimate && estimate > 0 && (
                <div className="mt-8 p-8 bg-gradient-hero rounded-xl text-primary-foreground text-center animate-scale-in">
                  <div className="flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 mr-3 animate-bounce" />
                    <h3 className="text-2xl font-bold">Your Estimated Project Cost</h3>
                  </div>
                  
                  <div className="text-5xl font-bold mb-4 animate-glow">
                    ₹{estimate.toLocaleString('en-IN')}
                  </div>
                  
                  <p className="text-lg text-primary-foreground/90 mb-6">
                    This estimate includes design consultation, 3D visualization, and project management
                  </p>
                  
                  <div className="grid md:grid-cols-3 gap-4 text-sm">
                    <div className="bg-white/10 rounded-lg p-4">
                      <div className="font-semibold mb-1">Design Phase</div>
                      <div className="text-primary-foreground/80">Consultation & Planning</div>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4">
                      <div className="font-semibold mb-1">3D Visualization</div>
                      <div className="text-primary-foreground/80">Photorealistic Renders</div>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4">
                      <div className="font-semibold mb-1">Implementation</div>
                      <div className="text-primary-foreground/80">Project Management</div>
                    </div>
                  </div>
                  
                  <div className="mt-6 space-y-4">
                    <Button 
                      variant="outline" 
                      className="bg-white/10 border-white/30 text-primary-foreground hover:bg-white hover:text-foreground mr-4"
                      onClick={() => {
                        const message = encodeURIComponent(`Hi! I got an estimate of ₹${estimate.toLocaleString('en-IN')} for my ${selectedRoom} design project. Can we discuss this further?`);
                        window.open(`https://wa.me/9220165612?text=${message}`, '_blank');
                      }}
                    >
                      Discuss via WhatsApp
                    </Button>
                    
                    <Button 
                      variant="outline" 
                      className="bg-white/10 border-white/30 text-primary-foreground hover:bg-white hover:text-foreground"
                      asChild
                    >
                      <a href="/contact">Schedule Consultation</a>
                    </Button>
                  </div>
                </div>
              )}

              {/* Features List */}
              <div className="grid md:grid-cols-3 gap-6 pt-8 border-t border-border animate-fade-in">
                {[
                  { icon: '🎨', title: 'Custom Design', desc: 'Tailored to your style' },
                  { icon: '📐', title: '3D Visualization', desc: 'See before you build' },
                  { icon: '🏆', title: 'Premium Quality', desc: 'Award-winning results' }
                ].map((feature, index) => (
                  <div key={index} className="text-center group hover:scale-105 transition-luxury">
                    <div className="text-4xl mb-3 group-hover:animate-bounce">{feature.icon}</div>
                    <h4 className="font-semibold text-card-foreground mb-2">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.desc}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default GetEstimation;