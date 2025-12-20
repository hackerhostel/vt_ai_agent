import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { Job, JobStatus } from '../types';
import { MOCK_JOBS } from '../constants';

interface JobsContextType {
  jobs: Job[];
  addJob: (job: Omit<Job, 'id' | 'status' | 'driver'>) => string;
}

const JobsContext = createContext<JobsContextType | undefined>(undefined);

export const JobsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize state from localStorage if available, otherwise use MOCK_JOBS
  const [jobs, setJobs] = useState<Job[]>(() => {
    try {
      const savedJobs = localStorage.getItem('vt_transport_jobs');
      return savedJobs ? JSON.parse(savedJobs) : (MOCK_JOBS as unknown as Job[]);
    } catch (error) {
      console.error('Error loading jobs from localStorage:', error);
      return MOCK_JOBS as unknown as Job[];
    }
  });

  // Save to localStorage whenever jobs change
  useEffect(() => {
    try {
      localStorage.setItem('vt_transport_jobs', JSON.stringify(jobs));
    } catch (error) {
      console.error('Error saving jobs to localStorage:', error);
    }
  }, [jobs]);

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