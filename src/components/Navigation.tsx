import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown, User, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { title: "SERVICES", path: "/services" },
  { title: "PRODUCTS", path: "/products" },
  { title: "TRADE-IN", path: "/trade-in" },
  { title: "ABOUT", path: "/about" },
  { title: "CONTACT", path: "/contact" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = () => {
    navigate('/login', { state: { from: location } });
    setIsOpen(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  const handleDashboard = () => {
    navigate('/dashboard');
    setIsOpen(false);
  }

  return (
    <header className="sticky top-0 z-50">
      <nav className="glass-card max-w-7xl mx-auto m-2 p-2 rounded-lg border-white/20">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="gta-heading text-3xl text-white hover:text-primary transition-colors duration-300">
            LOYAL TECH
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.title}
                to={item.path}
                className="gta-heading text-sm text-white/80 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all duration-300"
              >
                {item.title}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-2">
            {isAuthenticated ? (
              <div className="relative group">
                <Button variant="ghost" className="gta-heading text-white flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>{user?.first_name || 'ACCOUNT'}</span>
                  <ChevronDown className="w-4 h-4 transition-transform duration-300 group-hover:rotate-180" />
                </Button>
                <div className="absolute top-full right-0 mt-2 w-48 p-2 glass-card rounded-md opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                  <button onClick={handleDashboard} className="w-full text-left gta-heading text-sm text-white/80 hover:text-white px-3 py-2 rounded-md flex items-center gap-2">
                    <User className="w-4 h-4" /> Dashboard
                  </button>
                  <button onClick={handleLogout} className="w-full text-left gta-heading text-sm text-red-400 hover:text-red-300 px-3 py-2 rounded-md flex items-center gap-2">
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              </div>
            ) : (
              <Button onClick={handleLogin} variant="ghost" className="gta-heading text-white">
                LOGIN
              </Button>
            )}
            <Button className="gta-heading bg-gradient-to-r from-fuchsia-500 to-cyan-400 text-white hover:scale-105 transition-transform duration-300">
              BOOK A SERVICE
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-white"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden mt-4 pt-4 border-t border-white/10">
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.title}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className="gta-heading text-center text-lg text-white/80 hover:text-white"
                >
                  {item.title}
                </Link>
              ))}
              <div className="pt-4 border-t border-white/20 flex flex-col items-center gap-4">
                {isAuthenticated ? (
                  <>
                    <Button onClick={handleDashboard} variant="ghost" className="gta-heading text-white text-lg">
                      DASHBOARD
                    </Button>
                    <Button onClick={handleLogout} variant="ghost" className="gta-heading text-red-400 text-lg">
                      LOGOUT
                    </Button>
                  </>
                ) : (
                  <Button onClick={handleLogin} variant="ghost" className="gta-heading text-white text-lg">
                    LOGIN
                  </Button>
                )}
                <Button className="gta-heading w-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 text-white">
                  BOOK A SERVICE
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navigation;