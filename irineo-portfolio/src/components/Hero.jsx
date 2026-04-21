import { motion } from 'framer-motion';

export default function Hero(){
    return (
    <section className="px-6 max-w-5xl mx-auto pt-32 pb-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Academic Context */}
        <div className="flex items-center gap-3 mb-8">
          <span className="text-zinc-500 font-mono text-[15px] uppercase tracking-[0.3em]">
            UTN FRLP · Systems Engineering · 5th Year
          </span>
          <div className="h-px w-8 bg-zinc-800"></div>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tighter leading-[1.1] mb-8">
          Building software <br />
          <span className="text-zinc-600">for performance and scale.</span>
        </h1>

        <p className="text-zinc-400 text-lg md:text-xl max-w-2xl leading-relaxed mb-10">
          Student focused on developing and implementing efficient logic where every line of code serves a purpose. By applying a performance-first mindset, I ensure that the software I build is not just functional, but inherently scalable and maintainable. I am currently seeking to solve real-world enterprise challenges by combining my background in software quality with a commitment to refining logic through shared intelligence.
        </p>

        <div className="flex gap-8 items-center">
          <a href="#engineering" className="text-white text-sm font-bold border-b border-white pb-1 hover:text-zinc-400 hover:border-zinc-400 transition-all">
            Engineering Projects
          </a>
          <a href="#research" className="text-zinc-500 text-sm font-bold hover:text-white transition-all">
            Technical Research
          </a>
        </div>
      </motion.div>
    </section>
  )
}