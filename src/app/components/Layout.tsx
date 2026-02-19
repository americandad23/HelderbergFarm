import { Outlet, Link, useLocation } from "react-router";
import { Menu, X, Phone, Mail, MapPin } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About Us" },
    { to: "/activities", label: "Activities" },
    { to: "/venue-hire", label: "Venue Hire" },
    { to: "/tea-garden", label: "Tea Garden" },
    { to: "/accommodation", label: "Accommodation" },
    { to: "/contact", label: "Contact" },
  ];

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Top Info Bar */}
      <div className="bg-emerald-800 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-center justify-center md:justify-between gap-4 text-sm">
            <div className="flex items-center gap-4">
              <a href="tel:0218554308" className="flex items-center gap-2 hover:text-emerald-200 transition-colors">
                <Phone className="h-4 w-4" />
                <span>021 855 4308</span>
              </a>
              <a href="mailto:helderbergfarm@mweb.co.za" className="flex items-center gap-2 hover:text-emerald-200 transition-colors">
                <Mail className="h-4 w-4" />
                <span className="hidden sm:inline">helderbergfarm@mweb.co.za</span>
              </a>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>Somerset West, Western Cape</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white shadow-lg" : "bg-white/95 backdrop-blur-sm"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-emerald-800">Helderberg Farm</span>
                <span className="text-xs text-stone-600 tracking-wider">OUTDOOR ADVENTURE HUB</span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`font-medium transition-colors hover:text-emerald-700 ${
                    location.pathname === link.to
                      ? "text-emerald-700 border-b-2 border-emerald-700"
                      : "text-stone-700"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Button asChild className="bg-emerald-700 hover:bg-emerald-800">
                <Link to="/contact">Plan Your Visit</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 text-stone-700 hover:text-emerald-700 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-stone-200">
            <div className="container mx-auto px-4 py-4">
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={`font-medium py-2 px-4 rounded transition-colors ${
                      location.pathname === link.to
                        ? "bg-emerald-700 text-white"
                        : "text-stone-700 hover:bg-emerald-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
                <Button asChild className="bg-emerald-700 hover:bg-emerald-800 w-full">
                  <Link to="/contact">Plan Your Visit</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Page Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-stone-900 text-white">
        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* About Column */}
            <div>
              <h3 className="text-xl font-bold text-emerald-400 mb-4">Helderberg Farm</h3>
              <p className="text-stone-300 text-sm mb-4">
                Your family-friendly outdoor adventure destination in the heart of Somerset West. Experience nature, fun, and unforgettable memories.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-bold text-emerald-400 mb-4">Quick Links</h4>
              <div className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    className="text-stone-300 hover:text-emerald-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-bold text-emerald-400 mb-4">Contact Us</h4>
              <div className="flex flex-col gap-3 text-sm text-stone-300">
                <a href="tel:+27123456789" className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
                  <Phone className="h-4 w-4" />
                  <span>+27 12 345 6789</span>
                </a>
                <a href="mailto:info@helderbergplaas.co.za" className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
                  <Mail className="h-4 w-4" />
                  <span>info@helderbergplaas.co.za</span>
                </a>
                <div className="flex items-start gap-2">
                  <MapPin className="h-4 w-4 mt-1 flex-shrink-0" />
                  <span>Somerset West<br />Western Cape, South Africa</span>
                </div>
              </div>
            </div>

            {/* Opening Hours */}
            <div>
              <h4 className="font-bold text-emerald-400 mb-4">Opening Hours</h4>
              <div className="text-sm text-stone-300 space-y-2">
                <div>
                  <div className="font-medium">Monday - Friday</div>
                  <div>9:00 AM - 5:00 PM</div>
                </div>
                <div>
                  <div className="font-medium">Saturday - Sunday</div>
                  <div>8:00 AM - 6:00 PM</div>
                </div>
                <div>
                  <div className="font-medium">Public Holidays</div>
                  <div>8:00 AM - 6:00 PM</div>
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-stone-800 mt-8 pt-8 text-center text-sm text-stone-400">
            <p>&copy; 2026 Helderberg Farm. All rights reserved. | helderbergplaas.co.za</p>
          </div>
        </div>
      </footer>
    </div>
  );
}