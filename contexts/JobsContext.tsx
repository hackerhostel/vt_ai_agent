import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Job, JobStatus } from '../types';
import { MOCK_JOBS } from '../constants';

interface JobsContextType {
  jobs: Job[];
  addJob: (job: Omit<Job, 'id' | 'status' | 'driver'>) => string;
}

const JobsContext = createContext<JobsContextType | undefined>(undefined);

export const JobsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Fix type mismatch by mapping string status to Enum if needed, or just casting for mock data
  const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS as unknown as Job[]);

  const addJob = (newJobData: Omit<Job, 'id' | 'status' | 'driver'>) => {
    const newId = `#VT-2024-${Math.floor(1000 + Math.random() * 9000)}`;
    const newJob: Job = {
      ...newJobData,
      id: newId,
      status: JobStatus.Open,
      driver: 'Unassigned',
    };
    setJobs((prev) => [newJob, ...prev]);
    return newId;
  };

  return (
    <JobsContext.Provider value={{ jobs, addJob }}>
      {children}
    </JobsContext.Provider>
  );
};

export const useJobs = () => {
  const context = useContext(JobsContext);
  if (!context) {
    throw new Error('useJobs must be used within a JobsProvider');
  }
  return context;
};