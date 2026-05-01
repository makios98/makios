import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Folder, Upload, Link2, Palette, Type, Globe, Lock,
  Image, FileText, Download, Plus, Search, Tag, Shield,
  ChevronRight, ExternalLink, Copy, Check
} from 'lucide-react';
import useStore from '../store/useStore';

const clients = [
  {
    id: 1, name: 'Clínica Dental Sonrisas', avatar: '🦷',
    brief: {
      industry: 'Salud / Odontología', founded: '2018', location: 'Bogotá, Colombia',
      mission: 'Transformar sonrisas y vidas con atención dental de calidad y calidez humana.',
      values: ['Confianza', 'Excelencia', 'Calidez'],
      tone: 'Profesional y cercano. Nunca clínico ni frío.',
      target: 'Adultos de 25-55 años, NSE medio-alto, con preocupación por su salud bucal.',
      colors: ['#1E4D8C', '#FFFFFF', '#4CAF50'],
      fonts: 'Montserrat (títulos) / Open Sans (cuerpo)',
      competitors: ['Dental Express', 'Sonría'],
      socialHandles: { instagram: '@clinicasonrisas', facebook: 'ClinicaSonrisas' },
      socialPasswords: { instagram: '***CIFRADO***', facebook: '***CIFRADO***' },
    },
    assets: [
      { id: 1, name: 'Logo Principal (SVG)', type: 'logo', size: '12 KB' },
      { id: 2, name: 'Logo Blanco (PNG)', type: 'logo', size: '8 KB' },
      { id: 3, name: 'Manual de Marca PDF', type: 'doc', size: '2.4 MB' },
      { id: 4, name: 'Foto de Clínica (exterior)', type: 'image', size: '3.1 MB' },
    ]
  },
  {
    id: 2, name: 'Restaurante El Fuego', avatar: '🍔',
    brief: {
      industry: 'Gastronomía / Restauración', founded: '2020', location: 'Medellín, Colombia',
      mission: 'Crear experiencias gastronómicas intensas e inolvidables.',
      values: ['Pasión', 'Sabor', 'Innovación'],
      tone: 'Energético, apetitoso y juvenil.',
      target: 'Jóvenes de 18-35 años, amantes de la comida gourmet y las experiencias.',
      colors: ['#D32F2F', '#FF8F00', '#212121'],
      fonts: 'Bebas Neue (títulos) / Roboto (cuerpo)',
      competitors: ['Burger Bros', 'La Parilla'],
      socialHandles: { instagram: '@elfuego_co', facebook: 'ElFuegoCo' },
      socialPasswords: { instagram: '***CIFRADO***', facebook: '***CIFRADO***' },
    },
    assets: [
      { id: 1, name: 'Logo Fuego (AI)', type: 'logo', size: '24 KB' },
      { id: 2, name: 'Fotografías Platos (Pack)', type: 'image', size: '45 MB' },
    ]
  }
];

const assetTypeIcon = (type) => {
  if (type === 'logo') return <Image className="w-4 h-4 text-pink-500" />;
  if (type === 'image') return <Image className="w-4 h-4 text-blue-500" />;
  if (type === 'doc') return <FileText className="w-4 h-4 text-orange-500" />;
  return <FileText className="w-4 h-4 text-gray-400" />;
};

const legalTemplates = [
  { id: 1, title: 'Contrato de Servicios de Marketing Digital', desc: 'Contrato estándar de prestación de servicios para agencias. Incluye cláusulas de entregables, pagos y propiedad intelectual.', tag: 'Esencial', pages: 8 },
  { id: 2, title: 'Acuerdo de Confidencialidad (NDA)', desc: 'Protege la información sensible que tus clientes te comparten durante el proceso de trabajo.', tag: 'Esencial', pages: 3 },
  { id: 3, title: 'Acuerdo de Sociedad y Equity Split', desc: 'Define los porcentajes de participación, roles y responsabilidades entre co-fundadores.', tag: 'Socios', pages: 6 },
  { id: 4, title: 'Addendum de Cambios de Alcance (Scope Creep)', desc: 'Documento legal para cobrar servicios adicionales no contemplados en el contrato original.', tag: 'Operativo', pages: 2 },
  { id: 5, title: 'Política de Cancelación y Reembolsos', desc: 'Define las condiciones bajo las cuales un cliente puede cancelar el contrato y las penalizaciones aplicables.', tag: 'Protección', pages: 2 },
];

export default function ResourcesModule() {
  const { theme } = useStore();
  const [activeTab, setActiveTab] = useState('assets');
  const [selectedClient, setSelectedClient] = useState(clients[0]);
  const [showPasswords, setShowPasswords] = useState(false);
  const [copied, setCopied] = useState(null);
  const [notification, setNotification] = useState('');

  const dark = theme === 'dark';
  const cardBase = `rounded-2xl border ${dark ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`;

  const notify = (msg) => { setNotification(msg); setTimeout(() => setNotification(''), 3000); };

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    notify('✅ Contraseña copiada al portapapeles');
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className={`min-h-[calc(100vh-88px)] p-6 ${dark ? 'bg-[#0b0c10]' : 'bg-gray-50'}`}>
      <AnimatePresence>
        {notification && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50 px-5 py-3 bg-amber-600 text-white rounded-xl shadow-2xl font-medium text-sm">
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="mb-6">
        <h1 className={`text-3xl font-black flex items-center gap-2 ${dark ? 'text-white' : 'text-gray-900'}`}>
          <Folder className="w-8 h-8 text-amber-500" /> Centro de Recursos
        </h1>
        <p className={`mt-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Asset Manager, Brand Briefs y Biblioteca Legal de tu agencia.</p>
      </div>

      {/* Tabs */}
      <div className={`flex gap-2 mb-6 p-1 rounded-xl w-max ${dark ? 'bg-white/5' : 'bg-gray-100'}`}>
        {[
          { id: 'assets', label: 'Asset Manager', icon: Folder },
          { id: 'brief', label: 'Brand Brief', icon: Palette },
          { id: 'legal', label: 'Biblioteca Legal', icon: Shield },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? (dark ? 'bg-[#1a1b23] text-amber-400 shadow' : 'bg-white text-amber-600 shadow') : (dark ? 'text-gray-400' : 'text-gray-500')}`}>
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      {/* CLIENT SELECTOR for Assets and Brief */}
      {(activeTab === 'assets' || activeTab === 'brief') && (
        <div className="flex gap-3 mb-5">
          {clients.map(c => (
            <button key={c.id} onClick={() => setSelectedClient(c)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl border text-sm font-medium transition-all ${selectedClient.id === c.id ? 'border-amber-500 bg-amber-500/10 text-amber-500' : (dark ? 'border-[#2a2b36] text-gray-400 hover:border-gray-600' : 'border-gray-200 text-gray-500 hover:border-gray-300')}`}>
              <span>{c.avatar}</span> {c.name}
            </button>
          ))}
        </div>
      )}

      {/* ASSET MANAGER */}
      {activeTab === 'assets' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <div className={`${cardBase} overflow-hidden`}>
              <div className={`flex justify-between items-center p-4 border-b ${dark ? 'border-[#2a2b36]' : 'border-gray-100'}`}>
                <h3 className={`font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>Archivos de {selectedClient.name}</h3>
                <button onClick={() => notify('🚀 Subiendo archivo...')} className="flex items-center gap-2 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold rounded-lg">
                  <Upload className="w-3 h-3" /> Subir Archivo
                </button>
              </div>
              <div className="p-4 space-y-2">
                {selectedClient.assets.map(asset => (
                  <div key={asset.id} className={`flex items-center justify-between p-3 rounded-xl ${dark ? 'hover:bg-white/5' : 'hover:bg-gray-50'} transition-colors group`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${dark ? 'bg-white/5' : 'bg-gray-100'}`}>
                        {assetTypeIcon(asset.type)}
                      </div>
                      <div>
                        <p className={`text-sm font-semibold ${dark ? 'text-gray-200' : 'text-gray-800'}`}>{asset.name}</p>
                        <p className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{asset.size}</p>
                      </div>
                    </div>
                    <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => notify('📥 Descargando archivo...')} className={`p-1.5 rounded ${dark ? 'bg-white/5 text-gray-400 hover:text-white' : 'bg-gray-100 text-gray-500'}`}><Download className="w-3 h-3" /></button>
                      <button onClick={() => notify('🔗 Enlace copiado')} className={`p-1.5 rounded ${dark ? 'bg-white/5 text-gray-400 hover:text-white' : 'bg-gray-100 text-gray-500'}`}><Link2 className="w-3 h-3" /></button>
                    </div>
                  </div>
                ))}
                <div className={`mt-2 h-20 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors ${dark ? 'border-[#2a2b36] hover:border-amber-500/50 text-gray-600' : 'border-gray-300 hover:border-amber-400 text-gray-400'}`}>
                  <Upload className="w-5 h-5" />
                  <span className="text-xs font-medium">Arrastra archivos aquí o haz clic para subir</span>
                </div>
              </div>
            </div>
          </div>

          {/* Social Credentials */}
          <div className={`p-5 ${cardBase}`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`font-bold flex items-center gap-2 ${dark ? 'text-white' : 'text-gray-900'}`}>
                <Lock className="w-4 h-4 text-amber-500" /> Accesos & Credenciales
              </h3>
              <button onClick={() => setShowPasswords(!showPasswords)} className={`text-xs px-2 py-1 rounded-lg font-medium ${dark ? 'bg-white/5 text-gray-400' : 'bg-gray-100 text-gray-600'}`}>
                {showPasswords ? 'Ocultar' : 'Mostrar'}
              </button>
            </div>
            <div className="space-y-3">
              {Object.entries(selectedClient.brief.socialHandles).map(([platform, handle]) => (
                <div key={platform} className={`p-3 rounded-xl ${dark ? 'bg-[#1a1b23]' : 'bg-gray-50'}`}>
                  <p className={`text-xs font-bold uppercase tracking-wider mb-1 capitalize ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{platform}</p>
                  <p className={`text-sm font-medium ${dark ? 'text-gray-200' : 'text-gray-800'}`}>{handle}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className={`text-xs font-mono ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
                      {showPasswords ? selectedClient.brief.socialPasswords[platform] : '••••••••••••'}
                    </p>
                    {showPasswords && (
                      <button onClick={() => handleCopy(selectedClient.brief.socialPasswords[platform], platform)} className="text-amber-500 hover:text-amber-600 transition-colors">
                        {copied === platform ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* BRAND BRIEF */}
      {activeTab === 'brief' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className={`p-6 ${cardBase} space-y-5`}>
            <h3 className={`font-bold text-lg ${dark ? 'text-white' : 'text-gray-900'}`}>Brief de Marca — {selectedClient.name}</h3>
            {[
              { label: 'Industria', value: selectedClient.brief.industry },
              { label: 'Año de Fundación', value: selectedClient.brief.founded },
              { label: 'Ubicación', value: selectedClient.brief.location },
              { label: 'Misión', value: selectedClient.brief.mission },
              { label: 'Tono de Comunicación', value: selectedClient.brief.tone },
              { label: 'Público Objetivo', value: selectedClient.brief.target },
              { label: 'Tipografías', value: selectedClient.brief.fonts },
            ].map(field => (
              <div key={field.label}>
                <p className={`text-xs font-bold uppercase tracking-widest mb-1 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{field.label}</p>
                <p className={`text-sm leading-relaxed ${dark ? 'text-gray-200' : 'text-gray-700'}`}>{field.value}</p>
              </div>
            ))}
            <div>
              <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>Valores de Marca</p>
              <div className="flex flex-wrap gap-2">
                {selectedClient.brief.values.map(v => (
                  <span key={v} className="px-3 py-1 bg-amber-500/10 text-amber-500 text-xs font-bold rounded-full">{v}</span>
                ))}
              </div>
            </div>
          </div>
          <div className={`p-6 ${cardBase} space-y-5`}>
            <div>
              <p className={`text-xs font-bold uppercase tracking-widest mb-3 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>Paleta de Colores</p>
              <div className="flex gap-3">
                {selectedClient.brief.colors.map((c, i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <div className="w-12 h-12 rounded-xl shadow-lg border border-black/10" style={{ backgroundColor: c }}></div>
                    <p className={`text-xs font-mono ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{c}</p>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className={`text-xs font-bold uppercase tracking-widest mb-2 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>Competidores</p>
              <div className="flex flex-wrap gap-2">
                {selectedClient.brief.competitors.map(comp => (
                  <span key={comp} className={`px-3 py-1 text-xs font-medium rounded-lg ${dark ? 'bg-white/5 text-gray-300' : 'bg-gray-100 text-gray-600'}`}>{comp}</span>
                ))}
              </div>
            </div>
            <div className={`p-4 rounded-xl border border-dashed border-amber-500/30 bg-amber-500/5 text-center`}>
              <p className="text-amber-500 text-sm font-medium">+ Completar Brief con IA</p>
              <p className={`text-xs mt-1 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>Usa el CM Brain para sugerir automáticamente el tono y estrategia de marca.</p>
            </div>
          </div>
        </div>
      )}

      {/* LEGAL LIBRARY */}
      {activeTab === 'legal' && (
        <div className="space-y-4 max-w-4xl">
          <p className={`text-sm mb-4 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Plantillas legales redactadas por expertos. Descarga, personaliza y usa con confianza.</p>
          {legalTemplates.map(tmpl => (
            <div key={tmpl.id} className={`p-5 rounded-xl border flex items-center justify-between group ${dark ? 'bg-[#121318] border-[#2a2b36] hover:border-amber-500/40' : 'bg-white border-gray-200 hover:border-amber-400'} transition-all`}>
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0`}>
                  <FileText className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={`font-bold text-sm ${dark ? 'text-gray-100' : 'text-gray-900'}`}>{tmpl.title}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-500 font-bold">{tmpl.tag}</span>
                  </div>
                  <p className={`text-xs leading-relaxed ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{tmpl.desc}</p>
                  <p className={`text-xs mt-1 ${dark ? 'text-gray-600' : 'text-gray-400'}`}>{tmpl.pages} páginas</p>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button className={`p-2 rounded-lg text-sm font-medium transition-colors ${dark ? 'bg-white/5 text-gray-400 hover:text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
                  <ExternalLink className="w-4 h-4" />
                </button>
                <button onClick={() => notify(`📥 Descargando ${tmpl.title}...`)} className="flex items-center gap-1 px-4 py-2 bg-amber-500 hover:bg-amber-600 text-black text-xs font-bold rounded-lg transition-colors">
                  <Download className="w-3 h-3" /> Descargar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
