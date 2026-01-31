import React from 'react';
import { ArrowRight, ShieldCheck, TrendingUp, BarChart3, FileText, Zap } from 'lucide-react';
import { ViewTab } from '../types';

interface LandingPageProps {
  onStart: (initialTab?: ViewTab) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart }) => {
  return (
    <div className="bg-anthro-bg min-h-screen selection:bg-primary/30">
      {/* Navigation */}
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative group cursor-pointer" onClick={() => window.location.reload()}>
            <div className="absolute -inset-1 bg-primary/20 rounded-full blur group-hover:bg-primary/30 transition duration-300"></div>
            <div className="relative w-10 h-10 bg-anthro-text rounded-full flex items-center justify-center text-primary shadow-lg border border-primary/20">
              <ShieldCheck size={22} strokeWidth={2.5} />
            </div>
          </div>
          <span className="serif-heading text-2xl font-bold tracking-tight text-anthro-text">
            ROSI
          </span>
        </div>
        <div className="flex items-center gap-8">
          <button
            onClick={() => onStart('calculator')}
            className="text-sm font-medium text-anthro-muted hover:text-anthro-text transition-colors"
          >
            Calculator
          </button>
          <button
            onClick={() => onStart('help')}
            className="text-sm font-medium text-anthro-muted hover:text-anthro-text transition-colors"
          >
            Methodology
          </button>
          <button
            onClick={() => onStart('calculator')}
            className="bg-anthro-text text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-black transition-all shadow-md active:scale-95"
          >
            Launch Calculator
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 pt-24 pb-32 text-center fade-in">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary-dark text-xs font-bold uppercase tracking-widest mb-8">
          <Zap size={14} />
          Enterprise Financial Intelligence
        </div>
        <h1 className="serif-heading text-6xl md:text-8xl font-medium tracking-tight leading-[1.05] text-anthro-text mb-8 italic">
          Quantify the <span className="text-primary">Value</span> of Security.
        </h1>
        <p className="text-xl md:text-2xl text-anthro-muted max-w-2xl mx-auto leading-relaxed mb-12 font-light text-balance">
          Bridge the gap between technical risk and financial reality. Our ROSI platform empowers
          CISOs to justify investments with data-driven ROI modeling.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => onStart('calculator')}
            className="w-full sm:w-auto bg-primary text-white px-10 py-5 rounded-full text-lg font-bold hover:bg-primary-dark transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2 group"
          >
            Start Modeling
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => onStart('help')}
            className="w-full sm:w-auto px-10 py-5 rounded-full text-lg font-semibold text-anthro-muted hover:text-anthro-text transition-all border border-anthro-border bg-white shadow-sm"
          >
            View Methodology
          </button>
        </div>
      </section>

      {/* Trust Marks */}
      <section className="bg-anthro-card border-y border-anthro-border py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-balance">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <TrendingUp size={24} />
              </div>
              <h3 className="serif-heading text-2xl font-bold">Standardized ROI</h3>
              <p className="text-anthro-muted leading-relaxed">
                Built on industry-standard ALE and SLE formulas, translating risk into the language
                of the Board and CFO.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <FileText size={24} />
              </div>
              <h3 className="serif-heading text-2xl font-bold">Executive Reporting</h3>
              <p className="text-anthro-muted leading-relaxed">
                Instantly generate professional, financial reports designed for security leadership
                presentations and budgetary reviews.
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                <BarChart3 size={24} />
              </div>
              <h3 className="serif-heading text-2xl font-bold">Scenario Modeling</h3>
              <p className="text-anthro-muted leading-relaxed">
                Compare up to 5 investment strategies side-by-side to find the most cost-effective
                risk reduction for your organization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="py-20 text-center text-anthro-muted">
        <p className="text-sm">© 2026 ROSI Analytics. Empowering the Strategic CISO.</p>
      </footer>
    </div>
  );
};

export default LandingPage;
