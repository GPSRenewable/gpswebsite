import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Zap, Wind, Battery, ShieldCheck, BarChart3, Users } from 'lucide-react';
import { motion } from 'motion/react';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/ChatGPT Image Mar 17, 2026, 05_55_06 PM.png" 
            alt="Solar panels, wind turbines, and BESS" 
            className="w-full h-full object-cover opacity-40"
            onError={(e) => {
              e.currentTarget.src = "https://picsum.photos/seed/solarwind/1920/1080?blur=2";
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/80 to-transparent" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-tight mb-6">
              Powering Sustainable Energy with <span className="text-emerald-400">Engineering Excellence</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl">
              Comprehensive technical, engineering, and operational solutions across the renewable energy sector. Your reliable partner for risk mitigation and performance optimization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/services" className="inline-flex justify-center items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-slate-900 bg-emerald-400 hover:bg-emerald-500 transition-colors">
                Explore Services
              </Link>
              <Link to="/contact" className="inline-flex justify-center items-center px-8 py-3 border border-slate-300 text-base font-medium rounded-md text-white hover:bg-slate-800 transition-colors">
                Contact Us
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Our Core Expertise</h2>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
              End-to-end services designed to maximize energy yield and ensure long-term plant reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Solar Projects', icon: Zap, desc: 'Ground Mounted, Rooftop, and Floating solar solutions.' },
              { title: 'Wind Energy', icon: Wind, desc: 'Comprehensive technical support for wind power installations.' },
              { title: 'BESS', icon: Battery, desc: 'Battery Energy Storage Systems integration and maintenance.' },
              { title: 'Hybrid Projects', icon: BarChart3, desc: 'Optimized hybrid renewable energy project management.' }
            ].map((service, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-50 rounded-xl p-8 border border-slate-100 hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center mb-6">
                  <service.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 mb-6">{service.desc}</p>
                <Link to="/services" className="text-emerald-600 font-medium flex items-center hover:text-emerald-700">
                  Learn more <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold sm:text-4xl mb-6">Why Choose GPS Renewable Energy Services?</h2>
              <p className="text-slate-300 mb-8 text-lg">
                We are a professionally managed firm headquartered in Indore, delivering top-tier engineering solutions to IPPs, EPC Contractors, Developers, and Investors.
              </p>
              
              <ul className="space-y-4">
                {[
                  'Technical Due Diligence (TDD) & Design Review',
                  'Installation & Commissioning (I&C)',
                  'Operations & Maintenance (O&M) & AMCs',
                  'Performance Assessment & Asset Health Evaluation',
                  'PV Module & HT/LT Cable Testing'
                ].map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 mr-3 shrink-0" />
                    <span className="text-slate-200">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <img 
                src="/ChatGPT Image Mar 17, 2026, 05_55_06 PM.png" 
                alt="Solar, Wind, and BESS Plant" 
                className="rounded-2xl shadow-2xl w-full h-auto object-cover"
                onError={(e) => {
                  e.currentTarget.src = "https://picsum.photos/seed/solarwindbess/800/600";
                }}
              />
              <div className="absolute -bottom-6 -left-6 bg-emerald-500 text-white p-6 rounded-2xl shadow-xl hidden md:block z-10">
                <div className="flex items-center space-x-4">
                  <ShieldCheck className="w-10 h-10" />
                  <div>
                    <p className="text-2xl font-bold">100%</p>
                    <p className="text-emerald-100 font-medium text-sm">Quality Assurance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-emerald-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { label: 'Projects Completed', value: '150+' },
              { label: 'MW Handled', value: '500+' },
              { label: 'Years Experience', value: '10+' },
              { label: 'Happy Clients', value: '50+' }
            ].map((stat, idx) => (
              <div key={idx}>
                <p className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-emerald-100 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Ready to Optimize Your Renewable Assets?</h2>
          <p className="text-lg text-slate-600 mb-8">
            Partner with us for comprehensive technical audits, skilled manpower supply, and performance optimization.
          </p>
          <Link to="/contact" className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-lg font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700 transition-colors shadow-lg hover:shadow-xl">
            Discuss Your Project
          </Link>
        </div>
      </section>
    </div>
  );
}
