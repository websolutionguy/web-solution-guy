import React, { useState, useEffect } from "react";

interface NavbarProps {
  onStartProject: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onStartProject }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMenuOpen]);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Stack", href: "#stack" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "py-4 glass border-b border-white/10 shadow-2xl"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a
            href="#home"
            className="text-xl md:text-2xl font-black tracking-tighter flex items-center gap-2 z-[60]"
            onClick={closeMenu}
          >
            <span className="w-8 h-8 md:w-10 md:h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-base md:text-xl">
              W
            </span>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
              WebSolutionGuy
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={onStartProject}
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full text-sm font-semibold transition-all hover:scale-105 active:scale-95"
            >
              Start a Project
            </button>
          </div>

          {/* Mobile Menu Toggle Button */}
          <button
            className="md:hidden text-2xl text-white focus:outline-none z-[60] w-10 h-10 flex items-center justify-center glass rounded-xl border border-white/10"
            onClick={toggleMenu}
            aria-label="Toggle Menu"
          >
            <i className="fa-solid fa-bars-staggered"></i>
          </button>
        </div>
      </nav>

      {/* Sidebar Drawer Implementation */}
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[70] transition-opacity duration-300 md:hidden ${
          isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        onClick={closeMenu}
      ></div>

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[300px] sm:w-[350px] bg-slate-950/95 backdrop-blur-2xl z-[80] shadow-2xl border-l border-white/10 transform transition-transform duration-500 ease-in-out md:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-12">
            <span className="text-xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
              Navigation
            </span>
            <button
              onClick={closeMenu}
              className="w-10 h-10 flex items-center justify-center rounded-xl glass border border-white/10 text-white"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>

          {/* Links */}
          <div className="flex flex-col gap-6">
            {navLinks.map((link, idx) => (
              <a
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className={`text-2xl font-bold text-slate-300 hover:text-indigo-400 transition-all flex items-center justify-between group ${
                  isMenuOpen
                    ? "translate-x-0 opacity-100"
                    : "translate-x-8 opacity-0"
                }`}
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                {link.name}
                <i className="fa-solid fa-chevron-right text-xs opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all"></i>
              </a>
            ))}
          </div>

          {/* Action Button */}
          <div
            className={`mt-auto pt-8 border-t border-white/5 space-y-8 ${
              isMenuOpen
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
            style={{ transitionDelay: "300ms" }}
          >
            <button
              onClick={() => {
                closeMenu();
                onStartProject();
              }}
              className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold shadow-xl shadow-indigo-600/20 active:scale-95 transition-all flex items-center justify-center gap-3"
            >
              <i className="fa-solid fa-rocket"></i>
              Start a Project
            </button>

            {/* Socials */}
            <div className="flex justify-between items-center px-2">
              {["linkedin", "github", "twitter", "figma"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-xl text-slate-500 hover:text-white transition-colors"
                  aria-label={social}
                >
                  <i className={`fa-brands fa-${social}`}></i>
                </a>
              ))}
            </div>

            <p className="text-[10px] text-slate-600 font-bold uppercase tracking-[0.2em] text-center">
              WebSolutionGuy.com
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
