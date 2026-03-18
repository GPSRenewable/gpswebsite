import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { MapPin, Calendar } from 'lucide-react';

export default function Projects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'projects'));
        const projectsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setProjects(projectsData);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const defaultProjects = [
    {
      title: '50MW Solar Park Commissioning',
      description: 'Complete testing and commissioning of a 50MW ground-mounted solar park.',
      category: 'Solar',
      image: 'https://picsum.photos/seed/solarplant/800/600',
      date: '2025-10',
      location: 'Rajasthan, India'
    },
    {
      title: 'Wind Turbine Technical Audit',
      description: 'Comprehensive technical due diligence for a 100MW wind farm acquisition.',
      category: 'Wind',
      image: 'https://picsum.photos/seed/windturbine/800/600',
      date: '2025-08',
      location: 'Gujarat, India'
    },
    {
      title: 'BESS Integration Support',
      description: 'Engineering design review and EPC support for a 20MWh battery storage system.',
      category: 'BESS',
      image: 'https://picsum.photos/seed/bessplant/800/600',
      date: '2026-01',
      location: 'Maharashtra, India'
    }
  ];

  const displayProjects = projects.length > 0 ? projects : defaultProjects;

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-slate-900 py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Projects</h1>
        <p className="text-lg text-emerald-400 max-w-2xl mx-auto px-4">
          A showcase of our engineering excellence across various renewable energy sectors.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayProjects.map((project, idx) => (
            <div key={idx} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow group">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={project.image || `https://picsum.photos/seed/${project.title}/800/600`} 
                  alt={project.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 right-4 bg-emerald-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  {project.category}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-3">{project.title}</h3>
                <p className="text-slate-600 mb-6 line-clamp-3">{project.description}</p>
                
                <div className="flex items-center justify-between text-sm text-slate-500 pt-4 border-t border-slate-100">
                  <div className="flex items-center">
                    <MapPin className="w-4 h-4 mr-1 text-emerald-500" />
                    {project.location}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1 text-emerald-500" />
                    {project.date}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
