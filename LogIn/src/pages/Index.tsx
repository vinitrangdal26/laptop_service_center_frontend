import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-muted to-secondary">
      <div className="text-center space-y-6">
        <h1 className="mb-4 text-4xl font-bold text-foreground">Welcome</h1>
        <p className="text-xl text-muted-foreground">Start your journey with us</p>
        <Button 
          onClick={() => navigate("/auth")}
          size="lg"
          className="mt-6"
        >
          Sign In / Register
        </Button>
      </div>
    </div>
  );
};

export default Index;
