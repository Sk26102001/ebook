import React from 'react';
import { Link } from 'react-router-dom';
import {
  Home,
  BookOpen,
  Scissors,
  Palette,
  Info,
  Mail,
  HelpCircle,
  Download,
  FileText,
  ShieldCheck,
  RotateCcw,
  Lock,
  GraduationCap,
  TrendingUp,
} from 'lucide-react';
import { useOrders } from '../../context/OrderContext';
import BrandLogo from '../common/BrandLogo';
import razorpayBadge from '../../assets/razorpay-badge.png';
import footerKidsDeskImg from '../../assets/footer-kids-desk.png';
import footerPromoMobileImg from '../../assets/footer-promo-mobile.jpg';
import footerPromoRightImg from '../../assets/footer-promo-right.jpg';

const QUICK_LINKS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/ebooks', label: 'E-Books', icon: BookOpen },

  { to: '/ebooks?category=cat-design', label: 'Drawing Books', icon: Palette },
  { to: '/about', label: 'About Us', icon: Info },
  { to: '/contact', label: 'Contact Us', icon: Mail },
];

const SUPPORT_LINKS = [
  { to: '/contact', label: 'FAQs', icon: HelpCircle },
  { to: '/account/downloads', label: 'How to Download', icon: Download },
  { to: '/terms-and-conditions', label: 'Terms & Conditions', icon: FileText },
  { to: '/privacy-policy', label: 'Privacy Policy', icon: ShieldCheck },
  { to: '/refund-policy', label: 'Refund Policy', icon: RotateCcw },
  { to: '/admin/login', label: 'Admin Portal', icon: Lock },
];

const SOCIAL_NETWORKS = [
  {
    key: 'youtube',
    label: 'YouTube',
    className: 'bg-[#FF0000] hover:bg-red-600',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[17px] h-[17px]" fill="currentColor" aria-hidden="true">
        <path d="M19.6 7.2a2.5 2.5 0 0 0-1.76-1.77C16.28 5 12 5 12 5s-4.28 0-5.84.43A2.5 2.5 0 0 0 4.4 7.2 26 26 0 0 0 4 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C7.72 19 12 19 12 19s4.28 0 5.84-.43a2.5 2.5 0 0 0 1.76-1.77A26 26 0 0 0 20 12a26 26 0 0 0-.4-4.8zM10.4 14.9V9.1L15.4 12l-5 2.9z" />
      </svg>
    ),
  },
  {
    key: 'facebook',
    label: 'Facebook',
    className: 'bg-[#1877F2] hover:bg-blue-600',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[17px] h-[17px]" fill="currentColor" aria-hidden="true">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.87.24-1.46 1.5-1.46h1.5V4.46c-.26-.04-1.15-.11-2.2-.11-2.18 0-3.68 1.33-3.68 3.77v2.38H8v3h2.62V21h2.88z" />
      </svg>
    ),
  },
  {
    key: 'instagram',
    label: 'Instagram',
    className: 'bg-gradient-to-tr from-amber-400 via-pink-500 to-purple-600',
    icon: (
      <svg
        viewBox="0 0 24 24"
        className="w-[17px] h-[17px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect width="16" height="16" x="4" y="4" rx="4.5" ry="4.5" />
        <circle cx="12" cy="12" r="3.6" />
        <circle cx="16.8" cy="7.2" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    key: 'twitter',
    label: 'X (Twitter)',
    className: 'bg-sky-500 hover:bg-sky-600',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[15px] h-[15px]" fill="currentColor" fillRule="evenodd" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    key: 'linkedin',
    label: 'LinkedIn',
    className: 'bg-[#0A66C2] hover:bg-blue-700',
    icon: (
      <svg viewBox="0 0 24 24" className="w-[16px] h-[16px]" fill="currentColor" aria-hidden="true">
        <circle cx="6.5" cy="6.5" r="1.75" />
        <rect x="5" y="10" width="3" height="9" rx="0.75" />
        <path d="M11 10h2.8v1.3c.5-.85 1.45-1.5 2.75-1.5 2.35 0 3.45 1.45 3.45 4v5.2h-3v-4.6c0-1.25-.45-2-1.5-2-.95 0-1.5.65-1.5 1.75V19H11v-9z" />
      </svg>
    ),
  },
];

function OrangeUnderline({ widthClass = 'w-24' }) {
  return (
    <svg
      viewBox="0 0 120 10"
      className={`${widthClass} h-2 mt-1 block`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M2,7 Q60,1 118,6"
        fill="none"
        stroke="#F59E0B"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

const FOOTER_CARD_THEMES = {
  quickLinks: {
    card: 'bg-gradient-to-br from-[#EBF7FF] via-[#F5FAFF] to-[#DFF2FE] border border-sky-200/85 shadow-[0_10px_28px_-14px_rgba(14,165,233,0.28)] hover:border-sky-300',
    glowTop: 'bg-sky-300/25',
    glowBottom: 'bg-cyan-300/20',
    icon: 'text-[#0284C7]',
    hoverLink: 'hover:text-sky-700 hover:bg-white/75',
  },
  support: {
    card: 'bg-gradient-to-br from-[#F4F0FF] via-[#FAF7FF] to-[#FCEEF8] border border-violet-200/80 shadow-[0_10px_28px_-14px_rgba(139,92,246,0.24)] hover:border-violet-300',
    glowTop: 'bg-violet-300/25',
    glowBottom: 'bg-pink-300/20',
    icon: 'text-violet-600',
    hoverLink: 'hover:text-violet-700 hover:bg-white/75',
  },
  payments: {
    card: 'bg-gradient-to-br from-[#ECFEF5] via-[#F5FFF9] to-[#DDFBEE] border border-emerald-200/85 shadow-[0_10px_28px_-14px_rgba(16,185,129,0.24)] hover:border-emerald-300',
    glowTop: 'bg-emerald-300/25',
    glowBottom: 'bg-teal-300/20',
  },
  followUs: {
    card: 'bg-gradient-to-br from-[#FFF6E8] via-[#FFF9F2] to-[#FFEAF2] border border-amber-200/85 shadow-[0_10px_28px_-14px_rgba(245,158,11,0.26)] hover:border-amber-300',
    glowTop: 'bg-amber-300/25',
    glowBottom: 'bg-rose-300/20',
  },
};

function FooterSectionCard({ theme, className = '', children, ...props }) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl p-3 sm:p-5 transition-all duration-300 ${theme.card} ${className}`}
      {...props}
    >
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-10 -right-10 w-28 h-28 rounded-full blur-2xl ${theme.glowTop}`}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-10 -left-10 w-24 h-24 rounded-full blur-2xl ${theme.glowBottom}`}
      />
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </div>
  );
}

function FooterNavColumn({ title, items, underlineWidth, theme }) {
  return (
    <FooterSectionCard theme={theme} className="h-full">
      <h4 className="font-display text-base sm:text-lg font-bold text-[#0F2744] tracking-tight">{title}</h4>
      <OrangeUnderline widthClass={underlineWidth} />
      <ul className="mt-4 space-y-1.5 sm:space-y-2">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <li key={item.label}>
              <Link
                to={item.to}
                className={`group flex items-center gap-1.5 sm:gap-2.5 rounded-lg px-1.5 -mx-1.5 py-0.5 text-[12px] sm:text-[14.5px] lg:text-[15px] font-semibold text-slate-800 transition-all ${theme.hoverLink}`}
              >
                <Icon className={`w-3.5 h-3.5 sm:w-[18px] sm:h-[18px] ${theme.icon} group-hover:scale-110 transition-transform shrink-0`} />
                <span className="leading-snug">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </FooterSectionCard>
  );
}

export default function Footer() {
  const { settings } = useOrders();
  const socialLinks = settings.socialLinks || {};
  const visibleSocials = SOCIAL_NETWORKS.filter((item) => Boolean(socialLinks[item.key]));

  return (
    <>
      {/* Full-Width Compact Live Pre-Footer Promotional Banner */}
      <section
        aria-label="Featured book packs banner"
        className="w-full pt-3 sm:pt-4 scroll-mt-32"
      >
        <Link
          to="/ebooks"
          className="group relative block w-full overflow-hidden border-y border-amber-200/75"
          style={{
            background:
              'linear-gradient(90deg, #FFF8EA 0%, #FFF7EB 44%, #EAF6FC 72%, #D0EEF8 100%)',
          }}
        >
          {/* Mobile & Tablet (< lg): True Full-Width Edge-to-Edge 3-Zone AI Widescreen Artwork */}
          <img
            src={footerPromoMobileImg}
            alt="Learn, Create, Grow — The Perfect Books for Every Child in Art & Crafts, Hindi to English, and Grammar"
            loading="eager"
            className="block lg:hidden w-full h-auto object-cover select-none group-hover:scale-[1.01] transition-transform duration-300"
          />

          {/* Desktop (>= lg): True 100% Full-Width Live Banner + Seamless AI Books & Kids Showcase */}
          <div className="hidden lg:block relative w-full h-[350px] xl:h-[382px] overflow-hidden">
            {/* Full-Width Smooth Golden-Sand Horizon Curve Behind Left Badges & Right Artwork */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 382"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 w-full h-full z-0"
            >
              <defs>
                <linearGradient id="preFooterSandFloor" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#FDD98B" />
                  <stop offset="42%" stopColor="#FEE5AC" />
                  <stop offset="72%" stopColor="#FEE9B9" />
                  <stop offset="100%" stopColor="#FEEDCF" />
                </linearGradient>
              </defs>
              {/* Soft Left Pastel Sky Halo Behind Trust Badges */}
              <path
                d="M0,210 Q280,175 560,235 L560,340 L0,340 Z"
                fill="#E3F5FE"
                opacity="0.7"
              />
              {/* Continuous Full-Width Golden-Sand Ground */}
              <path
                d="M0,256 Q340,224 680,295 T1440,298 L1440,382 L0,382 Z"
                fill="url(#preFooterSandFloor)"
              />
            </svg>

            <div className="relative z-10 w-full h-full max-w-[1440px] mx-auto flex items-stretch justify-between">
              {/* Left Live Typography & 3 Benefit Pills (~52% desktop width) */}
              <div className="flex-1 flex flex-col justify-center pl-8 xl:pl-14 pr-2 py-4 min-w-0">
                <div className="inline-flex items-center gap-2 text-base xl:text-lg font-display font-bold text-[#0F2744] tracking-tight mb-0.5">
                  <span className="text-amber-400" aria-hidden="true">✦</span>
                  <span>Learn • Create • Grow</span>
                  <span className="text-amber-400" aria-hidden="true">✦</span>
                </div>

                <h3 className="font-display font-extrabold text-[34px] xl:text-[42px] leading-[1.06] tracking-tight text-[#10396E]">
                  The Perfect Books
                  <span className="block text-[#F43F6E]">
                    for Every Child!
                  </span>
                </h3>

                <svg
                  viewBox="0 0 280 12"
                  className="w-56 xl:w-64 h-2.5 mt-1 mb-2"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2,8 Q140,1 278,6"
                    fill="none"
                    stroke="#FACC15"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                </svg>

                <p className="text-sm xl:text-[15px] font-bold text-[#0F2744]/90 leading-snug mb-3.5 max-w-xl">
                  Art &amp; Crafts Books &nbsp;|&nbsp; Hindi to English Books &nbsp;|&nbsp; Grammar Books &amp; More
                </p>

                {/* Three White Trust Pills Resting Cleanly Along Horizon */}
                <div className="grid grid-cols-3 gap-2.5 xl:gap-3.5 max-w-[460px] xl:max-w-[500px]">
                  <div className="rounded-2xl bg-white/95 border border-sky-100 shadow-xs px-2.5 py-2 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-sky-100 text-[#0F2744] flex items-center justify-center shrink-0">
                      <GraduationCap className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] xl:text-xs font-extrabold text-[#0F2744] leading-tight">
                      Boost<br />Learning
                    </span>
                  </div>

                  <div className="rounded-2xl bg-white/95 border border-amber-100 shadow-xs px-2.5 py-2 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                      <Palette className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] xl:text-xs font-extrabold text-[#0F2744] leading-tight">
                      Encourage<br />Creativity
                    </span>
                  </div>

                  <div className="rounded-2xl bg-white/95 border border-emerald-100 shadow-xs px-2.5 py-2 flex items-center gap-2">
                    <span className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <TrendingUp className="w-4 h-4" />
                    </span>
                    <span className="text-[11px] xl:text-xs font-extrabold text-[#0F2744] leading-tight">
                      Build<br />Confidence
                    </span>
                  </div>
                </div>
              </div>

              {/* Right AI Books + Smiling Kids + Shop Now Visual (~45% width, Full Height Flush Edge) */}
              <div className="relative h-full shrink-0 flex items-end justify-end">
                <img
                  src={footerPromoRightImg}
                  alt="Children smiling with Kids Art & Crafts, Hindi to English, and English Grammar books — Shop Now"
                  loading="eager"
                  className="h-full w-auto object-contain object-right-bottom select-none group-hover:scale-[1.012] transition-transform duration-300"
                  style={{
                    WebkitMaskImage:
                      'linear-gradient(90deg, transparent 0%, black 5%, black 98%, transparent 100%)',
                    maskImage:
                      'linear-gradient(90deg, transparent 0%, black 5%, black 98%, transparent 100%)',
                  }}
                />
              </div>
            </div>
          </div>
        </Link>
      </section>

      <footer className="relative mt-8 sm:mt-10 overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F9FCFF] to-[#EEF7FF] border-t border-slate-200/75 text-slate-700">
      {/* Top Decorative Paper Airplane, Stars & Corner Rainbow Pencil Cup */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-72" aria-hidden="true">
        {/* Small Yellow Star Top-Left (above title area, never overlapping letters) */}
        <svg viewBox="0 0 32 32" className="hidden sm:block absolute left-[24%] xl:left-[23%] top-3 w-6 h-6">
          <path
            d="M16 2 L19.8 11 L29.5 11.8 L22 18 L24.4 27.5 L16 22.3 L7.6 27.5 L10 18 L2.5 11.8 L12.2 11 Z"
            fill="#FACC15"
          />
        </svg>

        {/* Flying Paper Airplane + Dotted Flight Trail (above Quick Links & Support headings) */}
        <svg viewBox="0 0 380 86" className="hidden md:block mx-auto w-[330px] lg:w-[390px] h-16 translate-x-28 mt-1.5">
          <path
            d="M20,58 Q115,80 232,34"
            fill="none"
            stroke="#7DD3FC"
            strokeWidth="2.5"
            strokeDasharray="6 6"
            strokeLinecap="round"
          />
          <g transform="translate(234, 10) rotate(-10)">
            <polygon points="0,16 56,4 16,28" fill="#BAE6FD" />
            <polygon points="16,28 56,4 32,38" fill="#7DD3FC" />
            <polygon points="16,28 24,40 30,30" fill="#38BDF8" />
          </g>
          <path
            d="M342 36 L345.5 44 L354 44.8 L347.5 50 L349.5 58.5 L342 54 L334.5 58.5 L336.5 50 L330 44.8 L338.5 44 Z"
            fill="#FACC15"
          />
        </svg>

        {/* Top-Right Pastel Rainbow, Fluffy Cloud & Colored Pencils Cup */}
        <svg viewBox="0 0 220 265" className="hidden lg:block absolute top-0 -right-1 w-40 xl:w-48 h-auto">
          {/* Rainbow Arcs */}
          <path d="M55,108 A95,95 0 0,1 225,48" fill="none" stroke="#F472B6" strokeWidth="13" strokeLinecap="round" opacity="0.72" />
          <path d="M68,112 A82,82 0 0,1 225,61" fill="none" stroke="#FCD34D" strokeWidth="13" strokeLinecap="round" opacity="0.78" />
          <path d="M81,116 A69,69 0 0,1 225,74" fill="none" stroke="#6EE7B7" strokeWidth="13" strokeLinecap="round" opacity="0.75" />
          <path d="M94,120 A56,56 0 0,1 225,87" fill="none" stroke="#60A5FA" strokeWidth="13" strokeLinecap="round" opacity="0.75" />

          {/* Fluffy Cloud */}
          <g transform="translate(24, 70)">
            <circle cx="24" cy="36" r="18" fill="#E0F2FE" />
            <circle cx="46" cy="26" r="22" fill="#FFFFFF" />
            <circle cx="72" cy="24" r="20" fill="#FFFFFF" />
            <circle cx="94" cy="34" r="17" fill="#E0F2FE" />
            <rect x="20" y="28" width="76" height="24" rx="12" fill="#FFFFFF" />
          </g>

          {/* Pencils in Tilted Yellow Holder */}
          <g transform="translate(106, 86)">
            {/* Orange Pencil */}
            <g transform="rotate(-24 38 115)">
              <polygon points="24,38 38,6 52,38" fill="#FED7AA" />
              <polygon points="33,18 38,6 43,18" fill="#EA580C" />
              <rect x="24" y="38" width="28" height="86" rx="3" fill="#FB923C" />
              <rect x="33" y="38" width="10" height="86" fill="#F97316" opacity="0.45" />
            </g>
            {/* Teal-Green Pencil */}
            <g transform="rotate(-10 64 115)">
              <polygon points="50,30 64,0 78,30" fill="#FED7AA" />
              <polygon points="59,11 64,0 69,11" fill="#059669" />
              <rect x="50" y="30" width="28" height="92" rx="3" fill="#10B981" />
              <rect x="59" y="30" width="10" height="92" fill="#047857" opacity="0.35" />
            </g>
            {/* Lime Green Pencil */}
            <g transform="rotate(6 88 115)">
              <polygon points="74,22 88,-8 102,22" fill="#FED7AA" />
              <polygon points="83,3 88,-8 93,3" fill="#15803D" />
              <rect x="74" y="22" width="28" height="100" rx="3" fill="#84CC16" />
              <rect x="83" y="22" width="10" height="100" fill="#4D7C0F" opacity="0.35" />
            </g>
            {/* Blue Pencil */}
            <g transform="rotate(20 112 115)">
              <polygon points="98,28 112,-2 126,28" fill="#FED7AA" />
              <polygon points="107,9 112,-2 117,9" fill="#1D4ED8" />
              <rect x="98" y="28" width="28" height="96" rx="3" fill="#3B82F6" />
              <rect x="107" y="28" width="10" height="96" fill="#1E40AF" opacity="0.35" />
            </g>
            {/* Sunny Yellow Bucket */}
            <g transform="rotate(-8 80 140)">
              <polygon points="36,104 126,104 114,196 48,196" fill="#FACC15" stroke="#EAB308" strokeWidth="2.5" strokeLinejoin="round" />
              <rect x="31" y="94" width="100" height="16" rx="7" fill="#FDE047" stroke="#EAB308" strokeWidth="2.5" />
            </g>
          </g>
        </svg>
      </div>

      {/* Main 4-Column Content Area (Quick Links & Support sit in 2 columns on mobile) */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 lg:pt-16 pb-4 lg:pb-8">
          <div className="grid grid-cols-2 lg:grid-cols-[1.14fr_0.92fr_0.96fr_1.34fr] gap-3 sm:gap-4 lg:gap-5 items-stretch lg:pr-14 xl:pr-16">
            {/* Column 1: Brand, Tagline & Kids Drawing Desk */}
              <div className="col-span-2 lg:col-span-1 lg:pr-2 pb-2 lg:pb-0 flex flex-col justify-between h-full">
                <div>
                  <Link to="/" className="inline-flex items-center gap-3 group">
                    <BrandLogo className="w-11 h-11 sm:w-12 sm:h-12 rounded-full ring-2 ring-amber-300 shadow-xs shrink-0 group-hover:scale-105 transition-transform" />
                    <div>
                      <span className="font-display text-lg sm:text-[22px] font-bold tracking-tight block leading-tight">
                        <span className="text-[#0EA5E9]">Educational</span>{' '}
                        <span className="text-[#F43F5E]">E-Book</span>
                      </span>
                      <span className="font-display text-xs sm:text-sm font-bold text-[#0F2744] block leading-tight">
                        {settings.tagline || 'Kids Coloring & Drawing PDFs'}
                      </span>
                      <OrangeUnderline widthClass="w-36" />
                    </div>
                  </Link>

                  <p className="mt-3 text-sm font-medium text-slate-700 leading-relaxed max-w-xs">
                    Discover creative coloring books, printable PDF packs, and fun activities for kids. Let their imagination grow!
                  </p>
                </div>

                <div className="mt-5 relative z-20 lg:translate-y-7 max-w-[270px] sm:max-w-[310px] mx-auto lg:mx-0">
                  <img
                    src={footerKidsDeskImg}
                    alt="Happy children drawing sun and flower on coloring sheets"
                    className="w-full h-auto object-contain select-none"
                  />
                </div>
              </div>

              {/* Column 2: Quick Links */}
                <div className="col-span-1 h-full">
                  <FooterNavColumn
                    title="Quick Links"
                    items={QUICK_LINKS}
                    underlineWidth="w-24"
                    theme={FOOTER_CARD_THEMES.quickLinks}
                  />
                </div>

                {/* Column 3: Support */}
                  <div className="col-span-1 h-full">
                    <FooterNavColumn
                      title="Support"
                      items={SUPPORT_LINKS}
                      underlineWidth="w-20"
                      theme={FOOTER_CARD_THEMES.support}
                    />
                  </div>

                  {/* Column 4: Secure Payments + Follow Us */}
                    <div className="col-span-2 lg:col-span-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4 h-full">
                      {/* Secure Payments Card */}
                      <FooterSectionCard theme={FOOTER_CARD_THEMES.payments}>
                        <h4 className="font-display text-base sm:text-lg font-bold text-[#0F2744] tracking-tight">
                          Secure Payments
                        </h4>
                        <OrangeUnderline widthClass="w-32" />

                        <p className="mt-3.5 mb-2.5 text-sm font-semibold text-slate-700">
                          Pay safely and securely with
                        </p>

                        <Link
                          to="/checkout"
                          aria-label="Pay safely and securely via Razorpay"
                          className="inline-flex self-start items-center justify-center rounded-xl border border-emerald-200/90 bg-white px-4 py-2 shadow-2xs hover:border-emerald-400 hover:shadow-sm transition-all mb-3.5"
                        >
                          <img
                            src={razorpayBadge}
                            alt="Secured and powered by Razorpay - UPI and Cards"
                            className="h-7 sm:h-8 w-auto object-contain"
                          />
                        </Link>

                        {/* UPI / VISA / Mastercard / RuPay Row */}
                        <div className="flex flex-wrap items-center gap-3 mb-4" aria-label="Accepted payment methods">
                          {/* UPI Mark */}
                          <svg viewBox="0 0 64 22" className="h-5 w-auto" aria-label="UPI">
                            <text x="2" y="16" fontFamily="Arial, sans-serif" fontWeight="900" fontStyle="italic" fontSize="16" fill="#4B5563">
                              UPI
                            </text>
                            <polygon points="36,3 44,11 36,19 38,11" fill="#F97316" />
                            <polygon points="41,3 49,11 41,19 43,11" fill="#16A34A" />
                          </svg>

                          {/* VISA Mark */}
                          <span className="font-sans font-black italic text-lg tracking-tight text-[#1A1F71]">
                            VISA
                          </span>

                          {/* Mastercard Circles */}
                          <svg viewBox="0 0 40 24" className="h-5 w-auto" aria-label="Mastercard">
                            <circle cx="14" cy="12" r="9.5" fill="#EB001B" />
                            <circle cx="25" cy="12" r="9.5" fill="#F79E1B" fillOpacity="0.92" />
                          </svg>

                          {/* RuPay Mark */}
                          <svg viewBox="0 0 76 22" className="h-5 w-auto" aria-label="RuPay">
                            <text x="1" y="16" fontFamily="Arial, sans-serif" fontWeight="900" fontStyle="italic" fontSize="15" fill="#1E3A8A">
                              RuPay
                            </text>
                            <polygon points="56,4 65,11 56,18 59,11" fill="#F97316" />
                            <polygon points="61,4 70,11 61,18 64,11" fill="#16A34A" />
                          </svg>
                        </div>

                        {/* Bottom Security Shields */}
                        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2 text-[11px] font-bold text-[#0F2744] mt-auto">
                          <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
                            <span className="w-6 h-6 rounded-lg bg-[#0F2744] text-white flex items-center justify-center shadow-2xs shrink-0">
                              <Lock className="w-3 h-3" />
                            </span>
                            <span>100% Secure Checkout</span>
                          </div>

                          <span className="hidden sm:inline-block w-px h-5 bg-emerald-300/80 shrink-0" aria-hidden="true" />

                          <div className="inline-flex items-center gap-1.5 whitespace-nowrap">
                            <span className="w-6 h-6 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-2xs shrink-0">
                              <ShieldCheck className="w-3.5 h-3.5" />
                            </span>
                            <span>Your Data is Safe</span>
                          </div>
                        </div>
                      </FooterSectionCard>

                      {/* Follow Us Card with Social Icons */}
                      {visibleSocials.length > 0 && (
                        <FooterSectionCard theme={FOOTER_CARD_THEMES.followUs} data-footer-section="follow-us">
                          <h4 className="font-display text-base sm:text-lg font-bold text-[#0F2744] tracking-tight">
                            Follow Us
                          </h4>
                          <OrangeUnderline widthClass="w-20" />
                          <p className="mt-2.5 text-xs sm:text-[13px] font-medium text-slate-700 leading-snug">
                            Join our community for daily kids coloring sheets & fun creative ideas!
                          </p>
                          <div className="mt-3.5 flex flex-wrap items-center gap-2 xl:gap-2.5" aria-label="Social media links">
                            {visibleSocials.map((item) => (
                              <a
                                key={item.key}
                                href={socialLinks[item.key]}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Follow Educational Downloadable Ebook on ${item.label}`}
                                title={item.label}
                                className={`w-9 h-9 rounded-full text-white shadow-sm flex items-center justify-center transition-all duration-200 hover:scale-110 hover:-translate-y-0.5 ${item.className}`}
                              >
                                {item.icon}
                              </a>
                            ))}
                          </div>
                        </FooterSectionCard>
                      )}
                    </div>
                  </div>
                </div>

                {/* Bottom Wavy Pastel Baby-Blue Strip */}
                <div className="relative z-10 w-full leading-none">
                  <svg
                    viewBox="0 0 1440 46"
                    preserveAspectRatio="none"
                    className="w-full h-7 sm:h-9 block"
                    aria-hidden="true"
                  >
                    <path
                      d="M0,26 C260,4 520,38 780,18 C1040,0 1260,34 1440,18 L1440,46 L0,46 Z"
                      fill="#CFE6FF"
                    />
                  </svg>

                  <div className="bg-[#CFE6FF] py-4 sm:py-5 border-t border-[#C4DDF9]" data-footer-bottom-bar="true">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center text-center">
                      <div className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-sm font-semibold text-[#0F2744]">
                        <span>
                          © {new Date().getFullYear()} {settings.siteName || 'Educational Downloadable Ebook'}. All rights reserved.
                        </span>
                        <span className="hidden sm:inline-block w-px h-4 bg-[#0F2744]/25" aria-hidden="true" />
                        <span>
                          Made for Creative Kids
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
        </footer>
      </>
    );
}
