import React, { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

const Contact: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error" | null;
    message: string;
  }>({ type: null, message: "" });

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: null, message: "" });

    const form = e.currentTarget;

    try {
      const result = await emailjs.sendForm(
        "service_0zhsx8z",
        "template_q3xjddh",
        form,
        "2TsSUp404gaCVXFTp"
      );

      if (result.text === "OK") {
        setStatus({
          type: "success",
          message: "Message sent successfully! I will get back to you soon.",
        });
        form.reset();
      }
    } catch (error) {
      console.error("EmailJS Error:", error);
      setStatus({
        type: "error",
        message:
          "Something went wrong. Please try emailing hello@websolutionguy.com directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-sm font-bold text-indigo-500 uppercase tracking-widest mb-3">
              Get in touch
            </h2>
            <h3 className="text-4xl font-extrabold text-white mb-6">
              Let's start a project together
            </h3>
            <p className="text-xl text-slate-400 leading-relaxed mb-10">
              Ready to take your business to the next level? I'm available for
              freelance projects and technical consulting.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-2xl text-indigo-400">
                  <i className="fa-solid fa-envelope"></i>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                    Email Me
                  </p>
                  <p className="text-lg font-semibold text-white">
                    websolutionguy@gmail.com
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-14 h-14 glass rounded-2xl flex items-center justify-center text-2xl text-emerald-400">
                  <i className="fa-solid fa-location-dot"></i>
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                    Location
                  </p>
                  <p className="text-lg font-semibold text-white">
                    Remote / Worldwide
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex gap-4">
              {["linkedin", "github", "facebook", "youtube"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-12 h-12 glass rounded-xl flex items-center justify-center hover:bg-white/10 transition-all hover:-translate-y-1"
                >
                  <i
                    className={`fa-brands fa-${social} text-xl text-slate-400 hover:text-white transition-colors`}
                  ></i>
                </a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass p-8 rounded-[2rem] border-white/5 relative"
          >
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">
                    Full Name
                  </label>
                  <input
                    name="user_name"
                    required
                    type="text"
                    placeholder="John Doe"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">
                    Email Address
                  </label>
                  <input
                    name="user_email"
                    required
                    type="email"
                    placeholder="john@example.com"
                    className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">
                  Subject
                </label>
                <select
                  name="subject"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors appearance-none"
                >
                  <option className="bg-slate-900" value="New Project Inquiry">
                    New Project Inquiry
                  </option>
                  <option className="bg-slate-900" value="Technical Consulting">
                    Technical Consulting
                  </option>
                  <option className="bg-slate-900" value="Collaboration">
                    Collaboration
                  </option>
                  <option className="bg-slate-900" value="Other">
                    Other
                  </option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest px-1">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-indigo-500 transition-colors resize-none"
                ></textarea>
              </div>

              {status.type && (
                <div
                  className={`p-4 rounded-xl text-sm font-medium ${
                    status.type === "success"
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      : "bg-red-500/10 text-red-400 border border-red-500/20"
                  }`}
                >
                  {status.message}
                </div>
              )}

              <button
                disabled={isSubmitting}
                className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-bold transition-all hover:shadow-lg hover:shadow-indigo-600/20 active:scale-95 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <i className="fa-solid fa-circle-notch animate-spin"></i>{" "}
                    Sending...
                  </>
                ) : (
                  "Send Message"
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
