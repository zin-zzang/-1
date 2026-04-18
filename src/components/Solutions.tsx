import { motion } from "motion/react";
import { Building2, Truck, CheckCircle, BarChart3, Recycle, Container } from "lucide-react";

export const Solutions = () => {
  return (
    <section id="solutions" className="py-24 bg-dark text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/5 -skew-x-12 translate-x-24 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-accent font-mono font-bold uppercase tracking-[0.4em] text-sm"
          >
            Sustainable Solutions
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl mt-4 font-display"
          >
            두 가지 순환 트랙
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Track 1: 지자체 솔루션 */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-primary/90 backdrop-blur-md rounded-[48px] border border-white/10 p-12 flex flex-col gap-10 hover:shadow-2xl hover:shadow-primary/20 transition-all flex-1"
          >
            <div className="flex justify-between items-start">
              <div className="bg-white/10 p-5 rounded-3xl border border-white/20">
                <Building2 size={40} className="text-white" />
              </div>
              <span className="font-mono text-accent text-xs font-black uppercase tracking-widest bg-dark px-4 py-2 rounded-full">Track 1: Municipal</span>
            </div>

            <div className="flex-1">
              <h3 className="text-4xl font-bold mb-6 text-white">지자체 솔루션</h3>
              <p className="text-white/80 mb-10 leading-relaxed text-lg">지형적 한계로 방치된 해양 폐기물과 매립 한계에 달한 지자체 슬러지를 결합하여 도시 자산으로 재탄생시킵니다.</p>
              
              <ul className="space-y-6">
                {[
                  { label: "Target", value: "지자체 환경국, 정수장, 해양 수산 관련 단체" },
                  { label: "Material", value: "정수 오니 + 굴 패각 + 폐유리" },
                  { label: "Method", value: "거점형 대형 플랜트 — 고품질 범용 자재 대량 생산" },
                  { label: "Outcome", value: "지자체 로고 마킹 보도블럭, 해양 경관재" },
                ].map((item, idx) => (
                  <li key={idx} className="flex flex-col gap-1 border-b border-white/10 pb-4">
                    <span className="text-[10px] uppercase font-black text-accent tracking-widest mb-1">{item.label}</span>
                    <span className="font-bold text-xl text-white">{item.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-dark/40 p-8 rounded-3xl border-l-8 border-accent">
              <span className="text-xs uppercase font-black text-accent mb-2 block tracking-widest">Core ESG Value</span>
              <p className="font-bold text-xl text-white">지역 생태계 기반 순환경제 시스템 구축</p>
            </div>
          </motion.div>

          {/* Track 2: 산업체 솔루션 */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-dark rounded-[48px] border-2 border-accent/30 p-12 flex flex-col gap-10 hover:shadow-2xl hover:shadow-accent/20 transition-all flex-1 group"
          >
            <div className="flex justify-between items-start">
              <div className="bg-accent/10 p-5 rounded-3xl border border-accent/20">
                <Container size={40} className="text-accent" />
              </div>
              <span className="font-mono text-accent text-xs font-black uppercase tracking-widest border border-accent/30 px-4 py-2 rounded-full">Track 2: Industrial</span>
            </div>

            <div className="flex-1">
              <h3 className="text-4xl font-bold mb-6 text-white group-hover:text-accent transition-colors">산업체 솔루션</h3>
              <p className="text-white/60 mb-10 leading-relaxed text-lg">반도체 및 화학 폐기물을 현장(On-site)에서 로봇 설비로 즉각 처리하여 탄소 발생과 운반 리스크를 제거합니다.</p>
              
              <ul className="space-y-6">
                {[
                  { label: "Target", value: "반도체·디스플레이 대기업, 화학 제조 산업군" },
                  { label: "Material", value: "제조 공정 무기성 오니 (전구체 찌꺼기 등)" },
                  { label: "Method", value: "이동식 Eco-Box — 무인 자동화 현장 처리" },
                  { label: "Outcome", value: "ZWT 인증용 로고 마킹 자산화 블록" },
                ].map((item, idx) => (
                  <li key={idx} className="flex flex-col gap-1 border-b border-white/5 pb-4">
                    <span className="text-[10px] uppercase font-black text-accent tracking-widest mb-1">{item.label}</span>
                    <span className="font-bold text-xl text-white">{item.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-accent/10 p-8 rounded-3xl border-l-8 border-accent">
              <span className="text-xs uppercase font-black text-accent mb-2 block tracking-widest">Core ESG Value</span>
              <p className="font-bold text-xl text-white">ZWT(Zero Waste to Landfill) 즉각 인계</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
