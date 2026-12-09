import React, { useEffect, useState } from 'react';
import { KeyRound, ShieldAlert } from 'lucide-react';

interface Props {
  title: string;
  description: string;
}

const SAMPLE_JWT =
  'eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJzdWIiOiJ1c2VyXzQyIiwicm9sZSI6ImFkbWluIiwiZXhwIjoxNzAwMDAwMDAwfQ.';

function decodeBase64Url(str: string): string {
  try {
    const padded = str.replace(/-/g, '+').replace(/_/g, '/').padEnd(Math.ceil(str.length / 4) * 4, '=');
    return JSON.stringify(JSON.parse(atob(padded)), null, 2);
  } catch {
    return 'Invalid Base64URL JSON segment';
  }
}

export const SecurityInspector: React.FC<Props> = ({ title, description }) => {
  const [tab, setTab] = useState<'jwt' | 'entropy'>('jwt');
  const [jwtInput, setJwtInput] = useState<string>(SAMPLE_JWT);
  const [secretInput, setSecretInput] = useState<string>('TUM-Security-2026!');
  const [sha256Hex, setSha256Hex] = useState<string>('');

  useEffect(() => {
    let active = true;
    async function computeHash() {
      const enc = new TextEncoder().encode(secretInput);
      const buf = await crypto.subtle.digest('SHA-256', enc);
      const hex = Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
      if (active) setSha256Hex(hex);
    }
    computeHash();
    return () => {
      active = false;
    };
  }, [secretInput]);

  const jwtParts = jwtInput.trim().split('.');
  const decodedHeader = jwtParts[0] ? decodeBase64Url(jwtParts[0]) : '';
  const decodedPayload = jwtParts[1] ? decodeBase64Url(jwtParts[1]) : '';

  const jwtFindings: string[] = [];
  if (decodedHeader.includes('"alg": "none"') || decodedHeader.includes('"alg":"none"')) {
    jwtFindings.push('CRITICAL: Unsecured "alg: none" signature bypass detected.');
  }
  if (!jwtParts[2] || jwtParts[2].length === 0) {
    jwtFindings.push('HIGH: Missing cryptographic signature segment.');
  }
  if (decodedPayload.includes('"exp"')) {
    jwtFindings.push('INFO: Token contains an expiration (exp) claim.');
  } else if (jwtParts.length >= 2) {
    jwtFindings.push('MEDIUM: Token lacks an expiration (exp) claim.');
  }

  const calcEntropy = (s: string) => {
    if (!s) return 0;
    let pool = 0;
    if (/[a-z]/.test(s)) pool += 26;
    if (/[A-Z]/.test(s)) pool += 26;
    if (/[0-9]/.test(s)) pool += 10;
    if (/[^a-zA-Z0-9]/.test(s)) pool += 32;
    return Math.round(s.length * Math.log2(Math.max(pool, 1)));
  };
  const entropyBits = calcEntropy(secretInput);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <KeyRound className="h-5 w-5 text-sky-400" />
          <h3 className="text-lg font-semibold text-white">{title}</h3>
        </div>
        <div className="flex rounded-lg border border-slate-800 bg-slate-950 p-0.5 text-xs font-mono">
          <button
            onClick={() => setTab('jwt')}
            className={`rounded-md px-3 py-1 transition ${
              tab === 'jwt' ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            JWT Auditor
          </button>
          <button
            onClick={() => setTab('entropy')}
            className={`rounded-md px-3 py-1 transition ${
              tab === 'entropy' ? 'bg-sky-500/20 text-sky-300' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Entropy & SHA-256
          </button>
        </div>
      </div>
      <p className="mb-5 text-sm text-slate-400">{description}</p>

      {tab === 'jwt' ? (
        <div className="space-y-4">
          <textarea
            rows={2}
            value={jwtInput}
            onChange={(e) => setJwtInput(e.target.value)}
            placeholder="Paste JWT token here..."
            className="w-full rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-xs text-slate-200 focus:border-sky-500 focus:outline-none"
          />
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <div className="mb-1 font-mono text-xs text-slate-400">Decoded Header</div>
              <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-xs text-emerald-300">
                {decodedHeader}
              </pre>
            </div>
            <div>
              <div className="mb-1 font-mono text-xs text-slate-400">Decoded Payload</div>
              <pre className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950 p-3 font-mono text-xs text-sky-300">
                {decodedPayload}
              </pre>
            </div>
          </div>
          <div className="space-y-1.5">
            {jwtFindings.map((f, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 font-mono text-xs text-amber-200"
              >
                <ShieldAlert className="h-4 w-4 shrink-0 text-amber-400" />
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="mb-1 block font-mono text-xs text-slate-400">
              Test Passphrase / Secret Input
            </label>
            <input
              type="text"
              value={secretInput}
              onChange={(e) => setSecretInput(e.target.value)}
              className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 font-mono text-sm text-slate-100 focus:border-sky-500 focus:outline-none"
            />
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
              <div className="text-xs text-slate-400">Estimated Keyspace Entropy</div>
              <div className="mt-1 font-mono text-xl font-bold text-emerald-400">
                {entropyBits} bits{' '}
                <span className="text-xs font-normal text-slate-400">
                  ({entropyBits >= 80 ? 'Strong' : entropyBits >= 50 ? 'Moderate' : 'Weak'})
                </span>
              </div>
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-950 p-3">
              <div className="text-xs text-slate-400">Web Crypto SHA-256 Digest</div>
              <div className="mt-1 break-all font-mono text-xs text-sky-300">{sha256Hex}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
