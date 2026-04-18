import { motion } from "motion/react";
import { CheckCircle2, CircleDashed, Clock } from "lucide-react";

export const Roadmap = () => {
  const milestones = [
    {
      date: "2026. 04",
      title: "법인 설립 완료 ✅",
      desc: "(주)넥싸이클로 설립, 사업자등록 완료",
      status: "completed"
    },
    {
      date: "2026. 04",
      title: "특허 출원 ✅",
      desc: "무소성 에코세라믹 필터 및 블록생산 공정 특허 출원 완료",
      status: "completed"
    },
    {
      date: "2026. 06~08",
      title: "1호기 제작 (진행 중)",
      desc: "수열반응기 + 유압프레스 제작·조립",
      status: "ongoing"
    },
    {
      date: "2026. 08~10",
      title: "KCL 인증 시험",
      desc: "강도·용출 시험 시편 제작 및 KCL 공인 성적서 확보",
      status: "pending"
    },
    {
      date: "2026. 하반기",
      title: "규제 샌드박스 신청",
      desc: "환경부/KEITI 순환경제 트랙 실증 특례 신청",
      status: "pending"
    },
    {
      date: "2027~",
      title: "현장 실증·스케일업",
      desc: "PoC 완료 → Eco-Box 현장 파견 → 다거점 확대",
      status: "pending"
    }
  ];

  return (
    <section id="roadmap" className="py-24 bg-dark text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-accent font-mono font-bold uppercase tracking-[0.4em] text-sm"
          >
            Future Vision
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl mt-4 font-display"
          >
            로드맵
          </motion.h2>
        </div>

        <div className="relative mt-20">
          {/* Vertical Line */}
          <div className="absolute left-[39px] top-0 w-1 h-full bg-primary/20" />
          
          <div className="flex flex-col gap-16">
            {milestones.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex items-start gap-12 group ${item.status === 'pending' ? 'opacity-60' : 'opacity-100'}`}
              >
                {/* Visual Node */}
                <div className="relative shrink-0">
                  {item.status === 'ongoing' && (
                    <div className="timeline-pulse-ring" />
                  )}
                  
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center z-10 relative border-4 transition-all duration-500 scale-100 group-hover:scale-110 ${
                    item.status === 'completed' ? 'bg-accent border-accent text-white shadow-xl shadow-accent/20' : 
                    item.status === 'ongoing' ? 'bg-primary border-primary text-white shadow-xl shadow-primary/20' : 
                    'bg-dark border-white/10 text-white/20'
                  }`}>
                    {item.status === 'completed' ? <CheckCircle2 size={32} /> : 
                     item.status === 'ongoing' ? <CircleDashed size={32} className="animate-spin" /> : 
                     <Clock size={32} />}
                  </div>
                </div>

                {/* Info Card */}
                <div className={`flex-1 p-8 rounded-[32px] border-2 transition-all ${
                  item.status === 'ongoing' ? 'bg-white/5 border-accent shadow-2xl shadow-accent/5' : 
                  'bg-transparent border-white/5'
                }`}>
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <span className={`font-mono font-black text-xl tracking-tighter ${item.status === 'pending' ? 'text-white/20' : 'text-accent'}`}>{item.date}</span>
                    <span className={`text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${
                       item.status === 'completed' ? 'border-accent/40 text-accent' : 
                       item.status === 'ongoing' ? 'border-primary text-primary bg-primary/10' : 
                       'border-white/10 text-white/20'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                  <h3 className={`text-3xl font-bold mb-3 ${item.status === 'pending' ? 'text-white/30' : 'text-white'}`}>{item.title}</h3>
                  <p className={`text-lg leading-relaxed ${item.status === 'pending' ? 'text-white/10' : 'text-white/60'}`}>{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
