/* J-Techtronic Solutions — White-Label Ready Admin Panel Controller (Minimal, Gold Theme) */
(function () {
  const Store = window.JTechStore;
  const AUTH_KEY = 'jtechtronic_admin_authed_v3';
  let currentTab = 'dashboard';

  function toast(msg) {
    const t = document.createElement('div');
    t.className = 'adm-toast';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2800);
  }

  function esc(str) {
    return String(str || '').replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[m]));
  }

  function openModal(title, formHtml, onSubmit) {
    const bg = document.getElementById('adm-modal-bg');
    document.getElementById('adm-modal-title').textContent = title;
    const body = document.getElementById('adm-modal-body');
    body.innerHTML = formHtml;
    bg.classList.add('open');
    const form = body.querySelector('form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        onSubmit(new FormData(form), form);
        bg.classList.remove('open');
      });
    }
  }

  function closeModal() { document.getElementById('adm-modal-bg').classList.remove('open'); }

  function syncSidebarLogo() {
    const c = Store.load().company;
    const logo = c.logoUrl || 'assets/img/company-logo.png';
    document.querySelectorAll('[data-adm-logo]').forEach(img => { img.src = logo; });
  }

  function checkAuth() {
    const authed = sessionStorage.getItem(AUTH_KEY) === '1';
    document.getElementById('login-screen').classList.toggle('hidden', authed);
    document.getElementById('admin-shell').classList.toggle('hidden', !authed);
    syncSidebarLogo();
    if (authed) renderTab(currentTab);
  }

  function bindImageUpload(inputId, previewId, fieldName, callback) {
    const input = document.getElementById(inputId);
    if (!input) return;
    input.addEventListener('change', () => {
      const file = input.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result;
        const preview = document.getElementById(previewId);
        if (preview) preview.src = dataUrl;
        const d = Store.load();
        d.company[fieldName] = dataUrl;
        Store.save(d);
        syncSidebarLogo();
        toast('Image updated live!');
        if (callback) callback(dataUrl);
      };
      reader.readAsDataURL(file);
    });
  }

  function renderTab(tab) {
    currentTab = tab;
    document.querySelectorAll('.adm-nav button').forEach(btn => btn.classList.toggle('active', btn.dataset.tab === tab));
    const titles = {
      dashboard: 'Dashboard Overview',
      branding: 'Branding, Logo & Media',
      company: 'Company Info & Copy',
      services: 'Manage Services',
      catalog: 'Manage Catalog',
      projects: 'Manage Projects',
      pricing: 'Manage Pricing Plans',
      team: 'Manage Team',
      testimonials: 'Manage Testimonials',
      inquiries: 'Client Inquiries',
      publish: 'Export / Import Template'
    };
    document.getElementById('adm-page-title').textContent = titles[tab] || 'Admin Panel';
    const root = document.getElementById('adm-content');
    const data = Store.load();
    const c = data.company;

    if (tab === 'dashboard') {
      root.innerHTML = `
        <div class="notice-box">
          <strong>Hidden Owner Panel:</strong> Visitors cannot see any Admin links. Access this panel via <code>admin.html</code>, URL hash <code>#admin</code>, <strong>Ctrl + Shift + A</strong> (or <strong>L</strong>), or triple-clicking the navbar logo / footer <code>©</code> symbol. Every single detail is editable so you can also rebrand &amp; sell this site as a template.
        </div>
        <div class="kpi-grid">
          <div class="kpi-card"><span>Services</span><strong>${data.services.length}</strong></div>
          <div class="kpi-card"><span>Catalog Items</span><strong>${data.catalog.length}</strong></div>
          <div class="kpi-card"><span>Projects</span><strong>${data.projects.length}</strong></div>
          <div class="kpi-card"><span>Inquiries</span><strong>${(data.inquiries || []).length}</strong></div>
        </div>
        <div class="panel-card">
          <div class="panel-head"><h3>Quick Actions</h3></div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="abtn abtn-primary" data-jump="branding">Change Logo &amp; Portrait</button>
            <button class="abtn abtn-blue" data-jump="catalog">Edit Catalog</button>
            <button class="abtn abtn-dark" data-jump="company">Edit Text &amp; Copy</button>
            <button class="abtn abtn-outline" id="dash-export">Export site-data.json</button>
          </div>
        </div>
        <div class="panel-card">
          <div class="panel-head"><h3>Recent Inquiries</h3><button class="abtn abtn-outline abtn-sm" data-jump="inquiries">View All</button></div>
          ${renderInquiryTable((data.inquiries || []).slice(0, 5), true)}
        </div>
      `;
      root.querySelectorAll('[data-jump]').forEach(b => b.addEventListener('click', () => renderTab(b.dataset.jump)));
      document.getElementById('dash-export').addEventListener('click', () => { Store.exportJSON(); toast('Exported site-data.json'); });
    }

    if (tab === 'branding') {
      root.innerHTML = `
        <div class="aform-grid" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr));">
          <div class="panel-card">
            <h3 style="margin-bottom:10px;font-size:0.96rem;">Company Logo</h3>
            <div class="media-preview-box"><img id="prev-logo" src="${esc(c.logoUrl || 'assets/img/company-logo.png')}" alt="Logo Preview"></div>
            <label class="abtn abtn-primary" style="width:100%;justify-content:center;cursor:pointer;margin-bottom:6px;">
              Upload New Logo
              <input type="file" id="upload-logo" accept="image/*" style="display:none;">
            </label>
            <button class="abtn abtn-outline abtn-sm" id="reset-logo" style="width:100%;justify-content:center;">Reset Default Logo</button>
          </div>

          <div class="panel-card">
            <h3 style="margin-bottom:10px;font-size:0.96rem;">Browser Favicon</h3>
            <div class="media-preview-box"><img id="prev-fav" src="${esc(c.faviconUrl || c.logoUrl || 'assets/img/company-logo.png')}" alt="Favicon Preview" style="max-height:64px;"></div>
            <label class="abtn abtn-blue" style="width:100%;justify-content:center;cursor:pointer;margin-bottom:6px;">
              Upload Favicon
              <input type="file" id="upload-fav" accept="image/*" style="display:none;">
            </label>
            <button class="abtn abtn-outline abtn-sm" id="reset-fav" style="width:100%;justify-content:center;">Use Company Logo</button>
          </div>

          <div class="panel-card">
            <h3 style="margin-bottom:10px;font-size:0.96rem;">Hero Portrait (Cutout)</h3>
            <div class="media-preview-box"><img id="prev-portrait" src="${esc(c.heroPortraitUrl || 'assets/img/portrait-smiling.png')}" alt="Hero Portrait Preview"></div>
            <label class="abtn abtn-primary" style="width:100%;justify-content:center;cursor:pointer;margin-bottom:6px;">
              Upload Hero Portrait
              <input type="file" id="upload-portrait" accept="image/*" style="display:none;">
            </label>
            <button class="abtn abtn-outline abtn-sm" id="reset-portrait" style="width:100%;justify-content:center;">Reset Hero Portrait</button>
          </div>

          <div class="panel-card">
            <h3 style="margin-bottom:10px;font-size:0.96rem;">About Portrait (Cutout)</h3>
            <div class="media-preview-box"><img id="prev-about-portrait" src="${esc(c.aboutPortraitUrl || 'assets/img/portrait-suit.png')}" alt="About Portrait Preview"></div>
            <label class="abtn abtn-blue" style="width:100%;justify-content:center;cursor:pointer;margin-bottom:6px;">
              Upload About Portrait
              <input type="file" id="upload-about-portrait" accept="image/*" style="display:none;">
            </label>
            <button class="abtn abtn-outline abtn-sm" id="reset-about-portrait" style="width:100%;justify-content:center;">Reset About Portrait</button>
          </div>
        </div>

        <div class="panel-card">
          <div class="panel-head"><h3>Theme &amp; Brand Naming (White-Label Controls)</h3></div>
          <form id="brand-text-form" class="aform-grid">
            <div class="afield"><label>Navbar Wordmark Part 1</label><input name="brandPrefix" value="${esc(c.brandPrefix)}"></div>
            <div class="afield"><label>Navbar Wordmark Accent (Gold)</label><input name="brandAccent" value="${esc(c.brandAccent)}"></div>
            <div class="afield"><label>Default Visitor Theme</label>
              <select name="defaultTheme">
                <option value="system" ${c.defaultTheme === 'system' ? 'selected' : ''}>System (Auto)</option>
                <option value="light" ${c.defaultTheme === 'light' ? 'selected' : ''}>Light</option>
                <option value="dark" ${c.defaultTheme === 'dark' ? 'selected' : ''}>Dark</option>
              </select>
            </div>
            <div class="afield"><label>Default Currency</label>
              <select name="defaultCurrency">
                <option value="KES" ${c.defaultCurrency === 'KES' ? 'selected' : ''}>KES</option>
                <option value="USD" ${c.defaultCurrency === 'USD' ? 'selected' : ''}>USD</option>
              </select>
            </div>
            <div class="afield full" style="flex-direction:row;justify-content:flex-end;">
              <button type="submit" class="abtn abtn-primary">Save Branding Defaults</button>
            </div>
          </form>
        </div>
      `;

      bindImageUpload('upload-logo', 'prev-logo', 'logoUrl');
      bindImageUpload('upload-fav', 'prev-fav', 'faviconUrl');
      bindImageUpload('upload-portrait', 'prev-portrait', 'heroPortraitUrl');
      bindImageUpload('upload-about-portrait', 'prev-about-portrait', 'aboutPortraitUrl');

      document.getElementById('reset-logo').addEventListener('click', () => { const d = Store.load(); d.company.logoUrl = 'assets/img/company-logo.png'; Store.save(d); toast('Logo reset'); renderTab('branding'); });
      document.getElementById('reset-fav').addEventListener('click', () => { const d = Store.load(); d.company.faviconUrl = d.company.logoUrl; Store.save(d); toast('Favicon synced to logo'); renderTab('branding'); });
      document.getElementById('reset-portrait').addEventListener('click', () => { const d = Store.load(); d.company.heroPortraitUrl = 'assets/img/portrait-smiling.png'; Store.save(d); toast('Hero portrait reset'); renderTab('branding'); });
      document.getElementById('reset-about-portrait').addEventListener('click', () => { const d = Store.load(); d.company.aboutPortraitUrl = 'assets/img/portrait-suit.png'; Store.save(d); toast('About portrait reset'); renderTab('branding'); });

      document.getElementById('brand-text-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const d = Store.load();
        fd.forEach((v, k) => { d.company[k] = v.trim(); });
        Store.save(d);
        toast('Branding settings saved!');
      });
    }

    if (tab === 'company') {
      root.innerHTML = `
        <div class="panel-card">
          <div class="panel-head"><h3>Company Identity, Contact &amp; Section Copy</h3></div>
          <form id="company-form" class="aform-grid">
            <div class="afield"><label>Company Short Name</label><input name="name" value="${esc(c.name)}" required></div>
            <div class="afield"><label>Legal Name</label><input name="legalName" value="${esc(c.legalName)}" required></div>
            <div class="afield"><label>Tagline</label><input name="tagline" value="${esc(c.tagline)}" required></div>
            <div class="afield"><label>Founder &amp; CEO</label><input name="founder" value="${esc(c.founder)}"></div>
            <div class="afield"><label>Phone Number</label><input name="phone" value="${esc(c.phone)}"></div>
            <div class="afield"><label>WhatsApp Digits (e.g. 254758294694)</label><input name="whatsapp" value="${esc(c.whatsapp)}"></div>
            <div class="afield"><label>WhatsApp Display</label><input name="whatsappDisplay" value="${esc(c.whatsappDisplay)}"></div>
            <div class="afield"><label>Email</label><input name="email" type="email" value="${esc(c.email)}"></div>
            <div class="afield"><label>LinkedIn URL</label><input name="linkedin" value="${esc(c.linkedin)}"></div>
            <div class="afield"><label>GitHub URL</label><input name="github" value="${esc(c.github || 'https://github.com/Jeremysamthuita')}"></div>
            <div class="afield"><label>GitHub Username</label><input name="githubHandle" value="${esc(c.githubHandle || 'Jeremysamthuita')}"></div>
            <div class="afield"><label>USD → KES Rate</label><input name="kesRate" type="number" step="0.1" value="${esc(c.kesRate)}"></div>
            <div class="afield"><label>Office 1 (Kenya)</label><input name="officeKenya" value="${esc(c.officeKenya)}"></div>
            <div class="afield"><label>Office 2 (South Sudan)</label><input name="officeSudan" value="${esc(c.officeSudan)}"></div>
            <div class="afield full"><label>Hero Eyebrow</label><input name="heroEyebrow" value="${esc(c.heroEyebrow)}"></div>
            <div class="afield full"><label>Hero Headline</label><input name="heroTitle" value="${esc(c.heroTitle)}"></div>
            <div class="afield full"><label>Hero Description</label><textarea name="heroDescription">${esc(c.heroDescription)}</textarea></div>
            <div class="afield"><label>Services Section Title</label><input name="servicesTitle" value="${esc(c.servicesTitle)}"></div>
            <div class="afield"><label>Services Section Subtitle</label><input name="servicesSubtitle" value="${esc(c.servicesSubtitle)}"></div>
            <div class="afield"><label>Catalog Section Title</label><input name="catalogTitle" value="${esc(c.catalogTitle)}"></div>
            <div class="afield"><label>Catalog Section Subtitle</label><input name="catalogSubtitle" value="${esc(c.catalogSubtitle)}"></div>
            <div class="afield"><label>About Section Title</label><input name="aboutTitle" value="${esc(c.aboutTitle)}"></div>
            <div class="afield"><label>Copyright Line</label><input name="copyrightText" value="${esc(c.copyrightText)}"></div>
            <div class="afield full"><label>About Description</label><textarea name="aboutDescription">${esc(c.aboutDescription)}</textarea></div>
            <div class="afield"><label>Vision</label><textarea name="vision">${esc(c.vision)}</textarea></div>
            <div class="afield"><label>Mission</label><textarea name="mission">${esc(c.mission)}</textarea></div>
            <div class="afield"><label>Admin Passcode</label><input name="adminPasscode" value="${esc(c.adminPasscode)}"></div>
            <div class="afield full" style="flex-direction:row;justify-content:flex-end;">
              <button type="submit" class="abtn abtn-primary">Save All Copy &amp; Settings</button>
            </div>
          </form>
        </div>
        <div class="panel-card">
          <div class="panel-head"><h3>Homepage Stats</h3></div>
          <form id="stats-form" class="aform-grid">
            ${data.stats.map((s, i) => `
              <div class="afield"><label>Stat ${i + 1}</label>
                <div style="display:grid;grid-template-columns:1fr 60px 1.6fr;gap:6px;">
                  <input name="val_${i}" value="${esc(s.value)}">
                  <input name="suf_${i}" value="${esc(s.suffix)}">
                  <input name="lbl_${i}" value="${esc(s.label)}">
                </div>
              </div>
            `).join('')}
            <div class="afield full" style="flex-direction:row;justify-content:flex-end;">
              <button type="submit" class="abtn abtn-blue">Save Stats</button>
            </div>
          </form>
        </div>
      `;
      document.getElementById('company-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const d = Store.load();
        fd.forEach((v, k) => { d.company[k] = k === 'kesRate' ? Number(v) : v.trim(); });
        Store.save(d);
        toast('All company copy & settings saved!');
      });
      document.getElementById('stats-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const d = Store.load();
        d.stats = d.stats.map((s, i) => ({ ...s, value: fd.get(`val_${i}`), suffix: fd.get(`suf_${i}`), label: fd.get(`lbl_${i}`) }));
        Store.save(d);
        toast('Stats updated!');
      });
    }

    if (tab === 'services') {
      root.innerHTML = `
        <div class="panel-card">
          <div class="panel-head"><h3>Services (${data.services.length})</h3><button class="abtn abtn-primary" id="add-srv">+ Add Service</button></div>
          <div class="table-wrap"><table class="adm-table"><thead><tr><th>Title</th><th>Category</th><th>Mode</th><th>Actions</th></tr></thead><tbody>
            ${data.services.map(s => `<tr><td><strong>${esc(s.title)}</strong></td><td><span class="pill-tag">${esc(s.category)}</span></td><td><span class="pill-tag gold">${esc(s.delivery || 'Hybrid')}</span></td><td style="white-space:nowrap;"><button class="abtn abtn-outline abtn-sm" data-edit-srv="${esc(s.id)}">Edit</button> <button class="abtn abtn-danger abtn-sm" data-del-srv="${esc(s.id)}">Delete</button></td></tr>`).join('')}
          </tbody></table></div>
        </div>
      `;
      const edit = (s) => openModal(s ? 'Edit Service' : 'Add Service', `
        <form class="aform-grid">
          <div class="afield"><label>Title</label><input name="title" value="${esc(s ? s.title : '')}" required></div>
          <div class="afield"><label>Category</label><input name="category" value="${esc(s ? s.category : 'Consultancy')}" required></div>
          <div class="afield"><label>Delivery Mode</label><select name="delivery"><option ${!s || s.delivery === 'Hybrid' ? 'selected' : ''}>Hybrid</option><option ${s && s.delivery === 'On-Site' ? 'selected' : ''}>On-Site</option><option ${s && s.delivery === 'Remote' ? 'selected' : ''}>Remote</option></select></div>
          <div class="afield"><label>Deliverables (comma-separated)</label><input name="features" value="${esc(s ? (s.features || []).join(', ') : '')}"></div>
          <div class="afield full"><label>Short Description</label><textarea name="shortDesc" required>${esc(s ? s.shortDesc : '')}</textarea></div>
          <div class="afield full"><label>Full Details</label><textarea name="details">${esc(s ? s.details : '')}</textarea></div>
          <div class="afield full" style="flex-direction:row;justify-content:flex-end;"><button type="submit" class="abtn abtn-primary">Save</button></div>
        </form>
      `, (fd) => {
        const d = Store.load();
        const obj = { id: s ? s.id : 'srv-' + Date.now(), title: fd.get('title').trim(), category: fd.get('category').trim(), delivery: fd.get('delivery'), shortDesc: fd.get('shortDesc').trim(), details: fd.get('details').trim(), features: fd.get('features').split(',').map(x => x.trim()).filter(Boolean) };
        d.services = s ? d.services.map(x => x.id === s.id ? obj : x) : [...d.services, obj];
        Store.save(d); toast('Service saved'); renderTab('services');
      });
      document.getElementById('add-srv').addEventListener('click', () => edit(null));
      root.querySelectorAll('[data-edit-srv]').forEach(b => b.addEventListener('click', () => edit(data.services.find(x => x.id === b.dataset.editSrv))));
      root.querySelectorAll('[data-del-srv]').forEach(b => b.addEventListener('click', () => { if (!confirm('Delete?')) return; const d = Store.load(); d.services = d.services.filter(x => x.id !== b.dataset.delSrv); Store.save(d); renderTab('services'); }));
    }

    if (tab === 'catalog') {
      root.innerHTML = `
        <div class="panel-card">
          <div class="panel-head"><h3>Catalog Items (${data.catalog.length})</h3><button class="abtn abtn-primary" id="add-cat">+ Add Item</button></div>
          <div class="table-wrap"><table class="adm-table"><thead><tr><th>Title</th><th>Category</th><th>Mode</th><th>USD</th><th>Actions</th></tr></thead><tbody>
            ${data.catalog.map(i => `<tr><td><strong>${esc(i.title)}</strong></td><td><span class="pill-tag">${esc(i.category)}</span></td><td>${esc(i.delivery || 'Hybrid')}</td><td>$${Number(i.priceUSD).toLocaleString()}</td><td style="white-space:nowrap;"><button class="abtn abtn-outline abtn-sm" data-edit-cat="${esc(i.id)}">Edit</button> <button class="abtn abtn-danger abtn-sm" data-del-cat="${esc(i.id)}">Delete</button></td></tr>`).join('')}
          </tbody></table></div>
        </div>
      `;
      const edit = (i) => openModal(i ? 'Edit Catalog Item' : 'Add Catalog Item', `
        <form class="aform-grid">
          <div class="afield"><label>Title</label><input name="title" value="${esc(i ? i.title : '')}" required></div>
          <div class="afield"><label>Category</label><input name="category" value="${esc(i ? i.category : 'Consultancy')}" required></div>
          <div class="afield"><label>Delivery Mode</label><input name="delivery" value="${esc(i ? i.delivery : 'Hybrid (On-Site / Remote)')}"></div>
          <div class="afield"><label>Price (USD)</label><input name="priceUSD" type="number" value="${esc(i ? i.priceUSD : 100)}" required></div>
          <div class="afield"><label>Billing</label><input name="billing" value="${esc(i ? i.billing : 'one-time')}"></div>
          <div class="afield"><label>Badge</label><input name="badge" value="${esc(i ? i.badge : 'Service')}"></div>
          <div class="afield"><label>Accent</label><select name="tone"><option value="gold" ${!i || i.tone === 'gold' ? 'selected' : ''}>Gold</option><option value="blue" ${i && i.tone === 'blue' ? 'selected' : ''}>Blue</option></select></div>
          <div class="afield"><label>Specs (comma-separated)</label><input name="specs" value="${esc(i ? (i.specs || []).join(', ') : '')}"></div>
          <div class="afield full"><label>Description</label><textarea name="shortDesc" required>${esc(i ? i.shortDesc : '')}</textarea></div>
          <div class="afield full" style="flex-direction:row;justify-content:flex-end;"><button type="submit" class="abtn abtn-primary">Save</button></div>
        </form>
      `, (fd) => {
        const d = Store.load();
        const obj = { id: i ? i.id : 'cat-' + Date.now(), title: fd.get('title').trim(), category: fd.get('category').trim(), delivery: fd.get('delivery').trim(), priceUSD: Number(fd.get('priceUSD')) || 0, billing: fd.get('billing').trim(), badge: fd.get('badge').trim(), tone: fd.get('tone'), shortDesc: fd.get('shortDesc').trim(), specs: fd.get('specs').split(',').map(x => x.trim()).filter(Boolean) };
        d.catalog = i ? d.catalog.map(x => x.id === i.id ? obj : x) : [...d.catalog, obj];
        Store.save(d); toast('Catalog item saved'); renderTab('catalog');
      });
      document.getElementById('add-cat').addEventListener('click', () => edit(null));
      root.querySelectorAll('[data-edit-cat]').forEach(b => b.addEventListener('click', () => edit(data.catalog.find(x => x.id === b.dataset.editCat))));
      root.querySelectorAll('[data-del-cat]').forEach(b => b.addEventListener('click', () => { if (!confirm('Delete?')) return; const d = Store.load(); d.catalog = d.catalog.filter(x => x.id !== b.dataset.delCat); Store.save(d); renderTab('catalog'); }));
    }

    if (tab === 'projects') {
      root.innerHTML = `
        <div class="panel-card">
          <div class="panel-head"><h3>Projects (${data.projects.length})</h3><button class="abtn abtn-primary" id="add-prj">+ Add Project</button></div>
          <div class="table-wrap"><table class="adm-table"><thead><tr><th>Title</th><th>Category</th><th>Year</th><th>Actions</th></tr></thead><tbody>
            ${data.projects.map(p => `<tr><td><strong>${esc(p.title)}</strong></td><td>${esc(p.category)}</td><td>${esc(p.year)}</td><td style="white-space:nowrap;"><button class="abtn abtn-outline abtn-sm" data-edit-prj="${esc(p.id)}">Edit</button> <button class="abtn abtn-danger abtn-sm" data-del-prj="${esc(p.id)}">Delete</button></td></tr>`).join('')}
          </tbody></table></div>
        </div>
      `;
      const edit = (p) => openModal(p ? 'Edit Project' : 'Add Project', `
        <form class="aform-grid">
          <div class="afield"><label>Title</label><input name="title" value="${esc(p ? p.title : '')}" required></div>
          <div class="afield"><label>Category</label><input name="category" value="${esc(p ? p.category : 'Web Application')}"></div>
          <div class="afield"><label>Client</label><input name="client" value="${esc(p ? p.client : '')}"></div>
          <div class="afield"><label>Year</label><input name="year" value="${esc(p ? p.year : '2026')}"></div>
          <div class="afield"><label>Accent</label><select name="tone"><option value="gold" ${!p || p.tone === 'gold' ? 'selected' : ''}>Gold</option><option value="blue" ${p && p.tone === 'blue' ? 'selected' : ''}>Blue</option></select></div>
          <div class="afield"><label>Outcome</label><input name="impact" value="${esc(p ? p.impact : '')}"></div>
          <div class="afield full"><label>Tags (comma-separated)</label><input name="tags" value="${esc(p ? (p.tags || []).join(', ') : '')}"></div>
          <div class="afield full"><label>Summary</label><textarea name="summary" required>${esc(p ? p.summary : '')}</textarea></div>
          <div class="afield full" style="flex-direction:row;justify-content:flex-end;"><button type="submit" class="abtn abtn-primary">Save</button></div>
        </form>
      `, (fd) => {
        const d = Store.load();
        const obj = { id: p ? p.id : 'prj-' + Date.now(), title: fd.get('title').trim(), category: fd.get('category').trim(), client: fd.get('client').trim(), year: fd.get('year').trim(), tone: fd.get('tone'), impact: fd.get('impact').trim(), tags: fd.get('tags').split(',').map(x => x.trim()).filter(Boolean), summary: fd.get('summary').trim() };
        d.projects = p ? d.projects.map(x => x.id === p.id ? obj : x) : [...d.projects, obj];
        Store.save(d); toast('Project saved'); renderTab('projects');
      });
      document.getElementById('add-prj').addEventListener('click', () => edit(null));
      root.querySelectorAll('[data-edit-prj]').forEach(b => b.addEventListener('click', () => edit(data.projects.find(x => x.id === b.dataset.editPrj))));
      root.querySelectorAll('[data-del-prj]').forEach(b => b.addEventListener('click', () => { if (!confirm('Delete?')) return; const d = Store.load(); d.projects = d.projects.filter(x => x.id !== b.dataset.delPrj); Store.save(d); renderTab('projects'); }));
    }

    if (tab === 'pricing') {
      root.innerHTML = `<div class="panel-card"><div class="panel-head"><h3>Pricing Plans</h3><button class="abtn abtn-primary" id="add-pln">+ Add Plan</button></div><div class="table-wrap"><table class="adm-table"><thead><tr><th>Plan</th><th>USD</th><th>Featured</th><th>Actions</th></tr></thead><tbody>${data.pricing.map(p => `<tr><td><strong>${esc(p.name)}</strong></td><td>$${Number(p.priceUSD).toLocaleString()}</td><td>${p.popular ? '<span class="pill-tag gold">Yes</span>' : 'No'}</td><td><button class="abtn abtn-outline abtn-sm" data-edit-pln="${esc(p.id)}">Edit</button> <button class="abtn abtn-danger abtn-sm" data-del-pln="${esc(p.id)}">Delete</button></td></tr>`).join('')}</tbody></table></div></div>`;
      const edit = (p) => openModal(p ? 'Edit Plan' : 'Add Plan', `<form class="aform-grid"><div class="afield"><label>Name</label><input name="name" value="${esc(p ? p.name : '')}" required></div><div class="afield"><label>Price (USD)</label><input name="priceUSD" type="number" value="${esc(p ? p.priceUSD : 400)}" required></div><div class="afield"><label>Period</label><input name="period" value="${esc(p ? p.period : 'project')}"></div><div class="afield"><label>Featured</label><select name="popular"><option value="false" ${!p || !p.popular ? 'selected' : ''}>No</option><option value="true" ${p && p.popular ? 'selected' : ''}>Yes</option></select></div><div class="afield full"><label>Subtitle</label><input name="subtitle" value="${esc(p ? p.subtitle : '')}"></div><div class="afield full"><label>Features (one per line)</label><textarea name="features">${esc(p ? (p.features || []).join('\n') : '')}</textarea></div><div class="afield full" style="flex-direction:row;justify-content:flex-end;"><button type="submit" class="abtn abtn-primary">Save</button></div></form>`, (fd) => {
        const d = Store.load();
        const obj = { id: p ? p.id : 'pln-' + Date.now(), name: fd.get('name').trim(), subtitle: fd.get('subtitle').trim(), priceUSD: Number(fd.get('priceUSD')) || 0, period: fd.get('period').trim(), popular: fd.get('popular') === 'true', features: fd.get('features').split('\n').map(x => x.trim()).filter(Boolean) };
        d.pricing = p ? d.pricing.map(x => x.id === p.id ? obj : x) : [...d.pricing, obj];
        Store.save(d); toast('Plan saved'); renderTab('pricing');
      });
      document.getElementById('add-pln').addEventListener('click', () => edit(null));
      root.querySelectorAll('[data-edit-pln]').forEach(b => b.addEventListener('click', () => edit(data.pricing.find(x => x.id === b.dataset.editPln))));
      root.querySelectorAll('[data-del-pln]').forEach(b => b.addEventListener('click', () => { if (!confirm('Delete?')) return; const d = Store.load(); d.pricing = d.pricing.filter(x => x.id !== b.dataset.delPln); Store.save(d); renderTab('pricing'); }));
    }

    if (tab === 'team') {
      root.innerHTML = `<div class="panel-card"><div class="panel-head"><h3>Team Members</h3><button class="abtn abtn-primary" id="add-tm">+ Add Member</button></div><div class="table-wrap"><table class="adm-table"><thead><tr><th>Name</th><th>Role</th><th>Actions</th></tr></thead><tbody>${data.team.map(m => `<tr><td><strong>${esc(m.name)}</strong></td><td>${esc(m.role)}</td><td><button class="abtn abtn-outline abtn-sm" data-edit-tm="${esc(m.id)}">Edit</button> <button class="abtn abtn-danger abtn-sm" data-del-tm="${esc(m.id)}">Delete</button></td></tr>`).join('')}</tbody></table></div></div>`;
      const edit = (m) => openModal(m ? 'Edit Member' : 'Add Member', `<form class="aform-grid"><div class="afield"><label>Name</label><input name="name" value="${esc(m ? m.name : '')}" required></div><div class="afield"><label>Role</label><input name="role" value="${esc(m ? m.role : '')}" required></div><div class="afield"><label>Initials</label><input name="initials" value="${esc(m ? m.initials : 'JT')}"></div><div class="afield"><label>Accent</label><select name="tone"><option value="gold">Gold</option><option value="blue" ${m && m.tone === 'blue' ? 'selected' : ''}>Blue</option></select></div><div class="afield full"><label>LinkedIn</label><input name="linkedin" value="${esc(m ? m.linkedin : '')}"></div><div class="afield full"><label>Bio</label><textarea name="bio">${esc(m ? m.bio : '')}</textarea></div><div class="afield full" style="flex-direction:row;justify-content:flex-end;"><button type="submit" class="abtn abtn-primary">Save</button></div></form>`, (fd) => {
        const d = Store.load();
        const obj = { id: m ? m.id : 'tm-' + Date.now(), name: fd.get('name').trim(), role: fd.get('role').trim(), initials: fd.get('initials').trim().toUpperCase(), tone: fd.get('tone'), linkedin: fd.get('linkedin').trim(), bio: fd.get('bio').trim() };
        d.team = m ? d.team.map(x => x.id === m.id ? obj : x) : [...d.team, obj];
        Store.save(d); toast('Saved'); renderTab('team');
      });
      document.getElementById('add-tm').addEventListener('click', () => edit(null));
      root.querySelectorAll('[data-edit-tm]').forEach(b => b.addEventListener('click', () => edit(data.team.find(x => x.id === b.dataset.editTm))));
      root.querySelectorAll('[data-del-tm]').forEach(b => b.addEventListener('click', () => { if (!confirm('Delete?')) return; const d = Store.load(); d.team = d.team.filter(x => x.id !== b.dataset.delTm); Store.save(d); renderTab('team'); }));
    }

    if (tab === 'testimonials') {
      root.innerHTML = `<div class="panel-card"><div class="panel-head"><h3>Testimonials</h3><button class="abtn abtn-primary" id="add-tst">+ Add</button></div><div class="table-wrap"><table class="adm-table"><thead><tr><th>Client</th><th>Role</th><th>Quote</th><th>Actions</th></tr></thead><tbody>${data.testimonials.map(t => `<tr><td><strong>${esc(t.name)}</strong></td><td>${esc(t.role)}</td><td>${esc(t.quote)}</td><td><button class="abtn abtn-outline abtn-sm" data-edit-tst="${esc(t.id)}">Edit</button> <button class="abtn abtn-danger abtn-sm" data-del-tst="${esc(t.id)}">Delete</button></td></tr>`).join('')}</tbody></table></div></div>`;
      const edit = (t) => openModal(t ? 'Edit Testimonial' : 'Add Testimonial', `<form class="aform-grid"><div class="afield"><label>Client</label><input name="name" value="${esc(t ? t.name : '')}" required></div><div class="afield"><label>Role</label><input name="role" value="${esc(t ? t.role : '')}"></div><div class="afield full"><label>Quote</label><textarea name="quote" required>${esc(t ? t.quote : '')}</textarea></div><div class="afield full" style="flex-direction:row;justify-content:flex-end;"><button type="submit" class="abtn abtn-primary">Save</button></div></form>`, (fd) => {
        const d = Store.load();
        const obj = { id: t ? t.id : 'tst-' + Date.now(), name: fd.get('name').trim(), role: fd.get('role').trim(), quote: fd.get('quote').trim() };
        d.testimonials = t ? d.testimonials.map(x => x.id === t.id ? obj : x) : [...d.testimonials, obj];
        Store.save(d); toast('Saved'); renderTab('testimonials');
      });
      document.getElementById('add-tst').addEventListener('click', () => edit(null));
      root.querySelectorAll('[data-edit-tst]').forEach(b => b.addEventListener('click', () => edit(data.testimonials.find(x => x.id === b.dataset.editTst))));
      root.querySelectorAll('[data-del-tst]').forEach(b => b.addEventListener('click', () => { if (!confirm('Delete?')) return; const d = Store.load(); d.testimonials = d.testimonials.filter(x => x.id !== b.dataset.delTst); Store.save(d); renderTab('testimonials'); }));
    }

    if (tab === 'inquiries') {
      root.innerHTML = `<div class="panel-card"><div class="panel-head"><h3>Inquiries (${(data.inquiries || []).length})</h3></div>${renderInquiryTable(data.inquiries || [], false)}</div>`;
      root.querySelectorAll('[data-del-inq]').forEach(b => b.addEventListener('click', () => { const d = Store.load(); d.inquiries = (d.inquiries || []).filter(x => x.id !== b.dataset.delInq); Store.save(d); renderTab('inquiries'); }));
      root.querySelectorAll('[data-mark-inq]').forEach(b => b.addEventListener('click', () => { const d = Store.load(); d.inquiries = (d.inquiries || []).map(x => x.id === b.dataset.markInq ? { ...x, status: 'Resolved' } : x); Store.save(d); renderTab('inquiries'); }));
    }

    if (tab === 'publish') {
      root.innerHTML = `
        <div class="panel-card">
          <div class="panel-head"><h3>Export / Import Site Template Data</h3></div>
          <p style="font-size:0.88rem;color:var(--adm-muted);margin-bottom:16px;">Export your complete site configuration (including uploaded logo, favicon, portrait, copy, services, catalog, and pricing) as <code>site-data.json</code> to publish live on Netlify/Vercel or reuse this website as a template for another company.</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:18px;">
            <button class="abtn abtn-primary" id="pub-export">Download site-data.json</button>
            <label class="abtn abtn-blue" style="cursor:pointer;">Import site-data.json<input type="file" id="pub-import" accept="application/json" style="display:none;"></label>
            <button class="abtn abtn-danger" id="pub-reset">Reset to Default</button>
          </div>
          <div class="afield"><label>JSON Snapshot</label><textarea readonly style="min-height:240px;font-family:monospace;font-size:0.78rem;">${esc(JSON.stringify(data, null, 2))}</textarea></div>
        </div>
      `;
      document.getElementById('pub-export').addEventListener('click', () => { Store.exportJSON(); toast('Downloaded site-data.json'); });
      document.getElementById('pub-import').addEventListener('change', (e) => {
        const f = e.target.files[0]; if (!f) return;
        const r = new FileReader();
        r.onload = () => { try { Store.save(JSON.parse(r.result)); toast('Imported!'); renderTab('publish'); } catch { alert('Invalid JSON file.'); } };
        r.readAsText(f);
      });
      document.getElementById('pub-reset').addEventListener('click', () => { if (!confirm('Reset everything to defaults?')) return; Store.reset(); toast('Reset complete'); renderTab('dashboard'); });
    }
  }

  function renderInquiryTable(list, compact) {
    if (!list.length) return `<p style="color:var(--adm-muted);font-size:0.88rem;">No inquiries submitted yet.</p>`;
    return `<div class="table-wrap"><table class="adm-table"><thead><tr><th>Date</th><th>Name</th><th>Contact</th><th>Subject</th><th>Status</th>${compact ? '' : '<th>Actions</th>'}</tr></thead><tbody>${list.map(i => `<tr><td style="font-size:0.78rem;white-space:nowrap;">${esc(i.date)}</td><td><strong>${esc(i.name)}</strong></td><td style="font-size:0.8rem;">${esc(i.email)}<br>${esc(i.phone)}</td><td><strong>${esc(i.subject)}</strong><div style="font-size:0.78rem;color:var(--adm-muted);">${esc(i.message)}</div></td><td><span class="pill-tag ${i.status === 'Resolved' ? 'green' : 'gold'}">${esc(i.status)}</span></td>${compact ? '' : `<td><button class="abtn abtn-outline abtn-sm" data-mark-inq="${esc(i.id)}">Resolve</button> <button class="abtn abtn-danger abtn-sm" data-del-inq="${esc(i.id)}">Delete</button></td>`}</tr>`).join('')}</tbody></table></div>`;
  }

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('login-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const input = document.getElementById('login-pass').value.trim();
      const expected = Store.load().company.adminPasscode || 'jtech2026';
      if (input === expected) { sessionStorage.setItem(AUTH_KEY, '1'); checkAuth(); }
      else { document.getElementById('login-error').textContent = 'Incorrect passcode.'; }
    });
    document.getElementById('adm-logout-btn').addEventListener('click', () => { sessionStorage.removeItem(AUTH_KEY); checkAuth(); });
    document.querySelectorAll('.adm-nav button').forEach(btn => btn.addEventListener('click', () => renderTab(btn.dataset.tab)));
    document.getElementById('adm-modal-close').addEventListener('click', closeModal);
    document.getElementById('adm-modal-bg').addEventListener('click', (e) => { if (e.target.id === 'adm-modal-bg') closeModal(); });
    checkAuth();
  });
})();
