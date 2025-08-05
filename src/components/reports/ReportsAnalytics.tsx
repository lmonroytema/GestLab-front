'use client';

import { useState } from 'react';
import { 
  ChartBarIcon, 
  DocumentChartBarIcon,
  CalendarIcon,
  FunnelIcon,
  ArrowDownTrayIcon
} from '@heroicons/react/24/outline';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const performanceData = [
  { month: 'Ene', campaigns: 12, completed: 10, delayed: 2 },
  { month: 'Feb', campaigns: 15, completed: 13, delayed: 2 },
  { month: 'Mar', campaigns: 18, completed: 16, delayed: 2 },
  { month: 'Abr', campaigns: 14, completed: 12, delayed: 2 },
  { month: 'May', campaigns: 20, completed: 18, delayed: 2 },
  { month: 'Jun', campaigns: 16, completed: 14, delayed: 2 }
];

const laboratoryData = [
  { name: 'Lab Central', value: 35, color: '#3B82F6' },
  { name: 'Lab Norte', value: 25, color: '#10B981' },
  { name: 'Lab Sur', value: 20, color: '#F59E0B' },
  { name: 'Lab Este', value: 15, color: '#EF4444' },
  { name: 'Externos', value: 5, color: '#8B5CF6' }
];

const slaData = [
  { stage: 'Petición Material', avg: 1.2, target: 1.5 },
  { stage: 'Com. Muestreo', avg: 2.1, target: 2.0 },
  { stage: 'Evidencia Pedido', avg: 1.8, target: 2.0 },
  { stage: 'Estimación', avg: 3.2, target: 3.0 },
  { stage: 'Muestreo', avg: 5.1, target: 5.0 },
  { stage: 'Envío Lab', avg: 1.0, target: 1.0 },
  { stage: 'Análisis', avg: 12.5, target: 15.0 },
  { stage: 'Resultados', avg: 2.3, target: 2.0 },
  { stage: 'Informe Final', avg: 3.8, target: 4.0 }
];

const reportTypes = [
  {
    id: 'performance',
    name: 'Reporte de Rendimiento',
    description: 'Análisis de campañas completadas vs. planificadas',
    icon: ChartBarIcon
  },
  {
    id: 'sla',
    name: 'Cumplimiento SLA',
    description: 'Tiempos de respuesta por etapa del proceso',
    icon: DocumentChartBarIcon
  },
  {
    id: 'laboratory',
    name: 'Distribución por Laboratorio',
    description: 'Análisis de carga de trabajo por laboratorio',
    icon: FunnelIcon
  },
  {
    id: 'financial',
    name: 'Reporte Financiero',
    description: 'Costos y presupuestos por campaña',
    icon: CalendarIcon
  }
];

export default function ReportsAnalytics() {
  const [selectedReport, setSelectedReport] = useState('performance');
  const [dateRange, setDateRange] = useState('6months');

  const renderChart = () => {
    switch (selectedReport) {
      case 'performance':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="campaigns" fill="#3B82F6" name="Total Campañas" />
              <Bar dataKey="completed" fill="#10B981" name="Completadas" />
              <Bar dataKey="delayed" fill="#EF4444" name="Retrasadas" />
            </BarChart>
          </ResponsiveContainer>
        );
      
      case 'sla':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={slaData} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="stage" type="category" width={120} />
              <Tooltip />
              <Legend />
              <Bar dataKey="avg" fill="#3B82F6" name="Tiempo Promedio (días)" />
              <Bar dataKey="target" fill="#10B981" name="Objetivo SLA (días)" />
            </BarChart>
          </ResponsiveContainer>
        );
      
      case 'laboratory':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={laboratoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
                outerRadius={120}
                fill="#8884d8"
                dataKey="value"
              >
                {laboratoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        );
      
      default:
        return (
          <div className="flex items-center justify-center h-96 text-gray-500">
            <div className="text-center">
              <ChartBarIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Reporte en desarrollo</h3>
              <p className="mt-1 text-sm text-gray-500">Este tipo de reporte estará disponible próximamente.</p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sm:flex sm:items-center sm:justify-between">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-semibold leading-6 text-gray-900">Reportes y Analytics</h1>
          <p className="mt-2 text-sm text-gray-700">
            Análisis detallado del rendimiento y métricas del sistema de gestión de laboratorios.
          </p>
        </div>
        <div className="mt-4 sm:ml-16 sm:mt-0 sm:flex-none">
          <button
            type="button"
            className="inline-flex items-center gap-x-1.5 rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500"
          >
            <ArrowDownTrayIcon className="-ml-0.5 h-5 w-5" />
            Exportar
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div>
              <label htmlFor="report-type" className="block text-sm font-medium leading-6 text-gray-900">
                Tipo de Reporte
              </label>
              <select
                id="report-type"
                value={selectedReport}
                onChange={(e) => setSelectedReport(e.target.value)}
                className="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
              >
                {reportTypes.map((type) => (
                  <option key={type.id} value={type.id}>
                    {type.name}
                  </option>
                ))}
              </select>
            </div>
            
            <div>
              <label htmlFor="date-range" className="block text-sm font-medium leading-6 text-gray-900">
                Período
              </label>
              <select
                id="date-range"
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
              >
                <option value="1month">Último mes</option>
                <option value="3months">Últimos 3 meses</option>
                <option value="6months">Últimos 6 meses</option>
                <option value="1year">Último año</option>
                <option value="custom">Personalizado</option>
              </select>
            </div>

            <div>
              <label htmlFor="laboratory" className="block text-sm font-medium leading-6 text-gray-900">
                Laboratorio
              </label>
              <select
                id="laboratory"
                className="mt-2 block w-full rounded-md border-0 py-1.5 pl-3 pr-10 text-gray-900 ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
              >
                <option value="all">Todos los laboratorios</option>
                <option value="central">Lab Central</option>
                <option value="norte">Lab Norte</option>
                <option value="sur">Lab Sur</option>
                <option value="este">Lab Este</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Report Types Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {reportTypes.map((type) => {
          const Icon = type.icon;
          return (
            <div
              key={type.id}
              onClick={() => setSelectedReport(type.id)}
              className={`relative rounded-lg p-6 cursor-pointer transition-all ${
                selectedReport === type.id
                  ? 'bg-blue-50 border-2 border-blue-500'
                  : 'bg-white border border-gray-200 hover:border-gray-300'
              } shadow`}
            >
              <div>
                <span className={`rounded-lg inline-flex p-3 ${
                  selectedReport === type.id ? 'bg-blue-600' : 'bg-gray-50'
                }`}>
                  <Icon className={`h-6 w-6 ${
                    selectedReport === type.id ? 'text-white' : 'text-gray-600'
                  }`} />
                </span>
              </div>
              <div className="mt-4">
                <h3 className={`text-lg font-medium ${
                  selectedReport === type.id ? 'text-blue-900' : 'text-gray-900'
                }`}>
                  {type.name}
                </h3>
                <p className={`mt-2 text-sm ${
                  selectedReport === type.id ? 'text-blue-700' : 'text-gray-500'
                }`}>
                  {type.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart Display */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg font-medium leading-6 text-gray-900 mb-6">
            {reportTypes.find(type => type.id === selectedReport)?.name}
          </h3>
          {renderChart()}
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <ChartBarIcon className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Campañas Totales</dt>
                  <dd className="text-lg font-medium text-gray-900">95</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <DocumentChartBarIcon className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Tasa de Éxito</dt>
                  <dd className="text-lg font-medium text-gray-900">94.7%</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <CalendarIcon className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Tiempo Promedio</dt>
                  <dd className="text-lg font-medium text-gray-900">18.5 días</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white overflow-hidden shadow rounded-lg">
          <div className="p-5">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <FunnelIcon className="h-6 w-6 text-gray-400" />
              </div>
              <div className="ml-5 w-0 flex-1">
                <dl>
                  <dt className="text-sm font-medium text-gray-500 truncate">Eficiencia SLA</dt>
                  <dd className="text-lg font-medium text-gray-900">87.2%</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}