import { motion } from "motion/react";
import { Thermometer, Shovel, Cog, Hammer, ShieldCheck, Box, Container, ArrowRight } from "lucide-react";
import { Counter } from "./Counter";

export const Technology = () => {
  const steps = [
    { icon: Shovel, title: "1단계", desc: "원료 전처리", detail: "오니 농축 및 이물질 선별" },
    { icon: cog => cog, title: "2단계", desc: "배합", detail: "황금비율 오니+패각+유리" },
    { icon: Thermometer, title: "3단계", desc: "180℃ 수열합성", detail: "핵심 화학 반응 공정" },
    { icon: Hammer, title: "4단계", desc: "유압프레스 성형", detail: "40톤 고압 정밀 성형" },
    { icon: ShieldCheck, title: "5단계", desc: "양생·완성", detail: "고강도 에코블럭 탄생" },
  ];

  const specs = [
    { title: "수열합성 반응온도", val: "180℃", desc: "1,000℃ 고온 소성 대비 탄소 배출 82% 절감" },
    { title: "KS F 4419 기준 목표 강도", val: "28 MPa+", desc: "일반 보도블럭을 상회하는 토목용 고강도 설계" },
    { title: "유해물질 봉인", val: "C-S-H 결정", desc: "나노 단위 결정격자 구조 내 중금속 완전 봉쇄" },
    { title: "시멘트 제로 추구", val: "Min. Binder", desc: "시멘트 사용량을 극한으로 제한한 탄소 저감 설계" },
  ];

  return (
    <section id="technology" className="py-24 bg-base overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20 text-center">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-primary font-mono font-bold uppercase tracking-[0.4em] text-sm"
          >
            Engineering Excellence
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl mt-4 font-display"
          >
            기술 & 공정
          </motion.h2>
        </div>

        {/* 5-Step Process */}
        <div className="relative mb-32 pt-20 px-4">
          <div className="absolute top-[4.5rem] left-0 w-full h-1 bg-primary/10 hidden lg:block" />
          
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-12 lg:gap-4">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative flex flex-col items-center text-center group cursor-help"
              >
                  {/* Tooltip */}
                  <div className="tech-tooltip">
                    <p className="text-xs font-bold leading-relaxed">{step.detail}</p>
                  </div>

                 <div className="w-24 h-24 bg-primary text-white rounded-[2rem] flex items-center justify-center shadow-xl border-4 border-white mb-8 z-10 transition-all group-hover:bg-accent group-hover:scale-110">
                   {i === 1 ? <Cog size={40} /> : <step.icon size={40} />}
                 </div>
                 
                 <div className="flex flex-col items-center">
                    <span className="font-mono text-xs font-black text-primary uppercase tracking-widest bg-primary/5 px-3 py-1 rounded-full mb-3 group-hover:bg-accent/10 group-hover:text-accent transition-colors">{step.title}</span>
                    <h4 className="text-2xl font-bold text-dark group-hover:text-accent transition-colors">{step.desc}</h4>
                 </div>

                 {/* Directional Arrow for web */}
                 {i < steps.length - 1 && (
                   <div className="absolute top-[4.5rem] left-full -translate-x-1/2 hidden lg:block z-20">
                      <ArrowRight className="text-accent" size={24} />
                   </div>
                 )}
              </motion.div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-20 items-center">
          <div className="grid md:grid-cols-2 gap-6">
            {specs.map((spec, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-3xl border border-dark/5 shadow-sm hover:shadow-md transition-shadow"
              >
                <h5 className="text-xs uppercase font-black text-dark/40 tracking-widest mb-3">{spec.title}</h5>
                <div className="text-3xl font-display font-black text-primary mb-2 tracking-tighter">
                  {/^[0-9]/.test(spec.val) ? (
                    <>
                      <Counter value={parseInt(spec.val)} />
                      {spec.val.replace(/[0-9]/g, '')}
                    </>
                  ) : (
                    spec.val
                  )}
                </div>
                <p className="text-dark/60 text-sm leading-relaxed">{spec.desc}</p>
              </motion.div>
            ))}
            
            {/* Patents */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="md:col-span-2 bg-dark p-8 rounded-3xl text-white flex flex-col md:flex-row justify-between items-center gap-6"
            >
              <div>
                 <h5 className="text-accent font-mono font-bold text-xs uppercase tracking-[0.2em] mb-2">Intellectual Property</h5>
                 <p className="font-bold text-lg">무소성 에코세라믹 필터 및 블록생산 공정 특허 출원 완료 (2건)</p>
              </div>
              <div className="px-6 py-3 border border-white/20 rounded-full font-mono text-[10px] uppercase font-black tracking-widest opacity-60">
                Detailed Spec Protected
              </div>
            </motion.div>
          </div>

          {/* Plant SVG Simulation */}
          <div className="relative">
             <div className="aspect-square bg-white rounded-[40px] shadow-2xl border border-dark/5 p-10 flex flex-col justify-center gap-8 group">
                <div className="flex flex-col items-center gap-2">
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: 'linear' }} className="text-primary opacity-20"><Cog size={48} /></motion.div>
                  <h6 className="font-mono text-[10px] font-black text-dark/40 uppercase tracking-widest">Facility Layout</h6>
                </div>

                <div className="space-y-6">
                  {/* Reactor */}
                  <div className="flex items-center gap-6 p-4 rounded-2xl bg-base border border-dark/5 hover:bg-white transition-colors">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0"><Container size={24} /></div>
                    <div>
                      <span className="block font-bold text-dark leading-tight">수열반응기</span>
                      <span className="text-[10px] text-dark/40 uppercase font-mono">180℃ Hydrothermal Tank</span>
                    </div>
                  </div>
                  {/* Press */}
                  <div className="flex items-center gap-6 p-4 rounded-2xl bg-base border border-dark/5 hover:bg-white transition-colors">
                    <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary shrink-0"><Hammer size={24} /></div>
                    <div>
                      <span className="block font-bold text-dark leading-tight">유압프레스</span>
                      <span className="text-[10px] text-dark/40 uppercase font-mono">40-Ton Hydraulic System</span>
                    </div>
                  </div>
                  {/* Eco-Box */}
                  <div className="flex items-center gap-6 p-4 rounded-2xl bg-accent/5 border border-accent/20 hover:bg-white transition-colors">
                    <div className="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center text-accent shrink-0"><Box size={24} /></div>
                    <div>
                      <span className="block font-bold text-dark leading-tight">Eco-Box</span>
                    </div>
                  </div>
                </div>
             </div>
             {/* Badge */}
             <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary rounded-full flex flex-col items-center justify-center text-white border-8 border-base shadow-xl">
               <span className="text-xs font-mono font-bold">KCL</span>
               <span className="text-[8px] uppercase tracking-widest opacity-60">In-Process</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
