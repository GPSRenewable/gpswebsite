import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { Wrench, Zap, Sun, Wind, Battery, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function Services() {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'services'));
        const servicesData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setServices(servicesData);
      } catch (error) {
        console.error("Error fetching services:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const defaultServices = [
    {
      title: 'Solar Projects',
      description: 'Ground Mounted, Rooftop, and Floating solar solutions.',
      icon: Sun,
      features: ['Technical Due Diligence (TDD)', 'Engineering Design Review', 'EPC Support & Inspection']
    },
    {
      title: 'Wind Energy',
      description: 'Comprehensive technical support for wind power installations.',
      icon: Wind,
      features: ['Installation & Commissioning (I&C)', 'Testing & Commissioning', 'Operations & Maintenance (O&M)']
    },
    {
      title: 'Battery Energy Storage Systems (BESS)',
      description: 'Integration and maintenance of advanced energy storage.',
      icon: Battery,
      features: ['Annual Maintenance Contracts (AMC)', 'Third-Party Inspections', 'Performance Assessment']
    },
    {
      title: 'Hybrid Renewable Energy Projects',
      description: 'Optimized hybrid renewable energy project management.',
      icon: Zap,
      features: ['Handover-Takeover (HOTO)', 'Asset Health Evaluation', 'Site Condition Assessments']
    },
    {
      title: 'Specialized Testing & Audits',
      description: 'Detailed analysis and fault detection for critical components.',
      icon: ShieldCheck,
      features: ['PV Module Testing & Analysis Reports', 'HT/LT Cable Testing & Fault Detection', 'HT Cable Jointing', 'Transformer & IDT Oil Leakage Arresting']
    },
    {
      title: 'Manpower & Training',
      description: 'Empowering your workforce with technical skills.',
      icon: Wrench,
      features: ['Skilled Manpower Supply', 'Technical Training Programs', 'Technical Audits']
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-slate-900 py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h1>
        <p className="text-lg text-emerald-400 max-w-2xl mx-auto px-4">
          End-to-end technical, engineering, and operational solutions for the renewable energy sector.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {(services.length > 0 ? services : defaultServices).map((service, idx) => {
            const Icon = service.icon || Wrench; // Fallback icon
            return (
              <div key={idx} className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8 hover:shadow-lg transition-shadow">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center mb-6">
                  {typeof Icon === 'string' ? <Wrench className="w-7 h-7" /> : <Icon className="w-7 h-7" />}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
                <p className="text-slate-600 mb-8">{service.description}</p>
                
                <ul className="space-y-3">
                  {service.features?.map((feature: string, fIdx: number) => (
                    <li key={fIdx} className="flex items-start">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 mr-3 shrink-0 mt-0.5" />
                      <span className="text-slate-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
