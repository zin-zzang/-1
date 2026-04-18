import { motion } from "motion/react";
import { Recycle, ArrowRight } from "lucide-react";
import { Counter } from "./Counter";

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen bg-dark pt-20 flex flex-col items-center justify-center overflow-hidden">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <svg width="100%" height="100%">
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center z-10 w-full">
        <div className="text-white space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl leading-[1.1]">
              버려지는 <br />
              지구의 짐, <br />
              <span className="text-accent italic">자원으로 되살립니다</span>
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-base md:text-lg text-white/70 max-w-xl leading-relaxed text-balance"
          >
            반도체 공정의 무기성 오니, 정수장 슬러지, 해양 도시의 굴껍데기. 
            넥싸이클로는 세 가지 폐기물 위기를 이동형 수열합성 플랫폼으로 해결합니다.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="grid grid-cols-3 gap-4"
          >
            <div className="flex flex-col">
              <span className="text-accent font-mono text-[10px] md:text-xs font-bold uppercase tracking-widest mb-1">Process Temp</span>
              <span className="text-2xl md:text-4xl font-mono font-bold"><Counter value={180} />℃</span>
            </div>
            <div className="flex flex-col">
              <span className="text-accent font-mono text-[10px] md:text-xs font-bold uppercase tracking-widest mb-1">Target Strength</span>
              <span className="text-2xl md:text-4xl font-mono font-bold"><Counter value={28} /> MPa+</span>
            </div>
            <div className="flex flex-col">
              <span className="text-accent font-mono text-[10px] md:text-xs font-bold uppercase tracking-widest mb-1">Method</span>
              <span className="text-xl md:text-3xl font-mono font-bold uppercase mt-1">On-Site</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex flex-wrap gap-4"
          >
            <a href="#contact" className="bg-accent hover:bg-accent/90 text-dark font-black uppercase tracking-widest px-8 py-4 rounded-xl flex items-center gap-2 transition-all group">
              솔루션 도입 문의 <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="#technology" className="border border-white/20 hover:bg-white/10 text-white font-black uppercase tracking-widest px-8 py-4 rounded-xl transition-all">
              기술 알아보기
            </a>
          </motion.div>
        </div>

        {/* Hero Animation Container */}
        <div className="relative h-[500px] flex items-center justify-center">
          <div className="absolute inset-0 bg-accent/10 rounded-full blur-[120px] animate-pulse" />
          
          <svg width="600" height="400" viewBox="0 0 600 400" className="z-10 overflow-visible">
            {/* Phase 1: Input Streams (0~2s) */}
            <g className="inputs">
              {[...Array(5)].map((_, i) => (
                <circle key={`s-${i}`} r="5" fill="#8A8A8A">
                  <animateMotion path="M -50 50 Q 150 50 250 180" dur="4s" begin={`${i * 0.8}s`} repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0;1;1;0" dur="4s" begin={`${i * 0.8}s`} repeatCount="indefinite" />
                </circle>
              ))}
              {[...Array(5)].map((_, i) => (
                <rect key={`sh-${i}`} width="10" height="10" fill="#F0EDE0" rx="2">
                  <animateMotion path="M -50 200 Q 150 200 250 200" dur="4s" begin={`${i * 0.8 + 0.4}s`} repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0;1;1;0" dur="4s" begin={`${i * 0.8 + 0.4}s`} repeatCount="indefinite" />
                </rect>
              ))}
              {[...Array(5)].map((_, i) => (
                <path key={`g-${i}`} d="M 0 0 L 8 0 L 4 8 Z" fill="#2A9D8F">
                  <animateMotion path="M -50 350 Q 150 350 250 220" dur="4s" begin={`${i * 0.8 + 0.2}s`} repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0;1;1;0" dur="4s" begin={`${i * 0.8 + 0.2}s`} repeatCount="indefinite" />
                </path>
              ))}
            </g>

            {/* Phase 2: Reactor */}
            <g className="reactor">
              <defs>
                <linearGradient id="reactorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#1A6B30" />
                  <stop offset="100%" stopColor="#0D1F0F" />
                </linearGradient>
              </defs>
              <rect x="240" y="140" width="120" height="120" rx="10" fill="url(#reactorGrad)" stroke="#4EBC64" strokeWidth="2" className="animate-reactor-glow" />
              <circle cx="300" cy="200" r="30" fill="orange" opacity="0.3">
                <animate attributeName="opacity" values="0.1;0.6;0.1" dur="2s" repeatCount="indefinite" />
                <animate attributeName="r" values="25" dur="2s" />
              </circle>
              <text x="300" y="205" textAnchor="middle" fill="white" fontSize="14" fontWeight="bold" className="font-mono">180℃</text>
              <g transform="translate(260, 160)">
                <circle r="12" fill="#333" stroke="white" strokeWidth="1" />
                <line x1="0" y1="0" x2="0" y2="-8" stroke="#4EBC64" strokeWidth="2">
                  <animateTransform attributeName="transform" type="rotate" from="-90 0 0" to="90 0 0" dur="1s" repeatCount="indefinite" />
                </line>
              </g>
            </g>

            {/* Phase 3: Block Creation */}
            <g>
              <rect width="120" height="80" rx="4" fill="#F5F9F0" stroke="#1A6B30" strokeWidth="2">
                 <animate attributeName="opacity" values="0;0;1;1;0" dur="6s" repeatCount="indefinite" keyTimes="0;0.5;0.6;0.9;1" />
                 <animate attributeName="x" values="300;300;420;420" dur="6s" repeatCount="indefinite" keyTimes="0;0.5;0.7;1" />
                 <animate attributeName="y" values="160;160;160;160" dur="6s" repeatCount="indefinite" />
              </rect>
              <path d="M 450 190 L 490 190 M 470 180 L 470 200" stroke="#1A6B30" strokeWidth="2" fill="none" className="engrave-path">
                <animate attributeName="stroke-dashoffset" values="100;100;100;0;0" dur="6s" repeatCount="indefinite" keyTimes="0;0.5;0.7;0.9;1" />
                <animate attributeName="transform" type="translate" values="-120,0;-120,0;0,0;0,0" dur="6s" repeatCount="indefinite" keyTimes="0;0.5;0.7;1" />
                <animate attributeName="opacity" values="0;0;1;1;0" dur="6s" repeatCount="indefinite" keyTimes="0;0.5;0.6;0.9;1" />
              </path>
              <text y="225" textAnchor="middle" fill="#1A6B30" fontSize="10" fontWeight="bold" className="font-display">
                NEXCYCLERO
                <animate attributeName="x" values="360;360;480;480" dur="6s" repeatCount="indefinite" keyTimes="0;0.5;0.7;1" />
                <animate attributeName="opacity" values="0;0;1;1;0" dur="6s" repeatCount="indefinite" keyTimes="0;0.7;0.8;0.9;1" />
              </text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
};
