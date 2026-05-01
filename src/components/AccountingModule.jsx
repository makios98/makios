import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Receipt, Plus, Download, Send, DollarSign, Calendar,
  CheckCircle2, Clock, XCircle, TrendingUp, TrendingDown,
  FileText, PieChart, CreditCard, BarChart2, X, Printer
} from 'lucide-react';
import useStore from '../store/useStore';
import { useLocalStorage } from '../hooks/useLocalStorage';

const mockInvoices = [
  { id: 'INV-001', client: 'Clínica Dental Sonrisas', amount: 1200, date: '2024-11-01', due: '2024-11-15', status: 'paid', services: ['Gestión de Redes Sociales', 'Diseño de 12 Posts'] },
  { id: 'INV-002', client: 'Restaurante El Fuego', amount: 800, date: '2024-11-01', due: '2024-11-15', status: 'pending', services: ['Community Manager', 'Story Ads'] },
  { id: 'INV-003', client: 'Boutique Paris', amount: 2500, date: '2024-10-01', due: '2024-10-15', status: 'paid', services: ['Meta Ads', 'Branding', 'SEO'] },
  { id: 'INV-004', client: 'Tech Startup XYZ', amount: 5000, date: '2024-10-01', due: '2024-10-15', status: 'overdue', services: ['Consultoría Estratégica'] },
];

const mockExpenses = [
  { id: 1, concept: 'MakiOS Agency Plan', amount: 99, category: 'Software', date: '2024-11-01', recurring: true },
  { id: 2, concept: 'Canva Pro', amount: 13, category: 'Software', date: '2024-11-01', recurring: true },
  { id: 3, concept: 'Meta Ads (Auto-inversión)', amount: 300, category: 'Publicidad', date: '2024-11-05', recurring: false },
  { id: 4, concept: 'Reunión con cliente (almuerzo)', amount: 45, category: 'Representación', date: '2024-11-10', recurring: false },
  { id: 5, concept: 'Internet Oficina', amount: 60, category: 'Operativo', date: '2024-11-01', recurring: true },
  { id: 6, concept: 'Freelancer (Diseñador)', amount: 400, category: 'Nómina', date: '2024-11-15', recurring: false },
];

const categories = ['Software', 'Publicidad', 'Nómina', 'Representación', 'Operativo', 'Legal', 'Otro'];
const categoryColors = {
  Software: 'text-blue-500 bg-blue-500/10',
  Publicidad: 'text-orange-500 bg-orange-500/10',
  Nómina: 'text-green-500 bg-green-500/10',
  Representación: 'text-purple-500 bg-purple-500/10',
  Operativo: 'text-gray-400 bg-gray-500/10',
  Legal: 'text-red-500 bg-red-500/10',
  Otro: 'text-yellow-500 bg-yellow-500/10',
};

const statusConfig = {
  paid: { label: 'Pagada', color: 'text-green-500 bg-green-500/10', icon: CheckCircle2 },
  pending: { label: 'Pendiente', color: 'text-orange-500 bg-orange-500/10', icon: Clock },
  overdue: { label: 'Vencida', color: 'text-red-500 bg-red-500/10', icon: XCircle },
};

export default function AccountingModule() {
  const { theme } = useStore();
  const [activeTab, setActiveTab] = useState('invoices');
  const [invoices, setInvoices] = useLocalStorage('makios_invoices', mockInvoices);
  const [expenses, setExpenses] = useLocalStorage('makios_expenses', mockExpenses);
  const [showNewExpense, setShowNewExpense] = useState(false);
  const [showNewInvoice, setShowNewInvoice] = useState(false);
  const [newExpense, setNewExpense] = useState({ concept: '', amount: '', category: 'Software', date: new Date().toISOString().split('T')[0] });
  const [newInvoice, setNewInvoice] = useState({ client: '', services: '', amount: '', due: '' });
  const [notification, setNotification] = useState('');

  const totalRevenue = invoices.filter(i => i.status === 'paid').reduce((a, i) => a + i.amount, 0);
  const totalPending = invoices.filter(i => i.status === 'pending').reduce((a, i) => a + i.amount, 0);
  const totalOverdue = invoices.filter(i => i.status === 'overdue').reduce((a, i) => a + i.amount, 0);
  const totalExpenses = expenses.reduce((a, e) => a + e.amount, 0);
  const netProfit = totalRevenue - totalExpenses;

  const notify = (msg) => { setNotification(msg); setTimeout(() => setNotification(''), 3000); };

  const expenseByCategory = categories.map(cat => ({
    cat,
    total: expenses.filter(e => e.category === cat).reduce((a, e) => a + e.amount, 0)
  })).filter(c => c.total > 0);

  const handleAddExpense = () => {
    if (!newExpense.concept || !newExpense.amount) return;
    const updated = [...expenses, { ...newExpense, id: Date.now(), amount: Number(newExpense.amount), recurring: false }];
    setExpenses(updated);
    setNewExpense({ concept: '', amount: '', category: 'Software', date: new Date().toISOString().split('T')[0] });
    setShowNewExpense(false);
    notify('✅ Gasto registrado correctamente');
  };

  const handleAddInvoice = () => {
    if (!newInvoice.client || !newInvoice.amount) return;
    const nextNum = String(invoices.length + 1).padStart(3, '0');
    const today = new Date().toISOString().split('T')[0];
    const updated = [...invoices, {
      id: `INV-${nextNum}`,
      client: newInvoice.client,
      amount: Number(newInvoice.amount),
      date: today,
      due: newInvoice.due || today,
      status: 'pending',
      services: newInvoice.services ? newInvoice.services.split(',').map(s => s.trim()) : ['Servicio de Marketing']
    }];
    setInvoices(updated);
    setNewInvoice({ client: '', services: '', amount: '', due: '' });
    setShowNewInvoice(false);
    notify('✅ Factura creada correctamente');
  };

  const handleMarkPaid = (id) => {
    setInvoices(invoices.map(inv => inv.id === id ? { ...inv, status: 'paid' } : inv));
    notify('✅ Factura marcada como pagada');
  };

  const handleDeleteInvoice = (id) => {
    setInvoices(invoices.filter(inv => inv.id !== id));
    notify('🗑️ Factura eliminada');
  };

  const dark = theme === 'dark';
  const cardBase = `rounded-2xl border ${dark ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`;

  return (
    <div className={`min-h-[calc(100vh-88px)] p-6 ${dark ? 'bg-[#0b0c10]' : 'bg-gray-50'}`}>
      {/* Toast */}
      <AnimatePresence>
        {notification && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50 px-5 py-3 bg-emerald-600 text-white rounded-xl shadow-2xl font-medium text-sm">
            {notification}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mb-6">
        <h1 className={`text-3xl font-black flex items-center gap-2 ${dark ? 'text-white' : 'text-gray-900'}`}>
          <Receipt className="w-8 h-8 text-emerald-500" /> Centro Contable
        </h1>
        <p className={`mt-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Facturación, gastos y estado financiero de tu agencia en tiempo real.</p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        {[
          { label: 'Cobrado', value: `$${totalRevenue.toLocaleString()}`, icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-500/10' },
          { label: 'Por Cobrar', value: `$${totalPending.toLocaleString()}`, icon: Clock, color: 'text-orange-500', bg: 'bg-orange-500/10' },
          { label: 'Vencido', value: `$${totalOverdue.toLocaleString()}`, icon: XCircle, color: 'text-red-500', bg: 'bg-red-500/10' },
          { label: 'Gastos', value: `$${totalExpenses.toLocaleString()}`, icon: TrendingDown, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Utilidad Neta', value: `$${netProfit.toLocaleString()}`, icon: TrendingUp, color: netProfit >= 0 ? 'text-emerald-500' : 'text-red-500', bg: netProfit >= 0 ? 'bg-emerald-500/10' : 'bg-red-500/10' },
        ].map((kpi, i) => (
          <div key={i} className={`p-4 ${cardBase}`}>
            <div className={`w-9 h-9 rounded-lg ${kpi.bg} flex items-center justify-center mb-2`}>
              <kpi.icon className={`w-4 h-4 ${kpi.color}`} />
            </div>
            <p className={`text-xl font-black ${dark ? 'text-white' : 'text-gray-900'}`}>{kpi.value}</p>
            <p className={`text-xs mt-0.5 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className={`flex gap-2 mb-6 p-1 rounded-xl w-max ${dark ? 'bg-white/5' : 'bg-gray-100'}`}>
        {[
          { id: 'invoices', label: 'Facturas', icon: FileText },
          { id: 'expenses', label: 'Gastos', icon: CreditCard },
          { id: 'pl', label: 'P&L Dashboard', icon: BarChart2 },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? (dark ? 'bg-[#1a1b23] text-emerald-400 shadow' : 'bg-white text-emerald-600 shadow') : (dark ? 'text-gray-400' : 'text-gray-500')}`}>
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      {/* INVOICES TAB */}
      {activeTab === 'invoices' && (
        <div className={cardBase}>
          <div className={`flex justify-between items-center p-4 border-b ${dark ? 'border-[#2a2b36]' : 'border-gray-100'}`}>
            <h2 className={`font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>Todas las Facturas ({invoices.length})</h2>
            <button onClick={() => setShowNewInvoice(true)}
              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-lg transition-colors">
              <Plus className="w-4 h-4" /> Nueva Factura
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className={`border-b ${dark ? 'border-[#2a2b36]' : 'border-gray-100'}`}>
                  {['Nº', 'Cliente', 'Servicios', 'Monto', 'Fecha Emisión', 'Vencimiento', 'Estado', 'Acciones'].map(h => (
                    <th key={h} className={`text-left px-4 py-3 text-xs font-bold uppercase tracking-wider ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {invoices.map(inv => {
                  const st = statusConfig[inv.status];
                  return (
                    <tr key={inv.id} className={`border-b last:border-0 transition-colors ${dark ? 'border-[#2a2b36] hover:bg-white/2' : 'border-gray-50 hover:bg-gray-50'}`}>
                      <td className="px-4 py-3 text-sm font-mono font-bold text-emerald-500">{inv.id}</td>
                      <td className={`px-4 py-3 text-sm font-semibold ${dark ? 'text-white' : 'text-gray-900'}`}>{inv.client}</td>
                      <td className={`px-4 py-3 text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{inv.services.join(', ')}</td>
                      <td className={`px-4 py-3 text-sm font-black ${dark ? 'text-white' : 'text-gray-900'}`}>${inv.amount.toLocaleString()}</td>
                      <td className={`px-4 py-3 text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{inv.date}</td>
                      <td className={`px-4 py-3 text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{inv.due}</td>
                      <td className="px-4 py-3">
                        <span className={`inline-flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${st.color}`}>
                          <st.icon className="w-3 h-3" /> {st.label}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          {inv.status !== 'paid' && (
                            <button onClick={() => handleMarkPaid(inv.id)}
                              className="p-1.5 rounded text-xs bg-green-500/10 text-green-500 hover:bg-green-500/20" title="Marcar como pagada">
                              <CheckCircle2 className="w-3 h-3" />
                            </button>
                          )}
                          <button onClick={() => handleDeleteInvoice(inv.id)}
                            className={`p-1.5 rounded text-xs ${dark ? 'bg-white/5 text-gray-400 hover:text-red-400' : 'bg-gray-100 text-gray-500 hover:text-red-500'}`} title="Eliminar">
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* EXPENSES TAB */}
      {activeTab === 'expenses' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <p className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{expenses.length} gastos registrados este mes</p>
            <button onClick={() => setShowNewExpense(!showNewExpense)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg transition-colors">
              <Plus className="w-4 h-4" /> Registrar Gasto
            </button>
          </div>

          <AnimatePresence>
            {showNewExpense && (
              <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                className={`p-5 ${cardBase}`}>
                <h3 className={`font-bold mb-4 ${dark ? 'text-white' : 'text-gray-900'}`}>Nuevo Gasto</h3>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                  <input placeholder="Concepto" value={newExpense.concept} onChange={e => setNewExpense({ ...newExpense, concept: e.target.value })}
                    className={`col-span-2 px-3 py-2 rounded-lg border text-sm outline-none ${dark ? 'bg-[#1a1b23] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                  <div className="relative">
                    <DollarSign className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-500" />
                    <input type="number" placeholder="Monto" value={newExpense.amount} onChange={e => setNewExpense({ ...newExpense, amount: e.target.value })}
                      className={`w-full pl-6 pr-3 py-2 rounded-lg border text-sm outline-none ${dark ? 'bg-[#1a1b23] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                  </div>
                  <select value={newExpense.category} onChange={e => setNewExpense({ ...newExpense, category: e.target.value })}
                    className={`px-3 py-2 rounded-lg border text-sm outline-none ${dark ? 'bg-[#1a1b23] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`}>
                    {categories.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="flex gap-3 mt-3">
                  <button onClick={handleAddExpense} className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-lg">Guardar</button>
                  <button onClick={() => setShowNewExpense(false)} className={`px-4 py-2 text-sm font-medium rounded-lg ${dark ? 'bg-white/5 text-gray-400' : 'bg-gray-100 text-gray-500'}`}>Cancelar</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className={cardBase}>
            <table className="w-full">
              <thead>
                <tr className={`border-b ${dark ? 'border-[#2a2b36]' : 'border-gray-100'}`}>
                  {['Concepto', 'Categoría', 'Fecha', 'Recurrente', 'Monto'].map(h => (
                    <th key={h} className={`text-left px-4 py-3 text-xs font-bold uppercase tracking-wider ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {expenses.map(exp => (
                  <tr key={exp.id} className={`border-b last:border-0 ${dark ? 'border-[#2a2b36]' : 'border-gray-50'}`}>
                    <td className={`px-4 py-3 text-sm font-medium ${dark ? 'text-gray-200' : 'text-gray-800'}`}>{exp.concept}</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${categoryColors[exp.category] || 'text-gray-400 bg-gray-500/10'}`}>{exp.category}</span>
                    </td>
                    <td className={`px-4 py-3 text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{exp.date}</td>
                    <td className="px-4 py-3">
                      {exp.recurring ? <span className="text-xs text-cyan-500 font-bold">↺ Mensual</span> : <span className={`text-xs ${dark ? 'text-gray-600' : 'text-gray-400'}`}>—</span>}
                    </td>
                    <td className={`px-4 py-3 text-sm font-bold text-red-500`}>-${exp.amount.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* P&L TAB */}
      {activeTab === 'pl' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className={`p-6 ${cardBase}`}>
            <h3 className={`font-bold text-lg mb-5 ${dark ? 'text-white' : 'text-gray-900'}`}>Estado de Resultados — Noviembre 2024</h3>
            <div className="space-y-3">
              <div className={`p-3 rounded-xl ${dark ? 'bg-green-500/10' : 'bg-green-50'}`}>
                <p className="text-xs font-bold text-green-500 uppercase tracking-wider mb-2">INGRESOS</p>
                {invoices.filter(i => i.status === 'paid').map(inv => (
                  <div key={inv.id} className="flex justify-between text-sm py-1">
                    <span className={dark ? 'text-gray-300' : 'text-gray-700'}>{inv.client}</span>
                    <span className="text-green-500 font-bold">+${inv.amount.toLocaleString()}</span>
                  </div>
                ))}
                <div className={`flex justify-between font-black pt-2 mt-2 border-t ${dark ? 'border-green-500/20 text-white' : 'border-green-200 text-gray-900'}`}>
                  <span>Total Ingresos</span><span className="text-green-500">${totalRevenue.toLocaleString()}</span>
                </div>
              </div>

              <div className={`p-3 rounded-xl ${dark ? 'bg-red-500/10' : 'bg-red-50'}`}>
                <p className="text-xs font-bold text-red-500 uppercase tracking-wider mb-2">GASTOS / COSTOS</p>
                {expenseByCategory.map(({ cat, total }) => (
                  <div key={cat} className="flex justify-between text-sm py-1">
                    <span className={dark ? 'text-gray-300' : 'text-gray-700'}>{cat}</span>
                    <span className="text-red-500 font-bold">-${total.toLocaleString()}</span>
                  </div>
                ))}
                <div className={`flex justify-between font-black pt-2 mt-2 border-t ${dark ? 'border-red-500/20 text-white' : 'border-red-200 text-gray-900'}`}>
                  <span>Total Gastos</span><span className="text-red-500">-${totalExpenses.toLocaleString()}</span>
                </div>
              </div>

              <div className={`p-4 rounded-xl border-2 ${netProfit >= 0 ? 'border-emerald-500/30 bg-emerald-500/10' : 'border-red-500/30 bg-red-500/10'}`}>
                <div className="flex justify-between items-center">
                  <span className={`font-black text-lg ${dark ? 'text-white' : 'text-gray-900'}`}>UTILIDAD NETA</span>
                  <span className={`text-3xl font-black ${netProfit >= 0 ? 'text-emerald-500' : 'text-red-500'}`}>${netProfit.toLocaleString()}</span>
                </div>
                <p className={`text-xs mt-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Margen: {totalRevenue > 0 ? Math.round((netProfit / totalRevenue) * 100) : 0}%</p>
              </div>
            </div>
          </div>

          <div className={`p-6 ${cardBase}`}>
            <h3 className={`font-bold text-lg mb-5 ${dark ? 'text-white' : 'text-gray-900'}`}>Distribución de Gastos</h3>
            <div className="space-y-3">
              {expenseByCategory.map(({ cat, total }) => {
                const pct = totalExpenses > 0 ? Math.round((total / totalExpenses) * 100) : 0;
                return (
                  <div key={cat}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className={`font-medium ${dark ? 'text-gray-300' : 'text-gray-700'}`}>{cat}</span>
                      <span className={`font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>${total} ({pct}%)</span>
                    </div>
                    <div className={`w-full rounded-full h-2 ${dark ? 'bg-white/10' : 'bg-gray-200'}`}>
                      <div className="h-2 rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
            <div className={`mt-6 p-4 rounded-xl text-center ${dark ? 'bg-white/5' : 'bg-gray-50'}`}>
              <p className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>Gráficas históricas de 12 meses disponibles al conectar Supabase</p>
            </div>
          </div>
        </div>
      )}
      {/* New Invoice Modal */}
      <AnimatePresence>
        {showNewInvoice && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={e => e.target === e.currentTarget && setShowNewInvoice(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl ${dark ? 'bg-[#1a1b23] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
              <div className="flex justify-between items-center mb-5">
                <h3 className={`font-black text-lg ${dark ? 'text-white' : 'text-gray-900'}`}>Nueva Factura</h3>
                <button onClick={() => setShowNewInvoice(false)} className="p-1 text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-4">
                {[
                  { label: 'Cliente *', key: 'client', placeholder: 'Restaurante El Fuego' },
                  { label: 'Servicios (separados por coma)', key: 'services', placeholder: 'Community Manager, Story Ads' },
                ].map(f => (
                  <div key={f.key}>
                    <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>{f.label}</label>
                    <input type="text" placeholder={f.placeholder} value={newInvoice[f.key]}
                      onChange={e => setNewInvoice(p => ({ ...p, [f.key]: e.target.value }))}
                      className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-emerald-500 ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                  </div>
                ))}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Monto ($) *</label>
                    <input type="number" placeholder="1200" value={newInvoice.amount}
                      onChange={e => setNewInvoice(p => ({ ...p, amount: e.target.value }))}
                      className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-emerald-500 ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                  </div>
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Fecha vencimiento</label>
                    <input type="date" value={newInvoice.due}
                      onChange={e => setNewInvoice(p => ({ ...p, due: e.target.value }))}
                      className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-emerald-500 ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={handleAddInvoice} disabled={!newInvoice.client || !newInvoice.amount}
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-bold rounded-xl transition-colors">
                  Crear Factura
                </button>
                <button onClick={() => setShowNewInvoice(false)}
                  className={`px-5 py-3 rounded-xl border font-medium text-sm ${dark ? 'border-[#2a2b36] text-gray-400' : 'border-gray-300 text-gray-600'}`}>
                  Cancelar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
