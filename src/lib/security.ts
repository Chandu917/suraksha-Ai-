export type Finding = { ok: boolean; text: string };
export type UrlResult = { score: number; level: 'High risk' | 'Caution' | 'Lower risk'; host: string; findings: Finding[] };

export function analyzeUrl(raw: string): UrlResult {
  const value = raw.trim();
  if (!value) return { score: 0, level: 'Lower risk', host: '', findings: [] };
  let url: URL | null = null;
  try { url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`); } catch { /* handled */ }
  if (!url || !url.hostname.includes('.')) {
    return { score: 100, level: 'High risk', host: value, findings: [{ ok: false, text: 'This does not parse as a valid web address. Do not open it.' }] };
  }
  const host = url.hostname.toLowerCase();
  const findings: Finding[] = [];
  let score = 0;
  const add = (bad: boolean, points: number, text: string) => { if (bad) score += points; findings.push({ ok: !bad, text }); };
  add(url.protocol !== 'https:', 25, url.protocol === 'https:' ? 'Uses HTTPS encryption.' : 'No HTTPS — anything you enter can be intercepted.');
  const isIp = /^\d+\.\d+\.\d+\.\d+$/.test(host);
  add(isIp, 30, isIp ? 'Raw IP address instead of a named site — a classic phishing trick.' : 'Named host, not a raw IP address.');
  add(host.includes('xn--'), 25, host.includes('xn--') ? 'Punycode host — possible look-alike domain impersonating a brand.' : 'No punycode look-alike marker.');
  const hyphens = (host.match(/-/g) || []).length;
  add(hyphens >= 3, 15, hyphens >= 3 ? 'Many hyphens — common in fake brand domains.' : 'Hyphen count looks normal.');
  const bait = /login|verify|secure|update|free|prize|otp|bank|kyc|reward|claim/.test(host + url.pathname.toLowerCase());
  add(bait, 20, bait ? 'Urgency / credential words in the link (login, verify, OTP, prize…).' : 'No urgency or credential bait words.');
  add(value.includes('@'), 25, value.includes('@') ? '@ in the link can hide the real destination.' : 'No @ destination trick.');
  const riskyTld = /\.(zip|mov|top|click|xyz|support|live|online|site)$/.test(host);
  add(riskyTld, 15, riskyTld ? 'Domain ending with high abuse rates — extra caution.' : 'Domain ending is not in the high-abuse set checked here.');
  const subdomains = host.split('.').length - 2;
  add(subdomains >= 3, 10, subdomains >= 3 ? 'Many subdomains — the real owner is the part just before the ending.' : 'Subdomain depth looks normal.');
  score = Math.min(100, score);
  return { score, level: score >= 50 ? 'High risk' : score >= 25 ? 'Caution' : 'Lower risk', host, findings };
}

export type PasswordResult = { score: number; label: string; checks: Finding[]; entropyBits: number };
export function analyzePassword(pw: string): PasswordResult {
  const checks: Finding[] = [
    { ok: pw.length >= 14, text: 'At least 14 characters' },
    { ok: /[a-z]/.test(pw) && /[A-Z]/.test(pw), text: 'Upper and lower case letters' },
    { ok: /\d/.test(pw), text: 'Contains a number' },
    { ok: /[^A-Za-z0-9]/.test(pw), text: 'Contains a symbol' },
    { ok: !/(password|1234|qwerty|admin|india|letmein|welcome)/i.test(pw), text: 'No common word attackers try first' },
    { ok: !/(.)\1{2,}/.test(pw), text: 'No repeated-character run (aaa, 111)' },
  ];
  let pool = 0;
  if (/[a-z]/.test(pw)) pool += 26;
  if (/[A-Z]/.test(pw)) pool += 26;
  if (/\d/.test(pw)) pool += 10;
  if (/[^A-Za-z0-9]/.test(pw)) pool += 33;
  // Rough estimate only; capped because dictionary words carry less entropy than random characters.
  const entropyBits = pw && pool ? Math.min(100, Math.round(pw.length * Math.log2(pool) * 0.72)) : 0;
  const score = pw ? Math.round((checks.filter(c => c.ok).length / checks.length) * 100) : 0;
  const label = !pw ? 'Not tested' : score >= 85 ? 'Strong' : score >= 60 ? 'Good' : score >= 35 ? 'Weak' : 'Very weak';
  return { score, label, checks, entropyBits };
}

export function generatePassphrase(): string {
  const words = ['river','ledger','monsoon','signal','harbour','velvet','orbit','saffron','cipher','meadow','lantern','banyan','compass','marble','willow','falcon'];
  const rand = (n: number) => {
    const a = new Uint32Array(1);
    crypto.getRandomValues(a);
    return a[0] % n;
  };
  const pick = () => words[rand(words.length)];
  return `${pick()}-${pick()}-${pick()}-${10 + rand(90)}!`;
}

/* Local history — only metadata, never passwords or full URLs with query strings */
export type ScanRecord = { host: string; score: number; level: string; at: number };
export type PwRecord = { score: number; label: string; at: number };
const SCAN_KEY = 'suraksha_scans';
const PW_KEY = 'suraksha_pw_checks';

export function loadScans(): ScanRecord[] {
  try { return JSON.parse(localStorage.getItem(SCAN_KEY) || '[]'); } catch { return []; }
}
export function saveScan(r: ScanRecord) {
  try { localStorage.setItem(SCAN_KEY, JSON.stringify([r, ...loadScans()].slice(0, 50))); } catch { /* private mode */ }
}
export function loadPwChecks(): PwRecord[] {
  try { return JSON.parse(localStorage.getItem(PW_KEY) || '[]'); } catch { return []; }
}
export function savePwCheck(r: PwRecord) {
  try { localStorage.setItem(PW_KEY, JSON.stringify([r, ...loadPwChecks()].slice(0, 50))); } catch { /* private mode */ }
}
