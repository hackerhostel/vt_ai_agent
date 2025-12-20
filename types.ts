export enum JobStatus {
  Open = 'Open',
  InTransit = 'In Transit',
  Delivered = 'Delivered',
  Delayed = 'Delayed',
  Issues = 'Issues'
}

export interface Job {
  id: string;
  clientName: string;
  contactNumber: string;
  originAddress: string;
  destinationAddress: string;
  date: string;
  time: string;
  instructions: string;
  driver: string;
  status: JobStatus;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface ToolCallArgs {
  clientName: string;
  contactNumber: string;
  originAddress: string;
  destinationAddress: string;
  date: string;
  time: string;
  instructions: string;
}

export interface CompanyInfo {
  name: string;
  services: string;
  pricing: string;
  serviceAreas: string;
  operatingHours: string;
  trucks: string;
}