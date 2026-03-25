import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="w-full max-w-[360px] bg-card rounded-lg px-6 py-10 flex flex-col justify-end min-h-[600px]">
        <div className="mt-auto">
          <h1 className="text-2xl font-bold text-card-foreground mb-2">
            Welcome to PopX
          </h1>
          <p className="text-muted-foreground text-sm mb-8">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit
          </p>
          <Button
            onClick={() => navigate("/register")}
            className="w-full mb-3 h-11 text-sm font-semibold"
          >
            Create Account
          </Button>
          <Button
            onClick={() => navigate("/login")}
            variant="secondary"
            className="w-full h-11 text-sm font-semibold"
          >
            Already Registered? Login
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Index;
