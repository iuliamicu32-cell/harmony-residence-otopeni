/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Home, 
  Maximize, 
  MapPin, 
  Users, 
  Zap, 
  ShieldCheck, 
  Car, 
  Trees, 
  ChevronRight, 
  Instagram, 
  Facebook, 
  Phone, 
  Mail, 
  Menu, 
  X,
  ArrowUpRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Despre Proiect', href: '#despre' },
    { name: 'Detalii Tehnice', href: '#detalii' },
    { name: 'Galerie', href: '#galerie' },
    { name: 'Locație', href: '#locatie' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-harmony-dark rounded-lg flex items-center justify-center">
            <Home className="text-white w-6 h-6" />
          </div>
          <span className={`text-xl font-bold tracking-tight ${isScrolled ? 'text-harmony-dark' : 'text-harmony-dark md:text-white'}`}>
            HARMONY <span className="text-harmony-light">RESIDENCE</span>
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className={`text-sm font-medium transition-colors hover:text-harmony-light ${isScrolled ? 'text-harmony-dark' : 'text-white'}`}
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" className="btn-primary py-2 px-6 text-sm">
            Solicită Detalii
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-harmony-dark"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu className={isScrolled ? 'text-harmony-dark' : 'text-white'} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl py-8 px-6 flex flex-col gap-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg font-medium text-harmony-dark hover:text-harmony-light transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="btn-primary text-center">
              Solicită Detalii
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen min-h-[700px] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1920&q=80" 
          alt="Harmony Residence Exterior" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-harmony-dark/80 via-harmony-dark/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl text-white"
        >
          <span className="inline-block px-4 py-1 bg-harmony-light/20 backdrop-blur-sm border border-harmony-light/30 rounded-full text-harmony-light text-sm font-semibold mb-6">
            PROIECT BOUTIQUE EXCLUSIV
          </span>
          <h1 className="heading-lg mb-6">
            Descoperă Armonia Perfectă în <span className="text-harmony-light">Otopeni</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-10 leading-relaxed">
            Doar 2 case premium, concepute pentru familiile care caută intimitate, 
            design minimalist și o conexiune rapidă cu pulsul capitalei.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="btn-primary flex items-center justify-center gap-2">
              Solicită detalii <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href="#galerie" className="btn-secondary !border-white !text-white hover:!bg-white hover:!text-harmony-dark flex items-center justify-center gap-2">
              Programează vizionare
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 hidden md:block"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1 h-2 bg-white rounded-full"
          />
        </div>
      </motion.div>
    </section>
  );
};

const About = () => {
  return (
    <section id="despre" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80" 
              alt="Arhitectura Moderna Harmony" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 bg-harmony-light p-8 rounded-2xl hidden lg:block shadow-xl">
            <p className="text-white font-bold text-4xl">02</p>
            <p className="text-white/90 text-sm font-medium">Case Exclusiviste</p>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-harmony-light font-bold tracking-widest text-sm uppercase mb-4 block">
            Despre Proiect
          </span>
          <h2 className="heading-md mb-8">
            Calitate fără compromisuri pentru un stil de viață modern
          </h2>
          <p className="text-gray-600 text-lg mb-6 leading-relaxed">
            Harmony Residence Otopeni nu este doar un proiect imobiliar, ci o promisiune a confortului absolut. 
            Am creat acest ansamblu boutique cu gândul la nevoile familiilor tinere care își doresc o locuință 
            solidă, într-o comunitate restrânsă și liniștită.
          </p>
          <p className="text-gray-600 text-lg mb-10 leading-relaxed">
            Fiecare detaliu a fost atent planificat, de la orientarea cardinală pentru lumină naturală maximă, 
            până la materialele premium folosite în construcție, asigurând o investiție sigură pe termen lung.
          </p>
          
          <div className="grid grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-harmony-cream rounded-xl flex items-center justify-center shrink-0">
                <Users className="text-harmony-light" />
              </div>
              <div>
                <h4 className="font-bold text-harmony-dark">Comunitate</h4>
                <p className="text-sm text-gray-500">Doar 2 vecini</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-harmony-cream rounded-xl flex items-center justify-center shrink-0">
                <ShieldCheck className="text-harmony-light" />
              </div>
              <div>
                <h4 className="font-bold text-harmony-dark">Siguranță</h4>
                <p className="text-sm text-gray-500">Acces controlat</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const TechnicalDetails = () => {
  const specs = [
    { icon: <Maximize />, title: "180 mp", desc: "Suprafață Utilă" },
    { icon: <Trees />, title: "350 mp", desc: "Suprafață Teren" },
    { icon: <Home />, title: "5 Camere", desc: "Spațiu Generos" },
    { icon: <Car />, title: "2 Locuri", desc: "Parcare Proprie" },
    { icon: <Zap />, title: "Clasa A", desc: "Eficiență Energetică" },
    { icon: <ShieldCheck />, title: "Premium", desc: "Finisaje de Lux" },
  ];

  return (
    <section id="detalii" className="section-padding bg-harmony-cream">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="heading-md mb-6">Specificații Tehnice</h2>
          <p className="text-gray-600">
            Construcție realizată la cele mai înalte standarde, folosind tehnologii moderne 
            pentru a asigura un consum redus de energie și un confort termic superior.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          {specs.map((spec, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-harmony-dark/5"
            >
              <div className="text-harmony-light mb-4">
                {React.cloneElement(spec.icon as React.ReactElement, { size: 32 })}
              </div>
              <h3 className="text-xl font-bold text-harmony-dark mb-1">{spec.title}</h3>
              <p className="text-gray-500">{spec.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const images = [
    { url: "https://images.unsplash.com/photo-1600607687940-47a04b629753?auto=format&fit=crop&w=800&q=80", title: "Living Room" },
    { url: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80", title: "Bucătărie Modernă" },
    { url: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=800&q=80", title: "Dormitor Matrimonial" },
    { url: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80", title: "Baie Premium" },
    { url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80", title: "Exterior Noaptea" },
    { url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80", title: "Terasa & Grădină" },
  ];

  return (
    <section id="galerie" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-harmony-light font-bold tracking-widest text-sm uppercase mb-4 block">
              Galerie Foto
            </span>
            <h2 className="heading-md">Design Exterior & Interior</h2>
          </div>
          <p className="text-gray-500 max-w-sm">
            O privire de ansamblu asupra calității și stilului arhitectural care definește Harmony Residence.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {images.map((img, index) => (
            <motion.div 
              key={index}
              whileHover={{ scale: 1.02 }}
              className="aspect-video rounded-xl overflow-hidden cursor-pointer shadow-lg group relative"
              onClick={() => setSelectedImage(img.url)}
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-harmony-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center">
                <p className="text-white font-semibold mb-2">{img.title}</p>
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-harmony-dark">
                  <Maximize size={18} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedImage(null)}
          >
            <button className="absolute top-8 right-8 text-white hover:text-harmony-light transition-colors">
              <X size={40} />
            </button>
            <motion.img 
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              src={selectedImage} 
              className="max-w-full max-h-full rounded-lg shadow-2xl"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const Location = () => {
  return (
    <section id="locatie" className="section-padding bg-harmony-cream">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <span className="text-harmony-light font-bold tracking-widest text-sm uppercase mb-4 block">
            Locație
          </span>
          <h2 className="heading-md mb-8">Otopeni: Liniște și Conectivitate</h2>
          <div className="space-y-6">
            {[
              { title: "Acces Rapid", desc: "Doar 15 minute până în zona de nord a Bucureștiului (Pipera/Aviației)." },
              { title: "Infrastructură", desc: "Aproape de școli, grădinițe, centre comerciale și aeroport." },
              { title: "Natură", desc: "Zonă aerisită, departe de poluarea și zgomotul centrului urban." },
              { title: "Investiție", desc: "Otopeni este una dintre zonele cu cea mai mare creștere a valorii imobiliare." },
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-6 h-6 bg-harmony-light/20 text-harmony-light rounded-full flex items-center justify-center shrink-0 mt-1">
                  <MapPin size={14} />
                </div>
                <div>
                  <h4 className="font-bold text-harmony-dark">{item.title}</h4>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-200 rounded-3xl h-[400px] md:h-[500px] overflow-hidden shadow-xl relative">
          {/* Placeholder for Google Maps */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-500 p-8 text-center">
            <MapPin size={48} className="mb-4 text-harmony-light" />
            <p className="text-lg font-medium">Harta Harmony Residence Otopeni</p>
            <p className="text-sm">Strada Liniștei, Otopeni, Ilfov</p>
            <button className="mt-6 btn-primary text-sm">Deschide în Google Maps</button>
          </div>
          <img 
            src="https://picsum.photos/seed/map/1000/1000?grayscale" 
            className="w-full h-full object-cover opacity-30"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Solicitarea a fost trimisă cu succes! Vă vom contacta în cel mai scurt timp.');
    setFormData({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="heading-md mb-6">Ești gata să îți găsești noua casă?</h2>
            <p className="text-gray-600 text-lg mb-10">
              Completează formularul de mai jos sau contactează-ne direct pentru a programa o vizionare 
              sau pentru a primi broșura completă a proiectului.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-harmony-cream rounded-full flex items-center justify-center text-harmony-light">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Telefon</p>
                  <p className="font-bold text-harmony-dark">+40 7XX XXX XXX</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-harmony-cream rounded-full flex items-center justify-center text-harmony-light">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="font-bold text-harmony-dark">contact@harmony-otopeni.ro</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-harmony-cream p-8 md:p-12 rounded-3xl shadow-sm border border-harmony-dark/5"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-harmony-dark">Nume Complet</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-harmony-light focus:ring-2 focus:ring-harmony-light/20 outline-none transition-all"
                    placeholder="Ion Popescu"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-harmony-dark">Telefon</label>
                  <input 
                    type="tel" 
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-harmony-light focus:ring-2 focus:ring-harmony-light/20 outline-none transition-all"
                    placeholder="07XX XXX XXX"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-harmony-dark">Email</label>
                <input 
                  type="email" 
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-harmony-light focus:ring-2 focus:ring-harmony-light/20 outline-none transition-all"
                  placeholder="contact@email.ro"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-harmony-dark">Mesaj (Opțional)</label>
                <textarea 
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-harmony-light focus:ring-2 focus:ring-harmony-light/20 outline-none transition-all resize-none"
                  placeholder="Sunt interesat de o vizionare..."
                />
              </div>
              <button type="submit" className="btn-primary w-full py-4 text-lg">
                Trimite Solicitarea
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-harmony-dark text-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <Home className="text-harmony-dark w-6 h-6" />
              </div>
              <span className="text-xl font-bold tracking-tight">
                HARMONY <span className="text-harmony-light">RESIDENCE</span>
              </span>
            </div>
            <p className="text-white/60 max-w-sm leading-relaxed">
              Un proiect boutique premium în Otopeni, dedicat celor care apreciază designul modern, 
              calitatea construcției și liniștea unei comunități restrânse.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6">Link-uri Rapide</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#despre" className="hover:text-harmony-light transition-colors">Despre Proiect</a></li>
              <li><a href="#detalii" className="hover:text-harmony-light transition-colors">Detalii Tehnice</a></li>
              <li><a href="#galerie" className="hover:text-harmony-light transition-colors">Galerie Foto</a></li>
              <li><a href="#locatie" className="hover:text-harmony-light transition-colors">Locație</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Social Media</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-harmony-light hover:border-harmony-light transition-all">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-harmony-light hover:border-harmony-light transition-all">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-white/40">
          <p>© 2026 Harmony Residence Otopeni. Toate drepturile rezervate.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Politica de Confidențialitate</a>
            <a href="#" className="hover:text-white transition-colors">Termeni și Condiții</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <TechnicalDetails />
      <Gallery />
      <Location />
      <Contact />
      <Footer />
    </div>
  );
}
