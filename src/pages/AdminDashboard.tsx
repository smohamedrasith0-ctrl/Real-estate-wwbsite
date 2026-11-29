import React, { useState, useEffect } from 'react';
import { Building, Users, MessageSquare, Settings as SettingsIcon, Shield, Plus, Trash2, Edit, CheckCircle, X, LogOut, Save, RefreshCw, Video } from 'lucide-react';
import { Property, Enquiry, Settings } from '../types';
import { formatINR } from '../components/PropertyCard';

interface AdminDashboardProps {
  token: string;
  onLogout: () => void;
  onDataRefresh: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ token, onLogout, onDataRefresh }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'properties' | 'enquiries' | 'settings'>('overview');
  const [stats, setStats] = useState<any>(null);
  const [properties, setProperties] = useState<Property[]>([]);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Property Modal State (Add/Edit)
  const [propertyModalOpen, setPropertyModalOpen] = useState(false);
  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [propForm, setPropForm] = useState({
    title: '',
    description: '',
    price: 25000000, // ₹2.5 Cr
    property_type: 'Buy' as 'Buy' | 'Rent',
    category: 'Villa' as any,
    location: 'Mumbai, Maharashtra',
    address: '',
    bedrooms: 4,
    bathrooms: 5,
    built_up_area: 5000,
    land_area: 8000,
    status: 'Active' as any,
    is_featured: false,
    images: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200',
    amenities: 'Infinity Pool, Private Garden, Security Gate',
    video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    agent_name: 'Vikramaditya Rao',
    agent_phone: '+91 98200 11223',
    agent_email: 'vikram@aurelia-estates.in',
  });

  // Settings Form State
  const [settingsForm, setSettingsForm] = useState<any>({});

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };

      const [statsRes, propsRes, enqRes, setRes] = await Promise.all([
        fetch('/api/admin/stats', { headers }),
        fetch('/api/properties', { headers }),
        fetch('/api/enquiries', { headers }),
        fetch('/api/settings', { headers }),
      ]);

      if (statsRes.ok) setStats(await statsRes.json());
      if (propsRes.ok) setProperties(await propsRes.json());
      if (enqRes.ok) setEnquiries(await enqRes.json());
      if (setRes.ok) {
        const sData = await setRes.json();
        setSettings(sData);
        setSettingsForm(sData);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleSaveProperty = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const payload = {
        ...propForm,
        images: propForm.images.split(',').map((s) => s.trim()).filter(Boolean),
        floor_plans: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800'],
        amenities: propForm.amenities.split(',').map((s) => s.trim()).filter(Boolean),
      };

      const url = editingProperty ? `/api/properties/${editingProperty.id}` : '/api/properties';
      const method = editingProperty ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('Failed to save property');

      setSuccessMsg(editingProperty ? 'Property updated successfully' : 'Property added successfully');
      setPropertyModalOpen(false);
      setEditingProperty(null);
      fetchDashboardData();
      onDataRefresh();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDeleteProperty = async (id: string) => {
    if (!window.confirm('Are you sure you want to delete this property?')) return;
    try {
      const res = await fetch(`/api/properties/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error('Failed to delete property');
      fetchDashboardData();
      onDataRefresh();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleUpdateEnquiryStatus = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error('Failed to update enquiry');
      fetchDashboardData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleDeleteEnquiry = async (id: string) => {
    if (!window.confirm('Delete this enquiry?')) return;
    try {
      await fetch(`/api/enquiries/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchDashboardData();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(settingsForm),
      });
      if (!res.ok) throw new Error('Failed to update settings');
      setSuccessMsg('Contact information updated successfully');
      fetchDashboardData();
      onDataRefresh();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err: any) {
      setError(err.message);
    }
  };

  const existingLocations = Array.from(new Set(properties.map(p => p.location)));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 bg-white text-stone-900">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-stone-50 border border-stone-200 rounded-2xl shadow-lg">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-white border-2 border-sky-400 flex items-center justify-center text-sky-600 shadow">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] text-sky-600 uppercase tracking-widest font-bold">Admin Control Board</span>
            <h1 className="font-serif text-2xl font-bold text-stone-900">Website Management Console</h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={fetchDashboardData}
            className="flex items-center gap-2 px-4 py-2.5 bg-white border border-stone-300 hover:border-sky-500 rounded-lg text-xs font-bold text-stone-800 shadow-sm"
          >
            <RefreshCw className="w-3.5 h-3.5 text-sky-500" />
            <span>Refresh</span>
          </button>
          <button
            onClick={onLogout}
            className="flex items-center gap-2 px-4 py-2.5 bg-red-50 border border-red-300 text-red-700 hover:bg-red-100 rounded-lg text-xs font-bold shadow-sm"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-800 rounded-xl flex items-center gap-3 font-semibold shadow-sm">
          <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-300 text-red-800 rounded-xl flex items-center gap-3 font-semibold shadow-sm">
          <X className="w-5 h-5 text-red-600 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Streamlined Tabs */}
      <div className="flex items-center gap-2 border-b border-stone-200 pb-4 overflow-x-auto">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shadow-sm ${
            activeTab === 'overview' ? 'bg-sky-500 text-white shadow' : 'bg-stone-100 border border-stone-200 text-stone-700 hover:text-sky-600'
          }`}
        >
          Dashboard Overview
        </button>
        <button
          onClick={() => setActiveTab('properties')}
          className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shadow-sm ${
            activeTab === 'properties' ? 'bg-sky-500 text-white shadow' : 'bg-stone-100 border border-stone-200 text-stone-700 hover:text-sky-600'
          }`}
        >
          Properties & Video Uploads ({properties.length})
        </button>
        <button
          onClick={() => setActiveTab('enquiries')}
          className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shadow-sm ${
            activeTab === 'enquiries' ? 'bg-sky-500 text-white shadow' : 'bg-stone-100 border border-stone-200 text-stone-700 hover:text-sky-600'
          }`}
        >
          Customer Enquiries ({enquiries.length})
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shadow-sm ${
            activeTab === 'settings' ? 'bg-sky-500 text-white shadow' : 'bg-stone-100 border border-stone-200 text-stone-700 hover:text-sky-600'
          }`}
        >
          Contact Information (Email, Mobile, Address, WhatsApp)
        </button>
      </div>

      {/* Tab 1: Overview */}
      {activeTab === 'overview' && stats && (
        <div className="space-y-8 animate-fadeIn">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 bg-stone-50 border border-stone-200 rounded-2xl space-y-2 shadow-lg">
              <span className="text-xs text-stone-600 uppercase tracking-wider font-bold">Total Properties</span>
              <span className="font-serif text-3xl font-bold text-sky-600 block">{stats.totalProperties}</span>
            </div>
            <div className="p-6 bg-stone-50 border border-stone-200 rounded-2xl space-y-2 shadow-lg">
              <span className="text-xs text-stone-600 uppercase tracking-wider font-bold">Active Listings</span>
              <span className="font-serif text-3xl font-bold text-emerald-600 block">{stats.activeListings}</span>
            </div>
            <div className="p-6 bg-stone-50 border border-stone-200 rounded-2xl space-y-2 shadow-lg">
              <span className="text-xs text-stone-600 uppercase tracking-wider font-bold">Sold / Rented</span>
              <span className="font-serif text-3xl font-bold text-blue-600 block">{stats.soldProperties + stats.rentedProperties}</span>
            </div>
            <div className="p-6 bg-stone-50 border border-stone-200 rounded-2xl space-y-2 shadow-lg">
              <span className="text-xs text-stone-600 uppercase tracking-wider font-bold">Total Enquiries</span>
              <span className="font-serif text-3xl font-bold text-amber-600 block">{stats.totalEnquiries} ({stats.newEnquiries} New)</span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Properties & Video Uploads */}
      {activeTab === 'properties' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-serif text-xl font-bold text-stone-900">Property & Video Management</h3>
              <p className="text-xs text-stone-500 font-light mt-0.5">Add properties, specify Indian locations, set INR pricing, and upload video tours.</p>
            </div>
            <button
              onClick={() => {
                setEditingProperty(null);
                setPropForm({
                  title: '',
                  description: '',
                  price: 25000000,
                  property_type: 'Buy',
                  category: 'Villa',
                  location: 'Mumbai, Maharashtra',
                  address: '',
                  bedrooms: 4,
                  bathrooms: 5,
                  built_up_area: 5000,
                  land_area: 8000,
                  status: 'Active',
                  is_featured: false,
                  images: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200',
                  amenities: 'Infinity Pool, Private Garden, Security Gate',
                  video_url: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
                  agent_name: 'Vikramaditya Rao',
                  agent_phone: '+91 98200 11223',
                  agent_email: 'vikram@aurelia-estates.in',
                });
                setPropertyModalOpen(true);
              }}
              className="flex items-center gap-2 px-5 py-2.5 bg-sky-500 hover:bg-sky-600 text-white font-bold rounded-lg text-xs uppercase tracking-wider shadow-lg"
            >
              <Plus className="w-4 h-4" />
              <span>Add Property & Video</span>
            </button>
          </div>

          <div className="bg-stone-50 border border-stone-200 rounded-2xl overflow-hidden shadow-lg overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-100 text-xs text-stone-700 uppercase tracking-wider font-bold">
                  <th className="p-4">Property</th>
                  <th className="p-4">Location / Site</th>
                  <th className="p-4">Price (INR)</th>
                  <th className="p-4">Video Tour</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 text-sm">
                {properties.map((p) => (
                  <tr key={p.id} className="hover:bg-stone-100/60 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                      <img src={p.images?.[0]} alt={p.title} className="w-12 h-12 object-cover rounded-lg shrink-0" />
                      <div>
                        <div className="font-serif font-bold text-stone-900">{p.title}</div>
                        <div className="text-xs text-stone-500">For {p.property_type} • {p.bedrooms} Beds</div>
                      </div>
                    </td>
                    <td className="p-4 text-stone-700 font-semibold">{p.location}</td>
                    <td className="p-4 font-serif font-bold text-sky-600">{formatINR(p.price, p.property_type)}</td>
                    <td className="p-4">
                      {p.video_url ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold bg-sky-100 text-sky-700">
                          <Video className="w-3.5 h-3.5" />
                          <span>Uploaded</span>
                        </span>
                      ) : (
                        <span className="text-xs text-stone-400 font-light">No Video</span>
                      )}
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => {
                          setEditingProperty(p);
                          setPropForm({
                            title: p.title,
                            description: p.description,
                            price: p.price,
                            property_type: p.property_type,
                            category: p.category,
                            location: p.location,
                            address: p.address,
                            bedrooms: p.bedrooms,
                            bathrooms: p.bathrooms,
                            built_up_area: p.built_up_area,
                            land_area: p.land_area,
                            status: p.status,
                            is_featured: p.is_featured,
                            images: p.images?.join(', '),
                            amenities: p.amenities?.join(', '),
                            video_url: p.video_url || '',
                            agent_name: p.agent_name,
                            agent_phone: p.agent_phone,
                            agent_email: p.agent_email,
                          });
                          setPropertyModalOpen(true);
                        }}
                        className="p-2 rounded-lg bg-white border border-stone-300 hover:border-sky-500 text-stone-700 shadow-sm"
                        title="Edit Property"
                      >
                        <Edit className="w-4 h-4 text-sky-500" />
                      </button>
                      <button
                        onClick={() => handleDeleteProperty(p.id)}
                        className="p-2 rounded-lg bg-white border border-stone-300 hover:border-red-500 text-red-600 shadow-sm"
                        title="Delete Property"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 3: Enquiries Management */}
      {activeTab === 'enquiries' && (
        <div className="space-y-6 animate-fadeIn">
          <h3 className="font-serif text-xl font-bold text-stone-900">Customer Enquiries</h3>

          <div className="bg-stone-50 border border-stone-200 rounded-2xl overflow-hidden shadow-lg overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-stone-200 bg-stone-100 text-xs text-stone-700 uppercase tracking-wider font-bold">
                  <th className="p-4">Client</th>
                  <th className="p-4">Subject / Property</th>
                  <th className="p-4">Message</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 text-sm">
                {enquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-stone-100/60 transition-colors">
                    <td className="p-4">
                      <div className="font-bold text-stone-900">{enq.name}</div>
                      <div className="text-xs text-stone-600">{enq.email}</div>
                      <div className="text-xs text-stone-500">{enq.phone || 'No phone'}</div>
                    </td>
                    <td className="p-4">
                      <div className="text-stone-800 font-bold">{enq.subject}</div>
                      <div className="text-xs text-sky-600 font-semibold">{enq.property_title || 'General Enquiry'}</div>
                    </td>
                    <td className="p-4 text-xs text-stone-700 max-w-xs truncate">{enq.message}</td>
                    <td className="p-4">
                      <select
                        value={enq.status}
                        onChange={(e) => handleUpdateEnquiryStatus(enq.id, e.target.value)}
                        className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg text-xs font-bold text-stone-800 focus:outline-none focus:border-sky-500 shadow-sm"
                      >
                        <option value="New">New</option>
                        <option value="Contacted">Contacted</option>
                        <option value="Interested">Interested</option>
                        <option value="Closed">Closed</option>
                      </select>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => handleDeleteEnquiry(enq.id)}
                        className="p-2 rounded-lg bg-white border border-stone-300 hover:border-red-500 text-red-600 shadow-sm"
                        title="Delete Enquiry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 4: Contact Information & Support Settings */}
      {activeTab === 'settings' && settings && (
        <div className="space-y-12 animate-fadeIn max-w-3xl">
          <form onSubmit={handleSaveSettings} className="p-8 bg-stone-50 border border-stone-200 rounded-2xl space-y-6 shadow-lg">
            <h3 className="font-serif text-xl font-bold border-b border-stone-200 pb-4 text-stone-900">
              Website Name, Statistics, Email ID, Mobile Number, Address & Social Media
            </h3>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Website / Company Name</label>
              <input
                type="text"
                value={settingsForm.company_name || ''}
                onChange={(e) => setSettingsForm({ ...settingsForm, company_name: e.target.value })}
                className="w-full px-4 py-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                placeholder="Aurelia Residences & Estates"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-stone-200">
              <div>
                <label className="block text-[10px] font-bold text-stone-700 uppercase tracking-wider mb-1">Stat: Volume Sold</label>
                <input
                  type="text"
                  value={settingsForm.stat_volume || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, stat_volume: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                  placeholder="₹2,500 Cr+"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-stone-700 uppercase tracking-wider mb-1">Stat: Estates</label>
                <input
                  type="text"
                  value={settingsForm.stat_estates || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, stat_estates: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                  placeholder="1,450+"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-stone-700 uppercase tracking-wider mb-1">Stat: Satisfaction</label>
                <input
                  type="text"
                  value={settingsForm.stat_satisfaction || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, stat_satisfaction: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                  placeholder="99.4%"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-stone-700 uppercase tracking-wider mb-1">Stat: Years</label>
                <input
                  type="text"
                  value={settingsForm.stat_years || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, stat_years: e.target.value })}
                  className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                  placeholder="15+"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-stone-200">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Mobile Number</label>
                <input
                  type="text"
                  value={settingsForm.phone || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, phone: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                  placeholder="+91 98765 43210"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">WhatsApp Support Number</label>
                <input
                  type="text"
                  value={settingsForm.whatsapp || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, whatsapp: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                  placeholder="+919876543210"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Email ID</label>
                <input
                  type="email"
                  value={settingsForm.email || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, email: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                  placeholder="concierge@aurelia-estates.in"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Office Address</label>
                <input
                  type="text"
                  value={settingsForm.address || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, address: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-stone-200">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Instagram URL</label>
                <input
                  type="text"
                  value={settingsForm.instagram || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, instagram: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                  placeholder="https://instagram.com/..."
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Facebook URL</label>
                <input
                  type="text"
                  value={settingsForm.facebook || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, facebook: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                  placeholder="https://facebook.com/..."
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Twitter / X URL</label>
                <input
                  type="text"
                  value={settingsForm.twitter || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, twitter: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                  placeholder="https://twitter.com/..."
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">LinkedIn URL</label>
                <input
                  type="text"
                  value={settingsForm.linkedin || ''}
                  onChange={(e) => setSettingsForm({ ...settingsForm, linkedin: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                  placeholder="https://linkedin.com/..."
                />
              </div>
            </div>

            <button
              type="submit"
              className="px-6 py-3 bg-sky-500 text-white font-bold rounded-lg text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg"
            >
              <Save className="w-4 h-4" />
              <span>Save Website Settings</span>
            </button>
          </form>
        </div>
      )}

      {/* Property Add/Edit Modal */}
      {propertyModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-white border border-stone-200 rounded-2xl shadow-2xl p-6 text-stone-900 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-stone-200 mb-6">
              <h3 className="font-serif text-xl font-bold">{editingProperty ? 'Edit Property & Video' : 'Add Property, Location & Video'}</h3>
              <button onClick={() => setPropertyModalOpen(false)} className="p-2 rounded-full bg-stone-100 border border-stone-200">
                <X className="w-5 h-5 text-stone-500" />
              </button>
            </div>

            <form onSubmit={handleSaveProperty} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Property Title *</label>
                <input
                  type="text"
                  required
                  value={propForm.title}
                  onChange={(e) => setPropForm({ ...propForm, title: e.target.value })}
                  className="w-full px-4 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Transaction Type</label>
                  <select
                    value={propForm.property_type}
                    onChange={(e) => setPropForm({ ...propForm, property_type: e.target.value as any })}
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                  >
                    <option value="Buy">Buy</option>
                    <option value="Rent">Rent</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Category</label>
                  <select
                    value={propForm.category}
                    onChange={(e) => setPropForm({ ...propForm, category: e.target.value as any })}
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                  >
                    <option value="Villa">Villa</option>
                    <option value="Apartment">Apartment</option>
                    <option value="Independent House">Independent House</option>
                    <option value="Plot">Plot</option>
                    <option value="Office">Office</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Price in INR (₹) *</label>
                  <input
                    type="number"
                    required
                    value={propForm.price}
                    onChange={(e) => setPropForm({ ...propForm, price: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                    placeholder="e.g. 25000000 for ₹2.5 Cr"
                  />
                  <p className="text-[10px] text-sky-600 mt-1">Formatted: {formatINR(propForm.price, propForm.property_type)}</p>
                </div>
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Site Location / City *</label>
                  <input
                    type="text"
                    required
                    list="location-suggestions"
                    value={propForm.location}
                    onChange={(e) => setPropForm({ ...propForm, location: e.target.value })}
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                    placeholder="e.g. Mumbai, Bangalore, Goa"
                  />
                  <datalist id="location-suggestions">
                    {existingLocations.map((loc, idx) => (
                      <option key={idx} value={loc} />
                    ))}
                    <option value="Mumbai, Maharashtra" />
                    <option value="Bangalore, Karnataka" />
                    <option value="New Delhi, Delhi NCR" />
                    <option value="Hyderabad, Telangana" />
                    <option value="Goa" />
                    <option value="Pune, Maharashtra" />
                    <option value="Chennai, Tamil Nadu" />
                  </datalist>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Full Address *</label>
                <input
                  type="text"
                  required
                  value={propForm.address}
                  onChange={(e) => setPropForm({ ...propForm, address: e.target.value })}
                  className="w-full px-4 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[10px] font-bold text-stone-700 uppercase tracking-wider mb-1">Bedrooms</label>
                  <input
                    type="number"
                    value={propForm.bedrooms}
                    onChange={(e) => setPropForm({ ...propForm, bedrooms: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-stone-700 uppercase tracking-wider mb-1">Bathrooms</label>
                  <input
                    type="number"
                    value={propForm.bathrooms}
                    onChange={(e) => setPropForm({ ...propForm, bathrooms: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-stone-700 uppercase tracking-wider mb-1">Built sqft</label>
                  <input
                    type="number"
                    value={propForm.built_up_area}
                    onChange={(e) => setPropForm({ ...propForm, built_up_area: Number(e.target.value) })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Image URLs (comma separated)</label>
                <input
                  type="text"
                  value={propForm.images}
                  onChange={(e) => setPropForm({ ...propForm, images: e.target.value })}
                  className="w-full px-4 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Video Tour URL / Embed Link (YouTube or Video URL)</label>
                <input
                  type="text"
                  value={propForm.video_url}
                  onChange={(e) => setPropForm({ ...propForm, video_url: e.target.value })}
                  className="w-full px-4 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                  placeholder="https://www.youtube.com/embed/..."
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Amenities (comma separated)</label>
                <input
                  type="text"
                  value={propForm.amenities}
                  onChange={(e) => setPropForm({ ...propForm, amenities: e.target.value })}
                  className="w-full px-4 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Description *</label>
                <textarea
                  rows={4}
                  required
                  value={propForm.description}
                  onChange={(e) => setPropForm({ ...propForm, description: e.target.value })}
                  className="w-full px-4 py-2.5 bg-stone-50 border border-stone-300 rounded-lg text-stone-900 text-xs font-semibold"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="featured"
                  checked={propForm.is_featured}
                  onChange={(e) => setPropForm({ ...propForm, is_featured: e.target.checked })}
                  className="w-4 h-4 accent-sky-500"
                />
                <label htmlFor="featured" className="text-xs font-bold text-stone-800 uppercase tracking-wider">Mark as Featured Trophy Property</label>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setPropertyModalOpen(false)}
                  className="px-5 py-2.5 bg-stone-100 border border-stone-300 text-stone-700 font-bold rounded-lg text-xs uppercase"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-sky-500 text-white font-bold rounded-lg text-xs uppercase shadow"
                >
                  {editingProperty ? 'Save Changes' : 'Create Property'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
