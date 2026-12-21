'use client';

import { useEffect, useRef, useState } from 'react';
import { profile } from '../content';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

export default function ContactSection({ isActive }: { isActive: boolean }) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    },
    [],
  );
  async function copyEmail() {
    if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
    copyTimeoutRef.current = setTimeout(() => setCopyStatus('idle'), 5000);
  }

  return (
    <section
      className={`contact section page-panel ${isActive ? 'is-active' : ''}`}
      id="contact"
      tabIndex={-1}
    >
      <span className="eyebrow section-index">04 / WHAT’S NEXT?</span>
      <div className="contact-main">
        <h2>
          Have a good idea?
          <br />
          Let’s <span className="serif">make it real.</span>
        </h2>
        <a
          className="contact-circle"
          href={`mailto:${profile.email}`}
          aria-label={`Email ${profile.name}`}
        >
          <ArrowUpRight size={38} />
        </a>
      </div>
      <div className="contact-bottom">
        <div>
          <a href={`mailto:${profile.email}`} className="email">
            {profile.email}
          </a>
          <button className="copy-button" onClick={copyEmail} aria-label="Copy email address">
            {copyStatus === 'copied' ? <Check size={16} /> : <Copy size={16} />}
          </button>
          <span className="copy-feedback" role="status">
            {copyStatus === 'copied'
              ? 'Copied!'
              : copyStatus === 'error'
                ? 'Copy unavailable. Select the email address to copy it.'
                : ''}
          </span>
        </div>
        <div className="social-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub <ArrowUpRight size={13} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </section>
  );
}
