/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import {
  Globe,
  Menu,
  X,
  ChevronRight,
  Star,
  ShieldCheck,
  Truck,
  BarChart3,
  Package,
  Users,
  Settings,
  LayoutDashboard,
  PlusCircle,
  Search,
  Filter,
  ArrowRight,
  Download,
  CreditCard,
  History,
  FileText,
  Zap,
  CheckCircle2,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  Clock,
  ShoppingBag
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar
} from 'recharts';
import { BuyerType, Product } from './types';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { AdminPanelPage } from './pages/AdminPanel';

// --- Components ---

const Navbar = ({
  isLoggedIn,
  userRole,
  isAdmin,
  handleLogout,
  activePage,
  setActivePage
}: {
  isLoggedIn: boolean;
  userRole: BuyerType | null;
  isAdmin: boolean;
  handleLogout: () => void;
  activePage: string;
  setActivePage: (p: string) => void;
  key?: string;
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="glass-nav border-b border-brand-navy/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-24 items-center">
          <div
            className="text-2xl font-serif font-black tracking-tight cursor-pointer flex flex-col leading-none"
            onClick={() => setActivePage('home')}
          >
            <span className="text-brand-navy">ZAYNO</span>
            <span className="text-brand-gold text-[10px] tracking-[0.4em] font-bold mt-1">GLOBAL EXPORT</span>
          </div>

          <div className="hidden md:flex items-center space-x-10 text-[11px] font-bold uppercase tracking-[0.2em]">
            <button onClick={() => setActivePage('home')} className={`hover:text-brand-gold transition-colors ${activePage === 'home' ? 'text-brand-gold' : 'text-brand-navy'}`}>Home</button>
            <button onClick={() => setActivePage('products')} className={`hover:text-brand-gold transition-colors ${activePage === 'products' ? 'text-brand-gold' : 'text-brand-navy'}`}>Products</button>
            <button onClick={() => setActivePage('about')} className={`hover:text-brand-gold transition-colors ${activePage === 'about' ? 'text-brand-gold' : 'text-brand-navy'}`}>About</button>
            <button onClick={() => setActivePage('contact')} className={`hover:text-brand-gold transition-colors ${activePage === 'contact' ? 'text-brand-gold' : 'text-brand-navy'}`}>Contact</button>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {isLoggedIn && (
              <div className="flex items-center gap-3 px-4 py-2 bg-brand-bg border border-brand-navy/5 rounded-full">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
                <span className="text-[9px] font-bold uppercase tracking-widest text-brand-navy/60">
                  {userRole === 'international' ? 'International Buyer' : 'Retail Customer'}
                </span>
              </div>
            )}

            <div className="flex items-center gap-4">
              {isLoggedIn ? (
                <>
                  <button onClick={() => setActivePage('dashboard')} className="p-2 text-brand-navy hover:text-brand-gold transition-colors">
                    <Users size={20} />
                  </button>
                  {/* Admin icon â€” only shown if logged in as admin */}
                  {isAdmin && (
                    <button onClick={() => setActivePage('admin')} className="p-2 text-brand-navy hover:text-brand-gold transition-colors">
                      <LayoutDashboard size={20} />
                    </button>
                  )}
                  <button
                    onClick={handleLogout}
                    className="text-[10px] font-bold uppercase tracking-widest text-brand-gold hover:text-brand-navy transition-colors ml-2"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setActivePage('login')}
                    className="text-[10px] font-bold uppercase tracking-widest text-brand-navy hover:text-brand-gold transition-colors"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => setActivePage('register')}
                    className="px-8 py-3 bg-brand-navy text-white text-[10px] font-bold uppercase tracking-widest hover:bg-brand-gold transition-all rounded-xl shadow-lg"
                  >
                    Register
                  </button>
                </div>
              )}
            </div>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-brand-navy">
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-brand-green/10 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              <button onClick={() => { setActivePage('home'); setIsMenuOpen(false) }} className="block w-full text-left py-2 text-sm font-bold uppercase tracking-widest text-brand-navy">Home</button>
              <button onClick={() => { setActivePage('products'); setIsMenuOpen(false) }} className="block w-full text-left py-2 text-sm font-bold uppercase tracking-widest text-brand-navy">Products</button>
              <button onClick={() => { setActivePage('about'); setIsMenuOpen(false) }} className="block w-full text-left py-2 text-sm font-bold uppercase tracking-widest text-brand-navy">About</button>
              <button onClick={() => { setActivePage('contact'); setIsMenuOpen(false) }} className="block w-full text-left py-2 text-sm font-bold uppercase tracking-widest text-brand-navy">Contact</button>

              <div className="pt-4 border-t border-brand-navy/5">
                {isLoggedIn ? (
                  <div className="space-y-6">
                    <div className="space-y-4">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">My Account</h4>
                      <div className="grid grid-cols-1 gap-2">
                        <button onClick={() => { setActivePage('dashboard'); setIsMenuOpen(false) }} className="flex items-center gap-3 py-2 text-sm font-bold uppercase tracking-widest text-brand-navy">
                          <LayoutDashboard size={16} className="text-brand-gold" />
                          Dashboard
                        </button>
                        <button onClick={() => { setActivePage('dashboard'); setIsMenuOpen(false) }} className="flex items-center gap-3 py-2 text-sm font-bold uppercase tracking-widest text-brand-navy">
                          <History size={16} className="text-brand-gold" />
                          My Orders
                        </button>
                        <button onClick={() => { setActivePage('dashboard'); setIsMenuOpen(false) }} className="flex items-center gap-3 py-2 text-sm font-bold uppercase tracking-widest text-brand-navy">
                          <Truck size={16} className="text-brand-gold" />
                          Track Shipment
                        </button>
                        <button onClick={() => { setActivePage('dashboard'); setIsMenuOpen(false) }} className="flex items-center gap-3 py-2 text-sm font-bold uppercase tracking-widest text-brand-navy">
                          <CreditCard size={16} className="text-brand-gold" />
                          Payments
                        </button>
                        <button onClick={() => { setActivePage('dashboard'); setIsMenuOpen(false) }} className="flex items-center gap-3 py-2 text-sm font-bold uppercase tracking-widest text-brand-navy">
                          <FileText size={16} className="text-brand-gold" />
                          Invoices
                        </button>
                        <button onClick={() => { setActivePage('dashboard'); setIsMenuOpen(false) }} className="flex items-center gap-3 py-2 text-sm font-bold uppercase tracking-widest text-brand-navy">
                          <Settings size={16} className="text-brand-gold" />
                          Settings
                        </button>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-brand-navy/5">
                      <div className="flex items-center gap-2 mb-4">
                        <div className={`w-2 h-2 rounded-full ${userRole === 'international' ? 'bg-blue-500' : 'bg-emerald-500'}`} />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-brand-navy/60 px-2 py-1 bg-brand-navy/5 rounded-full">
                          {userRole === 'international' ? 'International Buyer' : 'Retail Customer'}
                        </span>
                      </div>
                      <button onClick={handleLogout} className="block w-full text-left py-2 text-sm font-bold uppercase tracking-widest text-brand-gold">Logout</button>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-4">
                    <button onClick={() => { setActivePage('login'); setIsMenuOpen(false) }} className="w-full py-3 border border-brand-navy/20 text-brand-navy text-[10px] font-bold uppercase tracking-widest rounded-xl text-center">Login</button>
                    <button onClick={() => { setActivePage('register'); setIsMenuOpen(false) }} className="w-full py-3 bg-brand-gold text-white text-[10px] font-bold uppercase tracking-widest rounded-xl text-center">Register</button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const ProductCard = ({ product, buyerType, onClick }: { product: Product; buyerType: BuyerType; onClick: () => void; key?: string }) => {
  const price = product.type === 'INTERNATIONAL' ? product.exportPrice : product.retailPrice;
  const currency = product.currency === 'USD' ? '$' : '₹';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-white rounded-xl shadow-sm hover:shadow-lg border border-gray-100 overflow-hidden cursor-pointer transition-all duration-300"
      onClick={onClick}
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-brand-bg">
        <img
          src={product.imageUrl || product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          referrerPolicy="no-referrer"
        />
        {product.type === 'INTERNATIONAL' && (
          <div className="absolute top-3 left-3 bg-brand-gold text-white text-[9px] font-bold px-2.5 py-1 rounded-md uppercase tracking-widest">
            MOQ: {product.moq} Units
          </div>
        )}

      </div>
      <div className="p-5">
        <p className="text-[10px] uppercase tracking-widest text-brand-gold font-bold mb-1">{product.category}</p>
        <h3 className="text-base font-serif font-semibold mb-3 group-hover:text-brand-gold transition-colors line-clamp-1">{product.name}</h3>
        <div className="flex justify-between items-end">
          <div>
            <p className="text-[9px] uppercase tracking-widest text-brand-navy/40 mb-0.5">Starting from</p>
            <p className="text-lg font-bold text-brand-navy">{currency}{price.toLocaleString()}</p>
          </div>
          <div className="p-2 bg-brand-navy/5 rounded-lg group-hover:bg-brand-navy group-hover:text-white transition-all">
            <ArrowRight size={16} />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Footer = ({ categoriesList }: { categoriesList: any[] }) => (
  <footer className="bg-brand-navy text-white pt-20 pb-10">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <div className="text-2xl font-serif font-black tracking-tight mb-6 flex flex-col leading-none">
            <span className="text-white">ZAYNO</span>
            <span className="text-brand-gold text-[10px] tracking-[0.4em] font-bold mt-1">GLOBAL EXPORT</span>
          </div>
          <p className="text-sm text-white/60 leading-relaxed mb-6">
            Connecting the finest Indian heritage with the global marketplace. Premium quality, ethically sourced, and globally delivered.
          </p>
          <div className="flex gap-4">
            {/* Social Icons */}
            <div className="w-8 h-8 border border-white/20 flex items-center justify-center hover:border-brand-gold transition-colors cursor-pointer">
              <Globe size={14} />
            </div>
          </div>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-8 text-brand-gold">Quick Links</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li className="hover:text-white cursor-pointer transition-colors">Our Story</li>
            <li className="hover:text-white cursor-pointer transition-colors">Export Process</li>
            <li className="hover:text-white cursor-pointer transition-colors">Bulk Inquiries</li>
            <li className="hover:text-white cursor-pointer transition-colors">Certifications</li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-8 text-brand-gold">Categories</h4>
          <ul className="space-y-4 text-sm text-white/60">
            {categoriesList.map(c => (
              <li key={c.id} className="hover:text-white cursor-pointer transition-colors">{c.name}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.2em] mb-8 text-brand-gold">Contact</h4>
          <ul className="space-y-4 text-sm text-white/60">
            <li>123 Export Plaza, Mumbai, India</li>
            <li>contact@indoglobal.com</li>
            <li>+91 22 4567 8900</li>
            <li className="pt-4">
              <div className="flex items-center gap-2 text-brand-gold">
                <ShieldCheck size={16} />
                <span className="text-[10px] font-bold uppercase tracking-widest">Verified Exporter</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-[10px] uppercase tracking-widest text-white/40">Â© 2026 Zayno Global Export Pvt Ltd. All rights reserved.</p>
        <div className="flex gap-8 text-[10px] uppercase tracking-widest text-white/40">
          <span className="flex items-center gap-1"><ShieldCheck size={10} /> Export Certified</span>
          <span className="flex items-center gap-1"><Truck size={10} /> Global Shipping</span>
          <span className="hover:text-white cursor-pointer">Privacy Policy</span>
          <span className="hover:text-white cursor-pointer">Terms of Service</span>
        </div>
      </div>
    </div>
  </footer>
);

// --- Pages ---

const HomePage = ({
  buyerType,
  setBuyerType,
  setActivePage,
  setSelectedProduct,
  productsList,
  categoriesList
}: {
  buyerType: BuyerType;
  setBuyerType: (t: BuyerType) => void;
  setActivePage: (p: string) => void;
  setSelectedProduct: (p: Product) => void;
  productsList: any;
  categoriesList: any[];
  key?: string;
}) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
    {/* Hero Section */}
    <section className="relative h-[90vh] flex items-center overflow-hidden bg-brand-green">
      <div className="absolute inset-0 opacity-40">
        <img
          src="https://picsum.photos/seed/export/1920/1080?grayscale"
          className="w-full h-full object-cover"
          alt="Hero Background"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-brand-navy via-brand-navy/80 to-transparent"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-6xl md:text-8xl text-white font-serif mb-8 leading-[0.9] font-black"
          >
            Delivering Indiaâ€™s <br /> <span className="italic text-brand-gold font-normal">Excellence to the World.</span>
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-white/80 text-lg mb-10 leading-relaxed font-light max-w-xl"
          >
            Zayno Global Export Pvt Ltd bridges the gap between traditional Indian heritage and the global marketplace. Premium quality, ethically sourced, and globally delivered.
          </motion.p>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap gap-4"
          >
            <button
              onClick={() => setActivePage('products')}
              className="px-8 py-4 bg-brand-gold text-white hover:bg-brand-gold/90 transition-all duration-300 uppercase tracking-[0.2em] text-[10px] font-bold shadow-2xl"
            >
              Explore Our Products
            </button>
            <button
              onClick={() => setActivePage('about')}
              className="px-8 py-4 border border-white/30 text-white hover:bg-white hover:text-brand-navy transition-all duration-300 uppercase tracking-[0.2em] text-[10px] font-bold"
            >
              Our Story
            </button>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Categories */}
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-16">
          <div>
            <h2 className="text-4xl font-serif mb-4">Our Products</h2>
            <p className="text-brand-navy/60 uppercase tracking-widest text-[10px] font-bold">Explore Our Product Categories</p>
          </div>
          <button onClick={() => setActivePage('products')} className="text-xs font-bold uppercase tracking-widest flex items-center gap-2 hover:text-brand-gold transition-colors">
            View All Products <ChevronRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categoriesList.filter((cat: any) => cat.status === 'ACTIVE').map((cat: any, idx: number) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              viewport={{ once: true }}
              onClick={() => setActivePage('products')}
              className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl cursor-pointer transition-all duration-300 border border-gray-100"
            >
              {/* Category Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={cat.imageUrl || `https://picsum.photos/seed/${cat.slug}/600/400`}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
              </div>
              {/* Category Info */}
              <div className="p-5">
                <h3 className="text-lg font-bold text-brand-navy mb-1 group-hover:text-brand-gold transition-colors duration-300">{cat.name}</h3>
                {cat.description && <p className="text-brand-navy/50 text-xs leading-relaxed mb-3 line-clamp-2">{cat.description}</p>}
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-navy/30">{cat._count?.products ?? 0} Products</span>
                  <div className="w-0 group-hover:w-8 h-0.5 bg-brand-gold transition-all duration-300"></div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>


    {/* Why Choose Us */}
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-5xl font-serif mb-8 leading-tight">Why Global Partners <br /> <span className="text-brand-gold">Trust Zayno Global.</span></h2>
            <div className="space-y-10">
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-brand-navy/5 flex items-center justify-center shrink-0">
                  <ShieldCheck className="text-brand-gold" size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2 uppercase tracking-wide">Quality Assurance</h4>
                  <p className="text-brand-navy/60 text-sm leading-relaxed">Every shipment undergoes rigorous multi-stage quality checks and international standard certifications.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-brand-navy/5 flex items-center justify-center shrink-0">
                  <Globe className="text-brand-gold" size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2 uppercase tracking-wide">Global Logistics</h4>
                  <p className="text-brand-navy/60 text-sm leading-relaxed">Seamless door-to-door delivery with real-time tracking and comprehensive customs documentation support.</p>
                </div>
              </div>
              <div className="flex gap-6">
                <div className="w-14 h-14 bg-brand-navy/5 flex items-center justify-center shrink-0">
                  <Users className="text-brand-gold" size={28} />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-2 uppercase tracking-wide">Direct Sourcing</h4>
                  <p className="text-brand-navy/60 text-sm leading-relaxed">We work directly with farmers and artisans, ensuring fair trade and competitive pricing for bulk buyers.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden">
              <img
                src="https://picsum.photos/seed/trust/800/1000"
                alt="Trust"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 bg-brand-navy p-10 text-white hidden md:block">
              <p className="text-5xl font-serif mb-2">15+</p>
              <p className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-gold">Countries Served</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </motion.div>
);

const ProductsPage = ({
  buyerType,
  setSelectedProduct,
  setActivePage,
  productsList,
  categoriesList
}: {
  buyerType: BuyerType;
  setSelectedProduct: (p: Product) => void;
  setActivePage: (p: string) => void;
  productsList: { international: Product[], retail: Product[] };
  categoriesList: any[];
  key?: string;
}) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filter States
  const [sortBy, setSortBy] = useState('latest');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [moqRange, setMoqRange] = useState(500);
  const [priceRange, setPriceRange] = useState(20000);

  const { filteredInt, filteredRet } = useMemo(() => {
    const applyFilters = (list: Product[]) => {
      let filtered = [...(list || [])];

      // Search
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        filtered = filtered.filter(p =>
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
        );
      }

      // Category
      if (activeCategory !== 'All') {
        filtered = filtered.filter(p => p.category === activeCategory);
      } else if (selectedCategories.length > 0) {
        filtered = filtered.filter(p => selectedCategories.includes(p.category));
      }

      // MOQ (only applies to international)
      if (filtered.length > 0 && filtered[0].type === 'INTERNATIONAL') {
        filtered = filtered.filter(p => p.moq <= moqRange);
      }

      // Price
      filtered = filtered.filter(p => {
        const price = p.type === 'INTERNATIONAL' ? p.exportPrice : p.retailPrice;
        return price <= priceRange;
      });

      // Sort
      filtered.sort((a, b) => {
        const priceA = a.type === 'INTERNATIONAL' ? a.exportPrice : a.retailPrice;
        const priceB = b.type === 'INTERNATIONAL' ? b.exportPrice : b.retailPrice;

        if (sortBy === 'price-low') return priceA - priceB;
        if (sortBy === 'price-high') return priceB - priceA;
        return 0;
      });

      return filtered;
    };

    return {
      filteredInt: applyFilters(productsList.international),
      filteredRet: applyFilters(productsList.retail)
    };
  }, [activeCategory, searchQuery, sortBy, selectedCategories, moqRange, priceRange, productsList]);

  const handleClearFilters = () => {
    setSortBy('latest');
    setSelectedCategories([]);
    setMoqRange(500);
    setPriceRange(20000);
    setActiveCategory('All');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-brand-bg min-h-screen relative">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-10 text-center">
          <h1 className="text-4xl font-serif font-black mb-2 text-brand-navy">Our Products</h1>
          <p className="text-brand-navy/50 text-sm uppercase tracking-widest font-bold">
            {buyerType === 'international' ? 'Wholesale Export Catalog' : 'Premium Retail Collection'}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-white rounded-xl border border-gray-100 p-4 shadow-sm sticky top-20 z-40">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar flex-1">
            {['All', ...categoriesList.map((c: any) => c.name)].map((cat: string) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setSelectedCategories([]);
                }}
                className={`px-4 py-2 text-[10px] font-bold uppercase tracking-widest whitespace-nowrap transition-all rounded-lg border ${activeCategory === cat ? 'bg-brand-navy text-white border-brand-navy' : 'text-brand-navy/50 hover:text-brand-navy border-transparent hover:border-gray-200'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <div className="relative flex-1 md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-brand-navy/30" size={14} />
              <input
                type="text"
                placeholder="Search products, spices, fabrics..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-gold/30 focus:border-brand-gold transition-all"
              />
            </div>
            <button
              onClick={() => setIsFilterOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-brand-navy text-white text-[10px] font-bold uppercase tracking-widest rounded-lg hover:bg-brand-gold transition-all shadow-sm"
            >
              <Filter size={14} />
              Filters
            </button>
          </div>
        </div>

        {/* Product Grid — Role Based Rendering */}
        {(!productsList.international?.length && !productsList.retail?.length) ? (
          <div className="text-center py-20 text-gray-500">
            <Search size={40} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-serif mb-2 text-gray-600">No products available at the moment.</h3>
            <p className="text-gray-400 text-sm">Please check back later.</p>
          </div>
        ) : (filteredInt.length === 0 && filteredRet.length === 0) ? (
          <div className="text-center py-20 text-gray-500">
            <Search size={40} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-serif mb-2 text-gray-600">No products found</h3>
            <p className="text-gray-400 text-sm">Try adjusting your search or filters to find what you're looking for.</p>
            <button
              onClick={() => { setSearchQuery(''); handleClearFilters(); }}
              className="mt-6 text-[10px] font-bold uppercase tracking-widest text-brand-gold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div>
            {/* International Section */}
            {filteredInt.length > 0 && (
              <section className="mb-12">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-serif font-bold text-brand-navy flex items-center gap-3">
                    International Wholesale
                    <span className="text-[9px] bg-blue-50 text-blue-600 px-2.5 py-1 rounded-md tracking-widest uppercase font-bold">Export</span>
                  </h2>
                  <span className="text-sm text-gray-400">{filteredInt.length} product{filteredInt.length > 1 ? 's' : ''}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredInt.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      buyerType={buyerType}
                      onClick={() => { setSelectedProduct(product); setActivePage('product-detail') }}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Empty State for LoggedIn International */}
            {productsList.international?.length === 0 && buyerType === 'international' && (
              <div className="text-center py-20 text-gray-500">
                <h3 className="text-xl font-serif mb-2 text-gray-600">No international products available.</h3>
              </div>
            )}

            {/* Section Divider */}
            {filteredInt.length > 0 && filteredRet.length > 0 && (
              <div className="border-t border-gray-200 my-12" />
            )}

            {/* Retail Section */}
            {filteredRet.length > 0 && (
              <section className="mb-12">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-serif font-bold text-brand-navy flex items-center gap-3">
                    Retail Collection
                    <span className="text-[9px] bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-md tracking-widest uppercase font-bold">Domestic</span>
                  </h2>
                  <span className="text-sm text-gray-400">{filteredRet.length} product{filteredRet.length > 1 ? 's' : ''}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filteredRet.map(product => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      buyerType={buyerType}
                      onClick={() => { setSelectedProduct(product); setActivePage('product-detail') }}
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Empty State for LoggedIn Retail */}
            {productsList.retail?.length === 0 && buyerType === 'retail' && (
              <div className="text-center py-20 text-gray-500">
                <h3 className="text-xl font-serif mb-2 text-gray-600">No retail products available.</h3>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Filter Panel Overlay */}
      <AnimatePresence>
        {isFilterOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsFilterOpen(false)}
              className="fixed inset-0 bg-brand-navy/30 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col"
            >
              <div className="p-8 border-b border-gray-100 flex justify-between items-center">
                <h2 className="text-2xl font-serif font-black">Filters</h2>
                <button onClick={() => setIsFilterOpen(false)} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-8 space-y-10">
                {/* Sort Options */}
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-6">Sort By</h4>
                  <div className="space-y-4">
                    {[
                      { id: 'latest', label: 'Latest Arrival' },
                      { id: 'price-low', label: 'Price: Low to High' },
                      { id: 'price-high', label: 'Price: High to Low' },
                    ].map(option => (
                      <label key={option.id} className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center">
                          <input
                            type="radio"
                            name="sort"
                            checked={sortBy === option.id}
                            onChange={() => setSortBy(option.id)}
                            className="appearance-none w-5 h-5 border-2 border-brand-navy/20 rounded-full checked:border-brand-gold transition-all"
                          />
                          {sortBy === option.id && <div className="absolute w-2.5 h-2.5 bg-brand-gold rounded-full" />}
                        </div>
                        <span className={`text-sm font-medium transition-colors ${sortBy === option.id ? 'text-brand-navy' : 'text-brand-navy/50 group-hover:text-brand-navy'}`}>{option.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Categories */}
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-6">Categories</h4>
                  <div className="grid grid-cols-1 gap-4">
                    {categoriesList.map((cat: any) => (
                      <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center">
                          <input
                            type="checkbox"
                            checked={selectedCategories.includes(cat.name)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setSelectedCategories([...selectedCategories, cat.name]);
                                setActiveCategory('All');
                              } else {
                                setSelectedCategories(selectedCategories.filter(c => c !== cat.name));
                              }
                            }}
                            className="appearance-none w-5 h-5 border-2 border-brand-navy/20 rounded-md checked:bg-brand-gold checked:border-brand-gold transition-all"
                          />
                          {selectedCategories.includes(cat.name) && <div className="absolute text-white"><X size={12} strokeWidth={4} /></div>}
                        </div>
                        <span className={`text-sm font-medium transition-colors ${selectedCategories.includes(cat.name) ? 'text-brand-navy' : 'text-brand-navy/50 group-hover:text-brand-navy'}`}>{cat.name}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* MOQ Range */}
                {buyerType === 'international' && (
                  <div>
                    <div className="flex justify-between items-center mb-6">
                      <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">Max MOQ</h4>
                      <span className="text-sm font-bold">{moqRange} Units</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="1000"
                      step="10"
                      value={moqRange}
                      onChange={(e) => setMoqRange(parseInt(e.target.value))}
                      className="w-full accent-brand-gold h-1.5 bg-brand-navy/5 rounded-lg appearance-none cursor-pointer"
                    />
                  </div>
                )}

                {/* Price Range */}
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">Max Price</h4>
                    <span className="text-sm font-bold">{buyerType === 'international' ? '$' : '₹'}{priceRange.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max={buyerType === 'international' ? 10000 : 50000}
                    step={buyerType === 'international' ? 100 : 500}
                    value={priceRange}
                    onChange={(e) => setPriceRange(parseInt(e.target.value))}
                    className="w-full accent-brand-gold h-1.5 bg-brand-navy/5 rounded-lg appearance-none cursor-pointer"
                  />
                </div>
              </div>

              <div className="p-8 border-t border-gray-100 bg-gray-50 flex gap-4">
                <button
                  onClick={handleClearFilters}
                  className="flex-1 py-3.5 border border-gray-300 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-white transition-colors"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setIsFilterOpen(false)}
                  className="flex-1 py-3.5 bg-brand-navy text-white rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-brand-gold transition-colors"
                >
                  Apply Filters
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const ProductDetailPage = ({
  product,
  buyerType,
  setSelectedProduct,
  setActivePage,
  productsList
}: {
  product: Product;
  buyerType: BuyerType;
  setSelectedProduct?: (p: Product) => void;
  setActivePage?: (p: string) => void;
  productsList?: any;
  key?: string;
}) => {
  const [quantity, setQuantity] = useState(1);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [fetchedProduct, setFetchedProduct] = useState<Product | null>(null);

  const currentProduct = fetchedProduct || product;
  const activeWeights = currentProduct.weightOptions?.filter((w: any) => w.isActive) || [];
  const [selectedWeight, setSelectedWeight] = useState<any>(activeWeights.length > 0 ? activeWeights[0] : null);

  useEffect(() => {
    setLoading(true);
    const headers: any = { 'Content-Type': 'application/json' };
    const token = localStorage.getItem('token');
    if (token) headers['Authorization'] = `Bearer ${token}`;
    fetch(`/api/public/product/${product.id}`, { headers })
      .then(r => r.json())
      .then(data => {
        if (data.product) setFetchedProduct(data.product);
        if (data.related) setRelatedProducts(data.related);
      })
      .catch(() => { })
      .finally(() => setLoading(false));
  }, [product.id]);

  useEffect(() => {
    const weights = (fetchedProduct || product).weightOptions?.filter((w: any) => w.isActive) || [];
    if (weights.length > 0) setSelectedWeight(weights[0]);
  }, [fetchedProduct]);

  const p = currentProduct;
  const price = p.type === 'INTERNATIONAL' ? p.exportPrice : p.retailPrice;
  const currencySymbol = p.currency === 'USD' ? '$' : '\u20b9';
  const displayPrice = selectedWeight?.price || price;
  const mrp = Math.round(displayPrice * 1.25);
  const savings = mrp - displayPrice;
  const certs = p.certifications || ['ISO 9001', 'FSSAI Certified', 'Export Quality'];

  const bulkTiers = [
    { range: `${p.moq}\u2013${p.moq * 2} units`, price: currencySymbol + p.exportPrice.toLocaleString(), discount: 'Base Price' },
    { range: `${p.moq * 2 + 1}\u2013${p.moq * 5} units`, price: currencySymbol + Math.round(p.exportPrice * 0.95).toLocaleString(), discount: '5% Off' },
    { range: `${p.moq * 5 + 1}+ units`, price: currencySymbol + Math.round(p.exportPrice * 0.90).toLocaleString(), discount: '10% Off' },
  ];

  const whatsappRetail = () => {
    const qtyText = quantity > 1 ? `${quantity}x ` : '';
    const wText = selectedWeight ? `(${selectedWeight.label}) ` : '';
    const total = displayPrice * quantity;
    const msg = `Hi! I'd like to order:\n\n\ud83d\uded2 *${p.name}*\n\ud83d\udce6 ${qtyText}${wText}\n\ud83d\udcb0 Total: ${currencySymbol}${total.toLocaleString()}\n\nPlease confirm availability.`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, '_blank');
  };

  const whatsappInternational = () => {
    const msg = `Hi! I'm interested in a bulk order:\n\n\ud83d\udce6 *${p.name}*\n\ud83d\udd22 MOQ: ${p.moq} units\n\ud83d\udcb0 Unit Price: ${currencySymbol}${p.exportPrice.toLocaleString()}\n\nPlease share bulk pricing, shipping options, and lead time.\n\nThank you!`;
    window.open(`https://wa.me/919876543210?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="bg-brand-bg min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <button onClick={() => setActivePage?.('home')} className="hover:text-brand-navy transition-colors">Home</button>
            <ChevronRight size={14} />
            <button onClick={() => setActivePage?.('products')} className="hover:text-brand-navy transition-colors">Products</button>
            <ChevronRight size={14} />
            <span className="text-brand-navy font-medium truncate max-w-[200px]">{p.name}</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Main 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left \u2014 Image */}
          <div className="space-y-4">
            <div className="aspect-square overflow-hidden bg-white rounded-2xl border border-gray-100 shadow-sm">
              <img src={p.imageUrl || p.image} alt={p.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square bg-white rounded-xl border border-gray-100 cursor-pointer hover:border-brand-gold transition-colors overflow-hidden shadow-sm">
                  <img src={`https://picsum.photos/seed/${p.id}${i}/400/400`} alt="Gallery" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
                </div>
              ))}
            </div>
          </div>

          {/* Right \u2014 Info */}
          <div className="flex flex-col">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-gold mb-2">{p.category}</p>
            <h1 className="text-3xl lg:text-4xl font-serif font-black text-brand-navy mb-3">{p.name}</h1>
            <div className="flex items-center gap-3 mb-6">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest ${p.type === 'INTERNATIONAL' ? 'bg-blue-50 text-blue-600' : 'bg-emerald-50 text-emerald-600'}`}>
                <span className={`w-1.5 h-1.5 rounded-full ${p.type === 'INTERNATIONAL' ? 'bg-blue-500' : 'bg-emerald-500'}`} />
                {p.type === 'INTERNATIONAL' ? 'International Export' : 'Retail Product'}
              </span>
            </div>
            <p className="text-gray-500 leading-relaxed text-sm mb-8">{p.description}</p>

            {/* Pricing Card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
              {p.type === 'INTERNATIONAL' ? (
                <div className="space-y-5">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-1">Bulk Export Price</p>
                    <div className="flex items-baseline gap-2">
                      <span className="text-3xl font-black text-brand-navy">{currencySymbol}{p.exportPrice.toLocaleString()}</span>
                      <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">/ unit</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6 pt-5 border-t border-gray-100">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Min. Order (MOQ)</p>
                      <p className="text-lg font-serif font-bold text-brand-navy">{p.moq} Units</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-1">Est. Total Cost</p>
                      <p className="text-lg font-serif font-bold text-brand-gold">{currencySymbol}{(p.exportPrice * p.moq).toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-1">Retail Price</p>
                      <div className="flex items-baseline gap-3">
                        <span className="text-3xl font-black text-brand-navy">{currencySymbol}{displayPrice.toLocaleString()}</span>
                        <span className="text-base text-gray-300 line-through font-medium">{currencySymbol}{mrp.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="bg-green-50 text-green-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Save {currencySymbol}{savings.toLocaleString()}</div>
                  </div>
                  {activeWeights.length > 0 && (
                    <div className="pt-4 border-t border-gray-100">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">Select Size</p>
                      <div className="flex flex-wrap gap-2">
                        {activeWeights.map((w: any) => (
                          <button key={w.id || w.label} onClick={() => setSelectedWeight(w)} className={`px-4 py-2.5 border rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${selectedWeight?.label === w.label ? 'border-brand-navy bg-brand-navy text-white shadow-md' : 'border-gray-200 text-gray-600 hover:border-brand-navy hover:text-brand-navy'}`}>
                            {w.label}{w.price && <span className="ml-1 text-[9px] opacity-70">\u2022 {currencySymbol}{w.price}</span>}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-400"><Truck size={14} /><span className="text-[10px] font-bold uppercase tracking-widest">Delivery: 3-5 Days</span></div>
                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                      <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2 hover:bg-gray-50 transition-colors font-bold text-gray-600">&minus;</button>
                      <span className="px-4 py-2 text-sm font-bold border-x border-gray-200 min-w-[44px] text-center">{quantity}</span>
                      <button onClick={() => setQuantity(quantity + 1)} className="px-3 py-2 hover:bg-gray-50 transition-colors font-bold text-gray-600">+</button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Bulk Pricing Table (International) */}
            {p.type === 'INTERNATIONAL' && (
              <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-4">Bulk Pricing Tiers</h4>
                {bulkTiers.map((tier, i) => (
                  <div key={i} className={`flex items-center justify-between py-3 ${i < bulkTiers.length - 1 ? 'border-b border-gray-50' : ''}`}>
                    <span className="text-sm text-gray-600">{tier.range}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-brand-navy">{tier.price}/unit</span>
                      <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded ${i === 0 ? 'bg-gray-100 text-gray-500' : 'bg-green-50 text-green-600'}`}>{tier.discount}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Export Notes (International) */}
            {p.type === 'INTERNATIONAL' && (
              <div className="bg-amber-50 rounded-xl p-4 mb-6 border border-amber-100">
                <div className="flex items-start gap-3">
                  <Globe size={16} className="text-amber-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-amber-800 mb-1">Export Notes</p>
                    <p className="text-xs text-amber-700 leading-relaxed">All international orders include export-grade packaging, phytosanitary certificates, and customs documentation. Shipping FOB Indian port. LC/TT payment accepted.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="space-y-3 mb-8">
              {p.type === 'INTERNATIONAL' ? (
                <>
                  <button onClick={whatsappInternational} className="w-full py-4 bg-[#25D366] text-white text-xs font-bold uppercase tracking-[0.15em] rounded-xl hover:bg-[#20bd5a] transition-all shadow-md flex items-center justify-center gap-2"><MessageCircle size={16} /> Inquiry on WhatsApp</button>
                  <button className="w-full py-4 border border-gray-200 text-brand-navy text-xs font-bold uppercase tracking-[0.15em] rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2"><Download size={14} /> Request Quote</button>
                </>
              ) : (
                <>
                  <button onClick={whatsappRetail} className="w-full py-4 bg-[#25D366] text-white text-xs font-bold uppercase tracking-[0.15em] rounded-xl hover:bg-[#20bd5a] transition-all shadow-md flex items-center justify-center gap-2"><MessageCircle size={18} /> Order on WhatsApp</button>
                  <button className="w-full py-4 bg-brand-navy text-white text-xs font-bold uppercase tracking-[0.15em] rounded-xl hover:bg-brand-navy/90 transition-all shadow-md flex items-center justify-center gap-2"><ShoppingBag size={16} /> Add to Cart</button>
                </>
              )}
            </div>

            {/* Certifications */}
            <div className="border-t border-gray-100 pt-6">
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-4">Quality Assurance</h4>
              <div className="grid grid-cols-2 gap-3">
                {certs.map((cert: string) => (
                  <div key={cert} className="flex items-center gap-2.5 p-3 bg-white rounded-xl border border-gray-100">
                    <CheckCircle2 size={14} className="text-brand-gold shrink-0" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-600">{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Full Description */}
        {(p as any).fullDescription && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 mb-12">
            <h3 className="text-lg font-serif font-bold text-brand-navy mb-4">Product Details</h3>
            <p className="text-gray-500 leading-relaxed">{(p as any).fullDescription}</p>
          </div>
        )}

        {/* Specifications */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 mb-12">
          <h3 className="text-lg font-serif font-bold text-brand-navy mb-6">Specifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
            {[
              { label: 'Origin', value: 'India' },
              { label: 'Grade', value: 'Premium Export Quality' },
              { label: 'Packaging', value: p.type === 'INTERNATIONAL' ? 'Bulk / Custom Packaging' : 'Retail Packaging' },
              { label: 'Shelf Life', value: '24 Months' },
              ...(p.type === 'INTERNATIONAL' ? [
                { label: 'Min Order Qty', value: `${p.moq} Units` },
                { label: 'Payment Terms', value: 'LC / TT' }
              ] : [
                { label: 'Available Sizes', value: activeWeights.map((w: any) => w.label).join(', ') || 'Standard' },
                { label: 'Delivery', value: '3-5 Business Days' }
              ]),
            ].map(spec => (
              <div key={spec.label} className="flex justify-between py-3.5 border-b border-gray-50">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">{spec.label}</span>
                <span className="text-sm font-medium text-brand-navy">{spec.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-serif font-bold text-brand-navy">Related Products</h3>
              <button onClick={() => setActivePage?.('products')} className="text-[10px] font-bold uppercase tracking-widest text-brand-gold hover:underline">View All \u2192</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((rp: Product) => (
                <ProductCard key={rp.id} product={rp} buyerType={buyerType} onClick={() => { if (setSelectedProduct) { setSelectedProduct(rp); window.scrollTo({ top: 0, behavior: 'smooth' }); } }} />
              ))}
            </div>
          </section>
        )}
      </div>
    </motion.div>
  );
};



const AboutPage = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* 1. Hero Section */}
      <section className="relative py-32 bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://picsum.photos/seed/export-warehouse/1920/1080?blur=10"
            alt="Background"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-serif font-black text-white mb-6">About Zayno Global Export Pvt Ltd</h1>
          <p className="text-brand-gold text-lg md:text-xl font-bold uppercase tracking-[0.3em]">Delivering Indiaâ€™s Excellence to the World.</p>
        </div>
      </section>

      {/* 2. Company Introduction */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-serif font-black mb-6">Who We Are</h2>
                <p className="text-brand-navy/70 leading-relaxed text-lg">
                  Zayno Global Export Pvt Ltd is an India-based export and retail company specializing in high-quality spices, textiles, and natural products.
                </p>
              </div>
              <div>
                <h2 className="text-3xl font-serif font-black mb-6">What We Do</h2>
                <p className="text-brand-navy/70 leading-relaxed text-lg">
                  We connect Indian manufacturers with global markets while also serving domestic retail customers.
                </p>
              </div>
            </div>
            <div className="aspect-video bg-brand-bg overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://picsum.photos/seed/export-packaging/1200/800"
                alt="Warehouse"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Mission & Vision */}
      <section className="py-24 bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-12 border border-brand-navy/5 rounded-2xl shadow-sm">
              <h3 className="text-2xl font-serif font-black mb-6 text-brand-gold">Mission</h3>
              <p className="text-brand-navy/70 text-lg leading-relaxed">
                To deliver premium Indian products with transparency, quality assurance, and global compliance.
              </p>
            </div>
            <div className="bg-white p-12 border border-brand-navy/5 rounded-2xl shadow-sm">
              <h3 className="text-2xl font-serif font-black mb-6 text-brand-gold">Vision</h3>
              <p className="text-brand-navy/70 text-lg leading-relaxed">
                To become a trusted global export partner known for reliability and excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Choose Zayno (Trust Section) */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-black mb-4">Why Choose Zayno</h2>
            <div className="w-24 h-1 bg-brand-gold mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: 'Export Certified', desc: 'Fully compliant with international standards.' },
              { icon: CheckCircle2, title: 'Quality Tested', desc: 'Rigorous testing for every batch.' },
              { icon: Globe, title: 'Global Logistics Support', desc: 'Seamless shipping to any destination.' },
              { icon: CreditCard, title: 'Secure Payment Processing', desc: 'Multiple secure payment options.' },
            ].map((item, i) => (
              <div key={i} className="text-center p-8 border border-brand-navy/8 hover:border-brand-gold transition-colors rounded-2xl">
                <div className="w-16 h-16 bg-brand-navy/5 rounded-full flex items-center justify-center mx-auto mb-6">
                  <item.icon className="text-brand-gold" size={32} />
                </div>
                <h4 className="text-sm font-bold uppercase tracking-widest mb-3">{item.title}</h4>
                <p className="text-xs text-brand-navy/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Export Capabilities */}
      <section className="py-24 bg-brand-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-serif font-black mb-8">Export Capabilities</h2>
              <p className="text-white/60 mb-12 text-lg">We provide end-to-end support for bulk buyers, ensuring a smooth and reliable procurement process.</p>
              <div className="space-y-6">
                {[
                  'MOQ flexibility',
                  'Container shipping (20ft / 40ft)',
                  'Custom packaging options',
                  'Documentation support (Invoice, COO, Phytosanitary etc.)',
                  'Secure Hold Payment system'
                ].map((cap, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-2 h-2 bg-brand-gold rounded-full" />
                    <span className="text-lg font-medium">{cap}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-square bg-white/5 rounded-2xl flex flex-col items-center justify-center p-8 text-center">
                <Package size={48} className="text-brand-gold mb-4" />
                <p className="text-xs font-bold uppercase tracking-widest">Custom Packing</p>
              </div>
              <div className="aspect-square bg-white/5 rounded-2xl flex flex-col items-center justify-center p-8 text-center">
                <Truck size={48} className="text-brand-gold mb-4" />
                <p className="text-xs font-bold uppercase tracking-widest">Global Freight</p>
              </div>
              <div className="aspect-square bg-white/5 rounded-2xl flex flex-col items-center justify-center p-8 text-center">
                <FileText size={48} className="text-brand-gold mb-4" />
                <p className="text-xs font-bold uppercase tracking-widest">Full Docs</p>
              </div>
              <div className="aspect-square bg-white/5 rounded-2xl flex flex-col items-center justify-center p-8 text-center">
                <ShieldCheck size={48} className="text-brand-gold mb-4" />
                <p className="text-xs font-bold uppercase tracking-widest">Secure Trade</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Process Timeline */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-serif font-black mb-4">Our Process</h2>
            <div className="w-24 h-1 bg-brand-gold mx-auto" />
          </div>
          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-brand-navy/5 -translate-y-1/2" />
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              {[
                { step: '01', title: 'Inquiry', desc: 'Submit your requirements.' },
                { step: '02', title: 'Sample Approval', desc: 'Verify quality first-hand.' },
                { step: '03', title: 'Production & Packaging', desc: 'Meticulous preparation.' },
                { step: '04', title: 'Shipment & Delivery', desc: 'On-time global delivery.' },
              ].map((item, i) => (
                <div key={i} className="relative bg-white p-8 text-center group">
                  <div className="w-16 h-16 bg-brand-bg rounded-full flex items-center justify-center mx-auto mb-6 border-2 border-transparent group-hover:border-brand-gold transition-all relative z-10">
                    <span className="text-brand-gold font-serif font-black text-xl">{item.step}</span>
                  </div>
                  <h4 className="text-sm font-bold uppercase tracking-widest mb-3">{item.title}</h4>
                  <p className="text-xs text-brand-navy/50 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Contact CTA */}
      <section className="py-24 bg-brand-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-serif font-black mb-8">Looking to partner with us?</h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-12 py-5 bg-brand-navy text-white text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-brand-gold transition-all shadow-xl">
              Contact Us
            </button>
            <button className="px-12 py-5 border border-brand-navy/20 text-brand-navy text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-brand-navy/5 transition-all">
              Request Bulk Quote
            </button>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const ContactPage = () => {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      {/* 1. Hero Section */}
      <section className="relative py-32 bg-brand-navy overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px]" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-serif font-black text-white mb-6">Contact Zayno Global Export Pvt Ltd</h1>
          <p className="text-brand-gold text-lg md:text-xl font-bold uppercase tracking-[0.3em]">Letâ€™s build global trade partnerships together.</p>
        </div>
      </section>

      {/* 2. Contact Info Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-10 border border-brand-navy/5 rounded-3xl bg-brand-bg/30 hover:border-brand-gold transition-all group">
              <div className="w-14 h-14 bg-brand-navy/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-gold group-hover:text-white transition-all">
                <MapPin size={28} />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Registered Office</h3>
              <p className="text-brand-navy/70 text-sm leading-relaxed">
                Dharapuram, Tamil Nadu,<br />
                India â€“ [Pincode]
              </p>
            </div>

            <div className="p-10 border border-brand-navy/5 rounded-3xl bg-brand-bg/30 hover:border-brand-gold transition-all group">
              <div className="w-14 h-14 bg-brand-navy/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-gold group-hover:text-white transition-all">
                <Phone size={28} />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Sales & Export Desk</h3>
              <p className="text-brand-navy font-bold text-lg mb-4">+91 9500714226</p>
              <div className="space-y-2">
                <div className="flex items-start gap-2 text-[10px] text-brand-navy/60 uppercase tracking-widest font-bold">
                  <Clock size={12} className="shrink-0 mt-0.5" />
                  <span>Mon â€“ Sat | 9:00 AM â€“ 10:00 PM IST</span>
                </div>
                <div className="flex items-start gap-2 text-[10px] text-brand-navy/40 uppercase tracking-widest font-bold">
                  <Clock size={12} className="shrink-0 mt-0.5" />
                  <span>Sunday: Limited / Delayed Response</span>
                </div>
              </div>
            </div>

            <div className="p-10 border border-brand-navy/5 rounded-3xl bg-brand-bg/30 hover:border-brand-gold transition-all group">
              <div className="w-14 h-14 bg-brand-navy/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-brand-gold group-hover:text-white transition-all">
                <Mail size={28} />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-4">Email Support</h3>
              <div className="space-y-3">
                <a href="mailto:sales@zaynoexport.com" className="block text-brand-navy font-bold hover:text-brand-gold transition-colors">sales@zaynoexport.com</a>
                <a href="mailto:export@zaynoexport.com" className="block text-brand-navy font-bold hover:text-brand-gold transition-colors">export@zaynoexport.com</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Inquiry Form Section */}
      <section className="py-24 bg-brand-bg/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-4xl font-serif font-black mb-8">Get in Touch</h2>
              <p className="text-brand-navy/60 text-lg mb-12 leading-relaxed">
                Whether you are looking for a bulk export partnership or need assistance with a retail order, our dedicated team is here to help you.
              </p>

              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm shrink-0">
                    <Globe className="text-brand-gold" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest mb-2">Global Reach</h4>
                    <p className="text-xs text-brand-navy/40">Exporting to 15+ countries across 4 continents.</p>
                  </div>
                </div>
                <div className="flex gap-6">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm shrink-0">
                    <ShieldCheck className="text-brand-gold" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-widest mb-2">Secure Trade</h4>
                    <p className="text-xs text-brand-navy/40">Transparent documentation and secure payment terms.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-10 rounded-3xl shadow-2xl border border-brand-navy/5">
              <form className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-navy/40">Full Name</label>
                    <input type="text" className="w-full bg-brand-bg/50 border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-brand-gold" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-navy/40">Company Name</label>
                    <input type="text" className="w-full bg-brand-bg/50 border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-brand-gold" placeholder="Global Traders Inc." />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-navy/40">Email Address</label>
                    <input type="email" className="w-full bg-brand-bg/50 border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-brand-gold" placeholder="john@example.com" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-navy/40">Phone (with country code)</label>
                    <input type="text" className="w-full bg-brand-bg/50 border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-brand-gold" placeholder="+1 234 567 890" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-navy/40">Country</label>
                    <input type="text" className="w-full bg-brand-bg/50 border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-brand-gold" placeholder="United States" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-brand-navy/40">Inquiry Type</label>
                    <select className="w-full bg-brand-bg/50 border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-brand-gold appearance-none">
                      <option>Bulk Export</option>
                      <option>Retail</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-brand-navy/40">Message</label>
                  <textarea rows={4} className="w-full bg-brand-bg/50 border-none rounded-xl p-4 text-sm focus:ring-1 focus:ring-brand-gold" placeholder="How can we help you?"></textarea>
                </div>

                <button type="submit" className="w-full py-4 bg-brand-navy text-white text-[10px] font-bold uppercase tracking-[0.2em] rounded-xl hover:bg-brand-gold transition-all shadow-lg">
                  Submit Inquiry
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Export Assistance Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-black mb-4">Export Assistance</h2>
            <p className="text-brand-navy/40 text-[10px] font-bold uppercase tracking-widest">Comprehensive support for global buyers</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Product Samples', desc: 'Request samples to verify quality before bulk commitment.' },
              { title: 'Container Shipping', desc: 'Expert handling of 20ft and 40ft container logistics.' },
              { title: 'Documentation Support', desc: 'Full assistance with export licenses and certificates.' },
              { title: 'Secure Hold Payment', desc: 'Safe and transparent financial transaction terms.' },
            ].map((item, i) => (
              <div key={i} className="p-8 border border-brand-navy/8 rounded-2xl text-center hover:bg-brand-bg transition-colors">
                <div className="w-10 h-10 bg-brand-gold/10 text-brand-gold rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={20} />
                </div>
                <h4 className="text-xs font-bold uppercase tracking-widest mb-3">{item.title}</h4>
                <p className="text-[10px] text-brand-navy/50 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const WhatsAppButton = ({ userRole }: { userRole: BuyerType | null }) => {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappNumber = "+919500714226";

  const getWhatsAppUrl = (role: BuyerType) => {
    const message = role === 'international'
      ? "Hello, I am interested in bulk export inquiry from Zayno Global Export Pvt Ltd."
      : "Hello, I need assistance with retail purchase.";
    return `https://wa.me/${whatsappNumber.replace('+', '')}?text=${encodeURIComponent(message)}`;
  };

  const handleChat = (role: BuyerType) => {
    window.open(getWhatsAppUrl(role), '_blank');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col items-end">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="mb-4 bg-white border border-brand-green/5 shadow-2xl rounded-2xl p-6 w-64 overflow-hidden"
          >
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mb-4">How can we help?</h4>
            <div className="space-y-2">
              <button
                onClick={() => handleChat('international')}
                className="w-full text-left p-3 hover:bg-brand-green/5 rounded-xl transition-colors group"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-brand-green group-hover:text-brand-gold">Export Inquiry</p>
                <p className="text-[9px] text-brand-green/40 uppercase tracking-widest mt-1">Bulk & Wholesale</p>
              </button>
              <button
                onClick={() => handleChat('retail')}
                className="w-full text-left p-3 hover:bg-brand-green/5 rounded-xl transition-colors group"
              >
                <p className="text-xs font-bold uppercase tracking-widest text-brand-green group-hover:text-brand-gold">Retail Support</p>
                <p className="text-[9px] text-brand-green/40 uppercase tracking-widest mt-1">Domestic Orders</p>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="group relative">
        <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-brand-green text-white text-[9px] font-bold uppercase tracking-widest rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Chat with Export Desk
        </div>
        <button
          onClick={() => {
            if (userRole) {
              handleChat(userRole);
            } else {
              setIsOpen(!isOpen);
            }
          }}
          className="w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform active:scale-95"
        >
          <MessageCircle size={28} />
        </button>
      </div>
    </div>
  );
};

const DashboardPage = ({ userRole, setActivePage }: { userRole: BuyerType | null; setActivePage: (p: string) => void; key?: string }) => {
  const [activeTab, setActiveTab] = useState('orders');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [trackingOrder, setTrackingOrder] = useState<any>(null);

  // â”€â”€ Profile form state â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const [profileData, setProfileData] = useState({ name: '', phone: '', country: '', companyRole: '' });
  const [profileEmail, setProfileEmail] = useState('');
  const [profileFeedback, setProfileFeedback] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);

  // â”€â”€ Company form state â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const [companyData, setCompanyData] = useState({
    companyName: '', registrationNumber: '', taxId: '',
    address: '', city: '', state: '', country: '', website: '', businessType: ''
  });
  const [companyFeedback, setCompanyFeedback] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);
  const [companyLoading, setCompanyLoading] = useState(false);

  // Modal states (used by Quick Actions panel)
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);

  // â”€â”€ Verification badge state â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  const [verificationStatus, setVerificationStatus] = useState<string>('PENDING');
  const [verificationNote, setVerificationNote] = useState<string>('');
  const [userDisplayName, setUserDisplayName] = useState('User');

  // â”€â”€ Fetch profile on mount â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€â”€
  React.useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    fetch('/api/user/me', { headers: { Authorization: `Bearer ${token}` } })
      .then(r => r.json())
      .then(d => {
        if (d.user) {
          const u = d.user;
          setProfileEmail(u.email || '');
          setUserDisplayName(u.name || 'User');
          setProfileData({
            name: u.name || '',
            phone: u.phone || '',
            country: u.country || '',
            companyRole: u.companyRole || '',
          });
          setCompanyData({
            companyName: u.companyName || '',
            registrationNumber: u.registrationNumber || '',
            taxId: u.taxId || '',
            address: u.address || '',
            city: u.city || '',
            state: u.state || '',
            country: u.country || '',
            website: u.website || '',
            businessType: u.businessType || '',
          });
          setVerificationStatus(u.verificationStatus || 'PENDING');
          setVerificationNote(u.verificationNote || '');
        }
      })
      .catch(() => { });
  }, []);

  const handleProfileSave = async () => {
    if (!profileData.name.trim()) { setProfileFeedback({ type: 'error', msg: 'Full name is required.' }); return; }
    setProfileLoading(true); setProfileFeedback(null);
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` },
        body: JSON.stringify(profileData),
      });
      const data = await res.json();
      if (res.ok) { setProfileFeedback({ type: 'success', msg: 'Profile updated successfully.' }); setUserDisplayName(profileData.name); }
      else { setProfileFeedback({ type: 'error', msg: data.error || 'Update failed.' }); }
    } catch { setProfileFeedback({ type: 'error', msg: 'Network error. Please try again.' }); }
    finally { setProfileLoading(false); }
  };

  const handleCompanySave = async () => {
    if (!companyData.companyName.trim()) { setCompanyFeedback({ type: 'error', msg: 'Company name is required.' }); return; }
    setCompanyLoading(true); setCompanyFeedback(null);
    try {
      const res = await fetch('/api/user/company', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${localStorage.getItem('token')}` },
        body: JSON.stringify(companyData),
      });
      const data = await res.json();
      if (res.ok) {
        setVerificationStatus('UNDER_REVIEW');
        setCompanyFeedback({ type: 'success', msg: 'Company details submitted. Your profile is now under review by our compliance team.' });
      } else { setCompanyFeedback({ type: 'error', msg: data.error || 'Submission failed.' }); }
    } catch { setCompanyFeedback({ type: 'error', msg: 'Network error. Please try again.' }); }
    finally { setCompanyLoading(false); }
  };

  const orders = [
    { id: '#IG-9821', date: 'Oct 12, 2025', items: 'Kashmiri Saffron (Bulk)', status: 'In Transit', paymentStatus: 'Paid', shipmentStatus: 'On Sea', progress: 65, total: '$16,000', type: 'international' },
    { id: '#IG-9745', date: 'Sep 28, 2025', items: 'Silk Saree (Retail)', status: 'Delivered', paymentStatus: 'Paid', shipmentStatus: 'Delivered', progress: 100, total: 'â‚¹12,000', type: 'retail' },
    { id: '#IG-9612', date: 'Sep 15, 2025', items: 'Turmeric Powder (Bulk)', status: 'Processing', paymentStatus: 'Pending', shipmentStatus: 'Warehouse', progress: 20, total: '$4,800', type: 'international' },
    { id: '#RT-1122', date: 'Oct 05, 2025', items: 'Organic Honey (Retail)', status: 'Processing', paymentStatus: 'Paid', shipmentStatus: 'Packing', progress: 40, total: 'â‚¹2,500', type: 'retail' },
  ].filter(o => o.type === userRole);

  const stats = userRole === 'international' ? [
    { label: 'Active Orders', value: '12', icon: Package, color: 'text-blue-600' },
    { label: 'Pending Quotes', value: '05', icon: FileText, color: 'text-brand-gold' },
    { label: 'Total Spent', value: '$142,500', icon: CreditCard, color: 'text-brand-navy' },
  ] : [
    { label: 'Total Orders', value: '08', icon: Package, color: 'text-blue-600' },
    { label: 'Wishlist Items', value: '14', icon: Star, color: 'text-brand-gold' },
    { label: 'Total Savings', value: 'â‚¹4,200', icon: Zap, color: 'text-brand-navy' },
  ];

  const sidebarGroups = userRole === 'international' ? [
    {
      title: 'Orders & Quotes',
      items: [
        { id: 'orders', icon: History, label: 'Order History' },
        { id: 'quotes', icon: FileText, label: 'My Quotes' },
      ]
    },
    {
      title: 'Finance',
      items: [
        { id: 'invoices', icon: FileText, label: 'Invoices' },
      ]
    },
    {
      title: 'Documents',
      items: [
        { id: 'bills', icon: Download, label: 'Download Bills' },
        { id: 'certificates', icon: ShieldCheck, label: 'Export Certificates' },
      ]
    },
    {
      title: 'Account',
      items: [
        { id: 'profile', icon: Users, label: 'Profile' },
        { id: 'company', icon: Globe, label: 'Company Details' },
      ]
    }
  ] : [
    {
      title: 'Account',
      items: [
        { id: 'profile', icon: Users, label: 'Profile' },
        { id: 'orders', icon: History, label: 'Order History' },
        { id: 'settings', icon: Settings, label: 'Settings' },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-brand-bg py-6 lg:py-12 relative overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mobile Header */}
        <div className="lg:hidden flex justify-between items-center mb-8 bg-white p-4 rounded-2xl border border-brand-navy/5 shadow-sm">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="p-2 bg-brand-navy/5 text-brand-navy rounded-xl"
            >
              <Menu size={20} />
            </button>
            <h2 className="text-lg font-serif font-black text-brand-navy">Dashboard</h2>
          </div>
          <div className="w-10 h-10 bg-brand-navy text-white rounded-full flex items-center justify-center font-serif font-black text-sm">
            {userRole === 'international' ? 'IB' : 'RC'}
          </div>
        </div>

        {/* Verification Badge */}
        <AnimatePresence>
          {verificationStatus === 'PENDING' && userRole === 'international' && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="mb-6 flex items-center gap-3 px-5 py-3 bg-brand-navy/5 border border-brand-navy/10 rounded-2xl">
              <div className="w-2 h-2 bg-brand-navy/40 rounded-full" />
              <p className="text-[11px] font-bold uppercase tracking-widest text-brand-navy/60">Complete your company profile to unlock verified exporter status.</p>
              <button onClick={() => setActiveTab('company')} className="ml-auto text-[10px] font-bold text-brand-gold uppercase tracking-widest hover:underline">Complete Now â†’</button>
            </motion.div>
          )}
          {verificationStatus === 'UNDER_REVIEW' && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="mb-6 flex items-center gap-3 px-5 py-3 bg-amber-50 border border-amber-200 rounded-2xl">
              <Clock size={16} className="text-amber-600 shrink-0" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-amber-800">Profile Under Review</p>
                <p className="text-[10px] text-amber-600 mt-0.5">Your company details are being verified by our export compliance team.</p>
              </div>
            </motion.div>
          )}
          {verificationStatus === 'VERIFIED' && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="mb-6 flex items-center gap-3 px-5 py-3 bg-emerald-50 border border-emerald-200 rounded-2xl">
              <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
              <p className="text-[11px] font-bold uppercase tracking-widest text-emerald-800">Verified Exporter â€” Your account is fully verified.</p>
            </motion.div>
          )}
          {verificationStatus === 'REJECTED' && (
            <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              className="mb-6 flex items-start gap-3 px-5 py-3 bg-red-50 border border-red-200 rounded-2xl">
              <X size={16} className="text-red-500 shrink-0 mt-0.5" />
              <div>
                <p className="text-[11px] font-bold uppercase tracking-widest text-red-800">Verification Rejected</p>
                {verificationNote && <p className="text-[10px] text-red-600 mt-0.5">Reason: {verificationNote}</p>}
                <button onClick={() => setActiveTab('company')} className="text-[10px] font-bold text-brand-gold uppercase tracking-widest hover:underline mt-1">Resubmit Details â†’</button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-3xl border border-brand-navy/8 shadow-sm hover:shadow-lg transition-all group overflow-hidden"
            >
              <div className="h-1 w-full bg-brand-gold" />
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-4 bg-brand-navy/5 rounded-2xl ${stat.color} group-hover:scale-110 transition-transform`}>
                    <stat.icon size={24} />
                  </div>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-navy/30 mb-2">{stat.label}</p>
                <p className="text-3xl font-serif font-black text-brand-navy">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8">
          {/* Mobile Quick Actions (Top) */}
          <div className="lg:hidden mb-8">
            <div className="bg-brand-navy p-6 rounded-2xl text-white shadow-xl">
              <h3 className="text-lg font-serif font-black mb-4">Quick Actions</h3>
              <div className="grid grid-cols-1 gap-3">
                <button className="w-full flex items-center gap-3 p-4 bg-white/10 rounded-xl text-left">
                  <div className="p-2 bg-brand-gold rounded-lg">
                    <PlusCircle size={16} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest">New Bulk Quote</span>
                </button>
                <button className="w-full flex items-center gap-3 p-4 bg-white/10 rounded-xl text-left">
                  <div className="p-2 bg-brand-gold rounded-lg">
                    <Download size={16} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest">Product Catalog</span>
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar / Drawer */}
          <AnimatePresence>
            {isSidebarOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsSidebarOpen(false)}
                className="fixed inset-0 bg-black/50 z-[100] lg:hidden backdrop-blur-sm"
              />
            )}
          </AnimatePresence>

          <aside className={`
            fixed inset-y-0 left-0 w-72 bg-white z-[101] transform transition-transform duration-300 lg:relative lg:translate-x-0 lg:w-auto lg:z-auto lg:col-span-3
            ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          `}>
            <div className="h-full bg-brand-navy border-r border-white/10 lg:border lg:rounded-3xl p-6 lg:sticky lg:top-28 shadow-xl lg:shadow-sm overflow-y-auto">
              <div className="flex justify-between items-center lg:hidden mb-8">
                <h2 className="text-xl font-serif font-black text-white">Menu</h2>
                <button onClick={() => setIsSidebarOpen(false)} className="p-2 text-white/40">
                  <X size={24} />
                </button>
              </div>

              <div className="flex items-center gap-4 mb-10 pb-10 border-b border-white/10">
                <div className="w-14 h-14 bg-brand-gold text-white rounded-2xl flex items-center justify-center font-serif font-black text-xl shadow-xl">
                  {userDisplayName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-sm font-black text-white">{userDisplayName}</p>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest font-black mt-1">
                    {userRole === 'international' ? 'International Buyer' : 'Retail Customer'}
                  </p>
                </div>
              </div>

              <div className="space-y-10">
                {sidebarGroups.map((group, idx) => (
                  <div key={idx}>
                    <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-gold mb-6 px-4">{group.title}</h4>
                    <nav className="space-y-2">
                      {group.items.map(item => (
                        <button
                          key={item.id}
                          onClick={() => {
                            setActiveTab(item.id);
                            setIsSidebarOpen(false);
                          }}
                          className={`w-full flex items-center gap-4 px-4 py-3.5 text-[11px] font-black uppercase tracking-[0.15em] transition-all rounded-2xl ${activeTab === item.id
                            ? 'bg-brand-gold text-white shadow-xl'
                            : 'text-white/60 hover:bg-white/5 hover:text-white'
                            }`}
                        >
                          <item.icon size={18} />
                          {item.label}
                        </button>
                      ))}
                    </nav>
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-6">
            <div className="bg-white border border-brand-navy/5 rounded-3xl p-6 lg:p-10 min-h-[700px] shadow-sm">
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-2xl lg:text-3xl font-serif font-black text-brand-navy">
                  {activeTab === 'orders' ? 'Recent Orders' : activeTab.charAt(0).toUpperCase() + activeTab.slice(1).replace(/([A-Z])/g, ' $1')}
                </h2>
                <button className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-gold hover:underline">View All</button>
              </div>

              {activeTab === 'orders' && (
                <div className="space-y-8 lg:space-y-12">
                  {/* Reorder Favorites (Retail Only) */}
                  {userRole === 'retail' && (
                    <div className="space-y-6">
                      <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-brand-gold">Reorder Your Favorites</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {[
                          { name: 'Organic Turmeric Powder', price: 'â‚¹450', image: 'https://picsum.photos/seed/turmeric/100/100' },
                          { name: 'Cold Pressed Coconut Oil', price: 'â‚¹850', image: 'https://picsum.photos/seed/coconut/100/100' },
                        ].map((fav, i) => (
                          <div key={i} className="flex items-center gap-4 p-4 bg-brand-cream/20 rounded-2xl border border-brand-green/5">
                            <img src={fav.image} alt={fav.name} className="w-16 h-16 rounded-xl object-cover" referrerPolicy="no-referrer" />
                            <div className="flex-1">
                              <p className="text-sm font-black text-[#0A2A1F]">{fav.name}</p>
                              <p className="text-[10px] font-bold text-brand-gold">{fav.price}</p>
                            </div>
                            <button
                              onClick={() => window.open(`https://wa.me/919876543210?text=I want to reorder ${fav.name}`, '_blank')}
                              className="p-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600 transition-colors"
                            >
                              <MessageCircle size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Active Shipments Progress (International Only) */}
                  {userRole === 'international' && orders.filter(o => o.status === 'In Transit').map(order => (
                    <div
                      key={`progress-${order.id}`}
                      onClick={() => setTrackingOrder(order)}
                      className="p-6 lg:p-8 bg-brand-bg rounded-3xl border border-brand-navy/8 cursor-pointer hover:border-brand-gold transition-all group relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 w-1 h-full bg-brand-gold" />
                      <div className="flex justify-between items-center mb-6">
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-brand-gold/10 rounded-lg text-brand-gold group-hover:scale-110 transition-transform">
                            <Truck size={20} />
                          </div>
                          <span className="text-[11px] lg:text-xs font-black uppercase tracking-[0.15em] text-brand-navy">Active Shipment: {order.id}</span>
                        </div>
                        <span className="text-sm font-black text-brand-gold">{order.progress}%</span>
                      </div>
                      <div className="w-full h-2.5 bg-brand-navy/8 rounded-full overflow-hidden mb-4">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${order.progress}%` }}
                          transition={{ duration: 1.2, ease: 'easeOut' }}
                          className="h-full bg-brand-gold shadow-[0_0_10px_rgba(196,160,82,0.3)]"
                        />
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[10px] font-black uppercase tracking-[0.15em] text-brand-navy/40">Origin: India</span>
                        <span className="text-[10px] font-black uppercase tracking-[0.15em] text-brand-navy/40">Status: {order.shipmentStatus}</span>
                      </div>
                    </div>
                  ))}

                  {/* Desktop Table View */}
                  <div className="hidden lg:block overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-brand-navy/8">
                          <th className="pb-6 text-[10px] font-black uppercase tracking-[0.2em] text-brand-navy/30">Order ID</th>
                          <th className="pb-6 text-[10px] font-black uppercase tracking-[0.2em] text-brand-navy/30">Date</th>
                          {userRole === 'international' && (
                            <>
                              <th className="pb-6 text-[10px] font-black uppercase tracking-[0.2em] text-brand-navy/30">Payment</th>
                              <th className="pb-6 text-[10px] font-black uppercase tracking-[0.2em] text-brand-navy/30">Shipment</th>
                            </>
                          )}
                          <th className="pb-6 text-[10px] font-black uppercase tracking-[0.2em] text-brand-navy/30">Status</th>
                          <th className="pb-6 text-[10px] font-black uppercase tracking-[0.2em] text-brand-navy/30">Total</th>
                          <th className="pb-6 text-[10px] font-black uppercase tracking-[0.2em] text-brand-navy/30 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="text-sm">
                        {orders.map(order => (
                          <tr
                            key={order.id}
                            onClick={() => setSelectedOrder(order)}
                            className="border-b border-brand-navy/5 hover:bg-brand-navy/3 transition-colors group cursor-pointer"
                          >
                            <td className="py-6 font-black text-brand-navy">{order.id}</td>
                            <td className="py-6 text-brand-navy/50 text-[11px] font-bold uppercase tracking-widest">{order.date}</td>
                            {userRole === 'international' && (
                              <>
                                <td className="py-6">
                                  <span className={`text-[10px] font-black uppercase tracking-[0.15em] px-2 py-1 rounded-full ${order.paymentStatus === 'Paid'
                                    ? 'bg-brand-gold/10 text-brand-gold'
                                    : 'bg-brand-navy/5 text-brand-navy/60'
                                    }`}>
                                    {order.paymentStatus}
                                  </span>
                                </td>
                                <td className="py-6">
                                  <span className="text-[10px] font-black uppercase tracking-[0.15em] text-brand-navy/50">
                                    {order.shipmentStatus}
                                  </span>
                                </td>
                              </>
                            )}
                            <td className="py-6">
                              <span className={`px-3 py-1.5 text-[9px] font-black uppercase tracking-[0.15em] rounded-full ${order.status === 'Delivered'
                                ? 'bg-brand-gold/10 text-brand-navy border border-brand-gold/20'
                                : order.status === 'In Transit'
                                  ? 'bg-blue-50 text-blue-700'
                                  : 'bg-brand-navy/5 text-brand-navy/60'
                                }`}>
                                {order.status}
                              </span>
                            </td>
                            <td className="py-6 font-black text-brand-navy">{order.total}</td>
                            <td className="py-6 text-right">
                              <div className="flex justify-end gap-3">
                                {userRole === 'retail' && order.paymentStatus === 'Pending' && (
                                  <button
                                    onClick={(e) => { e.stopPropagation(); window.open(`https://wa.me/919876543210?text=I want to pay for order ${order.id}`, '_blank'); }}
                                    className="btn-whatsapp px-4 py-2 rounded-xl text-[9px]"
                                  >
                                    <MessageCircle size={12} /> Pay via WhatsApp
                                  </button>
                                )}
                                <button className="p-2.5 bg-brand-navy/5 text-brand-navy rounded-full hover:bg-brand-gold hover:text-white transition-all">
                                  <ArrowRight size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Card View */}
                  <div className="lg:hidden space-y-4">
                    {orders.map(order => (
                      <div
                        key={`card-${order.id}`}
                        onClick={() => setSelectedOrder(order)}
                        className="p-5 bg-brand-cream/20 rounded-2xl border border-brand-green/5 space-y-4 cursor-pointer active:scale-[0.98] transition-transform"
                      >
                        <div className="flex justify-between items-start">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-brand-green/40 mb-1">Order ID</p>
                            <p className="text-sm font-bold text-brand-green">{order.id}</p>
                          </div>
                          <span className={`px-2 py-1 text-[9px] font-bold uppercase tracking-widest rounded-full ${order.status === 'Delivered'
                            ? 'bg-emerald-100 text-emerald-700'
                            : order.status === 'In Transit'
                              ? 'bg-blue-100 text-blue-700'
                              : 'bg-brand-gold/10 text-brand-gold'
                            }`}>
                            {order.status}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-brand-green/40 mb-1">Product</p>
                            <p className="text-xs font-medium text-brand-green truncate">{order.items}</p>
                          </div>
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-brand-green/40 mb-1">Date</p>
                            <p className="text-xs font-medium text-brand-green">{order.date}</p>
                          </div>
                        </div>

                        {userRole === 'international' && (
                          <div className="grid grid-cols-2 gap-4 pt-2 border-t border-brand-green/5">
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-widest text-brand-green/40 mb-1">Shipment</p>
                              <p className="text-xs font-medium text-brand-green">{order.shipmentStatus}</p>
                            </div>
                            <div>
                              <p className="text-[10px] font-bold uppercase tracking-widest text-brand-green/40 mb-1">Payment</p>
                              <p className={`text-xs font-bold uppercase tracking-widest ${order.paymentStatus === 'Paid' ? 'text-emerald-600' : 'text-brand-gold'}`}>
                                {order.paymentStatus}
                              </p>
                            </div>
                          </div>
                        )}

                        <div className="flex justify-between items-center pt-4 border-t border-brand-green/5">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-widest text-brand-green/40 mb-1">Total Amount</p>
                            <p className="text-lg font-serif font-black text-brand-green">{order.total}</p>
                          </div>
                          <div className="flex gap-2">
                            {userRole === 'retail' && order.paymentStatus === 'Pending' && (
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  window.open(`https://wa.me/919876543210?text=I want to pay for order ${order.id}`, '_blank');
                                }}
                                className="px-3 py-2 bg-emerald-500 text-white text-[9px] font-bold uppercase tracking-widest rounded-xl shadow-md"
                              >
                                Pay WhatsApp
                              </button>
                            )}
                            <button className="px-4 py-2 bg-brand-green text-white text-[9px] font-bold uppercase tracking-widest rounded-xl shadow-md">
                              View Details
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'quotes' ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-4">
                    {[
                      { id: 'QT-2025-001', product: 'Premium Saffron (Bulk)', qty: '50kg', status: 'Pending Negotiation', date: 'Oct 20, 2025' },
                      { id: 'QT-2025-002', product: 'Organic Turmeric', qty: '200kg', status: 'Quote Sent', date: 'Oct 18, 2025' },
                    ].map(quote => (
                      <div key={quote.id} className="p-6 bg-brand-cream/20 rounded-3xl border border-brand-green/5 flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-4 w-full md:w-auto">
                          <div className="p-4 bg-brand-gold/10 rounded-2xl text-brand-gold">
                            <FileText size={24} />
                          </div>
                          <div>
                            <p className="text-sm font-black text-[#0A2A1F]">{quote.product}</p>
                            <p className="text-[10px] text-brand-green/40 uppercase tracking-widest font-bold">{quote.id} â€¢ {quote.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between w-full md:w-auto md:gap-12">
                          <div className="text-right md:text-left">
                            <p className="text-sm font-black text-[#0A2A1F]">{quote.qty}</p>
                            <span className="text-[9px] font-black uppercase tracking-widest text-brand-gold">{quote.status}</span>
                          </div>
                          <button
                            onClick={() => window.open(`https://wa.me/919876543210?text=I want to discuss quote ${quote.id}`, '_blank')}
                            className="px-6 py-3 bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest rounded-xl shadow-lg hover:bg-emerald-600 transition-all flex items-center gap-2"
                          >
                            <MessageCircle size={14} />
                            Deal on WhatsApp
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : activeTab === 'invoices' ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-4">
                    {[
                      { id: 'INV-2025-001', date: 'Oct 15, 2025', amount: '$12,450.00', status: 'Pending' },
                      { id: 'INV-2025-002', date: 'Oct 10, 2025', amount: '$8,200.00', status: 'Paid' },
                    ].map(invoice => (
                      <div key={invoice.id} className="p-6 bg-brand-cream/20 rounded-2xl border border-brand-green/5 flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-4 w-full md:w-auto">
                          <div className="p-3 bg-brand-green/5 rounded-xl text-brand-gold">
                            <FileText size={20} />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-brand-green">{invoice.id}</p>
                            <p className="text-[10px] text-brand-green/40 uppercase tracking-widest font-bold">{invoice.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between w-full md:w-auto md:gap-12">
                          <div className="text-right md:text-left">
                            <p className="text-sm font-bold text-brand-green">{invoice.amount}</p>
                            <span className={`text-[9px] font-bold uppercase tracking-widest ${invoice.status === 'Paid' ? 'text-emerald-600' : 'text-brand-gold'}`}>
                              {invoice.status}
                            </span>
                          </div>
                          <div className="flex gap-3">
                            {userRole === 'retail' && invoice.status === 'Pending' && (
                              <button
                                onClick={() => window.open(`https://wa.me/919876543210?text=I want to pay for invoice ${invoice.id}`, '_blank')}
                                className="px-6 py-2 bg-emerald-500 text-white text-[10px] font-bold uppercase tracking-widest rounded-xl shadow-md hover:bg-emerald-600 transition-colors flex items-center gap-2"
                              >
                                <MessageCircle size={14} />
                                Pay WhatsApp
                              </button>
                            )}
                            <button
                              className="px-6 py-2 bg-brand-green text-white text-[10px] font-bold uppercase tracking-widest rounded-xl shadow-md hover:bg-brand-gold transition-colors flex items-center gap-2"
                            >
                              <Download size={14} />
                              Download
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : activeTab === 'bills' || activeTab === 'certificates' ? (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                      { name: 'Bill of Lading', type: 'PDF', size: '2.4 MB', date: 'Oct 16, 2025' },
                      { name: 'Certificate of Origin', type: 'PDF', size: '1.1 MB', date: 'Oct 16, 2025' },
                      { name: 'Phytosanitary Certificate', type: 'PDF', size: '1.8 MB', date: 'Oct 17, 2025' },
                      { name: 'Packing List', type: 'XLSX', size: '0.5 MB', date: 'Oct 16, 2025' },
                    ].map((doc, i) => (
                      <div key={i} className="p-6 bg-white border border-brand-green/5 rounded-2xl hover:border-brand-gold transition-colors group">
                        <div className="flex items-start justify-between mb-4">
                          <div className="p-3 bg-brand-green/5 rounded-xl text-brand-gold group-hover:bg-brand-gold group-hover:text-white transition-colors">
                            <FileText size={20} />
                          </div>
                          <span className="text-[9px] font-bold uppercase tracking-widest text-brand-green/20">{doc.type}</span>
                        </div>
                        <h4 className="text-sm font-bold text-brand-green mb-1">{doc.name}</h4>
                        <p className="text-[10px] text-brand-green/40 uppercase tracking-widest font-bold mb-6">{doc.date} â€¢ {doc.size}</p>
                        <div className="flex gap-2">
                          <button className="flex-1 py-2 bg-brand-green/5 text-brand-green text-[9px] font-bold uppercase tracking-widest rounded-lg hover:bg-brand-green hover:text-white transition-colors">View</button>
                          <button className="flex-1 py-2 bg-brand-gold/10 text-brand-gold text-[9px] font-bold uppercase tracking-widest rounded-lg hover:bg-brand-gold hover:text-white transition-colors">Download</button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : activeTab === 'profile' ? (
                <div className="space-y-8">
                  {/* Header */}
                  <div className="flex items-center gap-6 pb-8 border-b border-brand-navy/8">
                    <div className="w-20 h-20 bg-brand-navy text-white rounded-2xl flex items-center justify-center font-serif font-black text-3xl shadow-lg">
                      {profileData.name.charAt(0).toUpperCase() || '?'}
                    </div>
                    <div>
                      <h3 className="text-2xl font-serif font-black text-brand-navy">{profileData.name || 'Your Name'}</h3>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mt-1">{profileData.companyRole || 'Role not set'}</p>
                      <div className="flex gap-2 mt-3">
                        <span className={`px-3 py-1 text-[9px] font-bold uppercase tracking-widest rounded-full ${verificationStatus === 'VERIFIED' ? 'bg-brand-gold/15 text-brand-navy' :
                          verificationStatus === 'UNDER_REVIEW' ? 'bg-amber-100 text-amber-700' :
                            verificationStatus === 'REJECTED' ? 'bg-red-100 text-red-700' :
                              'bg-brand-navy/5 text-brand-navy/50'
                          }`}>{verificationStatus.replace('_', ' ')}</span>
                      </div>
                    </div>
                  </div>

                  {/* Feedback */}
                  <AnimatePresence>
                    {profileFeedback && (
                      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-[11px] font-semibold ${profileFeedback.type === 'success' ? 'bg-brand-gold/10 border-brand-gold/30 text-brand-navy' : 'bg-red-50 border-red-200 text-red-700'
                          }`}>
                        {profileFeedback.type === 'success' ? <CheckCircle2 size={15} /> : <X size={15} />}
                        {profileFeedback.msg}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Form */}
                  <div className="space-y-6">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">Personal Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {[
                        { label: 'Full Name', key: 'name', type: 'text', placeholder: 'John Doe' },
                        { label: 'Phone Number', key: 'phone', type: 'tel', placeholder: '+1 555 000 1234' },
                        { label: 'Country', key: 'country', type: 'text', placeholder: 'United States' },
                        { label: 'Company Role / Designation', key: 'companyRole', type: 'text', placeholder: 'Procurement Manager' },
                      ].map(field => (
                        <div key={field.key} className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-brand-navy/50">{field.label}</label>
                          <input
                            type={field.type}
                            value={(profileData as any)[field.key]}
                            onChange={e => { setProfileData(p => ({ ...p, [field.key]: e.target.value })); setProfileFeedback(null); }}
                            placeholder={field.placeholder}
                            className="w-full bg-brand-bg border border-brand-navy/10 rounded-xl p-4 text-sm focus:ring-1 focus:ring-brand-gold outline-none transition-all"
                          />
                        </div>
                      ))}
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold uppercase tracking-widest text-brand-navy/50">Email Address</label>
                        <input type="email" value={profileEmail} readOnly
                          className="w-full bg-brand-navy/5 border border-brand-navy/5 rounded-xl p-4 text-sm text-brand-navy/50 cursor-not-allowed" />
                      </div>
                    </div>
                    <button
                      onClick={handleProfileSave}
                      disabled={profileLoading}
                      className="px-8 py-4 bg-brand-navy text-white text-[10px] font-bold uppercase tracking-widest rounded-xl shadow-lg hover:bg-brand-gold transition-all disabled:opacity-60"
                    >
                      {profileLoading ? 'Saving...' : 'Save Profile'}
                    </button>
                  </div>
                </div>
              ) : activeTab === 'settings' ? (
                <div className="space-y-8">
                  <div className="p-8 bg-brand-cream/30 rounded-3xl border border-brand-green/5">
                    <h3 className="text-xl font-serif font-black text-brand-green mb-6">Account Settings</h3>
                    <div className="space-y-6">
                      <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-brand-green/5">
                        <div>
                          <p className="text-sm font-black text-[#0A2A1F]">Email Notifications</p>
                          <p className="text-[10px] font-bold text-brand-green/40 uppercase tracking-widest">Receive order updates via email</p>
                        </div>
                        <div className="w-12 h-6 bg-brand-green rounded-full relative">
                          <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                        </div>
                      </div>
                      <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-brand-green/5">
                        <div>
                          <p className="text-sm font-black text-[#0A2A1F]">WhatsApp Alerts</p>
                          <p className="text-[10px] font-bold text-brand-green/40 uppercase tracking-widest">Receive tracking info on WhatsApp</p>
                        </div>
                        <div className="w-12 h-6 bg-emerald-500 rounded-full relative">
                          <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : activeTab === 'company' ? (
                <div className="space-y-8">
                  {/* Company header */}
                  <div className="flex items-center gap-4 p-6 bg-brand-bg rounded-2xl border border-brand-navy/8">
                    <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center border border-brand-navy/8 shadow-sm">
                      <Globe className="text-brand-gold" size={28} />
                    </div>
                    <div>
                      <h3 className="text-lg font-serif font-black text-brand-navy">{companyData.companyName || 'Your Company Name'}</h3>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-brand-navy/40 mt-1">{companyData.city && companyData.country ? `${companyData.city}, ${companyData.country}` : 'Complete the form below to submit for verification'}</p>
                    </div>
                  </div>

                  {/* Feedback */}
                  <AnimatePresence>
                    {companyFeedback && (
                      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className={`flex items-start gap-3 px-4 py-3 rounded-xl border text-[11px] font-semibold ${companyFeedback.type === 'success' ? 'bg-brand-gold/10 border-brand-gold/30 text-brand-navy' : 'bg-red-50 border-red-200 text-red-700'
                          }`}>
                        {companyFeedback.type === 'success' ? <CheckCircle2 size={15} className="shrink-0 mt-0.5" /> : <X size={15} className="shrink-0 mt-0.5" />}
                        {companyFeedback.msg}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Company form */}
                  <div className="space-y-5">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">Business Information</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {[
                        { label: 'Company Name *', key: 'companyName', placeholder: 'Global Trade Solutions LLC' },
                        { label: 'Business Type', key: 'businessType', placeholder: 'International Importer / Wholesaler' },
                        { label: 'Registration Number', key: 'registrationNumber', placeholder: 'US-REG-9928110' },
                        { label: 'GST / Tax ID / VAT Number', key: 'taxId', placeholder: 'VAT-88210034' },
                        { label: 'Company Website', key: 'website', placeholder: 'https://yourcompany.com' },
                        { label: 'Country', key: 'country', placeholder: 'United States' },
                        { label: 'Address', key: 'address', placeholder: '122 Broadway, Suite 400' },
                        { label: 'City', key: 'city', placeholder: 'New York' },
                        { label: 'State / Province', key: 'state', placeholder: 'NY' },
                      ].map(field => (
                        <div key={field.key} className="space-y-2">
                          <label className="text-[10px] font-bold uppercase tracking-widest text-brand-navy/50">{field.label}</label>
                          <input
                            type="text"
                            value={(companyData as any)[field.key]}
                            onChange={e => { setCompanyData(c => ({ ...c, [field.key]: e.target.value })); setCompanyFeedback(null); }}
                            placeholder={field.placeholder}
                            className="w-full bg-brand-bg border border-brand-navy/10 rounded-xl p-4 text-sm focus:ring-1 focus:ring-brand-gold outline-none transition-all"
                          />
                        </div>
                      ))}
                    </div>
                    <div className="flex gap-4 pt-2">
                      <button
                        onClick={handleCompanySave}
                        disabled={companyLoading}
                        className="px-8 py-4 bg-brand-navy text-white text-[10px] font-bold uppercase tracking-widest rounded-xl shadow-lg hover:bg-brand-gold transition-all disabled:opacity-60"
                      >
                        {companyLoading ? 'Submitting...' : 'Submit for Verification'}
                      </button>
                    </div>
                  </div>
                </div>
              ) : activeTab !== 'orders' && (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-20 h-20 bg-brand-cream rounded-full flex items-center justify-center mb-6">
                    <BarChart3 className="text-brand-green/20" size={40} />
                  </div>
                  <h3 className="text-lg font-serif font-bold text-brand-green mb-2">No Data Available</h3>
                  <p className="text-xs text-brand-green/40 uppercase tracking-widest max-w-xs">
                    This section is currently being updated with your latest business data.
                  </p>
                </div>
              )}
            </div>
          </main>

          {/* Quick Actions Panel (Desktop) */}
          <aside className="hidden lg:block lg:col-span-3">
            <div className="space-y-6 sticky top-28">
              <div className="bg-[#0A2A1F] p-8 rounded-3xl text-white shadow-2xl overflow-hidden relative group">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-brand-gold/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
                <h3 className="text-xl font-serif font-black mb-8 relative z-10">Quick Actions</h3>
                <div className="space-y-4 relative z-10">
                  {userRole === 'international' ? (
                    <>
                      <button
                        onClick={() => window.open('https://wa.me/919876543210?text=I want to request a new bulk quote', '_blank')}
                        className="w-full flex items-center gap-4 p-4 bg-emerald-500/10 hover:bg-emerald-500/20 rounded-2xl transition-all text-left group/btn border border-emerald-500/20"
                      >
                        <div className="p-2.5 bg-emerald-500 rounded-xl group-hover/btn:scale-110 transition-transform shadow-lg">
                          <MessageCircle size={18} />
                        </div>
                        <span className="text-[11px] font-black uppercase tracking-[0.15em]">Request Quote (WA)</span>
                      </button>
                      <button className="w-full flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all text-left group/btn border border-white/5">
                        <div className="p-2.5 bg-brand-gold rounded-xl group-hover/btn:scale-110 transition-transform shadow-lg">
                          <Download size={18} />
                        </div>
                        <span className="text-[11px] font-black uppercase tracking-[0.15em]">Product Catalog</span>
                      </button>
                      <button
                        onClick={() => window.open('https://wa.me/919876543210?text=I need help with export documentation', '_blank')}
                        className="w-full flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all text-left group/btn border border-white/5"
                      >
                        <div className="p-2.5 bg-brand-gold rounded-xl group-hover/btn:scale-110 transition-transform shadow-lg">
                          <MessageCircle size={18} />
                        </div>
                        <span className="text-[11px] font-black uppercase tracking-[0.15em]">Chat with Export Desk</span>
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        onClick={() => setActivePage('products')}
                        className="w-full flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all text-left group/btn border border-white/5"
                      >
                        <div className="p-2.5 bg-brand-gold rounded-xl group-hover/btn:scale-110 transition-transform shadow-lg">
                          <Package size={18} />
                        </div>
                        <span className="text-[11px] font-black uppercase tracking-[0.15em]">Continue Shopping</span>
                      </button>
                      <button
                        onClick={() => window.open('https://wa.me/919876543210?text=I need help with my order', '_blank')}
                        className="w-full flex items-center gap-4 p-4 bg-emerald-500/10 hover:bg-emerald-500/20 rounded-2xl transition-all text-left group/btn border border-emerald-500/20"
                      >
                        <div className="p-2.5 bg-emerald-500 rounded-xl group-hover/btn:scale-110 transition-transform shadow-lg">
                          <MessageCircle size={18} />
                        </div>
                        <span className="text-[11px] font-black uppercase tracking-[0.15em]">Order Help (WA)</span>
                      </button>
                      <button
                        onClick={() => window.open('https://wa.me/919876543210?text=I have a general question', '_blank')}
                        className="w-full flex items-center gap-4 p-4 bg-white/5 hover:bg-white/10 rounded-2xl transition-all text-left group/btn border border-white/5"
                      >
                        <div className="p-2.5 bg-brand-gold rounded-xl group-hover/btn:scale-110 transition-transform shadow-lg">
                          <MessageCircle size={18} />
                        </div>
                        <span className="text-[11px] font-black uppercase tracking-[0.15em]">Chat with Support</span>
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="bg-white p-8 rounded-3xl border border-brand-green/5 shadow-sm">
                <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-gold mb-8">Support Status</h4>
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
                  <span className="text-[11px] font-black uppercase tracking-widest text-[#0A2A1F]">Export Desk Online</span>
                </div>
                <div className="space-y-4">
                  <p className="text-[10px] text-brand-green/40 uppercase tracking-[0.15em] leading-relaxed">
                    Average response time for bulk inquiries: <span className="text-[#0A2A1F] font-black">2 Hours</span>
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Shipment Tracking Panel */}
      <AnimatePresence>
        {trackingOrder && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setTrackingOrder(null)}
              className="fixed inset-0 bg-black/60 z-[200] backdrop-blur-sm"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-full max-w-md bg-white z-[201] shadow-2xl p-8 overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-12">
                <div>
                  <h3 className="text-2xl font-serif font-black text-brand-green">Shipment Tracking</h3>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mt-1">Order {trackingOrder.id}</p>
                </div>
                <button onClick={() => setTrackingOrder(null)} className="p-2 hover:bg-brand-green/5 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-12">
                <div className="p-6 bg-brand-cream/30 rounded-2xl border border-brand-green/5">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-brand-green/60">Current Progress</span>
                    <span className="text-lg font-serif font-black text-brand-gold">{trackingOrder.progress}%</span>
                  </div>
                  <div className="w-full h-3 bg-brand-green/10 rounded-full overflow-hidden">
                    <div className="h-full bg-brand-gold" style={{ width: `${trackingOrder.progress}%` }} />
                  </div>
                </div>

                <div className="relative pl-8 space-y-12">
                  <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-brand-green/10" />
                  {[
                    { status: 'Order Confirmed', date: 'Oct 12, 2025', done: true },
                    { status: 'Packed & Inspected', date: 'Oct 14, 2025', done: true },
                    { status: 'Shipped (Port of Erode)', date: 'Oct 16, 2025', done: true },
                    { status: 'In Transit', date: 'Oct 20, 2025', done: true, current: true },
                    { status: 'Customs Clearance', date: 'Pending', done: false },
                    { status: 'Delivered', date: 'Estimated Oct 28', done: false },
                  ].map((step, i) => (
                    <div key={i} className="relative">
                      <div className={`absolute -left-[29px] w-6 h-6 rounded-full border-4 border-white shadow-sm flex items-center justify-center ${step.done ? 'bg-brand-gold' : 'bg-brand-green/10'}`}>
                        {step.done && <CheckCircle2 size={12} className="text-white" />}
                      </div>
                      <div>
                        <p className={`text-xs font-bold uppercase tracking-widest ${step.current ? 'text-brand-gold' : step.done ? 'text-brand-green' : 'text-brand-green/30'}`}>
                          {step.status}
                        </p>
                        <p className="text-[10px] text-brand-green/40 mt-1">{step.date}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-8 border-t border-brand-green/5">
                  <button className="w-full py-4 bg-brand-green text-white text-[10px] font-bold uppercase tracking-widest rounded-xl shadow-lg hover:bg-brand-green/90 transition-colors">
                    Download Shipping Documents
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Order Detail Modal */}
      <AnimatePresence>
        {selectedOrder && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedOrder(null)}
              className="fixed inset-0 bg-black/60 z-[200] backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-2xl bg-white z-[201] shadow-2xl rounded-3xl overflow-hidden flex flex-col"
            >
              <div className="p-8 border-b border-brand-green/5 flex justify-between items-center bg-brand-cream/30">
                <div>
                  <h3 className="text-2xl font-serif font-black text-brand-green">Order Details</h3>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-brand-gold mt-1">Reference {selectedOrder.id}</p>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="p-2 hover:bg-brand-green/5 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="p-8 overflow-y-auto flex-1 space-y-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-brand-green/40 mb-1">Date</p>
                    <p className="text-xs font-bold text-brand-green">{selectedOrder.date}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-brand-green/40 mb-1">Total</p>
                    <p className="text-xs font-bold text-brand-green">{selectedOrder.total}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-brand-green/40 mb-1">Payment</p>
                    <p className={`text-xs font-bold uppercase tracking-widest ${selectedOrder.paymentStatus === 'Paid' ? 'text-emerald-600' : 'text-brand-gold'}`}>
                      {selectedOrder.paymentStatus}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] font-bold uppercase tracking-widest text-brand-green/40 mb-1">Status</p>
                    <p className="text-xs font-bold text-brand-green">{selectedOrder.status}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-brand-gold">Order Items</h4>
                  <div className="p-6 bg-brand-cream/30 rounded-2xl border border-brand-green/5">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center border border-brand-green/5">
                          <Package className="text-brand-gold" size={20} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-brand-green">{selectedOrder.items}</p>
                          <p className="text-[10px] text-brand-green/40 uppercase tracking-widest">Bulk Export Grade A</p>
                        </div>
                      </div>
                      <p className="text-sm font-bold text-brand-green">{selectedOrder.total}</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button className="flex items-center justify-center gap-3 py-4 border border-brand-green/10 rounded-xl text-[10px] font-bold uppercase tracking-widest text-brand-green hover:bg-brand-green/5 transition-colors">
                    <Download size={16} />
                    Download Invoice (PDF)
                  </button>
                  <button className="flex items-center justify-center gap-3 py-4 border border-brand-green/10 rounded-xl text-[10px] font-bold uppercase tracking-widest text-brand-green hover:bg-brand-green/5 transition-colors">
                    <ShieldCheck size={16} />
                    Export Certificate
                  </button>
                </div>
              </div>

              <div className="p-8 bg-brand-cream/30 border-t border-brand-green/5">
                <button
                  onClick={() => {
                    setTrackingOrder(selectedOrder);
                    setSelectedOrder(null);
                  }}
                  className="w-full py-4 bg-brand-green text-white text-[10px] font-bold uppercase tracking-widest rounded-xl shadow-lg hover:bg-brand-green/90 transition-colors"
                >
                  Track Shipment
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Bulk Quote Modal */}
      <AnimatePresence>
        {isQuoteModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsQuoteModalOpen(false)}
              className="fixed inset-0 bg-black/60 z-[200] backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-xl bg-white z-[201] shadow-2xl rounded-3xl overflow-hidden"
            >
              <div className="p-8 border-b border-brand-green/5 flex justify-between items-center bg-brand-cream/30">
                <h3 className="text-2xl font-serif font-black text-brand-green">New Bulk Quote</h3>
                <button onClick={() => setIsQuoteModalOpen(false)} className="p-2 hover:bg-brand-green/5 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>
              <div className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-green/60 mb-2">Product Category</label>
                    <select className="w-full bg-brand-cream border-none p-4 text-xs font-bold uppercase tracking-widest focus:ring-1 focus:ring-brand-gold rounded-xl">
                      <option>Spices & Herbs</option>
                      <option>Textiles & Silks</option>
                      <option>Handicrafts</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-green/60 mb-2">Expected Quantity (MT)</label>
                    <input type="number" placeholder="e.g. 5" className="w-full bg-brand-cream border-none p-4 text-xs focus:ring-1 focus:ring-brand-gold rounded-xl" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-brand-green/60 mb-2">Specific Requirements</label>
                  <textarea rows={4} placeholder="Describe your requirements..." className="w-full bg-brand-cream border-none p-4 text-xs focus:ring-1 focus:ring-brand-gold rounded-xl resize-none" />
                </div>
                <button className="w-full py-4 bg-brand-gold text-white text-[10px] font-bold uppercase tracking-widest rounded-xl shadow-lg hover:bg-brand-gold/90 transition-colors">
                  Submit Quote Request
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Support Modal */}
      <AnimatePresence>
        {isSupportModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSupportModalOpen(false)}
              className="fixed inset-0 bg-black/60 z-[200] backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-md bg-white z-[201] shadow-2xl rounded-3xl overflow-hidden"
            >
              <div className="p-8 border-b border-brand-green/5 flex justify-between items-center bg-brand-cream/30">
                <h3 className="text-2xl font-serif font-black text-brand-green">Export Desk</h3>
                <button onClick={() => setIsSupportModalOpen(false)} className="p-2 hover:bg-brand-green/5 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>
              <div className="p-8 space-y-8">
                <div className="flex items-center gap-4 p-6 bg-emerald-50 rounded-2xl border border-emerald-100">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse" />
                  <div>
                    <p className="text-xs font-bold text-emerald-900">Desk is Online</p>
                    <p className="text-[10px] text-emerald-700 uppercase tracking-widest mt-1">Ready to assist you</p>
                  </div>
                </div>
                <div className="space-y-4">
                  <button className="w-full flex items-center justify-between p-4 bg-brand-cream/30 hover:bg-brand-cream/50 rounded-xl transition-colors group">
                    <div className="flex items-center gap-3">
                      <MessageCircle size={20} className="text-brand-gold" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-brand-green">Live Chat Support</span>
                    </div>
                    <ArrowRight size={16} className="text-brand-green/20 group-hover:text-brand-gold transition-colors" />
                  </button>
                  <button className="w-full flex items-center justify-between p-4 bg-brand-cream/30 hover:bg-brand-cream/50 rounded-xl transition-colors group">
                    <div className="flex items-center gap-3">
                      <Mail size={20} className="text-brand-gold" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-brand-green">Email Export Desk</span>
                    </div>
                    <ArrowRight size={16} className="text-brand-green/20 group-hover:text-brand-gold transition-colors" />
                  </button>
                </div>
                <div className="text-center">
                  <p className="text-[10px] text-brand-green/40 uppercase tracking-widest">Operating Hours</p>
                  <p className="text-xs font-bold text-brand-green mt-1">Mon - Sat: 09:00 AM - 06:00 PM (IST)</p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Payment Modal */}
      <AnimatePresence>
        {isPaymentModalOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPaymentModalOpen(false)}
              className="fixed inset-0 bg-black/60 z-[200] backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-4 md:inset-auto md:top-1/2 md:left-1/2 md:-translate-x-1/2 md:-translate-y-1/2 md:w-full md:max-w-md bg-white z-[201] shadow-2xl rounded-3xl overflow-hidden"
            >
              <div className="p-8 border-b border-brand-green/5 flex justify-between items-center bg-brand-cream/30">
                <h3 className="text-2xl font-serif font-black text-brand-green">Select Payment</h3>
                <button onClick={() => setIsPaymentModalOpen(false)} className="p-2 hover:bg-brand-green/5 rounded-full transition-colors">
                  <X size={24} />
                </button>
              </div>
              <div className="p-8 space-y-4">
                {[
                  { name: 'Wire Transfer (SWIFT)', desc: 'Direct bank to bank transfer' },
                  { name: 'Letter of Credit (L/C)', desc: 'Bank guaranteed payment' },
                  { name: 'Secure Hold Payment', desc: 'Escrow service for bulk orders' },
                ].map((method, i) => (
                  <button key={i} className="w-full p-6 bg-brand-cream/30 hover:bg-brand-cream/50 border border-brand-green/5 rounded-2xl transition-all text-left group">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm font-bold text-brand-green">{method.name}</p>
                        <p className="text-[10px] text-brand-green/40 uppercase tracking-widest mt-1">{method.desc}</p>
                      </div>
                      <ArrowRight size={16} className="text-brand-green/20 group-hover:text-brand-gold transition-colors" />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

// AdminPanelPage is now in src/pages/AdminPanel.tsx â€” imported above.

// --- Main App ---

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<BuyerType | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [activePage, setActivePage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [productsList, setProductsList] = useState<{ international: any[], retail: any[] }>({ international: [], retail: [] });
  const [categoriesList, setCategoriesList] = useState<any[]>([]);

  React.useEffect(() => {
    const token = localStorage.getItem('token');
    const headers: HeadersInit = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;

    // Fetch products dynamically
    fetch('/api/public/products', { headers })
      .then(res => res.json())
      .then(data => {
        if (data.products) setProductsList(data.products);
        if (data.categories) setCategoriesList(data.categories);
      })
      .catch();
  }, [activePage, isLoggedIn]);

  const handleLogin = (role: BuyerType, dbRole: string) => {
    const admin = dbRole === 'ADMIN';
    setUserRole(role);
    setIsAdmin(admin);
    setIsLoggedIn(true);
    // Expose for Navbar (avoids prop drilling through static component)
    (window as any).__isAdmin = admin;
    setActivePage(admin ? 'admin' : 'home');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserRole(null);
    setIsAdmin(false);
    (window as any).__isAdmin = false;
    localStorage.removeItem('token');
    setActivePage('home');
  };

  return (
    <div className="flex flex-col min-h-screen">
      {activePage !== 'admin' && (
        <Navbar
          isLoggedIn={isLoggedIn}
          userRole={userRole}
          isAdmin={isAdmin}
          handleLogout={handleLogout}
          activePage={activePage}
          setActivePage={setActivePage}
        />
      )}

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {activePage === 'login' && (
            <Login key="login" onLogin={handleLogin} onNavigateToRegister={() => setActivePage('register')} />
          )}
          {activePage === 'register' && (
            <Register key="register" onRegister={handleLogin} onNavigateToLogin={() => setActivePage('login')} />
          )}
          {activePage === 'home' && (
            <HomePage
              key="home"
              buyerType={userRole || 'international'}
              setBuyerType={() => { }}
              setActivePage={setActivePage}
              setSelectedProduct={setSelectedProduct}
              productsList={productsList}
              categoriesList={categoriesList}
            />
          )}
          {activePage === 'products' && (
            <ProductsPage
              key="products"
              buyerType={userRole || 'international'}
              setSelectedProduct={setSelectedProduct}
              setActivePage={setActivePage}
              productsList={productsList}
              categoriesList={categoriesList}
            />
          )}
          {activePage === 'product-detail' && selectedProduct && (
            <ProductDetailPage
              key="detail"
              product={selectedProduct}
              buyerType={userRole || 'international'}
              setSelectedProduct={setSelectedProduct}
              setActivePage={setActivePage}
              productsList={productsList}
            />
          )}
          {activePage === 'dashboard' && (
            <DashboardPage key="dashboard" userRole={userRole} setActivePage={setActivePage} />
          )}
          {activePage === 'about' && (
            <AboutPage key="about" />
          )}
          {activePage === 'contact' && (
            <ContactPage key="contact" />
          )}
          {activePage === 'admin' && isAdmin && (
            <AdminPanelPage key="admin" onBack={() => setActivePage('home')} onLogout={handleLogout} />
          )}
          {activePage === 'admin' && !isAdmin && (
            // Non-admin trying to access admin â€” redirect silently
            <React.Fragment key="admin-redirect">{(() => { setActivePage('home'); return null; })()}</React.Fragment>
          )}
        </AnimatePresence>
      </main>

      {activePage !== 'admin' && <Footer categoriesList={categoriesList} />}
      <WhatsAppButton userRole={userRole} />
    </div>
  );
}
