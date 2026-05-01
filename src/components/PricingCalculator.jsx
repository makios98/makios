import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Calculator, 
  DollarSign, 
  TrendingUp, 
  Briefcase, 
  PieChart, 
  Target, 
  Users,
  AlertCircle
} from 'lucide-react';
import useStore from '../store/useStore';

export default function PricingCalculator() {
  const { theme } = useStore();

  // Financial State
  const [targetProfit, setTargetProfit] = useState(5000);
  const [taxesPercent, setTaxesPercent] = useState(20);
  
  // Fixed Costs (OPEX)
  const [expenses, setExpenses] = useState({
    software: 250, // MakiOS, Canva, etc.
    salaries: 1500, // Part-time helper, etc.
    marketing: 300, // Self-ads
    other: 100
  });

  // Service Configuration
  const [servicePrice, setServicePrice] = useState(1000);
  const [serviceCost, setServiceCost] = useState(200); // Cost of fulfillment per client

  // Calculations
  const totalFixedCosts = Object.values(expenses).reduce((a, b) => a + b, 0);
  
  // To get Target Profit after taxes, we need Revenue that covers:
  // Target Profit = (Total Revenue - Fixed Costs - (Clients * ServiceCost)) * (1 - Taxes)
  // This is complex to invert if Clients is unknown. 
  // Simpler model: Target Gross Profit = Target Net Profit / (1 - Taxes)
  const targetGrossProfit = targetProfit / (1 - (taxesPercent / 100));
  
  // We need to cover Fixed Costs + Target Gross Profit
  const requiredGrossMargin = targetGrossProfit + totalFixedCosts;
  
  // Profit per client = ServicePrice - ServiceCost
  const profitPerClient = servicePrice - serviceCost;
  
  // Clients needed
  const requiredClients = profitPerClient > 0 ? Math.ceil(requiredGrossMargin / profitPerClient) : 0;
  
  // Total projected revenue
  const projectedRevenue = requiredClients * servicePrice;
  const projectedCosts = totalFixedCosts + (requiredClients * serviceCost);
  const projectedGrossProfit = projectedRevenue - projectedCosts;
  const projectedNetProfit = projectedGrossProfit * (1 - (taxesPercent / 100));

  const handleExpenseChange = (field, value) => {
    setExpenses(prev => ({ ...prev, [field]: Number(value) || 0 }));
  };

  return (
    <div className={`min-h-[calc(100vh-88px)] p-6 ${theme === 'dark' ? 'bg-[#0b0c10]' : 'bg-gray-50'}`}>
      
      {/* Header */}
      <div className="mb-8">
        <h1 className={`text-3xl font-black tracking-tight flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
          <Calculator className="w-8 h-8 text-green-500" />
          Financial & Pricing Engine
        </h1>
        <p className={`mt-1 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
          Calcula tus costos reales, define tu meta de ingresos y descubre exactamente cuánto cobrar.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left Column: Inputs */}
        <div className="xl:col-span-2 space-y-6">
          
          {/* Section 1: Metas y Gastos Fijos */}
          <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
            <h2 className={`text-xl font-bold mb-6 flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <Target className="w-5 h-5 text-indigo-500" />
              1. Metas y Costos Fijos (OPEX)
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Meta de Ganancia Libre (Mensual)
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input 
                    type="number" 
                    value={targetProfit}
                    onChange={(e) => setTargetProfit(Number(e.target.value))}
                    className={`w-full pl-9 pr-4 py-3 rounded-lg border focus:ring-2 focus:ring-indigo-500 outline-none transition-all ${theme === 'dark' ? 'bg-[#1a1b23] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`}
                  />
                </div>
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Impuestos Estimados (%)
                </label>
                <div className="relative">
                  <PieChart className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input 
                    type="number" 
                    value={taxesPercent}
                    onChange={(e) => setTaxesPercent(Number(e.target.value))}
                    className={`w-full pl-9 pr-4 py-3 rounded-lg border focus:ring-2 focus:ring-indigo-500 outline-none transition-all ${theme === 'dark' ? 'bg-[#1a1b23] border-[#2a2b36] text-white' : 'bg-gray-50 border-gray-300'}`}
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { id: 'software', label: 'Suscripciones / Software', icon: Briefcase },
                { id: 'salaries', label: 'Nómina Fija / Freelancers', icon: Users },
                { id: 'marketing', label: 'Marketing Propio (Ads)', icon: TrendingUp },
                { id: 'other', label: 'Otros Gastos (Internet, etc)', icon: AlertCircle },
              ].map(item => (
                <div key={item.id} className={`p-4 rounded-xl border flex justify-between items-center ${theme === 'dark' ? 'bg-[#1a1b23] border-[#2a2b36]' : 'bg-gray-50 border-gray-200'}`}>
                  <div className="flex items-center gap-2">
                    <item.icon className="w-4 h-4 text-gray-500" />
                    <span className={`text-sm font-medium ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>{item.label}</span>
                  </div>
                  <div className="relative w-24">
                    <DollarSign className="absolute left-2 top-1/2 -translate-y-1/2 w-3 h-3 text-gray-500" />
                    <input 
                      type="number" 
                      value={expenses[item.id]}
                      onChange={(e) => handleExpenseChange(item.id, e.target.value)}
                      className={`w-full pl-6 pr-2 py-1 text-sm rounded border outline-none text-right font-bold ${theme === 'dark' ? 'bg-[#121318] border-gray-700 text-white' : 'bg-white border-gray-300'}`}
                    />
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-4 pt-4 border-t border-dashed flex justify-between items-center dark:border-gray-800 border-gray-200">
              <span className="text-gray-500 font-medium text-sm">Total Costos Fijos (OPEX):</span>
              <span className="text-xl font-bold text-red-500">${totalFixedCosts.toLocaleString()}</span>
            </div>
          </div>

          {/* Section 2: Configuración del Servicio */}
          <div className={`p-6 rounded-2xl border ${theme === 'dark' ? 'bg-[#121318] border-[#2a2b36]' : 'bg-white border-gray-200'}`}>
             <h2 className={`text-xl font-bold mb-6 flex items-center gap-2 ${theme === 'dark' ? 'text-white' : 'text-gray-900'}`}>
              <DollarSign className="w-5 h-5 text-green-500" />
              2. Estructura de tu Servicio
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Precio a cobrar por Cliente (Retainer)
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input 
                    type="number" 
                    value={servicePrice}
                    onChange={(e) => setServicePrice(Number(e.target.value))}
                    className={`w-full pl-9 pr-4 py-3 rounded-lg border focus:ring-2 focus:ring-green-500 outline-none text-xl font-bold transition-all ${theme === 'dark' ? 'bg-[#1a1b23] border-[#2a2b36] text-green-400' : 'bg-gray-50 border-gray-300 text-green-600'}`}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">Lo que te paga el cliente mes a mes.</p>
              </div>

              <div>
                <label className={`block text-sm font-medium mb-2 ${theme === 'dark' ? 'text-gray-300' : 'text-gray-700'}`}>
                  Costo Variable (Por Cliente)
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input 
                    type="number" 
                    value={serviceCost}
                    onChange={(e) => setServiceCost(Number(e.target.value))}
                    className={`w-full pl-9 pr-4 py-3 rounded-lg border focus:ring-2 focus:ring-red-500 outline-none text-xl font-bold transition-all ${theme === 'dark' ? 'bg-[#1a1b23] border-[#2a2b36] text-red-400' : 'bg-gray-50 border-gray-300 text-red-600'}`}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">Ej: Subcontratar diseño, pago de pauta del cliente, etc.</p>
              </div>
            </div>

            {profitPerClient <= 0 && (
              <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-red-500 mt-0.5" />
                <p className="text-sm text-red-500 font-medium">¡Alerta! Tu costo variable es mayor o igual al precio que cobras. Estás perdiendo dinero con cada cliente.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: The Result (Blueprint) */}
        <div className="xl:col-span-1">
          <motion.div 
            className={`sticky top-28 p-6 rounded-2xl border shadow-2xl bg-gradient-to-br ${theme === 'dark' ? 'from-green-900/40 to-emerald-900/20 border-green-500/30' : 'from-green-50 to-emerald-100 border-green-200'}`}
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
          >
            <div className="text-center mb-6">
              <h3 className={`text-lg font-bold mb-1 ${theme === 'dark' ? 'text-green-400' : 'text-green-700'}`}>Tu Plan de Acción</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Para ganar ${targetProfit.toLocaleString()} netos</p>
            </div>

            <div className="bg-white dark:bg-[#0b0c10] rounded-xl p-6 text-center shadow-inner mb-6">
              <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-2">Necesitas</p>
              <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-emerald-600 mb-2">
                {requiredClients}
              </div>
              <p className="text-sm font-bold text-gray-700 dark:text-gray-300 uppercase tracking-wider">Clientes Activos</p>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500 dark:text-gray-400">Ingreso Bruto Mensual (MRR):</span>
                <span className="font-bold text-gray-900 dark:text-white">${projectedRevenue.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500 dark:text-gray-400">Gastos Totales (Fijos + Variables):</span>
                <span className="font-bold text-red-500">-${projectedCosts.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-500 dark:text-gray-400">Impuestos ({taxesPercent}%):</span>
                <span className="font-bold text-orange-500">-${(projectedGrossProfit * (taxesPercent/100)).toLocaleString()}</span>
              </div>
              
              <div className="pt-4 border-t border-green-500/20">
                <div className="flex justify-between items-center">
                  <span className="font-black text-gray-900 dark:text-white">Ganancia Neta Libre:</span>
                  <span className="text-2xl font-black text-green-600 dark:text-green-400">
                    ${projectedNetProfit > 0 ? Math.round(projectedNetProfit).toLocaleString() : 0}
                  </span>
                </div>
                {projectedNetProfit >= targetProfit && (
                  <p className="text-xs text-green-500 mt-2 font-medium flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> ¡Meta de ingresos superada!
                  </p>
                )}
              </div>
            </div>

            <button className="w-full mt-6 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-3 rounded-xl shadow-lg transition-all transform hover:scale-[1.02]">
              Guardar Proyección
            </button>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
