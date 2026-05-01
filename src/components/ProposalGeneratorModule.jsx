import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText, Building2, CheckCircle, DollarSign, Briefcase,
  Download, Edit, Plus, ChevronDown, ChevronUp, Zap, Globe, Target, Loader2
} from 'lucide-react';
import useStore from '../store/useStore';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const services = [
  { id: 'social', name: 'Gestión de Redes Sociales', description: '12 posts mensuales en Instagram + Facebook. Estrategia de contenido, diseño gráfico y copywriting.', price: 800 },
  { id: 'ads', name: 'Campaña Meta Ads', description: 'Gestión completa de anuncios en Facebook e Instagram. Incluye segmentación, creativos A/B y optimización.', price: 600 },
  { id: 'seo', name: 'Posicionamiento SEO', description: 'Auditoría técnica, creación de contenido optimizado y link building para mejorar la visibilidad en Google.', price: 1200 },
  { id: 'branding', name: 'Identidad de Marca Completa', description: 'Logo, manual de marca, paleta de colores, tipografías y aplicaciones. Entrega en todos los formatos.', price: 2500 },
  { id: 'email', name: 'Email Marketing', description: 'Diseño de secuencias automatizadas, newsletters mensuales y gestión de la base de datos de contactos.', price: 400 },
];

export default function ProposalGeneratorModule() {
  const { theme } = useStore();
  const [clientName, setClientName] = useState('Restaurante El Fuego');
  const [contactName, setContactName] = useState('Carlos Mendoza');
  const [selectedServices, setSelectedServices] = useState({ social: true, ads: true });
  const [setupFee, setSetupFee] = useState(500);
  const [agencyName] = useState('MakiOS Agency');
  const [notes, setNotes] = useState('Esta propuesta tiene una validez de 15 días calendario. Los precios están expresados en USD.');
  const [preview, setPreview] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);

  const toggleService = (id) => {
    setSelectedServices(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedList = services.filter(s => selectedServices[s.id]);
  const monthly = selectedList.reduce((a, s) => a + s.price, 0);
  const total = monthly + setupFee;

  const handleDownloadPDF = async () => {
    setIsGenerating(true);
    try {
      const element = document.getElementById('proposal-preview');
      // Hide the download button during capture
      const btn = document.getElementById('download-btn');
      if (btn) btn.style.display = 'none';
      
      const canvas = await html2canvas(element, { scale: 2, useCORS: true, logging: false });
      
      if (btn) btn.style.display = 'flex';
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`Propuesta_${clientName.replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Hubo un error al generar el PDF.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className={`min-h-[calc(100vh-88px)] p-6 ${theme === 'dark' ? 'bg-[#0b0c10]' : 'bg-gray-50'}`}>
      <div className="mb-6">
        <h1 className={`text-3xl font-black tracking-tight flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          <FileText className="w-8 h-8 text-violet-500" />
          Generador de Propuestas
        </h1>
        <p className={`mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
          Crea propuestas comerciales profesionales en segundos. Listas para cerrar clientes.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

        {/* Builder */}
        <div className="space-y-6">
          <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
            <h2 className={`font-bold text-lg mb-4 flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <Building2 className="w-5 h-5 text-violet-500" /> Datos del Cliente
            </h2>
            <div className="space-y-4">
              {[
                { label: 'Nombre del Negocio / Cliente', value: clientName, setter: setClientName },
                { label: 'Nombre del Contacto', value: contactName, setter: setContactName },
              ].map(field => (
                <div key={field.label}>
                  <label className={`block text-sm font-medium mb-1.5 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{field.label}</label>
                  <input type="text" value={field.value} onChange={e => field.setter(e.target.value)}
                    className={`w-full px-4 py-2.5 rounded-lg border outline-none focus:ring-2 focus:ring-violet-500 text-sm ${theme === 'dark' ? 'bg-[#1a1b23] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                </div>
              ))}
            </div>
          </div>

          <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
            <h2 className={`font-bold text-lg mb-4 flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <Briefcase className="w-5 h-5 text-violet-500" /> Selecciona los Servicios
            </h2>
            <div className="space-y-3">
              {services.map(service => (
                <div key={service.id}
                  onClick={() => toggleService(service.id)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${selectedServices[service.id] ? 'border-violet-500 bg-violet-500/10' : (theme === 'dark' ? 'border-[#2a2b36] bg-[#1a1b23] hover:border-gray-600' : 'border-gray-200 bg-gray-50 hover:border-gray-300')}`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${selectedServices[service.id] ? 'bg-violet-500 border-violet-500' : (theme === 'dark' ? 'border-gray-600' : 'border-gray-300')}`}>
                        {selectedServices[service.id] && <CheckCircle className="w-3 h-3 text-white" />}
                      </div>
                      <span className={`font-semibold text-sm ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>{service.name}</span>
                    </div>
                    <span className="text-violet-500 font-bold text-sm">${service.price}/mes</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <label className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Setup Fee (único)</label>
              <div className="relative w-32">
                <DollarSign className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-500" />
                <input type="number" value={setupFee} onChange={e => setSetupFee(Number(e.target.value))}
                  className={`w-full pl-6 pr-2 py-2 rounded-lg border text-sm text-right font-bold outline-none focus:ring-2 focus:ring-violet-500 ${theme === 'dark' ? 'bg-[#1a1b23] border-[#2a2b36] text-white' : 'bg-white border-gray-300'}`} />
              </div>
            </div>
          </div>

          <div>
            <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>Notas / Condiciones Adicionales</label>
            <textarea rows={3} value={notes} onChange={e => setNotes(e.target.value)}
              className={`w-full px-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-violet-500 text-sm resize-none ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36] text-gray-300' : 'bg-white border-gray-200'}`} />
          </div>

          <button onClick={() => setPreview(!preview)}
            className="w-full flex items-center justify-center gap-2 py-3.5 bg-gradient-to-r from-violet-600 to-purple-700 hover:from-violet-700 hover:to-purple-800 text-white font-bold rounded-xl shadow-lg transition-all transform hover:scale-[1.02]">
            <Zap className="w-5 h-5" /> {preview ? 'Editar Propuesta' : 'Generar Vista Previa'}
          </button>
        </div>

        {/* Preview */}
        <div>
          <motion.div id="proposal-preview"
            className={`rounded-2xl border overflow-hidden ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'} shadow-2xl`}
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            
            {/* Proposal Header */}
            <div className="bg-gradient-to-br from-violet-700 to-purple-900 p-8 text-white">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-violet-300 mb-1">Propuesta Comercial</p>
                  <h2 className="text-2xl font-black">Estrategia Digital a Medida</h2>
                </div>
                <div className="text-right">
                  <p className="font-black text-lg">{agencyName}</p>
                  <p className="text-violet-300 text-xs">Powered by MakiOS</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-violet-300 text-xs mb-1">Para:</p>
                  <p className="font-bold">{clientName}</p>
                  <p className="text-violet-200">{contactName}</p>
                </div>
                <div className="text-right">
                  <p className="text-violet-300 text-xs mb-1">Fecha:</p>
                  <p className="font-bold">{new Date().toLocaleDateString('es-ES', { day: '2-digit', month: 'long', year: 'numeric' })}</p>
                </div>
              </div>
            </div>

            {/* Services List */}
            <div className="p-6">
              <h3 className={`font-bold text-sm uppercase tracking-widest mb-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>Servicios Incluidos</h3>
              {selectedList.length > 0 ? (
                <div className="space-y-3">
                  {selectedList.map(s => (
                    <div key={s.id} className={`flex justify-between items-start p-3 rounded-lg ${theme === 'dark' ? 'bg-[#1a1b23]' : 'bg-gray-50'}`}>
                      <div>
                        <p className={`text-sm font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{s.name}</p>
                        <p className={`text-xs mt-0.5 ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>{s.description}</p>
                      </div>
                      <span className="text-violet-500 font-bold text-sm ml-4 whitespace-nowrap">${s.price}/mes</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm text-center py-4">Selecciona al menos un servicio</p>
              )}

              {/* Totals */}
              <div className={`mt-6 pt-4 border-t space-y-2 ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Mensualidad (Retainer):</span>
                  <span className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>${monthly.toLocaleString()}/mes</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Setup Inicial (único):</span>
                  <span className={`font-bold ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>${setupFee.toLocaleString()}</span>
                </div>
                <div className={`flex justify-between pt-3 border-t ${theme === 'dark' ? 'border-gray-800' : 'border-gray-200'}`}>
                  <span className="font-black text-lg">Inversión Mes 1 Total:</span>
                  <span className="text-2xl font-black text-violet-500">${total.toLocaleString()}</span>
                </div>
              </div>

              {notes && (
                <div className={`mt-4 p-4 rounded-xl text-xs ${theme === 'dark' ? 'bg-[#1a1b23] text-gray-400' : 'bg-gray-50 text-gray-500'}`}>
                  <p className="font-bold mb-1">Notas:</p>
                  <p>{notes}</p>
                </div>
              )}

              <button id="download-btn" onClick={handleDownloadPDF} disabled={isGenerating}
                className="w-full mt-6 flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-violet-600 to-purple-700 text-white font-bold rounded-xl transition-all hover:opacity-90 disabled:opacity-50">
                {isGenerating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                {isGenerating ? 'Generando PDF...' : 'Descargar PDF'}
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
