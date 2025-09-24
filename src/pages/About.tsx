import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { Award, Users, Lightbulb, ArrowRight, Star, Target, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const About = () => {
  const values = [
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We embrace cutting-edge design trends and technologies to create spaces that are both timeless and contemporary.'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Every project is infused with our genuine love for design and commitment to creating beautiful, functional spaces.'
    },
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for perfection in every detail, ensuring that each project exceeds our clients\' expectations.'
    }
  ];

  const achievements = [
    { year: '2008', milestone: 'HOMEEIISS Founded', description: 'Started with a vision to transform living spaces' },
    { year: '2012', milestone: 'First Design Award', description: 'Recognized for innovative residential design' },
    { year: '2018', milestone: '500+ Projects Completed', description: 'Milestone achievement in client satisfaction' },
    { year: '2023', milestone: 'International Recognition', description: 'Featured in leading design magazines worldwide' }
  ];

  return (
    <div className="min-h-screen pt-20">
      <Helmet>
        <title>About HOMEEIISS | Top Interior Designer in Noida</title>
        <meta name="description" content="About HOMEEIISS Interiors: award-winning interior designer in Noida serving residential and commercial clients since 2008." />
      </Helmet>
      {/* Hero Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-white/20 border-0 text-primary-foreground">
              About HOMEEIISS
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Crafting Dream Spaces Since 2008
            </h1>
            <p className="text-xl text-primary-foreground/90 leading-relaxed">
              We are passionate interior designers dedicated to transforming houses into homes, 
              offices into inspiring workspaces, and dreams into reality through exceptional design.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge className="mb-4 bg-gradient-accent border-0">Our Story</Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Building Dreams, One Space at a Time
              </h2>
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2008 by a team of passionate designers, HOMEEIISS began with a simple 
                  yet powerful vision: to create interior spaces that not only look beautiful but 
                  truly enhance the way people live and work.
                </p>
                <p>
                  Over the years, we've grown from a small local studio to an award-winning design 
                  firm, but our core values remain unchanged. We believe that great design should be 
                  accessible, functional, and deeply personal.
                </p>
                <p>
                  Today, with over 1000 completed projects and countless satisfied clients, we continue 
                  to push the boundaries of interior design, embracing new technologies like 3D 
                  visualization while honoring timeless design principles.
                </p>
              </div>
              <div className="mt-8">
                <Button 
                  size="lg"
                  className="bg-gradient-hero hover:shadow-glow transition-luxury"
                  asChild
                >
                  <Link to="/team">
                    Meet Our Team
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Link>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <Card className="border-0 shadow-elegant bg-gradient-card">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow">
                      <Award className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold text-card-foreground mb-2">50+</h3>
                    <p className="text-muted-foreground">Design Awards</p>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-elegant bg-gradient-card">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow">
                      <Users className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold text-card-foreground mb-2">1000+</h3>
                    <p className="text-muted-foreground">Happy Clients</p>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6 mt-12">
                <Card className="border-0 shadow-elegant bg-gradient-card">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow">
                      <Star className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold text-card-foreground mb-2">15+</h3>
                    <p className="text-muted-foreground">Years Experience</p>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-elegant bg-gradient-card">
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-4 shadow-glow">
                      <Lightbulb className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold text-card-foreground mb-2">100%</h3>
                    <p className="text-muted-foreground">Custom Designs</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gradient-accent border-0">Our Values</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              What Drives Us
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our core values shape every design decision and client interaction
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <Card key={index} className="border-0 shadow-elegant bg-gradient-card group hover:shadow-luxury transition-luxury">
                  <CardContent className="p-8 text-center">
                    <div className="w-20 h-20 bg-gradient-hero rounded-full flex items-center justify-center mx-auto mb-6 shadow-glow group-hover:scale-110 transition-luxury">
                      <Icon className="w-10 h-10 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold text-card-foreground mb-4 group-hover:text-warm-gold transition-smooth">
                      {value.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-gradient-accent border-0">Our Journey</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Milestones & Achievements
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Key moments that shaped our growth and success
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {achievements.map((achievement, index) => (
                <div key={index} className="flex items-start space-x-6 group">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center shadow-glow group-hover:scale-110 transition-luxury">
                      <span className="text-xl font-bold text-primary-foreground">{achievement.year}</span>
                    </div>
                    {index < achievements.length - 1 && (
                      <div className="w-px h-16 bg-border mt-4"></div>
                    )}
                  </div>
                  <Card className="flex-1 border-0 shadow-elegant bg-gradient-card group-hover:shadow-luxury transition-luxury">
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold text-card-foreground mb-2 group-hover:text-warm-gold transition-smooth">
                        {achievement.milestone}
                      </h3>
                      <p className="text-muted-foreground">{achievement.description}</p>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let's Create Something Beautiful Together
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8">
              Ready to transform your space? Our team is excited to bring your vision to life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                variant="outline"
                className="bg-white/10 border-white/30 hover:bg-white hover:text-primary text-lg px-8 py-6 rounded-xl"
                asChild
              >
                <Link to="/contact">
                  Start Your Project
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Link>
              </Button>
              <Button 
                size="lg"
                variant="outline"
                className="bg-white/10 border-white/30 hover:bg-white hover:text-primary text-lg px-8 py-6 rounded-xl"
                asChild
              >
                <Link to="/team">
                  Meet Our Team
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;