import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { User, Mail, Lock, ArrowRight } from "lucide-react";

const InputField = ({ label, name, type, placeholder, value, onChange, icon: Icon }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-1.5">{label}</label>
    <div className="relative group">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-focus-within:text-slate-800 transition-colors">
        <Icon size={18} />
      </div>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required
        className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-slate-800 focus:border-transparent outline-none transition-all duration-200 text-sm placeholder-gray-400 text-gray-900"
      />
    </div>
  </div>
);

const SubmitButton = ({ children, isLoading }) => (
  <button
    disabled={isLoading}
    className="w-full flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-medium py-2.5 rounded-lg transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed mt-6"
  >
    {children}
    {!isLoading && <ArrowRight size={18} />}
  </button>
);

function Register() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await api.post("/auth/register", formData);
      alert("Registration successful");
      navigate("/");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-white">
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-gray-50/50">
        <div className="w-full max-w-md bg-white p-8 sm:p-10 rounded-2xl shadow-xl border border-gray-100">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900 mb-2">Join Digital Wardrobe</h2>
            <p className="text-gray-500">Start your style journey today</p>
          </div>

          <form onSubmit={handleSubmit}>
            <InputField
              label="Full Name"
              name="name"
              type="text"
              placeholder="John Doe"
              value={formData.name}
              onChange={handleChange}
              icon={User}
            />

            <InputField
              label="Email Address"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              icon={Mail}
            />

            <InputField
              label="Password"
              name="password"
              type="password"
              placeholder="Create a strong password"
              value={formData.password}
              onChange={handleChange}
              icon={Lock}
            />

            <div className="flex items-start mt-4 mb-2">
              <input 
                type="checkbox" 
                required 
                className="mt-1 w-4 h-4 rounded border-gray-300 text-slate-900 focus:ring-slate-900" 
              />
              <span className="ml-2 text-sm text-gray-500">
                I agree to the <a href="#" className="text-slate-900 underline">Terms of Service</a> and <a href="#" className="text-slate-900 underline">Privacy Policy</a>
              </span>
            </div>

            <SubmitButton isLoading={isLoading}>
              {isLoading ? "Creating Account..." : "Create Account"}
            </SubmitButton>

            <p className="text-center mt-8 text-sm text-gray-500">
              Already have an account?{" "}
              <Link to="/" className="font-semibold text-slate-900 hover:underline">
                Sign In
              </Link>
            </p>
          </form>
        </div>
      </div>

      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-bl from-slate-900/90 to-slate-800/40 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=2074&auto=format&fit=crop" 
          alt="Fashion Collection" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="relative z-20 flex flex-col justify-end h-full p-16 text-white pb-24">
          <h2 className="text-4xl font-bold mb-4 font-serif">Elevate Your Style</h2>
          <p className="text-lg text-slate-200 max-w-md leading-relaxed">
            Join thousands of users organizing their wardrobes digitally. Smart styling, outfit planning, and effortless organization await.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Register;