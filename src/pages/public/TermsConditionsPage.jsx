import React from 'react';
import { FileText } from 'lucide-react';
import PolicyPageLayout from '../../components/common/PolicyPageLayout';
import { useOrders } from '../../context/OrderContext';

export default function TermsConditionsPage() {
  const { settings } = useOrders();
  const siteName = settings?.siteName || 'Educational Downloadable Ebook';
  const email = settings?.supportEmail || 'support@educationalebook.in';

  const sections = [
    {
      id: 'acceptance',
      heading: 'Acceptance of Terms',
      paragraphs: [
        `By accessing, browsing, or placing a digital order on ${siteName}, you agree to be bound by these Terms & Conditions. If you do not agree with any part of these terms, please refrain from using our platform.`,
      ],
    },
    {
      id: 'digital-license',
      heading: 'Digital License & Permitted Use',
      paragraphs: [
        'All e-books sold on this platform are licensed—not sold—for individual personal and educational study use.',
      ],
      bullets: [
        'You may download and store purchased PDF/EPUB editions on your personal desktop, tablet, mobile phone, or e-reader.',
        'You may not resell, publicly upload, redistribute, or share licensed digital files on third-party websites or file-sharing networks.',
        'Institutional or multi-seat team licenses require prior written permission via our Contact Us page.',
      ],
    },
    {
      id: 'pricing-coupons',
      heading: 'Pricing, Discounts & Coupons',
      paragraphs: [
        'All prices are listed in Indian Rupees (INR ₹) and include applicable digital taxes unless specified otherwise. Promotional coupons (such as percentage or flat discounts) are subject to minimum order thresholds, maximum discount caps, expiry dates, and active status configured by the store administrator.',
      ],
    },
    {
      id: 'availability',
      heading: 'Download Access & Store Availability',
      paragraphs: [
        'Completed orders grant immediate download access under My Downloads. Administrators reserve the right to temporarily restrict download access in cases of suspected misuse, refunded orders, or failed payment verifications.',
      ],
    },
    {
      id: 'governing-law',
      heading: 'Governing Law & Contact',
      paragraphs: [
        `These Terms & Conditions are governed by the laws of India. For licensing or legal inquiries, contact ${email}.`,
      ],
    },
  ];

  return (
    <PolicyPageLayout
      title="Terms & Conditions"
      subtitle={`Usage terms, single-reader digital licensing, pricing rules, and platform policies for ${siteName}.`}
      icon={FileText}
      sections={sections}
    />
  );
}
