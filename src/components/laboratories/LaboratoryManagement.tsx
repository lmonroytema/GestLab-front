'use client';

import { useState } from 'react';
import { 
  PlusIcon, 
  MagnifyingGlassIcon, 
  PencilIcon, 
  TrashIcon,
  BuildingOfficeIcon,
  UserGroupIcon,
  BeakerIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon
} from '@heroicons/react/24/outline';

interface Laboratory {
  id: number;
  name: string;
  code: string;
  type: 'clinical' | 'research' | 'quality_control' | 'environmental';
  status: 'active' | 'inactive' | 'maintenance';
  location: string;
  address: string;
  phone: string;
  email: string;
  manager: string;
  capacity: number;
  current_campaigns: number;
  equipment_count: number;
  staff_count: number;
  certification: string;
  created_at: string;
}

const mockLaboratories: Laboratory[] = [
  {
    id: 1,
    name: 'Laboratorio Central de Microbiología',
    code: 'LAB-MICRO-001',
    type: 'clinical',
    status: 'active',
    location: 'Edificio A - Piso 3',
    address: 'Av. Principal 123, Ciudad',
    phone: '+1 234-567-8901',
    email: 'micro@laboratorio.com',
    manager: 'Dr. María García',
    capacity: 50,
    current_campaigns: 12,
    equipment_count: 25,
    staff_count: 8,
    certification: 'ISO 15189:2012',
    created_at: '2024-01-15'
  },
  {
    id: 2,
    name: 'Laboratorio de Química Analítica',
    code: 'LAB-QUIM-002',
    type: 'quality_control',
    status: 'active',
    location: 'Edificio B - Piso 2',
    address: 'Av. Principal 123, Ciudad',
    phone: '+1 234-567-8902',
    email: 'quimica@laboratorio.com',
    manager: 'Dr. Carlos Ruiz',
    capacity: 30,
    current_campaigns: 8,
    equipment_count: 18,
    staff_count: 6,
    certification: 'ISO 17025:2017',
    created_at: '2024-02-01'
  },
  {
    id: 3,
    name: 'Laboratorio de Investigación Biomédica',
    code: 'LAB-BIO-003',
    type: 'research',
    status: 'maintenance',
    location: 'Edificio C - Piso 1',
    address: 'Av. Principal 123, Ciudad',
    phone: '+1 234-567-8903',
    email: 'biomedica@laboratorio.com',
    manager: 'Dra. Ana López',
    capacity: 40,
    current_campaigns: 0,
    equipment_count: 32,
    staff_count: 10,
    certification: 'GLP Certified',
    created_at: '2024-01-20'
  }
];

const typeLabels = {
  clinical: 'Clínico',
  research: 'Investigación',
  quality_control: 'Control de Calidad',
  environmental: 'Ambiental'
};

const statusLabels = {
  active: 'Activo',
  inactive: 'Inactivo',
  maintenance: 'Mantenimiento'
};

const getStatusColor = (status: Laboratory['status']) => {
  switch (status) {
    case 'active':
      return 'bg-green-100 text-green-800';
    case 'inactive':
      return 'bg-red-100 text-red-800';
    case 'maintenance':
      return 'bg-yellow-100 text-yellow-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const getTypeColor = (type: Laboratory['type']) => {
  switch (type) {
    case 'clinical':
      return 'bg-blue-100 text-blue-800';
    case 'research':
      return 'bg-purple-100 text-purple-800';
    case 'quality_control':
      return 'bg-orange-100 text-orange-800';
    case 'environmental':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

export default function LaboratoryManagement() {
  const [laboratories, setLaboratories] = useState<Laboratory[]>(mockLaboratories);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [selectedLab, setSelectedLab] = useState<Laboratory | null>(null);
  const [showModal, setShowModal] = useState(false);

  const filteredLaboratories = laboratories.filter(lab => {
    const matchesSearch = lab.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lab.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lab.manager.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = selectedType === 'all' || lab.type === selectedType;
    const matchesStatus = selectedStatus === 'all' || lab.status === selectedStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleViewDetails = (lab: Laboratory) => {
    setSelectedLab(lab);
    setShowModal(true);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestión de Laboratorios</h1>
          <p className="text-gray-600">Administra y supervisa todos los laboratorios del sistema</p>
        </div>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2">
          <PlusIcon className="h-5 w-5" />
          Nuevo Laboratorio
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="flex items-center">
            <BuildingOfficeIcon className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Laboratorios</p>
              <p className="text-2xl font-bold text-gray-900">{laboratories.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="flex items-center">
            <BeakerIcon className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Laboratorios Activos</p>
              <p className="text-2xl font-bold text-gray-900">
                {laboratories.filter(lab => lab.status === 'active').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="flex items-center">
            <UserGroupIcon className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Personal Total</p>
              <p className="text-2xl font-bold text-gray-900">
                {laboratories.reduce((sum, lab) => sum + lab.staff_count, 0)}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-lg shadow border">
          <div className="flex items-center">
            <BeakerIcon className="h-8 w-8 text-orange-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Campañas Activas</p>
              <p className="text-2xl font-bold text-gray-900">
                {laboratories.reduce((sum, lab) => sum + lab.current_campaigns, 0)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow border">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-3 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar laboratorios..."
              className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="all">Todos los tipos</option>
            <option value="clinical">Clínico</option>
            <option value="research">Investigación</option>
            <option value="quality_control">Control de Calidad</option>
            <option value="environmental">Ambiental</option>
          </select>
          <select
            className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
          >
            <option value="all">Todos los estados</option>
            <option value="active">Activo</option>
            <option value="inactive">Inactivo</option>
            <option value="maintenance">Mantenimiento</option>
          </select>
          <div className="text-sm text-gray-600 flex items-center">
            Mostrando {filteredLaboratories.length} de {laboratories.length} laboratorios
          </div>
        </div>
      </div>

      {/* Laboratories Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredLaboratories.map((lab) => (
          <div key={lab.id} className="bg-white rounded-lg shadow border hover:shadow-lg transition-shadow">
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{lab.name}</h3>
                  <p className="text-sm text-gray-600">{lab.code}</p>
                </div>
                <div className="flex gap-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(lab.type)}`}>
                    {typeLabels[lab.type]}
                  </span>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(lab.status)}`}>
                    {statusLabels[lab.status]}
                  </span>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPinIcon className="h-4 w-4 mr-2" />
                  {lab.location}
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <UserGroupIcon className="h-4 w-4 mr-2" />
                  {lab.manager}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">{lab.current_campaigns}</p>
                  <p className="text-xs text-gray-600">Campañas Activas</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-green-600">{lab.staff_count}</p>
                  <p className="text-xs text-gray-600">Personal</p>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <button
                  onClick={() => handleViewDetails(lab)}
                  className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                >
                  Ver Detalles
                </button>
                <div className="flex gap-2">
                  <button className="p-2 text-gray-400 hover:text-blue-600">
                    <PencilIcon className="h-4 w-4" />
                  </button>
                  <button className="p-2 text-gray-400 hover:text-red-600">
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for Laboratory Details */}
      {showModal && selectedLab && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedLab.name}</h2>
                  <p className="text-gray-600">{selectedLab.code}</p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Información General</h3>
                    <div className="space-y-2">
                      <div className="flex items-center">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getTypeColor(selectedLab.type)}`}>
                          {typeLabels[selectedLab.type]}
                        </span>
                        <span className={`ml-2 px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(selectedLab.status)}`}>
                          {statusLabels[selectedLab.status]}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600">
                        <strong>Gerente:</strong> {selectedLab.manager}
                      </p>
                      <p className="text-sm text-gray-600">
                        <strong>Capacidad:</strong> {selectedLab.capacity} muestras/día
                      </p>
                      <p className="text-sm text-gray-600">
                        <strong>Certificación:</strong> {selectedLab.certification}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Contacto</h3>
                    <div className="space-y-2">
                      <div className="flex items-center text-sm text-gray-600">
                        <MapPinIcon className="h-4 w-4 mr-2" />
                        {selectedLab.address}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <PhoneIcon className="h-4 w-4 mr-2" />
                        {selectedLab.phone}
                      </div>
                      <div className="flex items-center text-sm text-gray-600">
                        <EnvelopeIcon className="h-4 w-4 mr-2" />
                        {selectedLab.email}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Estadísticas</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-blue-50 p-3 rounded-lg text-center">
                        <p className="text-2xl font-bold text-blue-600">{selectedLab.current_campaigns}</p>
                        <p className="text-xs text-gray-600">Campañas Activas</p>
                      </div>
                      <div className="bg-green-50 p-3 rounded-lg text-center">
                        <p className="text-2xl font-bold text-green-600">{selectedLab.staff_count}</p>
                        <p className="text-xs text-gray-600">Personal</p>
                      </div>
                      <div className="bg-purple-50 p-3 rounded-lg text-center">
                        <p className="text-2xl font-bold text-purple-600">{selectedLab.equipment_count}</p>
                        <p className="text-xs text-gray-600">Equipos</p>
                      </div>
                      <div className="bg-orange-50 p-3 rounded-lg text-center">
                        <p className="text-2xl font-bold text-orange-600">{selectedLab.capacity}</p>
                        <p className="text-xs text-gray-600">Capacidad</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3">
                <button
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                >
                  Cerrar
                </button>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Editar Laboratorio
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}