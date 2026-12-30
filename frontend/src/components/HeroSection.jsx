import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, Sparkles, Clock, CheckCircle2 } from 'lucide-react';
import { useRef } from 'react';

export default function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start']
  });

  const yText = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const yCard = useTransform(scrollYProgress, [0, 1], [0, -60]);

  return (
    <section ref={ref} className="relative min-h-[88vh] flex items-center max-w-6xl mx-auto px-6 py-20">
      <div className="grid md:grid-cols-2 gap-12 items-center w-full">
        <motion.div
          style={{ y: yText }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/25 text-gold text-xs font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CAT Exam Ready • Real-Time Shelf Availability</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl font-bold leading-tight text-parchment">
            Every Textbook at VIT,{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-amber-200 italic">
              One Click Away.
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-parchment/70 leading-relaxed max-w-xl">
            Skip the walk to the Central Library just to check if a copy is on the shelf.
            Explore course textbooks, reserve instantly, and track your borrowings seamlessly.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#catalogue"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gold text-ink font-semibold hover:bg-amber-200 transition shadow-xl shadow-gold/20"
            >
              Explore Catalogue
              <ArrowDown className="w-4 h-4" />
            </a>
            <a
              href="#dashboard"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass-card text-parchment hover:border-gold/50 transition"
            >
              My Borrowings
            </a>
          </div>
        </motion.div>

        <motion.div
          style={{ y: yCard }}
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="relative hidden md:block"
        >
          <div className="glass-card rounded-3xl p-8 shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between text-xs text-gold/80 mb-4">
              <span className="uppercase tracking-widest">CSE2003 • Live Status</span>
              <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" /> 5 Copies Ready
              </span>
            </div>
            <h3 className="font-serif text-2xl font-bold text-parchment">
              Introduction to Algorithms
            </h3>
            <p className="text-sm text-parchment/60 mt-1">Thomas H. Cormen • Floor 2, Rack A1</p>

            <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-between text-xs text-parchment/70">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-gold" /> 14-Day Loan Window
              </span>
              <span className="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                Instant Checkout
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}