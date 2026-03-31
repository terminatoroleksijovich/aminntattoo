import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Award, Star, Mail, Phone, MapPin, Instagram, Facebook, Twitter, Linkedin, Menu, X } from 'lucide-react';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const updateCursor = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', updateCursor);
    return () => window.removeEventListener('mousemove', updateCursor);
  }, []);

  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);

  const revealVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <div className="bg-[#0A0A0A] min-h-screen text-[#E5E5E5] selection:bg-[#AF8F5C] selection:text-white">
      {/* Custom Cursor */}
      <motion.div 
        className="fixed top-0 left-0 w-2.5 h-2.5 bg-[#AF8F5C] rounded-full pointer-events-none z-[9999] hidden md:flex items-center justify-center"
        animate={{ x: cursorPos.x - 5, y: cursorPos.y - 5 }}
        transition={{ type: "spring", stiffness: 500, damping: 28, mass: 0.5 }}
      />

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-[#0A0A0A] z-40 p-10 pt-24 flex flex-col gap-8 transition-transform duration-500 ease-in-out ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <a href="#story" onClick={closeMobileMenu} className="font-display text-3xl font-bold uppercase text-white border-b border-white/10 pb-4">01. Story</a>
        <a href="#styles" onClick={closeMobileMenu} className="font-display text-3xl font-bold uppercase text-white border-b border-white/10 pb-4">02. Styles</a>
        <a href="#reviews" onClick={closeMobileMenu} className="font-display text-3xl font-bold uppercase text-white border-b border-white/10 pb-4">03. Reviews</a>
        <a href="#contact" onClick={closeMobileMenu} className="font-display text-3xl font-bold uppercase text-white border-b border-white/10 pb-4">04. Contact</a>
        <div className="mt-auto flex flex-col gap-4">
          <a href="mailto:Aminn.tattoo@gmail.com" className="flex items-center gap-3 text-sm text-gray-400 hover:text-[#AF8F5C] transition-colors">
            <Mail className="w-4 h-4" /> Aminn.tattoo@gmail.com
          </a>
          <a href="tel:+12367774121" className="flex items-center gap-3 text-sm text-gray-400 hover:text-[#AF8F5C] transition-colors">
            <Phone className="w-4 h-4" /> +1 236 777 4121
          </a>
        </div>
      </div>

      {/* Header */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 px-5 sm:px-10 py-4 sm:py-5 flex justify-between items-center ${isScrolled ? 'glass-nav' : 'bg-transparent'}`}>
        <div className="font-display text-xl sm:text-2xl font-bold tracking-tighter uppercase text-white">AMINN TATTOO</div>

        <nav className="hidden lg:flex gap-10 items-center">
          <a href="#story" className="text-[10px] tracking-[0.2em] uppercase hover:text-[#AF8F5C] transition-opacity opacity-60 hover:opacity-100">01. Story</a>
          <a href="#styles" className="text-[10px] tracking-[0.2em] uppercase hover:text-[#AF8F5C] transition-opacity opacity-60 hover:opacity-100">02. Styles</a>
          <a href="#reviews" className="text-[10px] tracking-[0.2em] uppercase hover:text-[#AF8F5C] transition-opacity opacity-60 hover:opacity-100">03. Reviews</a>
          <a href="#contact" className="text-[10px] tracking-[0.2em] uppercase hover:text-[#AF8F5C] transition-opacity opacity-60 hover:opacity-100">04. Contact</a>
        </nav>

        <div className="flex items-center gap-4">
          <span className="hidden sm:block text-[10px] text-[#AF8F5C] tracking-widest uppercase text-right">North Vancouver / BC</span>
          <a href="#contact" className="btn-premium bg-white text-black px-5 sm:px-8 py-2.5 sm:py-3 text-[10px] sm:text-[11px] font-bold tracking-widest uppercase rounded-[2px]">
            Book Now
          </a>
          <button onClick={toggleMobileMenu} className="lg:hidden text-white z-50 relative">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative w-full flex flex-col justify-end pb-16 sm:pb-20 px-5 sm:px-10 overflow-hidden" style={{ minHeight: '100svh' }}>
        <div className="absolute inset-0 z-0">
          <motion.img 
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            src="https://static.wixstatic.com/media/949b5c_9f1c8d25ff49432e9177f6af01e67dca~mv2.jpg/v1/fill/w_1960,h_1886,al_c,q_90,usm_0.66_1.00_0.01,enc_avif,quality_auto/949b5c_9f1c8d25ff49432e9177f6af01e67dca~mv2.jpg"
            className="w-full h-full object-cover grayscale brightness-[0.3]"
            alt="Aminn Tattoo Studio"
          />
          <div className="absolute inset-0 hero-gradient"></div>
        </div>

        <div className="relative z-10 w-full max-w-[1800px] mx-auto">
          <div className="mb-8 sm:mb-12">
            <motion.p 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-[#AF8F5C] mb-3 sm:mb-4"
            >
              Award-Winning Tattoo Studio in North Vancouver
            </motion.p>
            <motion.h1 
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="font-display text-[13vw] sm:text-[10vw] md:text-[8vw] font-bold leading-[0.85] tracking-tighter text-white uppercase"
            >
              CRAFT YOUR<br/>STORY.
            </motion.h1>
          </div>

          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 border-t border-white/10 pt-8"
          >
            <div className="md:pr-10 md:border-r border-white/10 pb-6 md:pb-0 border-b md:border-b-0">
              <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase block mb-3 sm:mb-4 text-[#AF8F5C]">Consumer Choice Award</span>
              <p className="text-xs sm:text-sm text-[#888] leading-relaxed max-w-[300px]">
                2023 Winner for North Vancouver, recognizing top-rated, best tattoo artist and award-winning studio.
              </p>
            </div>
            <div className="md:px-10 md:border-r border-white/10 pb-6 md:pb-0 border-b md:border-b-0">
              <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase block mb-3 sm:mb-4 text-[#AF8F5C]">Aminn's Studio</span>
              <p className="text-xs sm:text-sm text-[#888] leading-relaxed">
                8+ Years Experience<br/>2000+ Tattoos Crafted<br/>Custom Fine Line & Realism
              </p>
            </div>
            <div className="md:pl-10 flex flex-col justify-between gap-4 italic text-white/40">
              <p className="text-xs">"Turn your journey into a visual masterpiece. Every experience can create a design that tells your story."</p>
              <div className="flex gap-3 flex-wrap">
                <span className="text-[9px] border border-[#AF8F5C]/20 px-2 py-1 uppercase text-[#AF8F5C]">Fine Line</span>
                <span className="text-[9px] border border-[#AF8F5C]/20 px-2 py-1 uppercase text-[#AF8F5C]">Micro Realism</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section id="story" className="py-16 sm:py-24 bg-white text-black">
        <div className="px-5 sm:px-10 max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 sm:mb-10 gap-4">
            <span className="text-[10px] tracking-[0.3em] uppercase block font-bold text-[#AF8F5C]">01 — The Artist</span>
            <div className="tripadvisor-badge">
              <Award className="w-4 h-4" />
              Consumer Choice Award 2023
            </div>
          </div>
          <motion.h2 
            variants={revealVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}
            className="font-display text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-8 sm:mb-12 text-black"
          >
            MORE THAN INK <br className="hidden sm:block"/> ON SKIN.
          </motion.h2>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12">
            <motion.div variants={revealVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-4">
              <img 
                src="https://static.wixstatic.com/media/949b5c_5d1cb1f867474550a41ea0b4e1adc3fb~mv2.jpeg/v1/fill/w_620,h_724,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/949b5c_5d1cb1f867474550a41ea0b4e1adc3fb~mv2.jpeg" 
                alt="Aminn Tattoo Artist" 
                className="w-full h-full object-cover rounded-sm grayscale hover:grayscale-0 transition-all duration-700"
                style={{ minHeight: '400px' }}
              />
            </motion.div>
            <motion.div variants={revealVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-4 flex flex-col justify-center">
              <p className="text-lg sm:text-xl leading-tight font-medium mb-5 sm:mb-6 text-gray-900">
                I’ve always believed tattoos are more than ink on skin—they’re personal stories carried for a lifetime.
              </p>
              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                My journey began with a passion for art and the desire to give people something meaningful, something they could hold onto forever. Over time, I developed a style that focuses on fine-line, micro realism, and modern designs, blending precision with symbolism.
              </p>
              <p className="text-sm text-gray-500 leading-relaxed">
                Opening my own studio gave me the space to create freely, connect with people, and turn their memories and ideas into lasting pieces of art. Every client brings a story, and every tattoo is a chance to transform that story into something timeless.
              </p>
            </motion.div>
            <motion.div variants={revealVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="lg:col-span-4 space-y-5 sm:space-y-6 flex flex-col justify-center">
              <div className="p-5 sm:p-6 border-l-2 border-[#AF8F5C]">
                <h4 className="font-bold text-xs uppercase tracking-widest mb-2 text-black">The Custom Philosophy</h4>
                <p className="text-sm text-gray-500">We focus exclusively on tattoos delivering a clean, private, and professional experience from first sketch to final ink. Your life has meaning too, let’s turn it into art.</p>
              </div>
              <div className="p-5 sm:p-6 bg-black text-white">
                <p className="italic text-sm sm:text-base">"For me, tattooing isn’t just about the final design—it’s about the experience, the trust, and the connection between artist and client. My goal is always to make sure you leave not just with a tattoo, but with a piece of art that reflects you."</p>
                <span className="block mt-3 text-[9px] tracking-widest text-[#AF8F5C] uppercase">— Aminn, Founder & Artist</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Styles Section */}
      <section id="styles" className="py-12 sm:py-20 bg-[#0A0A0A]">
        <div className="px-5 sm:px-10 mb-8 sm:mb-10">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tighter uppercase text-white">Our Signature Styles</h2>
        </div>

        <div className="flex flex-col md:flex-row w-full gap-2 px-2 h-auto md:h-[600px]">
          <div className="group relative flex flex-col justify-end p-6 sm:p-10 overflow-hidden bg-cover bg-center h-[260px] md:h-full flex-1 hover:flex-[2] transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] grayscale hover:grayscale-0 brightness-50 hover:brightness-100" style={{ backgroundImage: "url('https://scontent.cdninstagram.com/v/t51.71878-15/498308796_717836687481867_2640980228130582602_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=101&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=-M8kpKjqPFUQ7kNvwHCY8gr&_nc_oc=AdovX8YK5vp3wL0d2fW9a6EJ5PmzDb9-Mjp9-PEX45CiVndwhDnPdV-aAv4DEFNxRO4&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=LWBsCVvisH2CORgkYlgyfA&_nc_tpa=Q5bMBQFNhB9HQeTtGsjvgH1W8lFOzfmdpcdMCohlFESnoaDKAkX-iMBfK3tydvGiHETpLmtBxe-m9hEl&oh=00_AfzNgs8TOSX827oBqWAjWsZcjinD1vD5sS-lPMwZWE3lBA&oe=69D212CF')" }}>
            <div className="relative z-10">
              <span className="text-[10px] tracking-widest text-white/50 uppercase">01</span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">Fine Line & Minimal</h3>
              <p className="text-sm text-white/70 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 mt-2">Realism meets minimalism in refined designs that say a lot without being loud. Attention to every fine detail.</p>
            </div>
          </div>
          
          <div className="group relative flex flex-col justify-end p-6 sm:p-10 overflow-hidden bg-cover bg-center h-[260px] md:h-full flex-1 hover:flex-[2] transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] grayscale hover:grayscale-0 brightness-50 hover:brightness-100" style={{ backgroundImage: "url('https://scontent.cdninstagram.com/v/t51.75761-15/496497088_18301892623244360_5041333315617138502_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=dekPZLuiwRcQ7kNvwH3PBZk&_nc_oc=Adp34nsS1RtfjYs85068dNWPyHJ32osTLFLG9K644tFygwJLkbBw5H9XPRTyO4B85hE&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=LWBsCVvisH2CORgkYlgyfA&_nc_tpa=Q5bMBQFxbSdWeCt1G88mRO4RB5yDX-jJ3bZfF-IhYw_1kGPo3bVMTxnbb_h0OW3C6OXwgRIjn2Ie89ha&oh=00_AfwIaRFk3mZJsQmuFUx3uU7t-_b_-zRkLP3EAbHsJBb68Q&oe=69D207B8')" }}>
            <div className="relative z-10">
              <span className="text-[10px] tracking-widest text-white/50 uppercase">02</span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">Micro Realism</h3>
              <p className="text-sm text-white/70 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 mt-2">Detailed tattoo designs blending architecture, nature, and symbolism for a timeless, photorealistic look.</p>
            </div>
          </div>

          <div className="group relative flex flex-col justify-end p-6 sm:p-10 overflow-hidden bg-cover bg-center h-[260px] md:h-full flex-1 hover:flex-[2] transition-all duration-700 ease-[cubic-bezier(0.19,1,0.22,1)] grayscale hover:grayscale-0 brightness-50 hover:brightness-100" style={{ backgroundImage: "url('https://scontent.cdninstagram.com/v/t51.75761-15/476477858_18291463360244360_462459198626353465_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=102&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiQ0xJUFMuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=-rildmK-sH0Q7kNvwFzEBXr&_nc_oc=AdpA9dhJ1rmQLd7RhZiTxZD0KMR-_add-i1rSMBhGU6hDcZqiskWktBa88wIZDpJPNs&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&edm=ANo9K5cEAAAA&_nc_gid=LWBsCVvisH2CORgkYlgyfA&_nc_tpa=Q5bMBQFYMlCChiJTeIUAJYeTGiC5bWQvKmf5TgIMGGXrZdSVHMrg4d_kzIBClMXb-EazPllho2K2lInz&oh=00_AfzBZUF7A5W7EUQmikPPm2mgDBWURgiAOjrojkkVPCYQTA&oe=69D1E2C2')" }}>
            <div className="relative z-10">
              <span className="text-[10px] tracking-widest text-white/50 uppercase">03</span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white">Geometric & Custom</h3>
              <p className="text-sm text-white/70 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500 mt-2">A blend of precision, geometry, and realism capturing a journey through symbols, woven together in fine black and gray.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-24 sm:py-40 bg-[#0A0A0A] border-t border-white/5">
        <div className="px-5 sm:px-10 mb-12 sm:mb-20 text-center">
          <span className="text-[9px] sm:text-[10px] tracking-[0.5em] uppercase text-[#AF8F5C] block mb-4 sm:mb-6">200+ ⭐⭐⭐⭐⭐ Google Reviews</span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter uppercase">
            Stories In <span className="text-outline">Ink</span>
          </h2>
        </div>

        <div className="marquee">
          <div className="marquee__group">
            {[1, 2].map((_, i) => (
              <React.Fragment key={i}>
                <div className="review-card">
                  <div className="flex gap-1 mb-4 text-[#AF8F5C]"><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/></div>
                  <p className="text-sm text-[#888] italic mb-6">"At Aminn Tattoo top rated Studio in North Vancouver, each tattoo is thoughtfully designed to reflect your story."</p>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white">Google Review</span>
                </div>
                <div className="review-card">
                  <div className="flex gap-1 mb-4 text-[#AF8F5C]"><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/></div>
                  <p className="text-sm text-[#888] italic mb-6">"We focus exclusively on tattoos delivering a clean, private, and professional experience from first sketch to final ink."</p>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white">Google Review</span>
                </div>
                <div className="review-card">
                  <div className="flex gap-1 mb-4 text-[#AF8F5C]"><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/></div>
                  <p className="text-sm text-[#888] italic mb-6">"Clients choose us for our precision, soft linework, and personalized approach to fine line, black and grey, and realism tattoos."</p>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white">Google Review</span>
                </div>
                <div className="review-card">
                  <div className="flex gap-1 mb-4 text-[#AF8F5C]"><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/><Star className="w-3 h-3 fill-current"/></div>
                  <p className="text-sm text-[#888] italic mb-6">"Aminn Tattoo Studio is highly rated in North Vancouver for custom tattoos that carry meaning and quality."</p>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-white">Google Review</span>
                </div>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 sm:py-40 bg-[#0A0A0A] overflow-hidden">
        <div className="max-w-[1800px] mx-auto px-5 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 sm:gap-24 items-start">
            <motion.div variants={revealVariants} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase block mb-8 sm:mb-10 text-[#AF8F5C] font-bold">04 — FAQ</span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-8 sm:mb-10 uppercase">
                FREQUENTLY <br/>ASKED QUESTIONS
              </h2>
              <p className="text-base sm:text-xl text-[#888] leading-relaxed mb-8 sm:mb-10 font-medium">
                Everything you need to know before booking your session at our North Vancouver studio.
              </p>
              
              <div className="mt-10 sm:mt-16">
                <div className="px-5 sm:px-6 py-4 border border-[#AF8F5C]/30 rounded-full inline-flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-[10px] uppercase tracking-widest font-bold">Now Accepting Custom Designs</span>
                </div>
              </div>
            </motion.div>

            <motion.div variants={revealVariants} initial="hidden" whileInView="visible" viewport={{ once: true }} className="space-y-6">
              <div className="border-b border-white/10 pb-6">
                <h4 className="text-white font-bold tracking-widest uppercase text-sm mb-3">What makes your studio a top choice?</h4>
                <p className="text-sm text-[#888] leading-relaxed">At our private tattoo studio in North Vancouver, we focus on creating personal, one-of-a-kind pieces that reflect your style and story. Our process begins with a detailed consultation where you can share your ideas. We then design a custom tattoo tailored just for you.</p>
              </div>
              <div className="border-b border-white/10 pb-6">
                <h4 className="text-white font-bold tracking-widest uppercase text-sm mb-3">Do you offer fine-line tattoos?</h4>
                <p className="text-sm text-[#888] leading-relaxed">Yes, we specialize in fine line, black and grey, and micro realism tattoos. We focus on precision and soft linework to ensure your tattoo heals beautifully and stands the test of time.</p>
              </div>
              <div className="border-b border-white/10 pb-6">
                <h4 className="text-white font-bold tracking-widest uppercase text-sm mb-3">Is the studio private?</h4>
                <p className="text-sm text-[#888] leading-relaxed">Absolutely. Our space is calm, clean, and designed for a relaxing experience. We deliver a private and professional experience from the first sketch to the final ink.</p>
              </div>
              <div className="border-b border-white/10 pb-6">
                <h4 className="text-white font-bold tracking-widest uppercase text-sm mb-3">Can I get help with a custom design?</h4>
                <p className="text-sm text-[#888] leading-relaxed">Yes! Every experience can create a design that tells your story. Send us your idea, and we will craft a visual masterpiece that speaks your truth.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="pt-20 sm:pt-32 pb-8 sm:pb-10 px-5 sm:px-10 border-t border-white/5 bg-[#0A0A0A]">
        <div className="max-w-[1800px] mx-auto">
          <div className="mb-12 sm:mb-24 overflow-hidden">
            <h2 className="font-display text-[10vw] sm:text-[8vw] font-bold text-outline uppercase leading-none opacity-50">Book Your Session</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-16 mb-16 sm:mb-24">
            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase block mb-6 sm:mb-8 text-[#AF8F5C] font-bold">Contact</span>
              <ul className="space-y-4">
                <li>
                  <a href="mailto:Aminn.tattoo@gmail.com" className="flex items-center gap-3 text-base sm:text-lg hover:text-[#AF8F5C] transition-colors">
                    <Mail className="w-5 h-5 opacity-60" />
                    <span className="text-xs sm:text-sm">Aminn.tattoo@gmail.com</span>
                  </a>
                </li>
                <li>
                  <a href="tel:+12367774121" className="flex items-center gap-3 text-base sm:text-lg hover:text-[#AF8F5C] transition-colors">
                    <Phone className="w-5 h-5 opacity-60" />
                    <span className="text-xs sm:text-sm">+1 236 777 4121</span>
                  </a>
                </li>
              </ul>
              <div className="mt-8 flex gap-4">
                <a href="#" className="text-white/50 hover:text-[#AF8F5C] transition-colors"><Instagram className="w-5 h-5" /></a>
                <a href="#" className="text-white/50 hover:text-[#AF8F5C] transition-colors"><Facebook className="w-5 h-5" /></a>
                <a href="#" className="text-white/50 hover:text-[#AF8F5C] transition-colors"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="text-white/50 hover:text-[#AF8F5C] transition-colors"><Linkedin className="w-5 h-5" /></a>
              </div>
            </div>

            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase block mb-6 sm:mb-8 text-[#AF8F5C] font-bold">Upcoming Tours</span>
              <ul className="space-y-3 text-sm text-[#888]">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#AF8F5C] rounded-full"></span> Europe — June 2025</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#AF8F5C] rounded-full"></span> Calgary — Nov 19-23</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#AF8F5C] rounded-full"></span> USA Tour — Jan 2026</li>
              </ul>
              <p className="text-xs text-white/40 mt-4 italic">Limited spots available. DM to book.</p>
            </div>

            <div>
              <span className="text-[10px] tracking-[0.3em] uppercase block mb-6 sm:mb-8 text-[#AF8F5C] font-bold">Location</span>
              <p className="text-sm text-[#888] flex gap-2 items-start mb-4">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                North Vancouver,<br/>BC, Canada
              </p>
              <div className="tripadvisor-badge mt-4 bg-transparent border border-[#AF8F5C] text-[#AF8F5C]">
                <Award className="w-4 h-4" />
                Consumer Choice Award 2023
              </div>
            </div>

            <div className="flex flex-col justify-between gap-8">
              <div>
                <span className="text-[10px] tracking-[0.3em] uppercase block mb-6 sm:mb-8 text-[#AF8F5C] font-bold">By Appointment Only</span>
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-[10px] uppercase tracking-widest text-white">Secure Your Slot Online</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center pt-8 sm:pt-10 border-t border-white/5 gap-4">
            <div className="text-[9px] tracking-[0.5em] text-[#444] uppercase text-center sm:text-left">
              © 2023 AMINN TATTOO. PROUDLY CREATED WITH PASSION.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
