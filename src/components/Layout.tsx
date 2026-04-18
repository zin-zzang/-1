import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Recycle, Menu, X } from "lucide-react";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "HOME", href: "#home" },
    { name: "MISSION", href: "#mission" },
    { name: "SOLUTIONS", href: "#solutions" },
    { name: "TECHNOLOGY", href: "#technology" },
    { name: "ROADMAP", href: "#roadmap" },
    { name: "CONTACT", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-dark/95 backdrop-blur-md py-4" : "bg-transparent py-8"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-white">
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center transition-transform group-hover:rotate-12">
            <Recycle className="text-dark" size={24} />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-2xl font-extrabold leading-none tracking-tight">NexCyclero</span>
            <span className="text-[9px] font-bold text-accent uppercase tracking-widest mt-0.5">넥싸이클로</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center gap-10">
          <div className="flex gap-8">
            {navItems.map((item) => (
              <a 
                key={item.name} 
                href={item.href} 
                className="text-xs font-bold font-sans tracking-widest opacity-60 hover:opacity-100 hover:text-accent transition-all"
              >
                {item.name}
              </a>
            ))}
          </div>
          <a href="#contact" className="bg-accent hover:bg-accent/90 text-dark px-6 py-2.5 rounded-full font-black text-[11px] uppercase tracking-widest transition-all">
            솔루션 도입 문의
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 hover:bg-white/10 rounded-lg transition-colors">
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-dark border-t border-white/10 p-8 flex flex-col gap-6 lg:hidden"
          >
            {navItems.map((item) => (
              <a 
                key={item.name} 
                href={item.href} 
                onClick={() => setIsOpen(false)}
                className="text-white text-lg font-bold hover:text-accent"
              >
                {item.name}
              </a>
            ))}
            <a 
              href="#contact" 
              onClick={() => setIsOpen(false)}
              className="bg-accent text-dark p-4 rounded-xl text-center font-black uppercase tracking-widest"
            >
              솔루션 도입 문의
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export const Footer = () => {
  return (
    <footer className="bg-dark py-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start gap-12">
          <div className="space-y-6">
            <a href="#home" className="flex items-center gap-3">
              <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                <Recycle className="text-dark" size={18} />
              </div>
              <span className="font-display text-xl font-extrabold text-white">NexCyclero</span>
            </a>
            <p className="text-white/40 text-sm max-w-sm leading-relaxed">
              넥싸이클로는 무기성 오니, 굴 패각, 폐유리 재활용을 통해 
              지속 가능한 도시 인프라를 구축하는 ESG 토탈 솔루션 기업입니다. 
              기술의 힘으로 자원의 순환을 완성합니다.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 text-white/60">
             <div className="space-y-4">
               <h5 className="text-white font-mono font-bold text-xs uppercase tracking-widest">Core Values</h5>
               <ul className="text-xs space-y-2">
                 <li>Triple-Mix 솔루션</li>
                 <li>Eco-Box 현장 처리</li>
                 <li>브랜드 마킹 자산화</li>
                 <li>저탄소 공학 실천</li>
               </ul>
             </div>
             <div className="space-y-4">
               <h5 className="text-white font-mono font-bold text-xs uppercase tracking-widest">Connect</h5>
               <ul className="text-xs space-y-2">
                 <li>contact@nexcyclero.com</li>
                 <li>LinkedIn</li>
                 <li>Newsletter</li>
               </ul>
             </div>
          </div>
        </div>

        <div className="mt-20 pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-mono text-white/30 uppercase tracking-widest">
          <p>© 2026 (주)넥싸이클로 ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8">
             <span>Innovation for Green Frontier</span>
             <span>Based in Seoul, Korea</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
