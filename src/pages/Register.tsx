import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    isAgency: "yes",
  });

  const update = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("popx_users") || "[]");
    users.push(form);
    localStorage.setItem("popx_users", JSON.stringify(users));
    localStorage.setItem("popx_current", JSON.stringify(form));
    navigate("/account");
  };

  const fields = [
    { key: "fullName", label: "Full Name*", placeholder: "Full Name*", type: "text" },
    { key: "phone", label: "Phone number*", placeholder: "Phone number*", type: "tel" },
    { key: "email", label: "Email address*", placeholder: "Email address*", type: "email" },
    { key: "password", label: "Password*", placeholder: "Password*", type: "password" },
    { key: "company", label: "Company name", placeholder: "Company name", type: "text" },
  ];

  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="w-full max-w-[360px] bg-card rounded-lg px-6 pt-8 pb-6 min-h-[600px]">
        <button onClick={() => navigate(-1)} className="mb-4 text-card-foreground">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-bold text-card-foreground mb-6">
          Create your PopX account
        </h1>
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {fields.map((f) => (
            <div key={f.key} className="relative">
              <label className="absolute -top-2.5 left-3 bg-card px-1 text-xs text-primary font-medium">
                {f.label}
              </label>
              <input
                type={f.type}
                placeholder={f.placeholder}
                value={form[f.key as keyof typeof form]}
                onChange={(e) => update(f.key, e.target.value)}
                required={f.label.includes("*")}
                className="w-full border border-border rounded-md px-3 py-2.5 text-sm text-card-foreground placeholder:text-muted-foreground bg-card outline-none focus:border-primary"
              />
            </div>
          ))}

          <div>
            <p className="text-sm text-card-foreground mb-3">Are you an Agency?</p>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 text-sm text-card-foreground cursor-pointer">
                <input
                  type="radio"
                  name="agency"
                  checked={form.isAgency === "yes"}
                  onChange={() => update("isAgency", "yes")}
                  className="w-4 h-4 accent-primary"
                />
                Yes
              </label>
              <label className="flex items-center gap-2 text-sm text-card-foreground cursor-pointer">
                <input
                  type="radio"
                  name="agency"
                  checked={form.isAgency === "no"}
                  onChange={() => update("isAgency", "no")}
                  className="w-4 h-4 accent-primary"
                />
                No
              </label>
            </div>
          </div>

          <Button type="submit" className="w-full h-11 text-sm font-semibold mt-1">
            Create Account
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Register;
