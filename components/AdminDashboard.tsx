import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Users, TrendingUp, CreditCard, Activity } from 'lucide-react';

const data = [
  { name: 'Mon', users: 4000, active: 2400 },
  { name: 'Tue', users: 3000, active: 1398 },
  { name: 'Wed', users: 2000, active: 9800 },
  { name: 'Thu', users: 2780, active: 3908 },
  { name: 'Fri', users: 1890, active: 4800 },
  { name: 'Sat', users: 2390, active: 3800 },
  { name: 'Sun', users: 3490, active: 4300 },
];

const AdminDashboard: React.FC<{ onLogout: () => void }> = ({ onLogout }) => {
  return (
    <div className="min-h-screen bg-cyber-dark p-8">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyber-cyan to-cyber-purple">
            Command Center
          </h1>
          <p className="text-gray-400">Welcome back, Boss.</p>
        </div>
        <button 
          onClick={onLogout}
          className="px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/30 rounded hover:bg-red-500/20 transition-all"
        >
          Disconnect
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {[
          { icon: Users, label: 'Total Users', val: '14,231', color: 'text-cyber-cyan' },
          { icon: CreditCard, label: 'Cards Minted', val: '8,402', color: 'text-cyber-purple' },
          { icon: TrendingUp, label: 'Revenue (MRR)', val: '$42,000', color: 'text-cyber-green' },
          { icon: Activity, label: 'Server Load', val: '12%', color: 'text-orange-400' },
        ].map((stat, i) => (
          <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-xl backdrop-blur-sm">
            <div className="flex justify-between items-start">
              <div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
                <h3 className="text-2xl font-bold text-white mt-1">{stat.val}</h3>
              </div>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white/5 border border-white/10 p-6 rounded-xl backdrop-blur-sm">
          <h3 className="text-xl font-bold text-white mb-6">User Acquisition</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis dataKey="name" stroke="#ffffff50" />
                <YAxis stroke="#ffffff50" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#7C3AED' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="users" fill="#7C3AED" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 p-6 rounded-xl backdrop-blur-sm">
          <h3 className="text-xl font-bold text-white mb-6">Trade Volume</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                <XAxis dataKey="name" stroke="#ffffff50" />
                <YAxis stroke="#ffffff50" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#06B6D4' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Line type="monotone" dataKey="active" stroke="#06B6D4" strokeWidth={3} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
