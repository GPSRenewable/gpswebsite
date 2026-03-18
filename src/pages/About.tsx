import { CheckCircle2, Target, Shield, Zap } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-slate-900 py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About Us</h1>
        <p className="text-lg text-emerald-400 max-w-2xl mx-auto px-4">
          GPS Renewable Energy Services is a professionally managed proprietorship firm headquartered in Indore, Madhya Pradesh, India.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Who We Are</h2>
            <p className="text-slate-600 mb-6 text-lg leading-relaxed">
              We deliver comprehensive technical, engineering, and operational solutions across the renewable energy sector. Our expertise spans Solar Projects (Ground Mounted, Rooftop, Floating), Wind Energy, Battery Energy Storage Systems (BESS), and Hybrid Renewable Energy Projects.
            </p>
            <p className="text-slate-600 text-lg leading-relaxed">
              Our target clients include Independent Power Producers (IPPs), EPC Contractors, Developers, Investors, and Asset Owners who demand excellence and reliability.
            </p>
          </div>
          <div className="relative">
            <img 
              src="/uploaded-plant.jpg" 
              alt="Solar, Wind, and BESS Plant" 
              className="rounded-2xl shadow-2xl w-full h-auto object-cover"
              onError={(e) => {
                e.currentTarget.src = "https://picsum.photos/seed/solarwindbess/800/600";
              }}
            />
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Our Mission</h3>
            <p className="text-slate-600">
              To position ourselves as a reliable technical partner focused on risk mitigation, quality assurance, and compliance for renewable energy assets.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Performance Optimization</h3>
            <p className="text-slate-600">
              We are dedicated to maximizing energy yield and ensuring the long-term reliability of your solar, wind, and hybrid plants.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">Quality Assurance</h3>
            <p className="text-slate-600">
              Through rigorous Technical Due Diligence (TDD), Third-Party Inspections, and Technical Audits, we safeguard your investments.
            </p>
          </div>
        </div>

        {/* Core Values */}
        <div className="bg-slate-900 rounded-3xl p-12 text-white">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Our Core Values</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              The principles that drive our engineering excellence and client satisfaction.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {['Integrity', 'Excellence', 'Sustainability', 'Innovation'].map((value, idx) => (
              <div key={idx} className="flex flex-col items-center text-center">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mb-4" />
                <h4 className="text-xl font-semibold">{value}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
