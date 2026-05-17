
import React from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decorative Elements */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="absolute top-1/4 -left-20 w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none"
      ></motion.div>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.5 }}
        className="absolute bottom-1/4 -right-20 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] pointer-events-none"
      ></motion.div>

      <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
        <div className="max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
            Available for new projects
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6"
          >
            Architecting <span className="gradient-text">Web Solutions</span> that Scale.
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-xl text-slate-400 mb-10 leading-relaxed max-w-2xl"
          >
            I'm a Full Stack Web Developer specializing in building robust, performant, and beautiful digital experiences using Laravel, React, and cutting-edge technologies.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a 
              href="#projects" 
              className="px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-all group"
            >
              View My Work
              <i className="fa-solid fa-arrow-right group-hover:translate-x-1 transition-transform"></i>
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 glass hover:bg-white/10 text-white rounded-xl font-bold flex items-center justify-center transition-all"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
        animate={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
        className="hidden lg:block absolute right-[-5%] top-1/2 -translate-y-1/2 w-[40%] aspect-square"
      >
        <div className="relative w-full h-full">
            <div className="absolute inset-0 border-2 border-white/5 rounded-3xl rotate-6 animate-[spin_20s_linear_infinite]"></div>
            <div className="absolute inset-0 border-2 border-indigo-500/20 rounded-3xl -rotate-12 animate-[spin_15s_linear_infinite_reverse]"></div>
            <div className="absolute inset-8 glass rounded-2xl flex flex-col p-6 shadow-2xl border-white/10">
                <div className="flex gap-2 mb-6">
                    <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="space-y-3 font-mono text-sm">
                    <div className="text-indigo-400">class <span className="text-white">WebSolutionGuy</span> &#123;</div>
                    <div className="pl-4 text-slate-500">public $skills = [</div>
                    <div className="pl-8 text-emerald-400">'Laravel', 'MySQL', 'PHP',</div>
                    <div className="pl-8 text-emerald-400">'NextJS', 'React', 'TS'</div>
                    <div className="pl-4 text-slate-500">];</div>
                    <div className="pl-4 text-white">public function <span className="text-indigo-300">buildFuture</span>() &#123;</div>
                    <div className="pl-8 text-indigo-400">return <span className="text-pink-400">"Modern Web Magic"</span>;</div>
                    <div className="pl-4 text-white">&#125;</div>
                    <div className="text-indigo-400">&#125;</div>
                </div>
            </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
