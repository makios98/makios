import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Shield, Star, AlertTriangle, CheckCircle2, TrendingUp,
  MessageSquare, ThumbsUp, ThumbsDown, Bell, Globe,
  RefreshCw, ExternalLink, Plus, Search, CheckCircle
} from 'lucide-react';
import useStore from '../store/useStore';
import { useLocalStorage } from '../hooks/useLocalStorage';

const clients = ['Clínica Dental Sonrisas', 'Restaurante El Fuego', 'Boutique Paris'];

const reviews = [
  { id: 1, client: 'Clínica Dental Sonrisas', platform: 'Google', author: 'María González', rating: 5, text: 'Excelente atención. El Dr. Ramírez es muy profesional y el personal muy amable. Totalmente recomendado.', date: '2024-11-10', replied: true, reply: 'Gracias María, es un placer servirte. ¡Volvemos pronto!' },
  { id: 2, client: 'Clínica Dental Sonrisas', platform: 'Google', author: 'Juan Pérez', rating: 2, text: 'Tuve que esperar 45 minutos a pesar de tener cita. El servicio podría mejorar en puntualidad.', date: '2024-11-09', replied: false, reply: '' },
  { id: 3, client: 'Restaurante El Fuego', platform: 'Google', author: 'Laura Fernández', rating: 5, text: 'La mejor hamburguesa de la ciudad sin duda. El ambiente es increíble y el servicio muy rápido.', date: '2024-11-08', replied: true, reply: '¡Gracias Laura! Fue un placer recibirte.' },
  { id: 4, client: 'Restaurante El Fuego', platform: 'Google', author: 'Carlos Ruiz', rating: 1, text: 'El pedido llegó frío y equivocado. Muy decepcionado con el servicio de delivery.', date: '2024-11-07', replied: false, reply: '' },
  { id: 5, client: 'Boutique Paris', platform: 'Google', author: 'Ana Martínez', rating: 4, text: 'Buena variedad de ropa y excelente atención. Los precios son un poco altos pero la calidad lo justifica.', date: '2024-11-06', replied: true, reply: '¡Gracias Ana! Te esperamos pronto.' },
];

const mentions = [
  { id: 1, client: 'Clínica Dental Sonrisas', platform: 'Instagram', handle: '@maria_smile', text: 'Salí feliz de @clinicasonrisas ✨ Definitivamente los recomiendo #dentista', sentiment: 'positive', date: '2024-11-10' },
  { id: 2, client: 'Restaurante El Fuego', platform: 'Twitter/X', handle: '@foodiebogota', text: 'El Fuego otra vez fallando con los pedidos... tercer vez que me llega mal #restaurante', sentiment: 'negative', date: '2024-11-09' },
  { id: 3, client: 'Boutique Paris', platform: 'TikTok', handle: '@fashionlatam', text: 'Ya llegué a @boutiqueparis y están con descuentos 🔥 #moda #colombia', sentiment: 'positive', date: '2024-11-08' },
];

const responseTemplates = {
  positive: `Hola [Nombre], ¡muchas gracias por tu reseña! 😊 Nos alegra mucho que hayas tenido una experiencia positiva. Comentarios como el tuyo nos motivan a seguir mejorando cada día. ¡Esperamos verte pronto!`,
  negative: `Hola [Nombre], lamentamos profundamente tu experiencia. En [Negocio] nos esforzamos por ofrecer el mejor servicio y lo que describes no refleja nuestros estándares. Por favor contáctanos directamente a [email/teléfono] para que podamos resolver tu situación de manera prioritaria. Gracias por tomarte el tiempo de compartir tu opinión.`,
};

export default function ReputationCenterModule() {
  const { theme } = useStore();
  const [activeTab, setActiveTab] = useState('reviews');
  const [selectedClient, setSelectedClient] = useState('Clínica Dental Sonrisas');
  const [reviewsData, setReviewsData] = useLocalStorage('makios_reputation_reviews', reviews);
  const [replyDrafts, setReplyDrafts] = useState({});
  const [showingReply, setShowingReply] = useState(null);
  const [notification, setNotification] = useState('');
  const [alertsConfig, setAlertsConfig] = useLocalStorage('makios_reputation_alerts', [
    { label: 'Menciones en Google', active: true },
    { label: 'Menciones en Instagram', active: true },
    { label: 'Menciones en Twitter/X', active: false },
    { label: 'Menciones en TikTok', active: true },
    { label: 'Reseñas nuevas en Google Maps', active: true },
    { label: 'Alertas de reseña negativa (< 3 estrellas)', active: true },
  ]);

  const dark = theme === 'dark';
  const card = `rounded-2xl border ${dark ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`;

  const notify = (msg) => { setNotification(msg); setTimeout(() => setNotification(''), 3000); };

  const clientReviews = reviewsData.filter(r => r.client === selectedClient);
  const avgRating = clientReviews.length > 0 ? (clientReviews.reduce((a, r) => a + r.rating, 0) / clientReviews.length).toFixed(1) : '—';
  const pendingReplies = clientReviews.filter(r => !r.replied).length;
  const positiveCount = clientReviews.filter(r => r.rating >= 4).length;

  const clientMentions = mentions.filter(m => m.client === selectedClient);

  const handleGenerateReply = (reviewId, rating) => {
    const template = rating >= 4 ? responseTemplates.positive : responseTemplates.negative;
    setReplyDrafts(prev => ({ ...prev, [reviewId]: template }));
    setShowingReply(reviewId);
  };

  const handlePublishReply = (reviewId) => {
    setReviewsData(prev => prev.map(r => r.id === reviewId ? { ...r, replied: true, reply: replyDrafts[reviewId] } : r));
    setShowingReply(null);
    notify('✅ Respuesta publicada en Google');
  };

  const toggleAlert = (index) => {
    const updated = [...alertsConfig];
    updated[index].active = !updated[index].active;
    setAlertsConfig(updated);
  };

  return (
    <div className={`min-h-[calc(100vh-88px)] p-6 ${dark ? 'bg-[#0b0c10]' : 'bg-gray-50'}`}>
      <AnimatePresence>
        {notification && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50 px-5 py-3 bg-cyan-600 text-white rounded-xl shadow-2xl font-medium text-sm">
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="mb-6">
        <h1 className={`text-3xl font-black flex items-center gap-2 ${dark ? 'text-white' : 'text-gray-900'}`}>
          <Shield className="w-8 h-8 text-cyan-500" /> Centro de Reputación
        </h1>
        <p className={`mt-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Monitorea y gestiona la reputación online de todos tus clientes desde un solo lugar.</p>
      </div>

      {/* Client Selector */}
      <div className="flex gap-3 mb-5 flex-wrap">
        {clients.map(c => (
          <button key={c} onClick={() => setSelectedClient(c)}
            className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${selectedClient === c ? 'border-cyan-500 bg-cyan-500/10 text-cyan-500' : (dark ? 'border-[#2a2b36] text-gray-400 hover:border-gray-600' : 'border-gray-200 text-gray-500 hover:border-gray-300')}`}>
            {c}
          </button>
        ))}
      </div>

      {/* Health Score Banner */}
      <div className={`p-5 rounded-2xl mb-6 bg-gradient-to-r ${parseFloat(avgRating) >= 4 ? 'from-green-900/30 to-emerald-900/20 border-green-500/20' : 'from-orange-900/30 to-red-900/20 border-orange-500/20'} border`}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
              <span className={`text-3xl font-black ${parseFloat(avgRating) >= 4 ? 'text-green-400' : 'text-orange-400'}`}>{avgRating}</span>
            </div>
            <div>
              <p className={`font-black text-lg ${dark ? 'text-white' : 'text-gray-900'}`}>Puntuación de Reputación — {selectedClient}</p>
              <div className="flex items-center gap-1 mt-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 ${i < Math.round(parseFloat(avgRating)) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} />
                ))}
                <span className={`text-sm ml-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>({clientReviews.length} reseñas)</span>
              </div>
            </div>
          </div>
          <div className="flex gap-4">
            {[
              { label: 'Positivas', value: positiveCount, color: 'text-green-500' },
              { label: 'Sin responder', value: pendingReplies, color: 'text-orange-500' },
              { label: 'Menciones', value: clientMentions.length, color: 'text-cyan-500' },
            ].map(stat => (
              <div key={stat.label} className="text-center">
                <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
                <p className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className={`flex gap-2 mb-6 p-1 rounded-xl w-max ${dark ? 'bg-white/5' : 'bg-gray-100'}`}>
        {[
          { id: 'reviews', label: 'Reseñas de Google', icon: Star },
          { id: 'mentions', label: 'Menciones en Redes', icon: MessageSquare },
          { id: 'alerts', label: 'Alertas de Marca', icon: Bell },
        ].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? (dark ? 'bg-[#1a1b23] text-cyan-400 shadow' : 'bg-white text-cyan-600 shadow') : (dark ? 'text-gray-400' : 'text-gray-500')}`}>
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      {/* REVIEWS */}
      {activeTab === 'reviews' && (
        <div className="space-y-4">
          {clientReviews.map(review => (
            <div key={review.id} className={`p-5 ${card}`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <p className={`font-bold text-sm ${dark ? 'text-white' : 'text-gray-900'}`}>{review.author}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-600'}`} />
                        ))}
                      </div>
                      <span className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{review.platform} · {review.date}</span>
                    </div>
                  </div>
                </div>
                <span className={`text-xs font-bold px-2 py-1 rounded-full ${review.replied ? 'bg-green-500/10 text-green-500' : 'bg-orange-500/10 text-orange-500'}`}>
                  {review.replied ? '✓ Respondida' : '⏳ Sin responder'}
                </span>
              </div>

              <p className={`text-sm leading-relaxed mb-3 ${dark ? 'text-gray-300' : 'text-gray-700'}`}>{review.text}</p>

              {review.replied && review.reply && (
                <div className={`p-3 rounded-xl border-l-4 border-cyan-500 text-sm ${dark ? 'bg-[#1a1b23] text-gray-400' : 'bg-cyan-50 text-gray-600'}`}>
                  <p className="font-bold text-cyan-500 text-xs mb-1">Tu respuesta:</p>
                  {review.reply}
                </div>
              )}

              {!review.replied && (
                <div>
                  {showingReply === review.id ? (
                    <div className="mt-3">
                      <textarea
                        rows={3}
                        value={replyDrafts[review.id] || ''}
                        onChange={e => setReplyDrafts(prev => ({ ...prev, [review.id]: e.target.value }))}
                        className={`w-full px-4 py-3 rounded-xl border text-sm outline-none resize-none ${dark ? 'bg-[#1a1b23] border-[#2a2b36] text-gray-200' : 'bg-gray-50 border-gray-200'}`}
                      />
                      <div className="flex gap-2 mt-2">
                        <button onClick={() => handlePublishReply(review.id)} className="px-4 py-2 bg-cyan-600 hover:bg-cyan-700 text-white text-xs font-bold rounded-lg transition-colors">Publicar Respuesta</button>
                        <button onClick={() => setShowingReply(null)} className={`px-4 py-2 text-xs font-medium rounded-lg ${dark ? 'bg-white/5 text-gray-400' : 'bg-gray-100 text-gray-500'}`}>Cancelar</button>
                      </div>
                    </div>
                  ) : (
                    <button onClick={() => handleGenerateReply(review.id, review.rating)}
                      className="mt-2 flex items-center gap-2 px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-500 text-xs font-bold rounded-lg transition-colors">
                      <RefreshCw className="w-3 h-3" /> Generar Respuesta con IA
                    </button>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* MENTIONS */}
      {activeTab === 'mentions' && (
        <div className="space-y-3">
          {clientMentions.length === 0 && (
            <div className={`p-8 ${card} text-center`}>
              <MessageSquare className="w-12 h-12 text-gray-600 mx-auto mb-3" />
              <p className={`font-medium ${dark ? 'text-gray-400' : 'text-gray-500'}`}>No hay menciones registradas para este cliente.</p>
            </div>
          )}
          {clientMentions.map(mention => (
            <div key={mention.id} className={`p-4 ${card} flex items-start gap-4`}>
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${mention.sentiment === 'positive' ? 'bg-green-500/10' : 'bg-red-500/10'}`}>
                {mention.sentiment === 'positive' ? <ThumbsUp className="w-4 h-4 text-green-500" /> : <ThumbsDown className="w-4 h-4 text-red-500" />}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className={`text-sm font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>{mention.handle}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${dark ? 'bg-white/5 text-gray-400' : 'bg-gray-100 text-gray-500'}`}>{mention.platform}</span>
                </div>
                <p className={`text-sm ${dark ? 'text-gray-300' : 'text-gray-700'}`}>{mention.text}</p>
                <p className={`text-xs mt-1 ${dark ? 'text-gray-600' : 'text-gray-400'}`}>{mention.date}</p>
              </div>
              <button className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium ${dark ? 'bg-white/5 text-gray-400 hover:text-white' : 'bg-gray-100 text-gray-500'}`}>
                <ExternalLink className="w-3 h-3" /> Ver post
              </button>
            </div>
          ))}
        </div>
      )}

      {/* ALERTS */}
      {activeTab === 'alerts' && (
        <div className="space-y-4 max-w-2xl">
          <div className={`p-5 ${card}`}>
            <h3 className={`font-bold mb-4 ${dark ? 'text-white' : 'text-gray-900'}`}>Configurar Alertas de Marca</h3>
            <p className={`text-sm mb-4 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Recibe notificaciones cuando alguien mencione a tu cliente en internet.</p>
            <div className="space-y-3">
              {alertsConfig.map((alert, i) => (
                <div key={i} className={`flex items-center justify-between p-3 rounded-xl ${dark ? 'bg-[#1a1b23]' : 'bg-gray-50'}`}>
                  <span className={`text-sm font-medium ${dark ? 'text-gray-300' : 'text-gray-700'}`}>{alert.label}</span>
                  <div onClick={() => toggleAlert(i)} className={`w-10 h-5 rounded-full transition-colors cursor-pointer relative ${alert.active ? 'bg-cyan-500' : (dark ? 'bg-gray-700' : 'bg-gray-300')}`}>
                    <div className={`w-4 h-4 bg-white rounded-full absolute top-0.5 transition-all ${alert.active ? 'left-5' : 'left-0.5'}`} />
                  </div>
                </div>
              ))}
            </div>
            <div className={`mt-4 p-3 rounded-xl text-sm text-center ${dark ? 'bg-white/5 text-gray-500' : 'bg-gray-50 text-gray-400'}`}>
              Alertas en tiempo real disponibles al conectar Supabase + webhooks
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
