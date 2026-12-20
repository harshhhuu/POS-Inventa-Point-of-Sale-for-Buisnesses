import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-card text-card-foreground border-t">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center mb-4">
              <div className="h-8 w-8 rounded-md bg-primary flex items-center justify-center mr-2">
                <span className="text-primary-foreground font-bold text-lg">I</span>
              </div>
              <span className="font-display text-foreground font-bold text-xl">Inventa POS</span>
            </div>
            <p className="mb-4 text-muted-foreground max-w-md">
              Empowering retailers with smart point-of-sale solutions that streamline operations, 
              boost sales, and enhance customer experiences.
            </p>
            <div className="flex space-x-4 mb-6">
              <a href="#contact" aria-label="Facebook" className="text-muted-foreground hover:text-foreground transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#contact" aria-label="Twitter" className="text-muted-foreground hover:text-foreground transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#contact" aria-label="Instagram" className="text-muted-foreground hover:text-foreground transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#contact" aria-label="LinkedIn" className="text-muted-foreground hover:text-foreground transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#contact" aria-label="YouTube" className="text-muted-foreground hover:text-foreground transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
            
            {/* Newsletter */}
            <div>
              <label htmlFor="newsletter-email" className="block text-foreground font-medium mb-3">
                Subscribe to our newsletter
              </label>
              <div className="flex">
                <input
                  id="newsletter-email"
                  name="newsletterEmail"
                  type="email"
                  autoComplete="email"
                  placeholder="Your email address" 
                  className="bg-background text-foreground px-4 py-2 rounded-l-md focus:outline-none focus:ring-1 focus:ring-primary flex-grow border border-input"
                />
                <Button type="button" aria-label="Subscribe" className="rounded-l-none">
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-foreground font-medium text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Home</a></li>
              <li><a href="#features" className="text-muted-foreground hover:text-foreground transition-colors">Features</a></li>
              <li><a href="#demo" className="text-muted-foreground hover:text-foreground transition-colors">Live Terminal</a></li>
              <li><a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Pricing</a></li>
              <li><a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors">FAQ</a></li>
              <li><a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">Contact</a></li>
            </ul>
          </div>
          
          {/* Resources */}
          <div>
            <h4 className="text-foreground font-medium text-lg mb-4">Workspace</h4>
            <ul className="space-y-2">
              <li><a href="/auth/login" className="text-muted-foreground hover:text-foreground transition-colors">Sign In</a></li>
              <li><a href="/auth/onboarding" className="text-muted-foreground hover:text-foreground transition-colors">Store Onboarding</a></li>
              <li><a href="#demo" className="text-muted-foreground hover:text-foreground transition-colors">Interactive Demo</a></li>
              <li><a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors">Plans &amp; Calculator</a></li>
              <li><a href="#faq" className="text-muted-foreground hover:text-foreground transition-colors">Help &amp; FAQ</a></li>
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="text-foreground font-medium text-lg mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Mail className="h-5 w-5 mr-2 mt-0.5 text-muted-foreground" />
                <span className="text-muted-foreground">support@inventapos.com</span>
              </li>
              <li className="text-muted-foreground">
                <p>123 Tech Park, Whitefield</p>
                <p>Bangalore, Karnataka 560066</p>
              </li>
              <li className="text-muted-foreground">
                <p>+91 98765 43210</p>
              </li>
            </ul>
          </div>
        </div>
      </div>
      
      {/* Bottom Footer */}
      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="md:flex md:items-center md:justify-between">
            <div className="text-sm text-muted-foreground">
              <p>&copy; {currentYear} Inventa POS. All rights reserved.</p>
            </div>
            <div className="flex space-x-6 mt-4 md:mt-0 text-sm">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Terms of Service</a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Cookie Policy</a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors">Sitemap</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;