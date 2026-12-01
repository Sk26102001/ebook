import React, { useState } from 'react';
import {
  Globe,
  Phone,
  CreditCard,
  Cloud,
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
  { id: 'contact', label: 'Contact & Socials', icon: Phone },
  { id: 'payments', label: 'Payment Gateways', icon: CreditCard },
  { id: 'cloudinary', label: 'Cloudinary Media UI', icon: Cloud },
  { id: 'admin', label: 'Admin Profile & Password', icon: UserCheck },
];

export default function AdminSettingsPage() {
  const { settings, updateSettings } = useOrders();
  const { adminUser, updateAdminProfile } = useAuth();
  const { toast } = useToast();

  const [activeTab, setActiveTab] = useState('general');
  const [form, setForm] = useState(() => JSON.parse(JSON.stringify(settings)));

  // Non-persisted demo-only display values for secret inputs (never saved to localStorage)
  const [demoRazorpayKeyMask, setDemoRazorpayKeyMask] = useState('rzp_test_demo_xxxxxxxx');
  const [demoCloudinaryApiMask, setDemoCloudinaryApiMask] = useState('demo_key_placeholder');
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

              <label className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer">
                <div>
                  <p className="text-xs font-bold text-slate-900">Maintenance Mode</p>
                  <p className="text-[11px] text-slate-500">
                    Temporarily display maintenance notice to visitors
                  </p>
                </div>
                <input
                  type="checkbox"
                  checked={Boolean(form.maintenanceMode)}
                  onChange={(e) => setForm({ ...form, maintenanceMode: e.target.checked })}
                  className="accent-indigoPro-600 w-4 h-4"
                />
              </label>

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
                Contact Information &amp; Social Media Links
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
                {['instagram', 'facebook', 'youtube', 'twitter', 'linkedin'].map((net) => (
                  <div key={net}>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 capitalize">
                      {net} URL
                    </label>
                    <input
                      type="url"
                      value={form.socialLinks?.[net] || ''}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          socialLinks: { ...form.socialLinks, [net]: e.target.value },
                        })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                    />
                  </div>
                ))}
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

          {activeTab === 'payments' && (
            <form onSubmit={handleSaveGeneral} className="space-y-4">
              <h2 className="text-base font-extrabold text-slate-900">
                Payment Gateway Configuration UI
              </h2>
              <div className="space-y-3">
                {[
                  { key: 'razorpayEnabled', label: 'Razorpay (UPI, Cards, NetBanking)' },
                  { key: 'stripeEnabled', label: 'Stripe Global Cards' },
                  { key: 'upiInstantEnabled', label: 'Direct UPI Intent Simulation' },
                ].map((gw) => (
                  <label
                    key={gw.key}
                    className="flex items-center justify-between p-4 rounded-xl border border-slate-200 cursor-pointer"
                  >
                    <span className="text-sm font-bold text-slate-800">{gw.label}</span>
                    <input
                      type="checkbox"
                      checked={Boolean(form.paymentGateways?.[gw.key])}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          paymentGateways: {
                            ...form.paymentGateways,
                            [gw.key]: e.target.checked,
                          },
                        })
                      }
                      className="accent-indigoPro-600 w-4 h-4"
                    />
                  </label>
                ))}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Demo Public Key Placeholder (Not Persisted)
                </label>
                <input
                  type="text"
                  value={demoRazorpayKeyMask}
                  onChange={(e) => setDemoRazorpayKeyMask(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm font-mono bg-slate-50"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigoPro-600 text-white text-sm font-bold"
              >
                <Save className="w-4 h-4" />
                Save Gateway Preferences
              </button>
            </form>
          )}

          {activeTab === 'cloudinary' && (
            <form onSubmit={handleSaveGeneral} className="space-y-4">
              <h2 className="text-base font-extrabold text-slate-900">
                Cloudinary Configuration UI
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Cloud Name
                  </label>
                  <input
                    type="text"
                    value={form.cloudinaryDisplay?.cloudName || ''}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        cloudinaryDisplay: {
                          ...form.cloudinaryDisplay,
                          cloudName: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Upload Preset (Unsigned)
                  </label>
                  <input
                    type="text"
                    value={form.cloudinaryDisplay?.uploadPreset || ''}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        cloudinaryDisplay: {
                          ...form.cloudinaryDisplay,
                          uploadPreset: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Covers Folder
                  </label>
                  <input
                    type="text"
                    value={form.cloudinaryDisplay?.coversFolder || ''}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        cloudinaryDisplay: {
                          ...form.cloudinaryDisplay,
                          coversFolder: e.target.value,
                        },
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    API Key Placeholder (Not Persisted)
                  </label>
                  <input
                    type="password"
                    value={demoCloudinaryApiMask}
                    onChange={(e) => setDemoCloudinaryApiMask(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-slate-50"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigoPro-600 text-white text-sm font-bold"
              >
                <Save className="w-4 h-4" />
                Save Display Config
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
