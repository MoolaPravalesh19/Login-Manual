import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Camera } from "lucide-react";

const Account = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [user, setUser] = useState<{
    fullName: string;
    email: string;
    photo?: string;
  } | null>(null);

  useEffect(() => {
    const current = localStorage.getItem("popx_current");
    if (!current) {
      navigate("/login");
      return;
    }
    setUser(JSON.parse(current));
  }, [navigate]);

  const handlePhotoClick = () => {
    fileInputRef.current?.click();
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result as string;
      const updated = { ...user!, photo: base64 };
      setUser(updated);
      localStorage.setItem("popx_current", JSON.stringify(updated));
    };
    reader.readAsDataURL(file);
  };

  const handleLogout = () => {
    localStorage.removeItem("popx_current");
    navigate("/");
  };

  if (!user) return null;

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="w-full max-w-[360px] bg-card rounded-lg min-h-[600px] flex flex-col">
        <div className="border-b border-border px-6 py-4 flex items-center justify-between">
          <h1 className="text-lg font-bold text-card-foreground">Account Settings</h1>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-destructive transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
        <div className="px-6 py-6 flex-1">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative cursor-pointer" onClick={handlePhotoClick}>
              {user.photo ? (
                <img
                  src={user.photo}
                  alt={user.fullName}
                  className="w-16 h-16 rounded-full object-cover"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center text-xl font-bold text-muted-foreground">
                  {user.fullName?.charAt(0)?.toUpperCase() || "U"}
                </div>
              )}
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-primary flex items-center justify-center">
                <Camera className="w-3 h-3 text-primary-foreground" />
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePhotoChange}
              />
            </div>
            <div>
              <p className="font-semibold text-card-foreground">{user.fullName}</p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat, Sed Diam
          </p>
        </div>
      </div>
    </div>
  );
};

export default Account;
