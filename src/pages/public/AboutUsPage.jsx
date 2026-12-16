import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Zap,
  Award,
  Users,
  Globe,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import Breadcrumb from '../../components/common/Breadcrumb';
import SEO from '../../components/common/SEO';
import { useEbooks } from '../../context/EbookContext';
import { useOrders } from '../../context/OrderContext';

export default function AboutUsPage() {
  const { publishedEbooks, activeCategories } = useEbooks();
  const { settings } = useOrders();
  const siteName = settings?.siteName || 'Educational Downloadable Ebook';
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://educationaldownloadableebook.com';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      <SEO
        title={`About Us — ${siteName}`}
        description={`Learn about ${siteName}, India's curated digital bookstore offering instant DRM-free PDF & EPUB downloads across technology, business, finance, and exam preparation.`}
        keywords={`about ${siteName}, digital bookstore mission, educational pdf ebooks`}
        canonicalPath="/about"
        siteName={siteName}
        jsonLd={{
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'AboutPage',
              name: `About ${siteName}`,
              url: `${origin}/about`,
            },
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
                { '@type': 'ListItem', position: 2, name: 'About Us', item: `${origin}/about` },
              ],
            },
          ],
        }}
      />
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

      {/* Hero Section */}
      <section className="rounded-3xl bg-gradient-to-br from-cyan-600 via-teal-500 to-indigo-600 text-white p-8 sm:p-12 lg:p-14 shadow-xl border-2 border-cyan-300/40">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 border border-white/30 text-amber-200 text-xs font-extrabold uppercase tracking-wider">
          <BookOpen className="w-3.5 h-3.5" />
          About {siteName}
        </span>
        <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mt-4 max-w-3xl leading-tight">
          Making Practical Knowledge &amp; Printable Kids Coloring Books Fun
        </h1>
        <p className="text-base sm:text-lg text-cyan-50 mt-4 max-w-2xl leading-relaxed font-medium">
          {siteName} is a joyful children&apos;s digital coloring book &amp; educational PDF store built for kids, parents, and teachers. Enjoy instant, zero-shipping printable coloring PDFs and creative activity packs ready to print at home anytime.
        </p>

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: 'Curated E-Books', val: `${publishedEbooks.length}+` },
            { label: 'Active Departments', val: activeCategories.length },
            { label: 'Delivery Time', val: 'Instant' },
            { label: 'Reader Access', val: 'Lifetime' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl bg-white/10 border border-white/15 p-4 backdrop-blur-xs"
            >
              <p className="text-2xl sm:text-3xl font-extrabold text-white">{stat.val}</p>
              <p className="text-xs text-slate-300 mt-1 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Our Mission & Pillars */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
            Our Mission
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            High-Craft Digital Editions Built for Modern Learners
          </h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Traditional print books take days to ship and quickly go out of date in fast-moving fields like AI, frontend architecture, startup strategy, and competitive exam prep. We partner with domain practitioners and educators to publish structured, device-friendly digital books at pocket-friendly prices.
          </p>
          <ul className="space-y-2.5 pt-2">
            {[
              'Zero wait time — unlock your PDF & EPUB immediately after checkout',
              'Transparent discounts, seasonal Big Save offers, and coupon codes',
              'Clean chapter navigation, verified table of contents, and learning outcomes',
              'Dedicated Customer Library for anytime re-downloads across devices',
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
            {
              icon: Zap,
              title: 'Zero Shipping Delays',
              desc: 'Every title is delivered digitally with zero packaging waste or courier fees.',
              color: 'bg-rose-50 text-brand-600',
            },
            {
              icon: Award,
              title: 'Curated Standards',
              desc: 'Handpicked editions verified for readability, depth, and practical utility.',
              color: 'bg-amber-50 text-amber-600',
            },
            {
              icon: Users,
              title: 'Built for Readers & Admins',
              desc: 'Unified storefront, reader library, and real-time catalog management.',
              color: 'bg-indigo-50 text-indigoPro-600',
            },
            {
              icon: Globe,
              title: 'Multi-Device Ready',
              desc: 'Formatted cleanly for laptops, iPads, Android phones, and e-readers.',
              color: 'bg-emerald-50 text-emerald-600',
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="bg-white rounded-2xl border border-yellow-400 p-5 shadow-xs"
              >
                <div className={`w-10 h-10 rounded-xl ${pillar.color} flex items-center justify-center mb-3`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-extrabold text-slate-900">{pillar.title}</h3>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="rounded-3xl bg-white border border-yellow-400 p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xs">
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900">
            Ready to start building your digital library?
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Browse our catalog or contact our support team for institutional inquiries.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to="/ebooks"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-bold transition-colors"
          >
            Explore E-Books <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/contact"
            className="px-5 py-3 rounded-xl border border-slate-200 hover:bg-slate-50 text-sm font-bold text-slate-800 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
