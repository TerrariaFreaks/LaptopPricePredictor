import { Laptop, Github, Mail, Info, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 mt-16">
      <div className="max-w-2xl mx-auto px-4 py-10">

        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">

        
          <div className="sm:col-span-1">
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center shadow shadow-indigo-900">
                <Laptop size={14} className="text-white" />
              </div>
              <span className="text-sm font-bold text-white">LaptopPricer</span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              An ML-powered tool that estimates laptop prices based on hardware specs. Built as a machine learning project.
            </p>
          </div>

        
          <div>
            <div className="flex items-center gap-1.5 mb-3">
              <Info size={12} className="text-indigo-400" />
              <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">About</span>
            </div>
            <ul className="flex flex-col gap-2">
              {[
                { label: "What is this?", desc: "A price prediction tool trained on 1,300+ laptop listings." },
                { label: "How it works", desc: "Input specs → model predicts the estimated market price." },
                { label: "Dataset", desc: "Trained on real-world laptop data across 19 brands." },
              ].map(item => (
                <li key={item.label}>
                  <p className="text-xs font-semibold text-slate-300">{item.label}</p>
                  <p className="text-xs text-slate-500">{item.desc}</p>
                </li>
              ))}
            </ul>
          </div>

        
          <div>
            <div className="flex items-center gap-1.5 mb-3">
              <Mail size={12} className="text-indigo-400" />
              <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Contact</span>
            </div>
            <ul className="flex flex-col gap-3">
              <li>
                <a
                  href="mailto:hello@laptoppricer.dev"
                  className="flex items-center gap-2 text-xs text-slate-400 hover:text-indigo-400 transition-colors duration-150"
                >
                  <Mail size={13} />
                  hello@laptoppricer.dev
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/your-username/laptop-price-predictor"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs text-slate-400 hover:text-indigo-400 transition-colors duration-150"
                >
                  <Github size={13} />
                  Source Code
                  <ExternalLink size={10} className="text-slate-600" />
                </a>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-1.5">
              <Github size={12} className="text-indigo-400" />
              <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">GitHub</span>
            </div>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              Star the repo if you found this useful. PRs and issues welcome.
            </p>
            <a
              href="https://github.com/your-username/laptop-price-predictor"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 mt-2 text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition-colors duration-150"
            >
              View on GitHub <ExternalLink size={10} />
            </a>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-slate-600">
            © {new Date().getFullYear()} LaptopPricer · ML Project
          </p>
          <p className="text-xs text-slate-700">
            Predictions are estimates only · not financial advice
          </p>
        </div>

      </div>
    </footer>
  );
}