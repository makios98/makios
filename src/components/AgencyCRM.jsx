import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, Search, Plus, MoreVertical, Phone, Mail, 
  DollarSign, TrendingUp, Clock, CheckCircle2, X,
  Trash2, Edit, FileText
} from 'lucide-react';
import useStore from '../store/useStore';
import { useLocalStorage } from '../hooks/useLocalStorage';

const COLUMNS = [
  { id: 'lead', title: 'Prospectos Nuevos', color: 'bg-blue-500' },
  { id: 'contacted', title: 'Contactados', color: 'bg-yellow-500' },
  { id: 'meeting', title: 'Reunión Agendada', color: 'bg-purple-500' },
  { id: 'proposal', title: 'Propuesta Enviada', color: 'bg-orange-500' },
  { id: 'closed_won', title: 'Clientes Cerrados', color: 'bg-green-500' },
];

const INITIAL_DEALS = [
  { id: 1, title: 'Rediseño Web & SEO', client: 'Clínica Dental Sonrisas', value: 2500, column: 'lead', date: '2024-11-15', phone: '+57 300 123 4567', email: 'dental@sonrisas.com' },
  { id: 2, title: 'Gestión Redes Sociales', client: 'Restaurante El Fuego', value: 1200, column: 'contacted', date: '2024-11-14', phone: '+57 310 987 6543', email: 'info@elfuego.com' },
  { id: 3, title: 'Campaña Meta Ads', client: 'Boutique Paris', value: 800, column: 'meeting', date: '2024-11-16', phone: '+57 320 456 7890', email: 'paris@boutique.com' },
  { id: 4, title: 'Consultoría Estratégica', client: 'Tech Startup XYZ', value: 5000, column: 'proposal', date: '2024-11-10', phone: '+57 315 234 5678', email: 'hello@techxyz.com' },
  { id: 5, title: 'Branding Completo', client: 'Café de Autor', value: 3500, column: 'closed_won', date: '2024-11-08', phone: '+57 301 345 6789', email: 'cafe@autor.com' },
];

const EMPTY_DEAL = { title: '', client: '', value: '', column: 'lead', phone: '', email: '' };

export default function AgencyCRM() {
  const { theme } = useStore();
  const [deals, setDeals] = useLocalStorage('makios_crm_deals', INITIAL_DEALS);
  const [draggedDeal, setDraggedDeal] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newDeal, setNewDeal] = useState(EMPTY_DEAL);
  const [editingId, setEditingId] = useState(null);
  const [showNotes, setShowNotes] = useState(null);
  const [notification, setNotification] = useState('');

  const dark = theme === 'dark';
  const card = `rounded-2xl border ${dark ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`;

  const notify = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(''), 3000);
  };

  const handleDragStart = (e, deal) => setDraggedDeal(deal);
  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (e, columnId) => {
    e.preventDefault();
    if (!draggedDeal || draggedDeal.column === columnId) return;
    setDeals(deals.map(d => d.id === draggedDeal.id ? { ...d, column: columnId } : d));
    notify(`✅ "${draggedDeal.title}" movido a ${COLUMNS.find(c => c.id === columnId)?.title}`);
    setDraggedDeal(null);
  };

  const handleSaveDeal = () => {
    if (!newDeal.title || !newDeal.client) return;
    if (editingId) {
      setDeals(deals.map(d => d.id === editingId ? { ...d, ...newDeal, value: Number(newDeal.value) } : d));
      notify('✅ Trato actualizado correctamente');
    } else {
      const id = Date.now();
      setDeals([...deals, { ...newDeal, id, value: Number(newDeal.value), date: new Date().toISOString().split('T')[0] }]);
      notify('✅ Nuevo trato añadido al CRM');
    }
    setShowModal(false);
    setNewDeal(EMPTY_DEAL);
    setEditingId(null);
  };

  const handleEdit = (deal) => {
    setNewDeal({ ...deal, value: deal.value.toString() });
    setEditingId(deal.id);
    setShowModal(true);
  };

  const handleDelete = (id, title) => {
    if (window.confirm(`¿Eliminar "${title}"?`)) {
      setDeals(deals.filter(d => d.id !== id));
      notify('🗑️ Trato eliminado');
    }
  };

  const filtered = deals.filter(d =>
    d.client.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPipeline = deals.filter(d => d.column !== 'closed_won').reduce((a, d) => a + Number(d.value), 0);
  const totalClosed = deals.filter(d => d.column === 'closed_won').reduce((a, d) => a + Number(d.value), 0);
  const closeRate = deals.length > 0 ? Math.round((deals.filter(d => d.column === 'closed_won').length / deals.length) * 100) : 0;

  return (
    <div className={`min-h-[calc(100vh-88px)] p-6 ${dark ? 'bg-[#0b0c10]' : 'bg-gray-50'}`}>
      {/* Toast Notification */}
      <AnimatePresence>
        {notification && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50 px-5 py-3 bg-indigo-600 text-white rounded-xl shadow-2xl font-medium text-sm">
            {notification}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className={`text-3xl font-black flex items-center gap-2 ${dark ? 'text-white' : 'text-gray-900'}`}>
            <Users className="w-8 h-8 text-indigo-500" /> MakiOS CRM
          </h1>
          <p className={`mt-1 text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Pipeline de ventas · Los datos se guardan automáticamente</p>
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className={`flex items-center px-4 py-2 rounded-lg border flex-1 md:w-64 ${dark ? 'bg-[#1a1b23] border-[#2a2b36]' : 'bg-white border-gray-300'}`}>
            <Search className="w-4 h-4 text-gray-400 mr-2" />
            <input type="text" placeholder="Buscar cliente..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
              className="bg-transparent border-none outline-none text-sm w-full dark:text-white" />
          </div>
          <button onClick={() => { setNewDeal(EMPTY_DEAL); setEditingId(null); setShowModal(true); }}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors">
            <Plus className="w-4 h-4" /> Nuevo Trato
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { title: 'Pipeline Activo', value: `$${totalPipeline.toLocaleString()}`, icon: TrendingUp, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { title: 'Ingresos Cerrados', value: `$${totalClosed.toLocaleString()}`, icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-500/10' },
          { title: 'Tratos Totales', value: deals.length, icon: FileText, color: 'text-purple-500', bg: 'bg-purple-500/10' },
          { title: 'Tasa de Cierre', value: `${closeRate}%`, icon: TrendingUp, color: 'text-orange-500', bg: 'bg-orange-500/10' },
        ].map((kpi, i) => (
          <div key={i} className={`p-4 ${card}`}>
            <div className={`w-9 h-9 rounded-lg ${kpi.bg} flex items-center justify-center mb-2`}>
              <kpi.icon className={`w-4 h-4 ${kpi.color}`} />
            </div>
            <p className={`text-xl font-black ${dark ? 'text-white' : 'text-gray-900'}`}>{kpi.value}</p>
            <p className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{kpi.title}</p>
          </div>
        ))}
      </div>

      {/* Kanban */}
      <div className="flex overflow-x-auto pb-4 gap-5 min-h-[480px]">
        {COLUMNS.map(col => {
          const colDeals = filtered.filter(d => d.column === col.id);
          const colValue = colDeals.reduce((a, d) => a + Number(d.value), 0);
          return (
            <div key={col.id} onDragOver={handleDragOver} onDrop={e => handleDrop(e, col.id)}
              className={`flex-none w-[300px] rounded-xl ${dark ? 'bg-[#121318]/60' : 'bg-gray-100/60'}`}>
              <div className="p-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full ${col.color}`} />
                  <h3 className={`font-bold text-sm ${dark ? 'text-white' : 'text-gray-800'}`}>{col.title}</h3>
                  <span className="text-xs text-gray-500">({colDeals.length})</span>
                </div>
                <span className="text-xs font-semibold text-gray-500">${colValue.toLocaleString()}</span>
              </div>

              <div className="px-2 pb-2 space-y-2 min-h-32">
                {colDeals.map(deal => (
                  <div key={deal.id} draggable onDragStart={e => handleDragStart(e, deal)}
                    className={`p-4 rounded-xl border cursor-grab active:cursor-grabbing hover:border-indigo-500 transition-all ${dark ? 'bg-[#1a1b23] border-[#2a2b36]' : 'bg-white border-gray-200 shadow-sm'}`}>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className={`font-bold text-sm leading-tight flex-1 ${dark ? 'text-gray-100' : 'text-gray-900'}`}>{deal.title}</h4>
                      <div className="flex gap-1 ml-2">
                        <button onClick={() => handleEdit(deal)} className="p-1 text-gray-400 hover:text-indigo-400 transition-colors">
                          <Edit className="w-3 h-3" />
                        </button>
                        <button onClick={() => handleDelete(deal.id, deal.title)} className="p-1 text-gray-400 hover:text-red-400 transition-colors">
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <p className={`text-xs font-medium mb-3 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>{deal.client}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1">
                        {deal.phone && (
                          <a href={`tel:${deal.phone}`} className={`p-1.5 rounded-md transition-colors ${dark ? 'bg-gray-800 text-gray-400 hover:text-white' : 'bg-gray-100 text-gray-500 hover:text-gray-900'}`}>
                            <Phone className="w-3 h-3" />
                          </a>
                        )}
                        {deal.email && (
                          <a href={`mailto:${deal.email}`} className={`p-1.5 rounded-md transition-colors ${dark ? 'bg-gray-800 text-gray-400 hover:text-white' : 'bg-gray-100 text-gray-500 hover:text-gray-900'}`}>
                            <Mail className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                      <span className="text-sm font-bold text-green-500">${Number(deal.value).toLocaleString()}</span>
                    </div>
                    <p className={`text-xs mt-2 flex items-center gap-1 ${dark ? 'text-gray-600' : 'text-gray-400'}`}>
                      <Clock className="w-3 h-3" /> {deal.date}
                    </p>
                  </div>
                ))}
                {colDeals.length === 0 && (
                  <div className={`h-20 rounded-xl border-2 border-dashed flex items-center justify-center text-xs ${dark ? 'border-[#2a2b36] text-gray-700' : 'border-gray-300 text-gray-400'}`}>
                    Soltar aquí
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* New/Edit Deal Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setShowModal(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className={`w-full max-w-md rounded-2xl border p-6 ${dark ? 'bg-[#1a1b23] border-[#2a2b36]' : 'bg-white border-gray-200'} shadow-2xl`}>
              <div className="flex justify-between items-center mb-5">
                <h3 className={`font-black text-lg ${dark ? 'text-white' : 'text-gray-900'}`}>
                  {editingId ? 'Editar Trato' : 'Nuevo Trato'}
                </h3>
                <button onClick={() => setShowModal(false)} className="p-1 text-gray-400 hover:text-gray-600"><X className="w-5 h-5" /></button>
              </div>

              <div className="space-y-4">
                {[
                  { label: 'Nombre del Servicio / Trato *', key: 'title', placeholder: 'Ej: Gestión de Redes Sociales' },
                  { label: 'Nombre del Cliente / Empresa *', key: 'client', placeholder: 'Ej: Restaurante El Fuego' },
                  { label: 'Teléfono', key: 'phone', placeholder: '+57 300 123 4567' },
                  { label: 'Email', key: 'email', placeholder: 'contacto@empresa.com' },
                ].map(field => (
                  <div key={field.key}>
                    <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>{field.label}</label>
                    <input type="text" placeholder={field.placeholder} value={newDeal[field.key] || ''}
                      onChange={e => setNewDeal(prev => ({ ...prev, [field.key]: e.target.value }))}
                      className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-indigo-500 ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                  </div>
                ))}

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Valor del Contrato ($)</label>
                    <input type="number" placeholder="1500" value={newDeal.value || ''}
                      onChange={e => setNewDeal(prev => ({ ...prev, value: e.target.value }))}
                      className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-indigo-500 ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                  </div>
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Etapa del Pipeline</label>
                    <select value={newDeal.column} onChange={e => setNewDeal(prev => ({ ...prev, column: e.target.value }))}
                      className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-indigo-500 ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`}>
                      {COLUMNS.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button onClick={handleSaveDeal}
                  disabled={!newDeal.title || !newDeal.client}
                  className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold rounded-xl transition-colors">
                  {editingId ? 'Guardar Cambios' : 'Añadir al CRM'}
                </button>
                <button onClick={() => setShowModal(false)}
                  className={`px-5 py-3 rounded-xl border font-medium text-sm ${dark ? 'border-[#2a2b36] text-gray-400 hover:text-white' : 'border-gray-300 text-gray-600'}`}>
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
