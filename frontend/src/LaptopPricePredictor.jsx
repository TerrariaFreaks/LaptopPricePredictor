import { useState } from "react";
import { Tag, Laptop, Monitor, Cpu, Zap, HardDrive, Weight, RotateCcw, ChevronDown, AlertCircle, Sparkles } from "lucide-react";

const DATA = {
  companies: ['Acer','Apple','Asus','Chuwi','Dell','Fujitsu','Google','HP','Huawei','LG','Lenovo','MSI','Mediacom','Microsoft','Razer','Samsung','Toshiba','Vero','Xiaomi'],
  typeNames: ['2 in 1 Convertible','Gaming','Netbook','Notebook','Ultrabook','Workstation'],
  cpuBrands: ['Intel Core i7','Intel Core i5','Intel Core i3','Other Intel Processor','AMD Processor'],
  gpuBrands: ['Intel','AMD','Nvidia','ARM'],
  os: ['Windows','macOS','Others/No OS'],
  ram: ['2','4','6','8','12','16','24','32','64'],
  touchscreen: ['0','1'],
  ips: ['0','1'],
  hdd: ['0','1000'],
  ssd: ['0','256']
};

const initialForm = {
  Company: '', TypeName: '', Cpu_brand: '', Gpu_brand: '', os: '',
  Ram: '', Weight: '', Touchscreen: '', Ips: '', ppi: '', HDD: '', SSD: ''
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

function InputField({ label, name, value, onChange, icon: Icon, step = "any" }) {
  const filled = value !== '';
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-widest">
        {Icon && <Icon size={11} className="text-slate-500" />}
        {label}
      </label>
      <input
        type="number"
        step={step}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={`Enter ${label}`}
        className={`w-full rounded-lg px-3 py-2.5 text-sm border focus:outline-none focus:ring-2 focus:ring-indigo-500
          ${filled
            ? 'bg-slate-800 border-slate-600 text-white'
            : 'bg-slate-900 border-slate-700 text-slate-400'
          }`}
      />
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
    if (!isFormComplete) {
      setError("Please fill in all fields before predicting.");
      return;
    }

    const payload = {
      ...form,
      Ram: Number(form.Ram),
      Weight: Number(form.Weight),
      Touchscreen: Number(form.Touchscreen),
      Ips: Number(form.Ips),
      ppi: Number(form.ppi),
      HDD: Number(form.HDD),
      SSD: Number(form.SSD)
    };

    setLoading(true);
    setError(null);
    setPredictedPrice(null);

    try {
      const response = await fetch("http://localhost:5000/predict", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (data.success) setPredictedPrice(data.price);
      else setError(data.error);

    } catch {
      setError("Connection failed. Is backend running?");
    }

    setLoading(false);
  };

  const handleReset = () => {
    setForm(initialForm);
    setPredictedPrice(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white py-10 px-4">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap');
        body, * { font-family: 'DM Sans', sans-serif; }
        select option { background: #1e293b; color: white; }
      `}</style>

      <div className="max-w-4xl mx-auto">

        {/* HEADER */}
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 flex items-center justify-center">
              <Laptop size={17} />
            </div>
            <div>
              <h1 className="text-xl font-bold">Laptop Price Predictor</h1>
              <p className="text-xs text-slate-500">ML-powered estimator</p>
            </div>
          </div>
        </div>

        {/* FORM */}
        <div className="flex flex-col gap-3">

          <SectionCard title="Brand & Type" icon={Tag} accentClass="text-violet-400 bg-violet-950">
            <SelectField label="Company" name="Company" value={form.Company} onChange={handleChange} options={DATA.companies} icon={Tag}/>
            <SelectField label="Type" name="TypeName" value={form.TypeName} onChange={handleChange} options={DATA.typeNames} icon={Laptop}/>
          </SectionCard>

          <SectionCard title="CPU & GPU" icon={Cpu} accentClass="text-orange-400 bg-orange-950">
            <SelectField label="CPU Brand" name="Cpu_brand" value={form.Cpu_brand} onChange={handleChange} options={DATA.cpuBrands} icon={Cpu}/>
            <SelectField label="GPU Brand" name="Gpu_brand" value={form.Gpu_brand} onChange={handleChange} options={DATA.gpuBrands} icon={Zap}/>
          </SectionCard>

          <SectionCard title="Display Features" icon={Monitor} accentClass="text-sky-400 bg-sky-950">
            <SelectField label="Touchscreen" name="Touchscreen" value={form.Touchscreen} onChange={handleChange} options={DATA.touchscreen}/>
            <SelectField label="IPS Panel" name="Ips" value={form.Ips} onChange={handleChange} options={DATA.ips}/>
            <InputField label="PPI" name="ppi" value={form.ppi} onChange={handleChange}/>
          </SectionCard>

          <SectionCard title="Memory & Storage" icon={HardDrive} accentClass="text-teal-400 bg-teal-950">
            <SelectField label="RAM" name="Ram" value={form.Ram} onChange={handleChange} options={DATA.ram}/>
            <SelectField label="HDD" name="HDD" value={form.HDD} onChange={handleChange} options={DATA.hdd}/>
            <SelectField label="SSD" name="SSD" value={form.SSD} onChange={handleChange} options={DATA.ssd}/>
          </SectionCard>

          <SectionCard title="System & Build" icon={Weight} accentClass="text-emerald-400 bg-emerald-950">
            <SelectField label="OS" name="os" value={form.os} onChange={handleChange} options={DATA.os}/>
            <InputField label="Weight (kg)" name="Weight" value={form.Weight} onChange={handleChange} step="0.1"/>
          </SectionCard>

        </div>

        {/* BUTTONS */}
        <div className="flex gap-3 mt-5">
          <button onClick={handlePredict} disabled={!isFormComplete || loading}
            className="flex-1 bg-indigo-600 hover:bg-indigo-500 py-3 rounded-xl">
            {loading ? "Predicting..." : "Predict Price"}
          </button>

          <button onClick={handleReset}
            className="px-5 py-3 border border-slate-700 rounded-xl">
            Reset
          </button>
        </div>

        {/* RESULT */}
        {predictedPrice && (
          <div className="mt-6 text-4xl font-bold text-center">
            ₹{predictedPrice.toLocaleString('en-IN')}
          </div>
        )}

        {error && <div className="text-red-400 mt-4">{error}</div>}

      </div>
    </div>
  );
}