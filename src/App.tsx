import { motion, useScroll, useTransform } from "motion/react";
import { 
  ShoppingCart, 
  TrendingDown, 
  ShieldCheck, 
  Target, 
  ArrowRight, 
  BarChart3, 
  Zap, 
  Smartphone,
  Search,
  Bell,
  Wallet,
  CheckCircle2,
  AlertCircle,
  ChevronRight
} from "lucide-react";
import { useState, useEffect, ReactNode } from "react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "py-4 bg-black/80 backdrop-blur-md border-b border-white/10" : "py-6 bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <BarChart3 className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-bold font-display tracking-tighter">SpendScope</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
          <a href="#features" className="hover:text-white transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-white transition-colors">How it Works</a>
          <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden sm:block text-sm font-medium text-white/80 hover:text-white transition-colors">Login</button>
          <button className="px-5 py-2.5 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition-all active:scale-95">
            Get Started
          </button>
        </div>
      </div>
    </nav>
  );
};

const PriceCard = ({ platform, price, status, delay = 0 }: { platform: string, price: string, status: 'low' | 'high' | 'avg', delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    className="glass p-4 rounded-2xl flex flex-col gap-3 relative overflow-hidden group"
  >
    <div className="flex justify-between items-center">
      <span className="text-xs font-mono uppercase tracking-widest text-white/40">{platform}</span>
      {status === 'low' && <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-tighter">Best Deal</span>}
    </div>
    <div className="text-2xl font-bold font-display">₹{price}</div>
    <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
      <motion.div 
        initial={{ width: 0 }}
        whileInView={{ width: status === 'low' ? '100%' : status === 'avg' ? '70%' : '40%' }}
        transition={{ delay: delay + 0.3, duration: 1 }}
        className={`h-full ${status === 'low' ? 'bg-emerald-500' : 'bg-white/20'}`}
      />
    </div>
  </motion.div>
);

const DashboardMockup = () => {
  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Background Glows */}
      <div className="absolute -top-20 -left-20 w-64 h-64 bg-blue-600/20 blur-[100px] rounded-full" />
      <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-violet-600/20 blur-[100px] rounded-full" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="glass rounded-[32px] p-8 shadow-2xl relative z-10 border-white/10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Behavioral Score */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="glass bg-white/5 p-6 rounded-3xl flex flex-col items-center text-center gap-4">
              <span className="text-xs font-mono uppercase tracking-widest text-white/40">Behavioral Score</span>
              <div className="relative w-32 h-32 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                  <motion.circle 
                    initial={{ strokeDasharray: "0 365" }}
                    animate={{ strokeDasharray: "280 365" }}
                    transition={{ duration: 1.5, ease: "easeOut", delay: 0.5 }}
                    cx="64" cy="64" r="58" stroke="url(#gradient)" strokeWidth="8" strokeLinecap="round" fill="transparent" 
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#8b5cf6" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-3xl font-bold font-display">82</span>
                  <span className="text-[10px] text-white/40 uppercase font-bold">Excellent</span>
                </div>
              </div>
              <p className="text-xs text-white/60 leading-relaxed">
                Your impulse control is up 12% this week. Keep it up!
              </p>
            </div>

            <div className="glass bg-white/5 p-6 rounded-3xl flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <span className="text-xs font-mono uppercase tracking-widest text-white/40">Micro-Goal</span>
                <Target className="w-4 h-4 text-violet-400" />
              </div>
              <div>
                <div className="flex justify-between items-end mb-2">
                  <span className="text-sm font-medium">New Laptop</span>
                  <span className="text-xs text-white/40">₹42,000 / ₹85,000</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: "49%" }}
                    transition={{ duration: 1, delay: 0.8 }}
                    className="h-full bg-gradient-to-r from-blue-500 to-violet-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Price Comparison */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl overflow-hidden bg-white/10 p-2">
                  <img src="https://picsum.photos/seed/tech/100/100" alt="Product" className="w-full h-full object-cover rounded-lg" />
                </div>
                <div>
                  <h4 className="font-semibold">Sony WH-1000XM5</h4>
                  <p className="text-xs text-white/40">Analyzing 4 platforms...</p>
                </div>
              </div>
              <div className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-[10px] font-bold uppercase">
                Live Analysis
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <PriceCard platform="Amazon" price="26,990" status="low" delay={0.2} />
              <PriceCard platform="Flipkart" price="29,990" status="high" delay={0.3} />
              <PriceCard platform="Blinkit" price="27,490" status="avg" delay={0.4} />
              <PriceCard platform="Zepto" price="27,200" status="avg" delay={0.5} />
            </div>

            <div className="glass bg-violet-500/10 border-violet-500/20 p-6 rounded-3xl mt-2">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-violet-500/20 flex items-center justify-center shrink-0">
                  <Zap className="w-5 h-5 text-violet-400" />
                </div>
                <div>
                  <h5 className="font-semibold text-sm mb-1">AI Prediction: Wait 3 Days</h5>
                  <p className="text-xs text-white/60 leading-relaxed">
                    Our algorithm predicts a 15% price drop on Amazon during the upcoming weekend sale. 
                    Saving this ₹4,000 will put you at 54% of your Laptop goal.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen selection:bg-blue-500/30">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 relative z-10">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-white/60 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              AI-Powered Spending Intelligence
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold mb-6 tracking-tight"
            >
              Stop Impulsing. <br />
              <span className="gradient-text">Start Building Wealth.</span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed"
            >
              SpendScope is your real-time purchase justification assistant. We analyze prices across platforms and nudge you toward your goals before you hit "Buy".
            </motion.p>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <button className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-violet-600 text-white font-bold shadow-xl shadow-blue-500/20 hover:scale-105 transition-all active:scale-95 flex items-center justify-center gap-2">
                Download SpendScope <ArrowRight className="w-5 h-5" />
              </button>
              <button className="w-full sm:w-auto px-8 py-4 rounded-2xl glass font-bold hover:bg-white/10 transition-all flex items-center justify-center gap-2">
                See How it Works
              </button>
            </motion.div>
          </div>

          <DashboardMockup />
        </div>
      </section>

      {/* Partners / Platforms */}
      <section className="py-12 border-y border-white/5 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-[10px] uppercase tracking-[0.3em] text-white/30 mb-8 font-bold">Supported Platforms</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-40 grayscale hover:grayscale-0 transition-all">
            <span className="text-2xl font-bold font-display">amazon</span>
            <span className="text-2xl font-bold font-display italic">Flipkart</span>
            <span className="text-2xl font-bold font-display">blinkit</span>
            <span className="text-2xl font-bold font-display tracking-tighter">ZEPTO</span>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <motion.section 
        id="features" 
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-24 px-6"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Smart features for <span className="text-blue-400">smarter spending.</span></h2>
              <p className="text-white/60">We built SpendScope to be the friction you need between a want and a purchase.</p>
            </div>
            <button className="flex items-center gap-2 text-sm font-bold text-blue-400 hover:text-blue-300 transition-colors">
              View all features <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FeatureCard 
              icon={<TrendingDown className="w-6 h-6 text-blue-400" />}
              title="Price Drop Predictor"
              description="Our AI tracks historical data to tell you exactly when to wait for a better deal."
            />
            <FeatureCard 
              icon={<Target className="w-6 h-6 text-violet-400" />}
              title="Micro-Goal Nudges"
              description="Every time you're about to spend, we show you how much closer you'd be to your dream goal if you saved instead."
            />
            <FeatureCard 
              icon={<ShieldCheck className="w-6 h-6 text-emerald-400" />}
              title="Impulse Shield"
              description="A 5-minute 'cooling off' timer for non-essential items to help you think twice."
            />
          </div>
        </div>
      </motion.section>
      <motion.section 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-24 px-6 relative overflow-hidden"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto glass rounded-[48px] p-12 md:p-20 border-white/10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center mb-8">
                <BarChart3 className="w-8 h-8 text-blue-400" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Your AI Wealth Coach, <br />Always Active.</h2>
              <p className="text-lg text-white/60 mb-8 leading-relaxed">
                SpendScope doesn't just track your money; it understands your habits. By analyzing your purchase patterns, we provide a Behavioral Score that helps you visualize your financial discipline in real-time.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-white/80">
                  <CheckCircle2 className="w-5 h-5 text-blue-400" />
                  Real-time price comparison across 4+ platforms
                </li>
                <li className="flex items-center gap-3 text-white/80">
                  <CheckCircle2 className="w-5 h-5 text-blue-400" />
                  Automated savings toward your specific goals
                </li>
                <li className="flex items-center gap-3 text-white/80">
                  <CheckCircle2 className="w-5 h-5 text-blue-400" />
                  Weekly behavioral insights and spending reports
                </li>
              </ul>
            </div>
            <div className="relative">
              <div className="glass bg-white/5 rounded-3xl p-8 border-white/10 shadow-2xl">
                <div className="flex justify-between items-center mb-8">
                  <h4 className="font-bold">Spending Insights</h4>
                  <span className="text-xs font-mono text-white/40">MAR 2026</span>
                </div>
                <div className="space-y-6">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-white/60">Impulse Purchases</span>
                    <span className="text-sm font-bold text-red-400">- ₹12,400</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-white/60">Goal Contributions</span>
                    <span className="text-sm font-bold text-emerald-400">+ ₹28,900</span>
                  </div>
                  <div className="h-px bg-white/10" />
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-bold">Net Wealth Impact</span>
                    <span className="text-sm font-bold text-blue-400">+ ₹16,500</span>
                  </div>
                </div>
                <div className="mt-8 pt-8 border-t border-white/5">
                  <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                    <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
                    <p className="text-xs text-white/60">
                      You've saved enough this week to cover 12% of your "Emergency Fund" goal.
                    </p>
                  </div>
                </div>
              </div>
              {/* Floating elements */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -right-6 glass p-4 rounded-2xl shadow-xl border-white/20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                    <TrendingDown className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <p className="text-[10px] text-white/40 font-bold uppercase">Saved Today</p>
                    <p className="text-sm font-bold">₹1,200</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* CTA Section */}
      <section className="py-32 px-6 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to take control?</h2>
          <p className="text-xl text-white/60 mb-12">Join 1,000,000+ users who are spending smarter with SpendScope.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-white text-black font-bold hover:bg-white/90 transition-all active:scale-95">
              Get Started for Free
            </button>
            <button className="w-full sm:w-auto px-10 py-5 rounded-2xl glass font-bold hover:bg-white/10 transition-all">
              Contact Sales
            </button>
          </div>
          <p className="mt-8 text-sm text-white/30">No credit card required. Available on iOS and Android.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 border-t border-white/5 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
                  <BarChart3 className="text-white w-5 h-5" />
                </div>
                <span className="text-xl font-bold font-display tracking-tighter">SpendScope</span>
              </div>
              <p className="text-white/40 text-sm leading-relaxed">
                Empowering users to make better financial decisions through real-time AI analysis and behavioral nudges.
              </p>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-sm uppercase tracking-widest text-white/20">Product</h5>
              <ul className="space-y-4 text-sm text-white/60">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Price Tracker</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Savings Goals</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Mobile App</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-sm uppercase tracking-widest text-white/20">Company</h5>
              <ul className="space-y-4 text-sm text-white/60">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press Kit</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-sm uppercase tracking-widest text-white/20">Legal</h5>
              <ul className="space-y-4 text-sm text-white/60">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-8 border-t border-white/5">
            <p className="text-xs text-white/20">© 2026 SpendScope AI. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-white/20 hover:text-white transition-colors"><Smartphone className="w-5 h-5" /></a>
              <a href="#" className="text-white/20 hover:text-white transition-colors"><Search className="w-5 h-5" /></a>
              <a href="#" className="text-white/20 hover:text-white transition-colors"><Bell className="w-5 h-5" /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const FeatureCard = ({ icon, title, description }: { icon: ReactNode, title: string, description: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="glass p-8 rounded-[32px] border-white/5 hover:border-white/20 transition-all group"
  >
    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-3">{title}</h3>
    <p className="text-sm text-white/40 leading-relaxed">{description}</p>
  </motion.div>
);
