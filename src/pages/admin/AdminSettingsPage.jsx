import React, { useState } from 'react';
import {
  Globe,
  Phone,
  Share2,
  UserCheck,
  Save,
  UploadCloud,
  ShieldAlert,
} from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import BrandLogo from '../../components/common/BrandLogo';

const TABS = [
  { id: 'general', label: 'General & Branding', icon: Globe },
  { id: 'contact', label: 'Contact Info', icon: Phone },
  { id: 'social', label: 'Footer Social Icons', icon: Share2 },
  { id: 'admin', label: 'Admin Profile & Password', icon: UserCheck },
];

export default function AdminSettingsPage() {
  const { settings, updateSettings } = useOrders();
  const { adminUser, updateAdminProfile } = useAuth();
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState('general');
  const [form, setForm] = useState(() => JSON.parse(JSON.stringify(settings)));

  const [logoPreview, setLogoPreview] = useState(settings?.logoUrl || '');

  const [adminName, setAdminName] = useState(adminUser?.name || 'Siddharth Mehta');
  const [adminEmail, setAdminEmail] = useState(adminUser?.email || 'admin@educationalebook.in');
  const [newAdminPassword, setNewAdminPassword] = useState('');

  const handleSaveGeneral = (e) => {
    e.preventDefault();
    // Save strictly non-sensitive UI configuration
    updateSettings({
      siteName: form.siteName,
      tagline: form.tagline,
      currency: form.currency,
      maintenanceMode: form.maintenanceMode,
      logoUrl: logoPreview || '',
      supportEmail: form.supportEmail,
      supportPhone: form.supportPhone,
      officeAddress: form.officeAddress,
      socialLinks: form.socialLinks,
      socialVisibility: form.socialVisibility,
      paymentGateways: form.paymentGateways,
      cloudinaryDisplay: form.cloudinaryDisplay,
    });
    toast.success('Storefront settings saved successfully (demo configuration).');
  };

  const handleLogoFile = (file) => {
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      setLogoPreview(reader.result);
      toast.info('Logo preview staged.');
    };
    reader.readAsDataURL(file);
  };

  const handleSaveAdmin = (e) => {
    e.preventDefault();
    updateAdminProfile({ name: adminName, email: adminEmail });
    setNewAdminPassword('');
    toast.success('Admin profile & security settings updated (demo).');
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">Settings</h1>
        <p className="text-sm text-slate-500 mt-1">
          Configure store branding, contact channels, simulated payment integrations, and admin security.
        </p>
      </div>

      {/* Security Notice */}
      <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 flex items-start gap-3 text-xs text-amber-900">
        <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold">Frontend Demonstration Mode</p>
          <p className="mt-0.5 leading-relaxed">
            Gateway and Cloudinary configuration screens are UI demonstrations only. Actual API secrets and private keys are never stored in browser <code>localStorage</code>.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Settings Tab Nav */}
        <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-200 p-2 shadow-xs space-y-1">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs sm:text-sm font-bold transition-colors ${active
                  ? 'bg-indigoPro-600 text-white'
                  : 'text-slate-600 hover:bg-slate-50'
                  }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Settings Panel */}
        <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
          {activeTab === 'general' && (
            <form onSubmit={handleSaveGeneral} className="space-y-4">
              <h2 className="text-base font-extrabold text-slate-900">
                General Website Information &amp; Branding
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Website Name
                  </label>
                  <input
                    type="text"
                    value={form.siteName}
                    onChange={(e) => setForm({ ...form, siteName: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Currency</label>
                  <input
                    type="text"
                    value={form.currency}
                    onChange={(e) => setForm({ ...form, currency: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">Tagline</label>
                  <input
                    type="text"
                    value={form.tagline}
                    onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div className="pt-2">
                <label className="block text-xs font-bold text-slate-700 mb-2">
                  Website Logo &amp; Favicon Preview
                </label>
                <div className="flex flex-wrap items-center gap-4">
                  <BrandLogo
                    src={logoPreview || undefined}
                    className="w-14 h-14 rounded-full border border-slate-200 p-0.5 bg-white shadow-xs"
                  />
                  <label className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold cursor-pointer">
                    <UploadCloud className="w-4 h-4" />
                    Upload Logo / Favicon
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleLogoFile(e.target.files?.[0])}
                      className="hidden"
                    />
                  </label>
                  {logoPreview && (
                    <button
                      type="button"
                      onClick={() => setLogoPreview('')}
                      className="px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-semibold text-slate-600"
                    >
                      Reset to Default
                    </button>
                  )}
                </div>
              </div>


              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigoPro-600 hover:bg-indigoPro-700 text-white text-sm font-bold"
              >
                <Save className="w-4 h-4" />
                Save General Settings
              </button>
            </form>
          )}

          {activeTab === 'contact' && (
            <form onSubmit={handleSaveGeneral} className="space-y-4">
              <h2 className="text-base font-extrabold text-slate-900">
                Contact Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Support Email
                  </label>
                  <input
                    type="email"
                    value={form.supportEmail}
                    onChange={(e) => setForm({ ...form, supportEmail: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Support Phone
                  </label>
                  <input
                    type="text"
                    value={form.supportPhone}
                    onChange={(e) => setForm({ ...form, supportPhone: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Office Address
                  </label>
                  <input
                    type="text"
                    value={form.officeAddress}
                    onChange={(e) => setForm({ ...form, officeAddress: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigoPro-600 text-white text-sm font-bold"
              >
                <Save className="w-4 h-4" />
                Save Contact Info
              </button>
            </form>
          )}

          {activeTab === 'social' && (
            <form onSubmit={handleSaveGeneral} className="space-y-4">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  Manage Footer Social Media Icons
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Enable or hide each social icon in the website footer and update its link URL.
                </p>
              </div>
              <div className="space-y-3">
                {[
                  { key: 'youtube', label: 'YouTube' },
                  { key: 'facebook', label: 'Facebook' },
                  { key: 'instagram', label: 'Instagram' },
                  { key: 'twitter', label: 'X (Twitter)' },
                  { key: 'linkedin', label: 'LinkedIn' },
                ].map((net) => {
                  const isVisible = form.socialVisibility?.[net.key] !== false;
                  return (
                    <div
                      key={net.key}
                      className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-2.5"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-sm font-bold text-slate-900">{net.label}</span>
                        <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={isVisible}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                socialVisibility: {
                                  ...(form.socialVisibility || {}),
                                  [net.key]: e.target.checked,
                                },
                              })
                            }
                            className="accent-indigoPro-600 w-4 h-4"
                          />
                          Show in Footer
                        </label>
                      </div>
                      <input
                        type="url"
                        value={form.socialLinks?.[net.key] || ''}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            socialLinks: { ...form.socialLinks, [net.key]: e.target.value },
                          })
                        }
                        placeholder={`https://${net.key}.com/...`}
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-sm"
                      />
                    </div>
                  );
                })}
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigoPro-600 hover:bg-indigoPro-700 text-white text-sm font-bold"
              >
                <Save className="w-4 h-4" />
                Save Footer Social Icons
              </button>
            </form>
          )}

          {activeTab === 'admin' && (
            <form onSubmit={handleSaveAdmin} className="space-y-4">
              <h2 className="text-base font-extrabold text-slate-900">
                Admin Profile &amp; Password Management
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Admin Display Name
                  </label>
                  <input
                    type="text"
                    value={adminName}
                    onChange={(e) => setAdminName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Admin Email
                  </label>
                  <input
                    type="email"
                    value={adminEmail}
                    onChange={(e) => setAdminEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    New Admin Password (Demo UI)
                  </label>
                  <input
                    type="password"
                    value={newAdminPassword}
                    onChange={(e) => setNewAdminPassword(e.target.value)}
                    placeholder="Enter new password to simulate update"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigoPro-600 text-white text-sm font-bold"
              >
                <Save className="w-4 h-4" />
                Update Admin Profile
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
