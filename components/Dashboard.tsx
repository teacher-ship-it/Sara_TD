
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, AreaChart, Area 
} from 'recharts';

const data = [
  { name: 'Grammaire', progress: 85, effort: 70 },
  { name: 'Orthographe', progress: 92, effort: 85 },
  { name: 'Conjugaison', progress: 65, effort: 90 },
  { name: 'Vocabulaire', progress: 78, effort: 60 },
  { name: 'Argumentation', progress: 45, effort: 50 },
  { name: 'Analyse', progress: 30, effort: 40 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="p-6 space-y-6 h-full overflow-y-auto">
      <h2 className="text-xl font-bold text-slate-800 academic-font">Tableau de Bord de l'Étudiant</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-sm font-semibold text-slate-500 mb-4 uppercase tracking-wider">Maîtrise par Domaine (%)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" fontSize={10} tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                <YAxis hide />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}} 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}}
                />
                <Bar dataKey="progress" fill="#10b981" radius={[4, 4, 0, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-sm font-semibold text-slate-500 mb-4 uppercase tracking-wider">Engagement vs Progression</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorProg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" fontSize={10} tick={{fill: '#64748b'}} axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="progress" stroke="#10b981" fillOpacity={1} fill="url(#colorProg)" />
                <Line type="monotone" dataKey="effort" stroke="#f59e0b" strokeWidth={2} dot={{r: 4}} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: 'Concepts Masterisés', val: '24', color: 'bg-emerald-50 text-emerald-600', icon: 'fa-check-circle' },
          { label: 'Heures de Travail', val: '12.5', color: 'bg-blue-50 text-blue-600', icon: 'fa-clock' },
          { label: 'Questions Posées', val: '142', color: 'bg-amber-50 text-amber-600', icon: 'fa-question-circle' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
            <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center text-xl`}>
              <i className={`fas ${stat.icon}`}></i>
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-800">{stat.val}</p>
              <p className="text-xs text-slate-400 font-medium">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
