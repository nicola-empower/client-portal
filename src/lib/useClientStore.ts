import { useState, useEffect } from 'react';
import { Client, ClientData, Notification, BrandTheme, ProjectScope } from '@/types/onboarding';
import { INITIAL_CLIENTS } from '@/data/mockClients';

const STORAGE_KEY = 'client_portal_clients_v2';
const BRAND_KEY = 'client_portal_brand_theme_v1';

export const DEFAULT_THEMES: BrandTheme[] = [
  {
    id: 'emerald',
    name: 'Deep Emerald (Default)',
    primaryColor: '#0F4C3A',
    accentColor: '#10B981',
    gradientFrom: 'from-emerald-900',
    gradientTo: 'to-teal-700',
  },
  {
    id: 'royal-purple',
    name: 'Royal Amethyst',
    primaryColor: '#4C1D95',
    accentColor: '#8B5CF6',
    gradientFrom: 'from-purple-900',
    gradientTo: 'to-indigo-800',
  },
  {
    id: 'midnight-blue',
    name: 'Midnight Navy',
    primaryColor: '#1E3A8A',
    accentColor: '#3B82F6',
    gradientFrom: 'from-slate-900',
    gradientTo: 'to-blue-900',
  },
  {
    id: 'rose-gold',
    name: 'Warm Rose Gold',
    primaryColor: '#881337',
    accentColor: '#F43F5E',
    gradientFrom: 'from-rose-950',
    gradientTo: 'to-pink-800',
  },
];

export function useClientStore() {
  const [clients, setClients] = useState<Client[]>([]);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [brandTheme, setBrandTheme] = useState<BrandTheme>(DEFAULT_THEMES[0]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize from localStorage or fallback to INITIAL_CLIENTS
  useEffect(() => {
    try {
      const storedClients = localStorage.getItem(STORAGE_KEY);
      if (storedClients) {
        setClients(JSON.parse(storedClients));
      } else {
        setClients(INITIAL_CLIENTS);
      }

      const storedTheme = localStorage.getItem(BRAND_KEY);
      if (storedTheme) {
        setBrandTheme(JSON.parse(storedTheme));
      }
    } catch (e) {
      console.warn('Failed to load client store from localStorage:', e);
      setClients(INITIAL_CLIENTS);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage when clients change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(clients));
      } catch (e) {
        console.warn('Failed to save clients to localStorage:', e);
      }
    }
  }, [clients, isLoaded]);

  // Save theme to localStorage
  const updateBrandTheme = (theme: BrandTheme) => {
    setBrandTheme(theme);
    try {
      localStorage.setItem(BRAND_KEY, JSON.stringify(theme));
    } catch (e) {
      console.warn('Failed to save brand theme:', e);
    }
  };

  const addClient = (newClientData: Omit<Client, 'id' | 'status' | 'data' | 'progress' | 'lastActive'>) => {
    const newClient: Client = {
      ...newClientData,
      id: crypto.randomUUID ? crypto.randomUUID().substring(0, 8) : Math.random().toString(36).substring(2, 9),
      status: 'pending',
      progress: 0,
      lastActive: new Date(),
      data: {
        contractSigned: false,
        paymentStatus: 'pending',
        formData: {},
        files: [],
        credentials: {},
      },
    };
    setClients(prev => [newClient, ...prev]);
  };

  const updateClientData = (clientId: string, updatedData: ClientData) => {
    setClients(prev =>
      prev.map(client => {
        if (client.id !== clientId) return client;

        let progress = 0;
        if (updatedData.contractSigned) progress += 25;
        if (updatedData.paymentStatus === 'paid') progress += 25;
        if (Object.keys(updatedData.formData).length > 0) progress += 25;
        if (updatedData.files.length > 0 || Object.keys(updatedData.credentials).length > 0 || updatedData.vaultPayload) progress += 25;

        let status: 'pending' | 'active' | 'completed' = 'pending';
        if (progress === 100) status = 'completed';
        else if (progress > 0) status = 'active';

        return {
          ...client,
          data: updatedData,
          progress,
          status,
          lastActive: new Date(),
        };
      })
    );
  };

  const updateClientScope = (clientId: string, newScope: ProjectScope) => {
    setClients(prev =>
      prev.map(c => (c.id === clientId ? { ...c, scope: newScope } : c))
    );
  };

  const addNotification = (clientId: string, clientName: string, message: string) => {
    const newNotification: Notification = {
      id: crypto.randomUUID ? crypto.randomUUID().substring(0, 8) : Math.random().toString(36).substring(2, 9),
      clientId,
      message: `${clientName} ${message}`,
      timestamp: new Date(),
      read: false,
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const resetToDemoData = () => {
    setClients(INITIAL_CLIENTS);
    setBrandTheme(DEFAULT_THEMES[0]);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(BRAND_KEY);
  };

  return {
    clients,
    notifications,
    brandTheme,
    isLoaded,
    updateBrandTheme,
    addClient,
    updateClientData,
    updateClientScope,
    addNotification,
    resetToDemoData,
  };
}
