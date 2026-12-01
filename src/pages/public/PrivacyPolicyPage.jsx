import React from 'react';
import { Lock } from 'lucide-react';
import PolicyPageLayout from '../../components/common/PolicyPageLayout';
import { useOrders } from '../../context/OrderContext';

export default function PrivacyPolicyPage() {
  const { settings } = useOrders();
  const siteName = settings?.siteName || 'Educational Downloadable Ebook';
  const email = settings?.supportEmail || 'support@educationalebook.in';

  const sections = [
    {
      id: 'information-collected',
      heading: 'Information We Collect',
      paragraphs: [
        `When you explore or purchase digital books on ${siteName}, we collect only the details necessary to deliver your downloadable e-books and maintain your reader library.`,
      ],
      bullets: [
        'Contact details entered during checkout or profile updates (full name, email address, mobile number, and city).',
        'Order records, applied coupon codes, and digital download history timestamps.',
        'Browser local storage entries used in this frontend prototype to remember your cart, wishlist, and demo purchases.',
      ],
    },
    {
      id: 'how-we-use',
      heading: 'How We Use Your Information',
      paragraphs: [
        'We use your information strictly to operate the bookstore experience and keep your digital library accessible:',
      ],
      bullets: [
        'To unlock your purchased PDF and EPUB titles inside My Downloads immediately after checkout.',
        'To generate order confirmations, transaction summaries, and customer support responses.',
        'To prevent unauthorized redistribution and verify download entitlements.',
      ],
    },
    {
      id: 'payment-security',
      heading: 'Payment & Credential Safety',
      paragraphs: [
        'In this frontend demonstration platform, all payment methods (UPI, Credit/Debit Card, Net Banking, and Digital Wallet) are simulated interactions. We never store sensitive card CVVs, private banking credentials, or payment gateway API secrets inside browser localStorage.',
      ],
    },
    {
      id: 'data-control',
      heading: 'Your Choices & Profile Updates',
      paragraphs: [
        'You can review and edit your personal contact details anytime from the My Profile section of your Customer Dashboard. You may also clear your browser storage at any time to reset local demo data.',
      ],
    },
    {
      id: 'contact-privacy',
      heading: 'Privacy Questions',
      paragraphs: [
        `If you have any questions regarding this Privacy Policy or wish to request removal of your customer data, please reach out to us at ${email} or via our Contact Us page.`,
      ],
    },
  ];

  return (
    <PolicyPageLayout
      title="Privacy Policy"
      subtitle={`Learn how ${siteName} handles reader contact details, order histories, and digital download records.`}
      icon={Lock}
      sections={sections}
    />
  );
}
