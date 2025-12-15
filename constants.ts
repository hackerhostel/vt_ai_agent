import { CompanyInfo } from './types';

export const DEFAULT_COMPANY_INFO: CompanyInfo = {
  name: "VT Transport",
  services: "Nationwide freight transport, expedited shipping, refrigerated cargo, and last-mile delivery.",
  pricing: "Standard: $2.50 per mile. Expedited: $4.00 per mile. Refrigerated: $3.50 per mile. Minimum charge: $450.",
  serviceAreas: "Entire contiguous United States. Major hubs in NYC, LA, Chicago, Miami, and Seattle.",
  operatingHours: "24/7 customer support.",
  trucks: "Modern fleet including Volvo VNL 860s, Freightliner Cascadias, 53' Dry Vans, and Refrigerated Trailers (Reefers)."
};

export const MOCK_JOBS = [
  {
    id: '#VT-2023-889',
    clientName: 'Acme Corp',
    originAddress: '123 Industrial Way, Bronx, NY',
    destinationAddress: '456 Harbor Drive, Boston, MA',
    date: 'Oct 24, 2023',
    time: '08:00 AM',
    instructions: 'Handle with care, fragile glass.',
    driver: 'Michael S.',
    status: 'In Transit',
  },
  {
    id: '#VT-2023-890',
    clientName: 'TechSolutions Inc',
    originAddress: '789 Silicon Ave, San Francisco, CA',
    destinationAddress: '321 Innovation Blvd, Los Angeles, CA',
    date: 'Oct 23, 2023',
    time: '02:00 PM',
    instructions: 'Call upon arrival at gate.',
    driver: 'Sarah J.',
    status: 'Delivered',
  },
  {
    id: '#VT-2023-891',
    clientName: 'Retail Giants',
    originAddress: '555 Market St, Chicago, IL',
    destinationAddress: '999 Auto Park, Detroit, MI',
    date: 'Oct 25, 2023',
    time: '09:30 AM',
    instructions: 'Standard loading dock delivery.',
    driver: 'Unassigned',
    status: 'Open',
  },
  {
    id: '#VT-2023-892',
    clientName: 'Fresh Foods Ltd',
    originAddress: '222 Citrus Ln, Miami, FL',
    destinationAddress: '777 Theme Park Way, Orlando, FL',
    date: 'Oct 24, 2023',
    time: '05:00 AM',
    instructions: 'Keep refrigerated at 34F.',
    driver: 'David B.',
    status: 'Delayed',
  },
  {
    id: '#VT-2023-893',
    clientName: 'Global Imports',
    originAddress: '101 Pike Place, Seattle, WA',
    destinationAddress: '202 River Rd, Portland, OR',
    date: 'Oct 26, 2023',
    time: '11:00 AM',
    instructions: 'Forklift required at destination.',
    driver: 'Emily R.',
    status: 'In Transit',
  },
];