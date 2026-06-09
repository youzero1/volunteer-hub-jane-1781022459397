import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import {
  LayoutDashboard,
  PlusCircle,
  ListChecks,
  User,
  MapPin,
  Calendar,
  Send,
  CheckCircle,
  Clock,
  AlertCircle,
} from 'lucide-react';
import type { AuthState, HelpCategory } from '@/types';
import { useRequests } from '@/hooks/useRequests';
import StatusBadge from '@/components/StatusBadge';
import CategoryBadge from '@/components/CategoryBadge';

type DashboardPageProps = {
  authState: AuthState;
};

const CATEGORIES: HelpCategory[] = ['Food', 'Shelter', 'Medical', 'Financial'];

export default function DashboardPage({ authState }: DashboardPageProps) {
  if (!authState.isLoggedIn || !authState.volunteer) {
    return <Navigate to="/login" replace />;
  }

  const volunteer = authState.volunteer;
  const { requests, submitRequest } = useRequests(volunteer.id);

  const [activeTab, setActiveTab] = useState<'overview' | 'submit' | 'requests'>('overview');
  const [formData, setFormData] = useState({
    needyPersonName: '',
    category: 'Food' as HelpCategory,
    location: '',
    description: '',
  });
  const [formError, setFormError] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  function handleFormChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmitRequest(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFormError('');
    setFormSuccess(false);

    if (!formData.needyPersonName.trim() || !formData.location.trim() || !formData.description.trim()) {
      setFormError('Please fill in all required fields.');
      return;
    }

    submitRequest({
      needyPersonName: formData.needyPersonName.trim(),
      category: formData.category,
      location: formData.location.trim(),
      description: formData.description.trim(),
    });

    setFormData({ needyPersonName: '', category: 'Food', location: '', description: '' });
    setFormSuccess(true);
    setTimeout(() => {
      setFormSuccess(false);
      setActiveTab('requests');
    }, 1800);
  }

  const stats = [
    { label: 'Total Submitted', value: requests.length, icon: ListChecks, color: 'bg-blue-50 text-blue-600' },
    { label: 'Pending', value: requests.filter((r) => r.status === 'Pending').length, icon: Clock, color: 'bg-yellow-50 text-yellow-600' },
    { label: 'Verified', value: requests.filter((r) => r.status === 'Verified').length, icon: AlertCircle, color: 'bg-blue-50 text-blue-600' },
    { label: 'Resolved', value: requests.filter((r) => r.status === 'Resolved').length, icon: CheckCircle, color: 'bg-green-50 text-green-600' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Dashboard Header */}
      <div className="bg-white border-b border-slate-200 px-4 py-5">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
              {volunteer.fullName[0]}
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800">Welcome, {volunteer.fullName.split(' ')[0]}! 👋</h1>
              <p className="text-slate-400 text-sm">{volunteer.email} · {volunteer.city}</p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Calendar className="w-4 h-4" />
            <span>Joined {new Date(volunteer.joinedAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6">
        {/* Tabs */}
        <div className="flex gap-1 bg-white rounded-xl border border-slate-200 p-1 mb-6 w-full sm:w-auto sm:inline-flex">
          {([
            { key: 'overview', label: 'Overview', icon: LayoutDashboard },
            { key: 'submit', label: 'Submit Request', icon: PlusCircle },
            { key: 'requests', label: 'My Requests', icon: ListChecks },
          ] as const).map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-1.5 px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex-1 sm:flex-none justify-center ${
                activeTab === tab.key
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="fade-in">
            {/* Stats Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm">
                  <div className={`w-10 h-10 rounded-lg ${stat.color} flex items-center justify-center mb-3`}>
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div className="text-2xl font-extrabold text-slate-800">{stat.value}</div>
                  <div className="text-slate-500 text-sm">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Volunteer Info Card */}
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 mb-6">
              <h3 className="font-bold text-slate-800 text-lg mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-blue-500" /> Your Volunteer Profile
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { label: 'Full Name', value: volunteer.fullName },
                  { label: 'Email', value: volunteer.email },
                  { label: 'Phone', value: volunteer.phone },
                  { label: 'City / Area', value: volunteer.city },
                ].map((item) => (
                  <div key={item.label} className="bg-slate-50 rounded-lg p-3">
                    <div className="text-xs text-slate-400 font-medium mb-0.5">{item.label}</div>
                    <div className="text-slate-800 font-semibold">{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick action */}
            <div className="bg-blue-600 rounded-xl p-6 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-lg mb-1">Know someone who needs help?</h3>
                <p className="text-blue-100 text-sm">Submit a help request and our team will coordinate support.</p>
              </div>
              <button
                onClick={() => setActiveTab('submit')}
                className="flex-shrink-0 flex items-center gap-2 bg-white text-blue-700 hover:bg-blue-50 font-bold px-5 py-2.5 rounded-lg transition-colors"
              >
                <PlusCircle className="w-4 h-4" /> Submit Request
              </button>
            </div>
          </div>
        )}

        {/* Submit Request Tab */}
        {activeTab === 'submit' && (
          <div className="fade-in max-w-2xl">
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 md:p-8">
              <h2 className="text-xl font-bold text-slate-800 mb-1 flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-blue-500" /> Submit a Help Request
              </h2>
              <p className="text-slate-500 text-sm mb-6">Report a person in need in your area. Our team will review and coordinate help.</p>

              {formSuccess && (
                <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-sm mb-5 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" /> Request submitted successfully! Redirecting…
                </div>
              )}

              {formError && (
                <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm mb-5">
                  {formError}
                </div>
              )}

              <form onSubmit={handleSubmitRequest} className="space-y-5">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Name / Description of the Person</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      name="needyPersonName"
                      value={formData.needyPersonName}
                      onChange={handleFormChange}
                      placeholder="e.g. Elderly woman near Main St."
                      className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 placeholder-slate-400"
                    />
                  </div>
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Category of Help Needed</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleFormChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 bg-white"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Specific Location / Area</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleFormChange}
                      placeholder="e.g. Corner of Elm & 5th, Downtown Chicago"
                      className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 placeholder-slate-400"
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1.5">Description of Situation</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleFormChange}
                    rows={4}
                    placeholder="Describe the person's situation, urgency, and what they need…"
                    className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-800 placeholder-slate-400 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl transition-colors text-base"
                >
                  <Send className="w-5 h-5" />
                  Submit Help Request
                </button>
              </form>
            </div>
          </div>
        )}

        {/* My Requests Tab */}
        {activeTab === 'requests' && (
          <div className="fade-in">
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                <h2 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                  <ListChecks className="w-5 h-5 text-blue-500" /> My Submitted Requests
                </h2>
                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-full">
                  {requests.length} total
                </span>
              </div>

              {requests.length === 0 ? (
                <div className="text-center py-16 px-4">
                  <ListChecks className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                  <p className="text-slate-500 font-medium">No requests submitted yet.</p>
                  <p className="text-slate-400 text-sm mt-1">Use the "Submit Request" tab to report someone in need.</p>
                  <button
                    onClick={() => setActiveTab('submit')}
                    className="mt-4 inline-flex items-center gap-1.5 bg-blue-600 text-white font-semibold px-5 py-2.5 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                  >
                    <PlusCircle className="w-4 h-4" /> Submit First Request
                  </button>
                </div>
              ) : (
                <>
                  {/* Desktop Table */}
                  <div className="hidden md:block overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-50 text-slate-500 text-xs font-semibold uppercase tracking-wide">
                          <th className="px-6 py-3 text-left">Person / Description</th>
                          <th className="px-6 py-3 text-left">Category</th>
                          <th className="px-6 py-3 text-left">Location</th>
                          <th className="px-6 py-3 text-left">Status</th>
                          <th className="px-6 py-3 text-left">Submitted</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {requests.map((req) => (
                          <tr key={req.id} className="hover:bg-slate-50 transition-colors">
                            <td className="px-6 py-4">
                              <div className="font-semibold text-slate-800">{req.needyPersonName}</div>
                            </td>
                            <td className="px-6 py-4">
                              <CategoryBadge category={req.category} />
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-1 text-slate-500">
                                <MapPin className="w-3.5 h-3.5" />
                                <span className="max-w-[180px] truncate">{req.location}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <StatusBadge status={req.status} />
                            </td>
                            <td className="px-6 py-4 text-slate-400">
                              {new Date(req.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Cards */}
                  <div className="md:hidden divide-y divide-slate-100">
                    {requests.map((req) => (
                      <div key={req.id} className="px-4 py-4">
                        <div className="flex items-start justify-between mb-2">
                          <div className="font-semibold text-slate-800 text-base">{req.needyPersonName}</div>
                          <StatusBadge status={req.status} />
                        </div>
                        <div className="flex items-center gap-2 mb-2">
                          <CategoryBadge category={req.category} />
                        </div>
                        <div className="flex items-center gap-1 text-slate-500 text-sm mb-1">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{req.location}</span>
                        </div>
                        <p className="text-slate-400 text-xs">{req.description.substring(0, 100)}{req.description.length > 100 ? '…' : ''}</p>
                        <p className="text-slate-400 text-xs mt-1">
                          {new Date(req.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </p>
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
