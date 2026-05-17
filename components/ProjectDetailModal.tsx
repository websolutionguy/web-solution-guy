
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({ project, isOpen, onClose }) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-8 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/90 backdrop-blur-md"
            onClick={onClose}
          ></motion.div>

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-5xl glass rounded-[2.5rem] border-white/10 shadow-2xl overflow-hidden bg-slate-900/40"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-20 w-12 h-12 flex items-center justify-center rounded-full bg-slate-950/50 backdrop-blur-md text-white border border-white/10 hover:bg-indigo-600 transition-all shadow-lg"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>

            <div className="flex flex-col lg:flex-row h-full">
              {/* Project Image Gallery/Hero */}
              <div className="lg:w-3/5 relative h-[300px] lg:h-auto overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent lg:hidden"></div>
              </div>

              {/* Project Info */}
              <div className="lg:w-2/5 p-8 lg:p-12 flex flex-col max-h-[70vh] lg:max-h-none overflow-y-auto custom-scrollbar">
                <div className="mb-8">
                  <span className="text-xs font-bold text-indigo-400 uppercase tracking-[0.2em] mb-3 block">
                    {project.category}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
                    {project.title}
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold text-slate-300 uppercase tracking-widest">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-6 text-slate-400 leading-relaxed mb-10">
                  <p className="text-lg text-slate-300 italic">"Delivering complex requirements with scalable architecture."</p>
                  <p>{project.description}</p>
                  <p>
                    This project highlights core competencies in <span className="text-white font-semibold">WebSolutionGuy's</span> stack, focusing on performance optimization, user experience design, and robust backend integration.
                  </p>
                  
                  <div className="pt-6 border-t border-white/5">
                    <h4 className="text-white font-bold mb-3 uppercase text-xs tracking-widest">Core Technical Focus</h4>
                    <ul className="grid grid-cols-2 gap-2 text-sm">
                      <li className="flex items-center gap-2"><i className="fa-solid fa-check text-indigo-500 text-[10px]"></i> API Integration</li>
                      <li className="flex items-center gap-2"><i className="fa-solid fa-check text-indigo-500 text-[10px]"></i> Responsive UI</li>
                      <li className="flex items-center gap-2"><i className="fa-solid fa-check text-indigo-500 text-[10px]"></i> State Management</li>
                      <li className="flex items-center gap-2"><i className="fa-solid fa-check text-indigo-500 text-[10px]"></i> DB Optimization</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-auto pt-6 flex flex-col sm:flex-row gap-4">
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold transition-all text-center flex items-center justify-center gap-3 shadow-lg shadow-indigo-600/20 active:scale-[0.98]"
                  >
                    <i className="fa-solid fa-external-link"></i>
                    Visit Live Project
                  </a>
                  <button
                    onClick={onClose}
                    className="flex-1 py-4 glass hover:bg-white/10 text-white rounded-2xl font-bold transition-all active:scale-[0.98]"
                  >
                    Return to Gallery
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProjectDetailModal;
