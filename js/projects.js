/* =========================================================
   PROJECT CONTENT — shared by the landing page and project pages.
   Edit names, briefs, details and icons here.
   ========================================================= */
var PROJECTS = [
  {
    id: 'aco', tag: "All your compliance, one platform.", num: '01', name: 'ACO', full: "Aman's Compliance Office", area: 'Compliance', featured: true,
    facts: ['AI brief on every person and company', 'Options, bonds, funds, IPOs and private placements', 'Communications surveillance in six languages'],
    status: 'v6.1 live · v6.2 tested',
    short: 'A compliance platform for employee trading, communications and third parties — now with an AI brief.',
    statusShort: 'v6.1 live · v6.2 tested',
    overview: "ACO is a working compliance platform demo. It covers pre-clearance, trade and communications surveillance, insider lists, gifts, outside activities, attestations, third parties, cases and a board report. Version 6.2 adds an AI brief that sums up everything open on a person or company, and extends every rule to options, bonds, funds, IPOs and private placements.",
    caps: ['Pre-clearance with instant exemptions', 'Trade surveillance across every product type', 'Communications surveillance in six languages', 'Insider lists, gifts, outside activities and attestations', 'Third-party risk tiers and screening', 'Cases and a printable board report'],
    features: ['AI brief', 'Rules keyed on the company', 'Multilingual lexicons'],
    href: 'https://t-aman-s-compliance-office-v2.vercel.app/kyo',
    img: 'assets/aco.svg'
  },
  {
    id: 'pitstop', tag: "Insider-trading checks before you trade.", img: 'assets/pitstop.svg', num: '02',
    facts: ['Pre-clearance verdicts that explain the clause', 'The SDD used to detect leaks, not just log them', 'SEBI rules kept as a versioned rule pack'], name: 'PITstop', full: 'India insider-trading copilot', area: 'Market integrity',
    status: 'Prototype · flows 1–4 built', statusShort: 'Prototype',
    short: "Checks a trade against SEBI's insider-trading rules — and explains the verdict.",
    overview: "A copilot for SEBI's Prohibition of Insider Trading (PIT) rules, built on MCO's model of linking deal activity to employee trading. It goes beyond today's Indian tools in three ways: it explains every verdict, it uses the Structured Digital Database (SDD) to detect leaks as well as log them, and it keeps the rules as a versioned rule pack.",
    caps: ['Instant pre-clearance verdict with the reason and the clause', 'Hash-chained SDD with a tamper test', 'Broker statements and BenPos matched to each approval', 'Leak watch with a Reg 9A inquiry'],
    features: ['Explained verdicts', 'SDD as detection', 'Versioned rule pack'],
    href: 'https://pitstop-woad.vercel.app/home',
    icon: `<path d="M19 6h18l13 13v18L37 50H19L6 37V19z" stroke-width="2.2"/>
           <path d="M22 28h12M28 22v12" stroke-width="0" />
           <path d="M20 29l6 6 11-13" stroke-width="2.6"/>`
  },
  {
    id: 'bharosa', tag: "Safer UPI payments, every time.", img: 'assets/bharosa.svg', num: '03',
    facts: ['One trust indicator before the money leaves', 'Trust Passport and Verified QR for payees', 'Works across Paytm, Google Pay and PhonePe'], name: 'Bharosa', full: 'UPI fraud-safety layer', area: 'Payment safety',
    status: 'Concept + working prototype (v3)', statusShort: 'Concept + prototype',
    short: "Know who you're paying, before the money leaves.",
    overview: "A trust layer for UPI that combines trust earned (Trust Passport, KYC, account age, clean history, name match) with risk flagged (verified reports, the DoT Financial Fraud Risk Indicator, the I4C Suspect Registry), and shows one clear indicator at the moment of payment — in Paytm, Google Pay and PhonePe alike.",
    caps: ['Four indicators: Trusted, Unverified, Caution, High risk', 'Trust Passport and Verified QR for payees', 'Collect-request guard and "Ask someone I trust"', 'Fair, verified reporting with appeals, routed to 1930 and I4C'],
    features: ['Trust Passport', 'Fair reporting', 'Works across UPI apps'],
    href: 'https://paytm-bharosa.vercel.app',
    icon: `<path d="M28 5l19 7v14c0 12-8 21-19 25C17 47 9 38 9 26V12z" stroke-width="2.2"/>
           <path d="M19 28l6 6 12-13" stroke-width="2.6"/>`
  }
];

function iconInner(p, gid) { return p.img ? `<img src="${p.img}" alt="" class="logo-img">` : `<svg viewBox="0 0 56 56" fill="none" stroke="url(#${gid})" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1640B8"/><stop offset=".6" stop-color="#1E6BFF"/><stop offset="1" stop-color="#22D3EE"/></linearGradient></defs>${p.icon}</svg>`; }

var VIS = [
    // 01 ACO — the brand mark (used as supplied, not redrawn)
    () => `<svg viewBox="0 0 520 270"><circle cx="260" cy="130" r="118" fill="none" stroke="#DCE8FB" stroke-dasharray="2 6"/><image href="assets/aco-mark.svg" x="160" y="30" width="200" height="200"/>
        <text class="vlabel" x="0" y="14">ACO · brand mark</text><text class="vlabel" x="520" y="14" text-anchor="end">[Add a product screenshot]</text></svg>`,
    // 02 PITstop — a trade request passing five checks to an explained verdict
    () => { const xs = [110, 180, 250, 320, 390];
      const gates = xs.map((x, k) => `<g><rect x="${x - 22}" y="95" width="44" height="80" rx="10" fill="#fff" stroke="#9FC0F5"/><text class="vlabel" x="${x}" y="190" text-anchor="middle" dy="14">Check ${k + 1}</text>
        <circle cx="${x}" cy="135" r="6" fill="#E8F1FF" stroke="#1E6BFF"><animate attributeName="fill" values="#E8F1FF;#1E6BFF;#1E6BFF;#E8F1FF" keyTimes="0;${(.12 + k * .13).toFixed(2)};.9;1" dur="5s" repeatCount="indefinite"/></circle></g>`).join('');
      return `<svg viewBox="0 0 520 270"><line x1="20" y1="135" x2="470" y2="135" stroke="#DCE8FB" stroke-width="2"/>
        <line x1="20" y1="135" x2="470" y2="135" stroke="#1E6BFF" stroke-width="2.4" stroke-dasharray="40 500"><animate attributeName="stroke-dashoffset" values="40;-460" dur="5s" repeatCount="indefinite"/></line>
        ${gates}<text class="vlabel" x="20" y="72">Trade request →</text>
        <path d="M470 105h22l14 14v22l-14 14h-22l-14-14v-22z" fill="#fff" stroke="#1E6BFF" stroke-width="1.6"/><path d="M471 131l7 7 12-14" fill="none" stroke="#1E6BFF" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        <text class="vlabel" x="481" y="180" text-anchor="middle">Verdict</text><text class="vlabel" x="481" y="196" text-anchor="middle">+ Clause</text>
        <text class="vlabel" x="0" y="20">Pre-clearance</text><text class="vlabel" x="520" y="20" text-anchor="end">Explained, not just "rejected"</text></svg>`; },
    // 03 Bharosa — one indicator at the moment of payment
    () => { const rows = [['Trusted', 'Pay as usual', '#1E6BFF'], ['Unverified', 'Promise check', '#60A5FA'], ['Caution', 'Reasons shown', '#F59E0B'], ['High risk', 'Pause · 5-second wait', '#EF4444']];
      return `<svg viewBox="0 0 520 270"><rect x="150" y="10" width="220" height="250" rx="26" fill="#fff" stroke="#BFD6FA"/><rect x="226" y="22" width="68" height="6" rx="3" fill="#E3ECFA"/>
        <text class="vlabel" x="260" y="56" text-anchor="middle">Paying · shop@upi</text>
        ${rows.map((r, k) => `<g><rect x="168" y="${72 + k * 44}" width="184" height="34" rx="10" fill="#F6F9FF" stroke="#E3ECFA"><animate attributeName="stroke" values="#E3ECFA;${r[2]};#E3ECFA" keyTimes="0;.5;1" begin="${k * 1.5}s" dur="6s" repeatCount="indefinite"/></rect>
          <circle cx="186" cy="${89 + k * 44}" r="5" fill="${r[2]}"/><text x="198" y="${86 + k * 44}" font-family="Instrument Sans,sans-serif" font-size="9" letter-spacing="1.4" fill="#0A1633">${r[0]}</text><text x="198" y="${99 + k * 44}" font-family="Instrument Sans,sans-serif" font-size="9.5" fill="#5A6B8C">${r[1]}</text></g>`).join('')}
        <text class="vlabel" x="0" y="20">Trust earned</text><text class="vlabel" x="0" y="34">+ Risk flagged</text>
        <text class="vlabel" x="520" y="20" text-anchor="end">One indicator</text><text class="vlabel" x="520" y="34" text-anchor="end">Before you pay</text>
        <text class="vlabel" x="0" y="212">UPI fraud cases</text><text class="vlabel" x="0" y="226">FY26*</text><text x="0" y="250" font-family="Space Grotesk,sans-serif" font-size="20" font-weight="600" fill="#1640B8">16.29 lakh</text></svg>`; }
  ];

function featuredSection(p) {
  const s = document.createElement('section');
  s.className = 'project featured-sec';
  const brief = `<div class="brief" aria-label="Example AI brief from the ACO demo">
      <div class="bh"><span class="bt">AI brief · demo</span><span class="pill warn">Needs attention</span></div>
      <div class="who"><span class="av">QI</span><div><b>Quinn Iyer</b><small>Employee · Falcon insider list</small></div></div>
      <p class="hl">Bought 40 Halvorsen call options without pre-clearance while on the Falcon insider list.</p>
      <ul>
        <li><span>Open</span>Hindi WhatsApp message alert</li>
        <li><span>Open</span>Annual attestation not done</li>
        <li><span>Pattern</span>The trade and the message came a day apart</li>
      </ul>
      <div class="next"><span>Next step</span>Review the options trade first.</div>
      <div class="bf">Every line links to the record it came from · It summarises; people decide</div>
    </div>`;
  const stats = [['154', 'automated checks pass in v6.2'], ['6', 'languages in the communications lexicons'], ['5', 'product types now covered: options, bonds, funds, IPOs, private placements'], ['3', 'new rules: R7, R8 and T7']];
  const prods = [['Options', 'Halvorsen calls, an Orison put, Umbra calls'], ['Bonds', 'Corporate bonds and a US Treasury note'], ['Funds', 'Broad funds exempt; a fund 10%+ in a restricted company is caught (R8, T7)'], ['IPOs & private placements', 'Always go to compliance (R7)']];
  s.innerHTML = `
    <div class="ftop">
      <div class="text"><h3 class="mini">The AI brief · new in v6.2</h3>
        <p class="ov">A short summary of what's going on with a person or company, shown beside their record. It draws on alerts, trades, communications alerts, cases, pre-clearance, gifts, outside activities, undeclared apps, insider lists and attestations, and spots patterns across them.</p>
        <h3 class="mini">What ACO covers</h3><ul class="caps one">${p.caps.map((c, k) => `<li><span>0${k + 1}</span>${c}</li>`).join('')}</ul></div>
      <div class="vis">${brief}</div>
    </div>
    <div class="fstats">${stats.map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join('')}</div>
    <div class="fgrid">
      <div><h3>Every rule keys on the company, not the product</h3><p class="ov" style="margin:0">New in v6.2: options, bonds, funds, IPOs and private placements are all checked against the same restricted and insider lists.</p></div>
      <div><table class="ptable"><tbody>${prods.map(([a, b]) => `<tr><th>${a}</th><td>${b}</td></tr>`).join('')}</tbody></table>
        <ul class="feat">${p.features.map(f => `<li>${f}</li>`).join('')}</ul></div>
    </div>`;
  return s;
}

function standardSection(p, i) {
  const s = document.createElement('section');
  s.className = 'project' + (i % 2 ? ' flip' : '');
  s.innerHTML = `<div class="text">
      <ul class="caps" aria-label="Core capabilities">${p.caps.map((c, k) => `<li><span>0${k + 1}</span>${c}</li>`).join('')}</ul>
      <ul class="feat" aria-label="Key features">${p.features.map(f => `<li>${f}</li>`).join('')}</ul></div>
    <div class="vis" aria-hidden="true"><div class="frame">${VIS[i]()}</div>${p.id === 'bharosa' ? '<p class="note">*Till 15 Mar 2026, ₹1,226 crore. Source: Rajya Sabha figures as reported; to be replaced with the official Sansad link.</p>' : ''}</div>`;
  return s;
}
