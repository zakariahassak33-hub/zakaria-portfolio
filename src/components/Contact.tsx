import React, { useState } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Send,
  CheckCircle2,
  Copy,
  Check,
  MapPin,
  Cpu,
  GraduationCap,
  ExternalLink,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { SpotlightCard } from './SpotlightCard';

export const Contact: React.FC = () => {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const { email: contactEmail, github, linkedin, formEndpoint } = PORTFOLIO_DATA.contact;

  const configuredChannels = [
    contactEmail && {
      key: 'email',
      label: 'Email',
      value: contactEmail,
      href: `mailto:${contactEmail}`,
      icon: <Mail className="h-4 w-4 text-orange-500" />,
    },
    github && {
      key: 'github',
      label: 'GitHub',
      value: github,
      href: github,
      icon: <Github className="h-4 w-4 text-orange-500" />,
    },
    linkedin && {
      key: 'linkedin',
      label: 'LinkedIn',
      value: linkedin,
      href: linkedin,
      icon: <Linkedin className="h-4 w-4 text-orange-500" />,
    },
  ].filter(Boolean) as Array<{
    key: string;
    label: string;
    value: string;
    href: string;
    icon: React.ReactNode;
  }>;

  const handleCopy = (key: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const formattedMessage = `From: ${name} (${email})\n\n${message}`;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (formEndpoint) {
      setStatus('submitting');
      try {
        const res = await fetch(formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ name, email, message }),
        });
        if (!res.ok) throw new Error('Submission failed');
        setStatus('submitted');
      } catch {
        setStatus('error');
        setErrorMessage('Could not deliver via form endpoint right now. Please try direct email.');
      }
      return;
    }

    if (contactEmail) {
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(formattedMessage);
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
      setStatus('submitted');
      return;
    }

    setStatus('submitted');
  };

  return (
    <section id="contact" className="relative bg-[#09090b] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeader
          index="07"
          label="Contact"
          title="Get in Touch"
          description="Open to software development collaborations, AI automation discussions, and learning opportunities."
          icon={<Mail className="h-3.5 w-3.5" />}
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            {configuredChannels.length > 0 ? (
              configuredChannels.map((ch) => (
                <SpotlightCard key={ch.key} className="px-4 py-3.5">
                  <div className="flex items-center justify-between gap-3">
                    <a
                      href={ch.href}
                      target={ch.key === 'email' ? undefined : '_blank'}
                      rel={ch.key === 'email' ? undefined : 'noreferrer'}
                      className="flex min-w-0 flex-1 items-center gap-3 group"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-orange-500/25 bg-orange-500/10">
                        {ch.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                          {ch.label}
                        </div>
                        <div className="flex items-center gap-1.5 truncate text-sm text-zinc-200 transition-colors group-hover:text-orange-400">
                          <span className="truncate">{ch.value}</span>
                          <ExternalLink className="h-3 w-3 shrink-0 opacity-60" />
                        </div>
                      </div>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopy(ch.key, ch.value)}
                      aria-label={`Copy ${ch.label}`}
                      className="shrink-0 rounded-lg border border-white/10 p-2 text-zinc-400 transition-colors hover:border-orange-500/40 hover:text-orange-400"
                    >
                      {copiedKey === ch.key ? (
                        <Check className="h-3.5 w-3.5 text-orange-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </SpotlightCard>
              ))
            ) : (
              <>
                <SpotlightCard className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-orange-500/25 bg-orange-500/10">
                      <MapPin className="h-4 w-4 text-orange-500" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        Location
                      </div>
                      <div className="text-sm text-zinc-200">{PORTFOLIO_DATA.location}</div>
                    </div>
                  </div>
                </SpotlightCard>

                <SpotlightCard className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-orange-500/25 bg-orange-500/10">
                      <GraduationCap className="h-4 w-4 text-orange-500" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        University
                      </div>
                      <div className="text-sm text-zinc-200">
                        UMBB — Computer Science
                      </div>
                    </div>
                  </div>
                </SpotlightCard>

                <SpotlightCard className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-orange-500/25 bg-orange-500/10">
                      <Cpu className="h-4 w-4 text-orange-500" />
                    </div>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        Collaboration Focus
                      </div>
                      <div className="text-sm text-zinc-200">
                        n8n Workflows · AI Agents · Web Dev
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </>
            )}
          </div>

          <div className="lg:col-span-7">
            <SpotlightCard className="p-6 sm:p-8">
              {status === 'submitted' ? (
                <div className="flex flex-col items-center justify-center py-6 text-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full border border-orange-500/40 bg-orange-500/10">
                    <CheckCircle2 className="h-7 w-7 text-orange-500" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-zinc-100">
                    {formEndpoint
                      ? 'Message Sent'
                      : contactEmail
                        ? 'Email Client Opened'
                        : 'Message Ready'}
                  </h3>
                  <p className="mt-2 max-w-md text-sm text-zinc-400">
                    {formEndpoint
                      ? `Thanks, ${name}. Your message has been delivered.`
                      : contactEmail
                        ? `Thanks, ${name}. Complete sending in your email app, or copy your formatted message below.`
                        : `Thanks, ${name}. Direct email delivery will activate once an email or form endpoint is added; you can copy your message below.`}
                  </p>

                  {!formEndpoint && (
                    <div className="mt-5 w-full max-w-md rounded-xl border border-white/10 bg-zinc-950 p-4 text-left">
                      <div className="flex items-center justify-between border-b border-white/10 pb-2 font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                        <span>Formatted Inquiry</span>
                        <button
                          type="button"
                          onClick={() => handleCopy('formatted', formattedMessage)}
                          className="inline-flex items-center gap-1 text-orange-400 hover:text-orange-300"
                        >
                          {copiedKey === 'formatted' ? (
                            <>
                              <Check className="h-3 w-3" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              Copy
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="mt-2.5 whitespace-pre-wrap font-sans text-xs text-zinc-300">
                        {formattedMessage}
                      </pre>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-6 rounded-lg border border-white/15 px-4 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-orange-500/50 hover:text-orange-300"
                  >
                    Write another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-zinc-400">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-zinc-950/90 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500/40"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-zinc-400">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-xl border border-white/10 bg-zinc-950/90 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-zinc-400">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message..."
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-zinc-950/90 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500/40"
                    />
                  </div>

                  {status === 'error' && errorMessage && (
                    <p className="text-xs text-red-400">{errorMessage}</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-3 text-sm font-semibold text-zinc-950 shadow-[0_0_20px_rgba(249,115,22,0.22)] transition-all hover:from-orange-400 hover:to-orange-500 disabled:opacity-60"
                  >
                    <Send className="h-4 w-4" />
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </button>
                </form>
              )}
            </SpotlightCard>
          </div>
        </div>
      </div>
    </section>
  );
};
