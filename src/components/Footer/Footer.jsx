import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin, ChefHat, Clock, Users } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-black">
      {/* Newsletter Section */}
      <div className="border-b border-slate-700">
        <div className="container mx-auto px-6 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-4 text-orange-500">Get Weekly Recipe Updates</h3>
            <p className="text-slate-300 mb-6">Subscribe to our newsletter and never miss a delicious recipe!</p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-slate-800 border-slate-600 text-white p-3 rounded-xl placeholder:text-slate-400"
              />
              <button className="bg-orange-600 hover:bg-orange-700 text-white p-3 rounded-xl">Subscribe</button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <ChefHat className="h-8 w-8 text-orange-500" />
              <h2 className="text-2xl font-bold text-white">
                Food<span className="text-orange-500">Cuisines</span>
              </h2>
            </div>
            <p className="text-slate-300 mb-6 leading-relaxed">
              Discover amazing recipes from around the world. From quick weeknight dinners to special occasion treats,
              we've got you covered.
            </p>
            <div className="flex gap-3">
              <a href="#" className="bg-blue-600 p-2 rounded-lg hover:bg-blue-700 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="bg-pink-600 p-2 rounded-lg hover:bg-pink-700 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-sky-500 p-2 rounded-lg hover:bg-sky-600 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="bg-red-600 p-2 rounded-lg hover:bg-red-700 transition-colors">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Recipe Categories */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-orange-400">Recipe Categories</h4>
            <ul className="space-y-2">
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
                  <a href="#" className="text-slate-300 hover:text-orange-400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-orange-400">Quick Links</h4>
            <ul className="space-y-2">
              {["Home", "All Recipes", "About Us", "Contact", "Recipe Submission", "Cooking Tips", "Meal Planning"].map(
                (item) => (
                  <li key={item}>
                    <a href="#" className="text-slate-300 hover:text-orange-400 transition-colors">
                      {item}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4 text-orange-400">Get In Touch</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-slate-300">
                <Mail className="h-5 w-5 text-orange-500" />
                <span>hello@foodcuisines.com</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <Phone className="h-5 w-5 text-orange-500" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300">
                <MapPin className="h-5 w-5 text-orange-500" />
                <span>123 Culinary Street, Food City</span>
              </div>
            </div>

            {/* Stats */}
            <div className="mt-6 pt-6 border-t border-slate-700">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="flex items-center justify-center gap-1 text-orange-400 mb-1">
                    <Clock className="h-4 w-4" />
                    <span className="font-semibold">1000+</span>
                  </div>
                  <p className="text-xs text-slate-400">Recipes</p>
                </div>
                <div>
                  <div className="flex items-center justify-center gap-1 text-orange-400 mb-1">
                    <Users className="h-4 w-4" />
                    <span className="font-semibold">50K+</span>
                  </div>
                  <p className="text-xs text-slate-400">Happy Cooks</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-700">
        <div className="container mx-auto px-6 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-slate-400 text-sm">© 2025 FoodCuisines. All rights reserved.</div>
            <div className="flex gap-6 text-sm">
              <a href="#" className="text-slate-400 hover:text-orange-400 transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="text-slate-400 hover:text-orange-400 transition-colors">
                Terms of Service
              </a>
              <a href="#" className="text-slate-400 hover:text-orange-400 transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
