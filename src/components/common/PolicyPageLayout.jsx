import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import Breadcrumb from './Breadcrumb';
import SEO from './SEO';
import { useOrders } from '../../context/OrderContext';

export default function PolicyPageLayout({
  title,
  subtitle,
  lastUpdated = 'November 26, 2026',
  icon: Icon = ShieldCheck,
  sections = [],
  seoTitle,
  seoDescription,
}) {
  const { settings } = useOrders();
  const { pathname } = useLocation();
  const siteName = settings?.siteName || 'Educational Downloadable Ebook';
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://educationaldownloadableebook.com';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <SEO
        title={seoTitle || `${title} — ${siteName}`}
        description={seoDescription || subtitle}
        siteName={siteName}
        canonicalPath={pathname}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: title, item: `${origin}${pathname}` },
          ],
        }}
      />
      <Breadcrumb items={[{ label: 'Home', to: '/' }, { label: title }]} />

      {/* Header Banner */}
      <div className="mt-5 rounded-3xl bg-gradient-to-br from-cyan-600 via-teal-500 to-indigo-600 text-white p-7 sm:p-10 shadow-card border-2 border-cyan-300/40">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 border border-white/25 text-amber-200 text-xs font-extrabold mb-3">
          <Icon className="w-3.5 h-3.5" />
          {siteName} Kid-Safe Policies
        </div>
        <h1 className="font-display text-2xl sm:text-4xl font-bold tracking-tight">{title}</h1>
        <p className="text-sm sm:text-base text-cyan-50 mt-2 max-w-2xl leading-relaxed font-medium">
          {subtitle}
        </p>
        <p className="text-xs text-cyan-100 mt-4 font-bold">
          Last Updated: {lastUpdated}
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Quick Section Jump */}
        <aside className="lg:col-span-4 bg-white rounded-2xl border border-yellow-400 p-5 shadow-xs lg:sticky lg:top-36">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-3">
            In This Document
          </h2>
          <ul className="space-y-2 text-xs font-semibold">
            {sections.map((sec, idx) => (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className="flex items-center gap-2 text-slate-600 hover:text-brand-600 transition-colors py-1"
                >
                  <span className="text-slate-400 font-bold">0{idx + 1}.</span>
                  <span>{sec.heading}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6 pt-5 border-t border-slate-100">
            <p className="text-xs text-slate-500 leading-relaxed mb-3">
              Have questions about our policies or your order?
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 hover:text-brand-700"
            >
              Contact Support Team <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </aside>

        {/* Policy Sections */}
        <div className="lg:col-span-8 space-y-5">
          {sections.map((sec, idx) => (
            <section
              key={sec.id}
              id={sec.id}
              className="bg-white rounded-2xl border border-yellow-400 p-6 shadow-xs scroll-mt-36"
            >
              <h2 className="text-lg font-extrabold text-slate-900">
                {idx + 1}. {sec.heading}
              </h2>
              <div className="mt-3 space-y-2.5 text-sm text-slate-600 leading-relaxed">
                {sec.paragraphs.map((para, pIdx) => (
                  <p key={pIdx}>{para}</p>
                ))}
                {sec.bullets && (
                  <ul className="list-disc pl-5 space-y-1.5 pt-1 text-slate-600">
                    {sec.bullets.map((bullet, bIdx) => (
                      <li key={bIdx}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
