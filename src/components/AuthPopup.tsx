import { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

const AuthPopup = () => {
  const [showPopup, setShowPopup] = useState(false);
  const [timeLeft, setTimeLeft] = useState(10); // Countdown timer
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Only show popup if user is not authenticated and not already on login page
    if (!isAuthenticated && location.pathname !== '/login') {
      const timer = setTimeout(() => {
        setShowPopup(true);
        startCountdown();
      }, 30000); // 30 seconds

      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, location.pathname]);

  const startCountdown = () => {
    const countdown = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(countdown);
          handleRedirectToLogin();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleRedirectToLogin = () => {
    navigate('/login', { state: { from: location } });
    setShowPopup(false);
  };

  const handleStayOnPage = () => {
    setShowPopup(false);
    // Reset the timer for another 30 seconds
    setTimeout(() => {
      if (!isAuthenticated && location.pathname !== '/login') {
        setShowPopup(true);
        setTimeLeft(10);
        startCountdown();
      }
    }, 30000);
  };

  const handleLoginNow = () => {
    handleRedirectToLogin();
  };

  if (!showPopup) return null;

  return (
    <Dialog open={showPopup} onOpenChange={setShowPopup}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Login Required</DialogTitle>
          <DialogDescription>
            You need to be logged in to access all features of our website. 
            You'll be redirected to the login page in {timeLeft} seconds.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col gap-3 mt-4">
          <Button onClick={handleLoginNow} className="w-full">
            Login Now
          </Button>
          <Button variant="outline" onClick={handleStayOnPage} className="w-full">
            Stay on Page
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AuthPopup;
