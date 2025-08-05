'use client';

import { useState } from 'react';
import { 
  CheckCircleIcon, 
  ClockIcon, 
  ExclamationTriangleIcon,
  PlayIcon,
  PauseIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

interface WorkflowStage {
  id: number;
  name: string;
  description: string;
  order: number;
  status: 'pending' | 'in_progress' | 'completed' | 'rejected';
  assignedTo: string;
  dueDate: string;
  completedAt?: string;
  type: 'form' | 'excel' | 'tracking' | 'validation' | 'dashboard';
}

interface WorkflowInstance {
  id: number;
  campaignName: string;
  campaignCode: string;
  currentStage: number;
  stages: WorkflowStage[];
  overallStatus: 'active' | 'completed' | 'delayed' | 'cancelled';
  startDate: string;
  estimatedCompletion: string;
}

const mockWorkflows: WorkflowInstance[] = [
  {
    id: 1,
    campaignName: 'Análisis Agua Potable Q1-2024',
    campaignCode: 'CAM-2024-001',
    currentStage: 3,
    overallStatus: 'active',
    startDate: '2024-01-15',
    estimatedCompletion: '2024-02-15',
    stages: [
      {
        id: 1,
        name: 'Petición de Material',
        description: 'Registro de cantidades, paquetes y analitos',
        order: 1,
        status: 'completed',
        assignedTo: 'Juan Pérez',
        dueDate: '2024-01-16',
        completedAt: '2024-01-15',
        type: 'form'
      },
      {
        id: 2,
        name: 'Comunicación de Muestreo',
        description: 'Planificación detallada de material requerido',
        order: 2,
        status: 'completed',
        assignedTo: 'María García',
        dueDate: '2024-01-18',
        completedAt: '2024-01-17',
        type: 'excel'
      },
      {
        id: 3,
        name: 'Evidencia de Pedido',
        description: 'Registro de gestiones realizadas',
        order: 3,
        status: 'in_progress',
        assignedTo: 'Carlos López',
        dueDate: '2024-01-20',
        type: 'tracking'
      },
      {
        id: 4,
        name: 'Estimación y Provisión',
        description: 'Validación financiera del presupuesto',
        order: 4,
        status: 'pending',
        assignedTo: 'Ana Martínez',
        dueDate: '2024-01-22',
        type: 'validation'
      }
    ]
  }
];

const stageTypeIcons = {
  form: PlayIcon,
  excel: PlayIcon,
  tracking: ClockIcon,
  validation: CheckCircleIcon,
  dashboard: PlayIcon
};

const statusColors = {
  pending: 'bg-gray-100 text-gray-800 border-gray-300',
  in_progress: 'bg-blue-100 text-blue-800 border-blue-300',
  completed: 'bg-green-100 text-green-800 border-green-300',
  rejected: 'bg-red-100 text-red-800 border-red-300'
};

export default function WorkflowManager() {
  const [selectedWorkflow, setSelectedWorkflow] = useState<WorkflowInstance | null>(mockWorkflows[0]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sm:flex sm:items-center">
        <div className="sm:flex-auto">
          <h1 className="text-2xl font-semibold leading-6 text-gray-900">Gestión de Flujos de Trabajo</h1>
          <p className="mt-2 text-sm text-gray-700">
            Monitorea y gestiona el progreso de las 9 etapas del proceso de laboratorio.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Workflow List */}
        <div className="lg:col-span-1">
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg font-medium leading-6 text-gray-900 mb-4">
                Flujos Activos
              </h3>
              <div className="space-y-3">
                {mockWorkflows.map((workflow) => (
                  <div
                    key={workflow.id}
                    onClick={() => setSelectedWorkflow(workflow)}
                    className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                      selectedWorkflow?.id === workflow.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {workflow.campaignName}
                        </p>
                        <p className="text-sm text-gray-500">{workflow.campaignCode}</p>
                      </div>
                      <div className="ml-2 flex-shrink-0">
                        <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          workflow.overallStatus === 'active' ? 'bg-green-100 text-green-800' :
                          workflow.overallStatus === 'delayed' ? 'bg-red-100 text-red-800' :
                          'bg-gray-100 text-gray-800'
                        }`}>
                          {workflow.overallStatus}
                        </span>
                      </div>
                    </div>
                    <div className="mt-2">
                      <div className="flex items-center text-sm text-gray-500">
                        <span>Etapa {workflow.currentStage} de {workflow.stages.length}</span>
                      </div>
                      <div className="mt-1 w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-blue-600 h-2 rounded-full"
                          style={{ width: `${(workflow.currentStage / workflow.stages.length) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Workflow Detail */}
        <div className="lg:col-span-2">
          {selectedWorkflow && (
            <div className="bg-white shadow rounded-lg">
              <div className="px-4 py-5 sm:p-6">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-medium leading-6 text-gray-900">
                      {selectedWorkflow.campaignName}
                    </h3>
                    <p className="text-sm text-gray-500">{selectedWorkflow.campaignCode}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Estimado: {selectedWorkflow.estimatedCompletion}</p>
                  </div>
                </div>

                {/* Workflow Timeline */}
                <div className="flow-root">
                  <ul className="-mb-8">
                    {selectedWorkflow.stages.map((stage, stageIdx) => {
                      const StageIcon = stageTypeIcons[stage.type];
                      const isLast = stageIdx === selectedWorkflow.stages.length - 1;
                      
                      return (
                        <li key={stage.id}>
                          <div className="relative pb-8">
                            {!isLast && (
                              <span
                                className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-gray-200"
                                aria-hidden="true"
                              />
                            )}
                            <div className="relative flex space-x-3">
                              <div>
                                <span className={`h-8 w-8 rounded-full flex items-center justify-center ring-8 ring-white ${
                                  stage.status === 'completed' ? 'bg-green-500' :
                                  stage.status === 'in_progress' ? 'bg-blue-500' :
                                  stage.status === 'rejected' ? 'bg-red-500' :
                                  'bg-gray-300'
                                }`}>
                                  {stage.status === 'completed' ? (
                                    <CheckCircleIcon className="h-5 w-5 text-white" />
                                  ) : stage.status === 'in_progress' ? (
                                    <ClockIcon className="h-5 w-5 text-white" />
                                  ) : stage.status === 'rejected' ? (
                                    <ExclamationTriangleIcon className="h-5 w-5 text-white" />
                                  ) : (
                                    <StageIcon className="h-5 w-5 text-white" />
                                  )}
                                </span>
                              </div>
                              <div className="flex min-w-0 flex-1 justify-between space-x-4 pt-1.5">
                                <div className="flex-1">
                                  <div className="flex items-center space-x-2">
                                    <p className="text-sm font-medium text-gray-900">{stage.name}</p>
                                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full border ${statusColors[stage.status]}`}>
                                      {stage.status}
                                    </span>
                                  </div>
                                  <p className="text-sm text-gray-500 mt-1">{stage.description}</p>
                                  <div className="mt-2 flex items-center space-x-4 text-sm text-gray-500">
                                    <span>Asignado a: {stage.assignedTo}</span>
                                    <span>Vence: {stage.dueDate}</span>
                                    {stage.completedAt && (
                                      <span>Completado: {stage.completedAt}</span>
                                    )}
                                  </div>
                                </div>
                                <div className="whitespace-nowrap text-right">
                                  {stage.status === 'in_progress' && (
                                    <button className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200">
                                      Gestionar
                                      <ArrowRightIcon className="ml-1 h-3 w-3" />
                                    </button>
                                  )}
                                  {stage.status === 'pending' && (
                                    <button className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded-md text-gray-700 bg-gray-100 hover:bg-gray-200">
                                      Iniciar
                                      <PlayIcon className="ml-1 h-3 w-3" />
                                    </button>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}