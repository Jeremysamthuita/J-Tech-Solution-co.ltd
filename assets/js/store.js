/* J-Techtronic Solutions — White-Label Ready Central Data Store (v5) */
(function (window) {
  const STORAGE_KEY = 'jtechtronic_site_data_v5';
  const CART_KEY = 'jtechtronic_quote_cart_v5';
  const CURRENCY_KEY = 'jtechtronic_currency_v5';
  const THEME_KEY = 'jtechtronic_theme_v5';

  const DEFAULT_DATA = {
    company: {
      brandPrefix: 'J-TECH',
      brandAccent: 'TRONIC',
      name: 'J-Techtronic Solutions',
      legalName: 'J-Techtronic Solutions Company Ltd.',
      tagline: 'Infinite & Dynamic Tech World',
      logoUrl: 'assets/img/company-logo.png',
      faviconUrl: 'assets/img/company-logo.png',
      heroPortraitUrl: 'assets/img/portrait-smiling.png',
      aboutPortraitUrl: 'assets/img/portrait-suit.png',
      heroEyebrow: 'Hybrid Tech & Consultancy · East Africa',
      heroTitlePrefix: 'We Build & Support',
      heroRotatingWords: [
        'Web & Mobile Apps',
        'IT Consultancy',
        'Office Networking',
        'Hardware & CCTV',
        'Hybrid Tech Systems'
      ],
      heroTitle: 'We Build & Support Infinite Tech Systems',
      heroDescription: 'From software engineering and IT consultancy to structured networking, electronics diagnostics, and CCTV security—we serve businesses on-site in Nakuru & Juba and remotely anywhere.',
      servicesTitle: 'Everything You Need Under One Roof',
      servicesSubtitle: 'Click or swipe through our core hybrid services—delivered on-site or remotely.',
      catalogTitle: 'Featured Products & Service Packages',
      catalogSubtitle: 'Browse by category, switch KES / USD pricing, and send your quote straight to WhatsApp Business.',
      projectsTitle: 'Selected Builds & Deployments',
      projectsSubtitle: 'Click any project card to inspect details, stack, and outcomes.',
      pricingTitle: 'Transparent Hybrid Packages',
      pricingSubtitle: 'Flexible, transparent estimates in KES or USD. Need a custom scope? Pick items from our catalog or reach out directly.',
      founder: 'Jeremiah T. Ndumbi',
      phone: '(+254)-758-294-694',
      whatsapp: '254758294694',
      whatsappDisplay: '0758294694',
      email: 'jtechtronicsolutionscompany@gmail.com',
      linkedin: 'https://www.linkedin.com/in/jeremiah-thuita-1318b2254',
      github: 'https://github.com/Jeremysamthuita',
      githubHandle: 'Jeremysamthuita',
      officeKenya: 'Kenyatta Avenue, Nakuru, Kenya',
      officeSudan: 'Hai Malakal, Juba, South Sudan',
      aboutTitle: 'Engineering Rigor Meets Practical Consultancy',
      aboutDescription: 'Founded by Jeremiah T. Ndumbi, J-Techtronic Solutions delivers hybrid technology services—combining hands-on field installation, computer & electronics support, software development, and strategic IT consultancy.',
      vision: "To become East Africa's most dependable gateway to an infinite & dynamic tech world through practical, secure innovation.",
      mission: "To deliver hybrid software, hardware, networking, and consultancy solutions tailored to each client's real-world operations and budget.",
      copyrightText: 'J-Techtronic Solutions Company Ltd. All rights reserved.',
      defaultTheme: 'light',
      defaultCurrency: 'KES',
      kesRate: 129,
      adminPasscode: 'jtech2026'
    },
    stats: [
      { id: 's1', value: '120', suffix: '+', label: 'Projects & Installs' },
      { id: 's2', value: '85', suffix: '+', label: 'Active Clients' },
      { id: 's3', value: '6', suffix: '+', label: 'Years Experience' },
      { id: 's4', value: '98', suffix: '%', label: 'Client Retention' }
    ],
    services: [
      {
        id: 'srv-1', category: 'Consultancy', delivery: 'Hybrid',
        title: 'IT & Systems Consultancy',
        shortDesc: 'Technical advisory, digital transformation roadmaps, hardware procurement guidance, and IT audits.',
        details: 'Whether you are setting up a new office, upgrading legacy systems, or scoping a custom app, we provide practical vendor-neutral consultancy online or on-site.',
        features: ['IT Infrastructure Audits', 'Software Architecture Scoping', 'Procurement Advisory', 'On-Site & Remote Sessions']
      },
      {
        id: 'srv-2', category: 'Software', delivery: 'Remote',
        title: 'Web & Application Development',
        shortDesc: 'Custom company websites, interactive catalogs, client portals, and Android/web applications.',
        details: 'Built for speed, mobile responsiveness, and easy updates—with M-Pesa integration, admin dashboards, and clean deployment readiness.',
        features: ['Multipage Business Sites', 'Custom Admin Panels', 'M-Pesa & API Integrations', 'SEO & Mobile Optimization']
      },
      {
        id: 'srv-3', category: 'Hardware', delivery: 'On-Site',
        title: 'Hardware Diagnostics & Repair',
        shortDesc: 'Laptop/desktop troubleshooting, motherboard-level diagnostics, SSD/RAM upgrades, and preventive servicing.',
        details: 'Reliable component inspection, operating system deployment, data recovery support, and workstation maintenance for individuals, schools, and offices.',
        features: ['Component Diagnostics', 'SSD & RAM Upgrades', 'OS & Driver Setup', 'Preventive Servicing']
      },
      {
        id: 'srv-4', category: 'Networking', delivery: 'Hybrid',
        title: 'Networking & Office Setup',
        shortDesc: 'Structured cabling, MikroTik/Cisco router configuration, office Wi-Fi 6, and remote VPN links.',
        details: 'Stable, high-throughput office networks designed for multi-branch connectivity across Kenya and South Sudan.',
        features: ['LAN/WAN Cabling', 'Router & VLAN Config', 'Business Wi-Fi Coverage', 'Branch-to-Branch VPN']
      },
      {
        id: 'srv-5', category: 'Security', delivery: 'On-Site',
        title: 'CCTV, Access Control & Cyber',
        shortDesc: 'HD IP surveillance systems, biometric access control, firewall hardening, and backup protection.',
        details: 'Protect both physical premises and business data with professionally installed cameras, remote mobile monitoring, and automated backup policies.',
        features: ['IP CCTV Installation', 'Remote Phone Monitoring', 'Firewall & Network Security', 'Automated Backups']
      },
      {
        id: 'srv-6', category: 'Branding', delivery: 'Remote',
        title: 'UI/UX & Corporate Branding',
        shortDesc: 'Logos, executive business cards, pitch decks, interface prototyping, and digital brand kits.',
        details: 'Sharp, cohesive visual identities built for credibility—ready for both print production and web platforms.',
        features: ['Logo & Brand Identity', 'Business Card Design', 'UI/UX Wireframes', 'Print & Social Kits']
      }
    ],
    catalog: [
      { id: 'cat-1', title: 'IT & Digital Strategy Consultancy', category: 'Consultancy', delivery: 'Hybrid (On-Site / Remote)', priceUSD: 75, billing: 'session', badge: 'Advisory', tone: 'gold', shortDesc: 'One-on-one technical consultation covering software planning, office IT setup, cybersecurity gaps, or equipment buying lists.', specs: ['90-Min Deep Dive', 'Written Action Plan', 'Cost Estimate', 'Remote or Nakuru/Juba'] },
      { id: 'cat-2', title: 'Business Website & Admin Panel', category: 'Software & Web', delivery: 'Hybrid (Remote + Training)', priceUSD: 420, billing: 'one-time', badge: 'Best Seller', tone: 'blue', shortDesc: 'Multipage responsive company site with interactive catalog, WhatsApp ordering, and built-in admin editor.', specs: ['5–7 Custom Pages', 'Admin Panel CMS', 'WhatsApp Integration', 'Netlify/Vercel Ready'] },
      { id: 'cat-3', title: 'Custom E-Commerce / Catalog App', category: 'Software & Web', delivery: 'Remote', priceUSD: 890, billing: 'one-time', badge: 'Popular', tone: 'gold', shortDesc: 'Full online store or catalog with filtering, quote cart, M-Pesa checkout integration, and live inventory dashboard.', specs: ['M-Pesa / Card Ready', 'Search & Filters', 'Order Tracking', 'Handover Training'] },
      { id: 'cat-4', title: 'Computer Servicing & Upgrade Pack', category: 'Hardware & Repair', delivery: 'On-Site / Drop-Off', priceUSD: 45, billing: 'device', badge: 'Workshop', tone: 'gold', shortDesc: 'Full hardware diagnostics, internal dust cleaning, thermal paste refresh, OS optimization, and software essentials.', specs: ['Diagnostic Report', 'Thermal Servicing', 'OS Optimization', 'Virus Cleanup'] },
      { id: 'cat-5', title: 'Office Networking & Wi-Fi Setup', category: 'Networking & CCTV', delivery: 'On-Site + Remote Support', priceUSD: 620, billing: 'one-time', badge: 'Enterprise', tone: 'blue', shortDesc: 'Structured cabling, commercial router & switch configuration, Wi-Fi 6 access points, and guest VLAN isolation.', specs: ['Up to 24 Ports', 'MikroTik/Cisco Setup', 'Wi-Fi Heat Check', '3-Mo Remote SLA'] },
      { id: 'cat-6', title: '4-Camera HD CCTV Security Kit', category: 'Networking & CCTV', delivery: 'On-Site Installation', priceUSD: 520, billing: 'one-time', badge: 'Security', tone: 'gold', shortDesc: 'Supply & installation of 4 HD IP cameras, NVR recorder, cabling, night vision, and live smartphone viewing.', specs: ['4x HD IP Cameras', 'NVR + Storage', 'Mobile App View', '1-Year Warranty'] },
      { id: 'cat-7', title: 'Corporate Brand & Stationery Kit', category: 'Branding', delivery: 'Remote', priceUSD: 220, billing: 'one-time', badge: 'Identity', tone: 'blue', shortDesc: 'Logo design, executive business card layout, letterhead, color guidelines, and print-ready vector files.', specs: ['Primary & Alt Logos', 'Business Card Print PDF', 'Color & Font Guide', 'Source Files'] },
      { id: 'cat-8', title: 'Hybrid Managed IT Retainer', category: 'Consultancy', delivery: 'Hybrid (On-Site & Remote)', priceUSD: 160, billing: 'month', badge: 'Retainer', tone: 'blue', shortDesc: 'Ongoing remote helpdesk, scheduled on-site checkups, security patches, and automated backup monitoring.', specs: ['Remote Helpdesk', 'Monthly Site Visit', 'Backup Verification', 'Priority SLA'] }
    ],
    projects: [
      { id: 'prj-1', title: 'QuadAnon', category: 'Web Application', client: 'Campus / Community Platform', year: '2026', tone: 'gold', summary: 'Real-time anonymous community web application featuring responsive UI, moderation tools, and live cloud deployment.', tags: ['Full-Stack', 'Web App', 'Realtime', 'UI/UX'], impact: 'Live deployed web platform' },
      { id: 'prj-2', title: '360 Smart Campus', category: 'Software & Web', client: 'Smart Institution Initiative', year: '2026', tone: 'blue', summary: 'Interactive smart campus portal designed for seamless student navigation, digital services, and campus insights.', tags: ['Vercel', 'Smart Campus', 'Frontend', 'Responsive'], impact: 'Centralized campus experience' },
      { id: 'prj-3', title: 'SOS Radar & CUK Wayfinding', category: 'Safety & Systems', client: 'Innovation Portfolio Build', year: '2025', tone: 'gold', summary: 'Emergency awareness and interactive campus wayfinding tools engineered for fast mobile response and clear location guidance.', tags: ['Geolocation', 'Mobile-First', 'Safety Tech', 'Maps'], impact: 'Rapid mobile navigation & alerts' },
      { id: 'prj-4', title: 'Nakuru–Juba Office Network', category: 'Networking', client: 'Cross-Border SME Client', year: '2025', tone: 'blue', summary: 'Structured LAN cabling, redundant router failover, and encrypted VPN interconnectivity supporting remote & on-site teams.', tags: ['MikroTik', 'VPN', 'Cabling', 'Wi-Fi 6'], impact: '99.8% uptime across branches' }
    ],
    pricing: [
      { id: 'pln-1', name: 'Consult & Starter', subtitle: 'Small businesses & quick setups', priceUSD: 280, period: 'project', popular: false, features: ['Initial hybrid IT consultation', 'Responsive website (up to 5 pages)', 'WhatsApp Business button & contact form', '1 month remote support'] },
      { id: 'pln-2', name: 'Business Hybrid', subtitle: 'Growing companies & active teams', priceUSD: 560, period: 'project', popular: true, features: ['Custom multipage site + Admin Panel', 'Interactive catalog & quote cart', 'SEO optimization & WhatsApp ordering', '3 months hybrid support (remote + site)'] },
      { id: 'pln-3', name: 'Enterprise & IT Care', subtitle: 'Full software, network & security', priceUSD: 1250, period: 'project', popular: false, features: ['Custom web/mobile app + cloud setup', 'Structured networking & CCTV advisory', 'Security audit & automated backups', '6 months dedicated SLA support'] }
    ],
    team: [
      { id: 'tm-1', name: 'Jeremiah T. Ndumbi', role: 'Founder & CEO', initials: 'JN', photo: 'assets/img/founder-card.png', tone: 'gold', bio: "Software developer, IT consultant, and tech entrepreneur leading J-Techtronic's hybrid operations across Kenya and South Sudan.", linkedin: 'https://www.linkedin.com/in/jeremiah-thuita-1318b2254', github: 'https://github.com/Jeremysamthuita' },
      { id: 'tm-2', name: 'Software Engineering Unit', role: 'Web & Mobile Systems', initials: 'SE', tone: 'blue', bio: 'Builds fast websites, custom admin panels, client portals, and API-connected business tools.', linkedin: '', github: '' },
      { id: 'tm-3', name: 'Field & Network Unit', role: 'Hardware, LAN & CCTV', initials: 'FN', tone: 'gold', bio: 'Handles computer diagnostics, structured office cabling, router configs, and security camera deployments.', linkedin: '' },
      { id: 'tm-4', name: 'Advisory & Design Unit', role: 'IT Consultancy & Branding', initials: 'AD', tone: 'blue', bio: 'Guides technology procurement, digital strategy, UI/UX design, and executive brand identity.', linkedin: '' }
    ],
    testimonials: [
      { id: 'tst-1', name: 'David Mwangi', role: 'Business Owner, Nakuru', quote: 'Clear communication, fast WhatsApp response, and reliable technical work. They set up both our website and office network cleanly.' },
      { id: 'tst-2', name: 'Grace Deng', role: 'Operations Lead, Juba', quote: 'Having hybrid support means we get remote fixes in minutes and on-site assistance whenever hardware needs attention.' },
      { id: 'tst-3', name: 'Samuel Karanja', role: 'Director, Rift Valley SME', quote: 'Their consultancy saved us from buying the wrong networking gear and delivered a practical upgrade well within budget.' }
    ],
    inquiries: []
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return Object.assign(clone(DEFAULT_DATA), parsed, {
          company: Object.assign(clone(DEFAULT_DATA.company), parsed.company || {})
        });
      }
    } catch (e) { console.warn(e); }
    return clone(DEFAULT_DATA);
  }

  function save(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    window.dispatchEvent(new CustomEvent('jtech:data-updated', { detail: data }));
    return data;
  }

  function reset() {
    localStorage.removeItem(STORAGE_KEY);
    const fresh = clone(DEFAULT_DATA);
    window.dispatchEvent(new CustomEvent('jtech:data-updated', { detail: fresh }));
    return fresh;
  }

  function getThemePref() {
    return localStorage.getItem(THEME_KEY) || load().company.defaultTheme || 'light';
  }

  function resolveTheme(pref) {
    if (pref === 'light' || pref === 'dark') return pref;
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : 'light';
  }

  function applyTheme(pref) {
    const chosen = pref || getThemePref();
    document.documentElement.setAttribute('data-theme', resolveTheme(chosen));
    document.documentElement.setAttribute('data-theme-pref', chosen);
  }

  function setThemePref(pref) {
    localStorage.setItem(THEME_KEY, pref);
    applyTheme(pref);
    window.dispatchEvent(new CustomEvent('jtech:theme-changed', { detail: pref }));
  }

  function getCurrency() { return localStorage.getItem(CURRENCY_KEY) || load().company.defaultCurrency || 'KES'; }
  function setCurrency(curr) {
    localStorage.setItem(CURRENCY_KEY, curr === 'USD' ? 'USD' : 'KES');
    window.dispatchEvent(new CustomEvent('jtech:currency-changed', { detail: getCurrency() }));
  }

  function formatPrice(usdAmount, currOverride) {
    const curr = currOverride || getCurrency();
    const rate = Number(load().company.kesRate) || 129;
    const num = Number(usdAmount) || 0;
    if (curr === 'KES') return 'KES ' + Math.round(num * rate).toLocaleString('en-KE');
    return '$' + num.toLocaleString('en-US');
  }

  function getCart() { try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch (e) { return []; } }
  function saveCart(items) { localStorage.setItem(CART_KEY, JSON.stringify(items)); window.dispatchEvent(new CustomEvent('jtech:cart-updated', { detail: items })); return items; }
  function addToCart(item) {
    const cart = getCart();
    if (!cart.some(c => c.id === item.id)) {
      cart.push({ id: item.id, title: item.title, priceUSD: item.priceUSD, billing: item.billing || 'one-time', delivery: item.delivery || 'Hybrid', category: item.category || 'Solution' });
      saveCart(cart);
      return true;
    }
    return false;
  }
  function removeFromCart(id) { saveCart(getCart().filter(c => c.id !== id)); }
  function clearCart() { saveCart([]); }

  function addInquiry(entry) {
    const data = load();
    if (!Array.isArray(data.inquiries)) data.inquiries = [];
    data.inquiries.unshift({
      id: 'inq-' + Date.now(),
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      status: 'New',
      name: entry.name || 'Visitor',
      email: entry.email || '',
      phone: entry.phone || '',
      subject: entry.subject || 'General Inquiry',
      items: entry.items || [],
      message: entry.message || ''
    });
    save(data);
    return data.inquiries[0];
  }

  function exportJSON() {
    const blob = new Blob([JSON.stringify(load(), null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'site-data.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  function whatsappUrl(message) {
    const num = (load().company.whatsapp || '254758294694').replace(/[^\d]/g, '');
    return 'https://wa.me/' + num + (message ? '?text=' + encodeURIComponent(message) : '');
  }

  // Apply theme immediately to avoid flash
  applyTheme();
  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => {
      if (getThemePref() === 'system') applyTheme('system');
    });
  }

  window.JTechStore = {
    DEFAULT_DATA, load, save, reset,
    getThemePref, setThemePref, applyTheme,
    getCurrency, setCurrency, formatPrice,
    getCart, addToCart, removeFromCart, clearCart,
    addInquiry, exportJSON, whatsappUrl
  };
})(window);
