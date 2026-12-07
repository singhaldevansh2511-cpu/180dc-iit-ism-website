import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Copy,
  Linkedin,
  Mail,
  Send,
  Users,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { SITE_CONFIG } from '../data/siteConfig';

type EnquiryType =
  | 'Client Consulting Partnership'
  | 'NGO / Social Enterprise Support'
  | 'Recruitment & Student Enquiry'
  | 'Workshop / Speaking / Media'
  | 'General Enquiry';

interface FormState {
  name: string;
  email: string;
  organisation: string;
  enquiryType: EnquiryType;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  organisation?: string;
  message?: string;
}

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const intent = searchParams.get('intent');

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    organisation: '',
    enquiryType:
      intent === 'recruitment'
        ? 'Recruitment & Student Enquiry'
        : 'Client Consulting Partnership',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'validated_ready' | 'submitted' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (intent === 'recruitment') {
      setForm((prev) => ({
        ...prev,
        enquiryType: 'Recruitment & Student Enquiry',
      }));
    } else if (intent === 'partner') {
      setForm((prev) => ({
        ...prev,
        enquiryType: 'Client Consulting Partnership',
      }));
    }
  }, [intent]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.organisation.trim()) {
      next.organisation = 'Please enter your organisation or institute.';
    }
    if (!form.message.trim() || form.message.trim().length < 15) {
      next.message = 'Please include a brief summary of at least 15 characters.';
    }
    return next;
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[${form.enquiryType}] ${form.organisation} — ${form.name}`
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\nOrganisation: ${form.organisation}\nEnquiry Type: ${form.enquiryType}\n\nMessage:\n${form.message}`
    );
    return `mailto:${SITE_CONFIG.contact.generalEmail}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setStatusMessage('Please correct the highlighted fields before continuing.');
      return;
    }

    if (SITE_CONFIG.contact.formEndpoint) {
      try {
        const res = await fetch(SITE_CONFIG.contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus('submitted');
        setStatusMessage(
          'Your enquiry has been submitted to 180DC IIT (ISM) Dhanbad.'
        );
      } catch {
        setStatus('error');
        setStatusMessage(
          `Unable to reach the form endpoint. Please email ${SITE_CONFIG.contact.generalEmail} directly.`
        );
      }
      return;
    }

    setStatus('validated_ready');
    setStatusMessage(
      `Your enquiry brief is ready. Click "Send via Email Client" below to send directly to ${SITE_CONFIG.contact.generalEmail}, or copy the formatted message.`
    );
  };

  const handleCopySummary = async () => {
    const text = `To: ${SITE_CONFIG.contact.generalEmail}\nName: ${form.name}\nEmail: ${form.email}\nOrganisation: ${form.organisation}\nEnquiry: ${form.enquiryType}\n\n${form.message}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <PageMeta
        title="Contact Us"
        description="Contact 180 Degrees Consulting IIT (ISM) Dhanbad at iitism@180dc.org or connect with Business Development Directors Tanya Singh and Aakarsh Singh."
      />

      <section className="border-b border-forest/15 bg-forest text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="max-w-3xl">
            <div className="font-mono text-xs uppercase tracking-widestCaps text-brand-lime">
              Client Enquiries &amp; Collaborations
            </div>
            <h1 className="mt-3 font-serif text-4xl font-medium sm:text-5xl">
              Let&apos;s build measurable{' '}
              <span className="italic text-brand-lime">impact together.</span>
            </h1>
            <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
              Reach our Business Development team to scope a consulting engagement, explore institutional partnerships, or enquire about student recruitment.
            </p>

            {/* Two Separate CTAs */}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#enquiry-form"
                onClick={() =>
                  setForm((prev) => ({
                    ...prev,
                    enquiryType: 'Client Consulting Partnership',
                  }))
                }
                className="inline-flex items-center gap-2 bg-brand px-5 py-3 text-xs font-semibold uppercase tracking-wider text-forest-deep hover:bg-brand-lime"
              >
                <Briefcase className="h-4 w-4" />
                <span>Partner With Us</span>
              </a>
              <Link
                to="/recruitment"
                className="inline-flex items-center gap-2 border border-white/30 bg-white/5 px-5 py-3 text-xs font-semibold uppercase tracking-wider text-white hover:border-brand-lime hover:bg-white/10"
              >
                <Users className="h-4 w-4 text-brand-lime" />
                <span>Join Our Team</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Left Verified Contact Directory */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-forest/15 bg-white p-6 sm:p-8">
                <div className="font-mono text-xs uppercase tracking-widestCaps text-forest">
                  Official Chapter Channels
                </div>
                <h2 className="mt-2 font-serif text-2xl font-medium text-charcoal">
                  Direct Contact Details
                </h2>

                <div className="mt-6 space-y-4">
                  <a
                    href={`mailto:${SITE_CONFIG.contact.generalEmail}`}
                    className="flex items-center justify-between border border-forest/15 bg-paper p-4 transition-colors hover:border-forest"
                  >
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 text-forest" />
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-widestCaps text-charcoal-subtle">
                          General Email
                        </div>
                        <div className="text-sm font-semibold text-charcoal">
                          {SITE_CONFIG.contact.generalEmail}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-forest" />
                  </a>

                  <a
                    href={SITE_CONFIG.contact.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between border border-forest/15 bg-paper p-4 transition-colors hover:border-forest"
                  >
                    <div className="flex items-center gap-3">
                      <Linkedin className="h-5 w-5 text-forest" />
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-widestCaps text-charcoal-subtle">
                          LinkedIn
                        </div>
                        <div className="text-sm font-semibold text-charcoal">
                          {SITE_CONFIG.contact.linkedinLabel}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-forest" />
                  </a>
                </div>
              </div>

              {/* Verified Business Development Directors */}
              <div className="border border-forest/15 bg-white p-6 sm:p-8">
                <div className="font-mono text-xs uppercase tracking-widestCaps text-forest">
                  Client Partnerships
                </div>
                <h3 className="mt-1 text-lg font-semibold text-charcoal">
                  Business Development Directors
                </h3>

                <div className="mt-5 space-y-4">
                  {SITE_CONFIG.contact.directors.map((dir) => (
                    <div
                      key={dir.email}
                      className="border border-forest/15 bg-paper p-4"
                    >
                      <div className="text-base font-semibold text-charcoal">
                        {dir.name}
                      </div>
                      <div className="text-xs text-forest">{dir.role}</div>
                      <div className="mt-3 flex flex-wrap gap-3 text-xs">
                        <a
                          href={`mailto:${dir.email}`}
                          className="inline-flex items-center gap-1.5 font-medium text-charcoal hover:text-forest hover:underline"
                        >
                          <Mail className="h-3.5 w-3.5 text-forest" />
                          {dir.email}
                        </a>
                        <a
                          href={dir.linkedinUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-forest hover:underline"
                        >
                          <Linkedin className="h-3.5 w-3.5" />
                          <span>LinkedIn</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Enquiry Form */}
            <div id="enquiry-form" className="lg:col-span-7">
              <div className="border border-forest/20 bg-white p-6 sm:p-8 lg:p-10">
                <div className="border-b border-forest/10 pb-5">
                  <div className="font-mono text-xs uppercase tracking-widestCaps text-forest">
                    Enquiry Brief
                  </div>
                  <h2 className="mt-1 font-serif text-3xl font-medium text-charcoal">
                    Send an Enquiry
                  </h2>
                  <p className="mt-2 text-sm text-charcoal-muted">
                    Complete the brief below to validate your enquiry and prepare a direct email to{' '}
                    <span className="font-medium text-forest">
                      {SITE_CONFIG.contact.generalEmail}
                    </span>
                    .
                  </p>
                </div>

                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
                      >
                        Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) =>
                          setForm({ ...form, name: e.target.value })
                        }
                        placeholder="Your full name"
                        className="mt-2 w-full border border-forest/25 bg-paper px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs text-red-700">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
                      >
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) =>
                          setForm({ ...form, email: e.target.value })
                        }
                        placeholder="you@organisation.org"
                        className="mt-2 w-full border border-forest/25 bg-paper px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
                      >
                        Organisation *
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={form.organisation}
                        onChange={(e) =>
                          setForm({ ...form, organisation: e.target.value })
                        }
                        placeholder="Organisation / Venture / Institute"
                        className="mt-2 w-full border border-forest/25 bg-paper px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
                      />
                      {errors.organisation && (
                        <p className="mt-1 text-xs text-red-700">
                          {errors.organisation}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-type"
                        className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
                      >
                        Enquiry Type
                      </label>
                      <select
                        id="contact-type"
                        value={form.enquiryType}
                        onChange={(e) =>
                          setForm({
                            ...form,
                            enquiryType: e.target.value as EnquiryType,
                          })
                        }
                        className="mt-2 w-full border border-forest/25 bg-paper px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
                      >
                        <option value="Client Consulting Partnership">
                          Client Consulting Partnership
                        </option>
                        <option value="NGO / Social Enterprise Support">
                          NGO / Social Enterprise Support
                        </option>
                        <option value="Recruitment & Student Enquiry">
                          Recruitment &amp; Student Enquiry
                        </option>
                        <option value="Workshop / Speaking / Media">
                          Workshop / Speaking / Media
                        </option>
                        <option value="General Enquiry">General Enquiry</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) =>
                        setForm({ ...form, message: e.target.value })
                      }
                      placeholder="Briefly describe your challenge, timeline, or enquiry..."
                      className="mt-2 w-full border border-forest/25 bg-paper px-3.5 py-2.5 text-sm text-charcoal focus:border-forest focus:bg-white focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs text-red-700">{errors.message}</p>
                    )}
                  </div>

                  {status !== 'idle' && (
                    <div
                      role="status"
                      className={`border p-4 text-sm ${
                        status === 'error'
                          ? 'border-red-300 bg-red-50 text-red-900'
                          : 'border-forest/25 bg-brand-tint text-charcoal'
                      }`}
                    >
                      <div className="flex items-start gap-2.5">
                        {status === 'error' ? (
                          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
                        ) : (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-forest" />
                        )}
                        <div>
                          <p>{statusMessage}</p>
                          {status === 'validated_ready' && (
                            <div className="mt-3 flex flex-wrap gap-3">
                              <a
                                href={buildMailtoHref()}
                                className="inline-flex items-center gap-2 bg-forest px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-forest-deep"
                              >
                                <Send className="h-3.5 w-3.5 text-brand-lime" />
                                <span>Send via Email Client</span>
                              </a>
                              <button
                                type="button"
                                onClick={handleCopySummary}
                                className="inline-flex items-center gap-2 border border-forest/25 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-charcoal hover:border-forest"
                              >
                                <Copy className="h-3.5 w-3.5" />
                                <span>
                                  {copied ? 'Copied!' : 'Copy Enquiry Summary'}
                                </span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-forest/10 pt-5">
                    <span className="text-xs text-charcoal-subtle">
                      Enquiries are directed to{' '}
                      <span className="font-medium text-forest">
                        {SITE_CONFIG.contact.generalEmail}
                      </span>
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-forest-deep"
                    >
                      <Send className="h-3.5 w-3.5 text-brand-lime" />
                      <span>Prepare &amp; Validate Enquiry</span>
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
