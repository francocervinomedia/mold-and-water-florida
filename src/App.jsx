// ==============================================================
// HOME SERVICE LANDING — INDY ROOFTOPS LLC
// Generado para: Franco — Go Surge Digital
// Cliente: Mitchel Dotson / Indy Rooftops LLC
// Rubro: Roofing
// Ubicación: Indianapolis, IN
// ==============================================================

import { useState } from 'react';
import {
  Phone,
  Mail,
  CheckCircle,
  AlertTriangle,
  Zap,
  Clock,
  ArrowRight,
  TrendingUp,
  Shield,
  Star,
  MapPin,
  ChevronDown,
} from 'lucide-react';

// ╔══════════════════════════════════════════════════════════════╗
// ║                     CONFIG DEL CLIENTE                      ║
// ║              MOLD AND WATER FLORIDA — PALM BEACH             ║
// ╚══════════════════════════════════════════════════════════════╝

const CLIENT_CONFIG = {
  // ── DATOS BÁSICOS ──────────────────────────────────────────────
  businessName: 'Mold and Water Florida',
  tagline: 'Palm Beach Gardens’ 5.0★ Water & Mold Restoration Experts',
  location: 'Palm Beach Gardens, FL — Serving the Treasure Coast',
  phone: '561-221-2335',
  email: 'contactus@moldandwaterflorida.com',
  ownerName: 'Rob',

  // ── BRANDING ───────────────────────────────────────────────────
  logoUrl:
    'https://lirp.cdn-website.com/6986f6cb/dms3rep/multi/opt/Screenshot-2025-03-20-113758-226w.png',
  primaryColor: '#004B87', // Azul Florida Corporativo
  primaryColorDark: '#00335d',
  accentColor: '#00A859', // Verde Mold/Clean Safe

  // ── HERO SECTION ───────────────────────────────────────────────
  heroImage:
    'https://i.ibb.co/cStBNbRV/Chat-GPT-Image-21-abr-2026-02-14-15-p-m.png',
  heroHeadline: 'Certified Restoration. Award-Winning Service.',
  heroSubheadline:
    'Palm Beach’s 2025 Angi Super Service Award Winner. We provide expert mold remediation and water damage response with the precision your home deserves.',
  heroBadge: '🏆 2025 Angi Super Service Award Winner',

  // ── AUDIT SECTION ──────────────────────────────────────────────
  auditTitle: 'Your Brand Authority is Leaking.',
  auditSubtitle:
    'You have the awards, but your digital presence looks like a generic lead-broker.',
  auditItems: [
    {
      severity: 'critical',
      title: 'Generic Domain Strategy (Loss of Trust)',
      detail:
        'Running ads to generic lead-gen domains kills brand trust. Homeowners in Palm Beach want to know they are hiring Rob and his local team, not a national call center. This prototype restores your brand identity.',
      icon: 'shield',
    },
    {
      severity: 'critical',
      title: 'Hidden Award Authority (Low Conversion)',
      detail:
        'Your Angi Super Service Award is a massive trust asset, but it’s buried. We lead with your 2025 win to instantly crush the competition’s credibility gap.',
      icon: 'zap',
    },
    {
      severity: 'warning',
      title: 'Third-Party URL Friction',
      detail:
        'Complex URL structures from generic builders increase bounce rates on mobile. We created a zero-friction, ultra-fast environment optimized for immediate emergency calls.',
      icon: 'alert',
    },
  ],

  // ── SOLUCIÓN ───────────────────────────────────────────────────
  solutionTitle: 'The Palm Beach Authority Funnel',
  solutionSubtitle:
    'Designed to convert high-intent Palm Beach traffic into booked jobs.',
  solutionItems: [
    {
      title: 'Brand-First Conversion',
      description:
        'A dedicated environment that shouts "Mold and Water Florida". No generic forms, no middlemen—just a direct path to your expert service.',
      stat: '100%',
      statLabel: 'brand trust',
    },
    {
      title: 'Angi-Powered Trust',
      description:
        'We weaponize your Super Service Award status. This level of social proof makes you the "safe choice" for high-ticket mold remediation jobs.',
      stat: '2025',
      statLabel: 'Award Winner',
    },
    {
      title: 'Mobile Dispatch Mastery',
      description:
        'Optimized for the Florida homeowner. High-visibility buttons and 1-tap calling designed to capture leads before they scroll to the next competitor.',
      stat: '5.0',
      statLabel: 'star rating',
    },
  ],

  // ── TRUST / SOCIAL PROOF ───────────────────────────────────────
  stats: [
    { value: '5.0★', label: 'Google Rating' },
    { value: 'Angi', label: 'Award Winner' },
    { value: 'Local', label: 'Family Owned' },
    { value: '24/7', label: 'Emergency Ready' },
  ],
  certifications: [
    'IICRC Certified Water Restoration',
    'Licensed Florida Mold Remediation',
    'Direct Insurance Billing Experts',
    '2025 Angi Super Service Award Winner',
  ],

  // ── CTA FINAL ──────────────────────────────────────────────────
  ctaHeadline: 'Rob, Stop Paying for Clicks That Don’t Trust Your Brand.',
  ctaBody:
    "You’ve earned your reputation in Palm Beach. Don't let a generic, slow website cap your growth. Let’s show you how a high-authority funnel can double your local lead volume this month.",
  ctaButtonText: 'Get My Authority Audit',
  ctaSecondaryText: 'Or call for dispatch:',

  // ── FAQ ────────────────────────────────────────────────────────
  faqItems: [
    {
      q: 'Do you offer 24/7 emergency water damage response in Palm Beach?',
      a: 'Yes. We are available 24 hours a day, 7 days a week for any water or flood emergency in Palm Beach Gardens and surrounding areas.',
    },
    {
      q: 'Are you fully licensed and insured for mold remediation?',
      a: 'Absolutely. Mold and Water Florida is a fully licensed and insured Florida state mold remediation specialist, ensuring your property is in safe hands.',
    },
    {
      q: 'Do you work directly with my insurance company?',
      a: 'Yes! We handle the entire insurance process for you, providing detailed documentation and billing your provider directly for a stress-free experience.',
    },
  ],
};

// ╔══════════════════════════════════════════════════════════════╗
// ║              FIN CONFIG — NO TOCAR ABAJO                    ║
// ╚══════════════════════════════════════════════════════════════╝

// Helpers
const hex = (color, alpha = 1) => {
  const r = parseInt(color.slice(1, 3), 16);
  const g = parseInt(color.slice(3, 5), 16);
  const b = parseInt(color.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const severityConfig = {
  critical: {
    bg: 'bg-red-50',
    border: 'border-red-200',
    badge: 'bg-red-100 text-red-700',
    badgeText: 'Critical',
    iconColor: 'text-red-500',
  },
  warning: {
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    badge: 'bg-amber-100 text-amber-700',
    badgeText: 'Needs Fix',
    iconColor: 'text-amber-500',
  },
  info: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    badge: 'bg-blue-100 text-blue-700',
    badgeText: 'Improvement',
    iconColor: 'text-blue-500',
  },
};

const AuditIcon = ({ icon, className }) => {
  const props = { size: 22, className };
  if (icon === 'alert') return <AlertTriangle {...props} />;
  if (icon === 'zap') return <Zap {...props} />;
  if (icon === 'map') return <MapPin {...props} />;
  if (icon === 'shield') return <Shield {...props} />;
  return <AlertTriangle {...props} />;
};

const FaqItem = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors"
      >
        <span className="font-semibold text-gray-900 text-base">{q}</span>
        <ChevronDown
          size={20}
          className={`text-gray-400 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>
      {open && (
        <div className="px-6 pb-4 border-t border-gray-100 bg-gray-50/50">
          <p className="text-gray-600 leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
};

export default function App() {
  const c = CLIENT_CONFIG;
  const primary = c.primaryColor;
  const accent = c.accentColor;

  return (
    <div
      className="min-h-screen bg-white font-sans text-gray-900"
      style={{ fontFamily: "'DM Sans', sans-serif" }}
    >
      {/* ─── STICKY HEADER ────────────────────────────────────────── */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {c.logoUrl ? (
              <img
                src={c.logoUrl}
                alt={c.businessName}
                className="h-14 w-auto object-contain"
              />
            ) : (
              <span className="font-bold text-lg" style={{ color: primary }}>
                {c.businessName}
              </span>
            )}
          </div>
          <a
            href={`tel:${c.phone}`}
            className="flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all text-white"
            style={{ backgroundColor: primary }}
          >
            <Phone size={16} />
            {c.phone}
          </a>
        </div>
      </header>

      {/* ─── HERO SECTION ─────────────────────────────────────────── */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-gray-900 to-gray-800 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `url(${c.heroImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-black/50" />

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          <div className="max-w-2xl">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-6 backdrop-blur-sm"
              style={{ backgroundColor: hex(primary, 0.2), color: '#fff' }}
            >
              <Zap size={13} />
              {c.heroBadge}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 leading-tight">
              {c.heroHeadline}
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-xl leading-relaxed">
              {c.heroSubheadline}
            </p>
            <a
              href={`tel:${c.phone}`}
              className="inline-flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-base transition-transform hover:scale-[1.02] text-white" // <--- CAMBIADO A text-white
              style={{ backgroundColor: primary }} // Mantené el color primary (el azul)
            >
              <Phone size={20} />
              Call Now — Free Inspection
            </a>
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ────────────────────────────────────────────── */}
      <section className="bg-gray-50 py-12 border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {c.stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold" style={{ color: primary }}>
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── AUDIT SECTION ────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4"
              style={{ backgroundColor: hex(primary, 0.1), color: primary }}
            >
              <AlertTriangle size={13} />
              AUDIT FINDINGS
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              {c.auditTitle}
            </h2>
            <p className="text-gray-500 text-lg">{c.auditSubtitle}</p>
          </div>

          <div className="space-y-4">
            {c.auditItems.map((item) => {
              const s = severityConfig[item.severity];
              return (
                <div
                  key={item.title}
                  className={`${s.bg} ${s.border} border rounded-2xl p-6`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`mt-0.5 flex-shrink-0 ${s.iconColor}`}>
                      <AuditIcon icon={item.icon} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="font-semibold text-gray-900 text-base">
                          {item.title}
                        </h3>
                        <span
                          className={`text-xs font-semibold px-2 py-0.5 rounded-full ${s.badge}`}
                        >
                          {s.badgeText}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Callout */}
          <div
            className="mt-8 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            style={{
              backgroundColor: hex(primary, 0.07),
              border: `1px solid ${hex(primary, 0.2)}`,
            }}
          >
            <div>
              <p className="font-semibold text-gray-900">
                These aren't opinions — these are measurable leaks in your
                roofing funnel.
              </p>
              <p className="text-sm text-gray-500 mt-1">
                We can fix all of the above. Want us to show you exactly how?
              </p>
            </div>
            <a
              href={`tel:${c.phone}`}
              className="flex-shrink-0 flex items-center gap-2 px-5 py-3 rounded-xl text-white text-sm font-semibold transition-opacity hover:opacity-90"
              style={{ backgroundColor: primary }}
            >
              Talk to Us
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ─── SOLUTION SECTION ─────────────────────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold mb-4"
              style={{ backgroundColor: hex(primary, 0.1), color: primary }}
            >
              <CheckCircle size={13} />
              THE SOLUTION
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              {c.solutionTitle}
            </h2>
            <p className="text-gray-500 text-lg">{c.solutionSubtitle}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {c.solutionItems.map((item, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: hex(primary, 0.1) }}
                >
                  <TrendingUp size={22} style={{ color: primary }} />
                </div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span
                    className="text-3xl font-bold"
                    style={{ color: primary }}
                  >
                    {item.stat}
                  </span>
                  <span className="text-sm text-gray-400">
                    {item.statLabel}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 text-base mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {c.certifications.map((cert) => (
              <div
                key={cert}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-sm text-gray-600"
              >
                <CheckCircle size={14} style={{ color: primary }} />
                {cert}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ──────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              Common Questions
            </h2>
            <p className="text-gray-500">
              Everything {c.ownerName} gets asked before every roofing job.
            </p>
          </div>
          <div className="space-y-3">
            {c.faqItems.map((item) => (
              <FaqItem key={item.q} q={item.q} a={item.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA FINAL ────────────────────────────────────────── */}
      <section className="py-20" style={{ backgroundColor: primary }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-4 py-1.5 mb-6">
            <Clock size={14} className="text-white/80" />
            <span className="text-white/90 text-xs font-medium">
              Free audit — no obligation
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            {c.ctaHeadline}
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
            {c.ctaBody}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="mailto:francocervino.media@gmail.com?subject=Free Audit Request - Indy Rooftops"
              className="flex items-center gap-3 px-8 py-4 bg-white rounded-xl font-bold text-base transition-transform hover:scale-[1.02] shadow-lg"
              style={{ color: primary }}
            >
              <Mail size={20} />
              {c.ctaButtonText}
            </a>
          </div>

          <p className="text-white/60 text-sm mt-6">
            Questions?{' '}
            <a
              href="mailto:francocervino.media@gmail.com"
              className="text-white underline underline-offset-2 font-semibold"
            >
              Contact Our Support Team
            </a>
          </p>
        </div>
      </section>

      {/* ─── FOOTER ───────────────────────────────────────────── */}
      <footer className="bg-gray-900 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-white font-semibold text-sm">{c.businessName}</p>
            <p className="text-gray-400 text-xs mt-1">{c.location}</p>
          </div>
          <div className="flex items-center gap-6 text-xs text-gray-400">
            <a
              href={`tel:${c.phone}`}
              className="flex items-center gap-1.5 hover:text-gray-200"
            >
              <Phone size={13} /> {c.phone}
            </a>
            <span>·</span>
            <a href={`mailto:${c.email}`} className="hover:text-gray-200">
              {c.email}
            </a>
          </div>
          <p className="text-gray-600 text-xs">
            © {new Date().getFullYear()} {c.businessName}
          </p>
        </div>
      </footer>
    </div>
  );
}
