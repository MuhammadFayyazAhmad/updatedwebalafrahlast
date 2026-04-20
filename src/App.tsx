import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, Phone, Mail, MapPin, Instagram, ChevronRight, 
  Package, ShoppingBag, Star, CheckCircle2, Factory, 
  Lightbulb, PenTool, Truck, ArrowRight, ShieldCheck,
  Zap, Headphones
} from 'lucide-react';
import { cn } from './lib/utils';

// --- Assets ---
const BRAND_LOGO = "/images/logo.jpg.jpg";

const PERFUME_IMAGES = [
  "/images/perfume-rand.jpg.jpg",
  "/images/perfume-jawhara.jpg.jpg"
];

const BAG_IMAGES = [
  "/images/bags-purple.jpg.jpg",
  "/images/bag-pink.jpg.jpg",
  "/images/bag-tali.jpg.jpg"
];

const PORTFOLIO_IMAGES = [
  "/images/bags-purple.jpg.jpg",
  "/images/logo.jpg.jpg",
  "/images/perfume-rand.jpg.jpg",
  "/images/perfume-jawhara.jpg.jpg",
  "/images/bag-pink.jpg.jpg",
  "/images/bag-tali.jpg.jpg",
  "/images/cramello.jpg.jpg",
  "/images/bags-omani-red.jpg.jpg",
  "/images/magnetbox1.png.jpg"
];

// --- Components ---

const FadeSlider = ({ images, interval = 3000 }: { images: string[], interval?: number }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, interval);
    return () => clearInterval(timer);
  }, [images.length, interval]);

  return (
    <div className="relative w-full h-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.img
          key={index}
          src={images[index]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-linear-to-t from-primary/30 to-transparent" />
    </div>
  );
};

const SectionHeader = ({ eyebrow, title, description, dark = false }: { eyebrow: string, title: string, description?: string, dark?: boolean }) => (
  <div className={cn("max-w-2xl mx-auto text-center mb-16", dark ? "text-white" : "text-on-surface")}>
    <motion.span 
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn("inline-block font-display text-xs font-bold uppercase tracking-widest mb-4", dark ? "text-primary-fixed-dim" : "text-primary")}
    >
      {eyebrow}
    </motion.span>
    <motion.h2 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.1 }}
      className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-6 leading-[1.1]"
    >
      {title}
    </motion.h2>
    {description && (
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className={cn("text-lg leading-relaxed", dark ? "text-primary-fixed/70" : "text-on-surface-variant")}
      >
        {description}
      </motion.p>
    )}
  </div>
);

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Our Work', href: '#work' },
    { name: 'Process', href: '#process' },
  ];

  return (
    <div className="min-h-screen overflow-x-hidden selection:bg-primary-fixed selection:text-primary">
      {/* --- Navegation --- */}
      <header 
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
          isScrolled 
            ? "bg-primary/95 backdrop-blur-xl border-white/10 py-3 shadow-xl" 
            : "bg-primary border-transparent py-5"
        )}
      >
        <div className="container max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <img src={BRAND_LOGO} alt="Alafrah" className="h-10 w-auto rounded-sm" referrerPolicy="no-referrer" />
            <span className="font-display text-xl font-extrabold text-white tracking-tight">Alafrah Design</span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="font-display text-[13px] font-bold text-white/70 hover:text-white uppercase tracking-widest transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#contact" 
              className="bg-white text-primary px-6 py-2.5 rounded-lg font-display text-[13px] font-bold uppercase tracking-widest hover:bg-primary-fixed transition-all"
            >
              Get a Quote
            </a>
          </nav>

          <button className="md:hidden text-white" onClick={() => setIsMenuOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* --- Mobile Menu --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-primary flex flex-col items-center justify-center gap-8"
          >
            <button className="absolute top-6 right-6 text-white p-2 hover:bg-white/10 rounded-full transition-colors" onClick={() => setIsMenuOpen(false)}>
              <X className="w-6 h-6" />
            </button>
            <div className="flex flex-col items-center gap-6">
              {navLinks.map((link, i) => (
                <motion.a 
                  key={link.name} 
                  href={link.href} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => setIsMenuOpen(false)}
                  className="font-display text-2xl font-bold text-white tracking-tight hover:text-primary-fixed transition-colors"
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
            <motion.a 
              href="#contact" 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              onClick={() => setIsMenuOpen(false)}
              className="mt-6 bg-white text-primary px-8 py-3 rounded-xl font-display text-base font-bold uppercase tracking-wider shadow-xl active:scale-95 transition-all"
            >
              Contact Us
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* --- Hero --- */}
      <section id="home" className="relative pt-32 pb-20 md:pt-48 md:pb-32 bg-primary overflow-hidden">
        <div className="absolute top-[-20%] right-[-10%] w-[60%] aspect-square bg-primary-container/20 rounded-full blur-[120px] pointer-events-none" />
        <div className="container max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="max-w-xl">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-block px-4 py-1.5 bg-primary-container/40 rounded-full border border-white/10 mb-8"
              >
                <span className="font-display text-[10px] uppercase font-black tracking-[0.2em] text-on-primary-container">
                  Premium Printing · Muscat, Oman
                </span>
              </motion.div>
              <h1 className="font-display text-4xl sm:text-5xl md:text-7xl font-extrabold text-white leading-[1.1] md:leading-[0.95] tracking-tighter mb-6 md:mb-8">
                Precision in<br />
                <span className="text-primary-fixed">every impression.</span>
              </h1>
              <p className="text-primary-fixed/70 text-lg md:text-xl leading-relaxed mb-10">
                From luxury perfume boxes to custom retail bags and branded assets, we combine structural integrity with aesthetic excellence to define your brand.
              </p>
              <div className="flex flex-wrap gap-4">
                <a 
                  href="#services" 
                  className="px-8 py-4 bg-white text-primary rounded-xl font-display font-bold uppercase tracking-wider hover:bg-primary-fixed transition-colors flex items-center gap-2 group"
                >
                  Explore Services
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a 
                  href="#contact" 
                  className="px-8 py-4 border-2 border-white/30 text-white rounded-xl font-display font-bold uppercase tracking-wider hover:bg-white/5 hover:border-white transition-colors"
                >
                  Request Quote
                </a>
              </div>
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative order-first lg:order-last"
            >
              <div className="bg-white/5 backdrop-blur-md rounded-3xl md:rounded-[40px] border-2 border-white/10 p-8 md:p-12 aspect-square flex items-center justify-center shadow-2xl">
                <img src={BRAND_LOGO} alt="Alafrah Logo" className="w-[70%] md:w-[80%] h-auto drop-shadow-2xl" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute -bottom-4 md:-bottom-8 -left-4 md:-left-8 bg-white p-4 md:p-6 rounded-xl md:rounded-2xl shadow-2xl max-w-[150px] md:max-w-[200px]">
                <div className="flex items-center gap-2 text-primary mb-1 md:mb-2">
                  <Star className="w-3 h-3 md:w-4 md:h-4 fill-primary" />
                  <span className="font-display font-black text-[10px] md:text-sm">SINCE 1994</span>
                </div>
                <p className="text-on-surface-variant text-[9px] md:text-xs leading-tight font-medium">30 years of excellence in craftsmanship.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- Trust Bar --- */}
      <div className="bg-surface-container-low border-y border-surface-container-high py-8">
        <div className="container max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6">
            {[
              { icon: ShieldCheck, label: "Premium Quality" },
              { icon: MapPin, label: "Alkodth, Muscat" },
              { icon: Truck, label: "Fast Delivery" },
              { icon: Zap, label: "Precision Work" },
              { icon: Headphones, label: "+968 97704996" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-primary" />
                <span className="font-display font-bold text-[11px] uppercase tracking-widest text-on-surface-variant">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* --- Services Section --- */}
      <section id="services" className="section py-24 bg-surface px-6">
        <div className="container max-w-7xl mx-auto">
          <SectionHeader 
            eyebrow="What We Craft"
            title="Our Bespoke Services"
            description="Every project is a unique blend of structural engineering and visual storytelling."
          />

          {/* Perfume Boxes */}
          <div className="grid lg:grid-cols-5 gap-12 items-center mb-32">
            <div className="lg:col-span-2">
              <span className="text-xs font-black text-primary tracking-widest uppercase mb-4 block">01 / Signature</span>
              <h3 className="font-display text-3xl md:text-4xl font-extrabold mb-6">Perfume Boxes</h3>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
                Luxury scents require packaging that echoes their complexity. Our rigid constructions and magnetic closures offer a premium unboxing experience.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Package, title: "Rigid Structure", text: "Non-collapsible high-grade card." },
                  { icon: Zap, title: "Magnetic Seals", text: "Snap-secure sophisticated feel." },
                  { icon: PenTool, title: "Custom Inserts", text: "Tailored fit for every bottle." },
                  { icon: Star, title: "Premium Foil", text: "Gold, silver, and spot UV." }
                ].map((item, i) => (
                  <div key={i} className="p-4 rounded-xl bg-surface-container-low border border-surface-container-high">
                    <item.icon className="w-5 h-5 text-primary mb-2" />
                    <h4 className="font-bold text-sm mb-1">{item.title}</h4>
                    <p className="text-[11px] text-on-surface-variant leading-tight">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-3 aspect-[4/3] rounded-[32px] overflow-hidden shadow-2xl relative">
              <FadeSlider images={PERFUME_IMAGES} />
            </div>
          </div>

          {/* Luxury Bags */}
          <div className="grid lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-3 order-2 lg:order-1 aspect-[4/3] rounded-[32px] overflow-hidden shadow-2xl relative">
              <FadeSlider images={BAG_IMAGES} interval={3500} />
            </div>
            <div className="lg:col-span-2 order-1 lg:order-2">
              <span className="text-xs font-black text-primary tracking-widest uppercase mb-4 block">02 / Retail</span>
              <h3 className="font-display text-3xl md:text-4xl font-extrabold mb-6">Custom Bags</h3>
              <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
                Your brand's mobile billboard. We create durable, aesthetically pleasing bags that customers love to carry and reuse.
              </p>
              <div className="space-y-4">
                {[
                  { title: "Premium Paper Bags", desc: "Bespoke branding for luxury retailers." },
                  { title: "Special Event Editions", desc: "Commemorative designs for cultural milestones." },
                  { title: "Brand Accessories", desc: "Custom stickers, ribbons, and gift accents." }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4 p-5 rounded-2xl bg-white shadow-sm border border-surface-container-high group hover:border-primary transition-colors">
                    <div className="w-10 h-10 rounded-full bg-primary-container/10 flex items-center justify-center text-primary font-black text-sm">
                      0{i+1}
                    </div>
                    <div>
                      <h4 className="font-bold text-base mb-1">{item.title}</h4>
                      <p className="text-xs text-on-surface-variant">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- Portfolio Strip --- */}
      <section id="work" className="py-24 bg-surface overflow-hidden">
        <div className="container max-w-7xl mx-auto px-6 mb-16 text-center">
          <SectionHeader 
            eyebrow="Portfolio"
            title="Recent Work"
          />
        </div>
        <div className="relative flex gap-4 md:gap-8 w-max animate-infinite-scroll hover:[animation-play-state:paused] cursor-grab active:cursor-grabbing px-4">
          {[...PORTFOLIO_IMAGES, ...PORTFOLIO_IMAGES].map((img, i) => (
            <div key={i} className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 rounded-2xl md:rounded-[40px] overflow-hidden shadow-2xl hover:scale-105 transition-all duration-500 flex-shrink-0 border border-surface-container-high bg-white">
              <img src={img} alt="Portfolio" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          ))}
        </div>
      </section>

      {/* --- Process Section --- */}
      <section id="process" className="py-24 bg-primary text-white overflow-hidden px-6">
        <div className="container max-w-7xl mx-auto relative">
          <div className="absolute top-0 right-0 w-[50%] h-full bg-primary-container/10 skew-x-[-15deg] translate-x-[30%]" />
          
          <SectionHeader 
            eyebrow="Our Workflow"
            title="Precision Process"
            description="How we move from your initial idea to a high-caliber physical product."
            dark
          />

          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-[45px] left-[10%] right-[10%] h-0.5 bg-white/10" />
            {[
              { icon: Lightbulb, title: "Discovery", text: "Defining vision and material specs." },
              { icon: PenTool, title: "Design", text: "Physical prototypes for approval." },
              { icon: Factory, title: "Production", text: "Expert printing and finishing." },
              { icon: Truck, title: "Delivery", text: "Swift and secure Muscat delivery." }
            ].map((step, i) => (
              <div key={i} className="relative z-10 text-center flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-primary-container flex items-center justify-center mb-6 shadow-2xl border-4 border-primary">
                  <step.icon className="w-8 h-8 text-on-primary-container" />
                </div>
                <h4 className="font-display font-bold text-xl mb-3">{step.title}</h4>
                <p className="text-primary-fixed/60 text-sm leading-relaxed max-w-[200px] mx-auto">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- Contact Section --- */}
      <section id="contact" className="py-24 bg-surface-container-low px-6">
        <div className="container max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <div className="mb-12">
                <span className="text-primary text-xs font-black tracking-widest uppercase mb-4 block text-left">Connect</span>
                <h2 className="font-display text-4xl md:text-5xl font-extrabold text-on-surface tracking-tighter mb-6">Let's make an impression.</h2>
                <p className="text-on-surface-variant text-lg max-w-lg">Whether you have a complex packaging project or simply need high-quality business assets, we're ready to help.</p>
              </div>

              <div className="space-y-6">
                {[
                  { icon: Phone, label: "Phone & WhatsApp", value: "+968 97704996", href: "tel:+96897704996" },
                  { icon: Instagram, label: "Follow Us", value: "@alafrah.des", href: "https://instagram.com/alafrah.des" },
                  { icon: MapPin, label: "Location", value: "Alkodth, Muscat, Oman", href: "#" }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 items-start">
                    <div className="w-12 h-12 rounded-xl bg-white border border-surface-container-high flex items-center justify-center text-primary shadow-sm hover:scale-105 transition-transform">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-black text-primary uppercase tracking-widest block mb-0.5">{item.label}</span>
                      <a 
                        href={item.href} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="font-bold text-on-surface hover:text-primary transition-colors"
                      >
                        {item.value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12 rounded-3xl overflow-hidden border border-surface-container-high grayscale hover:grayscale-0 transition-all duration-700 h-[240px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.1!2d58.5920!3d23.5860!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e8de663f6000001%3A0x1!2sAlkodth%2C+Muscat%2C+Oman!5e0!3m2!1sen!2som!4v1710000000000"
                  width="100%" height="100%" style={{ border: 0 }}
                  allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-white p-8 md:p-12 rounded-[40px] shadow-2xl border border-surface-container-high"
            >
              <h3 className="font-display text-2xl font-black mb-8">Request a Quote</h3>
              <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-1">Name</label>
                    <input type="text" className="w-full px-5 py-3.5 bg-surface-container-low rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="John Doe" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-1">Phone</label>
                    <input type="tel" className="w-full px-5 py-3.5 bg-surface-container-low rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all" placeholder="+968" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-1">Service</label>
                  <select className="w-full px-5 py-3.5 bg-surface-container-low rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all appearance-none">
                    <option>Perfume Boxes</option>
                    <option>Custom Bags</option>
                    <option>Business Assets</option>
                    <option>Stickers & Labels</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-on-surface-variant uppercase tracking-widest px-1">Message</label>
                  <textarea className="w-full px-5 py-3.5 bg-surface-container-low rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all min-h-[120px]" placeholder="Tell us more..."></textarea>
                </div>
                <button className="w-full py-5 bg-primary text-white rounded-2xl font-display font-black uppercase tracking-widest hover:bg-primary-container transition-all active:scale-[0.98]">
                  Send Message
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* --- Footer --- */}
      <footer className="bg-footer-bg text-white pt-24 pb-12 px-6">
        <div className="container max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-16 mb-20">
            <div className="lg:col-span-2">
              <img src={BRAND_LOGO} alt="Alafrah" className="h-10 md:h-12 w-auto mb-8 rounded" referrerPolicy="no-referrer" />
              <p className="text-primary-fixed/50 text-sm md:text-base max-w-md leading-relaxed mb-8">
                Setting the gold standard in premium printing since 1994. Every impression is a masterpiece of precision and detail by Alafrah Design.
              </p>
              <div className="flex gap-4">
                <a 
                  href="https://instagram.com/alafrah.des" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors"
                >
                  <Instagram className="w-5 h-5 text-primary-fixed" />
                </a>
                <a 
                  href="mailto:3dartist.me@gmail.com" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-colors"
                >
                  <Mail className="w-5 h-5 text-primary-fixed" />
                </a>
              </div>
            </div>
            <div>
              <h5 className="font-display font-bold uppercase tracking-widest text-primary-fixed/40 text-xs mb-8">Our Services</h5>
              <ul className="space-y-4">
                {['Perfume Boxes', 'Luxury Bags', 'Stickers', 'Gifts', 'Special Editions'].map(item => (
                  <li key={item}><a href="#" className="text-primary-fixed/70 hover:text-white transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
            <div>
              <h5 className="font-display font-bold uppercase tracking-widest text-primary-fixed/40 text-xs mb-8">Company</h5>
              <ul className="space-y-4">
                {['Process', 'Portfolio', 'Privacy Policy', 'Contact'].map(item => (
                  <li key={item}><a href="#" className="text-primary-fixed/70 hover:text-white transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] font-bold uppercase tracking-widest text-primary-fixed/30">
            <p>© 2024 Alafrah Design. All Rights Reserved.</p>
            <p>Designed for Excellence.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

