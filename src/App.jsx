import React, { useState } from 'react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const products = [
    {
      icon: "fa-solid fa-fan",
      name: "Premium Fans",
      description: "Energy-efficient ceiling, table & exhaust fans",
      price: "₹1,999",
      gradient: "from-cyan-400 to-blue-500",
      features: ["5-year warranty", "Energy efficient", "Quiet operation"]
    },
    {
      icon: "fa-solid fa-wind",
      name: "Air Coolers",
      description: "High-performance desert & room coolers",
      price: "₹8,499",
      gradient: "from-purple-400 to-pink-500",
      features: ["70L capacity", "Remote control", "Ice chamber"]
    },
    {
      icon: "fa-solid fa-bolt",
      name: "Electrical Essentials",
      description: "Premium wires, switches, and LED solutions",
      price: "₹299",
      gradient: "from-yellow-400 to-orange-500",
      features: ["Fire resistant", "Copper wiring", "5-year guarantee"]
    },
    {
      icon: "fa-solid fa-lightbulb",
      name: "Smart Lighting",
      description: "LED bulbs, strips, and decorative lights",
      price: "₹149",
      gradient: "from-green-400 to-teal-500",
      features: ["Energy saving", "Smart control", "16M colors"]
    },
    {
      icon: "fa-solid fa-plug",
      name: "Home Automation",
      description: "Smart plugs, switches & accessories",
      price: "₹999",
      gradient: "from-red-400 to-rose-500",
      features: ["Voice control", "Timer function", "Energy monitor"]
    },
    {
      icon: "fa-solid fa-microchip",
      name: "Gadgets & More",
      description: "Latest electronic gadgets & accessories",
      price: "₹499",
      gradient: "from-indigo-400 to-purple-500",
      features: ["1-year warranty", "Premium quality", "Trending"]
    }
  ];

  const stats = [
    { number: "25+", label: "Years Experience", icon: "fa-regular fa-clock" },
    { number: "10k+", label: "Happy Customers", icon: "fa-regular fa-heart" },
    { number: "1000+", label: "Products", icon: "fa-regular fa-gem" },
    { number: "24/7", label: "Customer Support", icon: "fa-regular fa-headset" }
  ];

  const testimonials = [
    {
      name: "Rajesh Kumar",
      text: "Best electronics shop in Moradabad! Great quality products and excellent after-sales service.",
      rating: 5,
      product: "Air Cooler"
    },
    {
      name: "Priya Singh",
      text: "Utkarsh bhaiya helped me choose the perfect fan for my home. Very knowledgeable and honest.",
      rating: 5,
      product: "Ceiling Fan"
    },
    {
      name: "Amit Verma",
      text: "Fair prices and genuine products. Been buying from them for years!",
      rating: 5,
      product: "Electrical Items"
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0f1e] text-gray-200 font-['Inter']">
      {/* Animated background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-purple-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse"></div>
        <div className="absolute top-1/2 -right-4 w-96 h-96 bg-cyan-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-1000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-pulse delay-2000"></div>
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#0a0f1e]/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <i className="fa-solid fa-bolt text-white text-2xl"></i>
              </div>
              <div>
                <h1 className="text-2xl font-bold">
                  <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    Banke Bihari
                  </span>
                </h1>
                <p className="text-xs text-gray-400">Electronics & Electricals</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-gray-300 hover:text-cyan-400 transition-colors">Home</a>
              <a href="#products" className="text-gray-300 hover:text-cyan-400 transition-colors">Products</a>
              <a href="#about" className="text-gray-300 hover:text-cyan-400 transition-colors">About</a>
              <a href="#contact" className="text-gray-300 hover:text-cyan-400 transition-colors">Contact</a>
              <button className="bg-gradient-to-r from-cyan-500 to-purple-500 px-6 py-2 rounded-full font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all">
                Shop Now
              </button>
            </div>

            {/* Mobile menu button */}
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden text-2xl"
            >
              <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#1a2332] border-t border-white/10">
            <div className="px-4 py-4 space-y-3">
              <a href="#home" className="block py-2 hover:text-cyan-400">Home</a>
              <a href="#products" className="block py-2 hover:text-cyan-400">Products</a>
              <a href="#about" className="block py-2 hover:text-cyan-400">About</a>
              <a href="#contact" className="block py-2 hover:text-cyan-400">Contact</a>
              <button className="w-full bg-gradient-to-r from-cyan-500 to-purple-500 py-2 rounded-lg font-semibold">
                Shop Now
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full mb-6">
                <span className="text-cyan-400">⚡ Since 1998</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Your Trusted
                </span>
                <br />
                Electronics Partner
              </h1>
              <p className="text-xl text-gray-400 mb-8">
                Quality Electrical & Electronics Products at Best Prices. 
                Serving Moradabad with premium appliances since 25+ years.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="bg-gradient-to-r from-cyan-500 to-purple-500 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-cyan-500/30 transition-all">
                  Explore Products
                </button>
                <button className="border border-cyan-500/30 px-8 py-4 rounded-full font-semibold text-lg hover:bg-cyan-500/10 transition-all">
                  <i className="fa-brands fa-whatsapp mr-2 text-green-400"></i>
                  Contact Us
                </button>
              </div>
            </div>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 hover:border-cyan-500/30 transition-all">
                  <i className={`${stat.icon} text-3xl text-cyan-400 mb-3`}></i>
                  <div className="text-3xl font-bold text-white">{stat.number}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Our Premium Products
              </span>
            </h2>
            <p className="text-xl text-gray-400">Discover our range of high-quality electronics</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div 
                key={index}
                className="group relative bg-gradient-to-br from-[#1a2332] to-[#0f172a] rounded-2xl p-6 border border-white/10 hover:border-cyan-500/50 transition-all hover:-translate-y-2"
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${product.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity`}></div>
                
                <div className={`w-16 h-16 bg-gradient-to-r ${product.gradient} rounded-xl flex items-center justify-center mb-4 text-2xl text-white`}>
                  <i className={product.icon}></i>
                </div>
                
                <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
                <p className="text-gray-400 mb-4">{product.description}</p>
                
                <div className="space-y-2 mb-4">
                  {product.features.map((feature, i) => (
                    <div key={i} className="flex items-center text-sm text-gray-400">
                      <i className="fa-solid fa-circle-check text-cyan-400 mr-2 text-xs"></i>
                      {feature}
                    </div>
                  ))}
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-3xl font-bold text-white">{product.price}</span>
                  <button className="bg-white/10 hover:bg-cyan-500 w-12 h-12 rounded-full flex items-center justify-center transition-all">
                    <i className="fa-solid fa-arrow-right text-cyan-400"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 bg-gradient-to-b from-[#0a0f1e] to-[#1a2332]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  About Our Shop
                </span>
              </h2>
              <p className="text-lg text-gray-400 mb-6">
                <span className="text-white font-semibold">Shri Banke Bihari Traders</span> is a trusted name in Moradabad for quality electronics and electrical goods. Led by <span className="text-cyan-400">Utkarsh Maheshwari</span>, we've been serving our community with dedication since 1998.
              </p>
              <p className="text-lg text-gray-400 mb-8">
                We specialize in premium fans, air coolers, electrical essentials, and smart home solutions. Our commitment to quality and customer satisfaction has made us the preferred choice for thousands of happy customers.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center">
                  <i className="fa-solid fa-circle-check text-cyan-400 mr-3 text-xl"></i>
                  <span>25+ Years of Trusted Service</span>
                </div>
                <div className="flex items-center">
                  <i className="fa-solid fa-circle-check text-cyan-400 mr-3 text-xl"></i>
                  <span>Authorized Dealer of Top Brands including Usha</span>
                </div>
                <div className="flex items-center">
                  <i className="fa-solid fa-circle-check text-cyan-400 mr-3 text-xl"></i>
                  <span>Expert Guidance & After-Sales Support</span>
                </div>
              </div>
            </div>

            {/* Testimonials */}
            <div className="space-y-4">
              {testimonials.map((testimonial, index) => (
                <div key={index} className="bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
                  <div className="flex mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <i key={i} className="fa-solid fa-star text-yellow-400"></i>
                    ))}
                  </div>
                  <p className="text-gray-300 mb-3">"{testimonial.text}"</p>
                  <div className="flex justify-between items-center">
                    <span className="font-semibold">{testimonial.name}</span>
                    <span className="text-sm text-cyan-400">Purchased: {testimonial.product}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Get in Touch
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-12">Visit our shop or contact us for any inquiries</p>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <i className="fa-solid fa-location-dot text-3xl text-cyan-400 mb-3"></i>
              <h3 className="font-semibold mb-2">Visit Us</h3>
              <p className="text-gray-400">Darling road, Sahaswan, District - Budaun, Uttar Pradesh</p>
            </div>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <i className="fa-solid fa-phone text-3xl text-cyan-400 mb-3"></i>
              <h3 className="font-semibold mb-2">Call Us</h3>
              <p className="text-gray-400">+91 8439424125</p>
            </div>
            <div className="bg-white/5 p-6 rounded-2xl border border-white/10">
              <i className="fa-solid fa-clock text-3xl text-cyan-400 mb-3"></i>
              <h3 className="font-semibold mb-2">Open Hours</h3>
              <p className="text-gray-400">10:00 AM - 8:00 PM</p>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="https://api.whatsapp.com/send?phone=918439424125" 
              className="bg-gradient-to-r from-green-500 to-green-600 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl hover:shadow-green-500/30 transition-all flex items-center"
            >
              <i className="fa-brands fa-whatsapp mr-2 text-xl"></i>
              WhatsApp Us
            </a>
            <button className="border border-cyan-500/30 px-8 py-4 rounded-full font-semibold text-lg hover:bg-cyan-500/10 transition-all flex items-center">
              <i className="fa-regular fa-envelope mr-2"></i>
              Send Email
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-4">
        <div className="max-w-7xl mx-auto text-center text-gray-400">
          <p>© 2026 Shri Banke Bihari Traders. All rights reserved.</p>
          <p className="text-sm mt-2">Owner: Utkarsh Maheshwari</p>
        </div>
      </footer>
    </div>
  );
};

export default App;