import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Users, Plus, Trash2, Edit, DollarSign, PieChart,
  Shield, Briefcase, TrendingUp, UserCheck, UserPlus, Award
} from 'lucide-react';
import useStore from '../store/useStore';

const roleColors = {
  'CEO / Fundador': 'from-yellow-500 to-orange-500',
  'Co-Fundador': 'from-purple-500 to-pink-500',
  'Media Buyer': 'from-blue-500 to-cyan-500',
  'Copywriter / CM': 'from-green-500 to-emerald-500',
  'Diseñador': 'from-pink-500 to-rose-500',
  'Account Manager': 'from-indigo-500 to-violet-500',
  'Trafficker': 'from-orange-500 to-red-500',
};

const initialTeam = [
  { id: 1, name: 'Carlos Mendoza', role: 'CEO / Fundador', equity: 60, type: 'partner', salary: 0, clients: ['Clínica Dental Sonrisas', 'Boutique Paris'] },
  { id: 2, name: 'Ana Ramírez', role: 'Co-Fundador', equity: 40, type: 'partner', salary: 0, clients: ['Restaurante El Fuego'] },
  { id: 3, name: 'Miguel Torres', role: 'Media Buyer', equity: 0, type: 'employee', salary: 1200, clients: [] },
];

export default function TeamHubModule() {
  const { theme } = useStore();
  const [team, setTeam] = useState(initialTeam);
  const [activeTab, setActiveTab] = useState('team');
  const [monthlyRevenue, setMonthlyRevenue] = useState(8500);
  const [totalCosts, setTotalCosts] = useState(3200);

  const partners = team.filter(m => m.type === 'partner');
  const employees = team.filter(m => m.type === 'employee');
  const netProfit = monthlyRevenue - totalCosts;
  const totalEquity = partners.reduce((a, m) => a + m.equity, 0);

  return (
    <div className={`min-h-[calc(100vh-88px)] p-6 ${theme === 'dark' ? 'bg-[#0b0c10]' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className="mb-6">
        <h1 className={`text-3xl font-black tracking-tight flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          <Users className="w-8 h-8 text-teal-500" />
          Team & Partner Hub
        </h1>
        <p className={`mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
          Gestiona tu equipo, socios, equity splits y asignación de clientes.
        </p>
      </div>

      {/* Tabs */}
      <div className={`flex gap-2 mb-6 p-1 rounded-xl w-max ${theme === 'dark' ? 'bg-white/5' : 'bg-gray-100'}`}>
        {[
          { id: 'team', label: 'Mi Equipo', icon: Users },
          { id: 'equity', label: 'Equity & Ganancias', icon: PieChart },
          { id: 'roles', label: 'Roles & Permisos', icon: Shield },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? (theme === 'dark' ? 'bg-[#1a1b23] text-teal-400 shadow' : 'bg-white text-teal-600 shadow') : (theme === 'dark' ? 'text-gray-400' : 'text-gray-500')}`}>
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      {/* TEAM TAB */}
      {activeTab === 'team' && (
        <div className="space-y-6">
          {/* Partners */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className={`font-bold text-lg flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                <Award className="w-5 h-5 text-yellow-500" /> Socios (Partners)
              </h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-teal-500/10 text-teal-500 rounded-lg text-sm font-bold hover:bg-teal-500/20 transition-colors">
                <Plus className="w-4 h-4" /> Añadir Socio
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {partners.map(member => (
                <motion.div key={member.id} whileHover={{ y: -2 }}
                  className={`p-5 rounded-2xl border ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${roleColors[member.role] || 'from-gray-500 to-gray-700'} flex items-center justify-center text-white font-black text-lg`}>
                        {member.name.charAt(0)}
                      </div>
                      <div>
                        <p className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{member.name}</p>
                        <span className="text-xs px-2 py-0.5 bg-yellow-500/10 text-yellow-500 rounded-full font-medium">{member.role}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-black text-teal-500">{member.equity}%</p>
                      <p className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>Equity</p>
                    </div>
                  </div>
                  {member.clients.length > 0 && (
                    <div>
                      <p className={`text-xs font-bold mb-2 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>CLIENTES ASIGNADOS</p>
                      {member.clients.map(c => (
                        <span key={c} className={`inline-block text-xs px-2 py-1 rounded-lg mr-1 mb-1 ${theme === 'dark' ? 'bg-white/5 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>{c}</span>
                      ))}
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Employees */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className={`font-bold text-lg flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
                <Briefcase className="w-5 h-5 text-blue-500" /> Equipo / Freelancers
              </h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-blue-500/10 text-blue-500 rounded-lg text-sm font-bold hover:bg-blue-500/20 transition-colors">
                <Plus className="w-4 h-4" /> Añadir Miembro
              </button>
            </div>
            <div className={`rounded-xl border overflow-hidden ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
              <table className="w-full">
                <thead>
                  <tr className={`border-b ${theme === 'dark' ? 'border-[#2a2b36]' : 'border-gray-100'}`}>
                    {['Nombre', 'Rol', 'Salario Fijo', 'Acciones'].map(h => (
                      <th key={h} className={`text-left px-4 py-3 text-xs font-bold uppercase tracking-wider ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {employees.map(member => (
                    <tr key={member.id} className={`border-b last:border-0 ${theme === 'dark' ? 'border-[#2a2b36]' : 'border-gray-50'}`}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${roleColors[member.role] || 'from-gray-500 to-gray-700'} flex items-center justify-center text-white font-bold text-xs`}>
                            {member.name.charAt(0)}
                          </div>
                          <span className={`font-semibold text-sm ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{member.name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`text-sm ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{member.role}</span>
                      </td>
                      <td className="px-4 py-3">
                        <span className="font-bold text-green-500 text-sm">${member.salary.toLocaleString()}/mes</span>
                      </td>
                      <td className="px-4 py-3">
                        <button className="p-1.5 text-gray-400 hover:text-red-400 transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* EQUITY TAB */}
      {activeTab === 'equity' && (
        <div className="space-y-6">
          {/* Revenue Inputs */}
          <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
            <h2 className={`font-bold text-lg mb-4 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>Cálculo Mensual de Distribución</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Ingresos Brutos del Mes</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input type="number" value={monthlyRevenue} onChange={e => setMonthlyRevenue(Number(e.target.value))}
                    className={`w-full pl-9 pr-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-teal-500 text-sm font-bold ${theme === 'dark' ? 'bg-[#1a1b23] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                </div>
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Costos Totales del Mes</label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input type="number" value={totalCosts} onChange={e => setTotalCosts(Number(e.target.value))}
                    className={`w-full pl-9 pr-4 py-3 rounded-lg border outline-none focus:ring-2 focus:ring-teal-500 text-sm font-bold ${theme === 'dark' ? 'bg-[#1a1b23] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                </div>
              </div>
            </div>
            <div className={`flex justify-between items-center p-4 rounded-xl ${netProfit >= 0 ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
              <span className="font-bold text-gray-500">Ganancia Neta Disponible:</span>
              <span className={`text-2xl font-black ${netProfit >= 0 ? 'text-green-500' : 'text-red-500'}`}>${netProfit.toLocaleString()}</span>
            </div>
          </div>

          {/* Partner Distribution Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {partners.map(partner => {
              const share = netProfit * (partner.equity / 100);
              return (
                <div key={partner.id} className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${roleColors[partner.role] || 'from-gray-500 to-gray-700'} flex items-center justify-center text-white font-bold`}>
                        {partner.name.charAt(0)}
                      </div>
                      <div>
                        <p className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{partner.name}</p>
                        <p className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>{partner.equity}% del Equity</p>
                      </div>
                    </div>
                  </div>
                  <div className={`w-full rounded-full h-2 mb-2 ${theme === 'dark' ? 'bg-white/10' : 'bg-gray-200'}`}>
                    <div className="h-2 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500" style={{ width: `${partner.equity}%` }}></div>
                  </div>
                  <div className="flex justify-between items-end mt-3">
                    <span className="text-gray-500 text-sm">Le corresponde este mes:</span>
                    <span className={`text-2xl font-black ${share >= 0 ? 'text-teal-500' : 'text-red-500'}`}>${Math.round(share).toLocaleString()}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {totalEquity !== 100 && (
            <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-xl">
              <p className="text-orange-500 text-sm font-bold">⚠️ El equity total es {totalEquity}%. Debe sumar exactamente 100% entre todos los socios.</p>
            </div>
          )}
        </div>
      )}

      {/* ROLES & PERMISSIONS TAB */}
      {activeTab === 'roles' && (
        <div className="space-y-4 max-w-3xl">
          <p className={`text-sm mb-6 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
            Define qué módulos puede ver cada miembro del equipo cuando acceda a MakiOS.
          </p>
          {[
            { role: 'CEO / Fundador', access: ['Todo', 'Admin', 'CRM', 'Financiero', 'Equipo', 'Playbook', 'Contenido', 'Ads'], color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
            { role: 'Media Buyer', access: ['Ads Manager', 'ROAS Simulator', 'Analíticas', 'God\'s Eye'], color: 'text-blue-500', bg: 'bg-blue-500/10' },
            { role: 'Copywriter / CM', access: ['Generador de Contenido', 'Planificador', 'CM Brain', 'Viral Music'], color: 'text-green-500', bg: 'bg-green-500/10' },
            { role: 'Account Manager', access: ['CRM', 'Portal del Cliente', 'Reportes', 'Playbook'], color: 'text-purple-500', bg: 'bg-purple-500/10' },
            { role: 'Diseñador', access: ['Estudio Creativo', 'Planificador', 'Recursos de Marca'], color: 'text-pink-500', bg: 'bg-pink-500/10' },
          ].map((roleConfig, i) => (
            <div key={i} className={`p-5 rounded-xl border ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
              <div className="flex items-center justify-between mb-3">
                <span className={`text-sm font-black px-3 py-1 rounded-full ${roleConfig.bg} ${roleConfig.color}`}>{roleConfig.role}</span>
                <button className="text-xs text-indigo-500 hover:underline flex items-center gap-1">
                  <Edit className="w-3 h-3" /> Editar Permisos
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {roleConfig.access.map(perm => (
                  <span key={perm} className={`text-xs px-3 py-1 rounded-lg font-medium flex items-center gap-1 ${theme === 'dark' ? 'bg-white/5 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>
                    <UserCheck className="w-3 h-3 text-green-500" /> {perm}
                  </span>
                ))}
              </div>
            </div>
          ))}

          <div className={`p-5 rounded-xl border border-dashed text-center ${theme === 'dark' ? 'border-[#2a2b36]' : 'border-gray-300'}`}>
            <p className="text-gray-500 text-sm">La gestión de permisos en tiempo real estará disponible al conectar Supabase Auth.</p>
          </div>
        </div>
      )}
    </div>
  );
}
