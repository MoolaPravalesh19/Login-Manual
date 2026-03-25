import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("popx_users") || "[]");
    const user = users.find(
      (u: { email: string; password: string }) =>
        u.email === email && u.password === password
    );
    if (user) {
      localStorage.setItem("popx_current", JSON.stringify(user));
      navigate("/account");
    } else {
      alert("Invalid credentials");
    }
  };

  const isDisabled = !email || !password;

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="w-full max-w-[360px] bg-card rounded-lg px-6 pt-8 pb-6 min-h-[600px]">
        <button onClick={() => navigate(-1)} className="mb-4 text-card-foreground">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-card-foreground mb-1">
          Signin to your PopX account
        </h1>
        <p className="text-muted-foreground text-sm mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit
        </p>
        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div className="relative">
            <label className="absolute -top-2.5 left-3 bg-card px-1 text-xs text-primary font-medium">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-border rounded-md px-3 py-2.5 text-sm text-card-foreground placeholder:text-muted-foreground bg-card outline-none focus:border-primary"
            />
          </div>
          <div className="relative">
            <label className="absolute -top-2.5 left-3 bg-card px-1 text-xs text-primary font-medium">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-border rounded-md px-3 py-2.5 text-sm text-card-foreground placeholder:text-muted-foreground bg-card outline-none focus:border-primary"
            />
          </div>
          <Button
            type="submit"
            disabled={isDisabled}
            className="w-full h-11 text-sm font-semibold mt-2"
            variant={isDisabled ? "outline" : "default"}
          >
            Login
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Login;
