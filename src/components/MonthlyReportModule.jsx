import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileOutput, Download, TrendingUp, TrendingDown, Users,
  Target, BarChart2, CheckCircle2, Star, Eye, DollarSign,
  Instagram, Facebook, Youtube, Calendar, Zap, Loader2
} from 'lucide-react';
import useStore from '../store/useStore';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const clients = [
  { id: 1, name: 'Clínica Dental Sonrisas', avatar: '🦷', period: 'Noviembre 2024', agencyName: 'MakiOS Agency', agencyColor: '#7c3aed' },
  { id: 2, name: 'Restaurante El Fuego', avatar: '🍔', period: 'Noviembre 2024', agencyName: 'MakiOS Agency', agencyColor: '#7c3aed' },
];

const reportData = {
  1: {
    summary: 'Noviembre fue un mes de sólido crecimiento orgánico para Clínica Dental Sonrisas. Las publicaciones enfocadas en casos de éxito generaron un 34% más de engagement que el mes anterior. Se recomienda continuar con este formato para diciembre.',
    highlights: ['Aumento del 34% en engagement', 'Mejor mes de alcance orgánico en 2024', 'Campaña de reseñas generó 8 nuevas reseñas 5★'],
    metrics: [
      { platform: 'Instagram', followers: 4821, growth: '+134', reach: '24,500', posts: 12, engagement: '4.8%', icon: Instagram, color: 'text-pink-500' },
      { platform: 'Facebook', followers: 2340, growth: '+45', reach: '8,200', posts: 8, engagement: '2.1%', icon: Facebook, color: 'text-blue-500' },
    ],
    ads: { spend: '$850', reach: '45,000', clicks: '1,240', conversions: '38', cpc: '$0.69', roas: '3.2x' },
    nextMonth: ['Campaña de descuentos de fin de año (Diciembre)', 'Iniciar contenido de video (Reels cortos)', 'Optimizar horarios de publicación según insights'],
    kpiGoals: [
      { metric: 'Seguidores Instagram', goal: 5000, current: 4821, unit: '' },
      { metric: 'Engagement Rate', goal: 5.0, current: 4.8, unit: '%' },
      { metric: 'Leads generados', goal: 50, current: 38, unit: '' },
    ]
  },
  2: {
    summary: 'El mes de noviembre mostró resultados mixtos para El Fuego. El contenido de video generó un excelente alcance, pero la campaña de delivery mostró oportunidades de mejora. Para diciembre, pivotaremos hacia contenido más aspiracional.',
    highlights: ['Videos de proceso generaron +89% más alcance', 'Nuevo récord de interacciones en TikTok', 'Feedback de cliente sobre mejoras en delivery'],
    metrics: [
      { platform: 'Instagram', followers: 3210, growth: '+89', reach: '18,200', posts: 10, engagement: '3.1%', icon: Instagram, color: 'text-pink-500' },
      { platform: 'Facebook', followers: 1820, growth: '+23', reach: '5,100', posts: 6, engagement: '1.8%', icon: Facebook, color: 'text-blue-500' },
    ],
    ads: { spend: '$620', reach: '32,000', clicks: '890', conversions: '24', cpc: '$0.70', roas: '2.8x' },
    nextMonth: ['Campaña navideña "Cenas Especiales"', 'Colaboración con micro-influencer de food', 'A/B test en creativos de Ads'],
    kpiGoals: [
      { metric: 'Seguidores Instagram', goal: 3500, current: 3210, unit: '' },
      { metric: 'Engagement Rate', goal: 4.0, current: 3.1, unit: '%' },
      { metric: 'Ventas por Ads', goal: 30, current: 24, unit: '' },
    ]
  }
};

export default function MonthlyReportModule() {
  const { theme } = useStore();
  const [selectedClientId, setSelectedClientId] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);

  const dark = theme === 'dark';
  const card = `rounded-2xl border ${dark ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`;
  const client = clients.find(c => c.id === selectedClientId);
  const data = reportData[selectedClientId];

  const handleDownloadPDF = async () => {
    setIsGenerating(true);
    try {
      const element = document.getElementById('report-preview');
      const canvas = await html2canvas(element, { scale: 2, useCORS: true, logging: false });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Reporte_Mensual_${client.name.replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Hubo un error al generar el PDF.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className={`min-h-[calc(100vh-88px)] p-6 ${dark ? 'bg-[#0b0c10]' : 'bg-gray-50'}`}>
      <div className="mb-6">
        <h1 className={`text-3xl font-black flex items-center gap-2 ${dark ? 'text-white' : 'text-gray-900'}`}>
          <FileOutput className="w-8 h-8 text-rose-500" /> Reporte Mensual White-Label
        </h1>
        <p className={`mt-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Genera reportes mensuales profesionales con tu marca de agencia para entregar a cada cliente.</p>
      </div>

      {/* Client Selector */}
      <div className="flex gap-3 mb-5 flex-wrap items-center">
        {clients.map(c => (
          <button key={c.id} onClick={() => setSelectedClientId(c.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all ${selectedClientId === c.id ? 'border-rose-500 bg-rose-500/10 text-rose-500' : (dark ? 'border-[#2a2b36] text-gray-400 hover:border-gray-600' : 'border-gray-200 text-gray-500 hover:border-gray-300')}`}>
            <span>{c.avatar}</span> {c.name}
          </button>
        ))}
        <button onClick={handleDownloadPDF} disabled={isGenerating}
          className="ml-auto flex items-center gap-2 px-5 py-2 bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white text-sm font-bold rounded-xl transition-colors">
          {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />} 
          {isGenerating ? 'Generando...' : 'Descargar PDF'}
        </button>
      </div>

      {/* Report Preview */}
      <div className="max-w-4xl mx-auto" id="report-preview">
        <motion.div className="rounded-3xl overflow-hidden shadow-2xl border border-white/10" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          
          {/* Report Header */}
          <div style={{ background: `linear-gradient(135deg, ${client.agencyColor}, #a855f7)` }} className="p-8 text-white">
            <div className="flex justify-between items-start mb-8">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-1">Reporte Mensual de Resultados</p>
                <h2 className="text-3xl font-black">{client.name}</h2>
                <p className="text-white/70 text-sm mt-1 flex items-center gap-1"><Calendar className="w-3 h-3" /> {client.period}</p>
              </div>
              <div className="text-right">
                <p className="font-black text-xl">{client.agencyName}</p>
                <p className="text-white/60 text-xs">Powered by MakiOS</p>
              </div>
            </div>
            
            {/* Summary highlights */}
            <div className="grid grid-cols-3 gap-3">
              {data.highlights.map((h, i) => (
                <div key={i} className="bg-white/10 backdrop-blur-sm rounded-xl p-3 text-sm font-medium">
                  <CheckCircle2 className="w-4 h-4 text-green-300 mb-1" /> {h}
                </div>
              ))}
            </div>
          </div>

          {/* Report Body */}
          <div className={`p-8 space-y-6 ${dark ? 'bg-[#121318]' : 'bg-white'}`}>
            
            {/* Executive Summary */}
            <div>
              <h3 className={`text-lg font-black mb-3 flex items-center gap-2 ${dark ? 'text-white' : 'text-gray-900'}`}>
                <Zap className="w-5 h-5 text-rose-500" /> Resumen Ejecutivo
              </h3>
              <p className={`text-sm leading-relaxed p-4 rounded-xl ${dark ? 'bg-white/5 text-gray-300' : 'bg-gray-50 text-gray-700'}`}>{data.summary}</p>
            </div>

            {/* Platform Metrics */}
            <div>
              <h3 className={`text-lg font-black mb-3 ${dark ? 'text-white' : 'text-gray-900'}`}>Métricas por Plataforma</h3>
              <div className="space-y-3">
                {data.metrics.map(platform => (
                  <div key={platform.platform} className={`p-4 rounded-xl border ${dark ? 'border-[#2a2b36] bg-[#1a1b23]' : 'border-gray-200 bg-gray-50'}`}>
                    <div className="flex items-center gap-2 mb-3">
                      <platform.icon className={`w-5 h-5 ${platform.color}`} />
                      <span className={`font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>{platform.platform}</span>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                      {[
                        { label: 'Seguidores', value: platform.followers.toLocaleString() },
                        { label: 'Crecimiento', value: platform.growth, color: 'text-green-500' },
                        { label: 'Alcance', value: platform.reach },
                        { label: 'Posts', value: platform.posts },
                        { label: 'Engagement', value: platform.engagement, color: 'text-blue-500' },
                      ].map(stat => (
                        <div key={stat.label} className="text-center">
                          <p className={`text-lg font-black ${stat.color || (dark ? 'text-white' : 'text-gray-900')}`}>{stat.value}</p>
                          <p className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{stat.label}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Ads Results */}
            <div>
              <h3 className={`text-lg font-black mb-3 ${dark ? 'text-white' : 'text-gray-900'}`}>Resultados de Publicidad (Ads)</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { label: 'Inversión Total', value: data.ads.spend, icon: DollarSign, color: 'text-orange-500', bg: 'bg-orange-500/10' },
                  { label: 'Alcance Pagado', value: data.ads.reach, icon: Eye, color: 'text-blue-500', bg: 'bg-blue-500/10' },
                  { label: 'Clicks', value: data.ads.clicks, icon: Target, color: 'text-purple-500', bg: 'bg-purple-500/10' },
                  { label: 'Conversiones', value: data.ads.conversions, icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-500/10' },
                  { label: 'Costo por Click', value: data.ads.cpc, icon: BarChart2, color: 'text-cyan-500', bg: 'bg-cyan-500/10' },
                  { label: 'ROAS', value: data.ads.roas, icon: TrendingUp, color: 'text-rose-500', bg: 'bg-rose-500/10' },
                ].map(stat => (
                  <div key={stat.label} className={`p-4 rounded-xl ${dark ? 'bg-[#1a1b23]' : 'bg-gray-50'} flex items-center gap-3`}>
                    <div className={`w-10 h-10 rounded-lg ${stat.bg} flex items-center justify-center flex-shrink-0`}>
                      <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <div>
                      <p className={`text-xl font-black ${stat.color}`}>{stat.value}</p>
                      <p className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* KPI Goals */}
            <div>
              <h3 className={`text-lg font-black mb-3 ${dark ? 'text-white' : 'text-gray-900'}`}>Objetivos del Mes</h3>
              <div className="space-y-3">
                {data.kpiGoals.map(kpi => {
                  const pct = Math.min(Math.round((kpi.current / kpi.goal) * 100), 100);
                  return (
                    <div key={kpi.metric}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className={`font-medium ${dark ? 'text-gray-300' : 'text-gray-700'}`}>{kpi.metric}</span>
                        <span className={`font-bold ${pct >= 100 ? 'text-green-500' : (dark ? 'text-white' : 'text-gray-900')}`}>{kpi.current}{kpi.unit} / {kpi.goal}{kpi.unit}</span>
                      </div>
                      <div className={`w-full rounded-full h-2.5 ${dark ? 'bg-white/10' : 'bg-gray-200'}`}>
                        <div className={`h-2.5 rounded-full transition-all ${pct >= 100 ? 'bg-green-500' : 'bg-gradient-to-r from-rose-500 to-pink-500'}`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Next Month Plan */}
            <div>
              <h3 className={`text-lg font-black mb-3 ${dark ? 'text-white' : 'text-gray-900'}`}>Plan para el Próximo Mes</h3>
              <div className="space-y-2">
                {data.nextMonth.map((item, i) => (
                  <div key={i} className={`flex items-center gap-3 p-3 rounded-xl ${dark ? 'bg-[#1a1b23]' : 'bg-gray-50'}`}>
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-rose-500 to-pink-600 flex items-center justify-center text-white text-xs font-black flex-shrink-0">{i + 1}</div>
                    <p className={`text-sm font-medium ${dark ? 'text-gray-300' : 'text-gray-700'}`}>{item}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer */}
            <div className={`pt-4 border-t text-center ${dark ? 'border-[#2a2b36] text-gray-600' : 'border-gray-100 text-gray-400'}`}>
              <p className="text-xs">Reporte generado por <span className="font-bold text-rose-500">{client.agencyName}</span> · {client.period} · Confidencial</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
