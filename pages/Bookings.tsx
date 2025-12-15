import React from 'react';
import { useJobs } from '../contexts/JobsContext';
import { Search, MoreVertical, MapPin } from 'lucide-react';
import { JobStatus } from '../types';

const StatusBadge: React.FC<{ status: JobStatus }> = ({ status }) => {
  const styles = {
    [JobStatus.InTransit]: 'bg-blue-100 text-blue-700',
    [JobStatus.Delivered]: 'bg-emerald-100 text-emerald-700',
    [JobStatus.Open]: 'bg-purple-100 text-purple-700',
    [JobStatus.Delayed]: 'bg-rose-100 text-rose-700',
    [JobStatus.Issues]: 'bg-rose-100 text-rose-700',
  };

  return (
    <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${styles[status]}`}>
      <span className={`inline-block w-1.5 h-1.5 rounded-full mr-1.5 mb-0.5 ${status === JobStatus.InTransit ? 'bg-blue-500' : status === JobStatus.Delivered ? 'bg-emerald-500' : status === JobStatus.Open ? 'bg-purple-500' : 'bg-rose-500'}`}></span>
      {status}
    </span>
  );
};

const Bookings: React.FC = () => {
  const { jobs } = useJobs();

  return (
    <div className="space-y-6">
      <div>
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-2">
          <span>Home</span> / <span className="text-slate-900 font-medium">Bookings</span>
        </div>
        <h1 className="text-3xl font-bold text-slate-900">Booked Jobs</h1>
        <p className="text-slate-500 mt-1">Manage and track all transport logistics operations.</p>
      </div>

      {/* Filters & Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
        <div className="relative flex-grow max-w-md w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search Job ID, Client, or Location" 
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold whitespace-nowrap">Date</th>
                <th className="px-6 py-4 font-semibold whitespace-nowrap">Time</th>
                <th className="px-6 py-4 font-semibold">Client Name</th>
                <th className="px-6 py-4 font-semibold">Origin Address</th>
                <th className="px-6 py-4 font-semibold">Destination Address</th>
                <th className="px-6 py-4 font-semibold">Instructions</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {jobs.map((job) => (
                <tr key={job.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-900">{job.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-slate-500">{job.time}</td>
                  <td className="px-6 py-4 font-medium text-slate-900">{job.clientName}</td>
                  <td className="px-6 py-4 text-slate-600 max-w-xs truncate" title={job.originAddress}>
                    <div className="flex items-start gap-1">
                        <MapPin size={14} className="text-blue-500 mt-0.5 flex-shrink-0" />
                        {job.originAddress}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600 max-w-xs truncate" title={job.destinationAddress}>
                    <div className="flex items-start gap-1">
                        <MapPin size={14} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                        {job.destinationAddress}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-500 italic max-w-xs truncate" title={job.instructions}>
                    "{job.instructions}"
                  </td>
                  <td className="px-6 py-4">
                    <StatusBadge status={job.status} />
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-slate-400 hover:text-slate-600">
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination (Static for UI) */}
        <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between">
            <span className="text-sm text-slate-500">Showing 1 to {jobs.length} of {140 + jobs.length} results</span>
            <div className="flex gap-1">
                <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 text-slate-600 text-sm">‹</button>
                <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm">1</button>
                <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 text-slate-600 text-sm">2</button>
                <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 text-slate-600 text-sm">3</button>
                <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 text-slate-600 text-sm">...</button>
                <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 text-slate-600 text-sm">›</button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Bookings;