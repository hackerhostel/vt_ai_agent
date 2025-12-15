import { FunctionDeclaration, Type } from '@google/genai';

export const bookTransportJobTool: FunctionDeclaration = {
  name: 'bookTransportJob',
  description: 'Book a new transport logistics job when all details are gathered.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      clientName: {
        type: Type.STRING,
        description: 'Name of the client or company booking the transport.',
      },
      originAddress: {
        type: Type.STRING,
        description: 'Full address where the shipment starts (Origin).',
      },
      destinationAddress: {
        type: Type.STRING,
        description: 'Full address where the shipment ends (Destination).',
      },
      date: {
        type: Type.STRING,
        description: 'Date of the shipment.',
      },
      time: {
        type: Type.STRING,
        description: 'Time of pickup (e.g., 10:00 AM).',
      },
      instructions: {
        type: Type.STRING,
        description: 'Special instructions for the driver or handling.',
      },
    },
    required: ['clientName', 'originAddress', 'destinationAddress', 'date', 'time', 'instructions'],
  },
};

export const validateAddressTool: FunctionDeclaration = {
  name: 'validateAddress',
  description: 'Validate an address using Google Maps API to ensure it exists and get the formatted address.',
  parameters: {
    type: Type.OBJECT,
    properties: {
      address: {
        type: Type.STRING,
        description: 'The address to validate.',
      },
    },
    required: ['address'],
  },
};