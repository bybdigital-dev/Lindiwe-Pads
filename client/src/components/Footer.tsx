import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter, FaWhatsapp } from "react-icons/fa";
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h3 className="text-xl font-bold mb-4 text-primary">Lindiwe Sanitary Pads</h3>
            <p className="text-background/80 mb-4 leading-relaxed">
              Taking Back the Menstrual Economy. Revolutionising Sanitary Health Globally.
            </p>
            <div className="flex space-x-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-facebook"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover-elevate transition-all"
              >
                <FaFacebook className="w-5 h-5 text-background" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-instagram"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover-elevate transition-all"
              >
                <FaInstagram className="w-5 h-5 text-background" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-linkedin"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover-elevate transition-all"
              >
                <FaLinkedin className="w-5 h-5 text-background" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-twitter"
                className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover-elevate transition-all"
              >
                <FaTwitter className="w-5 h-5 text-background" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-background">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/"
                  className="text-background/80 hover:text-primary transition-colors"
                  data-testid="footer-link-home"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-background/80 hover:text-primary transition-colors"
                  data-testid="footer-link-about"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/brand-story"
                  className="text-background/80 hover:text-primary transition-colors"
                  data-testid="footer-link-brand-story"
                >
                  Our Brand Story
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="text-background/80 hover:text-primary transition-colors"
                  data-testid="footer-link-products"
                >
                  Products
                </Link>
              </li>
              <li>
                <Link
                  href="/reseller"
                  className="text-background/80 hover:text-primary transition-colors"
                  data-testid="footer-link-reseller"
                >
                  Become a Reseller
                </Link>
              </li>
              <li>
                <Link
                  href="/buy-to-donate"
                  className="text-background/80 hover:text-primary transition-colors"
                  data-testid="footer-link-buy-to-donate"
                >
                  Buy to Donate
                </Link>
              </li>
            </ul>
          </div>


          <div>
            <h4 className="text-lg font-semibold mb-4 text-background">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-background/80 text-sm">
                  Stand 1819 Limeroc,
                  Industrial Park,
                  Knoppieslaagte, Centurion,
                  Gauteng,
                  South Africa,
                  0035
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="tel:+27793834112" className="text-background/80 text-sm hover:text-primary transition-colors" data-testid="link-phone">
                  +27 79 383 4112
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-primary flex-shrink-0" />
                <a href="mailto:info@lindiwepads.co.za" className="text-background/80 text-sm hover:text-primary transition-colors" data-testid="link-email">
                  info@lindiwepads.co.za
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Clock className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span className="text-background/80 text-sm">
                  Mon - Fri: 8:00 AM - 5:00 PM
                </span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 text-background">Get In Touch</h4>
            <p className="text-background/80 text-sm mb-4">
              Have questions? Chat with us on WhatsApp!
            </p>
            <a
              href="https://wa.me/27793834112"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="button-whatsapp-footer"
              className="inline-flex items-center space-x-2 bg-primary text-primary-foreground px-6 py-3 rounded-full hover-elevate active-elevate-2 transition-all font-medium"
            >
              <FaWhatsapp className="w-5 h-5" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="border-t border-background/20 mt-12 pt-8 text-center">
          <p className="text-background/60 text-sm">
            © {new Date().getFullYear()} Lindiwe Sanitary Pads. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
