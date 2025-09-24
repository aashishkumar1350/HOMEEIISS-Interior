import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import {
  MapPin, Phone, Mail, Clock, MessageCircle, Send, User, Home, Calendar
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Card, CardContent, CardHeader, CardTitle
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    budget: '',
    message: ''
  });

  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { name, email, phone, service, budget, message } = formData;

    if (!name || !email || !message) {
      toast({
        title: 'Please fill in required fields',
        description: 'Name, email, and message are required.',
        variant: 'destructive'
      });
      return;
    }

    // Format WhatsApp message
    const whatsAppMessage = `
🏠 *New Interior Design Inquiry - HOMEEIISS*

👤 *Client Details:*
• Name: ${name}
• Email: ${email}
• Phone: ${phone || 'Not Provided'}

🎨 *Project Information:*
• Service: ${service || 'Not Selected'}
• Budget: ${budget || 'Not Specified'}

💬 *Project Details:*
${message}

---
*Sent via Website Contact Form*
    `;

    const encodedMessage = encodeURIComponent(whatsAppMessage.trim());
    const whatsappNumber = '919971873193'; // Using the main number from Home.tsx

    // Open WhatsApp in a new tab
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');

    toast({
      title: 'Opening WhatsApp...',
      description: 'Your message is ready to send on WhatsApp!',
    });

    // Reset form after a short delay
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        budget: '',
        message: ''
      });
    }, 1000);
  };

  const serviceOptions = [
    'Kitchen Design',
    'Living Room Design',
    'Bedroom Design',
    'Full Home Design',
    'Commercial Design',
    '3D Visualization',
    'Consultation Only'
  ];

  const budgetRanges = [
    'Under $10,000',
    '$10,000 - $25,000',
    '$25,000 - $50,000',
    '$50,000 - $100,000',
    'Over $100,000',
    'Not Sure / Consultation Needed'
  ];

  return (
    <div className="min-h-screen pt-20">
      <Helmet>
        <title>Contact HOMEEIISS | Interior Designer in Noida</title>
        <meta name="description" content="Contact HOMEEIISS Interiors in Noida for free consultation, quotes, and site visits." />
      </Helmet>

      <section className="py-20 bg-gradient-hero text-primary-foreground text-center">
        <div className="container mx-auto px-4">
          <Badge className="mb-6 bg-white/20 border-0 text-primary-foreground">Get In Touch</Badge>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Let's Bring Your Vision to Life</h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl mx-auto">
            Ready to transform your space? We'd love to hear about your project and help bring your dream interior to life.
          </p>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card className="border-0 shadow-luxury bg-gradient-card">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-card-foreground flex items-center">
                  <Send className="w-6 h-6 mr-3 text-warm-gold" />
                  Send Us a Message (via WhatsApp)
                </CardTitle>
                <p className="text-muted-foreground">
                  Fill out the form below. You'll be redirected to WhatsApp to send your message.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center">
                        <User className="w-4 h-4 mr-2" />
                        Full Name *
                      </label>
                      <Input
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center">
                        <Mail className="w-4 h-4 mr-2" />
                        Email Address *
                      </label>
                      <Input
                        type="email"
                        placeholder="your.email@example.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium flex items-center">
                      <Phone className="w-4 h-4 mr-2" />
                      Phone Number
                    </label>
                    <Input
                      type="tel"
                      placeholder="+91 9876543210"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center">
                        <Home className="w-4 h-4 mr-2" />
                        Service Type
                      </label>
                      <Select value={formData.service} onValueChange={(value) => handleInputChange('service', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                        <SelectContent>
                          {serviceOptions.map((service) => (
                            <SelectItem key={service} value={service}>{service}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium flex items-center">
                        <Calendar className="w-4 h-4 mr-2" />
                        Budget Range
                      </label>
                      <Select value={formData.budget} onValueChange={(value) => handleInputChange('budget', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          {budgetRanges.map((budget) => (
                            <SelectItem key={budget} value={budget}>{budget}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium">Project Details *</label>
                    <Textarea
                      placeholder="Tell us about your project, timeline, and any specific requirements..."
                      rows={5}
                      value={formData.message}
                      onChange={(e) => handleInputChange('message', e.target.value)}
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full bg-gradient-hero hover:shadow-glow text-lg py-6">
                    Send on WhatsApp <Send className="w-5 h-5 ml-2" />
                  </Button>
                  
                  {/* Test Button */}
                  <Button 
                    type="button"
                    variant="outline"
                    onClick={() => {
                      const testMessage = `🏠 *Test Message - HOMEEIISS*

👤 *Client Details:*
• Name: Test User
• Email: test@example.com
• Phone: 9876543210

🎨 *Project Information:*
• Service: Kitchen Design
• Budget: $25,000 - $50,000

💬 *Project Details:*
This is a test message to verify WhatsApp integration is working properly.

---
*Sent via Website Contact Form - Test*`;

                      const encodedMessage = encodeURIComponent(testMessage.trim());
                      const whatsappNumber = '919971873193';
                      window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, '_blank');
                      
                      toast({
                        title: 'Test WhatsApp opened!',
                        description: 'Check if the test message appears correctly.',
                      });
                    }}
                    className="w-full mt-2"
                  >
                    Test WhatsApp Integration
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Optional: You can keep/remove additional info column */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
  