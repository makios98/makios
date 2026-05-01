import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Kanban, Plus, Clock, CheckCircle2, Circle, Timer,
  MoreVertical, User, Flag, Calendar, Play, Pause, Square
} from 'lucide-react';
import useStore from '../store/useStore';
import { useLocalStorage } from '../hooks/useLocalStorage';

const COLUMNS = [
  { id: 'backlog', title: 'Backlog', color: 'border-gray-500' },
  { id: 'todo', title: 'Por Hacer', color: 'border-blue-500' },
  { id: 'in_progress', title: 'En Progreso', color: 'border-yellow-500' },
  { id: 'review', title: 'En Revisión', color: 'border-purple-500' },
  { id: 'done', title: 'Completado', color: 'border-green-500' },
];

const PRIORITIES = {
  high: { label: 'Alta', color: 'text-red-500 bg-red-500/10' },
  medium: { label: 'Media', color: 'text-orange-500 bg-orange-500/10' },
  low: { label: 'Baja', color: 'text-green-500 bg-green-500/10' },
};

const initialTasks = [
  { id: 1, title: 'Diseñar 4 posts de Instagram', client: 'Clínica Dental Sonrisas', column: 'todo', priority: 'high', assignee: 'Miguel T.', due: '2024-11-15', hours: 0 },
  { id: 2, title: 'Crear reporte mensual de métricas', client: 'Restaurante El Fuego', column: 'in_progress', priority: 'medium', assignee: 'Ana R.', due: '2024-11-12', hours: 1.5 },
  { id: 3, title: 'Configurar campaña Meta Ads', client: 'Boutique Paris', column: 'review', priority: 'high', assignee: 'Carlos M.', due: '2024-11-10', hours: 3 },
  { id: 4, title: 'Reunión de brief inicial', client: 'Tech Startup XYZ', column: 'done', priority: 'medium', assignee: 'Carlos M.', due: '2024-11-08', hours: 2 },
  { id: 5, title: 'Redactar copy para campaña de email', client: 'Boutique Paris', column: 'backlog', priority: 'low', assignee: 'Ana R.', due: '2024-11-20', hours: 0 },
  { id: 6, title: 'Auditoría SEO inicial', client: 'Clínica Dental Sonrisas', column: 'todo', priority: 'medium', assignee: 'Miguel T.', due: '2024-11-18', hours: 0 },
];

const timeEntries = [
  { id: 1, task: 'Diseño de banner para Meta Ads', client: 'Boutique Paris', date: '2024-11-10', hours: 2.5, billed: true },
  { id: 2, task: 'Reunión de estrategia mensual', client: 'Clínica Dental Sonrisas', date: '2024-11-09', hours: 1.0, billed: false },
  { id: 3, task: 'Optimización de campaña Google', client: 'Restaurante El Fuego', date: '2024-11-08', hours: 3.0, billed: true },
  { id: 4, task: 'Redacción de 5 copies', client: 'Boutique Paris', date: '2024-11-07', hours: 2.0, billed: true },
];

export default function ProjectManagerModule() {
  const { theme } = useStore();
  const [tasks, setTasks] = useLocalStorage('makios_tasks', initialTasks);
  const [activeTab, setActiveTab] = useState('kanban');
  const [dragging, setDragging] = useState(null);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerRef, setTimerRef] = useState(null);
  const [filterClient, setFilterClient] = useState('Todos');
  const [showNewTask, setShowNewTask] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', client: '', assignee: '', priority: 'medium', due: '', column: 'todo' });
  const [notification, setNotification] = useState('');

  const dark = theme === 'dark';
  const cardBase = `rounded-2xl border ${dark ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`;
  const clients = ['Todos', ...new Set(tasks.map(t => t.client))];

  const notify = (msg) => { setNotification(msg); setTimeout(() => setNotification(''), 3000); };

  const handleAddTask = () => {
    if (!newTask.title || !newTask.client) return;
    const task = { ...newTask, id: Date.now(), hours: 0, due: newTask.due || new Date().toISOString().split('T')[0] };
    setTasks(prev => [...prev, task]);
    setNewTask({ title: '', client: '', assignee: '', priority: 'medium', due: '', column: 'todo' });
    setShowNewTask(false);
    notify('✅ Tarea añadida al tablero');
  };

  const handleDeleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    notify('🗑️ Tarea eliminada');
  };

  const handleDragStart = (e, task) => setDragging(task);
  const handleDrop = (e, colId) => {
    if (!dragging || dragging.column === colId) return;
    setTasks(tasks.map(t => t.id === dragging.id ? { ...t, column: colId } : t));
    setDragging(null);
  };

  const formatTime = (s) => {
    const h = Math.floor(s / 3600).toString().padStart(2, '0');
    const m = Math.floor((s % 3600) / 60).toString().padStart(2, '0');
    const sec = (s % 60).toString().padStart(2, '0');
    return `${h}:${m}:${sec}`;
  };

  const toggleTimer = () => {
    if (timerRunning) {
      clearInterval(timerRef);
      setTimerRunning(false);
    } else {
      const ref = setInterval(() => setTimerSeconds(s => s + 1), 1000);
      setTimerRef(ref);
      setTimerRunning(true);
    }
  };

  const filteredTasks = filterClient === 'Todos' ? tasks : tasks.filter(t => t.client === filterClient);
  const totalHoursLogged = timeEntries.reduce((a, e) => a + e.hours, 0);
  const totalHoursBilled = timeEntries.filter(e => e.billed).reduce((a, e) => a + e.hours, 0);

  return (
    <div className={`min-h-[calc(100vh-88px)] p-6 ${dark ? 'bg-[#0b0c10]' : 'bg-gray-50'}`}>
      <AnimatePresence>
        {notification && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
            className="fixed top-6 right-6 z-50 px-5 py-3 bg-yellow-600 text-white rounded-xl shadow-2xl font-medium text-sm">
            {notification}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className={`text-3xl font-black flex items-center gap-2 ${dark ? 'text-white' : 'text-gray-900'}`}>
            <Kanban className="w-8 h-8 text-yellow-500" /> Project Manager
          </h1>
          <p className={`mt-1 ${dark ? 'text-gray-400' : 'text-gray-500'}`}>Gestiona tareas por cliente, asigna al equipo y registra horas de trabajo.</p>
        </div>
        {/* Live Timer */}
        <div className={`flex items-center gap-3 p-3 rounded-xl border ${dark ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
          <Timer className="w-5 h-5 text-yellow-500" />
          <span className={`font-mono text-xl font-bold tracking-widest ${timerRunning ? 'text-yellow-500' : (dark ? 'text-gray-400' : 'text-gray-500')}`}>{formatTime(timerSeconds)}</span>
          <button onClick={toggleTimer} className={`p-2 rounded-lg font-bold text-xs transition-colors ${timerRunning ? 'bg-red-500/10 text-red-500 hover:bg-red-500/20' : 'bg-yellow-500/10 text-yellow-500 hover:bg-yellow-500/20'}`}>
            {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          {timerSeconds > 0 && !timerRunning && (
            <button onClick={() => setTimerSeconds(0)} className="p-2 rounded-lg bg-gray-500/10 text-gray-400">
              <Square className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className={`flex gap-2 mb-6 p-1 rounded-xl w-max ${dark ? 'bg-white/5' : 'bg-gray-100'}`}>
        {[{ id: 'kanban', label: 'Kanban', icon: Kanban }, { id: 'time', label: 'Control de Horas', icon: Clock }].map(tab => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? (dark ? 'bg-[#1a1b23] text-yellow-400 shadow' : 'bg-white text-yellow-600 shadow') : (dark ? 'text-gray-400' : 'text-gray-500')}`}>
            <tab.icon className="w-4 h-4" /> {tab.label}
          </button>
        ))}
      </div>

      {/* KANBAN */}
      {activeTab === 'kanban' && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className={`text-sm font-medium ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Filtrar:</span>
            {clients.map(c => (
              <button key={c} onClick={() => setFilterClient(c)}
                className={`text-xs px-3 py-1.5 rounded-full font-medium transition-colors ${filterClient === c ? 'bg-yellow-500 text-black' : (dark ? 'bg-white/5 text-gray-400 hover:text-white' : 'bg-gray-100 text-gray-500 hover:bg-gray-200')}`}>
                {c}
              </button>
            ))}
            <button onClick={() => setShowNewTask(true)}
              className="ml-auto flex items-center gap-2 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-black text-xs font-bold rounded-lg transition-colors">
              <Plus className="w-3 h-3" /> Nueva Tarea
            </button>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-4">
            {COLUMNS.map(col => {
              const colTasks = filteredTasks.filter(t => t.column === col.id);
              return (
                <div key={col.id} onDragOver={e => e.preventDefault()} onDrop={e => handleDrop(e, col.id)}
                  className={`flex-none w-72 rounded-xl ${dark ? 'bg-[#121318]/50' : 'bg-gray-100/50'}`}>
                  <div className={`p-3 border-b-2 ${col.color} ${dark ? 'border-opacity-50' : ''}`}>
                    <div className="flex justify-between items-center">
                      <h3 className={`font-bold text-sm ${dark ? 'text-white' : 'text-gray-800'}`}>{col.title}</h3>
                      <span className={`text-xs px-2 py-0.5 rounded-full font-bold ${dark ? 'bg-white/10 text-gray-400' : 'bg-gray-200 text-gray-500'}`}>{colTasks.length}</span>
                    </div>
                  </div>
                  <div className="p-2 space-y-2 min-h-32">
                    {colTasks.map(task => (
                      <div key={task.id} draggable onDragStart={e => handleDragStart(e, task)}
                    className={`p-3 rounded-xl border cursor-grab active:cursor-grabbing transition-all hover:border-yellow-500 group relative ${dark ? 'bg-[#1a1b23] border-[#2a2b36]' : 'bg-white border-gray-200 shadow-sm'}`}>
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <p className={`text-sm font-semibold leading-tight ${dark ? 'text-gray-100' : 'text-gray-900'}`}>{task.title}</p>
                          <span className={`flex-shrink-0 text-xs px-1.5 py-0.5 rounded font-bold ${PRIORITIES[task.priority].color}`}>{PRIORITIES[task.priority].label}</span>
                        </div>
                        <p className={`text-xs mb-2 ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{task.client}</p>
                        <div className="flex items-center justify-between">
                          <div className={`flex items-center gap-1 text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
                            <User className="w-3 h-3" /> {task.assignee}
                          </div>
                          <div className={`flex items-center gap-1 text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>
                            <Calendar className="w-3 h-3" /> {task.due}
                          </div>
                        </div>
                        {task.hours > 0 && (
                          <div className="mt-2 text-xs font-medium text-yellow-500">⏱ {task.hours}h registradas</div>
                        )}
                        <button onClick={() => handleDeleteTask(task.id)}
                          className="mt-2 w-full text-xs text-red-400 hover:text-red-500 text-center opacity-0 group-hover:opacity-100 transition-opacity">
                          Eliminar
                        </button>
                      </div>
                    ))}
                    {colTasks.length === 0 && (
                      <div className={`h-16 rounded-xl border-2 border-dashed flex items-center justify-center text-xs ${dark ? 'border-[#2a2b36] text-gray-700' : 'border-gray-300 text-gray-400'}`}>
                        Soltar aquí
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TIME TRACKER */}
      {activeTab === 'time' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            {[
              { label: 'Horas Totales (Mes)', value: `${totalHoursLogged}h`, color: 'text-blue-500', bg: 'bg-blue-500/10' },
              { label: 'Horas Facturadas', value: `${totalHoursBilled}h`, color: 'text-green-500', bg: 'bg-green-500/10' },
              { label: 'Sin Facturar', value: `${totalHoursLogged - totalHoursBilled}h`, color: 'text-orange-500', bg: 'bg-orange-500/10' },
            ].map((kpi, i) => (
              <div key={i} className={`p-4 ${cardBase} flex items-center gap-4`}>
                <div className={`w-12 h-12 rounded-xl ${kpi.bg} flex items-center justify-center`}>
                  <Clock className={`w-6 h-6 ${kpi.color}`} />
                </div>
                <div>
                  <p className={`text-2xl font-black ${kpi.color}`}>{kpi.value}</p>
                  <p className={`text-xs ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{kpi.label}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={cardBase}>
            <div className={`flex justify-between items-center p-4 border-b ${dark ? 'border-[#2a2b36]' : 'border-gray-100'}`}>
              <h3 className={`font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>Registro de Horas</h3>
              <button className="flex items-center gap-2 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-black text-xs font-bold rounded-lg">
                <Plus className="w-3 h-3" /> Registrar Horas
              </button>
            </div>
            <table className="w-full">
              <thead>
                <tr className={`border-b ${dark ? 'border-[#2a2b36]' : 'border-gray-100'}`}>
                  {['Tarea', 'Cliente', 'Fecha', 'Horas', 'Estado'].map(h => (
                    <th key={h} className={`text-left px-4 py-3 text-xs font-bold uppercase tracking-wider ${dark ? 'text-gray-500' : 'text-gray-400'}`}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {timeEntries.map(entry => (
                  <tr key={entry.id} className={`border-b last:border-0 ${dark ? 'border-[#2a2b36]' : 'border-gray-50'}`}>
                    <td className={`px-4 py-3 text-sm font-medium ${dark ? 'text-gray-200' : 'text-gray-800'}`}>{entry.task}</td>
                    <td className={`px-4 py-3 text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{entry.client}</td>
                    <td className={`px-4 py-3 text-sm ${dark ? 'text-gray-400' : 'text-gray-500'}`}>{entry.date}</td>
                    <td className={`px-4 py-3 text-sm font-bold ${dark ? 'text-yellow-400' : 'text-yellow-600'}`}>{entry.hours}h</td>
                    <td className="px-4 py-3">
                      <span className={`text-xs font-bold px-2 py-1 rounded-full ${entry.billed ? 'bg-green-500/10 text-green-500' : 'bg-orange-500/10 text-orange-500'}`}>
                        {entry.billed ? '✓ Facturado' : '⏳ Sin facturar'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {/* New Task Modal */}
      <AnimatePresence>
        {showNewTask && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={e => e.target === e.currentTarget && setShowNewTask(false)}>
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className={`w-full max-w-md rounded-2xl border p-6 shadow-2xl ${dark ? 'bg-[#1a1b23] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
              <div className="flex justify-between items-center mb-5">
                <h3 className={`font-black text-lg ${dark ? 'text-white' : 'text-gray-900'}`}>Nueva Tarea</h3>
                <button onClick={() => setShowNewTask(false)} className="p-1 text-gray-400">
                  <Plus className="w-5 h-5 rotate-45" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Título de la Tarea *</label>
                  <input type="text" placeholder="Diseñar 4 posts de Instagram" value={newTask.title}
                    onChange={e => setNewTask(p => ({ ...p, title: e.target.value }))}
                    className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-yellow-500 ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Cliente *</label>
                    <input type="text" placeholder="Nombre del cliente" value={newTask.client}
                      onChange={e => setNewTask(p => ({ ...p, client: e.target.value }))}
                      className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-yellow-500 ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                  </div>
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Responsable</label>
                    <input type="text" placeholder="Ana R." value={newTask.assignee}
                      onChange={e => setNewTask(p => ({ ...p, assignee: e.target.value }))}
                      className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none focus:ring-2 focus:ring-yellow-500 ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                  </div>
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Prioridad</label>
                    <select value={newTask.priority} onChange={e => setNewTask(p => ({ ...p, priority: e.target.value }))}
                      className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`}>
                      <option value="high">Alta</option>
                      <option value="medium">Media</option>
                      <option value="low">Baja</option>
                    </select>
                  </div>
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Etapa</label>
                    <select value={newTask.column} onChange={e => setNewTask(p => ({ ...p, column: e.target.value }))}
                      className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`}>
                      {COLUMNS.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className={`block text-xs font-bold mb-1.5 ${dark ? 'text-gray-400' : 'text-gray-600'}`}>Fecha Límite</label>
                    <input type="date" value={newTask.due} onChange={e => setNewTask(p => ({ ...p, due: e.target.value }))}
                      className={`w-full px-3 py-2.5 rounded-lg border text-sm outline-none ${dark ? 'bg-[#121318] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`} />
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={handleAddTask} disabled={!newTask.title || !newTask.client}
                  className="flex-1 py-3 bg-yellow-500 hover:bg-yellow-600 disabled:opacity-50 text-black font-bold rounded-xl transition-colors">
                  Crear Tarea
                </button>
                <button onClick={() => setShowNewTask(false)}
                  className={`px-5 py-3 rounded-xl border font-medium text-sm ${dark ? 'border-[#2a2b36] text-gray-400' : 'border-gray-300 text-gray-600'}`}>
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
