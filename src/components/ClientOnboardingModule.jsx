import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Rocket, CheckCircle2, Circle, Clock, ChevronRight,
  User, Calendar, Zap, MessageSquare, FileText,
  BarChart2, Settings, Users, Star, AlertCircle, Download
} from 'lucide-react';
import useStore from '../store/useStore';
import { useLocalStorage } from '../hooks/useLocalStorage';

const onboardingPhases = [
  {
    id: 1,
    phase: 'Día 1-3: Firma y Bienvenida',
    color: 'from-blue-500 to-cyan-500',
    tasks: [
      { id: 't1', title: 'Enviar email de bienvenida con accesos al Portal del Cliente', responsible: 'Account Manager', done: true },
      { id: 't2', title: 'Firmar contrato de servicios y NDA', responsible: 'CEO', done: true },
      { id: 't3', title: 'Cobrar Setup Fee (primer pago)', responsible: 'CEO', done: true },
      { id: 't4', title: 'Enviar formulario de Brand Brief para que el cliente lo complete', responsible: 'Account Manager', done: true },
    ]
  },
  {
    id: 2,
    phase: 'Día 4-7: Investigación y Estrategia',
    color: 'from-violet-500 to-purple-600',
    tasks: [
      { id: 't5', title: 'Analizar la presencia digital actual del cliente (auditoría)', responsible: 'Estratega', done: true },
      { id: 't6', title: 'Investigar 3 competidores principales', responsible: 'Estratega', done: false },
      { id: 't7', title: 'Crear el Brand Brief en el Centro de Recursos de MakiOS', responsible: 'Account Manager', done: false },
      { id: 't8', title: 'Solicitar accesos a todas las redes sociales y Meta Business', responsible: 'Media Buyer', done: false },
    ]
  },
  {
    id: 3,
    phase: 'Día 8-14: Kick-Off y Primer Contenido',
    color: 'from-orange-500 to-red-500',
    tasks: [
      { id: 't9', title: 'Reunión de Kick-Off con el cliente (30-60 min)', responsible: 'Account Manager + CEO', done: false },
      { id: 't10', title: 'Presentar estrategia de contenido del Mes 1', responsible: 'Content Strategist', done: false },
      { id: 't11', title: 'Crear los primeros 4 posts para aprobación en el Portal', responsible: 'Community Manager', done: false },
      { id: 't12', title: 'Configurar campañas de Ads si aplica', responsible: 'Media Buyer', done: false },
    ]
  },
  {
    id: 4,
    phase: 'Día 15-30: Ejecución y Ajuste',
    color: 'from-green-500 to-emerald-600',
    tasks: [
      { id: 't13', title: 'Publicar el primer contenido aprobado', responsible: 'Community Manager', done: false },
      { id: 't14', title: 'Iniciar campañas de Ads con presupuesto mínimo de prueba', responsible: 'Media Buyer', done: false },
      { id: 't15', title: 'Check-in semanal con el cliente (15 min)', responsible: 'Account Manager', done: false },
      { id: 't16', title: 'Enviar primer reporte de métricas de la semana', responsible: 'Analista', done: false },
      { id: 't17', title: 'Solicitar primer pago de mensualidad', responsible: 'CEO', done: false },
    ]
  }
];

const intakeFormFields = [
  { section: 'Información General', fields: ['Nombre del negocio', 'Industria/Nicho', 'Año de fundación', 'Ciudad y país', 'Sitio web actual'] },
  { section: 'Identidad de Marca', fields: ['Colores corporativos (HEX)', 'Tipografías usadas', 'Misión y visión', 'Valores de marca', 'Tono de comunicación'] },
  { section: 'Audiencia y Competencia', fields: ['Describe tu cliente ideal', 'Rango de edad del público', 'Principales competidores (3)', 'Qué te diferencia de ellos'] },
  { section: 'Objetivos y Expectativas', fields: ['¿Qué esperas lograr en 90 días?', 'KPIs más importantes para ti', '¿Has trabajado con una agencia antes?', 'Presupuesto mensual disponible para Ads'] },
  { section: 'Accesos y Recursos', fields: ['Usuario de Instagram', 'Contraseña de Instagram', 'Acceso a Meta Business Manager', 'Google Analytics (si tienes)', 'Dropbox/Drive con fotos de la marca'] },
];

export default function ClientOnboardingModule() {
  const { theme } = useStore();
  const [activeTab, setActiveTab] = useState('checklist');
  const initialTaskState = onboardingPhases.flatMap(p => p.tasks).reduce((acc, t) => ({ ...acc, [t.id]: t.done }), {});
  const [tasks, setTasks] = useLocalStorage('makios_onboarding_tasks', initialTaskState);
  const [selectedClient, setSelectedClient] = useState('Restaurante El Fuego');
  const [expandedPhase, setExpandedPhase] = useState(1);
  const [notification, setNotification] = useState('');

  const dark = theme === 'dark';
  const card = `rounded-2xl border ${dark ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`;

  const notify = (msg) => { setNotification(msg); setTimeout(() => setNotification(''), 3000); };

  const toggleTask = (id) => setTasks(prev => ({ ...prev, [id]: !prev[id] }));

  const totalTasks = onboardingPhases.flatMap(p => p.tasks).length;
  const doneTasks = Object.values(tasks).filter(Boolean).length;
  const progress = Math.round((doneTasks / totalTasks) * 100);

  return (
    <div className={`min-h-[calc(100vh-88px)] p-6 ${dark ? 'bg-[#0b0c10]' : 'bg-gray-50'}`}>
      <AnimatePresence>
        {notification && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50 px-5 py-3 bg-orange-500 text-white rounded-xl shadow-2xl font-medium text-sm">
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="mb-6">
        <h1 className={`text-3xl font-black flex items-center gap-2 ${dark ? 'text-white' : 'text-gray-900'}`}>
          <Rocket className="w-8 h-8 text-orange-500" /> Onboarding de Clientes
        </h1>
        <p className={`mt-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Flujo profesional de inicio para cada nuevo cliente. Desde la firma hasta el primer mes.</p>
      </div>

      <div className={`flex gap-2 mb-6 p-1 rounded-xl w-max ${dark ? 'bg-white/5' : 'bg-gray-100'}`}>
        {[
          { id: 'checklist', label: 'Checklist de 30 Días', icon: CheckCircle2 },
          { id: 'intake', label: 'Formulario de Intake', icon: FileText },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? (dark ? 'bg-[#1a1b23] text-orange-400 shadow' : 'bg-white text-orange-600 shadow') : (dark ? 'text-gray-400' : 'text-gray-500')}`}>
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      {/* CHECKLIST TAB */}
      {activeTab === 'checklist' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {/* Progress Bar */}
            <div className={`p-5 ${card}`}>
              <div className="flex justify-between items-center mb-2">
                <h3 className={`font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>Progreso de {selectedClient}</h3>
                <span className="text-orange-500 font-black text-lg">{progress}%</span>
              </div>
              <div className={`w-full rounded-full h-3 ${dark ? 'bg-white/10' : 'bg-gray-200'}`}>
                <motion.div className="h-3 rounded-full bg-gradient-to-r from-orange-500 to-red-500"
                  initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.8, ease: 'easeOut' }} />
              </div>
              <p className={`text-xs mt-2 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{doneTasks} de {totalTasks} tareas completadas</p>
            </div>

            {onboardingPhases.map(phase => {
              const phaseTasksDone = phase.tasks.filter(t => tasks[t.id]).length;
              const phaseProgress = Math.round((phaseTasksDone / phase.tasks.length) * 100);
              return (
                <div key={phase.id} className={card}>
                  <button onClick={() => setExpandedPhase(expandedPhase === phase.id ? null : phase.id)}
                    className={`w-full p-4 flex items-center justify-between text-left rounded-2xl ${expandedPhase === phase.id ? (dark ? 'bg-white/5' : 'bg-gray-50') : ''}`}>
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${phase.color} flex items-center justify-center text-white font-black`}>{phase.id}</div>
                      <div>
                        <p className={`font-bold text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>{phase.phase}</p>
                        <p className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{phaseTasksDone}/{phase.tasks.length} tareas · {phaseProgress}%</p>
                      </div>
                    </div>
                    <ChevronRight className={`w-5 h-5 text-gray-400 transition-transform ${expandedPhase === phase.id ? 'rotate-90' : ''}`} />
                  </button>

                  <AnimatePresence>
                    {expandedPhase === phase.id && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden">
                        <div className={`px-4 pb-4 space-y-2 border-t ${dark ? 'border-[#2a2b36]' : 'border-gray-100'}`}>
                          {phase.tasks.map(task => (
                            <div key={task.id} onClick={() => toggleTask(task.id)}
                              className={`mt-2 flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all ${tasks[task.id] ? (dark ? 'bg-green-500/10' : 'bg-green-50') : (dark ? 'hover:bg-white/5' : 'hover:bg-gray-50')}`}>
                              {tasks[task.id]
                                ? <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                                : <Circle className="w-5 h-5 text-gray-500 flex-shrink-0" />}
                              <div className="flex-1">
                                <p className={`text-sm font-medium ${tasks[task.id] ? 'line-through text-gray-500' : (dark ? 'text-gray-200' : 'text-gray-800')}`}>{task.title}</p>
                                <p className={`text-xs ${dark ? 'text-gray-600' : 'text-gray-400'}`}>Responsable: {task.responsible}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Panel */}
          <div className="space-y-4">
            <div className={`p-5 ${card}`}>
              <h3 className={`font-bold mb-3 ${dark ? 'text-white' : 'text-gray-900'}`}>Cliente Activo</h3>
              <select value={selectedClient} onChange={e => setSelectedClient(e.target.value)}
                className={`w-full px-3 py-2.5 rounded-xl border text-sm outline-none ${dark ? 'bg-[#1a1b23] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`}>
                {['Restaurante El Fuego', 'Clínica Dental Sonrisas', 'Tech Startup XYZ'].map(c => <option key={c}>{c}</option>)}
              </select>
            </div>

            <div className={`p-5 ${card}`}>
              <h3 className={`font-bold mb-3 ${dark ? 'text-white' : 'text-gray-900'}`}>Próximas Acciones</h3>
              <div className="space-y-2">
                {onboardingPhases.flatMap(p => p.tasks).filter(t => !tasks[t.id]).slice(0, 4).map(task => (
                  <div key={task.id} className={`flex items-start gap-2 p-2 rounded-lg ${dark ? 'bg-white/5' : 'bg-gray-50'}`}>
                    <AlertCircle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
                    <p className={`text-xs ${dark ? 'text-gray-300' : 'text-gray-700'}`}>{task.title}</p>
                  </div>
                ))}
              </div>
            </div>

            <button className="w-full py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2">
              <Download className="w-4 h-4" /> Exportar Checklist PDF
            </button>
          </div>
        </div>
      )}

      {/* INTAKE FORM */}
      {activeTab === 'intake' && (
        <div className="max-w-3xl space-y-5">
          <div className={`p-4 rounded-xl border border-orange-500/30 bg-orange-500/10`}>
            <p className="text-orange-400 text-sm font-medium">💡 Este formulario se envía al cliente por email con un link personalizado. Cuando lo completa, toda la información se guarda automáticamente en el Brand Brief del Centro de Recursos.</p>
          </div>
          {intakeFormFields.map(section => (
            <div key={section.section} className={`p-5 ${card}`}>
              <h3 className={`font-bold text-base mb-4 flex items-center gap-2 ${dark ? 'text-white' : 'text-gray-900'}`}>
                <div className="w-2 h-5 rounded-full bg-gradient-to-b from-orange-500 to-red-500"></div>
                {section.section}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {section.fields.map(field => (
                  <div key={field}>
                    <label className={`block text-xs font-semibold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{field}</label>
                    <input type="text" placeholder={`Ingresa ${field.toLowerCase()}...`}
                      className={`w-full px-3 py-2 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-orange-500 ${dark ? 'bg-[#1a1b23] border-[#2a2b36] text-white placeholder:text-gray-600' : 'bg-gray-50 border-gray-300 placeholder:text-gray-400'}`} />
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="flex gap-3">
            <button onClick={() => notify('✅ Información guardada correctamente en el Brand Brief.')}
              className="flex-1 py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold rounded-xl text-sm transition-all hover:opacity-90">
              Guardar Información del Cliente
            </button>
            <button onClick={() => notify('📧 Link de formulario enviado al cliente por email.')}
              className={`px-6 py-3 text-sm font-bold rounded-xl border transition-all ${dark ? 'border-[#2a2b36] text-gray-400 hover:text-white hover:bg-white/5' : 'border-gray-300 text-gray-600 hover:bg-gray-50'}`}>
              Enviar Link al Cliente
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
