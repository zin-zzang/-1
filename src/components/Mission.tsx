import { motion } from "motion/react";
import { Recycle, TrendingUp, AlertTriangle, Users, Box, Building2 } from "lucide-react";
import { Counter } from "./Counter";

export const Mission = () => {
  const crises = [
    {
      label: "위기 01",
      title: "반도체 대기업 무기성 오니",
      stat: "연간 200만 톤+",
      description: "반도체 세정 공정에서 발생하는 무기성 오니는 매립 공간 부족으로 국가적 처리 한계에 직면해 있습니다.",
    },
    {
      label: "위기 02",
      title: "정수장·하수처리장 오니",
      stat: "연간 300만 톤",
      description: "전국 수백만 명의 용수를 책임지는 정수장에서 매일 쏟아지는 오니는 막대한 세금과 에너지를 소모하며 매립됩니다.",
    },
    {
      label: "위기 03",
      title: "남해안 굴껍데기",
      stat: "연간 30만 톤+",
      description: "어촌 마을과 해안가에 무단 방치된 굴 패각은 악취와 해양 오염을 유발하지만 처리 인프라는 턱없이 부족합니다.",
    }
  ];

  return (
    <section id="mission" className="py-24 bg-base">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 text-center">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary font-mono font-bold uppercase tracking-[0.4em] text-sm"
          >
            Environmental Priority
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl mt-4 font-display"
          >
            지구가 앓고 있는 <br className="md:hidden" /> 세 가지 환경 위기
          </motion.h2>
          <p className="text-dark/60 mt-6 text-lg">넥싸이클로는 기술적 도전으로 해결합니다</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {crises.map((crisis, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="bg-white p-10 rounded-3xl shadow-sm border border-dark/5 flex flex-col gap-6"
            >
              <div className="flex justify-between items-start">
                <span className="text-accent font-mono font-black text-xs uppercase bg-accent/10 px-3 py-1 rounded-full">{crisis.label}</span>
                <AlertTriangle className="text-accent opacity-20" />
              </div>
              <h3 className="text-xl font-bold text-dark">{crisis.title}</h3>
              <div className="text-3xl font-display font-black text-primary">
                {crisis.label === "위기 01" ? "연간 " : crisis.label === "위기 02" ? "연간 " : "연간 "}
                <Counter value={crisis.label === "위기 01" ? 200 : crisis.label === "위기 02" ? 300 : 30} />
                {crisis.label === "위기 01" ? "만 톤+" : crisis.label === "위기 02" ? "만 톤" : "만 톤+"}
              </div>
              <p className="text-dark/60 text-sm leading-relaxed">{crisis.description}</p>
            </motion.div>
          ))}
        </div>

        {/* CEO Message */}
        <div className="mt-32 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
             <div className="absolute -top-10 -left-10 text-[160px] font-display font-black text-primary opacity-5 select-none font-serif italic">"</div>
             <blockquote className="relative z-10">
               <p className="text-2xl md:text-3xl font-medium leading-[1.4] text-dark/80 italic">
                 "폐기물은 그저 처리가 필요한 '짐'이 아닙니다. 도시와 반도체 공장 안에서 우리가 이미 채굴을 끝낸 '새로운 광산' 입니다. 넥싸이클로는 버려지는 에너지를 다시 도시의 인프라로 돌려주는 기술적 가교 역할을 할 것입니다."
               </p>
               <footer className="mt-10 flex items-center gap-4">
                 <div className="w-16 h-16 bg-primary rounded-full" />
                 <div>
                   <cite className="not-italic text-xl font-bold text-dark font-sans">이동해</cite>
                   <p className="text-primary font-mono font-bold text-xs uppercase tracking-widest">Representative Director, NexCyclero</p>
                 </div>
               </footer>
             </blockquote>
          </motion.div>

        {/* Diagram */}
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="flex flex-col items-center"
        >
          <h4 className="text-xs font-mono font-black text-primary uppercase tracking-[0.3em] mb-12">Closed-loop Resource System</h4>
          <div className="relative w-full aspect-square max-w-sm flex items-center justify-center">
            <svg viewBox="0 0 240 240" className="w-full h-full overflow-visible">
              {/* Outer Glow */}
              <circle cx="120" cy="120" r="110" fill="url(#loopGlow)" opacity="0.1" />
              <defs>
                <radialGradient id="loopGlow">
                  <stop offset="70%" stopColor="#4EBC64" />
                  <stop offset="100%" stopColor="transparent" />
                </radialGradient>
              </defs>

              {/* Loop Arrows (Enhanced) */}
              <circle cx="120" cy="120" r="90" fill="none" stroke="#1A6B30" strokeWidth="1" strokeDasharray="10 10" opacity="0.1" />
              
              <path d="M 120 30 A 90 90 0 0 1 210 120" fill="none" stroke="#4EBC64" strokeWidth="4" markerEnd="url(#arrowH)" />
              <path d="M 210 120 A 90 90 0 0 1 120 210" fill="none" stroke="#4EBC64" strokeWidth="4" markerEnd="url(#arrowH)" />
              <path d="M 120 210 A 90 90 0 0 1 30 120" fill="none" stroke="#4EBC64" strokeWidth="4" markerEnd="url(#arrowH)" />
              <path d="M 30 120 A 90 90 0 0 1 120 30" fill="none" stroke="#4EBC64" strokeWidth="4" markerEnd="url(#arrowH)" />

              <defs>
                <marker id="arrowH" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="3" markerHeight="3" orient="auto-start-reverse">
                  <path d="M 0 0 L 10 5 L 0 10 z" fill="#4EBC64" />
                </marker>
              </defs>

              {/* Node Components */}
              {[
                { cx: 120, cy: 30, icon: Recycle, label: "폐기물 수거" },
                { cx: 210, cy: 120, icon: TrendingUp, label: "수열합성 처리" },
                { cx: 120, cy: 210, icon: Box, label: "에코블럭 생산" },
                { cx: 30, cy: 120, icon: Building2, label: "인프라 활용" }
              ].map((node, i) => (
                <g key={i}>
                  <circle cx={node.cx} cy={node.cy} r="25" fill="#1A6B30" className="shadow-lg" />
                  <node.icon x={node.cx - 10} y={node.cy - 10} size={20} className="text-white" />
                  <text 
                    x={node.cx} 
                    y={node.cy + (node.cy > 120 ? 40 : -35)} 
                    textAnchor="middle" 
                    fill="#1A6B30" 
                    fontSize="10" 
                    fontWeight="900" 
                    className="uppercase tracking-widest"
                  >
                    {node.label}
                  </text>
                </g>
              ))}

              {/* Center Symbol */}
              <g transform="translate(100, 100)">
                <path d="M 0 40 A 40 40 0 0 1 40 0" fill="none" stroke="#4EBC64" strokeWidth="2" strokeDasharray="5 5" opacity="0.5" />
                <path d="M 40 0 A 40 40 0 0 1 80 40" fill="none" stroke="#4EBC64" strokeWidth="2" strokeDasharray="5 5" opacity="0.5" />
                <text x="20" y="25" fill="#4EBC64" fontSize="8" fontWeight="bold" className="font-mono">CLOSED</text>
                <text x="20" y="35" fill="#4EBC64" fontSize="8" fontWeight="bold" className="font-mono">LOOP</text>
              </g>
            </svg>
          </div>
        </motion.div>
        </div>
      </div>
    </section>
  );
};
