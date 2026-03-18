import { useState, useEffect } from 'react';
import { db } from '../lib/firebase';
import { collection, getDocs, query, where, orderBy } from 'firebase/firestore';
import { format } from 'date-fns';
import { User, Calendar, Tag } from 'lucide-react';

export default function Blog() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const q = query(collection(db, 'blogPosts'), where('isPublished', '==', true), orderBy('publishedAt', 'desc'));
        const querySnapshot = await getDocs(q);
        const postsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setPosts(postsData);
      } catch (error) {
        console.error("Error fetching blog posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  const defaultPosts = [
    {
      title: 'The Importance of Technical Due Diligence in Solar Projects',
      excerpt: 'Technical Due Diligence is a critical step in mitigating risks for solar investments. Learn why it matters and what it entails.',
      coverImage: 'https://picsum.photos/seed/blog1/800/600',
      author: 'GPS Engineering Team',
      publishedAt: new Date().toISOString(),
      tags: ['Solar', 'TDD', 'Investment']
    },
    {
      title: 'Optimizing Wind Turbine Performance through O&M',
      excerpt: 'Effective Operations and Maintenance (O&M) strategies can significantly increase the energy yield and lifespan of wind turbines.',
      coverImage: 'https://picsum.photos/seed/blog2/800/600',
      author: 'GPS Engineering Team',
      publishedAt: new Date(Date.now() - 86400000 * 5).toISOString(),
      tags: ['Wind', 'O&M', 'Performance']
    }
  ];

  const displayPosts = posts.length > 0 ? posts : defaultPosts;

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-slate-900 py-24 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Insights & News</h1>
        <p className="text-lg text-emerald-400 max-w-2xl mx-auto px-4">
          Latest updates, technical articles, and industry insights from our experts.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayPosts.map((post, idx) => (
            <article key={idx} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow flex flex-col h-full">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={post.coverImage || `https://picsum.photos/seed/${post.title}/800/600`} 
                  alt={post.title} 
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags?.map((tag: string, tIdx: number) => (
                    <span key={tIdx} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                      <Tag className="w-3 h-3 mr-1" />
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 line-clamp-2 hover:text-emerald-600 transition-colors cursor-pointer">
                  {post.title}
                </h3>
                <p className="text-slate-600 mb-6 line-clamp-3 flex-grow">{post.excerpt}</p>
                
                <div className="flex items-center justify-between text-sm text-slate-500 pt-4 border-t border-slate-100 mt-auto">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-2 text-emerald-500" />
                    {post.author}
                  </div>
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2 text-emerald-500" />
                    {post.publishedAt ? format(new Date(post.publishedAt), 'MMM d, yyyy') : 'Recent'}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
