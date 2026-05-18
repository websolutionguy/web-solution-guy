import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import AiAssistant from "./components/AiAssistant";
import ProjectModal from "./components/ProjectModal";

import "./App.css";

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="min-h-screen relative selection:bg-indigo-500/30">
      <Navbar onStartProject={openModal} />

      <main>
        <Hero />

        {/* About Teaser */}
        <section id="about" className="py-24 bg-slate-900/20 overflow-hidden">
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto text-center"
            >
              <h2 className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-6">
                About the Architect
              </h2>
              <p className="text-3xl md:text-4xl font-bold text-white leading-tight mb-12">
                Merging the reliability of enterprise PHP with the agility of
                modern React ecosystems to deliver world-class digital products.
              </p>
              <div className="grid sm:grid-cols-3 gap-8">
                <div>
                  <p className="text-4xl font-black text-white mb-1">8+</p>
                  <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">
                    Years Experience
                  </p>
                </div>
                <div>
                  <p className="text-4xl font-black text-white mb-1">50+</p>
                  <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">
                    Projects Shipped
                  </p>
                </div>
                <div>
                  <p className="text-4xl font-black text-white mb-1">100%</p>
                  <p className="text-sm text-slate-500 font-bold uppercase tracking-widest">
                    Client Success
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <TechStack />
        <Projects />

        {/* Call to Action before contact */}
        <section className="py-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-indigo-600/10 pointer-events-none"></div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-7xl mx-auto px-6 text-center"
          >
            <h3 className="text-3xl md:text-5xl font-bold text-white mb-8">
              Ready to build something{" "}
              <span className="gradient-text">extraordinary</span>?
            </h3>
            <button
              onClick={openModal}
              className="px-10 py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold text-lg shadow-2xl shadow-indigo-600/20 transition-all hover:-translate-y-1 active:scale-95"
            >
              Start Your Project Now
            </button>
          </motion.div>
        </section>

        <Contact />
      </main>

      <footer className="py-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-sm font-black">
              W
            </div>
            <span className="text-white font-bold">WebSolutionGuy</span>
          </div>
          <p className="text-slate-500 text-sm">
           
          </p>
          <div className="flex items-center gap-6">
             © {new Date().getFullYear()} WebSolutionGuy. All rights reserved.
            {/* <a
              href="#"
              className="text-xs font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-widest"
            >
              Terms
            </a>
            <a
              href="#"
              className="text-xs font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-widest"
            >
              Privacy
            </a> */}
          </div>
        </div>
      </footer>

      {/* Interactive AI Sidekick */}
      {/* <AiAssistant /> */}

      {/* Project Inquiry Modal */}
      <ProjectModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
};

export default App;
