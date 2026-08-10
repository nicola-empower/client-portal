"use client";

import React, { useState } from 'react';
import AdminDashboard from '@/components/admin/AdminDashboard';
import ClientDetailView from '@/components/admin/ClientDetailView';
import OnboardingContainer from '@/components/onboarding/OnboardingContainer';
import PostOnboardingHub from '@/components/onboarding/PostOnboardingHub';
import BrandCustomizer from '@/components/admin/BrandCustomizer';
import WorkflowBuilder from '@/components/admin/WorkflowBuilder';
import { useClientStore } from '@/lib/useClientStore';
import { Client, ClientData, OnboardingStep, ProjectScope } from '@/types/onboarding';

export default function Home() {
  const [view, setView] = useState<'admin' | 'admin-details' | 'client' | 'post-onboarding'>('admin');
  const [currentClient, setCurrentClient] = useState<Client | null>(null);
  
  // Modals
  const [isBrandCustomizerOpen, setIsBrandCustomizerOpen] = useState(false);
  const [isWorkflowBuilderOpen, setIsWorkflowBuilderOpen] = useState(false);

  const {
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
  } = useClientStore();

  // Apply brandTheme dynamically across the entire application root
  React.useEffect(() => {
    if (brandTheme && typeof document !== 'undefined') {
      document.documentElement.style.setProperty('--theme-primary', brandTheme.primaryColor);
      document.documentElement.style.setProperty('--theme-accent', brandTheme.accentColor);
    }
  }, [brandTheme]);

  const handleViewPortal = (client: Client) => {
    setCurrentClient(client);
    if (client.progress === 100 || client.status === 'completed') {
      setView('post-onboarding');
    } else {
      setView('client');
    }
  };

  const handleViewDetails = (client: Client) => {
    setCurrentClient(client);
    setView('admin-details');
  };

  const handleBackToAdmin = () => {
    setView('admin');
    setCurrentClient(null);
  };

  const handleUpdateClientData = (updatedData: ClientData) => {
    if (!currentClient) return;
    updateClientData(currentClient.id, updatedData);
    
    // Also update local currentClient state
    const updatedClient = { ...currentClient, data: updatedData };
    let progress = 0;
    if (updatedData.contractSigned) progress += 25;
    if (updatedData.paymentStatus === 'paid') progress += 25;
    if (Object.keys(updatedData.formData).length > 0) progress += 25;
    if (updatedData.files.length > 0 || Object.keys(updatedData.credentials).length > 0 || updatedData.vaultPayload) progress += 25;

    updatedClient.progress = progress;
    if (progress === 100) updatedClient.status = 'completed';
    else if (progress > 0) updatedClient.status = 'active';
    setCurrentClient(updatedClient);
  };

  const handleNotification = (message: string) => {
    if (!currentClient) return;
    addNotification(currentClient.id, currentClient.name, message);
  };

  const handleSaveCustomSteps = (customSteps: OnboardingStep[]) => {
    if (currentClient) {
      const updated = { ...currentClient, customSteps };
      setCurrentClient(updated);
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-slate-900 text-white flex items-center justify-center">
        <div className="flex items-center gap-3">
          <div className="w-5 h-5 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-sm font-semibold">Loading Client Portal...</span>
        </div>
      </div>
    );
  }

  return (
    <main style={{ '--theme-primary': brandTheme.primaryColor, '--theme-accent': brandTheme.accentColor } as React.CSSProperties}>
      {/* Admin Dashboard */}
      {view === 'admin' && (
        <AdminDashboard
          clients={clients}
          onAddClient={addClient}
          onViewPortal={handleViewPortal}
          onViewDetails={handleViewDetails}
          notifications={notifications}
          brandTheme={brandTheme}
          onOpenBrandCustomizer={() => setIsBrandCustomizerOpen(true)}
          onOpenWorkflowBuilder={() => setIsWorkflowBuilderOpen(true)}
          onResetDemo={resetToDemoData}
        />
      )}

      {/* Admin Details */}
      {view === 'admin-details' && currentClient && (
        <ClientDetailView
          client={currentClient}
          onBack={handleBackToAdmin}
          onUpdateScope={(clientId: string, scope: ProjectScope) => updateClientScope(clientId, scope)}
          brandTheme={brandTheme}
        />
      )}

      {/* Client Onboarding View */}
      {view === 'client' && currentClient && (
        <OnboardingContainer
          client={currentClient}
          onUpdate={handleUpdateClientData}
          onBackToAdmin={handleBackToAdmin}
          onNotify={handleNotification}
        />
      )}

      {/* Post-Onboarding Client Portal Hub */}
      {view === 'post-onboarding' && currentClient && (
        <div className="min-h-screen bg-slate-100 py-10">
          <PostOnboardingHub
            client={currentClient}
            onBackToAdmin={handleBackToAdmin}
          />
        </div>
      )}

      {/* Brand Customizer Modal */}
      {isBrandCustomizerOpen && (
        <BrandCustomizer
          currentTheme={brandTheme}
          onSelectTheme={updateBrandTheme}
          onClose={() => setIsBrandCustomizerOpen(false)}
        />
      )}

      {/* Workflow Builder Modal */}
      {isWorkflowBuilderOpen && (
        <WorkflowBuilder
          clientName={currentClient ? currentClient.name : 'All Workflows'}
          onClose={() => setIsWorkflowBuilderOpen(false)}
          onSaveSteps={handleSaveCustomSteps}
        />
      )}
    </main>
  );
}
