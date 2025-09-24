import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MapPin, Phone, Mail, Facebook, Instagram, Linkedin, Twitter, 
  ArrowRight, Heart, Star, Award, Home, Users, Calendar, MessageCircle 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const { toast } = useToast();

  const handleEmailSubscription = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast({
        title: 'Email required',
        description: 'Please enter your email address.',
        variant: 'destructive'
      });
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      toast({
        title: 'Invalid email',
        description: 'Please enter a valid email address.',
        variant: 'destructive'
      });
      return;
    }

    setIsSubscribing(true);

    // Format WhatsApp message for email subscription
    const whatsAppMessage = `
📧 *Newsletter Subscription Request*

👤 *Subscriber Details:*
• Email: ${email}
• Source: Website Footer

💬 *Message:* Hi! I would like to subscribe to your newsletter for design tips, project showcases, and special offers.

---
*Sent via Website Newsletter Subscription*
    `;

    const encodedMessage = encodeURIComponent(whatsAppMessage.trim());
    const whatsappNumber = '7902081350';

    // Open WhatsApp in a new tab
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');

    toast({
      title: 'Opening WhatsApp...',
      description: 'Please send your subscription request via WhatsApp!',
    });

    // Reset form
    setTimeout(() => {
      setEmail('');
      setIsSubscribing(false);
    }, 1000);
  };

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About us', path: '/about' },
    { name: 'Our Team', path: '/team' },
    { name: 'Ongoing Projects', path: '/portfolio' },
    { name: 'Our Projects', path: '/portfolio' },
    { name: 'Gallery', path: '/portfolio' },
    { name: 'Contact us', path: '/contact' },
    { name: 'Interior Designer in Noida', path: '/interior-designer-in-noida' }
  ];

  const services = [
    { name: 'Balcony', path: '/portfolio' },
    { name: 'Bathroom', path: '/portfolio' },
    { name: 'Bedroom', path: '/portfolio' },
    { name: 'Dinning Area', path: '/portfolio' },
    { name: 'Kids Room', path: '/portfolio' },
    { name: 'Girls Room', path: '/portfolio' },
    { name: 'Boys Room', path: '/portfolio' },
    { name: 'Kitchen', path: '/portfolio' },
    { name: 'Walking Closet', path: '/portfolio' },
    { name: 'Wall Design', path: '/portfolio' },
    { name: 'L Shape', path: '/portfolio' },
    { name: 'U Shape', path: '/portfolio' },
    { name: 'Parallel Shape', path: '/portfolio' },
    { name: 'Straight Shape', path: '/portfolio' },
    { name: 'Living Room', path: '/portfolio' },
    { name: 'TV Unit', path: '/portfolio' }
  ];

  const socialLinks = [
    { icon: Facebook, href: '#', color: 'hover:text-blue-500' },
    { icon: Instagram, href: '#', color: 'hover:text-pink-500' },
    { icon: Linkedin, href: '#', color: 'hover:text-blue-600' },
    { icon: Twitter, href: '#', color: 'hover:text-blue-400' }
  ];

  const openWhatsApp = () => {
    const message = encodeURIComponent("Hi! I'm interested in your interior design services.");
    window.open(`https://wa.me/7902081350?text=${message}`, '_blank');
  };

  return (
    <footer className="bg-gradient-to-br from-blue-100 via-blue-200 to-blue-300 text-blue-800 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-20 h-20 bg-blue-500 rounded-full animate-float"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-blue-400 rounded-full animate-bounce-slow"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-blue-300 rounded-full animate-pulse"></div>
        <div className="absolute bottom-40 right-10 w-24 h-24 bg-blue-200 rounded-full animate-float"></div>
      </div>

      {/* Newsletter Section */}
      <div className="border-b border-blue-500/20 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-300 rounded-full mb-6 animate-glow">
              <Star className="w-8 h-8 text-blue-800" />
            </div>
            <h3 className="text-3xl md:text-4xl font-bold mb-4 animate-fade-in text-blue-900">
              Stay Updated with Design Trends
            </h3>
            <p className="text-xl text-blue-700/80 mb-8 animate-fade-in">
              Get exclusive design tips, project showcases, and special offers delivered to your inbox
            </p>
            
            <form onSubmit={handleEmailSubscription} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto animate-scale-in">
              <Input 
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-white/10 border-blue-500/30 text-blue-800 placeholder:text-blue-600 focus:ring-blue-500"
                required
              />
              <Button 
                type="submit" 
                disabled={isSubscribing}
                className="bg-blue-500 hover:bg-blue-600 transition-luxury group disabled:opacity-50"
              >
                {isSubscribing ? 'Subscribing...' : 'Subscribe'}
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-smooth" />
              </Button>
            </form>
            
            {/* Test Button */}
            <div className="text-center mt-4">
              <Button 
                variant="outline"
                onClick={() => {
                  const testMessage = `📧 *Test Newsletter Subscription*

👤 *Subscriber Details:*
• Email: test@example.com
• Source: Website Footer

💬 *Message:* Hi! This is a test newsletter subscription request.

---
*Sent via Website Newsletter Subscription - Test*`;

                  const encodedMessage = encodeURIComponent(testMessage.trim());
                  const whatsappNumber = '7902081350';
                  window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
                  
                  toast({
                    title: 'Test WhatsApp opened!',
                    description: 'Check if the newsletter subscription test message appears correctly.',
                  });
                }}
                className="bg-white/10 border-blue-500/30 text-blue-800 hover:bg-blue-500 hover:text-white"
                size="sm"
              >
                Test Newsletter Subscription
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
            
            {/* Company Info */}
            <div className="space-y-6 animate-fade-in">
              <div>
                <img 
                  src="/lovable-uploads/bf786575-d534-4444-9637-8feb3c85fcfd.png" 
                  alt="Home Masters"
                  className="h-16 w-auto mb-4 hover:scale-105 transition-luxury filter brightness-0 invert"
                />
                <p className="text-blue-700/80 leading-relaxed">
                  Transforming spaces into extraordinary experiences since 2008. We create beautiful, 
                  functional interiors that reflect your unique style and enhance your lifestyle.
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <span className="text-sm text-blue-700/60">500+ Happy Clients</span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-3 group hover:text-blue-500 transition-smooth cursor-pointer">
                  <Phone className="w-5 h-5 group-hover:animate-bounce" />
                  <span>+91-7902081350</span>
                </div>
                <div className="flex items-center space-x-3 group hover:text-blue-500 transition-smooth cursor-pointer">
                  <Mail className="w-5 h-5 group-hover:animate-bounce" />
                  <span>interiors@HOMEEIISS.com</span>
                </div>
                <div className="flex items-center space-x-3 group hover:text-blue-500 transition-smooth cursor-pointer">
                  <MapPin className="w-5 h-5 group-hover:animate-bounce" />
                  <span> Noida, 201301</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="animate-fade-in">
              <h4 className="text-xl font-bold mb-6 flex items-center text-blue-900">
                <Home className="w-5 h-5 mr-2 text-blue-500" />
                Quick Links
              </h4>
              <div className="space-y-3">
                {quickLinks.map((link, index) => (
                  <Link
                    key={index}
                    to={link.path}
                    className="flex text-blue-700/80 hover:text-blue-500 transition-smooth group items-center"
                  >
                    <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    <span className="group-hover:translate-x-1 transition-smooth">{link.name}</span>
                  </Link>
                ))}
                <div className="mt-6 flex items-center space-x-6 text-sm">
                  <Link to="/privacy" className="hover:text-blue-500 transition-smooth group flex items-center">
                    <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    <span className="group-hover:translate-x-1 transition-smooth">Privacy Policy</span>
                  </Link>
                  <Link to="/terms" className="hover:text-blue-500 transition-smooth group flex items-center">
                    <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    <span className="group-hover:translate-x-1 transition-smooth">Terms & Conditions</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="animate-fade-in">
              <h4 className="text-xl font-bold mb-6 flex items-center text-blue-900">
                <Award className="w-5 h-5 mr-2 text-blue-500" />
                Our Services
              </h4>
              <div className="space-y-3">
                {services.map((service, index) => (
                  <Link
                    key={index}
                    to={service.path}
                    className="flex text-blue-700/80 hover:text-blue-500 transition-smooth group items-center"
                  >
                    <ArrowRight className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    <span className="group-hover:translate-x-1 transition-smooth">{service.name}</span>
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact & Social */}
            <div className="animate-fade-in">
              <h4 className="text-xl font-bold mb-6 flex items-center text-blue-900">
                <Users className="w-5 h-5 mr-2 text-blue-500" />
                Connect With Us
              </h4>
              
              <div className="space-y-6">
                <div className="space-y-4">
                  <Button 
                    onClick={openWhatsApp}
                    className="w-full bg-green-600 hover:bg-green-700 text-white group"
                  >
                    <MessageCircle className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                    WhatsApp Chat
                  </Button>
                  
                  <Button 
                    asChild
                    variant="outline" 
                    className="w-full border-blue-500/30 text-blue-700 hover:bg-blue-500 hover:text-white group"
                  >
                    <Link to="/contact">
                      <Calendar className="w-5 h-5 mr-2 group-hover:animate-bounce" />
                      Book Consultation
                    </Link>
                  </Button>
                </div>

                <div>
                  <h5 className="font-semibold mb-4">Follow Our Journey</h5>
                  <div className="flex space-x-4">
                    {socialLinks.map((social, index) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={index}
                          href={social.href}
                          className={`w-10 h-10 bg-blue-200 rounded-full flex items-center justify-center transition-all hover:bg-blue-300 hover:scale-110 ${social.color} group`}
                        >
                          <Icon className="w-5 h-5 group-hover:animate-bounce" />
                        </a>
                      );
                    })}
                  </div>
                </div>

                <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                  <div className="flex items-center space-x-2 mb-2">
                    <Award className="w-5 h-5 text-blue-500 animate-pulse" />
                    <span className="font-semibold">Award Winner</span>
                  </div>
                  <p className="text-sm text-blue-700/70">
                    Best Interior Design Firm 2023
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-white/20" />

      {/* Bottom Footer */}
      <div className="py-8">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-blue-700/60">
              <span>Copyright © 2021 HOMEEIISS Pvt Ltd, All Rights Reserved.</span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm">
              <Link to="/privacy" className="hover:text-blue-500 transition-smooth">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-blue-500 transition-smooth">Terms & Conditions</Link>
              <Link to="/sitemap" className="hover:text-blue-500 transition-smooth">
                Sitemap
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
