import { useEffect, useState } from 'react';
import { db } from '../../lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { Users, FileText, Briefcase, Wrench } from 'lucide-react';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    services: 0,
    projects: 0,
    blogPosts: 0,
    users: 0
  });

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [servicesSnap, projectsSnap, blogSnap, usersSnap] = await Promise.all([
          getDocs(collection(db, 'services')),
          getDocs(collection(db, 'projects')),
          getDocs(collection(db, 'blogPosts')),
          getDocs(collection(db, 'users'))
        ]);

        setStats({
          services: servicesSnap.size,
          projects: projectsSnap.size,
          blogPosts: blogSnap.size,
          users: usersSnap.size
        });
      } catch (error) {
        console.error("Error fetching stats:", error);
      }
    };

    fetchStats();
  }, []);

  const statCards = [
    { name: 'Total Services', value: stats.services, icon: Wrench, color: 'bg-blue-500' },
    { name: 'Portfolio Projects', value: stats.projects, icon: Briefcase, color: 'bg-emerald-500' },
    { name: 'Blog Posts', value: stats.blogPosts, icon: FileText, color: 'bg-purple-500' },
    { name: 'Admin Users', value: stats.users, icon: Users, color: 'bg-orange-500' },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
      
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.name} className="bg-white overflow-hidden shadow rounded-lg border border-slate-100">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <div className={`rounded-md p-3 ${item.color}`}>
                      <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                    </div>
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-slate-500 truncate">{item.name}</dt>
                      <dd>
                        <div className="text-lg font-medium text-slate-900">{item.value}</div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-white shadow rounded-lg p-6 border border-slate-100 mt-8">
        <h2 className="text-lg font-medium text-slate-900 mb-4">Welcome to GPS Admin</h2>
        <p className="text-slate-600">
          Use the sidebar to navigate through the content management system. You can manage your services, portfolio projects, blog posts, and site settings from here.
        </p>
      </div>
    </div>
  );
}
