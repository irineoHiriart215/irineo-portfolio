import { motion } from 'framer-motion';

export default function Hero(){
    return (
    <section className="px-6 md:px-8 max-w-5xl mx-auto pt-32 pb-32">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: "easeOut" }}
      >
        <div className="flex items-center gap-4 mb-12">
          <span className="text-zinc-400 font-medium text-sm uppercase tracking-widest">
            UTN FRLP · Systems Engineering · 5th Year
          </span>
          <div className="h-px flex-1 bg-gradient-to-r from-zinc-700/50 to-transparent"></div>
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-[-0.02em] leading-[1.05] mb-10">
          Building software <br />
          <span className="font-normal text-zinc-200">for performance and scale.</span>
        </h1>

        <p className="text-zinc-400 text-lg md:text-xl max-w-2xl leading-8 mb-12 font-light">
          Student focused on developing and implementing efficient logic where every line of code serves a purpose. By applying a performance-first mindset, I ensure that the software I build is not just functional, but inherently scalable and maintainable. I am currently seeking to solve real-world enterprise challenges by combining my background in software quality with a commitment to refining logic through shared intelligence.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start sm:items-center">
          <a 
            href="#engineering" 
            className="group relative inline-block text-sm font-medium text-white border-b border-transparent pb-2 hover:border-white hover:text-white/90 transition-all duration-300 after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-gradient-to-r after:from-white after:to-transparent after:transition-all after:duration-300 hover:after:w-full"
          >
            Projects
          </a>
          <a 
            href="#research" 
            className="text-zinc-500 text-sm font-medium hover:text-zinc-300 transition-colors duration-300"
          >
            Technical Research
          </a>
        </div>
      </motion.div>
    </section>
  )
}