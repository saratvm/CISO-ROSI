import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Label,
} from 'recharts';
import { ScenarioCalculations } from '../types';
import { formatCurrency } from '../services/calculations';

interface VisualizationsProps {
  calculations: ScenarioCalculations;
  isExporting?: boolean;
}

const Visualizations: React.FC<VisualizationsProps> = ({ calculations, isExporting = false }) => {
  const waterfallData = [
    { name: 'Initial ALE', value: calculations.aleCurrent, fill: '#ef4444' },
    { name: 'Reduction', value: -calculations.riskReduction, fill: '#BAC095' },
    { name: 'Residual', value: calculations.aleMitigated, fill: '#d1d5db' },
  ];

  const donutData = [
    { name: 'Mitigated', value: calculations.riskReduction, fill: '#BAC095' },
    { name: 'Residual', value: calculations.aleMitigated, fill: '#E5E1D8' },
  ];

  // Gauge logic
  const gaugeColor =
    calculations.rosi > 50 ? '#BAC095' : calculations.rosi > 0 ? '#fbbf24' : '#ef4444';

  return (
    <div className="space-y-8">
      {/* Waterfall Chart */}
      <div className="bg-anthro-card border border-anthro-border p-6 rounded-2xl shadow-sm">
        <h4 className="text-xs font-semibold uppercase tracking-widest text-anthro-muted mb-6">
          Risk Reduction Journey
        </h4>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={waterfallData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E1D8" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
              <YAxis
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${v / 1000}k`}
                tick={{ fontSize: 10 }}
              />
              {!isExporting && (
                <RechartsTooltip
                  formatter={(value: number) => [formatCurrency(Math.abs(value)), 'Value']}
                  contentStyle={{
                    borderRadius: '12px',
                    border: 'none',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                  }}
                />
              )}
              <Bar dataKey="value" radius={[4, 4, 0, 0]} isAnimationActive={!isExporting}>
                {waterfallData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ROSI Gauge */}
        <div className="bg-anthro-card border border-anthro-border p-6 rounded-2xl flex flex-col items-center justify-center text-center shadow-sm">
          <h4 className="text-xs font-semibold uppercase tracking-widest text-anthro-muted mb-4 self-start text-left">
            ROI Strength
          </h4>
          <div className="relative w-40 h-40">
            <div className="absolute inset-0 rounded-full border-[12px] border-anthro-bg"></div>
            <div
              className="absolute inset-0 rounded-full border-[12px] transition-all duration-700 ease-out"
              style={{
                borderColor: gaugeColor,
                clipPath: `polygon(50% 50%, 50% 0%, ${calculations.rosi > 50 ? '100% 0%, 100% 100%, 0% 100%, 0% 0%' : '100% 0%'})`,
                transform: `rotate(${Math.min(calculations.rosi, 200)}deg)`,
              }}
            ></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold font-serif">{calculations.rosi.toFixed(0)}%</span>
              <span className="text-[10px] uppercase tracking-tighter text-anthro-muted">ROSI</span>
            </div>
          </div>
          <p className="mt-4 text-xs font-medium" style={{ color: gaugeColor }}>
            {calculations.rosi > 100
              ? 'Exceptional Return'
              : calculations.rosi > 0
                ? 'Positive Investment'
                : 'Negative ROI'}
          </p>
        </div>

        {/* Risk Mitigation Donut */}
        <div className="bg-anthro-card border border-anthro-border p-6 rounded-2xl shadow-sm">
          <h4 className="text-xs font-semibold uppercase tracking-widest text-anthro-muted mb-4">
            Mitigation Coverage
          </h4>
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={70}
                  paddingAngle={5}
                  dataKey="value"
                  isAnimationActive={!isExporting}
                >
                  {donutData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                  <Label
                    value={`${((calculations.riskReduction / (calculations.aleCurrent || 1)) * 100).toFixed(0)}%`}
                    position="center"
                    className="font-serif text-xl font-bold fill-anthro-text"
                  />
                </Pie>
                {!isExporting && <RechartsTooltip formatter={(v: number) => formatCurrency(v)} />}
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-2">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span className="text-[10px] text-anthro-muted">Mitigated</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 rounded-full bg-anthro-border"></div>
              <span className="text-[10px] text-anthro-muted">Residual</span>
            </div>
          </div>
        </div>
      </div>

      {/* Break Even Timeline */}
      <div className="bg-anthro-card border border-anthro-border p-6 rounded-2xl shadow-sm">
        <h4 className="text-xs font-semibold uppercase tracking-widest text-anthro-muted mb-4">
          Break-Even Timeline
        </h4>
        <div className="relative h-12 flex items-center bg-anthro-bg rounded-full px-6 overflow-hidden">
          <div
            className="absolute left-0 h-full bg-primary/20 transition-all duration-1000"
            style={{ width: `${Math.min(calculations.breakEvenMonths * 2.08, 100)}%` }}
          ></div>
          <div className="relative z-10 w-full flex justify-between items-center">
            <span className="text-xs font-semibold">Start</span>
            {calculations.breakEvenMonths < 48 ? (
              <div className="flex flex-col items-center">
                <div className="w-px h-6 bg-primary"></div>
                <span className="text-[10px] font-bold text-primary mt-1">
                  Break-even ({calculations.breakEvenMonths.toFixed(1)} mo)
                </span>
              </div>
            ) : (
              <span className="text-xs text-orange-600 font-bold">No Break-even in 4 years</span>
            )}
            <span className="text-xs font-semibold">48 Months</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Visualizations;
