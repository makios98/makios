import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen, ChevronDown, ChevronUp, MessageSquare, AlertTriangle,
  Users, DollarSign, Shield, Search, Star, Copy, Check
} from 'lucide-react';
import useStore from '../store/useStore';

const playbook = [
  {
    id: 'sales',
    category: '📞 Scripts de Ventas',
    icon: MessageSquare,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10',
    items: [
      {
        title: 'Cold DM de Instagram/LinkedIn (Acercamiento Inicial)',
        tag: 'Alta Conversión',
        content: `Hola [Nombre], vi que tienes [Negocio] en [Ciudad]. Me di cuenta de que tu presencia en Instagram tiene mucho potencial que todavía no está siendo aprovechado al máximo.

En los últimos 3 meses ayudé a negocios similares a crecer su audiencia un +200% y a conseguir más clientes por redes.

¿Te gustaría que te mande un análisis gratuito de tu cuenta esta semana?

(Sin compromiso, no te voy a vender nada en esta primera conversación)`
      },
      {
        title: 'Manejo de Objeción: "Está muy caro"',
        tag: 'Crítico',
        content: `"Entiendo perfectamente tu preocupación. El precio no es un gasto, es una inversión.

Déjame preguntarte: ¿cuánto te cuesta cada semana no tener clientes suficientes? ¿Cuánto pierde tu negocio por no aparecer en Google o en las redes?

Con el servicio que te propongo, si cerramos solo 1 cliente nuevo gracias a las redes, ya recuperaste el 100% de la inversión del mes. El resto es ganancia pura.

¿Qué te parece si lo intentamos un mes y medimos resultados juntos?"`
      },
      {
        title: 'Cierre de Reunión (Follow-Up 48h)',
        tag: 'Estándar',
        content: `Hola [Nombre], ¿cómo estás?

Quería hacer seguimiento a nuestra conversación del [día]. Sé que tienes muchas cosas en mente, pero quería recordarte que la propuesta que te enviamos sigue vigente hasta el [fecha].

Tenemos disponibilidad limitada para nuevos clientes este mes y quiero asegurarme de que podamos trabajar juntos.

¿Tienes 15 minutos esta semana para resolver las últimas dudas y arrancar?`
      },
    ]
  },
  {
    id: 'clients',
    category: '🤝 Protocolo de Atención al Cliente',
    icon: Users,
    color: 'text-green-500',
    bg: 'bg-green-500/10',
    items: [
      {
        title: 'Bienvenida al Nuevo Cliente (Onboarding)',
        tag: 'Obligatorio',
        content: `Asunto: ¡Bienvenido a la Familia, [Nombre]! 🚀

¡Hola [Nombre]!

Estamos muy emocionados de comenzar este proyecto juntos. Aquí tienes todo lo que necesitas saber para empezar:

✅ Próximos pasos:
1. En las próximas 48h te enviaremos el formulario de Brief de Marca para conocer tu negocio en detalle.
2. Esta semana tenemos la reunión de Kick-Off donde presentamos la estrategia inicial.
3. A partir del día 15, recibirás los primeros contenidos para tu aprobación.

📌 Tu gestor de cuenta es [Nombre del CM]. Está disponible de Lunes a Viernes de 9am a 6pm.

¡Vamos a hacer cosas increíbles juntos!`
      },
      {
        title: 'Respuesta a Queja o Reclamo de Cliente',
        tag: 'Crítico',
        content: `Hola [Nombre],

Primero que todo, lamento que hayas tenido esta experiencia. Tu satisfacción es nuestra prioridad absoluta y tomamos este tipo de situaciones muy en serio.

He revisado el caso y tienes toda la razón. [Describe lo que salió mal brevemente].

Para compensar esto, vamos a [solución concreta: repetir el trabajo, ofrecer un mes de descuento, añadir un servicio extra].

Esto no volverá a ocurrir porque hemos implementado [medida correctiva].

Muchas gracias por tu confianza y por comunicárnoslo. Seguimos trabajando para ti.`
      },
      {
        title: 'Cobro de Factura Atrasada',
        tag: 'Financiero',
        content: `Asunto: Recordatorio de Pago — Factura [#Número]

Hola [Nombre],

Espero que estés muy bien. Te escribo porque la factura [#Número] por un monto de $[X], correspondiente al mes de [Mes], tiene un vencimiento pendiente desde el [fecha].

Entendemos que a veces estos detalles se pasan por alto. Si ya realizaste el pago, por favor ignora este mensaje.

De lo contrario, puedes hacer la transferencia a:
- Banco: [Banco]
- Número de Cuenta: [Cuenta]

Si tienes algún inconveniente o quieres hablar sobre opciones de pago, estoy disponible para coordinar.

¡Gracias y un saludo!`
      }
    ]
  },
  {
    id: 'crisis',
    category: '🚨 Protocolos de Crisis',
    icon: AlertTriangle,
    color: 'text-orange-500',
    bg: 'bg-orange-500/10',
    items: [
      {
        title: 'Meta bloqueó la cuenta publicitaria del cliente',
        tag: 'Urgente',
        content: `PROTOCOLO DE EMERGENCIA — Cuenta Bloqueada en Meta

PASO 1 (0-30 min): No entres en pánico. Informa al cliente de inmediato con calma.
"Hola [Cliente], hemos detectado una suspensión temporal en la cuenta de ads. Esto es más común de lo que parece y tenemos el protocolo para resolverlo."

PASO 2: Revisa el Centro de Soporte de Meta Business para identificar la razón exacta del bloqueo.

PASO 3: Apela usando el formulario oficial de Meta (Centro de Soporte > Cuentas > Solicitar revisión).

PASO 4: Mientras se resuelve el appeal, migra temporalmente las campañas activas a una cuenta de respaldo (si existe).

PASO 5: Si el appeal tarda más de 72h, considera lanzar con otra cuenta BM vinculada.

TIEMPO ESTIMADO DE RESOLUCIÓN: 48-96 horas hábiles.`
      },
      {
        title: 'Comentario negativo viral en redes del cliente',
        tag: 'Reputación',
        content: `PROTOCOLO — Gestión de Reputación Online

PASO 1 (Primeros 15 min): Evalúa si el comentario es legítimo o un troll. NO borres el comentario (genera más viralidad negativa).

PASO 2: Responde públicamente con calma y empatía:
"Hola [Nombre], lamentamos mucho esta situación. Nos importa mucho tu experiencia. Por favor escríbenos a [email/DM] para resolverlo personalmente."

PASO 3: Contacta al cliente directamente por privado con una solución concreta.

PASO 4: Si el cliente queda satisfecho, pídele (amablemente) que actualice su comentario.

PASO 5: Genera contenido positivo en los próximos días para diluir el alcance del comentario negativo.`
      }
    ]
  },
  {
    id: 'social_ops',
    category: '📱 Operaciones de Redes Sociales',
    icon: Star,
    color: 'text-purple-500',
    bg: 'bg-purple-500/10',
    items: [
      {
        title: 'Flujo Semanal de Producción de Contenido',
        tag: 'Operativo',
        content: `FLUJO ESTÁNDAR SEMANAL (Para 3 posts/semana por cliente)

LUNES: Investigación de Tendencias (30 min)
→ Revisar el módulo "Radar" de MakiOS.
→ Identificar el formato trending de la semana (Reel, Carrusel, Story).

MARTES: Producción (2-3 horas)
→ Diseño en Canva/Adobe de los 3 posts.
→ Redacción de copies con IA + revisión manual.

MIÉRCOLES: Revisión Interna
→ El Account Manager revisa calidad y alineación con la voz de la marca.

JUEVES: Envío al Portal del Cliente para Aprobación.

VIERNES: Programación de los posts aprobados en el Planificador Omni de MakiOS.`
      },
      {
        title: 'Algoritmo de Instagram 2024 — Claves',
        tag: 'Conocimiento',
        content: `CÓMO FUNCIONA EL ALGORITMO DE INSTAGRAM (Actualización 2024)

✅ Reels: Son el formato con MAYOR distribución orgánica. Prioriza videos de 7-15 segundos con gancho en los primeros 2 segundos.

✅ Engagement en las primeras 2 horas: Los primeros comentarios, likes y guardados son cruciales. Programa los posts cuando tu audiencia esté más activa.

✅ Consistencia > Frecuencia: Es mejor publicar 3 veces a la semana de forma constante que publicar 7 días seguidos y luego desaparecer.

✅ Keywords en el caption: Instagram ahora indexa el texto de los captions como un motor de búsqueda. Usa palabras clave relevantes.

✅ Hashtags: Máximo 5-8 hashtags específicos de nicho (no genéricos). Los hashtags masivos ya no dan alcance.`
      }
    ]
  },
];

export default function PlaybookModule() {
  const { theme } = useStore();
  const [openCategory, setOpenCategory] = useState('sales');
  const [openItem, setOpenItem] = useState(null);
  const [copied, setCopied] = useState(null);
  const [search, setSearch] = useState('');

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const filtered = playbook.map(cat => ({
    ...cat,
    items: cat.items.filter(item =>
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.content.toLowerCase().includes(search.toLowerCase())
    )
  })).filter(cat => cat.items.length > 0);

  return (
    <div className={`min-h-[calc(100vh-88px)] p-6 ${theme === 'dark' ? 'bg-[#0b0c10]' : 'bg-gray-50'}`}>
      <div className="mb-6">
        <h1 className={`text-3xl font-black tracking-tight flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          <BookOpen className="w-8 h-8 text-orange-500" />
          The Playbook
        </h1>
        <p className={`mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
          La Biblia operativa de tu agencia. Scripts, protocolos y SOPs para cada situación.
        </p>
      </div>

      {/* Search */}
      <div className={`relative mb-6 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Buscar en el Playbook..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          className={`w-full pl-11 pr-4 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-orange-500 text-sm ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}
        />
      </div>

      <div className="space-y-4 max-w-4xl">
        {filtered.map(category => (
          <div key={category.id} className={`rounded-2xl border overflow-hidden ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
            <button
              onClick={() => setOpenCategory(openCategory === category.id ? null : category.id)}
              className={`w-full flex items-center justify-between p-5 text-left transition-colors ${openCategory === category.id ? (theme === 'dark' ? 'bg-white/5' : 'bg-gray-50') : ''}`}>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg ${category.bg} flex items-center justify-center`}>
                  <category.icon className={`w-5 h-5 ${category.color}`} />
                </div>
                <div>
                  <h3 className={`font-bold text-base ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>{category.category}</h3>
                  <p className={`text-xs ${theme === 'dark' ? 'text-gray-500' : 'text-gray-400'}`}>{category.items.length} recursos disponibles</p>
                </div>
              </div>
              {openCategory === category.id ? <ChevronUp className="w-5 h-5 text-gray-400" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
            </button>

            <AnimatePresence>
              {openCategory === category.id && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden">
                  <div className={`px-5 pb-5 space-y-3 border-t ${theme === 'dark' ? 'border-[#2a2b36]' : 'border-gray-100'}`}>
                    {category.items.map((item, i) => (
                      <div key={i} className={`mt-3 rounded-xl border overflow-hidden ${theme === 'dark' ? 'border-[#2a2b36]' : 'border-gray-200'}`}>
                        <button
                          onClick={() => setOpenItem(openItem === `${category.id}-${i}` ? null : `${category.id}-${i}`)}
                          className={`w-full flex items-center justify-between p-4 text-left ${theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-gray-50'} transition-colors`}>
                          <div className="flex items-center gap-3">
                            <span className={`text-sm font-bold ${theme === 'dark' ? 'text-gray-200' : 'text-gray-800'}`}>{item.title}</span>
                            <span className={`text-xs px-2 py-0.5 rounded-full ${category.bg} ${category.color} font-medium`}>{item.tag}</span>
                          </div>
                          {openItem === `${category.id}-${i}` ? <ChevronUp className="w-4 h-4 text-gray-400 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-gray-400 flex-shrink-0" />}
                        </button>

                        <AnimatePresence>
                          {openItem === `${category.id}-${i}` && (
                            <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                              <div className={`p-4 border-t ${theme === 'dark' ? 'border-[#2a2b36] bg-[#0f1015]' : 'border-gray-100 bg-gray-50'}`}>
                                <pre className={`text-sm whitespace-pre-wrap font-sans leading-relaxed ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{item.content}</pre>
                                <button
                                  onClick={() => handleCopy(item.content, `${category.id}-${i}`)}
                                  className={`mt-4 flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all ${copied === `${category.id}-${i}` ? 'bg-green-500/10 text-green-500' : (theme === 'dark' ? 'bg-white/5 text-gray-400 hover:text-white' : 'bg-gray-200 text-gray-600 hover:bg-gray-300')}`}>
                                  {copied === `${category.id}-${i}` ? <><Check className="w-3 h-3" /> ¡Copiado!</> : <><Copy className="w-3 h-3" /> Copiar Script</>}
                                </button>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
