'use client';

import { 
  BeakerIcon, 
  ClockIcon, 
  CheckCircleIcon, 
  ExclamationTriangleIcon,
  ChartBarIcon,
  DocumentTextIcon
} from '@heroicons/react/24/outline';

const stats = [
  {
    name: 'Campañas Activas',
    value: '12',
    change: '+4.75%',
    changeType: 'positive',
    icon: BeakerIcon,
    color: 'bg-blue-500',
  },
  {
    name: 'Procesos Pendientes',
    value: '8',
    change: '-1.39%',
    changeType: 'negative',
    icon: ClockIcon,
    color: 'bg-yellow-500',
  },
  {
    name: 'Completados Hoy',
    value: '24',
    change: '+10.18%',
    changeType: 'positive',
    icon: CheckCircleIcon,
    color: 'bg-green-500',
  },
  {
    name: 'Alertas SLA',
    value: '3',
    change: '+5.4%',
    changeType: 'negative',
    icon: ExclamationTriangleIcon,
    color: 'bg-red-500',
  },
];

const recentActivities = [
  {
    id: 1,
    type: 'campaign_created',
    title: 'Nueva campaña de muestreo creada',
    description: 'Campaña "Análisis Agua Potable Q1-2024" creada por Juan Pérez',
    time: 'Hace 2 horas',
    icon: BeakerIcon,
    iconColor: 'text-blue-600',
  },
  {
    id: 2,
    type: 'workflow_completed',
    title: 'Etapa de validación completada',
    description: 'Certificados validados para campaña "Suelos Industriales"',
    time: 'Hace 4 horas',
    icon: CheckCircleIcon,
    iconColor: 'text-green-600',
  },
  {
    id: 3,
    type: 'document_uploaded',
    title: 'Documento subido',
    description: 'Proforma recibida del Laboratorio Central',
    time: 'Hace 6 horas',
    icon: DocumentTextIcon,
    iconColor: 'text-purple-600',
  },
];

export default function DashboardCards() {
  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="relative overflow-hidden rounded-lg bg-white px-4 py-5 shadow sm:px-6 sm:py-6"
          >
            <dt>
              <div className={`absolute rounded-md p-3 ${stat.color}`}>
                <stat.icon className="h-6 w-6 text-white" aria-hidden="true" />
              </div>
              <p className="ml-16 truncate text-sm font-medium text-gray-500">{stat.name}</p>
            </dt>
            <dd className="ml-16 flex items-baseline">
              <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              <p
                className={`ml-2 flex items-baseline text-sm font-semibold ${
                  stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {stat.change}
              </p>
            </dd>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">
            Actividad Reciente
          </h3>
          <div className="flow-root">
            <ul className="-mb-8">
              {recentActivities.map((activity, activityIdx) => (
                <li key={activity.id}>
                  <div className="relative pb-8">
                    {activityIdx !== recentActivities.length - 1 ? (
                      <span
                        className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-gray-200"
                        aria-hidden="true"
                      />
                    ) : null}
                    <div className="relative flex space-x-3">
                      <div>
                        <span className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white bg-gray-100`}>
                          <activity.icon className={`h-5 w-5 ${activity.iconColor}`} aria-hidden="true" />
                        </span>
                      </div>
                      <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                        <div>
                          <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                          <p className="text-sm text-gray-500">{activity.description}</p>
                        </div>
                        <div className="whitespace-nowrap text-right text-sm text-gray-500">
                          <time>{activity.time}</time>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">
            Acciones Rápidas
          </h3>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <button className="relative rounded-lg border border-gray-300 bg-white px-6 py-5 shadow-sm flex items-center space-x-3 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <div className="flex-shrink-0">
                <BeakerIcon className="h-10 w-10 text-blue-600" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="absolute inset-0" aria-hidden="true" />
                <p className="text-sm font-medium text-gray-900">Nueva Campaña</p>
                <p className="text-sm text-gray-500">Crear campaña de muestreo</p>
              </div>
            </button>

            <button className="relative rounded-lg border border-gray-300 bg-white px-6 py-5 shadow-sm flex items-center space-x-3 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <div className="flex-shrink-0">
                <ChartBarIcon className="h-10 w-10 text-green-600" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="absolute inset-0" aria-hidden="true" />
                <p className="text-sm font-medium text-gray-900">Ver Reportes</p>
                <p className="text-sm text-gray-500">Análisis y métricas</p>
              </div>
            </button>

            <button className="relative rounded-lg border border-gray-300 bg-white px-6 py-5 shadow-sm flex items-center space-x-3 hover:border-gray-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <div className="flex-shrink-0">
                <DocumentTextIcon className="h-10 w-10 text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="absolute inset-0" aria-hidden="true" />
                <p className="text-sm font-medium text-gray-900">Gestión Documental</p>
                <p className="text-sm text-gray-500">Subir documentos</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}