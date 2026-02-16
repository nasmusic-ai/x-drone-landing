
import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Cpu, 
  CloudRain, 
  Zap, 
  Camera, 
  Rss, 
  ChevronRight, 
  Globe, 
  Download, 
  Layers, 
  LineChart, 
  HardHat, 
  Siren,
  Menu,
  X,
  ArrowRight,
  Settings,
  Lock,
  Unlock,
  Save,
  Eye,
  EyeOff,
  Maximize2,
  Box
} from 'lucide-react';

/**
 * Aerion Aerospace - Enterprise Landing Page with Integrated CMS
 */

interface PageData {
  productBrand: string;
  productModel: string;
  heroHeadline: string;
  heroSubheadline: string;
  primaryCTA: string;
  secondaryCTA: string;
  flightTime: string;
  range: string;
}

const App: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // CMS State
  const [isCmsOpen, setIsCmsOpen] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState(false);

  // Dynamic Page Content
  const [pageData, setPageData] = useState<PageData>({
    productBrand: "AERION",
    productModel: "X1",
    heroHeadline: "The next generation of industrial-grade autonomous flight.",
    heroSubheadline: "Precise, resilient, and ready for mission-critical operations.",
    primaryCTA: "Request a Demo",
    secondaryCTA: "Download Specifications",
    flightTime: "55 MIN",
    range: "15 KM"
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'admin2024') {
      setIsAuthorized(true);
      setAuthError(false);
    } else {
      setAuthError(true);
      setTimeout(() => setAuthError(false), 2000);
    }
  };

  const handleLogout = () => {
    setIsAuthorized(false);
    setPasswordInput('');
  };

  const updateField = (field: keyof PageData, value: string) => {
    setPageData(prev => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const galleryItems = [
    {
      title: "Optical Suite",
      category: "Sensor Array",
      image: "https://images.unsplash.com/photo-1473968512647-3e44a224fe8f?q=80&w=1470&auto=format&fit=crop",
      span: "md:col-span-2 md:row-span-2"
    },
    {
      title: "Carbon Chassis",
      category: "Structural Engineering",
      image: "https://images.unsplash.com/photo-1506947411487-a56738267384?q=80&w=1470&auto=format&fit=crop",
      span: "col-span-1"
    },
    {
      title: "Propulsion System",
      category: "Motor Dynamics",
      image: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?q=80&w=1470&auto=format&fit=crop",
      span: "col-span-1"
    },
    {
      title: "Night Deployment",
      category: "Operational Environment",
      image: "https://images.unsplash.com/photo-1521671445642-27dba4398761?q=80&w=1470&auto=format&fit=crop",
      span: "md:col-span-2"
    }
  ];

  return (
    <div className="min-h-screen selection:bg-blue-500/30">
      {/* CMS Trigger Button */}
      <button 
        onClick={() => setIsCmsOpen(true)}
        className="fixed right-6 bottom-6 z-[60] w-14 h-14 bg-zinc-900 border border-white/10 rounded-full flex items-center justify-center text-white shadow-2xl hover:bg-blue-600 transition-all group"
        aria-label="Open CMS"
      >
        <Settings className={`transition-transform duration-700 ${isCmsOpen ? 'rotate-90' : 'group-hover:rotate-45'}`} />
      </button>

      {/* CMS Side Panel */}
      <aside className={`fixed top-0 right-0 h-full w-full sm:w-96 z-[70] bg-zinc-950 border-l border-white/10 shadow-2xl transition-transform duration-500 ease-in-out transform ${isCmsOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="h-full flex flex-col">
          <div className="p-6 border-b border-white/10 flex justify-between items-center bg-zinc-900/50">
            <div className="flex items-center gap-3">
              {isAuthorized ? <Unlock size={18} className="text-blue-500" /> : <Lock size={18} className="text-zinc-500" />}
              <span className="font-bold uppercase tracking-widest text-xs heading-font">Control Center</span>
            </div>
            <button onClick={() => setIsCmsOpen(false)} className="text-zinc-500 hover:text-white transition-colors">
              <X size={20} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 subtle-grid">
            {!isAuthorized ? (
              <div className="h-full flex flex-col justify-center items-center text-center">
                <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center mb-6 border border-white/5">
                  <ShieldCheck size={32} className="text-zinc-700" />
                </div>
                <h4 className="text-xl font-bold mb-2 heading-font">Administrator Login</h4>
                <p className="text-gray-500 text-sm mb-8">Access the deployment console to modify live environment parameters.</p>
                
                <form onSubmit={handleLogin} className="w-full space-y-4">
                  <div className="relative">
                    <input 
                      type={showPassword ? "text" : "password"} 
                      placeholder="Security Key"
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      className={`w-full bg-zinc-900 border ${authError ? 'border-red-500' : 'border-white/10'} rounded px-4 py-3 text-sm focus:outline-none focus:border-blue-500 transition-colors`}
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-zinc-400"
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {authError && <p className="text-red-500 text-xs font-bold uppercase tracking-tight">Access Denied: Invalid Credentials</p>}
                  <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded font-bold text-sm transition-all">
                    Authorize Session
                  </button>
                </form>
                <p className="mt-8 text-[10px] text-zinc-600 uppercase tracking-widest">AERION OS v4.2.0-stable</p>
              </div>
            ) : (
              <div className="space-y-8 animate-fade-in">
                <section>
                  <label className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em] block mb-4">Core Identity</label>
                  <div className="space-y-4">
                    <CmsInput label="Brand Name" value={pageData.productBrand} onChange={(val) => updateField('productBrand', val)} />
                    <CmsInput label="Model Reference" value={pageData.productModel} onChange={(val) => updateField('productModel', val)} />
                  </div>
                </section>

                <section>
                  <label className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em] block mb-4">Hero Content</label>
                  <div className="space-y-4">
                    <CmsTextarea label="Headline" value={pageData.heroHeadline} onChange={(val) => updateField('heroHeadline', val)} />
                    <CmsTextarea label="Subheadline" value={pageData.heroSubheadline} onChange={(val) => updateField('heroSubheadline', val)} />
                  </div>
                </section>

                <section>
                  <label className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em] block mb-4">Calls to Action</label>
                  <div className="space-y-4">
                    <CmsInput label="Primary Button" value={pageData.primaryCTA} onChange={(val) => updateField('primaryCTA', val)} />
                    <CmsInput label="Secondary Button" value={pageData.secondaryCTA} onChange={(val) => updateField('secondaryCTA', val)} />
                  </div>
                </section>

                <section>
                  <label className="text-[10px] font-bold text-blue-500 uppercase tracking-[0.2em] block mb-4">Performance Metrics</label>
                  <div className="grid grid-cols-2 gap-4">
                    <CmsInput label="Flight Time" value={pageData.flightTime} onChange={(val) => updateField('flightTime', val)} />
                    <CmsInput label="Range" value={pageData.range} onChange={(val) => updateField('range', val)} />
                  </div>
                </section>

                <div className="pt-6 border-t border-white/5 flex gap-4">
                  <button onClick={handleLogout} className="flex-1 bg-zinc-900 hover:bg-zinc-800 py-3 rounded text-xs font-bold uppercase tracking-wider transition-colors border border-white/5">
                    End Session
                  </button>
                  <button onClick={() => setIsCmsOpen(false)} className="flex-1 bg-blue-600 hover:bg-blue-700 py-3 rounded text-xs font-bold uppercase tracking-wider transition-colors shadow-lg shadow-blue-600/20">
                    Apply Changes
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-black/90 backdrop-blur-md py-4 border-b border-white/10' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center">
              <span className="font-bold text-white text-xl">A</span>
            </div>
            <span className="text-xl font-bold tracking-tight uppercase heading-font">{pageData.productBrand} AEROSPACE</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-400">
            <a href="#overview" className="hover:text-white transition-colors">Overview</a>
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#use-cases" className="hover:text-white transition-colors">Use Cases</a>
            <a href="#gallery" className="hover:text-white transition-colors">Gallery</a>
            <a href="#specs" className="hover:text-white transition-colors">Specifications</a>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <button className="px-5 py-2.5 rounded-md border border-white/20 text-sm font-semibold hover:bg-white/5 transition-colors">
              Client Portal
            </button>
            <button className="px-5 py-2.5 rounded-md bg-blue-600 text-sm font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-900/20">
              Talk to Sales
            </button>
          </div>

          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center gap-8 text-2xl font-semibold heading-font">
          <a href="#overview" onClick={() => setMobileMenuOpen(false)}>Overview</a>
          <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="#use-cases" onClick={() => setMobileMenuOpen(false)}>Use Cases</a>
          <a href="#gallery" onClick={() => setMobileMenuOpen(false)}>Gallery</a>
          <a href="#specs" onClick={() => setMobileMenuOpen(false)}>Specifications</a>
          <button className="px-8 py-3 rounded-md bg-blue-600 text-lg">Talk to Sales</button>
        </div>
      )}

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black z-10"></div>
          <img 
            src="https://github.com/nasmusic-ai/RAW/blob/main/aa2.png?raw=true" 
            alt="Aerospace Drone" 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-wider mb-6 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            System Status: Nominal
          </div>
          <h1 className="text-5xl md:text-8xl font-bold leading-tight mb-6 tracking-tight heading-font">
            {pageData.productBrand} <span className="text-blue-500">{pageData.productModel}</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            {pageData.heroHeadline} {pageData.heroSubheadline}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-10 py-4 bg-blue-600 hover:bg-blue-700 rounded text-lg font-bold transition-all transform hover:scale-105 shadow-xl shadow-blue-600/20 flex items-center justify-center gap-2">
              {pageData.primaryCTA} <ChevronRight size={20} />
            </button>
            <button className="px-10 py-4 bg-white/10 hover:bg-white/20 rounded text-lg font-bold border border-white/10 transition-all flex items-center justify-center gap-2">
              <Download size={20} /> {pageData.secondaryCTA}
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 animate-bounce">
          <span className="text-[10px] uppercase tracking-widest font-bold">Scroll to Telemetry</span>
          <div className="w-px h-12 bg-gradient-to-b from-blue-500/50 to-transparent"></div>
        </div>
      </section>

      {/* Overview Section */}
      <section id="overview" className="py-32 relative subtle-grid">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div>
              <h2 className="text-sm font-bold text-blue-500 uppercase tracking-[0.2em] mb-4">The Platform</h2>
              <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight heading-font">Mission-Ready <br/>Aerospace Engineering</h3>
              <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                The {pageData.productBrand} {pageData.productModel} isn't just a drone; it's a sophisticated data-gathering asset designed to operate in the world's most demanding environments. Built with aerospace-grade carbon composites and military-shielded communications, it delivers reliability where failures are not an option.
              </p>
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-3xl font-bold text-white mb-1">{pageData.flightTime}</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Max Flight Time</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-1">{pageData.range}</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Transmission Range</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-1">IP55</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Weather Rating</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-white mb-1">LiDAR</div>
                  <div className="text-sm text-gray-500 uppercase tracking-wider font-semibold">Integrated Sensors</div>
                </div>
              </div>
            </div>
            <div className="relative group">
              <div className="absolute -inset-4 bg-blue-500/10 rounded-2xl blur-2xl group-hover:bg-blue-500/20 transition-all duration-700"></div>
              <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
                <img 
                  src="https://github.com/nasmusic-ai/RAW/blob/main/aa03.png?raw=true" 
                  alt="Industrial Drone Detail" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features Grid */}
      <section id="features" className="py-32 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-sm font-bold text-blue-500 uppercase tracking-[0.2em] mb-4">Core Capabilities</h2>
            <h3 className="text-4xl md:text-5xl font-bold heading-font">Advanced Industrial Integration</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard 
              icon={<Cpu className="text-blue-500" />}
              title="Autonomous Navigation"
              description="AI-driven obstacle avoidance and pathfinding powered by real-time edge computing. Operates in GPS-denied environments."
            />
            <FeatureCard 
              icon={<ShieldCheck className="text-blue-500" />}
              title="AES-256 Encryption"
              description="End-to-end secure data transmission compliant with government and military standards. Zero-leak firmware architecture."
            />
            <FeatureCard 
              icon={<CloudRain className="text-blue-500" />}
              title="All-Weather Performance"
              description="Tested in extreme conditions including high-velocity winds, heavy rain, and temperatures from -20°C to 55°C."
            />
            <FeatureCard 
              icon={<Camera className="text-blue-500" />}
              title="Thermal & Optical Hybrid"
              description="Dual-sensor payload with 40x optical zoom and high-sensitivity radiometry for critical inspection tasks."
            />
            <FeatureCard 
              icon={<Rss className="text-blue-500" />}
              title="Mesh Network Support"
              description="Seamlessly integrate into existing corporate networks or establish private mesh grids for multi-drone operations."
            />
            <FeatureCard 
              icon={<Zap className="text-blue-500" />}
              title="Rapid Deployment"
              description="Foldable design allows for deployment from case to air in under 90 seconds, critical for emergency response units."
            />
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section id="use-cases" className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-blue-500 uppercase tracking-[0.2em] mb-4">Industry Solutions</h2>
              <h3 className="text-4xl md:text-5xl font-bold heading-font">Versatility for Enterprise Scale</h3>
            </div>
            <button className="text-blue-500 font-bold hover:text-blue-400 flex items-center gap-2 transition-colors">
              Explore All Industries <ArrowRight size={18} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <UseCaseCard 
              image="https://picsum.photos/seed/surv/600/400"
              title="Security & Surveillance"
              description="Persistent perimeter monitoring with AI threat detection and automated patrol routes."
              icon={<Siren size={24} />}
            />
            <UseCaseCard 
              image="https://picsum.photos/seed/map/600/400"
              title="Mapping & Surveying"
              description="High-fidelity 3D modeling and photogrammetry for urban planning and resource management."
              icon={<Globe size={24} />}
            />
            <UseCaseCard 
              image="https://picsum.photos/seed/inspect/600/400"
              title="Infrastructure Inspection"
              description="Safe, remote analysis of power lines, bridges, and cellular towers with sub-millimeter precision."
              icon={<HardHat size={24} />}
            />
            <UseCaseCard 
              image="https://picsum.photos/seed/agro/600/400"
              title="Agriculture Analytics"
              description="Multispectral analysis for crop health monitoring, irrigation planning, and yield optimization."
              icon={<Layers size={24} />}
            />
            <UseCaseCard 
              image="https://picsum.photos/seed/logistics/600/400"
              title="Logistics & Delivery"
              description="Last-mile delivery systems for medical supplies and critical industrial parts in remote areas."
              icon={<LineChart size={24} />}
            />
            <UseCaseCard 
              image="https://picsum.photos/seed/emerg/600/400"
              title="Emergency Response"
              description="Search and rescue support with thermal imaging and real-time situational awareness."
              icon={<Zap size={24} />}
            />
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-32 bg-zinc-900/30 subtle-grid">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-16">
            <h2 className="text-sm font-bold text-blue-500 uppercase tracking-[0.2em] mb-4 text-center md:text-left">Hardware Showcase</h2>
            <div className="flex flex-col md:flex-row justify-between items-baseline gap-4">
              <h3 className="text-4xl md:text-5xl font-bold heading-font">Aerospace Grade Precision</h3>
              <p className="text-gray-400 max-w-md">Witness the integration of high-end materials and sophisticated sensing technology that defines the Aerion platform.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[250px]">
            {galleryItems.map((item, idx) => (
              <div 
                key={idx} 
                className={`group relative overflow-hidden rounded-2xl border border-white/10 ${item.span}`}
              >
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <span className="text-blue-500 text-[10px] font-bold uppercase tracking-widest mb-2 block">{item.category}</span>
                    <h4 className="text-2xl font-bold heading-font mb-2">{item.title}</h4>
                    <div className="flex items-center gap-2 text-white/60 text-sm">
                      <Box size={14} /> 
                      <span>Advanced Configuration</span>
                    </div>
                  </div>
                  <div className="absolute top-6 right-6 p-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 transform -translate-y-10 group-hover:translate-y-0 transition-all duration-500 opacity-0 group-hover:opacity-100">
                    <Maximize2 size={18} className="text-white" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Specifications */}
      <section id="specs" className="py-32 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1">
              <div className="glass-card rounded-2xl p-8 border border-white/10">
                <h4 className="text-2xl font-bold mb-8 heading-font border-b border-white/5 pb-4">{pageData.productBrand} {pageData.productModel} Tech Specs</h4>
                <div className="space-y-6">
                  <SpecItem label="Weight (Incl. Battery)" value="3.4 kg" />
                  <SpecItem label="Max Payload Capacity" value="1.2 kg" />
                  <SpecItem label="Max Speed" value="82 km/h (S Mode)" />
                  <SpecItem label="Max Wind Resistance" value="15 m/s" />
                  <SpecItem label="Propulsion" value="Ultra-quiet Carbon Propellers" />
                  <SpecItem label="Onboard Computer" value="NVIDIA Jetson AGX Orin" />
                  <SpecItem label="Positioning" value="RTK / GNSS / Optical Flow" />
                  <SpecItem label="Internal Storage" value="512GB Industrial SSD" />
                </div>
                <button className="w-full mt-10 py-4 bg-white/5 hover:bg-white/10 rounded font-bold transition-colors border border-white/10 flex items-center justify-center gap-2">
                  <Download size={18} /> Download Full Spec Sheet (PDF)
                </button>
              </div>
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="text-sm font-bold text-blue-500 uppercase tracking-[0.2em] mb-4">Engineering Data</h2>
              <h3 className="text-4xl md:text-5xl font-bold mb-8 heading-font">Precision at every level</h3>
              <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                Every component is selected for durability and performance. We maintain complete traceability for all mission-critical hardware used in the Aerion platform.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="text-blue-500" />
                  </div>
                  <div>
                    <h5 className="font-bold text-white mb-1">Redundant Systems</h5>
                    <p className="text-sm text-gray-500">Dual IMUs, barometers, and batteries ensure flight safety even in the event of single component failure.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                    <Rss className="text-blue-500" />
                  </div>
                  <div>
                    <h5 className="font-bold text-white mb-1">Long-Range Control</h5>
                    <p className="text-sm text-gray-500">Proprietary communication systems provide stable HD video feed up to {pageData.range} in open terrain.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Compliance */}
      <section id="compliance" className="py-32 relative">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-sm font-bold text-blue-500 uppercase tracking-[0.2em] mb-4">Security & Trust</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-16 heading-font">Global Compliance Standards</h3>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
             <ComplianceLogo name="FAA Part 107" />
             <ComplianceLogo name="GDPR Compliant" />
             <ComplianceLogo name="SOC2 Type II" />
             <ComplianceLogo name="ISO 27001" />
          </div>

          <div className="mt-20 p-12 glass-card rounded-2xl text-left border border-white/5 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <ShieldCheck size={200} className="text-blue-500" />
            </div>
            <div className="max-w-3xl relative z-10">
              <h4 className="text-2xl font-bold mb-4 heading-font">Enterprise-Grade Security Protocol</h4>
              <p className="text-gray-400 mb-8">
                Data privacy is our priority. {pageData.productBrand} does not store flight logs, video feeds, or telemetry on public cloud servers unless explicitly authorized by the client. Localized data management ensures you maintain complete sovereignty over your operational assets.
              </p>
              <div className="flex flex-wrap gap-4">
                <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest">End-to-End Encryption</span>
                <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest">No-Log Architecture</span>
                <span className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest">Secure Supply Chain</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-40 bg-blue-600 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 subtle-grid"></div>
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-bold mb-8 heading-font leading-tight">Elevate Your Enterprise <br/>Capabilities.</h2>
          <p className="text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto mb-12">
            Speak with an aerospace consultant today to learn how the Aerion platform can be tailored to your specific operational needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="px-12 py-5 bg-white text-blue-600 rounded text-xl font-bold hover:shadow-2xl hover:scale-105 transition-all">
              Schedule a Live Demo
            </button>
            <button className="px-12 py-5 bg-transparent border-2 border-white text-white rounded text-xl font-bold hover:bg-white/10 transition-all">
              Contact Sales Team
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="w-6 h-6 bg-blue-600 rounded flex items-center justify-center">
                  <span className="font-bold text-white text-xs">A</span>
                </div>
                <span className="text-lg font-bold tracking-tight uppercase heading-font">{pageData.productBrand} Aerospace</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Global leader in autonomous aerospace technology and mission-critical enterprise drone solutions.
              </p>
              <div className="flex gap-4">
                 <SocialIcon />
                 <SocialIcon />
                 <SocialIcon />
              </div>
            </div>
            
            <div>
              <h5 className="font-bold text-white mb-6 uppercase tracking-wider text-xs">Products</h5>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">{pageData.productBrand} {pageData.productModel}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Orbit Core Hub</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Payload Systems</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Fleet Management</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-white mb-6 uppercase tracking-wider text-xs">Company</h5>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press Room</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h5 className="font-bold text-white mb-6 uppercase tracking-wider text-xs">Support</h5>
              <ul className="space-y-4 text-sm text-gray-500">
                <li><a href="#" className="hover:text-white transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Developer API</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Repair Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Legal & Compliance</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-[10px] uppercase tracking-[0.2em] font-bold text-gray-600">
            <div>© 2024 {pageData.productBrand} Aerospace Systems. All rights reserved.</div>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
              <a href="#" className="hover:text-white">Cookies</a>
              <a href="#" className="hover:text-white">Supply Chain Ethics</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// --- CMS Internal Components ---

const CmsInput: React.FC<{label: string, value: string, onChange: (val: string) => void}> = ({ label, value, onChange }) => (
  <div className="space-y-1.5">
    <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold ml-1">{label}</label>
    <input 
      type="text" 
      value={value} 
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-zinc-900 border border-white/10 rounded px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-mono"
    />
  </div>
);

const CmsTextarea: React.FC<{label: string, value: string, onChange: (val: string) => void}> = ({ label, value, onChange }) => (
  <div className="space-y-1.5">
    <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold ml-1">{label}</label>
    <textarea 
      rows={3}
      value={value} 
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-zinc-900 border border-white/10 rounded px-4 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500 transition-all font-mono resize-none"
    />
  </div>
);

// --- Site Helper Components ---

const FeatureCard: React.FC<{icon: React.ReactNode, title: string, description: string}> = ({ icon, title, description }) => (
  <div className="p-10 glass-card rounded-2xl hover:border-blue-500/50 transition-all duration-300 group">
    <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <h4 className="text-xl font-bold mb-4 heading-font">{title}</h4>
    <p className="text-gray-500 leading-relaxed text-sm">
      {description}
    </p>
  </div>
);

const UseCaseCard: React.FC<{image: string, title: string, description: string, icon: React.ReactNode}> = ({ image, title, description, icon }) => (
  <div className="group cursor-pointer">
    <div className="relative h-64 mb-6 rounded-xl overflow-hidden">
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all"></div>
      <div className="absolute top-6 left-6 w-10 h-10 bg-white/90 rounded flex items-center justify-center text-black">
        {icon}
      </div>
    </div>
    <h4 className="text-xl font-bold mb-2 group-hover:text-blue-500 transition-colors heading-font">{title}</h4>
    <p className="text-gray-500 text-sm leading-relaxed">{description}</p>
  </div>
);

const SpecItem: React.FC<{label: string, value: string}> = ({ label, value }) => (
  <div className="flex justify-between items-center py-1">
    <span className="text-gray-500 text-sm font-medium">{label}</span>
    <span className="text-white font-bold">{value}</span>
  </div>
);

const ComplianceLogo: React.FC<{name: string}> = ({ name }) => (
  <div className="flex items-center justify-center py-6 px-4 bg-white/5 rounded-lg border border-white/5 hover:border-white/20 transition-all">
    <span className="text-sm font-black uppercase tracking-widest text-gray-400">{name}</span>
  </div>
);

const SocialIcon = () => (
  <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-600 hover:text-white hover:border-white transition-all cursor-pointer">
    <div className="w-4 h-4 bg-current rounded-sm"></div>
  </div>
);

export default App;
