import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, ChefHat, Clock, Users } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#09090b] text-gray-400 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-primary/5 blur-[120px] rounded-[100%] pointer-events-none"></div>
      
      {/* Newsletter Section */}
      <div className="border-b border-white/5 relative z-10">
        <div className="container mx-auto px-6 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4 text-white">Get Protocol Updates</h3>
            <p className="text-gray-400 mb-6 font-light">Subscribe to our intelligence feed and never miss a new curated protocol!</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-white/[0.03] border border-white/10 text-white p-3 rounded-xl placeholder:text-gray-600 focus:outline-none focus:border-primary/50 w-full shadow-inner transition-all"
              />
              <button className="btn-primary shrink-0 px-8">Subscribe</button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-primary/10 p-2 rounded-xl">
                <ChefHat className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-xl font-bold premium-text tracking-tight">KitchenBase</h2>
            </div>
            <p className="text-gray-500 mb-6 leading-relaxed text-sm font-light">
              Discover amazing recipes. From quick weeknight dinners to special occasion treats,
              systematize your culinary experience.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Twitter, Youtube].map((Icon, idx) => (
                <a key={idx} href="#" className="bg-white/[0.02] p-2.5 rounded-lg border border-white/5 hover:border-primary/30 hover:bg-white/[0.05] hover:text-primary transition-all text-gray-500">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Recipe Categories */}
          <div>
            <h4 className="font-semibold text-gray-100 mb-5 tracking-wide text-sm uppercase">Protocols</h4>
            <ul className="space-y-3 text-sm">
              {[
                "Breakfast & Brunch",
                "Lunch & Dinner",
                "Desserts & Sweets",
                "Appetizers & Snacks",
                "Beverages & Drinks",
                "Healthy & Diet",
                "Quick & Easy",
              ].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-500 hover:text-primary transition-colors font-light">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-gray-100 mb-5 tracking-wide text-sm uppercase">Directory</h4>
            <ul className="space-y-3 text-sm">
              {["Home", "All Recipes", "About Us", "Contact", "Recipe Submission", "Cooking Tips", "Meal Planning"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-500 hover:text-primary transition-colors font-light">
                      {item}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-gray-100 mb-5 tracking-wide text-sm uppercase">Telemetry</h4>
            <div className="space-y-4 text-sm font-light">
              <div className="flex items-start gap-3 text-gray-500 group">
                <Mail className="h-4 w-4 text-primary mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="hover:text-white transition-colors cursor-pointer">hello@kitchenbase.app</span>
              </div>
              <div className="flex items-start gap-3 text-gray-500 group">
                <Phone className="h-4 w-4 text-primary mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="hover:text-white transition-colors cursor-pointer">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-start gap-3 text-gray-500 group">
                <MapPin className="h-4 w-4 text-primary mt-0.5 group-hover:scale-110 transition-transform" />
                <span className="hover:text-white transition-colors cursor-pointer">123 Culinary Hub, Cloud City</span>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-8 pt-6 border-t border-white/5">
              <div className="grid grid-cols-2 gap-4 text-center glass-card bg-white/[0.01] rounded-xl p-3">
                <div>
                  <div className="flex items-center justify-center gap-1.5 text-primary mb-1">
                    <Clock className="h-3.5 w-3.5" />
                    <span className="font-bold text-gray-200">1000+</span>
                  </div>
                  <p className="text-[10px] uppercase font-semibold tracking-widest text-gray-600">Recipes</p>
                </div>
                <div className="border-l border-white/5">
                  <div className="flex items-center justify-center gap-1.5 text-primary mb-1">
                    <Users className="h-3.5 w-3.5" />
                    <span className="font-bold text-gray-200">50K+</span>
                  </div>
                  <p className="text-[10px] uppercase font-semibold tracking-widest text-gray-600">Agents</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 bg-black/20">
        <div className="container mx-auto px-6 py-5">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light text-gray-600">
            <div>© 2026 KitchenBase. AI Rights Reserved.</div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
