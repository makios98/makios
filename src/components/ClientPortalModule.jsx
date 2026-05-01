import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, CheckCircle2, XCircle, Clock, Eye, BarChart2, DollarSign,
  Instagram, Facebook, Youtube, ThumbsUp, ThumbsDown, MessageSquare,
  TrendingUp, AlertCircle, Star, Grid, List
} from 'lucide-react';
import useStore from '../store/useStore';

const clients = [
  { id: 1, name: 'Clínica Dental Sonrisas', avatar: '🦷', plan: 'Pro', status: 'active' },
  { id: 2, name: 'Restaurante El Fuego', avatar: '🍔', plan: 'Starter', status: 'active' },
  { id: 3, name: 'Boutique Paris', avatar: '👗', plan: 'Enterprise', status: 'active' },
];

const pendingPosts = [
  { id: 1, clientId: 1, platform: 'instagram', caption: '¿Sabías que tu sonrisa es la primera impresión que das? ✨ Cuídala con nosotros. Turnos disponibles esta semana. #SaludDental #Sonrisas', image: '🦷', date: 'Vie 15 Nov, 10:00 AM', status: 'pending' },
  { id: 2, clientId: 1, platform: 'facebook', caption: 'Ortodoncia invisible desde $150/mes. Sin excusas para no tener la sonrisa que siempre quisiste. 💎', image: '😁', date: 'Sáb 16 Nov, 12:00 PM', status: 'pending' },
  { id: 3, clientId: 2, platform: 'instagram', caption: '🔥 NUEVA CARTA de temporada. Sabores que no puedes perderte. Reserva tu mesa ahora y dile sí a una experiencia única.', image: '🍕', date: 'Vie 15 Nov, 7:00 PM', status: 'pending' },
  { id: 4, clientId: 2, platform: 'tiktok', caption: '¿Cuánto picante aguantas? 🌶️ Prueba nuestro reto del mes. #FoodChallenge #ElFuego', image: '🌶️', date: 'Sáb 16 Nov, 6:00 PM', status: 'approved' },
];

const kpis = {
  1: { reach: '24,500', engagement: '4.8%', roas: '3.2x', spend: '$850' },
  2: { reach: '18,200', engagement: '3.1%', roas: '2.8x', spend: '$620' },
  3: { reach: '41,000', engagement: '6.2%', roas: '5.1x', spend: '$2,200' },
};

const platformIcon = (p) => {
  if (p === 'instagram') return <Instagram className="w-4 h-4 text-pink-500" />;
  if (p === 'facebook') return <Facebook className="w-4 h-4 text-blue-500" />;
  if (p === 'youtube') return <Youtube className="w-4 h-4 text-red-500" />;
  return <Star className="w-4 h-4 text-purple-500" />;
};

export default function ClientPortalModule() {
  const { theme } = useStore();
  const [activeClient, setActiveClient] = useState(clients[0]);
  const [posts, setPosts] = useState(pendingPosts);
  const [activeTab, setActiveTab] = useState('approvals');
  const [viewMode, setViewMode] = useState('grid');

  const handleApprove = (postId) => {
    setPosts(posts.map(p => p.id === postId ? { ...p, status: 'approved' } : p));
  };
  const handleReject = (postId) => {
    setPosts(posts.map(p => p.id === postId ? { ...p, status: 'rejected' } : p));
  };

  const clientPosts = posts.filter(p => p.clientId === activeClient.id);
  const clientKpis = kpis[activeClient.id];

  return (
    <div className={`min-h-[calc(100vh-88px)] p-6 ${theme === 'dark' ? 'bg-[#0b0c10]' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className="mb-6">
        <h1 className={`text-3xl font-black tracking-tight flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          <Users className="w-8 h-8 text-pink-500" />
          Portal del Cliente
        </h1>
        <p className={`mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
          Vista marca blanca para tus clientes. Aprobación de contenido y reportes en tiempo real.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Client Selector */}
        <div className="lg:col-span-1 space-y-3">
          <h3 className={`text-xs font-bold uppercase tracking-widest mb-3 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>Tus Clientes</h3>
          {clients.map(client => (
            <button
              key={client.id}
              onClick={() => setActiveClient(client)}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                activeClient.id === client.id
                  ? 'border-pink-500 bg-pink-500/10'
                  : (theme === 'dark' ? 'bg-[#121318] border-[#2a2b36] hover:border-gray-600' : 'bg-white border-gray-200 hover:border-gray-300')
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="text-2xl">{client.avatar}</span>
                <div>
                  <p className={`text-sm font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{client.name}</p>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-pink-500/10 text-pink-500 font-medium">{client.plan}</span>
                </div>
              </div>
              {/* Pending count */}
              {posts.filter(p => p.clientId === client.id && p.status === 'pending').length > 0 && (
                <div className="mt-2 flex items-center gap-1 text-xs text-orange-500 font-semibold">
                  <Clock className="w-3 h-3" />
                  {posts.filter(p => p.clientId === client.id && p.status === 'pending').length} posts pendientes
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Tabs */}
          <div className={`flex gap-2 mb-6 p-1 rounded-xl w-max ${theme === 'dark' ? 'bg-white/5' : 'bg-gray-100'}`}>
            {[
              { id: 'approvals', label: 'Aprobación de Contenido', icon: CheckCircle2 },
              { id: 'kpis', label: 'KPIs del Mes', icon: BarChart2 },
              { id: 'invoices', label: 'Facturas', icon: DollarSign },
            ].map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? (theme === 'dark' ? 'bg-[#1a1b23] text-pink-400 shadow' : 'bg-white text-pink-600 shadow') : (theme === 'dark' ? 'text-gray-400' : 'text-gray-500')}`}>
                <tab.icon className="w-4 h-4" /> {tab.label}
              </button>
            ))}
          </div>

          {/* Approvals Tab */}
          {activeTab === 'approvals' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <p className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                  Contenido de <span className="text-pink-500 font-bold">{activeClient.name}</span>
                </p>
                <div className={`flex gap-1 p-1 rounded-lg ${theme === 'dark' ? 'bg-white/5' : 'bg-gray-100'}`}>
                  <button onClick={() => setViewMode('grid')} className={`p-1.5 rounded ${viewMode === 'grid' ? 'bg-pink-500 text-white' : 'text-gray-400'}`}><Grid className="w-4 h-4" /></button>
                  <button onClick={() => setViewMode('list')} className={`p-1.5 rounded ${viewMode === 'list' ? 'bg-pink-500 text-white' : 'text-gray-400'}`}><List className="w-4 h-4" /></button>
                </div>
              </div>
              <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'} gap-4`}>
                {clientPosts.map(post => (
                  <motion.div key={post.id} layout
                    className={`p-5 rounded-xl border ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        {platformIcon(post.platform)}
                        <span className={`text-xs font-medium capitalize ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>{post.platform}</span>
                      </div>
                      <span className={`text-xs px-2 py-1 rounded-full font-bold ${
                        post.status === 'approved' ? 'bg-green-500/10 text-green-500' :
                        post.status === 'rejected' ? 'bg-red-500/10 text-red-500' :
                        'bg-orange-500/10 text-orange-500'
                      }`}>
                        {post.status === 'approved' ? '✓ Aprobado' : post.status === 'rejected' ? '✗ Rechazado' : '⏳ Pendiente'}
                      </span>
                    </div>
                    <div className={`text-4xl text-center my-4 p-4 rounded-xl ${theme === 'dark' ? 'bg-[#0b0c10]' : 'bg-gray-50'}`}>
                      {post.image}
                    </div>
                    <p className={`text-sm leading-relaxed mb-3 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{post.caption}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Clock className="w-3 h-3" /> {post.date}
                      </div>
                      {post.status === 'pending' && (
                        <div className="flex gap-2">
                          <button onClick={() => handleReject(post.id)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-500 hover:bg-red-500/20 transition-colors text-xs font-bold">
                            <ThumbsDown className="w-3 h-3" /> Rechazar
                          </button>
                          <button onClick={() => handleApprove(post.id)}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-green-500/10 text-green-500 hover:bg-green-500/20 transition-colors text-xs font-bold">
                            <ThumbsUp className="w-3 h-3" /> Aprobar
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* KPIs Tab */}
          {activeTab === 'kpis' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Alcance Total', value: clientKpis.reach, icon: Eye, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                  { label: 'Engagement', value: clientKpis.engagement, icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-500/10' },
                  { label: 'ROAS', value: clientKpis.roas, icon: BarChart2, color: 'text-purple-500', bg: 'bg-purple-500/10' },
                  { label: 'Inversión en Ads', value: clientKpis.spend, icon: DollarSign, color: 'text-orange-500', bg: 'bg-orange-500/10' },
                ].map((kpi, i) => (
                  <div key={i} className={`p-5 rounded-xl border ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
                    <div className={`w-10 h-10 rounded-lg ${kpi.bg} flex items-center justify-center mb-3`}>
                      <kpi.icon className={`w-5 h-5 ${kpi.color}`} />
                    </div>
                    <p className={`text-2xl font-black ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{kpi.value}</p>
                    <p className={`text-xs mt-1 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>{kpi.label}</p>
                  </div>
                ))}
              </div>
              <div className={`p-6 rounded-xl border text-center ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
                <BarChart2 className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                <p className={`font-bold ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>Gráficas detalladas disponibles al conectar Supabase</p>
              </div>
            </div>
          )}

          {/* Invoices Tab */}
          {activeTab === 'invoices' && (
            <div className="space-y-3">
              {[
                { id: 'INV-001', month: 'Noviembre 2024', amount: 1200, status: 'pending' },
                { id: 'INV-002', month: 'Octubre 2024', amount: 1200, status: 'paid' },
                { id: 'INV-003', month: 'Septiembre 2024', amount: 900, status: 'paid' },
              ].map(inv => (
                <div key={inv.id} className={`p-5 rounded-xl border flex items-center justify-between ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
                  <div>
                    <p className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{inv.id} — {inv.month}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${inv.status === 'paid' ? 'bg-green-500/10 text-green-500' : 'bg-orange-500/10 text-orange-500'}`}>
                      {inv.status === 'paid' ? '✓ Pagada' : '⏳ Pendiente de Pago'}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className={`text-xl font-black ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>${inv.amount}</p>
                    {inv.status === 'pending' && (
                      <button className="mt-1 text-xs bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded-lg transition-colors">Pagar ahora</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
