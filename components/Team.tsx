
import React from 'react';
import { Users, UserPlus, Shield, MoreHorizontal, Fingerprint, Clock } from 'lucide-react';

const MOCK_USERS = [
    { id: 1, name: 'Alice Johnson', email: 'alice@nexus.dev', role: 'ADMIN', lastActive: '2m ago', tfa: true },
    { id: 2, name: 'Bob Smith', email: 'bob@nexus.dev', role: 'EDITOR', lastActive: '1h ago', tfa: true },
    { id: 3, name: 'Charlie Brown', email: 'charlie@nexus.dev', role: 'VIEWER', lastActive: '2d ago', tfa: false },
    { id: 4, name: 'Diana Prince', email: 'diana@nexus.dev', role: 'ADMIN', lastActive: '5m ago', tfa: true },
];

const Team: React.FC = () => {
  return (
    <div className="p-8 h-screen flex flex-col bg-black font-mono">
       {/* Header */}
       <div className="border-b border-neutral-800 pb-6 mb-8 flex justify-between items-end shrink-0">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tighter flex items-center gap-3">
                <Users size={24} />
                TEAM ACCESS
            </h1>
            <p className="text-xs text-neutral-500 mt-2">Manage workspace permissions and user roles.</p>
          </div>
          <button className="flex items-center space-x-2 bg-white text-black px-4 py-2 text-xs font-bold hover:bg-neutral-200 transition-colors">
              <UserPlus size={14} />
              <span>INVITE MEMBER</span>
          </button>
       </div>

       {/* Stats */}
       <div className="grid grid-cols-4 gap-4 mb-8 shrink-0">
           <div className="border border-neutral-800 p-4 bg-neutral-900/50">
               <span className="text-[10px] text-neutral-500 uppercase">Total Seats</span>
               <div className="text-xl font-bold text-white mt-1">4<span className="text-neutral-600 text-sm">/10</span></div>
           </div>
           <div className="border border-neutral-800 p-4 bg-neutral-900/50">
               <span className="text-[10px] text-neutral-500 uppercase">Admin Users</span>
               <div className="text-xl font-bold text-white mt-1">2</div>
           </div>
           <div className="border border-neutral-800 p-4 bg-neutral-900/50">
               <span className="text-[10px] text-neutral-500 uppercase">Pending Invites</span>
               <div className="text-xl font-bold text-white mt-1">0</div>
           </div>
           <div className="border border-neutral-800 p-4 bg-neutral-900/50">
               <span className="text-[10px] text-neutral-500 uppercase">Security Score</span>
               <div className="text-xl font-bold text-white mt-1">A+</div>
           </div>
       </div>

       {/* User Grid */}
       <div className="flex-1 overflow-auto border border-neutral-800 bg-black">
          <table className="w-full text-left text-xs">
              <thead className="bg-neutral-900 sticky top-0">
                  <tr>
                      <th className="p-4 font-normal text-neutral-500 w-16">AVATAR</th>
                      <th className="p-4 font-normal text-neutral-500">USER DETAILS</th>
                      <th className="p-4 font-normal text-neutral-500">ROLE</th>
                      <th className="p-4 font-normal text-neutral-500">SECURITY</th>
                      <th className="p-4 font-normal text-neutral-500">LAST ACTIVE</th>
                      <th className="p-4 font-normal text-neutral-500 text-right">ACTION</th>
                  </tr>
              </thead>
              <tbody className="divide-y divide-neutral-900">
                  {MOCK_USERS.map(user => (
                      <tr key={user.id} className="hover:bg-neutral-900/30 group">
                          <td className="p-4">
                              <div className="w-8 h-8 bg-neutral-800 flex items-center justify-center text-white font-bold border border-neutral-700">
                                  {user.name.split(' ').map(n => n[0]).join('')}
                              </div>
                          </td>
                          <td className="p-4">
                              <div className="text-white font-bold">{user.name}</div>
                              <div className="text-neutral-600 mt-1">{user.email}</div>
                          </td>
                          <td className="p-4">
                              <span className={`border px-2 py-0.5 text-[10px] font-bold ${
                                  user.role === 'ADMIN' ? 'border-white text-white' : 'border-neutral-700 text-neutral-500'
                              }`}>
                                  {user.role}
                              </span>
                          </td>
                          <td className="p-4">
                              <div className="flex items-center space-x-2 text-neutral-400">
                                  {user.tfa ? (
                                      <>
                                        <Shield size={12} className="text-white" />
                                        <span className="text-white">2FA ON</span>
                                      </>
                                  ) : (
                                      <>
                                        <Shield size={12} className="text-neutral-700" />
                                        <span className="text-neutral-700">INSECURE</span>
                                      </>
                                  )}
                              </div>
                          </td>
                          <td className="p-4 text-neutral-500">
                              <div className="flex items-center space-x-2">
                                  <Clock size={12} />
                                  <span>{user.lastActive}</span>
                              </div>
                          </td>
                          <td className="p-4 text-right">
                              <button className="text-neutral-600 hover:text-white transition-colors">
                                  <MoreHorizontal size={16} />
                              </button>
                          </td>
                      </tr>
                  ))}
              </tbody>
          </table>
       </div>
    </div>
  );
};

export default Team;
