'use client';

import { useState } from 'react';
import {
  CogIcon,
  UserGroupIcon,
  ShieldCheckIcon,
  BellIcon,
  DocumentTextIcon,
  ServerIcon,
  KeyIcon,
  GlobeAltIcon,
  ClockIcon,
  CircleStackIcon
} from '@heroicons/react/24/outline';

interface SettingsSection {
  id: string;
  name: string;
  icon: React.ComponentType<any>;
  description: string;
}

const settingsSections: SettingsSection[] = [
  {
    id: 'general',
    name: 'Configuración General',
    icon: CogIcon,
    description: 'Configuraciones básicas del sistema'
  },
  {
    id: 'users',
    name: 'Gestión de Usuarios',
    icon: UserGroupIcon,
    description: 'Administrar usuarios y roles'
  },
  {
    id: 'security',
    name: 'Seguridad',
    icon: ShieldCheckIcon,
    description: 'Configuraciones de seguridad y acceso'
  },
  {
    id: 'notifications',
    name: 'Notificaciones',
    icon: BellIcon,
    description: 'Configurar alertas y notificaciones'
  },
  {
    id: 'documents',
    name: 'Gestión Documental',
    icon: DocumentTextIcon,
    description: 'Configurar tipos de documentos y validaciones'
  },
  {
    id: 'integrations',
    name: 'Integraciones',
    icon: ServerIcon,
    description: 'APIs y conexiones externas'
  },
  {
    id: 'backup',
    name: 'Respaldos',
    icon: CircleStackIcon,
    description: 'Configurar respaldos automáticos'
  },
  {
    id: 'system',
    name: 'Sistema',
    icon: GlobeAltIcon,
    description: 'Configuraciones del sistema y rendimiento'
  }
];

export default function SystemSettings() {
  const [activeSection, setActiveSection] = useState('general');
  const [settings, setSettings] = useState({
    general: {
      systemName: 'Sistema de Gestión de Laboratorios',
      timezone: 'America/Mexico_City',
      language: 'es',
      dateFormat: 'DD/MM/YYYY',
      currency: 'MXN'
    },
    security: {
      sessionTimeout: 30,
      passwordMinLength: 8,
      requireTwoFactor: false,
      allowRememberMe: true,
      maxLoginAttempts: 5
    },
    notifications: {
      emailEnabled: true,
      smsEnabled: false,
      pushEnabled: true,
      slaAlerts: true,
      campaignUpdates: true,
      systemMaintenance: true
    },
    system: {
      maintenanceMode: false,
      debugMode: false,
      logLevel: 'info',
      cacheEnabled: true,
      autoBackup: true
    }
  });

  const handleSettingChange = (section: string, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [key]: value
      }
    }));
  };

  const renderGeneralSettings = () => (
    <div className="space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Nombre del Sistema
        </label>
        <input
          type="text"
          value={settings.general.systemName}
          onChange={(e) => handleSettingChange('general', 'systemName', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Zona Horaria
          </label>
          <select
            value={settings.general.timezone}
            onChange={(e) => handleSettingChange('general', 'timezone', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="America/Mexico_City">Ciudad de México (GMT-6)</option>
            <option value="America/New_York">Nueva York (GMT-5)</option>
            <option value="Europe/Madrid">Madrid (GMT+1)</option>
            <option value="UTC">UTC (GMT+0)</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Idioma
          </label>
          <select
            value={settings.general.language}
            onChange={(e) => handleSettingChange('general', 'language', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="es">Español</option>
            <option value="en">English</option>
            <option value="pt">Português</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Formato de Fecha
          </label>
          <select
            value={settings.general.dateFormat}
            onChange={(e) => handleSettingChange('general', 'dateFormat', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="DD/MM/YYYY">DD/MM/YYYY</option>
            <option value="MM/DD/YYYY">MM/DD/YYYY</option>
            <option value="YYYY-MM-DD">YYYY-MM-DD</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Moneda
          </label>
          <select
            value={settings.general.currency}
            onChange={(e) => handleSettingChange('general', 'currency', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="MXN">Peso Mexicano (MXN)</option>
            <option value="USD">Dólar Americano (USD)</option>
            <option value="EUR">Euro (EUR)</option>
          </select>
        </div>
      </div>
    </div>
  );

  const renderSecuritySettings = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tiempo de Sesión (minutos)
          </label>
          <input
            type="number"
            value={settings.security.sessionTimeout}
            onChange={(e) => handleSettingChange('security', 'sessionTimeout', parseInt(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Longitud Mínima de Contraseña
          </label>
          <input
            type="number"
            value={settings.security.passwordMinLength}
            onChange={(e) => handleSettingChange('security', 'passwordMinLength', parseInt(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Máximo Intentos de Login
          </label>
          <input
            type="number"
            value={settings.security.maxLoginAttempts}
            onChange={(e) => handleSettingChange('security', 'maxLoginAttempts', parseInt(e.target.value))}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
      
      <div className="space-y-4">
        <div className="flex items-center">
          <input
            type="checkbox"
            id="requireTwoFactor"
            checked={settings.security.requireTwoFactor}
            onChange={(e) => handleSettingChange('security', 'requireTwoFactor', e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="requireTwoFactor" className="ml-2 block text-sm text-gray-900">
            Requerir Autenticación de Dos Factores
          </label>
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="allowRememberMe"
            checked={settings.security.allowRememberMe}
            onChange={(e) => handleSettingChange('security', 'allowRememberMe', e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="allowRememberMe" className="ml-2 block text-sm text-gray-900">
            Permitir "Recordarme"
          </label>
        </div>
      </div>
    </div>
  );

  const renderNotificationSettings = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-900">Canales de Notificación</h3>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="emailEnabled"
            checked={settings.notifications.emailEnabled}
            onChange={(e) => handleSettingChange('notifications', 'emailEnabled', e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="emailEnabled" className="ml-2 block text-sm text-gray-900">
            Notificaciones por Email
          </label>
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="smsEnabled"
            checked={settings.notifications.smsEnabled}
            onChange={(e) => handleSettingChange('notifications', 'smsEnabled', e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="smsEnabled" className="ml-2 block text-sm text-gray-900">
            Notificaciones por SMS
          </label>
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="pushEnabled"
            checked={settings.notifications.pushEnabled}
            onChange={(e) => handleSettingChange('notifications', 'pushEnabled', e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="pushEnabled" className="ml-2 block text-sm text-gray-900">
            Notificaciones Push
          </label>
        </div>
      </div>
      
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-900">Tipos de Notificación</h3>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="slaAlerts"
            checked={settings.notifications.slaAlerts}
            onChange={(e) => handleSettingChange('notifications', 'slaAlerts', e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="slaAlerts" className="ml-2 block text-sm text-gray-900">
            Alertas de SLA
          </label>
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="campaignUpdates"
            checked={settings.notifications.campaignUpdates}
            onChange={(e) => handleSettingChange('notifications', 'campaignUpdates', e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="campaignUpdates" className="ml-2 block text-sm text-gray-900">
            Actualizaciones de Campañas
          </label>
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="systemMaintenance"
            checked={settings.notifications.systemMaintenance}
            onChange={(e) => handleSettingChange('notifications', 'systemMaintenance', e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="systemMaintenance" className="ml-2 block text-sm text-gray-900">
            Mantenimiento del Sistema
          </label>
        </div>
      </div>
    </div>
  );

  const renderSystemSettings = () => (
    <div className="space-y-6">
      <div className="space-y-4">
        <div className="flex items-center">
          <input
            type="checkbox"
            id="maintenanceMode"
            checked={settings.system.maintenanceMode}
            onChange={(e) => handleSettingChange('system', 'maintenanceMode', e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="maintenanceMode" className="ml-2 block text-sm text-gray-900">
            Modo de Mantenimiento
          </label>
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="debugMode"
            checked={settings.system.debugMode}
            onChange={(e) => handleSettingChange('system', 'debugMode', e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="debugMode" className="ml-2 block text-sm text-gray-900">
            Modo de Depuración
          </label>
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="cacheEnabled"
            checked={settings.system.cacheEnabled}
            onChange={(e) => handleSettingChange('system', 'cacheEnabled', e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="cacheEnabled" className="ml-2 block text-sm text-gray-900">
            Cache Habilitado
          </label>
        </div>
        
        <div className="flex items-center">
          <input
            type="checkbox"
            id="autoBackup"
            checked={settings.system.autoBackup}
            onChange={(e) => handleSettingChange('system', 'autoBackup', e.target.checked)}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
          />
          <label htmlFor="autoBackup" className="ml-2 block text-sm text-gray-900">
            Respaldo Automático
          </label>
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Nivel de Log
        </label>
        <select
          value={settings.system.logLevel}
          onChange={(e) => handleSettingChange('system', 'logLevel', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="debug">Debug</option>
          <option value="info">Info</option>
          <option value="warning">Warning</option>
          <option value="error">Error</option>
        </select>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'general':
        return renderGeneralSettings();
      case 'security':
        return renderSecuritySettings();
      case 'notifications':
        return renderNotificationSettings();
      case 'system':
        return renderSystemSettings();
      default:
        return (
          <div className="text-center py-12">
            <p className="text-gray-500">Selecciona una sección para configurar</p>
          </div>
        );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Configuración del Sistema</h1>
        <p className="text-gray-600">Administra las configuraciones globales del sistema</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <nav className="space-y-1">
            {settingsSections.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`w-full text-left px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeSection === section.id
                      ? 'bg-blue-100 text-blue-700'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <div className="flex items-center">
                    <Icon className="h-5 w-5 mr-3" />
                    <div>
                      <div className="font-medium">{section.name}</div>
                      <div className="text-xs text-gray-500">{section.description}</div>
                    </div>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <div className="bg-white rounded-lg shadow border">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium text-gray-900">
                {settingsSections.find(s => s.id === activeSection)?.name}
              </h2>
              <p className="text-sm text-gray-600">
                {settingsSections.find(s => s.id === activeSection)?.description}
              </p>
            </div>
            
            <div className="px-6 py-6">
              {renderContent()}
            </div>
            
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-end gap-3">
              <button className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50">
                Cancelar
              </button>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Guardar Cambios
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}