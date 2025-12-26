import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import ThemeToggle from "@/components/ThemeToggle";
import userImage from "@/assets/user.png";
import logoutImage from "@/assets/logout.png";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleUserClick = () => {
    if (isAuthenticated) {
      // If user is logged in, show logout option or user profile
      // For now, we'll just logout
      logout();
    } else {
      // If user is not logged in, redirect to login with current location
      navigate('/login', { state: { from: location } });
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleBookService = () => {
    if (isAuthenticated) {
      navigate('/checkout');
    } else {
      navigate('/login', { state: { from: { pathname: '/checkout' } } });
    }
  };

  const navItems = [
    {
      title: "Services",
      path: "/services",
      dropdown: [
        { label: "Laptop Repair", path: "/services#laptop-repair" },
        { label: "Screen Replacement", path: "/services#screen-replacement" },
        { label: "Data Recovery", path: "/services#data-recovery" },
        { label: "Hardware Upgrades", path: "/services#hardware-upgrades" },
      ],
    },
    {
      title: "Products",
      path: "/products",
      dropdown: [
        { label: "Refurbished Laptops", path: "/products#laptops" },
        { label: "Mobile Devices", path: "/products#mobile" },
        { label: "Accessories", path: "/products#accessories" },
      ],
    },
    {
      title: "Trade-In",
      path: "/trade-in",
    },
    {
      title: "About",
      path: "/about",
    },
    {
      title: "Contact",
      path: "/contact",
    },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 border-b border-border/50 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-display font-bold">
              <span className="text-white">Loyal</span>
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Tech</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <div key={item.title} className="relative group">
                <Link
                  to={item.path}
                  className="px-4 py-2 text-sm font-medium text-foreground/80 hover:text-primary transition-all duration-300 flex items-center gap-1 relative after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-0 after:h-0.5 after:bg-brand-gradient after:transition-all after:duration-300 hover:after:w-full"
                >
                  {item.title}
                  {item.dropdown && <ChevronDown className="h-4 w-4" />}
                </Link>
                
                {item.dropdown && (
                  <div className="absolute left-0 mt-0 w-56 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 bg-card/95 backdrop-blur-xl border border-primary/20 rounded-xl shadow-glow-sm z-50">
                    <div className="py-2">
                      {item.dropdown.map((subItem) => (
                        <a
                          key={subItem.label}
                          href={subItem.path}
                          className="block px-4 py-2 text-sm text-foreground/80 hover:text-primary hover:bg-primary/10 transition-all duration-200"
                        >
                          {subItem.label}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* CTA Button & Theme Toggle */}
          <div className="hidden md:flex items-center gap-2">
            <ThemeToggle />
            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => navigate('/dashboard')}
                  className="text-sm text-muted-foreground hover:text-foreground"
                >
                  Dashboard
                </Button>
                <span className="text-sm text-muted-foreground">
                  Welcome, {user?.first_name || user?.email}
                </span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="relative"
                  onClick={handleLogout}
                  title="Logout"
                >
                  <img 
                    src={logoutImage} 
                    alt="Logout" 
                    className="h-6 w-6 rounded-full"
                  />
                </Button>
              </div>
            ) : (
              <Button 
                variant="ghost" 
                size="icon" 
                className="relative"
                onClick={handleUserClick}
                title="Login"
              >
                <img 
                  src={userImage} 
                  alt="User" 
                  className="h-6 w-6 rounded-full"
                />
              </Button>
            )}
            <Button 
              onClick={handleBookService}
              className="bg-brand-gradient hover:shadow-glow hover:scale-105 transition-all duration-300 border-0"
            >
              Book Service
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-foreground"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="md:hidden border-t border-border">
          <div className="px-4 py-4 space-y-2">
            {navItems.map((item) => (
              <div key={item.title}>
                <Link
                  to={item.path}
                  className="block px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-md"
                  onClick={() => setIsOpen(false)}
                >
                  {item.title}
                </Link>
                {item.dropdown && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.dropdown.map((subItem) => (
                      <a
                        key={subItem.label}
                        href={subItem.path}
                        className="block px-4 py-2 text-sm text-muted-foreground hover:bg-muted rounded-md"
                        onClick={() => setIsOpen(false)}
                      >
                        {subItem.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-4 space-y-2">
              <div className="flex justify-center pb-2">
                <ThemeToggle />
              </div>
              <div className="flex justify-center pb-2">
                {isAuthenticated ? (
                  <div className="flex flex-col items-center gap-2">
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={() => {
                        navigate('/dashboard');
                        setIsOpen(false);
                      }}
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      Dashboard
                    </Button>
                    <span className="text-sm text-muted-foreground">
                      Welcome, {user?.first_name || user?.email}
                    </span>
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="relative"
                      onClick={() => {
                        handleLogout();
                        setIsOpen(false);
                      }}
                      title="Logout"
                    >
                      <img 
                        src={logoutImage} 
                        alt="Logout" 
                        className="h-6 w-6 rounded-full"
                      />
                    </Button>
                  </div>
                ) : (
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="relative"
                    onClick={() => {
                      handleUserClick();
                      setIsOpen(false);
                    }}
                    title="Login"
                  >
                    <img 
                      src={userImage} 
                      alt="User" 
                      className="h-6 w-6 rounded-full"
                    />
                  </Button>
                )}
              </div>
              <Button onClick={() => {
                handleBookService();
                setIsOpen(false);
              }} className="w-full">
                Book Service
              </Button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navigation;