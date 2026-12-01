import React from 'react';
import { RotateCcw } from 'lucide-react';
import PolicyPageLayout from '../../components/common/PolicyPageLayout';
import { useOrders } from '../../context/OrderContext';

export default function RefundPolicyPage() {
  const { settings } = useOrders();
  const siteName = settings?.siteName || 'Educational Downloadable Ebook';
  const email = settings?.supportEmail || 'support@educationalebook.in';

  const sections = [
    {
      id: 'digital-nature',
      heading: 'Digital Product Refund Overview',
      paragraphs: [
        `Because ${siteName} delivers intangible, downloadable digital goods (PDF and EPUB e-books) instantly upon purchase, refunds are evaluated differently from physical shipped merchandise.`,
      ],
    },
    {
      id: 'eligible-refunds',
      heading: 'When You Are Eligible for a Refund',
      paragraphs: [
        'We happily approve full refunds within 7 calendar days of purchase in any of the following cases:',
      ],
      bullets: [
        'Duplicate Order / Accidental Double Charge: You were accidentally charged twice for the exact same e-book.',
        'Corrupted or Unreadable File: The downloaded PDF/EPUB file fails to open and our support team cannot supply a working copy within 48 hours.',
        'Unaccessed Purchase: You purchased an e-book by mistake and have zero recorded downloads on that order.',
      ],
    },
    {
      id: 'non-refundable',
      heading: 'Non-Refundable Situations',
      paragraphs: [
        'Once a digital e-book has been downloaded or accessed multiple times without any technical defect, we cannot issue a refund simply for change of mind.',
      ],
    },
    {
      id: 'how-to-request',
      heading: 'How to Request a Refund',
      paragraphs: [
        `To submit a refund request, please visit our Contact Us page or email ${email} with your Order ID (e.g. ORD-2026-1001) and the email address used at checkout. Approved refunds are processed back to the original payment method within 5–7 business days, and download entitlement for the refunded title is deactivated.`,
      ],
    },
  ];

  return (
    <PolicyPageLayout
      title="Refund Policy"
      subtitle={`Transparent digital refund eligibility, timeline, and support process for purchases on ${siteName}.`}
      icon={RotateCcw}
      sections={sections}
    />
  );
}
