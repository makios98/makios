import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Star, Search, Plus, TrendingUp, Users, DollarSign,
  Instagram, Youtube, ExternalLink, Filter, MessageSquare,
  CheckCircle2, Clock, XCircle, BarChart2, Target, Mail
} from 'lucide-react';
import useStore from '../store/useStore';
import { useLocalStorage } from '../hooks/useLocalStorage';

const influencers = [
  { id: 1, name: 'Valentina Torres', handle: '@val.lifestyle', platform: 'instagram', niche: 'Lifestyle', country: 'Colombia', followers: 125000, er: 4.8, pricePost: 350, priceStory: 120, status: 'available', rating: 4.9, img: '👩🏻' },
  { id: 2, name: 'Carlos Fitness', handle: '@carlosfitpro', platform: 'instagram', niche: 'Fitness', country: 'México', followers: 89000, er: 6.2, pricePost: 280, priceStory: 90, status: 'in_campaign', rating: 4.7, img: '💪' },
  { id: 3, name: 'Ana Gastronomía', handle: '@anapetit', platform: 'tiktok', niche: 'Food', country: 'Argentina', followers: 340000, er: 9.1, pricePost: 800, priceStory: 300, status: 'available', rating: 4.8, img: '👩🏽‍🍳' },
  { id: 4, name: 'TechWithMiguel', handle: '@migueltech', platform: 'youtube', niche: 'Tech', country: 'España', followers: 55000, er: 3.4, pricePost: 500, priceStory: 0, status: 'negotiating', rating: 4.5, img: '🧑🏻‍💻' },
  { id: 5, name: 'Sofía Beauty', handle: '@sofiaglam', platform: 'instagram', niche: 'Beauty', country: 'Colombia', followers: 220000, er: 5.7, pricePost: 600, priceStory: 200, status: 'available', rating: 5.0, img: '💄' },
  { id: 6, name: 'PapasDePapa', handle: '@papasde', platform: 'tiktok', niche: 'Humor', country: 'México', followers: 890000, er: 11.2, pricePost: 2000, priceStory: 800, status: 'available', rating: 4.3, img: '😂' },
];

const campaigns = [
  { id: 1, name: 'Lanzamiento Colección Primavera', client: 'Boutique Paris', influencer: 'Valentina Torres', budget: 1500, spent: 820, reach: 68000, clicks: 2340, conversions: 89, status: 'active', start: '2024-11-01', end: '2024-11-30' },
  { id: 2, name: 'Promo Menú Especial', client: 'Restaurante El Fuego', influencer: 'Ana Gastronomía', budget: 800, spent: 800, reach: 145000, clicks: 4100, conversions: 210, status: 'completed', start: '2024-10-01', end: '2024-10-31' },
];

const platformIcon = (p) => {
  if (p === 'instagram') return <Instagram className="w-4 h-4 text-pink-500" />;
  if (p === 'youtube') return <Youtube className="w-4 h-4 text-red-500" />;
  return <Star className="w-4 h-4 text-cyan-500" />;
};

const statusConfig = {
  available: { label: 'Disponible', color: 'text-green-500 bg-green-500/10' },
  in_campaign: { label: 'En Campaña', color: 'text-blue-500 bg-blue-500/10' },
  negotiating: { label: 'Negociando', color: 'text-orange-500 bg-orange-500/10' },
};

export default function InfluencerHubModule() {
  const { theme } = useStore();
  const [activeTab, setActiveTab] = useState('database');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterNiche, setFilterNiche] = useState('Todos');
  const [filterPlatform, setFilterPlatform] = useState('Todos');
  const [selectedInfluencer, setSelectedInfluencer] = useState(null);
  
  const [influencersData, setInfluencersData] = useLocalStorage('makios_influencers', influencers);
  const [campaignsData, setCampaignsData] = useLocalStorage('makios_influencers_campaigns', campaigns);
  
  const [showNewInfluencer, setShowNewInfluencer] = useState(false);
  const [newInfluencer, setNewInfluencer] = useState({ name: '', handle: '', platform: 'instagram', niche: '', country: '', followers: 0, pricePost: 0 });
  const [showNewCampaign, setShowNewCampaign] = useState(false);
  const [newCampaign, setNewCampaign] = useState({ name: '', client: '', influencer: '', budget: 0 });
  
  const [notification, setNotification] = useState('');

  const dark = theme === 'dark';
  const card = `rounded-2xl border ${dark ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`;

  const notify = (msg) => { setNotification(msg); setTimeout(() => setNotification(''), 3000); };

  const niches = ['Todos', ...new Set(influencersData.map(i => i.niche))];
  const platforms = ['Todos', 'instagram', 'tiktok', 'youtube'];

  const filtered = influencersData.filter(inf => {
    const matchSearch = inf.name.toLowerCase().includes(searchTerm.toLowerCase()) || inf.handle.toLowerCase().includes(searchTerm.toLowerCase());
    const matchNiche = filterNiche === 'Todos' || inf.niche === filterNiche;
    const matchPlatform = filterPlatform === 'Todos' || inf.platform === filterPlatform;
    return matchSearch && matchNiche && matchPlatform;
  });

  const totalReach = campaignsData.reduce((a, c) => a + c.reach, 0);
  const totalConversions = campaignsData.reduce((a, c) => a + c.conversions, 0);
  const totalSpent = campaignsData.reduce((a, c) => a + c.spent, 0);

  const handleAddInfluencer = () => {
    if (!newInfluencer.name || !newInfluencer.handle) return;
    const inf = { ...newInfluencer, id: Date.now(), er: 5.0, priceStory: 0, status: 'available', rating: 5.0, img: '✨' };
    setInfluencersData(prev => [inf, ...prev]);
    setShowNewInfluencer(false);
    notify('✅ Influencer añadido a la BD');
    setNewInfluencer({ name: '', handle: '', platform: 'instagram', niche: '', country: '', followers: 0, pricePost: 0 });
  };

  const handleAddCampaign = () => {
    if (!newCampaign.name || !newCampaign.client) return;
    const camp = { ...newCampaign, id: Date.now(), spent: 0, reach: 0, clicks: 0, conversions: 0, status: 'active', start: new Date().toISOString().split('T')[0], end: '' };
    setCampaignsData(prev => [camp, ...prev]);
    setShowNewCampaign(false);
    notify('✅ Campaña creada');
    setNewCampaign({ name: '', client: '', influencer: '', budget: 0 });
  };

  return (
    <div className={`min-h-[calc(100vh-88px)] p-6 ${dark ? 'bg-[#0b0c10]' : 'bg-gray-50'}`}>
      <AnimatePresence>
        {notification && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50 px-5 py-3 bg-fuchsia-600 text-white rounded-xl shadow-2xl font-medium text-sm">
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="mb-6">
        <h1 className={`text-3xl font-black flex items-center gap-2 ${dark ? 'text-white' : 'text-gray-900'}`}>
          <Star className="w-8 h-8 text-fuchsia-500" /> Influencer Hub
        </h1>
        <p className={`mt-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Encuentra, contrata y gestiona campañas de influencer marketing desde un solo lugar.</p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {[
          { label: 'Influencers en BD', value: influencersData.length, icon: Users, color: 'text-fuchsia-500', bg: 'bg-fuchsia-500/10' },
          { label: 'Alcance Total', value: `${(totalReach / 1000).toFixed(0)}K`, icon: TrendingUp, color: 'text-blue-500', bg: 'bg-blue-500/10' },
          { label: 'Conversiones', value: totalConversions, icon: Target, color: 'text-green-500', bg: 'bg-green-500/10' },
          { label: 'Invertido', value: `$${totalSpent.toLocaleString()}`, icon: DollarSign, color: 'text-orange-500', bg: 'bg-orange-500/10' },
        ].map((kpi, i) => (
          <div key={i} className={`p-4 ${card}`}>
            <div className={`w-9 h-9 rounded-lg ${kpi.bg} flex items-center justify-center mb-2`}>
              <kpi.icon className={`w-4 h-4 ${kpi.color}`} />
            </div>
            <p className={`text-xl font-black ${dark ? 'text-white' : 'text-gray-900'}`}>{kpi.value}</p>
            <p className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{kpi.label}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className={`flex gap-2 mb-6 p-1 rounded-xl w-max ${dark ? 'bg-white/5' : 'bg-gray-100'}`}>
        {[
          { id: 'database', label: 'Base de Influencers', icon: Users },
          { id: 'campaigns', label: 'Campañas Activas', icon: BarChart2 },
          { id: 'outreach', label: 'Pipeline de Contacto', icon: MessageSquare },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? (dark ? 'bg-[#1a1b23] text-fuchsia-400 shadow' : 'bg-white text-fuchsia-600 shadow') : (dark ? 'text-gray-400' : 'text-gray-500')}`}>
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      {/* DATABASE TAB */}
      {activeTab === 'database' && (
        <div>
          <div className="flex flex-wrap gap-3 mb-5">
            <div className={`flex items-center px-4 py-2 rounded-lg border flex-1 min-w-48 ${dark ? 'bg-[#1a1b23] border-[#2a2b36]' : 'bg-white border-gray-300'}`}>
              <Search className="w-4 h-4 text-gray-400 mr-2" />
              <input type="text" placeholder="Buscar influencer..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)}
                className="bg-transparent border-none outline-none text-sm w-full dark:text-white" />
            </div>
            <select value={filterNiche} onChange={e => setFilterNiche(e.target.value)}
              className={`px-4 py-2 rounded-lg border text-sm font-medium outline-none ${dark ? 'bg-[#1a1b23] border-[#2a2b36] text-white' : 'bg-white border-gray-300'}`}>
              {niches.map(n => <option key={n}>{n}</option>)}
            </select>
            <select value={filterPlatform} onChange={e => setFilterPlatform(e.target.value)}
              className={`px-4 py-2 rounded-lg border text-sm font-medium outline-none capitalize ${dark ? 'bg-[#1a1b23] border-[#2a2b36] text-white' : 'bg-white border-gray-300'}`}>
              {platforms.map(p => <option key={p}>{p}</option>)}
            </select>
            <button onClick={() => setShowNewInfluencer(true)} className="flex items-center gap-2 px-4 py-2 bg-fuchsia-600 hover:bg-fuchsia-700 text-white text-sm font-bold rounded-lg">
              <Plus className="w-4 h-4" /> Añadir Influencer
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filtered.map(inf => (
              <motion.div key={inf.id} whileHover={{ y: -2 }}
                className={`p-5 ${card} hover:border-fuchsia-500/50 transition-all cursor-pointer`}
                onClick={() => setSelectedInfluencer(inf.id === selectedInfluencer ? null : inf.id)}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-fuchsia-500 to-pink-600 flex items-center justify-center text-2xl">{inf.img}</div>
                    <div>
                      <p className={`font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>{inf.name}</p>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        {platformIcon(inf.platform)}
                        <span className={`text-xs ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{inf.handle}</span>
                      </div>
                    </div>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded-full ${statusConfig[inf.status].color}`}>{statusConfig[inf.status].label}</span>
                </div>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  {[
                    { label: 'Seguidores', value: inf.followers >= 1000 ? `${(inf.followers / 1000).toFixed(0)}K` : inf.followers },
                    { label: 'ER', value: `${inf.er}%` },
                    { label: 'Precio Post', value: `$${inf.pricePost}` },
                  ].map(stat => (
                    <div key={stat.label} className={`text-center p-2 rounded-lg ${dark ? 'bg-[#1a1b23]' : 'bg-gray-50'}`}>
                      <p className={`text-sm font-black ${dark ? 'text-white' : 'text-gray-900'}`}>{stat.value}</p>
                      <p className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3 h-3 ${i < Math.floor(inf.rating) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} />
                    ))}
                    <span className={`text-xs ml-1 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{inf.rating}</span>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${dark ? 'bg-white/5 text-gray-400' : 'bg-gray-100 text-gray-500'}`}>{inf.niche} · {inf.country}</span>
                </div>

                <AnimatePresence>
                  {selectedInfluencer === inf.id && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                      className="mt-4 pt-4 border-t dark:border-gray-800 border-gray-100 flex gap-2">
                      <button onClick={() => { notify('Mensaje enviado al influencer'); setSelectedInfluencer(null); }} className="flex-1 py-2 bg-fuchsia-600 hover:bg-fuchsia-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1">
                        <Mail className="w-3 h-3" /> Contactar
                      </button>
                      <button onClick={() => { setShowNewCampaign(true); setNewCampaign(p => ({ ...p, influencer: inf.name })); setSelectedInfluencer(null); }} className="flex-1 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1">
                        <Plus className="w-3 h-3" /> Añadir a Campaña
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* CAMPAIGNS TAB */}
      {activeTab === 'campaigns' && (
        <div className="space-y-4">
          <div className="flex justify-between items-center mb-2">
            <p className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{campaignsData.length} campañas registradas</p>
            <button onClick={() => setShowNewCampaign(true)} className="flex items-center gap-2 px-4 py-2 bg-fuchsia-600 hover:bg-fuchsia-700 text-white text-sm font-bold rounded-lg">
              <Plus className="w-4 h-4" /> Nueva Campaña
            </button>
          </div>
          {campaignsData.map(camp => {
            const progress = Math.round((camp.spent / camp.budget) * 100);
            const roi = camp.spent > 0 ? ((camp.conversions * 50 - camp.spent) / camp.spent * 100).toFixed(0) : 0;
            return (
              <div key={camp.id} className={`p-6 ${card}`}>
                <div className="flex flex-col md:flex-row justify-between items-start gap-4 mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className={`font-bold text-lg ${dark ? 'text-white' : 'text-gray-900'}`}>{camp.name}</h3>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${camp.status === 'active' ? 'bg-green-500/10 text-green-500' : 'bg-gray-500/10 text-gray-500'}`}>
                        {camp.status === 'active' ? '🟢 Activa' : '✓ Completada'}
                      </span>
                    </div>
                    <p className={`text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Cliente: <span className="font-semibold">{camp.client}</span> · Influencer: <span className="font-semibold">{camp.influencer}</span></p>
                  </div>
                  <div className="text-right">
                    <p className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{camp.start} → {camp.end}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                  {[
                    { label: 'Presupuesto', value: `$${camp.budget.toLocaleString()}`, color: '' },
                    { label: 'Alcance', value: `${(camp.reach / 1000).toFixed(0)}K`, color: 'text-blue-500' },
                    { label: 'Clicks', value: camp.clicks.toLocaleString(), color: 'text-purple-500' },
                    { label: 'Conversiones', value: camp.conversions, color: 'text-green-500' },
                  ].map(stat => (
                    <div key={stat.label} className={`p-3 rounded-xl text-center ${dark ? 'bg-[#1a1b23]' : 'bg-gray-50'}`}>
                      <p className={`text-xl font-black ${stat.color || (dark ? 'text-white' : 'text-gray-900')}`}>{stat.value}</p>
                      <p className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500">Presupuesto usado: ${camp.spent} / ${camp.budget}</span>
                    <span className={`font-bold ${progress >= 90 ? 'text-red-500' : 'text-green-500'}`}>{progress}%</span>
                  </div>
                  <div className={`w-full rounded-full h-2 ${dark ? 'bg-white/10' : 'bg-gray-200'}`}>
                    <div className={`h-2 rounded-full transition-all ${progress >= 90 ? 'bg-red-500' : 'bg-gradient-to-r from-fuchsia-500 to-pink-500'}`} style={{ width: `${progress}%` }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* OUTREACH TAB */}
      {activeTab === 'outreach' && (
        <div className="space-y-3">
          {[
            { influencer: 'Valentina Torres', brand: 'Clínica Dental Sonrisas', stage: 'Primer contacto enviado', date: '2024-11-10', nextAction: 'Seguimiento en 3 días' },
            { influencer: 'PapasDePapa', brand: 'Restaurante El Fuego', stage: 'Propuesta enviada', date: '2024-11-08', nextAction: 'Esperar respuesta' },
            { influencer: 'TechWithMiguel', brand: 'Tech Startup XYZ', stage: 'Negociando precio', date: '2024-11-06', nextAction: 'Llamada el Lunes' },
            { influencer: 'Sofía Beauty', brand: 'Boutique Paris', stage: 'Contrato firmado', date: '2024-11-05', nextAction: 'Briefing de contenido' },
          ].map((item, i) => (
            <div key={i} className={`flex items-center gap-4 p-4 ${card}`}>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-fuchsia-500 to-pink-600 flex items-center justify-center text-white font-bold text-sm">
                {item.influencer.charAt(0)}
              </div>
              <div className="flex-1">
                <p className={`font-semibold text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>{item.influencer} × {item.brand}</p>
                <p className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{item.stage}</p>
              </div>
              <div className="text-right">
                <p className={`text-xs font-medium text-fuchsia-500`}>{item.nextAction}</p>
                <p className={`text-xs ${dark ? 'text-gray-600' : 'text-gray-400'}`}>{item.date}</p>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* New Influencer Modal */}
      <AnimatePresence>
        {showNewInfluencer && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={e => e.target === e.currentTarget && setShowNewInfluencer(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl ${dark ? 'bg-[#1a1b23] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
              <div className="flex justify-between items-center mb-5">
                <h3 className={`font-black text-lg ${dark ? 'text-white' : 'text-gray-900'}`}>Añadir Influencer</h3>
                <button onClick={() => setShowNewInfluencer(false)} className="text-gray-400 hover:text-gray-600"><Plus className="w-5 h-5 rotate-45" /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Nombre</label>
                  <input type="text" value={newInfluencer.name} onChange={e => setNewInfluencer(p => ({ ...p, name: e.target.value }))}
                    className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                </div>
                <div>
                  <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Handle / Usuario (@)</label>
                  <input type="text" value={newInfluencer.handle} onChange={e => setNewInfluencer(p => ({ ...p, handle: e.target.value }))}
                    className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Plataforma</label>
                    <select value={newInfluencer.platform} onChange={e => setNewInfluencer(p => ({ ...p, platform: e.target.value }))}
                      className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`}>
                      <option value="instagram">Instagram</option>
                      <option value="tiktok">TikTok</option>
                      <option value="youtube">YouTube</option>
                    </select>
                  </div>
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Nicho</label>
                    <input type="text" value={newInfluencer.niche} onChange={e => setNewInfluencer(p => ({ ...p, niche: e.target.value }))}
                      className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                  </div>
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>País</label>
                    <input type="text" value={newInfluencer.country} onChange={e => setNewInfluencer(p => ({ ...p, country: e.target.value }))}
                      className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                  </div>
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Seguidores</label>
                    <input type="number" value={newInfluencer.followers} onChange={e => setNewInfluencer(p => ({ ...p, followers: Number(e.target.value) }))}
                      className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                  </div>
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Precio Post ($)</label>
                    <input type="number" value={newInfluencer.pricePost} onChange={e => setNewInfluencer(p => ({ ...p, pricePost: Number(e.target.value) }))}
                      className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={handleAddInfluencer} className="flex-1 py-3 bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold rounded-xl transition-colors">Guardar</button>
                  <button onClick={() => setShowNewInfluencer(false)} className={`px-5 py-3 rounded-xl border font-medium text-sm ${dark ? 'border-[#2a2b36] text-gray-400' : 'border-gray-300 text-gray-600'}`}>Cancelar</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* New Campaign Modal */}
      <AnimatePresence>
        {showNewCampaign && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={e => e.target === e.currentTarget && setShowNewCampaign(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl ${dark ? 'bg-[#1a1b23] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
              <div className="flex justify-between items-center mb-5">
                <h3 className={`font-black text-lg ${dark ? 'text-white' : 'text-gray-900'}`}>Nueva Campaña</h3>
                <button onClick={() => setShowNewCampaign(false)} className="text-gray-400 hover:text-gray-600"><Plus className="w-5 h-5 rotate-45" /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Nombre de la Campaña</label>
                  <input type="text" value={newCampaign.name} onChange={e => setNewCampaign(p => ({ ...p, name: e.target.value }))}
                    className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                </div>
                <div>
                  <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Cliente</label>
                  <input type="text" value={newCampaign.client} onChange={e => setNewCampaign(p => ({ ...p, client: e.target.value }))}
                    className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Influencer</label>
                    <input type="text" value={newCampaign.influencer} onChange={e => setNewCampaign(p => ({ ...p, influencer: e.target.value }))}
                      className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                  </div>
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Presupuesto ($)</label>
                    <input type="number" value={newCampaign.budget} onChange={e => setNewCampaign(p => ({ ...p, budget: Number(e.target.value) }))}
                      className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={handleAddCampaign} className="flex-1 py-3 bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-bold rounded-xl transition-colors">Crear Campaña</button>
                  <button onClick={() => setShowNewCampaign(false)} className={`px-5 py-3 rounded-xl border font-medium text-sm ${dark ? 'border-[#2a2b36] text-gray-400' : 'border-gray-300 text-gray-600'}`}>Cancelar</button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
