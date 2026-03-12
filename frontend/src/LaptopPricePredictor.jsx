import { useState } from "react";
import { Cpu, Monitor, HardDrive, Laptop, Weight, Tag, RotateCcw, Zap, ChevronDown, AlertCircle, Sparkles } from "lucide-react";

const DATA = {
  companies: ['Acer', 'Apple', 'Asus', 'Chuwi', 'Dell', 'Fujitsu', 'Google', 'HP', 'Huawei', 'LG', 'Lenovo', 'MSI', 'Mediacom', 'Microsoft', 'Razer', 'Samsung', 'Toshiba', 'Vero', 'Xiaomi'],
  typeNames: ['2 in 1 Convertible', 'Gaming', 'Netbook', 'Notebook', 'Ultrabook', 'Workstation'],
  inches: ['10.1', '11.3', '11.6', '12.0', '12.3', '12.5', '13.0', '13.3', '13.5', '13.9', '14.0', '14.1', '15.0', '15.4', '15.6', '17.0', '17.3', '18.4'],
  screenResolutions: ['1366x768', '1440x900', '1600x900', '1920x1080', '2560x1440', '4K Ultra HD / Touchscreen 3840x2160', '4K Ultra HD 3840x2160', 'Full HD / Touchscreen 1920x1080', 'Full HD 1920x1080', 'IPS Panel 1366x768', 'IPS Panel 2560x1440', 'IPS Panel 4K Ultra HD / Touchscreen 3840x2160', 'IPS Panel 4K Ultra HD 3840x2160', 'IPS Panel Full HD / Touchscreen 1920x1080', 'IPS Panel Full HD 1366x768', 'IPS Panel Full HD 1920x1080', 'IPS Panel Full HD 1920x1200', 'IPS Panel Full HD 2160x1440', 'IPS Panel Full HD 2560x1440', 'IPS Panel Quad HD+ / Touchscreen 3200x1800', 'IPS Panel Quad HD+ 2560x1440', 'IPS Panel Quad HD+ 3200x1800', 'IPS Panel Retina Display 2304x1440', 'IPS Panel Retina Display 2560x1600', 'IPS Panel Retina Display 2736x1824', 'IPS Panel Retina Display 2880x1800', 'IPS Panel Touchscreen / 4K Ultra HD 3840x2160', 'IPS Panel Touchscreen 1366x768', 'IPS Panel Touchscreen 1920x1200', 'IPS Panel Touchscreen 2400x1600', 'IPS Panel Touchscreen 2560x1440', 'Quad HD+ / Touchscreen 3200x1800', 'Quad HD+ 3200x1800', 'Touchscreen / 4K Ultra HD 3840x2160', 'Touchscreen / Full HD 1920x1080', 'Touchscreen / Quad HD+ 3200x1800', 'Touchscreen 1366x768', 'Touchscreen 2256x1504', 'Touchscreen 2400x1600', 'Touchscreen 2560x1440'],
  cpus: ['AMD A10-Series 9600P 2.4GHz', 'AMD A10-Series 9620P 2.5GHz', 'AMD A10-Series A10-9620P 2.5GHz', 'AMD A12-Series 9700P 2.5GHz', 'AMD A12-Series 9720P 2.7GHz', 'AMD A12-Series 9720P 3.6GHz', 'AMD A4-Series 7210 2.2GHz', 'AMD A6-Series 7310 2GHz', 'AMD A6-Series 9220 2.5GHz', 'AMD A6-Series 9220 2.9GHz', 'AMD A6-Series A6-9220 2.5GHz', 'AMD A8-Series 7410 2.2GHz', 'AMD A9-Series 9410 2.9GHz', 'AMD A9-Series 9420 2.9GHz', 'AMD A9-Series 9420 3GHz', 'AMD A9-Series A9-9420 3GHz', 'AMD E-Series 6110 1.5GHz', 'AMD E-Series 7110 1.8GHz', 'AMD E-Series 9000 2.2GHz', 'AMD E-Series 9000e 1.5GHz', 'AMD E-Series E2-6110 1.5GHz', 'AMD E-Series E2-9000 2.2GHz', 'AMD E-Series E2-9000e 1.5GHz', 'AMD FX 8800P 2.1GHz', 'AMD FX 9830P 3GHz', 'AMD Ryzen 1600 3.2GHz', 'AMD Ryzen 1700 3GHz', 'Intel Atom X5-Z8350 1.44GHz', 'Intel Atom Z8350 1.92GHz', 'Intel Atom x5-Z8300 1.44GHz', 'Intel Atom x5-Z8350 1.44GHz', 'Intel Atom x5-Z8550 1.44GHz', 'Intel Celeron Dual Core 3205U 1.5GHz', 'Intel Celeron Dual Core 3855U 1.6GHz', 'Intel Celeron Dual Core N3050 1.6GHz', 'Intel Celeron Dual Core N3060 1.60GHz', 'Intel Celeron Dual Core N3060 1.6GHz', 'Intel Celeron Dual Core N3350 1.1GHz', 'Intel Celeron Dual Core N3350 2.0GHz', 'Intel Celeron Dual Core N3350 2GHz', 'Intel Celeron Quad Core N3160 1.6GHz', 'Intel Celeron Quad Core N3450 1.1GHz', 'Intel Celeron Quad Core N3710 1.6GHz', 'Intel Core M 1.1GHz', 'Intel Core M 1.2GHz', 'Intel Core M 6Y30 0.9GHz', 'Intel Core M 6Y54 1.1GHz', 'Intel Core M 6Y75 1.2GHz', 'Intel Core M 7Y30 1.0GHz', 'Intel Core M M3-6Y30 0.9GHz', 'Intel Core M M7-6Y75 1.2GHz', 'Intel Core M m3 1.2GHz', 'Intel Core M m3-7Y30 2.2GHz', 'Intel Core M m7-6Y75 1.2GHz', 'Intel Core i3 6006U 2.0GHz', 'Intel Core i3 6006U 2.2GHz', 'Intel Core i3 6006U 2GHz', 'Intel Core i3 6100U 2.1GHz', 'Intel Core i3 6100U 2.3GHz', 'Intel Core i3 7100U 2.4GHz', 'Intel Core i3 7130U 2.7GHz', 'Intel Core i5 1.3GHz', 'Intel Core i5 1.6GHz', 'Intel Core i5 1.8GHz', 'Intel Core i5 2.0GHz', 'Intel Core i5 2.3GHz', 'Intel Core i5 2.9GHz', 'Intel Core i5 3.1GHz', 'Intel Core i5 6200U 2.3GHz', 'Intel Core i5 6260U 1.8GHz', 'Intel Core i5 6300HQ 2.3GHz', 'Intel Core i5 6300U 2.4GHz', 'Intel Core i5 6440HQ 2.6GHz', 'Intel Core i5 7200U 2.50GHz', 'Intel Core i5 7200U 2.5GHz', 'Intel Core i5 7200U 2.70GHz', 'Intel Core i5 7200U 2.7GHz', 'Intel Core i5 7300HQ 2.5GHz', 'Intel Core i5 7300U 2.6GHz', 'Intel Core i5 7440HQ 2.8GHz', 'Intel Core i5 7500U 2.7GHz', 'Intel Core i5 7Y54 1.2GHz', 'Intel Core i5 7Y57 1.2GHz', 'Intel Core i5 8250U 1.6GHz', 'Intel Core i7 2.2GHz', 'Intel Core i7 2.7GHz', 'Intel Core i7 2.8GHz', 'Intel Core i7 2.9GHz', 'Intel Core i7 6500U 2.50GHz', 'Intel Core i7 6500U 2.5GHz', 'Intel Core i7 6560U 2.2GHz', 'Intel Core i7 6600U 2.6GHz', 'Intel Core i7 6700HQ 2.6GHz', 'Intel Core i7 6820HK 2.7GHz', 'Intel Core i7 6820HQ 2.7GHz', 'Intel Core i7 6920HQ 2.9GHz', 'Intel Core i7 7500U 2.5GHz', 'Intel Core i7 7500U 2.7GHz', 'Intel Core i7 7560U 2.4GHz', 'Intel Core i7 7600U 2.8GHz', 'Intel Core i7 7660U 2.5GHz', 'Intel Core i7 7700HQ 2.7GHz', 'Intel Core i7 7700HQ 2.8GHz', 'Intel Core i7 7820HK 2.9GHz', 'Intel Core i7 7820HQ 2.9GHz', 'Intel Core i7 7Y75 1.3GHz', 'Intel Core i7 8550U 1.8GHz', 'Intel Core i7 8650U 1.9GHz', 'Intel Pentium Dual Core 4405U 2.1GHz', 'Intel Pentium Dual Core 4405Y 1.5GHz', 'Intel Pentium Dual Core N4200 1.1GHz', 'Intel Pentium Quad Core N3700 1.6GHz', 'Intel Pentium Quad Core N3710 1.6GHz', 'Intel Pentium Quad Core N4200 1.1GHz', 'Intel Xeon E3-1505M V6 3GHz', 'Intel Xeon E3-1535M v5 2.9GHz', 'Intel Xeon E3-1535M v6 3.1GHz', 'Samsung Cortex A72&A53 2.0GHz'],
  rams: ['2GB', '4GB', '6GB', '8GB', '12GB', '16GB', '24GB', '32GB', '64GB'],
  memories: ['8GB SSD', '16GB SSD', '16GB Flash Storage', '32GB SSD', '32GB HDD', '32GB Flash Storage', '64GB SSD', '64GB Flash Storage', '64GB Flash Storage + 1TB HDD', '128GB SSD', '128GB HDD', '128GB Flash Storage', '180GB SSD', '240GB SSD', '256GB SSD', '256GB Flash Storage', '256GB SSD + 500GB HDD', '256GB SSD + 1TB HDD', '256GB SSD + 2TB HDD', '256GB SSD + 256GB SSD', '256GB SSD + 1.0TB Hybrid', '500GB HDD', '508GB Hybrid', '512GB SSD', '512GB Flash Storage', '512GB SSD + 256GB SSD', '512GB SSD + 512GB SSD', '512GB SSD + 1TB HDD', '512GB SSD + 2TB HDD', '512GB SSD + 1.0TB Hybrid', '1TB HDD', '1TB SSD', '1TB HDD + 1TB HDD', '1TB SSD + 1TB HDD', '1.0TB HDD', '1.0TB Hybrid', '2TB HDD'],
  gpus: ['AMD FirePro W4190M', 'AMD FirePro W5130M', 'AMD FirePro W6150M', 'AMD R17M-M1-70', 'AMD R4 Graphics', 'AMD Radeon 520', 'AMD Radeon 530', 'AMD Radeon 540', 'AMD Radeon Pro 455', 'AMD Radeon Pro 555', 'AMD Radeon Pro 560', 'AMD Radeon R2', 'AMD Radeon R2 Graphics', 'AMD Radeon R3', 'AMD Radeon R4', 'AMD Radeon R4 Graphics', 'AMD Radeon R5', 'AMD Radeon R5 430', 'AMD Radeon R5 520', 'AMD Radeon R5 M315', 'AMD Radeon R5 M330', 'AMD Radeon R5 M420', 'AMD Radeon R5 M420X', 'AMD Radeon R5 M430', 'AMD Radeon R7', 'AMD Radeon R7 Graphics', 'AMD Radeon R7 M360', 'AMD Radeon R7 M365X', 'AMD Radeon R7 M440', 'AMD Radeon R7 M445', 'AMD Radeon R7 M460', 'AMD Radeon R7 M465', 'AMD Radeon R9 M385', 'AMD Radeon RX 540', 'AMD Radeon RX 550', 'AMD Radeon RX 560', 'AMD Radeon RX 580', 'ARM Mali T860 MP4', 'Intel Graphics 620', 'Intel HD Graphics', 'Intel HD Graphics 400', 'Intel HD Graphics 405', 'Intel HD Graphics 500', 'Intel HD Graphics 505', 'Intel HD Graphics 510', 'Intel HD Graphics 515', 'Intel HD Graphics 520', 'Intel HD Graphics 530', 'Intel HD Graphics 5300', 'Intel HD Graphics 540', 'Intel HD Graphics 6000', 'Intel HD Graphics 615', 'Intel HD Graphics 620', 'Intel HD Graphics 630', 'Intel Iris Graphics 540', 'Intel Iris Graphics 550', 'Intel Iris Plus Graphics 640', 'Intel Iris Plus Graphics 650', 'Intel Iris Pro Graphics', 'Intel UHD Graphics 620', 'Nvidia GTX 980 SLI', 'Nvidia GeForce 150MX', 'Nvidia GeForce 920', 'Nvidia GeForce 920M', 'Nvidia GeForce 920MX', 'Nvidia GeForce 930M', 'Nvidia GeForce 930MX', 'Nvidia GeForce 940M', 'Nvidia GeForce 940MX', 'Nvidia GeForce 960M', 'Nvidia GeForce GT 940MX', 'Nvidia GeForce GTX 1050', 'Nvidia GeForce GTX 1050 Ti', 'Nvidia GeForce GTX 1050M', 'Nvidia GeForce GTX 1050Ti', 'Nvidia GeForce GTX 1060', 'Nvidia GeForce GTX 1070', 'Nvidia GeForce GTX 1070M', 'Nvidia GeForce GTX 1080', 'Nvidia GeForce GTX 930MX', 'Nvidia GeForce GTX 940M', 'Nvidia GeForce GTX 940MX', 'Nvidia GeForce GTX 950M', 'Nvidia GeForce GTX 960', 'Nvidia GeForce GTX 960M', 'Nvidia GeForce GTX 965M', 'Nvidia GeForce GTX 970M', 'Nvidia GeForce GTX 980M', 'Nvidia GeForce MX130', 'Nvidia GeForce MX150', 'Nvidia Quadro 3000M', 'Nvidia Quadro M1000M', 'Nvidia Quadro M1200', 'Nvidia Quadro M2000M', 'Nvidia Quadro M2200', 'Nvidia Quadro M2200M', 'Nvidia Quadro M3000M', 'Nvidia Quadro M500M', 'Nvidia Quadro M520M', 'Nvidia Quadro M620', 'Nvidia Quadro M620M'],
  opSys: ['Android', 'Chrome OS', 'Linux', 'Mac OS X', 'No OS', 'Windows 10', 'Windows 10 S', 'Windows 7', 'macOS'],
};

const initialForm = {
  Company: '', TypeName: '', Inches: '', ScreenResolution: '',
  Cpu: '', Ram: '', Memory: '', Gpu: '', OpSys: '', Weight: '',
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

function InputField({ label, name, value, onChange, placeholder, icon: Icon }) {
  const filled = value !== '';
  return (
    <div className="flex flex-col gap-1.5">
      <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-widest">
        {Icon && <Icon size={11} className="text-slate-500" />}
        {label}
      </label>
      <input
        type="text"
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`rounded-lg px-3 py-2.5 text-sm transition-all border focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500
          ${filled
            ? 'bg-slate-800 border-slate-600 text-white'
            : 'bg-slate-900 border-slate-700 text-slate-400 placeholder-slate-600'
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
      <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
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

      <div className="max-w-2xl mx-auto">

        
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
            <SectionCard title="Display" icon={Monitor} accentClass="text-sky-400 bg-sky-950">
              <SelectField label="Screen Size (in)" name="Inches" value={form.Inches} onChange={handleChange} options={DATA.inches} icon={Monitor} />
              <SelectField label="Resolution" name="ScreenResolution" value={form.ScreenResolution} onChange={handleChange} options={DATA.screenResolutions} icon={Monitor} />
            </SectionCard>
          </div>

          <div className="fade-up">
            <SectionCard title="Performance" icon={Cpu} accentClass="text-orange-400 bg-orange-950">
              <SelectField label="CPU" name="Cpu" value={form.Cpu} onChange={handleChange} options={DATA.cpus} icon={Cpu} />
              <SelectField label="RAM" name="Ram" value={form.Ram} onChange={handleChange} options={DATA.rams} icon={Zap} />
              <SelectField label="Storage" name="Memory" value={form.Memory} onChange={handleChange} options={DATA.memories} icon={HardDrive} />
              <SelectField label="GPU" name="Gpu" value={form.Gpu} onChange={handleChange} options={DATA.gpus} icon={Zap} />
            </SectionCard>
          </div>

          <div className="fade-up">
            <SectionCard title="System & Build" icon={Weight} accentClass="text-teal-400 bg-teal-950">
              <SelectField label="Operating System" name="OpSys" value={form.OpSys} onChange={handleChange} options={DATA.opSys} icon={Monitor} />
              <InputField label="Weight" name="Weight" value={form.Weight} onChange={handleChange} placeholder="e.g. 1.5kg" icon={Weight} />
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