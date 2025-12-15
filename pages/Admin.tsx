import React, { useState } from 'react';
import { useCompany } from '../contexts/CompanyContext';
import { Save, Building } from 'lucide-react';

const Admin: React.FC = () => {
  const { info, updateInfo } = useCompany();
  // Local state to handle form inputs before saving
  const [formData, setFormData] = useState(info);
  const [saved, setSaved] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setSaved(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateInfo(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-purple-100 text-purple-600 rounded-xl">
            <Building size={32} />
        </div>
        <div>
            <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
            <p className="text-slate-500 mt-1">Update company knowledge for the AI agent.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Company Name</label>
                <input 
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-shadow"
                />
            </div>
            <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Operating Hours</label>
                <input 
                    name="operatingHours"
                    value={formData.operatingHours}
                    onChange={handleChange}
                    className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-shadow"
                />
            </div>
        </div>

        <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Services</label>
            <textarea 
                name="services"
                value={formData.services}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-shadow"
            />
        </div>

        <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Service Areas</label>
            <textarea 
                name="serviceAreas"
                value={formData.serviceAreas}
                onChange={handleChange}
                rows={2}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-shadow"
            />
        </div>

         <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Truck Fleet</label>
             <textarea 
                name="trucks"
                value={formData.trucks}
                onChange={handleChange}
                rows={2}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-shadow"
                placeholder="Describe your trucks (e.g., 53' Dry Vans, Reefers)"
            />
        </div>

        <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700">Pricing Policy</label>
            <textarea 
                name="pricing"
                value={formData.pricing}
                onChange={handleChange}
                rows={3}
                className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-shadow"
            />
        </div>

        <div className="pt-4 flex items-center justify-between border-t border-slate-100 mt-4">
            <div className="text-emerald-600 text-sm font-medium h-6">
                {saved && <span className="flex items-center gap-1">✓ Changes saved successfully! AI Agents updated.</span>}
            </div>
            <button type="submit" className="flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium shadow-md">
                <Save size={18} /> Save Changes
            </button>
        </div>
      </form>
    </div>
  );
};

export default Admin;