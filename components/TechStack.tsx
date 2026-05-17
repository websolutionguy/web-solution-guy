
import React from 'react';
import { motion } from 'framer-motion';
import { TECH_STACK } from '../constants';

const TechStack: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <section id="stack" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-3">Capabilities</h2>
          <h3 className="text-4xl font-extrabold text-white">Technical Arsenal</h3>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-9 gap-4"
        >
          {TECH_STACK.map((tech) => (
            <motion.div 
              key={tech.name}
              variants={itemVariants}
              whileHover={{ y: -5, backgroundColor: "rgba(99, 102, 241, 0.1)" }}
              className="group p-6 glass rounded-2xl flex flex-col items-center justify-center gap-4 hover:border-indigo-500/50 transition-all cursor-default"
            >
              <i className={`${tech.icon} ${tech.color} text-4xl group-hover:scale-110 transition-transform`}></i>
              <span className="text-xs font-bold text-slate-400 group-hover:text-white uppercase tracking-tighter">{tech.name}</span>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-16 grid md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-8 glass rounded-3xl border-l-4 border-indigo-500"
            >
                <h4 className="text-xl font-bold mb-4 text-white flex items-center gap-3">
                    <i className="fa-solid fa-server text-indigo-500"></i>
                    Backend Mastery
                </h4>
                <p className="text-slate-400 leading-relaxed">
                    Extensive experience in PHP and Laravel ecosystem. Designing complex database schemas with MySQL, implementing robust authentication, and building RESTful APIs that serve thousands of requests.
                </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="p-8 glass rounded-3xl border-l-4 border-cyan-500"
            >
                <h4 className="text-xl font-bold mb-4 text-white flex items-center gap-3">
                    <i className="fa-solid fa-layer-group text-cyan-500"></i>
                    Modern Frontend
                </h4>
                <p className="text-slate-400 leading-relaxed">
                    Crafting highly responsive user interfaces using React and Next.js. Leveraging TypeScript for type-safety and Tailwind CSS for rapid, scalable UI development and design-to-code precision.
                </p>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;
