"use client";

import React, { useState } from 'react';
import AdminDashboard from '@/components/admin/AdminDashboard';
import ClientDetailView from '@/components/admin/ClientDetailView';
import OnboardingContainer from '@/components/onboarding/OnboardingContainer';
import { Client, ClientData, Notification } from '@/types/onboarding';

// Mock initial data
const INITIAL_CLIENTS: Client[] = [
  {
    id: '1',
    name: 'Emily Cooper',
    company: 'Savoir Socials',
    email: 'emily@savoir.paris',
    workflow: 'social-media',
    status: 'active',
    progress: 25,
    lastActive: new Date(),
    data: { contractSigned: true, paymentStatus: 'pending', formData: {}, files: [], credentials: {} },
    scope: {
      description: 'Social Media Management for Q4 Product Launch',
      vaTasks: ['Create 15 Canva Templates', 'Schedule 1 month of posts', 'Engage with followers (1hr/day)'],
      clientNeeds: ['Brand Colours & Fonts', 'Product Photos', 'Approval on Content Calendar']
    }
  },
  {
    id: '2',
    name: 'Skyler White',
    company: 'A1A Car Wash',
    email: 'skyler@a1a.com',
    workflow: 'accounting',
    status: 'pending',
    progress: 0,
    lastActive: new Date(),
    data: { contractSigned: false, paymentStatus: 'pending', formData: {}, files: [], credentials: {} },
    scope: {
      description: 'Q3 Tax Preparation & Bookkeeping',
      vaTasks: ['Categorize Q3 Expenses', 'Reconcile Bank Statements', 'Prepare P&L Report'],
      clientNeeds: ['Access to Xero', 'September Bank Statements', 'Receipts for Travel']
    }
  },
  {
    id: '3',
    name: 'Annie Banks',
    company: 'Banks Photography',
    email: 'annie@banksphoto.com',
    workflow: 'photography',
    status: 'active',
    progress: 50,
    lastActive: new Date(),
    data: { contractSigned: true, paymentStatus: 'paid', formData: {}, files: ['Mood_Board_v1.pdf', 'Shot_List_Final.xlsx'], credentials: {} },
    scope: {
      description: 'Wedding Photography Client Onboarding',
      vaTasks: ['Send Welcome Packets', 'Collect Shot Lists', 'Confirm Venues'],
      clientNeeds: ['Client Contact Info', 'Wedding Date & Venue', 'Deposit Payment']
    }
  },
  {
    id: '4',
    name: 'Hercules',
    company: 'Zero to Hero Fitness',
    email: 'wonderboy@olympus.gr',
    workflow: 'fitness',
    status: 'pending',
    progress: 10,
    lastActive: new Date(),
    data: { contractSigned: true, paymentStatus: 'pending', formData: {}, files: [], credentials: {} },
    scope: {
      description: 'New Client Intake & Scheduling',
      vaTasks: ['Send Health Waivers', 'Schedule Initial Consults', 'Set up Nutrition Plan'],
      clientNeeds: ['Signed Waiver', 'Current Weight/Measurements', 'Availability for Calls']
    }
  },
  {
    id: '5',
    name: 'Aidan Shaw',
    company: 'Shaw Furniture',
    email: 'aidan@scout.ny',
    workflow: 'interior-design',
    status: 'active',
    progress: 75,
    lastActive: new Date(),
    data: { contractSigned: true, paymentStatus: 'paid', formData: { completed: true }, files: ['Floor_Plan_Living_Room.pdf', 'Fabric_Swatches.jpg', 'Vendor_List.xlsx'], credentials: {} },
    scope: {
      description: 'Design Project Coordination - Miller Residence',
      vaTasks: ['Order Samples', 'Coordinate Deliveries', 'Create Mood Boards'],
      clientNeeds: ['Room Dimensions', 'Budget Approval', 'Inspiration Photos']
    }
  },
  {
    id: '6',
    name: 'Chandler Bing',
    company: 'Transponster Mortgages',
    email: 'chandler@transponster.net',
    workflow: 'mortgage',
    status: 'pending',
    progress: 0,
    lastActive: new Date(),
    data: { contractSigned: false, paymentStatus: 'pending', formData: {}, files: [], credentials: {} },
    scope: {
      description: 'Mortgage Application Processing',
      vaTasks: ['Data Entry into CRM', 'Follow up on missing docs', 'Schedule Lender Calls'],
      clientNeeds: ['Payslips (Last 3 months)', 'ID Documents', 'Bank Statements']
    }
  },
  {
    id: '7',
    name: 'Rory Gilmore',
    company: 'Stars Hollow Publishing',
    email: 'rory@yalenews.edu',
    workflow: 'writing',
    status: 'active',
    progress: 40,
    lastActive: new Date(),
    data: { contractSigned: true, paymentStatus: 'paid', formData: {}, files: ['Chapter_1_Draft.docx'], credentials: {} },
    scope: {
      description: 'Ghostwriting - "The Life and Times"',
      vaTasks: ['Transcribe Interviews', 'Format Manuscript', 'Proofread Chapters 1-5'],
      clientNeeds: ['Audio Recordings', 'Rough Notes', 'Style Guide Preferences']
    }
  },
  {
    id: '8',
    name: 'Toby Flenderson',
    company: 'Flenderson HR',
    email: 'toby@dundermifflin.com',
    workflow: 'hr-consulting',
    status: 'pending',
    progress: 5,
    lastActive: new Date(),
    data: { contractSigned: true, paymentStatus: 'pending', formData: {}, files: [], credentials: {} },
    scope: {
      description: 'HR Policy Audit & SOP Creation',
      vaTasks: ['Review current handbook', 'Draft new Remote Work Policy', 'Format SOPs'],
      clientNeeds: ['Current Policy Docs', 'Org Chart', 'Meeting Availability']
    }
  },
  {
    id: '9',
    name: 'Bob the Builder',
    company: 'Can We Fix It? Ltd',
    email: 'bob@sunflowervalley.co.uk',
    workflow: 'construction',
    status: 'active',
    progress: 60,
    lastActive: new Date(),
    data: { contractSigned: true, paymentStatus: 'paid', formData: { completed: true }, files: ['Council_Permit_Approved.pdf', 'Subcontractor_Invoices_Oct.zip'], credentials: {} },
    scope: {
      description: 'Project Admin - Valley Renovation',
      vaTasks: ['Chase Subcontractor Invoices', 'File Council Permits', 'Order Materials'],
      clientNeeds: ['Site Address', 'Budget Code', 'Material List']
    }
  },
  {
    id: '10',
    name: 'Monica Geller',
    company: 'Geller Events',
    email: 'monica@chef.net',
    workflow: 'event-planning',
    status: 'completed',
    progress: 100,
    lastActive: new Date(),
    data: { contractSigned: true, paymentStatus: 'paid', formData: { completed: true }, files: ['Flight_Itinerary_Paris.pdf', 'Catering_Menu_Final.pdf', 'Guest_List_v3.xlsx', 'Venue_Contract_Signed.pdf'], credentials: {} },
    scope: {
      description: 'Paris Wedding Coordination',
      vaTasks: ['Research Venues in Paris', 'Book Flights & Hotels', 'Manage Guest List RSVPs'],
      clientNeeds: ['Final Guest Count', 'Budget Limit', 'Menu Preferences']
    }
  },
  {
    id: '11',
    name: 'Mike Ross',
    company: 'Pearson Specter',
    email: 'mike@pearson.com',
    workflow: 'event-planning',
    status: 'pending',
    progress: 0,
    lastActive: new Date(),
    data: { contractSigned: false, paymentStatus: 'pending', formData: {}, files: [], credentials: {} },
    scope: {
      description: 'Firm Retreat Planning',
      vaTasks: ['Research Resort Options', 'Coordinate Travel Logistics', 'Plan Team Activities'],
      clientNeeds: ['Dates', 'Number of Attendees', 'Activity Preferences']
    }
  },
  {
    id: '12',
    name: 'Vanessa Bloome',
    company: 'Bloome Florist',
    email: 'vanessa@bee.movie',
    workflow: 'social-media',
    status: 'active',
    progress: 25,
    lastActive: new Date(),
    data: { contractSigned: true, paymentStatus: 'pending', formData: {}, files: [], credentials: {} },
    scope: {
      description: 'Social Media Launch - Spring Collection',
      vaTasks: ['Create 15 Canva Templates', 'Schedule 1 month of posts', 'Research Hashtags'],
      clientNeeds: ['Product Photos', 'Brand Voice Guide', 'Login Details']
    }
  },
];

export default function Home() {
  const [view, setView] = useState<'admin' | 'admin-details' | 'client'>('admin');
  const [clients, setClients] = useState<Client[]>(INITIAL_CLIENTS);
  const [currentClient, setCurrentClient] = useState<Client | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      clientId: '1',
      message: 'Emily Cooper signed the Social Media Agreement.',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      read: false,
    },
  ]);

  // Force sync with INITIAL_CLIENTS to ensure new data structure (like 'scope') is loaded
  // This fixes the issue where HMR preserves old state without the new fields
  React.useEffect(() => {
    setClients(INITIAL_CLIENTS);
  }, []);

  const handleAddClient = (newClientData: Omit<Client, 'id' | 'status' | 'data' | 'progress' | 'lastActive'>) => {
    const newClient: Client = {
      ...newClientData,
      id: Math.random().toString(36).substr(2, 9),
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
    setClients([...clients, newClient]);
  };

  const handleUpdateClientData = (updatedData: ClientData) => {
    if (!currentClient) return;

    const updatedClient = { ...currentClient, data: updatedData, lastActive: new Date() };

    // Calculate progress (simple logic for demo)
    let progress = 0;
    if (updatedData.contractSigned) progress += 25;
    if (updatedData.paymentStatus === 'paid') progress += 25;
    if (Object.keys(updatedData.formData).length > 0) progress += 25;
    if (updatedData.files.length > 0 || Object.keys(updatedData.credentials).length > 0) progress += 25;

    updatedClient.progress = progress;
    if (progress === 100) updatedClient.status = 'completed';
    else if (progress > 0) updatedClient.status = 'active';

    setClients(clients.map(c => c.id === currentClient.id ? updatedClient : c));
    setCurrentClient(updatedClient);
  };

  const handleNotification = (message: string) => {
    if (!currentClient) return;
    const newNotification: Notification = {
      id: Math.random().toString(36).substr(2, 9),
      clientId: currentClient.id,
      message: `${currentClient.name} ${message} `,
      timestamp: new Date(),
      read: false,
    };
    setNotifications([newNotification, ...notifications]);
  };

  const handleViewPortal = (client: Client) => {
    setCurrentClient(client);
    setView('client');
  };

  const handleViewDetails = (client: Client) => {
    setCurrentClient(client);
    setView('admin-details');
  };

  const handleBackToAdmin = () => {
    setView('admin');
    setCurrentClient(null);
  };

  const handleUpdateClientScope = (clientId: string, newScope: any) => {
    setClients(clients.map(c => c.id === clientId ? { ...c, scope: newScope } : c));
    if (currentClient && currentClient.id === clientId) {
      setCurrentClient({ ...currentClient, scope: newScope });
    }
  };

  return (
    <main>
      {view === 'admin' && (
        <AdminDashboard
          clients={clients}
          onAddClient={handleAddClient}
          onViewPortal={handleViewPortal}
          onViewDetails={handleViewDetails}
          notifications={notifications}
        />
      )}

      {view === 'admin-details' && currentClient && (
        <ClientDetailView
          client={currentClient}
          onBack={handleBackToAdmin}
          onUpdateScope={handleUpdateClientScope}
        />
      )}

      {view === 'client' && currentClient && (
        <OnboardingContainer
          client={currentClient}
          onUpdate={handleUpdateClientData}
          onBackToAdmin={handleBackToAdmin}
          onNotify={handleNotification}
        />
      )}
    </main>
  );
}
