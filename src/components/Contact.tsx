import { motion } from "motion/react";
import { Mail, MapPin, Building2, User, Phone, MessageSquare, Send, ArrowRight } from "lucide-react";

export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-base">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-[1fr_1.5fr] gap-20">
          <div>
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-primary font-mono font-bold uppercase tracking-[0.4em] text-sm"
            >
              Get in Touch
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl mt-4 font-display"
            >
              폐기물 자원화 상담은, <br />
              넥싸이클로 바로 상담하세요
            </motion.h2>

            <div className="mt-12 space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0"><Mail size={20} /></div>
                <div>
                  <h4 className="font-bold text-dark/40 text-[10px] uppercase tracking-widest mb-1">Email</h4>
                  <p className="font-bold text-dark">contact@nexcyclero.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0"><MapPin size={20} /></div>
                <div>
                  <h4 className="font-bold text-dark/40 text-[10px] uppercase tracking-widest mb-1">Company Address</h4>
                  <p className="font-bold text-dark text-sm">본사: 서울특별시 [주소 플레이스홀더] <br /> 연구소: [연구소 플레이스홀더]</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center text-primary shrink-0"><Building2 size={20} /></div>
                <div>
                  <h4 className="font-bold text-dark/40 text-[10px] uppercase tracking-widest mb-1">Business Info</h4>
                  <p className="font-bold text-dark text-sm">사업자등록번호: [플레이스홀더]</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white p-10 md:p-12 rounded-[40px] shadow-2xl border border-dark/5"
          >
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-dark/40 flex items-center gap-2"><User size={12} /> 성함</label>
                  <input type="text" className="w-full bg-base/50 border-b border-dark/10 p-3 focus:outline-none focus:border-accent transition-colors" placeholder="홍길동" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-dark/40 flex items-center gap-2"><Building2 size={12} /> 소속 (기관/기업명)</label>
                  <input type="text" className="w-full bg-base/50 border-b border-dark/10 p-3 focus:outline-none focus:border-accent transition-colors" placeholder="(주)넥싸이클로" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-dark/40 flex items-center gap-2"><Phone size={12} /> 연락처</label>
                  <input type="tel" className="w-full bg-base/50 border-b border-dark/10 p-3 focus:outline-none focus:border-accent transition-colors" placeholder="010-0000-0000" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-dark/40 flex items-center gap-2"><MessageSquare size={12} /> 문의 유형</label>
                  <div className="flex gap-4">
                     <div className="relative flex-1">
                        <input type="radio" id="type1" name="type" className="hidden" defaultChecked />
                        <label htmlFor="type1" className="block text-center border border-dark/10 py-3 rounded-xl cursor-pointer text-xs font-bold transition-all">솔루션 도입 협의</label>
                     </div>
                     <div className="relative flex-1">
                        <input type="radio" id="type2" name="type" className="hidden" />
                        <label htmlFor="type2" className="block text-center border border-dark/10 py-3 rounded-xl cursor-pointer text-xs font-bold transition-all">파트너십 제안</label>
                     </div>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase tracking-widest text-dark/40 flex items-center gap-2"><Send size={12} /> 문의 내용</label>
                 <textarea className="w-full bg-base/50 border border-dark/10 p-4 rounded-2xl focus:outline-none focus:border-accent transition-colors h-32 resize-none" placeholder="내용을 입력해 주세요."></textarea>
              </div>

              <button className="w-full bg-accent hover:bg-accent/90 text-dark font-black uppercase tracking-[0.2em] py-5 rounded-2xl shadow-xl shadow-accent/20 transition-all flex items-center justify-center gap-2">
                문의하기 <ArrowRight size={20} />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
