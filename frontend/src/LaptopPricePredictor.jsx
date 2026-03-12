import { useState } from "react";
import { Tag, Laptop, Monitor, Cpu, Zap, HardDrive, Weight, RotateCcw, ChevronDown, AlertCircle, Sparkles } from "lucide-react";

const DATA = {
  companies: ['Acer', 'Apple', 'Asus', 'Chuwi', 'Dell', 'Fujitsu', 'Google', 'HP', 'Huawei', 'LG', 'Lenovo', 'MSI', 'Mediacom', 'Microsoft', 'Razer', 'Samsung', 'Toshiba', 'Vero', 'Xiaomi'],
  typeNames: ['2 in 1 Convertible', 'Gaming', 'Netbook', 'Notebook', 'Ultrabook', 'Workstation'],
  cpuBrands: ['Intel Core i7', 'Intel Core i5', 'Other Intel Processor', 'Intel Core i3', 'AMD Processor'],
  gpuBrands: ['Intel', 'AMD', 'Nvidia', 'ARM'],
  os: ['Windows', 'macOS', 'Linux', 'No OS', 'Chrome OS', 'Others/No OS'],
  ram: ['2', '4', '6', '8', '12', '16', '24', '32', '64'],
  weight: ['0.8', '0.9', '1.0', '1.1', '1.2', '1.3', '1.4', '1.5', '1.6', '1.7', '1.8', '1.9', '2.0', '2.1', '2.2', '2.3', '2.4', '2.5', '3.0', '4.0'],
  touchscreen: ['0', '1'],
  ips: ['0', '1'],
  ppi: ['100', '110', '120', '130', '140', '150', '160', '170', '180', '190', '200', '210', '220', '230', '240', '250', '300', '350'],
  cpuGen: ['3', '4', '5', '6', '7', '8', 'Unknown'],
  hdd: ['0', '500', '1000', '2000'],
  ssd: ['0', '128', '256', '512', '1000', '2000'],
  gpuScore: ['0.0', '0.1', '0.2', '0.3', '0.4', '0.5', '0.6', '0.7', '0.8', '0.9', '1.0', '2.0']
};

const initialForm = {
  Company: '', TypeName: '', Cpu_brand: '', Gpu_brand: '', os: '',
  Ram: '', Weight: '', Touchscreen: '', Ips: '', ppi: '', Cpu_gen: '', HDD: '', SSD: '', Gpu_score: '',
};

function SelectField({ label, name, value, onChange, options, icon: Icon }) {
  const filled = value !== '';
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-widest">
        {Icon && <Icon size={11} className="text-slate-500" />}
        {label}
      </label>
      <div className="relative">
        <select
          name={name}
          value={value}
          onChange={onChange}
          className={`w-full appearance-none rounded-lg px-3 py-2.5 pr-9 text-sm transition-all border focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
            ${filled
              ? 'bg-slate-800 border-slate-600 text-white'
              : 'bg-slate-900 border-slate-700 text-slate-400'
            }`}
        >
          <option value="">Select {label}</option>
          {options.map(opt => <option key={opt} value={opt}>{opt}</option>)}
        </select>
        <ChevronDown size={14} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-500" />
      </div>
    </div>
  );
}

function SectionCard({ title, icon: Icon, accentClass, children }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden">
      <div className={`flex items-center gap-2.5 px-5 py-3 border-b border-slate-800 ${accentClass}`}>
        <Icon size={14} />
        <span className="text-xs font-bold uppercase tracking-widest">{title}</span>
      </div>
      <div className="p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {children}
      </div>
    </div>
  );
}

export default function LaptopPricePredictor() {
  const [form, setForm] = useState(initialForm);
  const [predictedPrice, setPredictedPrice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setPredictedPrice(null);
    setError(null);
  };

  const total = Object.keys(form).length;
  const filled = Object.values(form).filter(v => v.trim() !== '').length;
  const progress = Math.round((filled / total) * 100);
  const isFormComplete = filled === total;

  const handlePredict = async () => {
    if (!isFormComplete) { setError("Please fill in all fields before predicting."); return; }
    setLoading(true); setError(null); setPredictedPrice(null);

    // TODO: Replace mock with your actual ML model API call
    // const response = await fetch("http://your-api-endpoint/predict", {
    //   method: "POST",
    //   headers: { "Content-Type": "application/json" },
    //   body: JSON.stringify(form),
    // });
    // const data = await response.json();
    // setPredictedPrice(data.price);

    // --- MOCK (remove when connecting real model) ---
    await new Promise(r => setTimeout(r, 900));
    setPredictedPrice(Math.floor(20000 + Math.random() * 100000));
    // --- END MOCK ---

    setLoading(false);
  };

  const handleReset = () => { setForm(initialForm); setPredictedPrice(null); setError(null); };

  return (
    <div className="min-h-screen bg-slate-950 text-white py-10 px-4">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700&display=swap');
        body, * { font-family: 'DM Sans', sans-serif; }
        select option { background: #1e293b; color: white; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(10px);} to { opacity:1; transform:translateY(0);} }
        .fade-up { animation: fadeUp 0.35s ease forwards; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .spin { animation: spin 0.9s linear infinite; }
      `}</style>

      <div className="max-w-4xl mx-auto">

        
        <div className="mb-8 fade-up">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-900">
              <Laptop size={17} className="text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white leading-tight">Laptop Price Predictor</h1>
              <p className="text-xs text-slate-500">ML-powered Price Predictor· fill all specs to estimate price</p>
            </div>
          </div>
        </div>

        
        <div className="mb-5 fade-up">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-xs text-slate-500">{filled} / {total} fields filled</span>
            <span className={`text-xs font-bold ${isFormComplete ? 'text-emerald-400' : 'text-indigo-400'}`}>{progress}%</span>
          </div>
          <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${progress}%`,
                background: isFormComplete
                  ? 'linear-gradient(90deg,#10b981,#34d399)'
                  : 'linear-gradient(90deg,#6366f1,#a5b4fc)'
              }}
            />
          </div>
        </div>

        
        <div className="flex flex-col gap-3">

          <div className="fade-up">
            <SectionCard title="Brand & Type" icon={Tag} accentClass="text-violet-400 bg-violet-950">
              <SelectField label="Company" name="Company" value={form.Company} onChange={handleChange} options={DATA.companies} icon={Tag} />
              <SelectField label="Type" name="TypeName" value={form.TypeName} onChange={handleChange} options={DATA.typeNames} icon={Laptop} />
            </SectionCard>
          </div>

          <div className="fade-up">
            <SectionCard title="CPU & GPU" icon={Cpu} accentClass="text-orange-400 bg-orange-950">
              <SelectField label="CPU Brand" name="Cpu_brand" value={form.Cpu_brand} onChange={handleChange} options={DATA.cpuBrands} icon={Cpu} />
              <SelectField label="CPU Generation" name="Cpu_gen" value={form.Cpu_gen} onChange={handleChange} options={DATA.cpuGen} icon={Cpu} />
              <SelectField label="GPU Brand" name="Gpu_brand" value={form.Gpu_brand} onChange={handleChange} options={DATA.gpuBrands} icon={Zap} />
              <SelectField label="GPU Score" name="Gpu_score" value={form.Gpu_score} onChange={handleChange} options={DATA.gpuScore} icon={Zap} />
            </SectionCard>
          </div>

          <div className="fade-up">
            <SectionCard title="Display Features" icon={Monitor} accentClass="text-sky-400 bg-sky-950">
              <SelectField label="Touchscreen" name="Touchscreen" value={form.Touchscreen} onChange={handleChange} options={DATA.touchscreen} icon={Monitor} />
              <SelectField label="IPS Panel" name="Ips" value={form.Ips} onChange={handleChange} options={DATA.ips} icon={Monitor} />
              <SelectField label="PPI" name="ppi" value={form.ppi} onChange={handleChange} options={DATA.ppi} icon={Monitor} />
            </SectionCard>
          </div>

          <div className="fade-up">
            <SectionCard title="Memory & Storage" icon={HardDrive} accentClass="teal-400 bg-teal-950">
              <SelectField label="RAM (GB)" name="Ram" value={form.Ram} onChange={handleChange} options={DATA.ram} icon={Zap} />
              <SelectField label="HDD (GB)" name="HDD" value={form.HDD} onChange={handleChange} options={DATA.hdd} icon={HardDrive} />
              <SelectField label="SSD (GB)" name="SSD" value={form.SSD} onChange={handleChange} options={DATA.ssd} icon={HardDrive} />
            </SectionCard>
          </div>

          <div className="fade-up">
            <SectionCard title="System & Build" icon={Weight} accentClass="text-emerald-400 bg-emerald-950">
              <SelectField label="Operating System" name="os" value={form.os} onChange={handleChange} options={DATA.os} icon={Monitor} />
              <SelectField label="Weight (kg)" name="Weight" value={form.Weight} onChange={handleChange} options={DATA.weight} icon={Weight} />
            </SectionCard>
          </div>

        </div>

        
        {error && (
          <div className="mt-4 flex items-center gap-2.5 text-sm text-red-400 bg-red-950 border border-red-800 rounded-xl px-4 py-3 fade-up">
            <AlertCircle size={15} className="shrink-0" />
            {error}
          </div>
        )}

       
        <div className="flex gap-3 mt-5 mb-4 fade-up">
          <button
            onClick={handlePredict}
            disabled={loading}
            className={`flex-1 flex items-center justify-center gap-2 font-semibold text-sm py-3 px-6 rounded-xl transition-all duration-200
              ${isFormComplete && !loading
                ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-950 hover:-translate-y-0.5'
                : 'bg-slate-800 text-slate-500 cursor-not-allowed'
              }`}
          >
            {loading ? (
              <>
                <div className="w-4 h-4 rounded-full border-2 border-slate-600 border-t-indigo-400 spin" />
                Predicting...
              </>
            ) : (
              <>
                <Sparkles size={15} />
                Predict Price
              </>
            )}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-400 border border-slate-700 rounded-xl hover:bg-slate-800 hover:text-white transition-all duration-200"
          >
            <RotateCcw size={14} />
            Reset
          </button>
        </div>

        
        {predictedPrice !== null && (
          <div className="fade-up rounded-xl border border-indigo-800 bg-gradient-to-br from-indigo-950 to-slate-900 p-6 text-center shadow-2xl shadow-indigo-950 mb-5">
            <div className="inline-flex items-center gap-1.5 bg-indigo-900 text-indigo-300 text-xs font-semibold px-3 py-1 rounded-full mb-3">
              <Sparkles size={11} />
              AI Prediction
            </div>
            <p className="text-5xl font-bold text-white mb-1 tracking-tight">
              ₹{predictedPrice.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-slate-500 mt-2">Estimated market price · may vary from actual retail price</p>
          </div>
        )}

        
        <div className="rounded-xl border border-amber-900 bg-amber-950 px-4 py-3 text-xs text-amber-400 fade-up">
          <span className="font-bold">Dev note:</span> Currently returning a mock value. Replace the mock block in{" "}
          <code className="bg-amber-900 px-1.5 py-0.5 rounded text-amber-300">handlePredict()</code>{" "}
          with your ML model API endpoint.
        </div>

      </div>
    </div>
  );
}
