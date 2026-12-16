import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, FileText, Save, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

export default function MyProfilePage() {
  const { customerUser, updateCustomerProfile } = useAuth();
  const { toast } = useToast();

  const [name, setName] = useState(customerUser.name || '');
  const [email, setEmail] = useState(customerUser.email || '');
  const [mobile, setMobile] = useState(customerUser.mobile || '');
  const [city, setCity] = useState(customerUser.city || '');

  const [preferredFormat, setPreferredFormat] = useState('PDF');
  const [emailReceipts, setEmailReceipts] = useState(true);
  const [instantDownloadHint, setInstantDownloadHint] = useState(true);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      toast.error('Name and email cannot be empty.');
      return;
    }
    updateCustomerProfile({
      name: name.trim(),
      email: email.trim(),
      mobile: mobile.trim(),
      city: city.trim(),
    });
    toast.success('Your reader profile details have been updated.', 'Profile Saved');
  };

  const handleSavePreferences = (e) => {
    e.preventDefault();
    toast.success(
      `Saved delivery preference (${preferredFormat} default format).`,
      'Preferences Updated'
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900">My Profile</h1>
        <p className="text-sm text-slate-500 mt-1">
          Manage your contact details and preferred digital delivery format — no sign-in required.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Edit Personal Details */}
        <form
          onSubmit={handleSaveProfile}
          className="lg:col-span-7 bg-white rounded-2xl border border-yellow-400 p-6 shadow-xs space-y-4"
        >
          <h2 className="text-base font-extrabold text-slate-900">Personal Information</h2>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Full Name</label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Mobile Number</label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">City / Location</label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold transition-colors"
          >
            <Save className="w-4 h-4" />
            Save Profile Changes
          </button>
        </form>

        {/* Delivery Preferences UI */}
        {/* <form
          onSubmit={handleSavePreferences}
          className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4 h-fit"
        >
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigoPro-600" />
            <h2 className="text-base font-extrabold text-slate-900">Digital Delivery Preferences</h2>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Default Format
            </label>
            <select
              value={preferredFormat}
              onChange={(e) => setPreferredFormat(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white font-semibold"
            >
              <option value="PDF">PDF (Desktop &amp; Tablet)</option>
              <option value="EPUB">EPUB (Kindle &amp; Mobile Readers)</option>
            </select>
          </div>

          <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer text-xs font-semibold text-slate-700">
            <span>Receive instant order summary</span>
            <input
              type="checkbox"
              checked={emailReceipts}
              onChange={(e) => setEmailReceipts(e.target.checked)}
              className="accent-brand-600 w-4 h-4"
            />
          </label>

          <label className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer text-xs font-semibold text-slate-700">
            <span>Unlock downloads immediately after checkout</span>
            <input
              type="checkbox"
              checked={instantDownloadHint}
              onChange={(e) => setInstantDownloadHint(e.target.checked)}
              className="accent-brand-600 w-4 h-4"
            />
          </label>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors"
          >
            <CheckCircle2 className="w-4 h-4" />
            Save Preferences
          </button>
        </form> */}
      </div>
    </div>
  );
}
