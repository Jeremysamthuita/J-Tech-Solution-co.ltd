/* J-Techtronic Solutions — Frontend Engine (v4)
 * Animated typewriter hero, both transparent portraits, 3D fanned Services deck,
 * Browse-by-Category strip, Center-focus Catalog carousel, Light/Dark/System theme,
 * hidden owner-only Admin triggers.
 */
(function () {
  const Store = window.JTechStore;
  let typewriterTimer = null;

  function showToast(msg) {
    let wrap = document.getElementById('toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'toast-wrap';
      wrap.className = 'toast-container';
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function applyFavicon(url) {
    if (!url) return;
    let link = document.querySelector("link[rel~='icon']");
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.href = url;
  }

  function injectSEO() {
    const data = Store.load();
    const c = data.company;
    const isHttp = location.protocol === 'http:' || location.protocol === 'https:';
    const origin = isHttp ? location.origin : '';
    const pageUrl = isHttp ? (location.origin + location.pathname) : '';
    const pageFile = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

    const canonical = document.getElementById('canonical-link');
    if (canonical && pageUrl) canonical.href = pageUrl;

    const ogUrl = document.getElementById('og-url-meta');
    if (ogUrl && pageUrl) ogUrl.content = pageUrl;

    // Make OG/Twitter images absolute when hosted on HTTP(S) (Netlify / Vercel)
    if (origin) {
      const ogImg = document.querySelector('meta[property="og:image"]');
      const twImg = document.querySelector('meta[name="twitter:image"]');
      [ogImg, twImg].forEach(meta => {
        if (meta && meta.content && !meta.content.startsWith('http') && !meta.content.startsWith('data:')) {
          meta.content = origin + '/' + meta.content.replace(/^\/+/, '');
        }
      });
    }

    const pageLabels = {
      'index.html': 'Home',
      'about.html': 'About & Team',
      'services.html': 'Services & Catalog',
      'projects.html': 'Portfolio & Projects',
      'pricing.html': 'Pricing Plans',
      'contact.html': 'Contact'
    };
    const currentLabel = pageLabels[pageFile] || 'Page';

    const sameAs = [];
    if (c.linkedin) sameAs.push(c.linkedin);
    if (c.github) sameAs.push(c.github);

    const schema = {
      '@context': ['https://', 'schema.org'].join(''),
      '@graph': [
        {
          '@type': 'LocalBusiness',
          '@id': (origin || '') + '#organization',
          name: c.name,
          legalName: c.legalName,
          slogan: c.tagline,
          description: c.aboutDescription,
          url: origin || undefined,
          logo: origin ? origin + '/' + (c.logoUrl || 'assets/img/company-logo.png').replace(/^\/+/, '') : (c.logoUrl || 'assets/img/company-logo.png'),
          image: origin ? origin + '/' + (c.heroPortraitUrl || 'assets/img/portrait-smiling.png').replace(/^\/+/, '') : (c.heroPortraitUrl || 'assets/img/portrait-smiling.png'),
          telephone: c.phone,
          email: c.email,
          areaServed: ['Kenya', 'South Sudan', 'East Africa'],
          address: [
            { '@type': 'PostalAddress', streetAddress: 'Kenyatta Avenue', addressLocality: 'Nakuru', addressCountry: 'KE' },
            { '@type': 'PostalAddress', streetAddress: 'Hai Malakal', addressLocality: 'Juba', addressCountry: 'SS' }
          ],
          founder: {
            '@type': 'Person',
            name: c.founder,
            jobTitle: 'Founder & CEO',
            sameAs: sameAs
          },
          sameAs: sameAs,
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: c.name + ' Services',
            itemListElement: (data.services || []).map(s => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: s.title,
                serviceType: s.category,
                description: s.shortDesc
              }
            }))
          }
        },
        {
          '@type': 'WebSite',
          '@id': (origin || '') + '#website',
          name: c.legalName,
          url: origin || undefined,
          description: c.heroDescription,
          publisher: { '@id': (origin || '') + '#organization' }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: pageFile === 'index.html'
            ? [{ '@type': 'ListItem', position: 1, name: 'Home', item: origin ? origin + '/' : 'index.html' }]
            : [
                { '@type': 'ListItem', position: 1, name: 'Home', item: origin ? origin + '/' : 'index.html' },
                { '@type': 'ListItem', position: 2, name: currentLabel, item: pageUrl || pageFile }
              ]
        }
      ]
    };

    let ld = document.getElementById('jtech-jsonld');
    if (!ld) {
      ld = document.createElement('script');
      ld.id = 'jtech-jsonld';
      ld.type = 'application/ld+json';
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify(schema);
  }

  function bindHiddenAdminAccess() {
    const checkHash = () => {
      if (location.hash === '#admin' || location.hash === '#owner') {
        location.href = 'admin.html';
      }
    };
    window.addEventListener('hashchange', checkHash);
    checkHash();

    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey && e.shiftKey && (e.key.toLowerCase() === 'a' || e.key.toLowerCase() === 'l')) {
        e.preventDefault();
        location.href = 'admin.html';
      }
    });

    const attachTripleClick = (el) => {
      if (!el || el.dataset.secretBound) return;
      el.dataset.secretBound = '1';
      let clicks = 0;
      let timer = null;
      el.addEventListener('click', (e) => {
        clicks++;
        clearTimeout(timer);
        if (clicks >= 3) {
          e.preventDefault();
          clicks = 0;
          location.href = 'admin.html';
          return;
        }
        timer = setTimeout(() => { clicks = 0; }, 750);
      });
    };

    attachTripleClick(document.getElementById('brand-logo-trigger'));
    attachTripleClick(document.getElementById('copyright-trigger'));
  }

  function injectChrome() {
    const data = Store.load();
    const c = data.company;
    const page = location.pathname.split('/').pop() || 'index.html';
    const logoSrc = c.logoUrl || 'assets/img/company-logo.png';
    applyFavicon(c.faviconUrl || logoSrc);

    const topbar = document.getElementById('site-topbar');
    if (topbar) {
      const topbarItems = `
        <a href="mailto:${esc(c.email)}">${esc(c.email)}</a>
        <span class="topbar-sep">|</span>
        <a href="tel:${esc(c.phone.replace(/[^+\d]/g, ''))}">${esc(c.phone)}</a>
        <span class="topbar-sep">|</span>
        <a href="${esc(Store.whatsappUrl('Hello ' + c.name + ', I would like to inquire about your services.'))}" target="_blank" rel="noopener">WhatsApp: ${esc(c.whatsappDisplay || '0758294694')}</a>
        <span class="topbar-sep">|</span>
        <span class="topbar-pill">HYBRID: ON-SITE &amp; REMOTE</span>
        <a href="${esc(c.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a>
        <span class="topbar-sep">|</span>
        <a href="${esc(c.github || 'https://github.com/Jeremysamthuita')}" target="_blank" rel="noopener">GitHub ↗</a>
      `;
      topbar.innerHTML = `
        <div class="topbar-scroll-shell">
          <div class="topbar-track">
            <div class="topbar-group">${topbarItems}</div>
            <div class="topbar-group topbar-dup" aria-hidden="true">${topbarItems}</div>
          </div>
        </div>
      `;
    }

    const header = document.getElementById('site-navbar');
    if (header) {
      const links = [
        ['index.html', 'Home'],
        ['about.html', 'About'],
        ['services.html', 'Services & Catalog'],
        ['projects.html', 'Projects'],
        ['pricing.html', 'Pricing'],
        ['contact.html', 'Contact']
      ];
      const themePref = Store.getThemePref();
      const themeIconSvg = (pref) => {
        if (pref === 'dark') {
          return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
        }
        if (pref === 'system') {
          return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>';
        }
        return '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
      };

      header.innerHTML = `
        <div class="container nav-inner">
          <a href="index.html" class="brand">
            <div class="brand-logo" id="brand-logo-trigger" title="${esc(c.name)}">
              <img src="${esc(logoSrc)}" alt="${esc(c.name)} Logo">
            </div>
            <div class="brand-text">
              <span class="brand-name">${esc(c.brandPrefix || 'J-TECH')}<span>${esc(c.brandAccent || 'TRONIC')}</span></span>
              <span class="brand-sub">${esc(c.tagline)}</span>
            </div>
          </a>
          <ul class="nav-links" id="nav-links">
            ${links.map(([href, label]) => `<li><a href="${href}" class="${page === href ? 'active' : ''}">${label}</a></li>`).join('')}
          </ul>
          <div class="nav-actions">
            <select class="theme-select" id="theme-select" aria-label="Theme">
              <option value="light" ${themePref === 'light' ? 'selected' : ''}>Light</option>
              <option value="dark" ${themePref === 'dark' ? 'selected' : ''}>Dark</option>
              <option value="system" ${themePref === 'system' ? 'selected' : ''}>System</option>
            </select>
            <button type="button" class="nav-icon-btn theme-icon-btn" id="theme-cycle-btn" aria-label="Switch Theme" title="Theme: ${esc(themePref)}">${themeIconSvg(themePref)}</button>
            <button type="button" class="icon-btn" id="open-quote-btn" aria-label="Open Quote Cart" title="Quote Cart">
              <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              <span class="quote-btn-label">Quote</span>
              <span class="quote-badge" id="quote-badge" data-count="0"></span>
            </button>
            <a href="${esc(Store.whatsappUrl('Hello ' + c.name + '!'))}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm nav-wa-btn">WhatsApp</a>
            <button type="button" class="menu-toggle" id="menu-toggle" aria-label="Toggle Menu">
              <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
          </div>
        </div>
      `;

      const sel = document.getElementById('theme-select');
      const cycleBtn = document.getElementById('theme-cycle-btn');
      const syncThemeUI = (val) => {
        if (sel) sel.value = val;
        if (cycleBtn) {
          cycleBtn.innerHTML = themeIconSvg(val);
          cycleBtn.title = 'Theme: ' + val;
        }
      };

      sel.addEventListener('change', (e) => {
        Store.setThemePref(e.target.value);
        syncThemeUI(e.target.value);
      });
      cycleBtn.addEventListener('click', () => {
        const order = ['light', 'dark', 'system'];
        const cur = Store.getThemePref();
        const next = order[(order.indexOf(cur) + 1) % order.length];
        Store.setThemePref(next);
        syncThemeUI(next);
        showToast('Theme: ' + next.charAt(0).toUpperCase() + next.slice(1));
      });
      document.getElementById('menu-toggle').addEventListener('click', () => {
        document.getElementById('nav-links').classList.toggle('open');
      });
      document.getElementById('open-quote-btn').addEventListener('click', () => toggleDrawer(true));
    }

    const footer = document.getElementById('site-footer');
    if (footer) {
      footer.innerHTML = `
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand" style="margin-bottom:14px;">
                <div class="brand-logo"><img src="${esc(logoSrc)}" alt="${esc(c.name)} Logo"></div>
                <div class="brand-text">
                  <span class="brand-name" style="color:#fff;">${esc(c.brandPrefix || 'J-TECH')}<span>${esc(c.brandAccent || 'TRONIC')}</span></span>
                  <span class="brand-sub" style="color:#d4af37;">${esc(c.tagline)}</span>
                </div>
              </a>
              <p style="font-size:0.86rem;max-width:300px;margin-top:10px;">
                ${esc(c.legalName)} — Hybrid IT consultancy, software engineering, hardware diagnostics, networking &amp; CCTV solutions.
              </p>
            </div>
            <div>
              <h4>Company</h4>
              <ul class="footer-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About &amp; Team</a></li>
                <li><a href="projects.html">Portfolio Projects</a></li>
                <li><a href="pricing.html">Pricing Plans</a></li>
                <li><a href="contact.html">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4>Solutions</h4>
              <ul class="footer-links">
                <li><a href="services.html?cat=Consultancy">IT Consultancy (Hybrid)</a></li>
                <li><a href="services.html?cat=Software%20%26%20Web">Web &amp; Software</a></li>
                <li><a href="services.html?cat=Hardware%20%26%20Repair">Hardware &amp; Repairs</a></li>
                <li><a href="services.html?cat=Networking%20%26%20CCTV">Networking &amp; CCTV</a></li>
                <li><a href="services.html?cat=Branding">UI/UX &amp; Branding</a></li>
              </ul>
            </div>
            <div>
              <h4>Contact</h4>
              <ul class="footer-links">
                <li><a href="tel:${esc(c.phone.replace(/[^+\d]/g, ''))}">${esc(c.phone)}</a></li>
                <li><a href="${esc(Store.whatsappUrl('Hello ' + c.name + '!'))}" target="_blank" rel="noopener">WhatsApp: ${esc(c.whatsappDisplay || '0758294694')}</a></li>
                <li><a href="mailto:${esc(c.email)}">${esc(c.email)}</a></li>
                <li>${esc(c.officeKenya)}</li>
                <li>${esc(c.officeSudan)}</li>
                <li style="display:flex;gap:12px;margin-top:4px;"><a href="${esc(c.linkedin)}" target="_blank" rel="noopener">LinkedIn ↗</a><a href="${esc(c.github || 'https://github.com/Jeremysamthuita')}" target="_blank" rel="noopener">GitHub ↗</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span id="copyright-trigger">© <span id="footer-year">${new Date().getFullYear()}</span> ${esc(c.copyrightText || c.legalName)}</span>
            <span>Founder &amp; CEO: ${esc(c.founder)}</span>
          </div>
        </div>
      `;
    }

    if (!document.getElementById('detail-modal')) {
      const m = document.createElement('div');
      m.id = 'detail-modal';
      m.className = 'modal-backdrop';
      m.innerHTML = `<div class="modal-box"><button type="button" class="modal-close" id="detail-modal-close">×</button><div id="detail-modal-content"></div></div>`;
      document.body.appendChild(m);
      m.addEventListener('click', (e) => { if (e.target === m) m.classList.remove('open'); });
      document.getElementById('detail-modal-close').addEventListener('click', () => m.classList.remove('open'));
    }

    if (!document.getElementById('quote-drawer')) {
      const bg = document.createElement('div');
      bg.id = 'drawer-backdrop';
      bg.className = 'drawer-backdrop';
      bg.addEventListener('click', () => toggleDrawer(false));

      const dr = document.createElement('aside');
      dr.id = 'quote-drawer';
      dr.className = 'quote-drawer';
      dr.innerHTML = `
        <div class="drawer-head">
          <h3 style="font-size:1.02rem;font-weight:700;">Quote Request</h3>
          <button type="button" class="modal-close" style="position:static;" id="close-drawer-btn">×</button>
        </div>
        <div class="drawer-body" id="drawer-items"></div>
        <div class="drawer-foot">
          <div style="display:flex;justify-content:space-between;margin-bottom:12px;font-weight:700;font-family:var(--font-mono);">
            <span>Est. Total</span><span id="drawer-total">$0</span>
          </div>
          <a href="#" target="_blank" rel="noopener" id="drawer-whatsapp-btn" class="btn btn-whatsapp" style="width:100%;margin-bottom:8px;">Send via WhatsApp →</a>
          <a href="contact.html?source=quote" class="btn btn-primary" style="width:100%;margin-bottom:8px;">Submit Quote Form</a>
          <button type="button" class="btn btn-outline btn-sm" style="width:100%;" id="clear-drawer-btn">Clear Items</button>
        </div>
      `;
      document.body.appendChild(bg);
      document.body.appendChild(dr);
      document.getElementById('close-drawer-btn').addEventListener('click', () => toggleDrawer(false));
      document.getElementById('clear-drawer-btn').addEventListener('click', () => { Store.clearCart(); showToast('Quote cart cleared'); });
    }

    bindHiddenAdminAccess();
    updateCartUI();
  }

  function toggleDrawer(open) {
    const bg = document.getElementById('drawer-backdrop');
    const dr = document.getElementById('quote-drawer');
    if (bg && dr) {
      bg.classList.toggle('open', open);
      dr.classList.toggle('open', open);
      if (open) updateCartUI();
    }
  }

  function updateCartUI() {
    const cart = Store.getCart();
    const badge = document.getElementById('quote-badge');
    if (badge) { badge.dataset.count = String(cart.length); badge.textContent = cart.length ? String(cart.length) : ''; }
    const body = document.getElementById('drawer-items');
    const totalEl = document.getElementById('drawer-total');
    const waBtn = document.getElementById('drawer-whatsapp-btn');
    if (!body || !totalEl) return;
    if (!cart.length) {
      body.innerHTML = `<p style="color:var(--text-muted);text-align:center;padding:28px 0;font-size:0.88rem;">No items added yet. Select packages from the catalog.</p>`;
      totalEl.textContent = Store.formatPrice(0);
      if (waBtn) waBtn.href = Store.whatsappUrl('Hello ' + Store.load().company.name + ', I would like a quote.');
      return;
    }
    let sum = 0;
    const lines = [];
    body.innerHTML = cart.map(item => {
      sum += Number(item.priceUSD) || 0;
      const pStr = Store.formatPrice(item.priceUSD);
      lines.push(`- ${item.title} (${pStr}${item.billing !== 'one-time' ? '/' + item.billing : ''})`);
      return `<div class="drawer-item"><div><strong style="font-size:0.86rem;display:block;">${esc(item.title)}</strong><span style="font-family:var(--font-mono);font-size:0.74rem;color:var(--text-muted);">${esc(pStr)}</span></div><button type="button" class="btn btn-outline btn-sm" data-remove-cart="${esc(item.id)}">×</button></div>`;
    }).join('');
    const totalStr = Store.formatPrice(sum);
    totalEl.textContent = totalStr;
    if (waBtn) waBtn.href = Store.whatsappUrl(`Hello ${Store.load().company.name}, I'd like a quote for:\n${lines.join('\n')}\nTotal Estimate: ${totalStr}`);
    body.querySelectorAll('[data-remove-cart]').forEach(btn => btn.addEventListener('click', () => Store.removeFromCart(btn.dataset.removeCart)));
  }

  function openModal(html) {
    const modal = document.getElementById('detail-modal');
    const content = document.getElementById('detail-modal-content');
    if (!modal || !content) return;
    content.innerHTML = html;
    modal.classList.add('open');
  }

  function hydrateDynamicContent() {
    const c = Store.load().company;
    document.querySelectorAll('[data-company]').forEach(el => {
      const k = el.dataset.company;
      if (c[k] !== undefined) el.textContent = c[k];
    });
    document.querySelectorAll('[data-company-href]').forEach(el => {
      const t = el.dataset.companyHref;
      if (t === 'phone') el.href = 'tel:' + c.phone.replace(/[^+\d]/g, '');
      if (t === 'email') el.href = 'mailto:' + c.email;
      if (t === 'linkedin') el.href = c.linkedin;
      if (t === 'github') el.href = c.github || 'https://github.com/Jeremysamthuita';
      if (t === 'whatsapp') el.href = Store.whatsappUrl('Hello ' + c.name + ', I would like to inquire about your services.');
    });
    document.querySelectorAll('[data-hero-portrait]').forEach(img => {
      img.src = c.heroPortraitUrl || 'assets/img/portrait-smiling.png';
    });
    document.querySelectorAll('[data-about-portrait]').forEach(img => {
      img.src = c.aboutPortraitUrl || 'assets/img/portrait-suit.png';
    });
  }

  /* ==================== ANIMATED TYPEWRITER HEADLINE ==================== */
  function initHeroTypewriter() {
    const el = document.getElementById('hero-typewriter');
    if (!el) return;
    if (typewriterTimer) clearTimeout(typewriterTimer);
    const c = Store.load().company;
    const words = Array.isArray(c.heroRotatingWords) && c.heroRotatingWords.length
      ? c.heroRotatingWords
      : ['Web & Mobile Apps', 'IT Consultancy', 'Office Networking', 'Hardware & CCTV', 'Hybrid Tech Systems'];

    let wordIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const current = words[wordIdx % words.length];
      if (!deleting) {
        charIdx++;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          typewriterTimer = setTimeout(tick, 1850);
          return;
        }
        typewriterTimer = setTimeout(tick, 68);
      } else {
        charIdx--;
        el.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          wordIdx = (wordIdx + 1) % words.length;
          typewriterTimer = setTimeout(tick, 280);
          return;
        }
        typewriterTimer = setTimeout(tick, 38);
      }
    }
    tick();
  }

  function renderStats() {
    const data = Store.load();
    document.querySelectorAll('[data-render="hero-stats"]').forEach(el => {
      el.innerHTML = data.stats.slice(0, 3).map((s, i) => `
        <div class="hero-stat-item">
          <div class="hero-stat-bar ${i % 2 === 1 ? 'blue' : ''}"></div>
          <div>
            <div class="hero-stat-val"><span class="counter" data-target="${esc(s.value)}">0</span>${esc(s.suffix || '')}</div>
            <div class="hero-stat-label">${esc(s.label)}</div>
          </div>
        </div>
      `).join('');
    });
    document.querySelectorAll('[data-render="dark-stats"]').forEach(el => {
      el.innerHTML = data.stats.map(s => `
        <div class="dark-stat-row">
          <strong><span class="counter" data-target="${esc(s.value)}">0</span>${esc(s.suffix || '')}</strong>
          <span>${esc(s.label)}</span>
        </div>
      `).join('');
    });
  }

  function openServiceModal(s, data) {
    openModal(`
      <div class="eyebrow">${esc(s.category)} · ${esc(s.delivery || 'Hybrid')}</div>
      <h2 style="margin-bottom:10px;">${esc(s.title)}</h2>
      <p style="color:var(--text-muted);margin-bottom:18px;">${esc(s.details || s.shortDesc)}</p>
      <h4 style="margin-bottom:10px;font-size:0.84rem;text-transform:uppercase;font-family:var(--font-mono);">Key Deliverables</h4>
      <ul class="plan-features" style="margin-bottom:22px;">${(s.features || []).map(f => `<li>${esc(f)}</li>`).join('')}</ul>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <a href="${esc(Store.whatsappUrl(`Hello ${data.company.name}, I'm interested in ${s.title} (${s.delivery || 'Hybrid'}).`))}" target="_blank" rel="noopener" class="btn btn-whatsapp">Book on WhatsApp</a>
        <a href="contact.html?subject=${encodeURIComponent(s.title)}" class="btn btn-primary">Request Quote →</a>
      </div>
    `);
  }

  /* ==================== 3D FANNED / SPREAD SERVICES DECK ==================== */
  function renderServicesDeck() {
    const deck = document.getElementById('services-fan-deck');
    if (!deck) return;
    const data = Store.load();
    const list = data.services || [];
    if (!list.length) return;
    const dotsWrap = document.getElementById('services-fan-dots');
    const prevBtn = document.getElementById('services-prev');
    const nextBtn = document.getElementById('services-next');
    let active = 0;

    deck.innerHTML = list.map((s, i) => `
      <article class="fan-card ${i % 2 === 1 ? 'tone-blue' : ''}" data-idx="${i}" data-pos="hidden">
        <div class="fan-card-top">
          <span class="card-index">0${i + 1}</span>
          <span class="delivery-tag">${esc(s.delivery || 'Hybrid')}</span>
        </div>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.shortDesc)}</p>
        <span class="card-link">View Scope →</span>
      </article>
    `).join('');

    if (dotsWrap) {
      dotsWrap.innerHTML = list.map((_, i) => `<button type="button" class="carousel-dot" data-dot="${i}" aria-label="Service ${i + 1}"></button>`).join('');
      dotsWrap.querySelectorAll('.carousel-dot').forEach(dot => {
        dot.addEventListener('click', () => { active = Number(dot.dataset.dot); updatePositions(); });
      });
    }

    function updatePositions() {
      const n = list.length;
      deck.querySelectorAll('.fan-card').forEach((card, i) => {
        let diff = i - active;
        if (diff > n / 2) diff -= n;
        if (diff < -n / 2) diff += n;
        if (diff >= -2 && diff <= 2) card.dataset.pos = String(diff);
        else card.dataset.pos = 'hidden';
      });
      if (dotsWrap) {
        dotsWrap.querySelectorAll('.carousel-dot').forEach((d, i) => d.classList.toggle('active', i === active));
      }
    }

    deck.querySelectorAll('.fan-card').forEach((card, i) => {
      card.addEventListener('click', () => {
        if (i === active) openServiceModal(list[i], data);
        else { active = i; updatePositions(); }
      });
    });

    if (prevBtn) prevBtn.onclick = () => { active = (active - 1 + list.length) % list.length; updatePositions(); };
    if (nextBtn) nextBtn.onclick = () => { active = (active + 1) % list.length; updatePositions(); };

    let startX = 0;
    deck.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    deck.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (dx > 45) { active = (active - 1 + list.length) % list.length; updatePositions(); }
      if (dx < -45) { active = (active + 1) % list.length; updatePositions(); }
    }, { passive: true });

    updatePositions();
  }

  /* ==================== STANDARD SERVICES GRID (services.html) ==================== */
  function renderServices() {
    const data = Store.load();
    document.querySelectorAll('[data-render="services"]').forEach(el => {
      const limit = Number(el.dataset.limit) || data.services.length;
      el.innerHTML = data.services.slice(0, limit).map((s, i) => `
        <article class="service-card reveal visible" data-service-id="${esc(s.id)}">
          <div class="service-top">
            <span class="card-index">0${i + 1}</span>
            <span class="delivery-tag">${esc(s.delivery || 'Hybrid')}</span>
          </div>
          <h3>${esc(s.title)}</h3>
          <p>${esc(s.shortDesc)}</p>
          <span class="card-link">View Scope →</span>
        </article>
      `).join('');

      el.querySelectorAll('[data-service-id]').forEach(card => {
        card.addEventListener('click', () => {
          const s = data.services.find(x => x.id === card.dataset.serviceId);
          if (s) openServiceModal(s, data);
        });
      });
    });
  }

  /* ==================== BROWSE BY CATEGORY STRIP ==================== */
  function renderCategoryStrip() {
    const wrap = document.getElementById('category-strip');
    if (!wrap) return;
    const data = Store.load();
    const counts = {};
    data.catalog.forEach(item => { counts[item.category] = (counts[item.category] || 0) + 1; });
    const cats = Object.keys(counts);
    wrap.innerHTML = cats.map(cat => `
      <a href="services.html?cat=${encodeURIComponent(cat)}#catalog" class="cat-tile">
        <strong>${esc(cat)}</strong>
        <span>${counts[cat]} item${counts[cat] > 1 ? 's' : ''}</span>
      </a>
    `).join('');
  }

  function openCatalogModal(item, data) {
    const pStr = Store.formatPrice(item.priceUSD);
    openModal(`
      <div class="eyebrow">${esc(item.category)} · ${esc(item.delivery || 'Hybrid')}</div>
      <h2 style="margin-bottom:8px;">${esc(item.title)}</h2>
      <p style="font-family:var(--font-mono);font-size:1.3rem;font-weight:700;color:var(--gold);margin-bottom:12px;">${esc(pStr)} <span style="font-size:0.8rem;color:var(--text-muted);">${item.billing && item.billing !== 'one-time' ? '/ ' + esc(item.billing) : 'est. starting price'}</span></p>
      <p style="color:var(--text-muted);margin-bottom:16px;">${esc(item.shortDesc)}</p>
      <ul class="plan-features" style="margin-bottom:20px;">${(item.specs || []).map(sp => `<li>${esc(sp)}</li>`).join('')}</ul>
      <div style="display:flex;gap:10px;flex-wrap:wrap;">
        <button type="button" class="btn btn-primary" id="modal-add-quote">Add to Quote Cart</button>
        <a href="${esc(Store.whatsappUrl(`Hello ${data.company.name}, I'd like to order "${item.title}" (${pStr}).`))}" target="_blank" rel="noopener" class="btn btn-whatsapp">WhatsApp Order</a>
      </div>
    `);
    document.getElementById('modal-add-quote').addEventListener('click', () => {
      const added = Store.addToCart(item);
      showToast(added ? `Added "${item.title}" to quote` : 'Already in quote cart');
      document.getElementById('detail-modal').classList.remove('open');
      toggleDrawer(true);
    });
  }

  /* ==================== CENTER-FOCUS FEATURED PRODUCT CAROUSEL (index.html) ==================== */
  function renderCatalogCarousel() {
    const stage = document.getElementById('catalog-carousel-stage');
    if (!stage) return;
    const data = Store.load();
    const list = data.catalog || [];
    if (!list.length) return;
    const dotsWrap = document.getElementById('catalog-car-dots');
    const prevBtn = document.getElementById('catalog-car-prev');
    const nextBtn = document.getElementById('catalog-car-next');
    let active = 1;
    if (active >= list.length) active = 0;

    stage.innerHTML = list.map((item, i) => `
      <article class="pcar-card" data-idx="${i}" data-pos="hidden">
        <div class="catalog-header-band tone-${esc(item.tone || 'gold')}">
          <span class="catalog-cat-tag">${esc(item.category)}</span>
          <span class="catalog-badge">${esc(item.badge || 'Solution')}</span>
        </div>
        <div class="catalog-body">
          <h3>${esc(item.title)}</h3>
          <div class="catalog-delivery-line">${esc(item.delivery || 'Hybrid')}</div>
          <p>${esc(item.shortDesc)}</p>
          <div class="catalog-specs">${(item.specs || []).slice(0, 3).map(sp => `<span class="spec-chip">${esc(sp)}</span>`).join('')}</div>
          <div class="catalog-foot">
            <div class="catalog-price">${esc(Store.formatPrice(item.priceUSD))}<small>${item.billing && item.billing !== 'one-time' ? ' / ' + esc(item.billing) : ''}</small></div>
            <div class="catalog-actions">
              <button type="button" class="btn btn-outline btn-sm" data-car-quick="${esc(item.id)}">View</button>
              <button type="button" class="btn btn-primary btn-sm" data-car-quote="${esc(item.id)}">+ Quote</button>
            </div>
          </div>
        </div>
      </article>
    `).join('');

    if (dotsWrap) {
      dotsWrap.innerHTML = list.map((_, i) => `<button type="button" class="carousel-dot" data-dot="${i}" aria-label="Product ${i + 1}"></button>`).join('');
      dotsWrap.querySelectorAll('.carousel-dot').forEach(dot => {
        dot.addEventListener('click', () => { active = Number(dot.dataset.dot); updatePositions(); });
      });
    }

    function updatePositions() {
      const n = list.length;
      stage.querySelectorAll('.pcar-card').forEach((card, i) => {
        let diff = i - active;
        if (diff > n / 2) diff -= n;
        if (diff < -n / 2) diff += n;
        if (diff >= -2 && diff <= 2) card.dataset.pos = String(diff);
        else card.dataset.pos = 'hidden';
      });
      if (dotsWrap) {
        dotsWrap.querySelectorAll('.carousel-dot').forEach((d, i) => d.classList.toggle('active', i === active));
      }
    }

    stage.querySelectorAll('.pcar-card').forEach((card, i) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        if (i !== active) { active = i; updatePositions(); }
        else openCatalogModal(list[i], data);
      });
    });

    stage.querySelectorAll('[data-car-quick]').forEach(btn => btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const item = list.find(x => x.id === btn.dataset.carQuick);
      if (item) openCatalogModal(item, data);
    }));

    stage.querySelectorAll('[data-car-quote]').forEach(btn => btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const item = list.find(x => x.id === btn.dataset.carQuote);
      if (item) showToast(Store.addToCart(item) ? `Added "${item.title}" to quote` : 'Already in quote cart');
    }));

    if (prevBtn) prevBtn.onclick = () => { active = (active - 1 + list.length) % list.length; updatePositions(); };
    if (nextBtn) nextBtn.onclick = () => { active = (active + 1) % list.length; updatePositions(); };

    let startX = 0;
    stage.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (dx > 45) { active = (active - 1 + list.length) % list.length; updatePositions(); }
      if (dx < -45) { active = (active + 1) % list.length; updatePositions(); }
    }, { passive: true });

    updatePositions();
  }

  /* ==================== FULL FILTERABLE CATALOG GRID (services.html) ==================== */
  function renderCatalog() {
    const container = document.getElementById('catalog-grid');
    if (!container) return;
    const data = Store.load();
    const limit = Number(container.dataset.limit) || 0;
    const filterWrap = document.getElementById('catalog-filters');
    const searchInput = document.getElementById('catalog-search');
    const sortSelect = document.getElementById('catalog-sort');
    const params = new URLSearchParams(location.search);
    let activeCat = params.get('cat') || 'All';

    const cats = ['All', ...new Set(data.catalog.map(i => i.category))];
    if (filterWrap) {
      filterWrap.innerHTML = cats.map(cat => `<button type="button" class="filter-pill ${cat === activeCat ? 'active' : ''}" data-cat="${esc(cat)}">${esc(cat)}</button>`).join('');
      filterWrap.querySelectorAll('.filter-pill').forEach(btn => {
        btn.addEventListener('click', () => {
          activeCat = btn.dataset.cat;
          filterWrap.querySelectorAll('.filter-pill').forEach(b => b.classList.toggle('active', b === btn));
          draw();
        });
      });
    }

    function draw() {
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      let items = data.catalog.filter(i => (activeCat === 'All' || i.category === activeCat) && (!q || i.title.toLowerCase().includes(q) || i.shortDesc.toLowerCase().includes(q) || i.category.toLowerCase().includes(q)));
      const sv = sortSelect ? sortSelect.value : 'default';
      if (sv === 'price-asc') items.sort((a, b) => a.priceUSD - b.priceUSD);
      if (sv === 'price-desc') items.sort((a, b) => b.priceUSD - a.priceUSD);
      if (sv === 'title') items.sort((a, b) => a.title.localeCompare(b.title));
      if (limit > 0) items = items.slice(0, limit);

      if (!items.length) {
        container.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:34px;color:var(--text-muted);">No matching items found.</div>`;
        return;
      }
      container.innerHTML = items.map(item => `
        <article class="catalog-card reveal visible">
          <div class="catalog-header-band tone-${esc(item.tone || 'gold')}">
            <span class="catalog-cat-tag">${esc(item.category)}</span>
            <span class="catalog-badge">${esc(item.badge || 'Solution')}</span>
          </div>
          <div class="catalog-body">
            <h3>${esc(item.title)}</h3>
            <div class="catalog-delivery-line">${esc(item.delivery || 'Hybrid')}</div>
            <p>${esc(item.shortDesc)}</p>
            <div class="catalog-specs">${(item.specs || []).map(sp => `<span class="spec-chip">${esc(sp)}</span>`).join('')}</div>
            <div class="catalog-foot">
              <div class="catalog-price">${esc(Store.formatPrice(item.priceUSD))}<small>${item.billing && item.billing !== 'one-time' ? ' / ' + esc(item.billing) : ''}</small></div>
              <div class="catalog-actions">
                <button type="button" class="btn btn-outline btn-sm" data-quick="${esc(item.id)}">Details</button>
                <button type="button" class="btn btn-primary btn-sm" data-add-quote="${esc(item.id)}">+ Quote</button>
              </div>
            </div>
          </div>
        </article>
      `).join('');

      container.querySelectorAll('[data-quick]').forEach(btn => btn.addEventListener('click', () => {
        const item = data.catalog.find(x => x.id === btn.dataset.quick);
        if (item) openCatalogModal(item, data);
      }));
      container.querySelectorAll('[data-add-quote]').forEach(btn => btn.addEventListener('click', () => {
        const item = data.catalog.find(x => x.id === btn.dataset.addQuote);
        if (item) showToast(Store.addToCart(item) ? `Added "${item.title}" to quote` : 'Already in quote cart');
      }));
    }
    if (searchInput) searchInput.addEventListener('input', draw);
    if (sortSelect) sortSelect.addEventListener('change', draw);
    draw();
  }

  /* ==================== INTERACTIVE PROJECTS ==================== */
  function renderProjects() {
    const data = Store.load();
    document.querySelectorAll('[data-render="projects"]').forEach(el => {
      const filterWrap = document.getElementById('project-filters');
      let activeCat = 'All';
      if (filterWrap) {
        const cats = ['All', ...new Set(data.projects.map(p => p.category))];
        filterWrap.innerHTML = cats.map(c => `<button type="button" class="filter-pill ${c === activeCat ? 'active' : ''}" data-pcat="${esc(c)}">${esc(c)}</button>`).join('');
        filterWrap.querySelectorAll('.filter-pill').forEach(btn => btn.addEventListener('click', () => {
          activeCat = btn.dataset.pcat;
          filterWrap.querySelectorAll('.filter-pill').forEach(b => b.classList.toggle('active', b === btn));
          draw();
        }));
      }
      function draw() {
        const limit = Number(el.dataset.limit) || data.projects.length;
        const list = data.projects.filter(p => activeCat === 'All' || p.category === activeCat).slice(0, limit);
        el.innerHTML = list.map(p => `
          <article class="project-card reveal visible" data-prj="${esc(p.id)}">
            <div class="project-thumb ${esc(p.tone || '')}">
              <div class="project-thumb-top"><span>${esc(p.category)}</span><span>${esc(p.year || '')}</span></div>
              <div class="project-thumb-title">${esc(p.title)}</div>
            </div>
            <div class="project-meta">
              <p class="project-meta-summary">${esc(p.summary)}</p>
              <div class="project-meta-foot">
                <span>${esc(p.impact || p.client || p.category)}</span>
                <strong style="color:var(--gold);">→</strong>
              </div>
            </div>
          </article>
        `).join('');
        el.querySelectorAll('[data-prj]').forEach(card => card.addEventListener('click', () => {
          const p = data.projects.find(x => x.id === card.dataset.prj);
          if (!p) return;
          openModal(`
            <div class="eyebrow">${esc(p.category)} · ${esc(p.year || '')}</div>
            <h2 style="margin-bottom:8px;">${esc(p.title)}</h2>
            <p style="font-size:0.86rem;font-weight:600;color:var(--blue);margin-bottom:14px;">Client: ${esc(p.client || 'Confidential')}</p>
            <p style="color:var(--text-muted);margin-bottom:16px;">${esc(p.summary)}</p>
            ${p.impact ? `<div style="background:var(--bg-soft);border-left:3px solid var(--gold);padding:10px 14px;margin-bottom:16px;font-weight:600;font-size:0.88rem;">Outcome: ${esc(p.impact)}</div>` : ''}
            <div class="catalog-specs" style="margin-bottom:20px;">${(p.tags || []).map(t => `<span class="spec-chip">${esc(t)}</span>`).join('')}</div>
            <a href="contact.html?subject=${encodeURIComponent('Similar to ' + p.title)}" class="btn btn-primary">Discuss a Similar Build →</a>
          `);
        }));
      }
      draw();
    });
  }

  function renderPricing() {
    const data = Store.load();
    document.querySelectorAll('[data-render="pricing"]').forEach(el => {
      const light = el.dataset.theme === 'light';
      el.innerHTML = data.pricing.map(plan => `
        <article class="pricing-card ${plan.popular ? 'featured' : (light ? 'light-card' : '')} reveal visible">
          ${plan.popular ? '<span class="popular-badge">Recommended</span>' : ''}
          <div class="plan-name">${esc(plan.name)}</div>
          <div class="plan-sub">${esc(plan.subtitle)}</div>
          <div class="plan-price">${esc(Store.formatPrice(plan.priceUSD))}</div>
          <span class="plan-period">per ${esc(plan.period || 'project')}</span>
          <ul class="plan-features">${(plan.features || []).map(f => `<li>${esc(f)}</li>`).join('')}</ul>
          <a href="${esc(Store.whatsappUrl(`Hello ${data.company.name}, I'm interested in the "${plan.name}" plan (${Store.formatPrice(plan.priceUSD)}).`))}" target="_blank" rel="noopener" class="btn ${plan.popular ? 'btn-primary' : (light ? 'btn-dark' : 'btn-outline-light')}" style="width:100%;">Start on WhatsApp →</a>
        </article>
      `).join('');
    });
  }

  function renderTeam() {
    const data = Store.load();
    document.querySelectorAll('[data-render="team"]').forEach(el => {
      el.innerHTML = data.team.map(m => `
        <article class="team-card reveal visible">
          <div class="team-avatar ${m.tone === 'blue' ? 'blue' : ''} ${m.photo ? 'has-photo' : ''}">
            ${m.photo ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}" class="team-avatar-photo">` : esc(m.initials || 'JT')}
          </div>
          <div class="team-info">
            <h3>${esc(m.name)}</h3>
            <span class="team-role">${esc(m.role)}</span>
            <p>${esc(m.bio)}</p>
            ${(m.linkedin || m.github) ? `<div class="team-socials">${m.linkedin ? `<a href="${esc(m.linkedin)}" target="_blank" rel="noopener" class="card-link">LinkedIn ↗</a>` : ''}${m.github ? `<a href="${esc(m.github)}" target="_blank" rel="noopener" class="card-link">GitHub ↗</a>` : ''}</div>` : ''}
          </div>
        </article>
      `).join('');
    });
  }

  async function renderGitHubRepos() {
    const grid = document.getElementById('github-repos-grid');
    if (!grid) return;
    const c = Store.load().company;
    const handle = (c.githubHandle || 'Jeremysamthuita').replace(/^@/, '').trim();
    const btn = document.getElementById('refresh-github-btn');
    if (btn && !btn.dataset.bound) {
      btn.dataset.bound = '1';
      btn.addEventListener('click', () => renderGitHubRepos());
    }
    grid.innerHTML = `<div style="grid-column:1/-1;color:var(--text-muted);font-size:0.9rem;padding:18px 0;">Loading public repositories from GitHub (@${esc(handle)})...</div>`;
    try {
      const res = await fetch(`https://api.github.com/users/${encodeURIComponent(handle)}/repos?sort=updated&per_page=12`);
      if (!res.ok) throw new Error('GitHub API status ' + res.status);
      const repos = (await res.json()).filter(r => !r.fork).slice(0, 8);
      if (!repos.length) {
        grid.innerHTML = `<div style="grid-column:1/-1;color:var(--text-muted);font-size:0.9rem;padding:18px 0;">No public repositories found yet.</div>`;
        return;
      }
      grid.innerHTML = repos.map((repo, i) => `
        <article class="project-card reveal visible">
          <div class="project-thumb ${i % 2 === 1 ? 'blue' : ''}">
            <div class="project-thumb-top"><span>${esc(repo.language || 'Code')}</span><span>${repo.updated_at ? esc(repo.updated_at.slice(0, 4)) : ''}</span></div>
            <div class="project-thumb-title">${esc(repo.name)}</div>
          </div>
          <div class="project-meta">
            <p class="project-meta-summary">${esc(repo.description || 'Public repository by @' + handle)}</p>
            <div class="project-meta-foot">
              <span>★ ${Number(repo.stargazers_count || 0)}</span>
              <div style="display:flex;gap:12px;">
                ${repo.homepage ? `<a href="${esc(repo.homepage)}" target="_blank" rel="noopener" style="color:var(--blue);font-weight:600;">Live ↗</a>` : ''}
                <a href="${esc(repo.html_url)}" target="_blank" rel="noopener" style="color:var(--gold);font-weight:600;">Repo →</a>
              </div>
            </div>
          </div>
        </article>
      `).join('');
    } catch (err) {
      grid.innerHTML = `<div style="grid-column:1/-1;background:var(--surface);border:1px solid var(--border);border-radius:var(--radius-md);padding:22px;color:var(--text-muted);font-size:0.9rem;">Could not reach GitHub right now (offline or rate-limited). Visit <a href="${esc(c.github || 'https://github.com/Jeremysamthuita')}" target="_blank" rel="noopener" style="color:var(--gold);font-weight:600;">github.com/${esc(handle)} ↗</a> directly to view all repositories.</div>`;
    }
  }

  function renderTestimonials() {
    const data = Store.load();
    document.querySelectorAll('[data-render="testimonials"]').forEach(el => {
      el.innerHTML = data.testimonials.map(t => `
        <article class="testimonial-card reveal visible">
          <strong>${esc(t.name)}</strong>
          <span class="testi-role">${esc(t.role)}</span>
          <p>"${esc(t.quote)}"</p>
        </article>
      `).join('');
    });
  }

  function initCurrencySwitches() {
    document.querySelectorAll('[data-currency-switch]').forEach(wrap => {
      const curr = Store.getCurrency();
      wrap.querySelectorAll('button').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.curr === curr);
        btn.addEventListener('click', () => Store.setCurrency(btn.dataset.curr));
      });
    });
  }

  function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    if (!counters.length) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        if (el.dataset.done) return;
        el.dataset.done = '1';
        const target = parseInt(el.dataset.target, 10) || 0;
        const start = performance.now();
        function step(now) {
          const p = Math.min((now - start) / 950, 1);
          el.textContent = Math.round((1 - Math.pow(1 - p, 3)) * target);
          if (p < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
      });
    }, { threshold: 0.2 });
    counters.forEach(c => obs.observe(c));
  }

  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); obs.unobserve(entry.target); }
      });
    }, { threshold: 0.1 });
    els.forEach(el => obs.observe(el));
  }

  function initFAQ() {
    document.querySelectorAll('.faq-q').forEach(btn => btn.addEventListener('click', () => btn.parentElement.classList.toggle('open')));
  }

  function initContactForm() {
    const form = document.getElementById('contact-form');
    if (!form) return;
    const params = new URLSearchParams(location.search);
    const subjectField = document.getElementById('cf-subject');
    const msgField = document.getElementById('cf-message');
    const cartPreview = document.getElementById('cf-cart-preview');
    const cart = Store.getCart();

    if (params.get('subject') && subjectField) subjectField.value = params.get('subject');
    if (params.get('plan') && subjectField) subjectField.value = `Pricing Plan: ${params.get('plan')}`;
    if (params.get('source') === 'quote' && cart.length) {
      if (subjectField) subjectField.value = `Custom Quote (${cart.length} item${cart.length > 1 ? 's' : ''})`;
      if (cartPreview) {
        cartPreview.style.display = 'block';
        cartPreview.innerHTML = `<strong>Selected Items:</strong><br>` + cart.map(i => `• ${esc(i.title)} (${esc(Store.formatPrice(i.priceUSD))})`).join('<br>');
      }
      if (msgField && !msgField.value) msgField.value = 'Please share an official quote and hybrid delivery timeline for the selected items.';
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const entry = {
        name: document.getElementById('cf-name').value.trim(),
        email: document.getElementById('cf-email').value.trim(),
        phone: document.getElementById('cf-phone').value.trim(),
        subject: subjectField ? subjectField.value.trim() : 'General Inquiry',
        message: msgField ? msgField.value.trim() : '',
        items: cart.map(c => c.title)
      };
      Store.addInquiry(entry);
      form.reset();
      if (cartPreview) cartPreview.style.display = 'none';
      if (params.get('source') === 'quote') Store.clearCart();
      const status = document.getElementById('cf-status');
      if (status) {
        status.style.display = 'block';
        status.innerHTML = `<strong>Thank you, ${esc(entry.name)}.</strong> Your request has been received. Our team will respond shortly.`;
      }
      showToast('Request submitted successfully');
    });
  }

  function renderAll() {
    hydrateDynamicContent();
    initHeroTypewriter();
    renderStats();
    renderServicesDeck();
    renderServices();
    renderCategoryStrip();
    renderCatalogCarousel();
    renderCatalog();
    renderProjects();
    renderPricing();
    renderTeam();
    renderGitHubRepos();
    renderTestimonials();
    updateCartUI();
    initCurrencySwitches();
    animateCounters();
  }

  document.addEventListener('DOMContentLoaded', () => {
    Store.applyTheme();
    injectChrome();
    injectSEO();
    renderAll();
    initReveal();
    initFAQ();
    initContactForm();

    window.addEventListener('scroll', () => {
      const nav = document.getElementById('site-navbar');
      if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
    });
    window.addEventListener('jtech:cart-updated', updateCartUI);
    window.addEventListener('jtech:currency-changed', () => {
      initCurrencySwitches();
      renderCatalogCarousel();
      renderCatalog();
      renderPricing();
      updateCartUI();
    });
    window.addEventListener('jtech:data-updated', () => { injectChrome(); renderAll(); });
  });

  window.JTechUI = { showToast, toggleDrawer };
})();
