import React, { useState } from 'react';
import { MessageCircle, X, Send, Calculator, Home, Sofa, Bed, ChefHat } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ServiceOption {
  id: string;
  name: string;
  icon: React.ElementType;
  basePrice: number;
  description: string;
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "Hello! I'm your Home Masters design assistant. I can help you estimate costs for your interior design project. What type of space are you looking to design?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [showEstimator, setShowEstimator] = useState(false);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const serviceOptions: ServiceOption[] = [
    {
      id: 'kitchen',
      name: 'Kitchen Design',
      icon: ChefHat,
      basePrice: 15000,
      description: 'Complete kitchen renovation including cabinets, countertops, and appliances'
    },
    {
      id: 'living-room',
      name: 'Living Room',
      icon: Sofa,
      basePrice: 8000,
      description: 'Living room design with furniture, lighting, and decor'
    },
    {
      id: 'bedroom',
      name: 'Bedroom Design',
      icon: Bed,
      basePrice: 6000,
      description: 'Bedroom makeover with furniture, bedding, and accessories'
    },
    {
      id: 'full-home',
      name: 'Full Home Design',
      icon: Home,
      basePrice: 25000,
      description: 'Complete home interior design for all living spaces'
    }
  ];

  const sendMessage = () => {
    if (!inputValue.trim()) return;

    const newUserMessage: Message = {
      id: messages.length + 1,
      text: inputValue,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newUserMessage]);

    // Simulate bot response
    setTimeout(() => {
      let botResponse = '';
      const lowerInput = inputValue.toLowerCase();

      if (lowerInput.includes('cost') || lowerInput.includes('price') || lowerInput.includes('estimate')) {
        botResponse = "I'd be happy to help you with a cost estimate! Please use our Cost Estimator tool below to get a detailed breakdown.";
        setShowEstimator(true);
      } else if (lowerInput.includes('kitchen')) {
        botResponse = "Great choice! Kitchen designs are our specialty. We offer both U-shaped and L-shaped kitchen designs. Would you like to see our cost estimator for kitchen projects?";
      } else if (lowerInput.includes('bedroom')) {
        botResponse = "Bedroom designs create the perfect sanctuary for rest. We focus on comfort, style, and functionality. Let me show you our pricing options.";
      } else if (lowerInput.includes('living room')) {
        botResponse = "Living rooms are the heart of the home! We create spaces that are both beautiful and functional for family gatherings.";
      } else if (lowerInput.includes('commercial')) {
        botResponse = "We excel in commercial interior design for offices, restaurants, and retail spaces. Each project is customized to your brand and needs.";
      } else {
        botResponse = "Thank you for your message! I can help you with kitchen designs, living rooms, bedrooms, and cost estimates. What specific area interests you most?";
      }

      const botMessage: Message = {
        id: messages.length + 2,
        text: botResponse,
        sender: 'bot',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    }, 1000);

    setInputValue('');
  };

  const toggleService = (serviceId: string) => {
    setSelectedServices(prev => 
      prev.includes(serviceId)
        ? prev.filter(id => id !== serviceId)
        : [...prev, serviceId]
    );
  };

  const calculateEstimate = () => {
    const total = selectedServices.reduce((sum, serviceId) => {
      const service = serviceOptions.find(s => s.id === serviceId);
      return sum + (service?.basePrice || 0);
    }, 0);

    const estimateMessage: Message = {
      id: messages.length + 1,
      text: `Based on your selections, here's your estimated cost: $${total.toLocaleString()}. This includes all selected services with our premium design package. Would you like to schedule a consultation to discuss your project in detail?`,
      sender: 'bot',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, estimateMessage]);
    setShowEstimator(false);
    setSelectedServices([]);
  };

  return (
    <>
      {/* Chat Button */}
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 left-6 z-50 w-16 h-16 rounded-full bg-gradient-hero hover:shadow-glow transition-luxury shadow-luxury"
        size="icon"
      >
        <MessageCircle className="h-8 w-8 text-primary-foreground" />
      </Button>

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 left-6 z-50 w-96 h-[600px] shadow-luxury border-border bg-card">
          <CardHeader className="bg-gradient-hero text-primary-foreground rounded-t-lg">
            <div className="flex justify-between items-center">
              <CardTitle className="text-lg font-semibold">Home Masters Assistant</CardTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsOpen(false)}
                className="hover:bg-white/20 text-primary-foreground"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-0 h-full flex flex-col">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-80">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] p-3 rounded-lg ${
                      message.sender === 'user'
                        ? 'bg-gradient-hero text-primary-foreground'
                        : 'bg-secondary text-secondary-foreground'
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                    <p className="text-xs opacity-70 mt-1">
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Cost Estimator */}
            {showEstimator && (
              <div className="p-4 border-t border-border bg-muted/50">
                <div className="flex items-center space-x-2 mb-3">
                  <Calculator className="h-4 w-4 text-warm-gold" />
                  <h4 className="font-semibold text-sm">Cost Estimator</h4>
                </div>
                
                <div className="grid grid-cols-1 gap-2 mb-3">
                  {serviceOptions.map((service) => {
                    const Icon = service.icon;
                    const isSelected = selectedServices.includes(service.id);
                    
                    return (
                      <div
                        key={service.id}
                        onClick={() => toggleService(service.id)}
                        className={`p-3 rounded-lg border cursor-pointer transition-smooth ${
                          isSelected
                            ? 'border-warm-gold bg-warm-gold/10'
                            : 'border-border hover:border-warm-gold/50'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Icon className={`h-4 w-4 ${isSelected ? 'text-warm-gold' : 'text-muted-foreground'}`} />
                            <span className="text-sm font-medium">{service.name}</span>
                          </div>
                          <Badge variant={isSelected ? 'default' : 'secondary'}>
                            ${service.basePrice.toLocaleString()}
                          </Badge>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {selectedServices.length > 0 && (
                  <Button
                    onClick={calculateEstimate}
                    className="w-full bg-gradient-hero hover:shadow-glow transition-luxury"
                  >
                    Get Estimate (${selectedServices.reduce((sum, id) => {
                      const service = serviceOptions.find(s => s.id === id);
                      return sum + (service?.basePrice || 0);
                    }, 0).toLocaleString()})
                  </Button>
                )}
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-border">
              <div className="flex space-x-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Ask about our services..."
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  className="flex-1"
                />
                <Button
                  onClick={sendMessage}
                  size="icon"
                  className="bg-gradient-hero hover:shadow-glow transition-luxury"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </>
  );
};

export default ChatBot;