import React from 'react';
import { useJobs } from '../contexts/JobsContext';
import { MoreVertical, MapPin, Phone } from 'lucide-react';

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

      {/* Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden mt-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-semibold whitespace-nowrap">Date</th>
                <th className="px-6 py-4 font-semibold whitespace-nowrap">Time</th>
                <th className="px-6 py-4 font-semibold">Client Name</th>
                <th className="px-6 py-4 font-semibold">Contact</th>
                <th className="px-6 py-4 font-semibold">Origin Address</th>
                <th className="px-6 py-4 font-semibold">Destination Address</th>
                <th className="px-6 py-4 font-semibold">Instructions</th>
                <th className="px-6 py-4"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {jobs.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-slate-500">
                    No bookings found. Start a conversation with the Agent to book a job.
                  </td>
                </tr>
              ) : (
                jobs.map((job) => (
                  <tr key={job.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-900">{job.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-slate-500">{job.time}</td>
                    <td className="px-6 py-4 font-medium text-slate-900">{job.clientName}</td>
                    <td className="px-6 py-4 text-slate-600 whitespace-nowrap">
                        <div className="flex items-center gap-1">
                            <Phone size={14} className="text-slate-400" />
                            {job.contactNumber}
                        </div>
                    </td>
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
                    <td className="px-6 py-4 text-right">
                      <button className="text-slate-400 hover:text-slate-600">
                        <MoreVertical size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-between">
            <span className="text-sm text-slate-500">
                {jobs.length > 0 ? `Showing 1 to ${jobs.length} of ${jobs.length} results` : '0 results'}
            </span>
            {jobs.length > 0 && (
                <div className="flex gap-1">
                    <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 text-slate-600 text-sm">‹</button>
                    <button className="px-3 py-1 bg-blue-600 text-white rounded text-sm">1</button>
                    <button className="px-3 py-1 border border-slate-200 rounded hover:bg-slate-50 text-slate-600 text-sm">›</button>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default Bookings;