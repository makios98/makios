import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Rocket, 
  Target, 
  Users, 
  FileText, 
  Briefcase, 
  ChevronRight, 
  CheckCircle, 
  Play,
  Mail,
  MessageSquare,
  TrendingUp,
  Award,
  DollarSign
} from 'lucide-react';
import useStore from '../store/useStore';

const RoadmapStep = ({ number, title, description, isCompleted, isActive, onClick }) => {
  const { theme } = useStore();
  
  return (
    <div 
      className={`relative p-6 rounded-2xl cursor-pointer transition-all duration-300 border ${
        isActive 
          ? (theme === 'dark' ? 'bg-[#1e1f25] border-[#4f46e5] shadow-[0_0_15px_rgba(79,70,229,0.3)]' : 'bg-white border-[#4f46e5] shadow-lg') 
          : (theme === 'dark' ? 'bg-[#121318] border-[#2a2b36] hover:border-[#3a3b46]' : 'bg-gray-50 border-gray-200 hover:border-gray-300')
      }`}
      onClick={onClick}
    >
      <div className="flex items-start gap-4">
        <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
          isCompleted 
            ? 'bg-green-500/20 text-green-500' 
            : isActive 
              ? 'bg-[#4f46e5] text-white' 
              : 'bg-gray-200 dark:bg-gray-800 text-gray-500'
        }`}>
          {isCompleted ? <CheckCircle className="w-6 h-6" /> : number}
        </div>
        <div>
          <h3 className={`text-xl font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
            {title}
          </h3>
          <p className={`${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'} text-sm leading-relaxed`}>
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

const RoleCard = ({ title, icon: Icon, description, makiosFeature }) => {
  const { theme } = useStore();
  
  return (
    <div className={`p-6 rounded-xl border ${theme === 'dark' ? 'bg-[#1a1b23] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-4">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className={`text-lg font-bold mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{title}</h3>
      <p className={`text-sm mb-4 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>{description}</p>
      
      <div className={`mt-auto p-3 rounded-lg border border-dashed ${theme === 'dark' ? 'bg-[#0f1015] border-indigo-500/30' : 'bg-indigo-50 border-indigo-200'}`}>
        <p className="text-xs font-semibold text-indigo-500 mb-1">MakiOS lo automatiza con:</p>
        <p className={`text-sm ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{makiosFeature}</p>
      </div>
    </div>
  );
};

export default function AgencyIncubatorModule() {
  const { theme } = useStore();
  const [activeTab, setActiveTab] = useState('roadmap');
  const [activeStep, setActiveStep] = useState(1);

  return (
    <div className={`min-h-screen p-8 ${theme === 'dark' ? 'bg-[#0b0c10]' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className="mb-8">
        <h1 className={`text-4xl font-black tracking-tight mb-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          MakiOS <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-600">Academy</span>
        </h1>
        <p className={`text-lg ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}`}>
          El Business in a Box. Todo lo que necesitas para escalar tu Agencia de 0 a $10k/mes.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex space-x-2 mb-8 bg-black/5 p-1 rounded-xl w-max dark:bg-white/5">
        {[
          { id: 'roadmap', label: 'Roadmap del Fundador', icon: Rocket },
          { id: 'first_client', label: 'El Primer Cliente', icon: Target },
          { id: 'roles', label: 'Mapa de Roles', icon: Users },
          { id: 'crm', label: 'Mini-CRM & Propuestas', icon: Briefcase }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
              activeTab === tab.id
                ? 'bg-white dark:bg-[#1a1b23] text-indigo-600 dark:text-indigo-400 shadow-sm'
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content Area */}
      <div className="mt-8">
        
        {/* ROADMAP TAB */}
        {activeTab === 'roadmap' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-4">
              <RoadmapStep 
                number={1} 
                title="El Setup" 
                description="Define tu nicho, crea tu oferta irresistible y ponle precio a tus servicios."
                isActive={activeStep === 1}
                isCompleted={activeStep > 1}
                onClick={() => setActiveStep(1)}
              />
              <RoadmapStep 
                number={2} 
                title="Caza de Prospectos" 
                description="Aprende a usar Cold Email y DMs para generar tus primeras 5 llamadas."
                isActive={activeStep === 2}
                isCompleted={activeStep > 2}
                onClick={() => setActiveStep(2)}
              />
              <RoadmapStep 
                number={3} 
                title="Fulfillment con IA" 
                description="Usa el CM Brain de MakiOS para entregar resultados de 5 personas estando tú solo."
                isActive={activeStep === 3}
                isCompleted={activeStep > 3}
                onClick={() => setActiveStep(3)}
              />
              <RoadmapStep 
                number={4} 
                title="Escalamiento" 
                description="Contrata a tu primer equipo y delega usando el God's Eye de MakiOS."
                isActive={activeStep === 4}
                isCompleted={false}
                onClick={() => setActiveStep(4)}
              />
            </div>

            <div className={`lg:col-span-2 p-8 rounded-2xl border ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
              {activeStep === 1 && (
                <div>
                  <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                    <span className="text-indigo-500">Paso 1:</span> El Setup y la Oferta Irresistible
                  </h2>
                  <div className="aspect-video rounded-xl bg-gray-900 flex items-center justify-center mb-6 relative overflow-hidden group">
                     {/* Placeholder for a video lesson */}
                     <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070&auto=format&fit=crop')] bg-cover opacity-30 mix-blend-overlay"></div>
                     <button className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-white/30 transition-all z-10">
                       <Play className="w-8 h-8 text-white ml-1" />
                     </button>
                  </div>
                  <div className="space-y-4">
                    <h3 className="font-semibold text-lg">Tu Tarea de Hoy:</h3>
                    <ul className="space-y-3">
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full border-2 border-indigo-500 flex items-center justify-center mt-0.5"></div>
                        <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>Selecciona un nicho (Ej: Clínicas dentales, Restaurantes, Real Estate).</p>
                      </li>
                      <li className="flex items-start gap-3">
                        <div className="w-6 h-6 rounded-full border-2 border-indigo-500 flex items-center justify-center mt-0.5"></div>
                        <p className={theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}>Escribe tu "Elevator Pitch" en 1 sola frase.</p>
                      </li>
                    </ul>
                    <button className="mt-4 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors">
                      Completar Paso 1
                    </button>
                  </div>
                </div>
              )}
              {/* Other steps can be filled similarly */}
              {activeStep !== 1 && (
                <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
                  <Award className="w-16 h-16 text-indigo-500 mb-4 opacity-50" />
                  <h3 className="text-xl font-bold mb-2">Desbloquea el Paso {activeStep}</h3>
                  <p className="text-gray-500 max-w-md">Completa los pasos anteriores para acceder al material estratégico y plantillas de esta fase.</p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {/* FIRST CLIENT TAB */}
        {activeTab === 'first_client' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={`p-6 rounded-xl border ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
                <Mail className="w-8 h-8 text-indigo-500 mb-4" />
                <h3 className="text-xl font-bold mb-2">Plantillas de Cold Email</h3>
                <p className="text-sm text-gray-500 mb-4">Guiones probados para conseguir que el dueño del negocio lea tu correo y reserve una llamada.</p>
                <button className="text-indigo-500 font-medium hover:underline flex items-center gap-1">Ver Guiones <ChevronRight className="w-4 h-4"/></button>
              </div>
              <div className={`p-6 rounded-xl border ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
                <MessageSquare className="w-8 h-8 text-purple-500 mb-4" />
                <h3 className="text-xl font-bold mb-2">Estrategia de DMs (Instagram/LinkedIn)</h3>
                <p className="text-sm text-gray-500 mb-4">Cómo iniciar conversaciones sin sonar a vendedor y transicionar hacia una oferta de valor.</p>
                <button className="text-purple-500 font-medium hover:underline flex items-center gap-1">Ver Tácticas <ChevronRight className="w-4 h-4"/></button>
              </div>
            </div>
            
            <div className={`p-8 rounded-2xl border bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border-indigo-500/30`}>
              <h2 className="text-2xl font-bold mb-2 flex items-center gap-2 text-indigo-400">
                <Target className="w-6 h-6" /> El Generador de Pitch (IA)
              </h2>
              <p className="text-gray-400 mb-6 max-w-2xl">Dile a MakiOS a quién le vas a vender, y generaremos un mensaje personalizado garantizado para captar su atención.</p>
              
              <div className="flex gap-4 mb-4">
                <input 
                  type="text" 
                  placeholder="Ej: Dr. Ramírez (Clínica Dental en Bogotá)" 
                  className={`flex-1 px-4 py-3 rounded-lg border focus:ring-2 focus:ring-indigo-500 outline-none ${
                    theme === 'dark' ? 'bg-[#1a1b23] border-[#2a2b36] text-white' : 'bg-white border-gray-300'
                  }`}
                />
                <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg whitespace-nowrap transition-colors">
                  Generar Pitch
                </button>
              </div>
            </div>
          </motion.div>
        )}

        {/* ROLES TAB */}
        {activeTab === 'roles' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <p className="mb-8 text-gray-500 max-w-3xl">
              Una agencia tradicional requiere un equipo de 5 a 10 personas. MakiOS actúa como tu equipo base, permitiéndote escalar facturación sin aumentar la nómina.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <RoleCard 
                title="Media Buyer (Trafficker)"
                icon={TrendingUp}
                description="Encargado de crear, medir y optimizar campañas de anuncios en Meta y Google Ads."
                makiosFeature="Módulo Roas Simulator y Ads Manager para proyectar y crear campañas con IA."
              />
              <RoleCard 
                title="Content Manager"
                icon={FileText}
                description="Diseña la estrategia de contenido, escribe copies y calendariza las publicaciones."
                makiosFeature="CM Brain (Generación de contenido omnicanal) y OmniCalendar."
              />
              <RoleCard 
                title="Analista de Tendencias"
                icon={Rocket}
                description="Investiga qué está funcionando en el mercado para replicar el éxito."
                makiosFeature="Viral Music Tracker y Radar de Tendencias Predictivo."
              />
              <RoleCard 
                title="Account Manager"
                icon={Users}
                description="La cara de la agencia. Habla con los clientes y les envía reportes."
                makiosFeature="God's Eye Dashboard (Reportes automáticos en PDF marca blanca)."
              />
              <RoleCard 
                title="Closer de Ventas"
                icon={DollarSign}
                description="Toma las llamadas con prospectos y cierra los contratos (Tu rol inicial)."
                makiosFeature="Mini-CRM integrado y Pitch Generator."
              />
            </div>
          </motion.div>
        )}

        {/* CRM TAB */}
        {activeTab === 'crm' && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col items-center justify-center py-20 text-center">
            <Briefcase className="w-20 h-20 text-indigo-500 mb-6" />
            <h2 className="text-3xl font-bold mb-4">MakiOS CRM & Propuestas</h2>
            <p className="text-gray-500 max-w-lg mb-8">
              Pronto podrás gestionar tus prospectos y generar propuestas en PDF con un clic directamente desde aquí.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-500/10 text-indigo-500 rounded-full font-medium text-sm border border-indigo-500/20">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
              </span>
              Módulo en Construcción
            </div>
          </motion.div>
        )}

      </div>
    </div>
  );
}
