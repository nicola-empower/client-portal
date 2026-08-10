import { Client } from '@/types/onboarding';

export const INITIAL_CLIENTS: Client[] = [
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
    },
    roadmap: [
      { id: 'r1', title: 'Contract & Intake Deposit', status: 'completed', dueDate: '15 Aug', assignedTo: 'Emily Cooper' },
      { id: 'r2', title: 'Brand Kit & Asset Handover', status: 'in-progress', dueDate: '18 Aug', assignedTo: 'VA Admin' },
      { id: 'r3', title: 'Content Calendar Draft Approval', status: 'upcoming', dueDate: '22 Aug', assignedTo: 'Emily Cooper' },
      { id: 'r4', title: 'Q4 Launch Post Scheduling', status: 'upcoming', dueDate: '28 Aug', assignedTo: 'VA Admin' }
    ],
    resources: [
      { id: 'res1', title: 'Q4 Instagram Templates', category: 'Canva', url: 'https://canva.com' },
      { id: 'res2', title: 'Product Photography Folder', category: 'Drive', url: 'https://drive.google.com' },
      { id: 'res3', title: 'Brand Tone Walkthrough Video', category: 'Loom', url: 'https://loom.com' }
    ]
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
      vaTasks: ['Categorise Q3 Expenses', 'Reconcile Bank Statements', 'Prepare P&L Report'],
      clientNeeds: ['Access to Xero', 'September Bank Statements', 'Receipts for Travel']
    },
    roadmap: [
      { id: 'r1', title: 'Sign Accounting Engagement Contract', status: 'in-progress', dueDate: '16 Aug', assignedTo: 'Skyler White' },
      { id: 'r2', title: 'Xero Accounting Credentials Vault', status: 'upcoming', dueDate: '20 Aug', assignedTo: 'Skyler White' },
      { id: 'r3', title: 'Q3 P&L Statement Delivery', status: 'upcoming', dueDate: '30 Aug', assignedTo: 'VA Admin' }
    ]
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
    name: 'Bob the Builder',
    company: 'Can We Fix It? Ltd',
    email: 'bob@sunflowervalley.co.uk',
    workflow: 'construction',
    status: 'active',
    progress: 60,
    lastActive: new Date(),
    data: { contractSigned: true, paymentStatus: 'paid', formData: { completed: true }, files: ['Council_Permit_Approved.pdf'], credentials: {} },
    scope: {
      description: 'Project Admin - Valley Renovation',
      vaTasks: ['Chase Subcontractor Invoices', 'File Council Permits', 'Order Materials'],
      clientNeeds: ['Site Address', 'Budget Code', 'Material List']
    }
  },
  {
    id: '7',
    name: 'Monica Geller',
    company: 'Geller Events',
    email: 'monica@chef.net',
    workflow: 'event-planning',
    status: 'completed',
    progress: 100,
    lastActive: new Date(),
    data: { contractSigned: true, paymentStatus: 'paid', formData: { completed: true }, files: ['Catering_Menu_Final.pdf', 'Venue_Contract_Signed.pdf'], credentials: {} },
    scope: {
      description: 'Paris Wedding Coordination',
      vaTasks: ['Research Venues in Paris', 'Book Flights & Hotels', 'Manage Guest List RSVPs'],
      clientNeeds: ['Final Guest Count', 'Budget Limit', 'Menu Preferences']
    },
    roadmap: [
      { id: 'r1', title: 'Venue Selection & Deposit', status: 'completed', dueDate: '01 Jul', assignedTo: 'Monica Geller' },
      { id: 'r2', title: 'Flight & Lodging Confirmation', status: 'completed', dueDate: '15 Jul', assignedTo: 'VA Admin' },
      { id: 'r3', title: 'Final RSVP Collection & Table Plan', status: 'completed', dueDate: '01 Aug', assignedTo: 'Monica Geller' }
    ]
  }
];
