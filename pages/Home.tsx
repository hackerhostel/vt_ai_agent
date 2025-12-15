import React from 'react';
import { MessageSquareText, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="h-full flex flex-col justify-center items-center py-12">
        <div className="text-center mb-16 space-y-4">
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight sm:text-5xl">
                VT Transport Agent
            </h1>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Your AI-powered Booking assistant. Book jobs and get company information instantly.
            </p>
        </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl w-full">
        {/* Text Card */}
        <div 
            onClick={() => navigate('/text-agent')}
            className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 overflow-hidden cursor-pointer h-96 flex flex-col"
        >
          <div className="h-40 bg-gradient-to-r from-blue-500 to-cyan-500 relative overflow-hidden">
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
            <MessageSquareText className="absolute bottom-4 left-4 text-white/90" size={40} />
          </div>
          <div className="p-8 flex-grow flex flex-col justify-between items-center text-center">
            <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Text Agent</h2>
                <p className="text-slate-500">Connect with customers via instant messaging for quick bookings and queries.</p>
            </div>
            <button className="mt-6 w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md group-hover:shadow-lg">
              Start Chat
            </button>
          </div>
        </div>

        {/* Voice Card */}
        <div 
            onClick={() => navigate('/voice-agent')}
            className="group relative bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-200 overflow-hidden cursor-pointer h-96 flex flex-col"
        >
          <div className="h-40 bg-gradient-to-r from-slate-800 to-slate-900 relative overflow-hidden">
             <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
             <Phone className="absolute bottom-4 left-4 text-white/90" size={40} />
          </div>
          <div className="p-8 flex-grow flex flex-col justify-between items-center text-center">
             <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Voice Agent</h2>
                <p className="text-slate-500">Handle voice calls and complex logistics planning with natural conversation.</p>
             </div>
            <button className="mt-6 w-full py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-md group-hover:shadow-lg">
              Start Call
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;