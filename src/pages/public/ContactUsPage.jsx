import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
} from 'lucide-react';
import Breadcrumb from '../../components/common/Breadcrumb';
import SEO from '../../components/common/SEO';
import { useOrders } from '../../context/OrderContext';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

const FAQS = [
  {
    q: 'How soon do I receive my e-book after checkout?',
    a: 'Immediately! As soon as you complete checkout, your purchased digital editions unlock inside My Downloads (/account/downloads) for instant PDF/EPUB downloading.',
  },
  {
    q: 'Can I re-download my purchased e-books on another device?',
    a: 'Yes. You can revisit My Downloads anytime to download your purchased titles again across desktop, tablet, or mobile.',
  },
  {
    q: 'How do I apply discount coupons?',
    a: 'Add your chosen e-books to the Shopping Cart and enter an active code (such as READ20 or WELCOME100) in the Coupon Code box before proceeding to checkout.',
  },
  {
    q: 'How do I request help or a refund for an order?',
    a: 'Use the inquiry form on this page with your Order ID (e.g. ORD-2026-1001) or write to our support email and our team will assist within 24 hours.',
  },
];

export default function ContactUsPage() {
  const { settings } = useOrders();
  const { customerUser } = useAuth();
  const { toast } = useToast();

  const [name, setName] = useState(customerUser?.name || '');
  const [email, setEmail] = useState(customerUser?.email || '');
  const [subject, setSubject] = useState('Order & Download Support');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const siteName = settings?.siteName || 'Educational Downloadable Ebook';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error('Please enter your name, email address, and message.');
      return;
    }
    setSubmitted(true);
    setMessage('');
    toast.success('Your support message has been sent! We will respond shortly.', 'Message Sent');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SEO
        title={`Contact Us — ${siteName}`}
        description={`Get in touch with ${siteName} support for digital download assistance, order inquiries, or educational licensing.`}
        keywords={`contact ${siteName}, ebook customer support, order help`}
        canonicalPath="/contact"
        siteName={siteName}
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'ContactPage',
              name: `Contact ${siteName}`,
              url: `${
                typeof window !== 'undefined' && window.location?.origin
                  ? window.location.origin
                  : 'https://educationaldownloadableebook.com'
              }/contact`,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: `${
                    typeof window !== 'undefined' && window.location?.origin
                      ? window.location.origin
                      : 'https://educationaldownloadableebook.com'
                  }/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Contact Us',
                  item: `${
                    typeof window !== 'undefined' && window.location?.origin
                      ? window.location.origin
                      : 'https://educationaldownloadableebook.com'
                  }/contact`,
                },
              ],
            },
          ],
        }}
      />
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />

      <div className="mt-5 text-center max-w-2xl mx-auto">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
          Customer Support &amp; Inquiries
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-1">
          Contact {siteName}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 mt-2 leading-relaxed">
          Need help with a digital download, order inquiry, bulk educational licensing, or author partnership? Reach out to our team anytime.
        </p>
      </div>

      {/* Contact Info Cards */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          {
            icon: Mail,
            title: 'Email Support',
            value: settings.supportEmail,
            sub: 'Replies within 24 hours',
            color: 'bg-rose-50 text-brand-600',
          },
          {
            icon: Phone,
            title: 'Phone Helpline',
            value: settings.supportPhone,
            sub: 'Toll-accessible support line',
            color: 'bg-indigo-50 text-indigoPro-600',
          },
          {
            icon: MapPin,
            title: 'Office Address',
            value: settings.officeAddress,
            sub: 'Registered Support Hub',
            color: 'bg-emerald-50 text-emerald-600',
          },
          {
            icon: Clock,
            title: 'Support Hours',
            value: 'Mon – Sat, 9:30 AM – 7:00 PM',
            sub: 'Indian Standard Time (IST)',
            color: 'bg-amber-50 text-amber-600',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs"
            >
              <div className={`w-10 h-10 rounded-xl ${card.color} flex items-center justify-center mb-3.5`}>
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {card.title}
              </h3>
              <p className="text-sm font-extrabold text-slate-900 mt-1 break-words">{card.value}</p>
              <p className="text-xs text-slate-500 mt-1">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Contact Form + FAQ */}
      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white rounded-3xl border-2 border-amber-200/80 p-6 sm:p-8 shadow-card">
          <h2 className="font-display text-xl font-bold text-slate-900">Send Us a Message</h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Fill out the form below and our parent &amp; teacher support desk will get back to you.
          </p>

          {submitted && (
            <div className="mt-5 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-start gap-3 text-xs sm:text-sm text-emerald-800">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold">Thank you for contacting us!</p>
                <p className="mt-0.5">
                  Your support ticket has been logged (demo interaction). A confirmation copy is associated with {email}.
                </p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Your Name *</label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Topic</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm bg-white font-medium"
              >
                <option>Order &amp; Download Support</option>
                <option>Refund Request</option>
                <option>Coupon &amp; Payment Inquiry</option>
                <option>Institutional / Bulk E-Book Licensing</option>
                <option>Author &amp; Publisher Partnership</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Message *</label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Include your Order ID (if applicable) and how we can help..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-500"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold shadow-sm transition-colors"
            >
              <Send className="w-4 h-4" />
              Send Message
            </button>
          </form>
        </div>

        {/* FAQ Accordion */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-indigoPro-600" />
            <h2 className="text-lg font-extrabold text-slate-900">Frequently Asked Questions</h2>
          </div>

          <div className="divide-y divide-slate-100">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="py-3.5">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full flex items-center justify-between gap-3 text-left text-sm font-bold text-slate-900"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
