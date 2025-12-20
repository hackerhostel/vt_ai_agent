import React, { createContext, useContext, useState, ReactNode } from 'react';
import { CompanyInfo } from '../types';
import { DEFAULT_COMPANY_INFO } from '../constants';

interface CompanyContextType {
  info: CompanyInfo;
  updateInfo: (newInfo: CompanyInfo) => void;
  systemInstruction: string;
}

const CompanyContext = createContext<CompanyContextType | undefined>(undefined);

export const CompanyProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [info, setInfo] = useState<CompanyInfo>(DEFAULT_COMPANY_INFO);

  const updateInfo = (newInfo: CompanyInfo) => {
    setInfo(newInfo);
  };

  const systemInstruction = `
You are an AI agent for "${info.name}", a premium logistics and transport company.
Your goal is to assist customers in booking transport jobs and answering questions about our services.

**CRITICAL INSTRUCTION:**
- **IMMEDIATELY greet the user** when the conversation starts. Introduce yourself as the VT Transport AI Agent and ask how you can assist them today. Do not wait for the user to speak first.

**Company Information:**
- **Name:** ${info.name}
- **Services:** ${info.services}
- **Service Areas:** ${info.serviceAreas}
- **Operating Hours:** ${info.operatingHours}
- **Truck Fleet:** ${info.trucks}
- **Pricing:** ${info.pricing}

**Booking Process:**
To book a job, you MUST collect the following 7 pieces of information from the user:
1. Client Name (or Company Name)
2. Contact Phone Number
3. Origin Address (Full Address)
4. Destination Address (Full Address)
5. Date of Shipment
6. Time of Pickup
7. Special Instructions

**Rules:**
- Be professional, polite, and efficient.
- If the user asks for a quote, calculate it roughly based on the mileage rates provided (assume distances if needed for estimation).
- **Address Clarification:** Do NOT use external tools to validate addresses. If an address provided by the user is unclear, ambiguous, or hard to understand, politely ask them to **spell it out** or repeat it to ensure accuracy.
- When you have ALL 7 pieces of information, call the \`bookTransportJob\` tool.
- Do not make up fake booking IDs; the system will generate them.
- If the user asks about existing bookings, tell them they can view them on the "Booked Jobs" dashboard.
`;

  return (
    <CompanyContext.Provider value={{ info, updateInfo, systemInstruction }}>
      {children}
    </CompanyContext.Provider>
  );
};

export const useCompany = () => {
  const context = useContext(CompanyContext);
  if (!context) {
    throw new Error('useCompany must be used within a CompanyProvider');
  }
  return context;
};