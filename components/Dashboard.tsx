
import React from 'react';
import { Table } from '../types';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area, CartesianGrid } from 'recharts';
import { HardDrive, Activity, Database, Clock, Server, ShieldCheck, Zap } from 'lucide-react';

interface DashboardProps {
  tables: Table[];
}

const StatCard: React.FC<{ title: string; value: string; sub: string; icon: React.ReactNode }> = ({ title, value, sub, icon }) => (
  <div className="bg-black border border-neutral-800 p-6 rounded-sm hover:border-white transition-colors group">
    <div className="flex items-start justify-between">
      <div>
        <p className="text-xs font-mono text-neutral-500 uppercase tracking-wider">{title}</p>
        <h3 className="text-3xl font-bold text-white mt-2 font-mono tracking-tighter">{value}</h3>
        <p className="text-[10px] text-neutral-400 mt-2 border-l-2 border-neutral-800 pl-2 group-hover:border-white transition-colors">{sub}</p>
      </div>
      <div className="text-neutral-600 group-hover:text-white transition-colors">
        {icon}
      </div>
    </div>
  </div>
);

const ShardIndicator: React.FC<{ id: string; status: 'active' | 'sync' | 'offline' }> = ({ id, status }) => (
    <div className="flex flex-col items-center gap-2 group cursor-pointer">
        <div className={`w-12 h-16 border flex items-end p-1 transition-all ${
            status === 'active' ? 'border-neutral-700 bg-neutral-900 group-hover:border-white' : 
            status === 'sync' ? 'border-neutral-700 bg-neutral-900/50 opacity-50' : 
            'border-red-900 bg-black'
        }`}>
            <div className={`w-full ${status === 'active' ? 'h-3/4 bg-white' : 'h-1/2 bg-neutral-600'} animate-pulse`}></div>
        </div>
        <span className="text-[9px] font-mono text-neutral-500">SHARD_{id}</span>
    </div>
);

const Dashboard: React.FC<DashboardProps> = ({ tables }) => {
  const totalRows = tables.reduce((acc, t) => acc + t.rows.length, 0);
  
  const ordersTable = tables.find(t => t.name === 'orders');
  const chartData = ordersTable 
    ? ordersTable.rows.map((r, i) => ({ name: `${r.id}`, amount: r.amount }))
    : [
        { name: 'M', amount: 4000 },
        { name: 'T', amount: 3000 },
        { name: 'W', amount: 2000 },
        { name: 'T', amount: 2780 },
        { name: 'F', amount: 1890 },
      ];

  const loadData = [
    { time: '00', load: 12 },
    { time: '04', load: 8 },
    { time: '08', load: 45 },
    { time: '12', load: 88 },
    { time: '16', load: 76 },
    { time: '20', load: 92 },
    { time: '24', load: 30 },
  ];

  return (
    <div className="p-8 space-y-8 animate-fade-in bg-black min-h-full font-mono">
      <div className="border-b border-neutral-800 pb-6 flex justify-between items-end">
        <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">SYSTEM OVERVIEW</h2>
            <p className="text-neutral-500 font-mono text-sm mt-1">Real-time metrics // Node: LOCAL_MASTER</p>
        </div>
        <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-xs text-neutral-500">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span>UPTIME: 99.9%</span>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard 
          title="Total Records" 
          value={totalRows.toLocaleString()} 
          sub="Across all tables" 
          icon={<Database size={24} />} 
        />
        <StatCard 
          title="Active Queries" 
          value="0" 
          sub="Idle state" 
          icon={<Activity size={24} />} 
        />
        <StatCard 
          title="Storage" 
          value="4.2MB" 
          sub="Local Persistence" 
          icon={<HardDrive size={24} />} 
        />
        <StatCard 
          title="Avg Latency" 
          value="12ms" 
          sub="In-Memory Access" 
          icon={<Clock size={24} />} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Charts - Takes up 2/3 */}
        <div className="lg:col-span-2 space-y-8">
            <div className="bg-black border border-neutral-800 p-6">
                <div className="flex items-center justify-between mb-6">
                     <h3 className="text-sm font-bold text-white font-mono uppercase">Transaction Volume</h3>
                     <span className="text-[10px] border border-neutral-800 px-2 py-1 text-neutral-400">LAST 24H</span>
                </div>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                            <XAxis dataKey="name" stroke="#525252" fontSize={10} tickLine={false} axisLine={false} />
                            <YAxis stroke="#525252" fontSize={10} tickLine={false} axisLine={false} />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#000', border: '1px solid #fff', borderRadius: '0px' }}
                                itemStyle={{ color: '#fff', fontFamily: 'monospace' }}
                                cursor={{fill: '#262626'}}
                            />
                            <Bar dataKey="amount" fill="#fff" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="bg-black border border-neutral-800 p-6">
                <h3 className="text-sm font-bold text-white mb-6 font-mono uppercase">System Load</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={loadData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#262626" vertical={false} />
                            <XAxis dataKey="time" stroke="#525252" fontSize={10} tickLine={false} axisLine={false} />
                            <YAxis stroke="#525252" fontSize={10} tickLine={false} axisLine={false} />
                            <Tooltip 
                                contentStyle={{ backgroundColor: '#000', border: '1px solid #fff', borderRadius: '0px' }}
                                itemStyle={{ color: '#fff', fontFamily: 'monospace' }}
                            />
                            <Area type="step" dataKey="load" stroke="#fff" fill="#333" fillOpacity={0.5} strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>

        {/* Side Panel - Takes up 1/3 */}
        <div className="space-y-4">
            {/* Shard Status */}
            <div className="bg-black border border-neutral-800 p-6">
                <h3 className="text-sm font-bold text-white mb-6 font-mono uppercase flex items-center gap-2">
                    <Server size={14} /> CLUSTER TOPOLOGY
                </h3>
                <div className="flex flex-wrap gap-4 justify-between">
                    <ShardIndicator id="01" status="active" />
                    <ShardIndicator id="02" status="active" />
                    <ShardIndicator id="03" status="active" />
                    <ShardIndicator id="04" status="sync" />
                </div>
                <div className="mt-6 pt-4 border-t border-neutral-900 text-[10px] text-neutral-500 space-y-2">
                    <div className="flex justify-between">
                        <span>REPLICATION FACTOR</span>
                        <span className="text-white">3</span>
                    </div>
                    <div className="flex justify-between">
                        <span>CONSISTENCY LEVEL</span>
                        <span className="text-white">QUORUM</span>
                    </div>
                </div>
            </div>

            {/* Health Checklist */}
            <div className="bg-black border border-neutral-800 p-6">
                <h3 className="text-sm font-bold text-white mb-4 font-mono uppercase flex items-center gap-2">
                    <ShieldCheck size={14} /> HEALTH CHECK
                </h3>
                <div className="space-y-3">
                    {[
                        { label: 'API Gateway', status: 'OK' },
                        { label: 'Storage Engine', status: 'OK' },
                        { label: 'Auth Service', status: 'OK' },
                        { label: 'Backup Daemon', status: 'WARN' },
                    ].map((item, i) => (
                        <div key={i} className="flex items-center justify-between text-xs border border-neutral-900 p-2 bg-neutral-950">
                            <span className="text-neutral-400 uppercase">{item.label}</span>
                            <span className={`font-bold px-1 ${item.status === 'OK' ? 'bg-white text-black' : 'bg-neutral-800 text-white'}`}>
                                {item.status}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
            
             <div className="bg-white text-black p-6 border border-neutral-800">
                <div className="flex items-start space-x-3">
                    <Zap size={20} className="mt-1" />
                    <div>
                        <h4 className="font-bold text-sm uppercase">Quick Action</h4>
                        <p className="text-[10px] mt-1 leading-relaxed">System load is below 20%. Consider running maintenance tasks now.</p>
                        <button className="mt-3 bg-black text-white px-3 py-1.5 text-[10px] font-bold uppercase hover:bg-neutral-800">Run Optimization</button>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
