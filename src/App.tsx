import { motion } from "motion/react";
import { 
  Dumbbell, 
  Zap, 
  Users, 
  Target, 
  ChevronRight, 
  Star, 
  Check, 
  Instagram, 
  Twitter, 
  Facebook,
  Menu,
  X,
  Play
} from "lucide-react";
import { useState, useEffect } from "react";

const navLinks = [
  { name: "Programs", href: "#programs" },
  { name: "Trainers", href: "#trainers" },
  { name: "Membership", href: "#pricing" },
  { name: "About", href: "#about" },
];

const stats = [
  { label: "Elite Trainers", value: "15+", icon: Users },
  { label: "Active Members", value: "1.2k+", icon: Users },
  { label: "Modern Equipment", value: "50+", icon: Dumbbell },
  { label: "Success Stories", value: "98%", icon: Target },
];

const programs = [
  {
    title: "Strength & Conditioning",
    description: "Build raw power and functional strength with our expert-led weightlifting programs.",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800",
    icon: Dumbbell
  },
  {
    title: "High-Intensity Interval",
    description: "Burn calories and boost your cardiovascular health with explosive HIIT sessions.",
    image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&q=80&w=800",
    icon: Zap
  },
  {
    title: "Yoga & Flexibility",
    description: "Enhance your mobility and mental focus through guided yoga and recovery classes.",
    image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
    icon: Target
  }
];

const trainers = [
  {
    name: "Alex Rivera",
    role: "Head Strength Coach",
    image: "https://images.unsplash.com/photo-1567013127542-490d757e51fe?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Sarah Chen",
    role: "HIIT Specialist",
    image: "https://images.unsplash.com/photo-1548690312-e3b507d17a4d?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Marcus Thorne",
    role: "Bodybuilding Expert",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=400"
  }
];

const pricing = [
  {
    name: "Starter",
    price: "29",
    features: ["Access to gym floor", "Free locker use", "1 Personal training session", "Standard gym hours"],
    recommended: false
  },
  {
    name: "Pro",
    price: "59",
    features: ["All Starter features", "Unlimited group classes", "Daily sauna access", "Priority support", "24/7 Access"],
    recommended: true
  },
  {
    name: "Elite",
    price: "99",
    features: ["All Pro features", "Private locker room", "Complimentary supplements", "Weekly PT sessions", "Nutrition planning"],
    recommended: false
  }
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-orange-500 selection:text-white">
      {/* Navbar */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 py-4 shadow-xl" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center rotate-3 hover:rotate-0 transition-transform">
              <Dumbbell className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black tracking-tighter italic">PRIME</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
                id={`nav-${link.name.toLowerCase()}`}
              >
                {link.name}
              </a>
            ))}
            <button 
              className="bg-zinc-100 text-zinc-950 px-6 py-2.5 rounded-full text-sm font-bold hover:bg-orange-600 hover:text-white transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-black/20"
              id="cta-join-nav"
            >
              JOIN NOW
            </button>
          </div>

          <button 
            className="md:hidden text-zinc-100 p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-0 right-0 bg-zinc-900 border-b border-zinc-800 p-6 flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="text-lg font-bold"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <button className="bg-orange-600 text-white w-full py-4 rounded-xl font-bold">JOIN NOW</button>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden" id="home">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&q=80&w=2000" 
            alt="Gym Background"
            className="w-full h-full object-cover opacity-40 scale-105 animate-pulse-slow"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10 w-full pt-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-orange-600/10 border border-orange-600/30 px-3 py-1 rounded-full text-orange-500 text-xs font-bold tracking-widest uppercase mb-6">
              <Zap className="w-3 h-3" />
              THE BEST GYM IN TOWN
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.85] mb-8">
              PUSH YOUR <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-orange-400">LIMITS.</span>
            </h1>
            <p className="max-w-xl text-zinc-400 text-lg md:text-xl mb-10 leading-relaxed">
              Experience the evolution of fitness. World-class equipment, elite coaching, 
              and a community that drives you to your best transformation yet.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                className="group bg-orange-600 text-white px-8 py-5 rounded-full text-lg font-black tracking-wide flex items-center justify-center gap-2 hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/20"
                id="hero-cta-main"
              >
                START YOUR JOURNEY
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                className="group bg-zinc-900 border border-zinc-800 text-white px-8 py-5 rounded-full text-lg font-black tracking-wide flex items-center justify-center gap-3 hover:bg-zinc-800 transition-all"
                id="hero-cta-video"
              >
                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center group-hover:bg-orange-600 transition-colors">
                  <Play className="w-3 h-3 fill-current" />
                </div>
                WATCH TRAILER
              </button>
            </div>
          </motion.div>
        </div>

        {/* Floating scroll indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <div className="w-[1px] h-12 bg-gradient-to-b from-orange-600 to-transparent"></div>
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-500">Scroll</span>
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-zinc-900 bg-zinc-950/50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div 
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center text-center p-6"
                id={`stat-card-${i}`}
              >
                <span className="text-4xl md:text-5xl font-black text-orange-600 mb-2">{stat.value}</span>
                <span className="text-zinc-500 text-xs font-bold tracking-widest uppercase">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="py-32" id="programs">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div>
              <span className="text-orange-600 font-bold tracking-widest uppercase mb-4 block">OUR SERVICE</span>
              <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none">
                CHOOSE THE BEST <br /> PROGRAMS
              </h2>
            </div>
            <p className="max-w-md text-zinc-400 leading-relaxed">
              We offer a wide range of fitness programs designed to meet the needs of every individual, 
              from beginners to professional athletes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {programs.map((program, i) => (
              <motion.div 
                key={program.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.2 }}
                className="group relative h-[500px] overflow-hidden rounded-3xl cursor-pointer"
                id={`program-card-${i}`}
              >
                <img 
                  src={program.image}
                  alt={program.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent"></div>
                
                <div className="absolute bottom-0 p-8 w-full group-hover:pb-12 transition-all">
                  <div className="w-12 h-12 bg-orange-600/90 backdrop-blur-sm rounded-xl flex items-center justify-center mb-6 group-hover:rotate-6 transition-transform">
                    <program.icon className="text-white w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-black mb-3 group-hover:text-orange-500 transition-colors uppercase tracking-tight">{program.title}</h3>
                  <p className="text-zinc-300 text-sm leading-relaxed mb-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    {program.description}
                  </p>
                  <div className="flex items-center gap-2 text-orange-500 font-bold text-xs uppercase tracking-widest">
                    Learn More <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers Section */}
      <section className="py-32 bg-zinc-900/30" id="trainers">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-20">
            <span className="text-orange-600 font-bold tracking-widest uppercase mb-4 block">EXPERT COACHES</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none mb-6">
              MEET OUR TRAINERS
            </h2>
            <div className="w-20 h-1 bg-orange-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {trainers.map((trainer, i) => (
              <motion.div 
                key={trainer.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.2 }}
                className="group relative"
                id={`trainer-card-${i}`}
              >
                <div className="relative aspect-[3/4] overflow-hidden rounded-3xl mb-6 grayscale group-hover:grayscale-0 transition-all duration-500 outline outline-0 outline-orange-600 group-hover:outline-4">
                  <img 
                    src={trainer.image} 
                    alt={trainer.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3 translate-y-20 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="w-10 h-10 bg-zinc-950/80 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer">
                      <Instagram className="w-4 h-4" />
                    </div>
                    <div className="w-10 h-10 bg-zinc-950/80 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors cursor-pointer">
                      <Twitter className="w-4 h-4" />
                    </div>
                  </div>
                </div>
                <h4 className="text-2xl font-black tracking-tight mb-1">{trainer.name}</h4>
                <p className="text-zinc-500 font-bold text-xs uppercase tracking-widest">{trainer.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Pricing Section */}
      <section className="py-32" id="pricing">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-20">
            <span className="text-orange-600 font-bold tracking-widest uppercase mb-4 block">INVEST IN YOURSELF</span>
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-none">
              PRICING PLANS
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8 items-start">
            {pricing.map((plan, i) => (
              <motion.div 
                key={plan.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className={`relative p-10 rounded-[40px] border ${
                  plan.recommended ? "bg-orange-600 border-transparent text-white shadow-2xl shadow-orange-600/30 scale-105 z-10" : "bg-zinc-900/50 border-zinc-800"
                }`}
                id={`price-card-${i}`}
              >
                {plan.recommended && (
                  <div className="absolute top-0 right-10 -translate-y-1/2 bg-white text-zinc-950 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest">
                    Most Popular
                  </div>
                )}
                <h5 className="text-sm font-bold tracking-[0.2em] uppercase mb-2 opacity-60">{plan.name}</h5>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-5xl font-black leading-none">${plan.price}</span>
                  <span className="text-sm opacity-60">/month</span>
                </div>
                <ul className="space-y-4 mb-10">
                  {plan.features.map(feature => (
                    <li key={feature} className="flex items-center gap-3 text-sm">
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${plan.recommended ? "bg-white/20" : "bg-orange-600"}`}>
                        <Check className="w-3 h-3 text-white" />
                      </div>
                      <span className={plan.recommended ? "opacity-100" : "text-zinc-400"}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button 
                  className={`w-full py-5 rounded-2xl font-black text-sm uppercase tracking-widest transition-all ${
                    plan.recommended ? "bg-white text-zinc-950 hover:bg-zinc-100" : "bg-zinc-800 text-white hover:bg-orange-600"
                  }`}
                >
                  GET STARTED
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="relative overflow-hidden rounded-[40px] bg-zinc-900 border border-zinc-800 p-12 md:p-24 text-center">
            <div className="absolute top-0 left-0 w-64 h-64 bg-orange-600/10 blur-[100px] -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-orange-600/10 blur-[100px] translate-x-1/2 translate-y-1/2"></div>
            
            <motion.div
              whileInView={{ scale: [0.9, 1], opacity: [0, 1] }}
            >
              <h2 className="text-4xl md:text-7xl font-black tracking-tighter mb-8 max-w-4xl mx-auto leading-tight">
                ARE YOU READY TO <br />
                <span className="text-orange-600 italic">CHANGE YOUR LIFE?</span>
              </h2>
              <p className="text-zinc-400 text-lg mb-12 max-w-2xl mx-auto">
                Join our premium community today and get a free 7-day trial. No commitment required, 
                just pure results.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="bg-zinc-950 border border-zinc-800 px-8 py-5 rounded-2xl text-white outline-none focus:border-orange-600 transition-colors w-full sm:w-80"
                />
                <button className="bg-orange-600 text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-orange-700 transition-all shadow-xl shadow-orange-600/20">
                  SUBSCRIBE
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 pt-20 pb-10 border-t border-zinc-900" id="about">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-orange-600 rounded-lg flex items-center justify-center">
                  <Dumbbell className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-black tracking-tighter italic">PRIME</span>
              </div>
              <p className="text-zinc-500 text-sm leading-relaxed">
                Empowering individuals to reach their highest physical and mental potential through elite training and community.
              </p>
              <div className="flex gap-4">
                <div className="w-10 h-10 border border-zinc-800 rounded-lg flex items-center justify-center hover:bg-orange-600 hover:border-orange-600 transition-all cursor-pointer">
                  <Instagram className="w-4 h-4" />
                </div>
                <div className="w-10 h-10 border border-zinc-800 rounded-lg flex items-center justify-center hover:bg-orange-600 hover:border-orange-600 transition-all cursor-pointer">
                  <Twitter className="w-4 h-4" />
                </div>
                <div className="w-10 h-10 border border-zinc-800 rounded-lg flex items-center justify-center hover:bg-orange-600 hover:border-orange-600 transition-all cursor-pointer">
                  <Facebook className="w-4 h-4" />
                </div>
              </div>
            </div>

            <div>
              <h6 className="font-bold uppercase tracking-widest text-xs mb-8 text-zinc-300">Quick Links</h6>
              <ul className="space-y-4">
                {navLinks.map(link => (
                  <li key={link.name}>
                    <a href={link.href} className="text-zinc-500 hover:text-orange-500 text-sm transition-colors">{link.name}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h6 className="font-bold uppercase tracking-widest text-xs mb-8 text-zinc-300">Office Hours</h6>
              <ul className="space-y-4 text-sm text-zinc-500">
                <li className="flex justify-between">
                  <span>Mon - Fri</span>
                  <span className="text-zinc-300">6:00 AM - 10:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sat</span>
                  <span className="text-zinc-300">8:00 AM - 8:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sun</span>
                  <span className="text-zinc-300">Closed</span>
                </li>
              </ul>
            </div>

            <div>
              <h6 className="font-bold uppercase tracking-widest text-xs mb-8 text-zinc-300">Newsletter</h6>
              <p className="text-zinc-500 text-sm mb-6 leading-relaxed">
                Join 5000+ members getting weekly workout tips.
              </p>
              <div className="group flex items-center gap-2 border-b border-zinc-800 focus-within:border-orange-600 transition-all pb-2">
                <input 
                  type="email" 
                  placeholder="name@email.com" 
                  className="bg-transparent border-none outline-none text-sm w-full py-1 text-zinc-300"
                />
                <button className="text-orange-600 transition-transform group-hover:translate-x-1">
                  <ChevronRight />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-zinc-600 text-xs">
              &copy; 2026 PRIME GYM & FITNESS. ALL RIGHTS RESERVED.
            </p>
            <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold text-zinc-600">
              <a href="#" className="hover:text-zinc-300 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-zinc-300 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
