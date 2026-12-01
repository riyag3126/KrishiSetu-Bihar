// KrishiSetu Bihar — Main Application State, Routing, Rendering & Interactions

(function () {
  const { data, i18n, illustrations } = window.KrishiSetu;
  const { TRANSLATIONS, tUnit, tEquip, tCrop, tStatus } = i18n;
  const { ICONS, getEquipmentIllustration, getHeroIllustration } = illustrations;

  const STORAGE_KEY = 'krishisetu_bihar_state_v1';

  function loadInitialState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed.equipment) && Array.isArray(parsed.requests)) {
          return {
            lang: parsed.lang === 'hi' ? 'hi' : 'en',
            activePage: parsed.activePage || 'home',
            equipment: parsed.equipment,
            requests: parsed.requests,
            ownerRequestOverrides: parsed.ownerRequestOverrides || {}
          };
        }
      }
    } catch (_) {
      // Fallback to default demo state
    }
    return {
      lang: 'en',
      activePage: 'home',
      equipment: JSON.parse(JSON.stringify(data.DEFAULT_EQUIPMENT)),
      requests: JSON.parse(JSON.stringify(data.DEFAULT_REQUESTS)),
      ownerRequestOverrides: {}
    };
  }

  const persisted = loadInitialState();

  const state = {
    lang: persisted.lang,
    activePage: getHashPage() || persisted.activePage || 'home',
    mobileMenuOpen: false,
    equipment: persisted.equipment,
    requests: persisted.requests,
    ownerRequestOverrides: persisted.ownerRequestOverrides,
    // Marketplace filters
    marketSearch: '',
    marketType: 'All',
    marketOnlyAvail: false,
    // Farmer Portal draft form + filter
    farmerForm: {
      farmerName: '',
      village: 'Bihta',
      customVillage: '',
      crop: 'Wheat',
      landArea: '1',
      landUnit: 'acre',
      equipmentType: 'Seed Drill',
      rentalDate: '2026-12-10'
    },
    farmerReqFilter: 'all',
    // Owner add equipment draft
    ownerForm: {
      name: '',
      type: 'Tractor',
      village: 'Bihta',
      price: '2000',
      availability: 'Available'
    },
    // AI Clustering animation state
    isScanning: false,
    lastAnalyzedAt: null
  };

  function getHashPage() {
    const hash = window.location.hash.replace('#', '').trim();
    const valid = ['home', 'farmer', 'marketplace', 'ai-cluster', 'owner'];
    return valid.includes(hash) ? hash : null;
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          lang: state.lang,
          activePage: state.activePage,
          equipment: state.equipment,
          requests: state.requests,
          ownerRequestOverrides: state.ownerRequestOverrides
        })
      );
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `${ICONS.checkCircle}<span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3400);
  }

  function navigateTo(page) {
    state.activePage = page;
    state.mobileMenuOpen = false;
    window.location.hash = page;
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function getEffectiveRequests() {
    const { clusters } = data.runAIClustering(state.requests, state.equipment);
    const groupedIds = new Set();
    clusters.forEach(c => c.requests.forEach(r => groupedIds.add(r.id)));

    return state.requests.map(r => {
      const override = state.ownerRequestOverrides[r.id];
      const computedStatus = override || (groupedIds.has(r.id) ? 'Grouped' : (r.status === 'Grouped' ? 'Pending' : r.status));
      return { ...r, effectiveStatus: computedStatus };
    });
  }

  function formatUnitLabel(value, unit, lang) {
    if (lang === 'en' && unit === 'acre' && Number(value) === 1) {
      return 'Acre';
    }
    return tUnit(unit, lang);
  }

  function availabilityBadgeClass(avail) {
    if (avail === 'Available') return 'badge-green';
    if (avail === 'Limited') return 'badge-amber';
    if (avail === 'Booked' || avail === 'Unavailable') return 'badge-red';
    return 'badge-gray';
  }

  function statusBadgeClass(status) {
    if (status === 'Grouped' || status === 'Confirmed') return 'badge-green';
    if (status === 'Pending') return 'badge-amber';
    if (status === 'On Hold') return 'badge-red';
    return 'badge-gray';
  }

  function renderHeader(t) {
    const navItems = [
      { id: 'home', label: t.nav.home },
      { id: 'farmer', label: t.nav.farmer },
      { id: 'marketplace', label: t.nav.marketplace },
      { id: 'ai-cluster', label: t.nav.aiCluster, icon: ICONS.sparkles },
      { id: 'owner', label: t.nav.owner }
    ];

    const navHtml = navItems
      .map(item => `
        <button class="nav-link ${state.activePage === item.id ? 'active' : ''}" data-nav="${item.id}">
          ${item.icon || ''}${escapeHtml(item.label)}
        </button>
      `)
      .join('');

    return `
      <div class="demo-strip">
        <div class="demo-strip-inner">
          ${ICONS.shieldAlert}
          <span>${escapeHtml(t.demoBanner)}</span>
        </div>
      </div>
      <header class="site-header">
        <div class="header-inner">
          <button class="brand-btn" data-nav="home" aria-label="${escapeHtml(t.brandName)}">
            ${ICONS.logo}
            <div>
              <div class="brand-title">${escapeHtml(t.brandName)}</div>
              <div class="brand-sub">${escapeHtml(t.brandTagline)}</div>
            </div>
          </button>

          <nav class="desktop-nav" aria-label="Main navigation">
            ${navHtml}
          </nav>

          <div class="header-actions">
            <button id="lang-toggle-btn" class="lang-btn" type="button">
              ${ICONS.globe}
              <span>${escapeHtml(t.langToggle)}</span>
            </button>
            <button id="reset-demo-btn" class="reset-btn" type="button" title="${escapeHtml(t.resetDemo)}">
              ${ICONS.refresh}
              <span>${escapeHtml(t.resetDemo)}</span>
            </button>
            <button id="mobile-menu-toggle" class="mobile-menu-btn" type="button" aria-label="Menu">
              ${state.mobileMenuOpen ? ICONS.close : ICONS.menu}
            </button>
          </div>
        </div>
        <div class="mobile-drawer ${state.mobileMenuOpen ? 'open' : ''}">
          ${navHtml}
        </div>
      </header>
    `;
  }

  function renderHome(t) {
    const benefitIcons = [ICONS.rupee, ICONS.tractor, ICONS.truck, ICONS.globe];

    return `
      <section class="hero-section">
        <div>
          <div class="hero-badge">${ICONS.sprout}<span>${escapeHtml(t.home.badge)}</span></div>
          <h1 class="hero-title">${escapeHtml(t.home.heroTitle)}</h1>
          <p class="hero-desc">${escapeHtml(t.home.heroSubtitle)}</p>
          <div class="hero-ctas">
            <button class="btn btn-primary" data-nav="farmer">
              ${ICONS.sprout}
              <span>${escapeHtml(t.home.ctaFarmer)}</span>
            </button>
            <button class="btn btn-secondary" data-nav="owner">
              ${ICONS.tractor}
              <span>${escapeHtml(t.home.ctaOwner)}</span>
            </button>
            <button class="btn btn-amber" data-nav="ai-cluster">
              ${ICONS.sparkles}
              <span>${escapeHtml(t.home.ctaCluster)}</span>
            </button>
          </div>
        </div>
        <div class="hero-illustration">
          ${getHeroIllustration()}
        </div>
      </section>

      <section class="stats-grid">
        ${t.home.stats.map(s => `
          <div class="stat-card">
            <div class="stat-val">${escapeHtml(s.value)}</div>
            <div class="stat-lbl">${escapeHtml(s.label)}</div>
          </div>
        `).join('')}
      </section>

      <section>
        <div class="section-head">
          <h2>${escapeHtml(t.home.benefitsTitle)}</h2>
          <p>${escapeHtml(t.home.benefitsSubtitle)}</p>
        </div>
        <div class="benefits-grid">
          ${t.home.benefits.map((b, i) => `
            <div class="benefit-card">
              <div class="benefit-icon">${benefitIcons[i % benefitIcons.length]}</div>
              <h3>${escapeHtml(b.title)}</h3>
              <p>${escapeHtml(b.desc)}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <section>
        <div class="section-head">
          <h2>${escapeHtml(t.home.howTitle)}</h2>
          <p>${escapeHtml(t.home.howSubtitle)}</p>
        </div>
        <div class="steps-grid">
          ${t.home.steps.map(st => `
            <div class="step-card">
              <span class="step-num">${escapeHtml(st.num)}</span>
              <h3>${escapeHtml(st.title)}</h3>
              <p>${escapeHtml(st.desc)}</p>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="ai-spotlight">
        <div>
          <div class="ai-spotlight-badge">${ICONS.sparkles}<span>${escapeHtml(t.home.aiSpotlightBadge)}</span></div>
          <h2>${escapeHtml(t.home.aiSpotlightTitle)}</h2>
          <p>${escapeHtml(t.home.aiSpotlightDesc)}</p>
        </div>
        <button class="btn btn-amber" data-nav="ai-cluster" style="white-space:nowrap;">
          <span>${escapeHtml(t.home.aiSpotlightBtn)}</span>
          ${ICONS.arrowRight}
        </button>
      </section>
    `;
  }

  function renderFarmerPortal(t) {
    const effectiveReqs = getEffectiveRequests();
    const filteredReqs = state.farmerReqFilter === 'mine'
      ? effectiveReqs.filter(r => !r.isSample)
      : effectiveReqs;

    const eqOptions = data.EQUIPMENT_TYPES.map(type => `
      <option value="${escapeHtml(type)}" ${state.farmerForm.equipmentType === type ? 'selected' : ''}>
        ${escapeHtml(tEquip(type, state.lang))}
      </option>
    `).join('');

    const cropOptions = data.BIHAR_CROPS.map(crop => `
      <option value="${escapeHtml(crop)}" ${state.farmerForm.crop === crop ? 'selected' : ''}>
        ${escapeHtml(tCrop(crop, state.lang))}
      </option>
    `).join('');

    const villageOptions = data.BIHAR_VILLAGES.map(v => `
      <option value="${escapeHtml(v)}" ${state.farmerForm.village === v ? 'selected' : ''}>${escapeHtml(v)}</option>
    `).join('');

    const convertedAcres = data.toAcres(state.farmerForm.landArea, state.farmerForm.landUnit);

    const availableEquipment = state.equipment.filter(e => e.availability !== 'Unavailable' && e.availability !== 'Booked');

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">${ICONS.sprout}<span>${escapeHtml(t.farmer.title)}</span></h1>
          <p class="page-subtitle">${escapeHtml(t.farmer.subtitle)}</p>
        </div>
        <button class="btn btn-amber" data-nav="ai-cluster">
          ${ICONS.sparkles}
          <span>${escapeHtml(t.farmer.goToCluster)}</span>
        </button>
      </div>

      <div class="portal-grid">
        <div class="card">
          <h2 style="font-size:1.18rem; color:var(--green-900); margin-bottom:16px;">${escapeHtml(t.farmer.formTitle)}</h2>
          <form id="farmer-request-form" class="form-grid">
            <div class="form-group">
              <label class="form-label" for="f-name">${escapeHtml(t.farmer.farmerName)}</label>
              <input id="f-name" class="form-input" type="text" required placeholder="${escapeHtml(t.farmer.farmerNamePh)}" value="${escapeHtml(state.farmerForm.farmerName)}" />
            </div>

            <div class="form-group">
              <label class="form-label" for="f-village">${escapeHtml(t.farmer.village)}</label>
              <select id="f-village" class="form-select">
                ${villageOptions}
                <option value="__custom__" ${state.farmerForm.village === '__custom__' ? 'selected' : ''}>Other (Custom) / अन्य</option>
              </select>
            </div>

            ${state.farmerForm.village === '__custom__' ? `
              <div class="form-group full">
                <label class="form-label" for="f-custom-village">${escapeHtml(t.farmer.customVillagePh)}</label>
                <input id="f-custom-village" class="form-input" type="text" required placeholder="${escapeHtml(t.farmer.customVillagePh)}" value="${escapeHtml(state.farmerForm.customVillage)}" />
              </div>
            ` : ''}

            <div class="form-group">
              <label class="form-label" for="f-crop">${escapeHtml(t.farmer.crop)}</label>
              <select id="f-crop" class="form-select">
                ${cropOptions}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" for="f-date">${escapeHtml(t.farmer.rentalDate)}</label>
              <input id="f-date" class="form-input" type="date" required value="${escapeHtml(state.farmerForm.rentalDate)}" />
            </div>

            <div class="form-group full">
              <label class="form-label" for="f-area">${escapeHtml(t.farmer.landArea)} (${escapeHtml(t.units.acre)} / ${escapeHtml(t.units.bigha)} / ${escapeHtml(t.units.katha)})</label>
              <div class="land-row">
                <input id="f-area" class="form-input" type="number" min="0.1" step="0.1" required value="${escapeHtml(state.farmerForm.landArea)}" />
                <select id="f-unit" class="form-select">
                  <option value="acre" ${state.farmerForm.landUnit === 'acre' ? 'selected' : ''}>${escapeHtml(t.units.acre)}</option>
                  <option value="bigha" ${state.farmerForm.landUnit === 'bigha' ? 'selected' : ''}>${escapeHtml(t.units.bigha)}</option>
                  <option value="katha" ${state.farmerForm.landUnit === 'katha' ? 'selected' : ''}>${escapeHtml(t.units.katha)}</option>
                </select>
              </div>
              <div id="land-conversion-preview" class="conversion-pill">
                ${ICONS.tag}
                <span>${escapeHtml(t.farmer.convertedHint)}: <strong>${convertedAcres} ${escapeHtml(formatUnitLabel(convertedAcres, 'acre', state.lang))}</strong> (1 Bigha = 20 Katha ≈ 0.625 Acre)</span>
              </div>
            </div>

            <div class="form-group full">
              <label class="form-label" for="f-equipment">${escapeHtml(t.farmer.requiredEquipment)}</label>
              <select id="f-equipment" class="form-select">
                ${eqOptions}
              </select>
            </div>

            <div class="form-group full" style="margin-top:6px;">
              <button class="btn btn-primary" type="submit" style="width:100%;">
                ${ICONS.plus}
                <span>${escapeHtml(t.farmer.submitBtn)}</span>
              </button>
            </div>
          </form>
        </div>

        <div class="card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; margin-bottom:6px;">
            <h2 style="font-size:1.15rem; color:var(--green-900);">${escapeHtml(t.farmer.quickAvailTitle)}</h2>
            <button class="btn btn-ghost btn-sm" data-nav="marketplace">${escapeHtml(t.nav.marketplace)}</button>
          </div>
          <p style="font-size:0.86rem; color:var(--slate-600); margin-bottom:14px;">${escapeHtml(t.farmer.quickAvailSub)}</p>
          <div class="quick-eq-list">
            ${availableEquipment.map(eq => {
              const displayName = state.lang === 'hi' && eq.nameHi ? eq.nameHi : eq.name;
              return `
                <div class="quick-eq-item">
                  <div>
                    <div style="font-weight:700; color:var(--green-950); font-size:0.94rem;">${escapeHtml(displayName)}</div>
                    <div class="quick-eq-meta">
                      <span>${ICONS.mapPin} ${escapeHtml(eq.village)}</span>
                      <span>${ICONS.tractor} ${escapeHtml(tEquip(eq.type, state.lang))}</span>
                      <span><strong>₹${eq.price.toLocaleString('en-IN')}</strong></span>
                    </div>
                  </div>
                  <button class="btn btn-secondary btn-sm select-eq-quick" data-type="${escapeHtml(eq.type)}" data-village="${escapeHtml(eq.village)}">
                    ${escapeHtml(t.farmer.selectMachineBtn)}
                  </button>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>

      <div class="card">
        <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:12px; margin-bottom:14px;">
          <div>
            <h2 style="font-size:1.18rem; color:var(--green-900);">${escapeHtml(t.farmer.requestsTitle)}</h2>
            <p style="font-size:0.86rem; color:var(--slate-600);">${escapeHtml(t.farmer.requestsSub)}</p>
          </div>
          <div class="filter-pills">
            <button class="pill-btn ${state.farmerReqFilter === 'all' ? 'active' : ''}" data-req-filter="all">${escapeHtml(t.farmer.filterAll)} (${effectiveReqs.length})</button>
            <button class="pill-btn ${state.farmerReqFilter === 'mine' ? 'active' : ''}" data-req-filter="mine">${escapeHtml(t.farmer.filterMine)} (${effectiveReqs.filter(r => !r.isSample).length})</button>
          </div>
        </div>

        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>${escapeHtml(t.farmer.cols.id)}</th>
                <th>${escapeHtml(t.farmer.cols.farmer)}</th>
                <th>${escapeHtml(t.farmer.cols.village)}</th>
                <th>${escapeHtml(t.farmer.cols.crop)}</th>
                <th>${escapeHtml(t.farmer.cols.land)}</th>
                <th>${escapeHtml(t.farmer.cols.equipment)}</th>
                <th>${escapeHtml(t.farmer.cols.date)}</th>
                <th>${escapeHtml(t.farmer.cols.status)}</th>
              </tr>
            </thead>
            <tbody>
              ${filteredReqs.length === 0 ? `
                <tr><td colspan="8" style="text-align:center; padding:24px; color:var(--slate-500);">No custom requests added yet — submit one above!</td></tr>
              ` : filteredReqs.map(req => `
                <tr class="${!req.isSample ? 'row-highlight' : ''}">
                  <td><strong>${escapeHtml(req.id)}</strong></td>
                  <td><strong>${escapeHtml(req.farmerName)}</strong></td>
                  <td>${escapeHtml(req.village)}</td>
                  <td>${escapeHtml(tCrop(req.crop, state.lang))}</td>
                  <td>
                    ${escapeHtml(req.landArea)} ${escapeHtml(formatUnitLabel(req.landArea, req.landUnit, state.lang))}
                    ${req.landUnit !== 'acre' ? `<span style="color:var(--slate-500); font-size:0.8rem;"> (${req.acres} ${escapeHtml(formatUnitLabel(req.acres, 'acre', state.lang))})</span>` : ''}
                  </td>
                  <td>${escapeHtml(tEquip(req.equipmentType, state.lang))}</td>
                  <td>${escapeHtml(data.formatDateDisplay(req.rentalDate, state.lang))}</td>
                  <td><span class="badge ${statusBadgeClass(req.effectiveStatus)}">${escapeHtml(tStatus(req.effectiveStatus, state.lang))}</span></td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function getFilteredMarketplaceEquipment() {
    const query = state.marketSearch.trim().toLowerCase();
    return state.equipment.filter(eq => {
      const typeOk = state.marketType === 'All' || eq.type === state.marketType;
      const availOk = !state.marketOnlyAvail || eq.availability === 'Available';
      const searchTarget = `${eq.name} ${eq.nameHi || ''} ${eq.village} ${eq.owner} ${eq.type}`.toLowerCase();
      const searchOk = !query || searchTarget.includes(query);
      return typeOk && availOk && searchOk;
    });
  }

  function renderMarketplaceGrid(t, filtered) {
    if (filtered.length === 0) {
      return `
        <div class="card" style="text-align:center; padding:42px 20px; color:var(--slate-600);">
          <p style="margin-bottom:12px;">${escapeHtml(t.marketplace.noResults)}</p>
          <button id="clear-market-filters" class="btn btn-secondary btn-sm">Reset Filters</button>
        </div>
      `;
    }
    return `
      <div class="equip-grid">
        ${filtered.map(eq => {
          const displayName = state.lang === 'hi' && eq.nameHi ? eq.nameHi : eq.name;
          return `
            <article class="equip-card">
              <div class="equip-media">
                <span class="equip-type-tag">${escapeHtml(tEquip(eq.type, state.lang))}</span>
                ${getEquipmentIllustration(eq.type)}
              </div>
              <div class="equip-body">
                <div class="equip-title-row">
                  <h3 class="equip-name">${escapeHtml(displayName)}</h3>
                  <span class="badge ${availabilityBadgeClass(eq.availability)}">${escapeHtml(tStatus(eq.availability, state.lang))}</span>
                </div>
                <div class="equip-spec">${escapeHtml(eq.hpOrSpec || '')}</div>
                <div class="equip-info-row">
                  <span class="equip-info-item">${ICONS.mapPin} <strong>${escapeHtml(eq.village)}</strong></span>
                  <span class="equip-info-item">${ICONS.users} ${escapeHtml(t.marketplace.ownerLabel)}: ${escapeHtml(eq.owner)}</span>
                </div>
                <div class="equip-footer">
                  <div>
                    <span class="price-val">₹${Number(eq.price).toLocaleString('en-IN')}</span>
                    <span class="price-unit">${escapeHtml(t.marketplace.perDay)}</span>
                  </div>
                  <button class="btn btn-primary btn-sm request-from-market" data-type="${escapeHtml(eq.type)}" data-village="${escapeHtml(eq.village)}">
                    ${escapeHtml(t.marketplace.requestBtn)}
                  </button>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderMarketplace(t) {
    const filtered = getFilteredMarketplaceEquipment();
    const filterTypes = ['All', ...data.EQUIPMENT_TYPES];

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">${ICONS.tractor}<span>${escapeHtml(t.marketplace.title)}</span></h1>
          <p class="page-subtitle">${escapeHtml(t.marketplace.subtitle)}</p>
        </div>
        <button class="btn btn-primary" data-nav="farmer">
          ${ICONS.plus}
          <span>${escapeHtml(t.home.ctaFarmer)}</span>
        </button>
      </div>

      <div class="market-controls">
        <div class="search-row">
          <div class="search-box">
            ${ICONS.search}
            <input id="market-search-input" class="form-input" type="search" placeholder="${escapeHtml(t.marketplace.searchPh)}" value="${escapeHtml(state.marketSearch)}" />
          </div>
          <label class="checkbox-label">
            <input id="market-avail-toggle" type="checkbox" ${state.marketOnlyAvail ? 'checked' : ''} />
            <span>${escapeHtml(t.marketplace.onlyAvailable)}</span>
          </label>
        </div>
        <div class="filter-pills">
          ${filterTypes.map(ft => `
            <button class="pill-btn ${state.marketType === ft ? 'active' : ''}" data-market-type="${escapeHtml(ft)}">
              ${ft === 'All' ? escapeHtml(t.marketplace.allTypes) : escapeHtml(tEquip(ft, state.lang))}
            </button>
          `).join('')}
        </div>
      </div>

      <div id="marketplace-results-container">
        ${renderMarketplaceGrid(t, filtered)}
      </div>
    `;
  }

  function renderAICluster(t) {
    const { clusters, standalone } = data.runAIClustering(state.requests, state.equipment);
    const totalGroupedFarmers = clusters.reduce((sum, c) => sum + c.farmers.length, 0);
    const totalSampleSavings = clusters.reduce((sum, c) => sum + c.discountAmount, 0);

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">${ICONS.sparkles}<span>${escapeHtml(t.ai.title)}</span></h1>
          <p class="page-subtitle">${escapeHtml(t.ai.subtitle)}</p>
        </div>
        <button id="run-ai-analysis-btn" class="btn btn-amber" ${state.isScanning ? 'disabled' : ''}>
          ${ICONS.sparkles}
          <span>${escapeHtml(state.isScanning ? t.ai.runningBtn : t.ai.runBtn)}</span>
        </button>
      </div>

      <div class="disclaimer-box" role="note">
        ${ICONS.shieldAlert}
        <div>
          <h4>${escapeHtml(t.ai.disclaimerTitle)}</h4>
          <p>${escapeHtml(t.ai.disclaimerBody)}</p>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-label">${escapeHtml(t.ai.totalRequests)}</div>
          <div class="kpi-value">${state.requests.length}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">${escapeHtml(t.ai.clustersFound)}</div>
          <div class="kpi-value">${clusters.length}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">${escapeHtml(t.ai.groupedFarmers)}</div>
          <div class="kpi-value">${totalGroupedFarmers}</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-label">${escapeHtml(t.ai.sampleSavings)}</div>
          <div class="kpi-value" style="color:var(--green-700);">₹${totalSampleSavings.toLocaleString('en-IN')}</div>
        </div>
      </div>

      <h2 style="font-size:1.22rem; color:var(--green-900); margin-bottom:14px;">${escapeHtml(t.ai.compatibleTitle)}</h2>

      ${clusters.length === 0 ? `
        <div class="card" style="text-align:center; padding:32px; color:var(--slate-600); margin-bottom:24px;">
          ${escapeHtml(t.ai.noClusters)}
        </div>
      ` : clusters.map(cluster => `
        <div class="cluster-card ${state.isScanning ? 'scanning' : ''}">
          <div class="cluster-header">
            <div class="cluster-id">
              ${ICONS.users}
              <span>${escapeHtml(t.ai.groupId)}: ${escapeHtml(cluster.groupId)}</span>
              <span class="badge badge-green">15% ${escapeHtml(t.ai.discountLabel)}</span>
            </div>
            <div style="font-size:0.86rem; color:var(--slate-600); font-weight:600;">
              ${escapeHtml(cluster.matchedEquipmentName)}
            </div>
          </div>

          <div class="cluster-grid">
            <div>
              <div class="cluster-meta-grid">
                <div class="meta-tile">
                  <div class="meta-tile-label">${escapeHtml(t.ai.villageLabel)}</div>
                  <div class="meta-tile-val">${ICONS.mapPin} ${escapeHtml(cluster.village)}</div>
                </div>
                <div class="meta-tile">
                  <div class="meta-tile-label">${escapeHtml(t.ai.equipmentLabel)}</div>
                  <div class="meta-tile-val">${ICONS.tractor} ${escapeHtml(tEquip(cluster.equipmentType, state.lang))}</div>
                </div>
                <div class="meta-tile">
                  <div class="meta-tile-label">${escapeHtml(t.ai.dateLabel)}</div>
                  <div class="meta-tile-val">${ICONS.calendar} ${escapeHtml(data.formatDateDisplay(cluster.rentalDate, state.lang))}</div>
                </div>
                <div class="meta-tile">
                  <div class="meta-tile-label">${escapeHtml(t.ai.combinedArea)}</div>
                  <div class="meta-tile-val" style="color:var(--green-700);">${cluster.combinedAcres} ${escapeHtml(formatUnitLabel(cluster.combinedAcres, 'acre', state.lang))}</div>
                </div>
              </div>

              <div class="meta-tile">
                <div class="meta-tile-label">${escapeHtml(t.ai.farmersLabel)} (${cluster.farmers.length})</div>
                <div class="farmer-chips">
                  ${cluster.requests.map(r => `
                    <span class="farmer-chip">
                      ${escapeHtml(r.farmerName)} • ${r.acres} ${escapeHtml(formatUnitLabel(r.acres, 'acre', state.lang))} (${escapeHtml(tCrop(r.crop, state.lang))})
                    </span>
                  `).join('')}
                </div>
              </div>
            </div>

            <div class="pricing-box">
              <div style="font-size:0.88rem; font-weight:800; color:var(--green-950);">${escapeHtml(t.ai.pricingBreakdown)}</div>
              <div class="pricing-row">
                <span>${escapeHtml(t.ai.originalPrice)}</span>
                <span style="text-decoration:line-through; color:var(--slate-500); font-weight:700;">₹${cluster.originalPrice.toLocaleString('en-IN')}</span>
              </div>
              <div class="pricing-row discount">
                <span>${escapeHtml(t.ai.discountLabel)}</span>
                <span>- ₹${cluster.discountAmount.toLocaleString('en-IN')}</span>
              </div>
              <div class="pricing-row total">
                <span>${escapeHtml(t.ai.discountedPrice)}</span>
                <span style="color:var(--green-800);">₹${cluster.discountedPrice.toLocaleString('en-IN')}</span>
              </div>
              <div style="font-size:0.8rem; color:var(--slate-600); text-align:right;">
                ${escapeHtml(t.ai.perAcreEst)}: <strong>₹${cluster.perAcreDiscounted.toLocaleString('en-IN')} / ${escapeHtml(formatUnitLabel(1, 'acre', state.lang))}</strong>
              </div>
            </div>
          </div>
        </div>
      `).join('')}

      <div class="cream-card" style="margin:26px 0;">
        <h3 style="font-size:1.12rem; color:var(--green-950); display:flex; align-items:center; gap:8px;">
          ${ICONS.truck}
          <span>${escapeHtml(t.ai.transportTitle)}</span>
        </h3>
        <div class="transport-grid" style="margin-bottom:0;">
          ${t.ai.transportPoints.map(tp => `
            <div class="transport-card">
              <h4>${ICONS.checkCircle}<span>${escapeHtml(tp.title)}</span></h4>
              <p>${escapeHtml(tp.desc)}</p>
            </div>
          `).join('')}
        </div>
      </div>

      <div class="card">
        <h3 style="font-size:1.1rem; color:var(--green-900); margin-bottom:4px;">${escapeHtml(t.ai.standaloneTitle)}</h3>
        <p style="font-size:0.86rem; color:var(--slate-600); margin-bottom:14px;">${escapeHtml(t.ai.standaloneSub)}</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>${escapeHtml(t.farmer.cols.id)}</th>
                <th>${escapeHtml(t.farmer.cols.farmer)}</th>
                <th>${escapeHtml(t.farmer.cols.village)}</th>
                <th>${escapeHtml(t.farmer.cols.crop)}</th>
                <th>${escapeHtml(t.farmer.cols.land)}</th>
                <th>${escapeHtml(t.farmer.cols.equipment)}</th>
                <th>${escapeHtml(t.farmer.cols.date)}</th>
              </tr>
            </thead>
            <tbody>
              ${standalone.length === 0 ? `
                <tr><td colspan="7" style="text-align:center; padding:18px; color:var(--slate-500);">All requests are currently part of a compatible cluster!</td></tr>
              ` : standalone.map(req => `
                <tr>
                  <td><strong>${escapeHtml(req.id)}</strong></td>
                  <td><strong>${escapeHtml(req.farmerName)}</strong></td>
                  <td>${escapeHtml(req.village)}</td>
                  <td>${escapeHtml(tCrop(req.crop, state.lang))}</td>
                  <td>${req.acres} ${escapeHtml(tUnit('acre', state.lang))}</td>
                  <td>${escapeHtml(tEquip(req.equipmentType, state.lang))}</td>
                  <td>${escapeHtml(data.formatDateDisplay(req.rentalDate, state.lang))}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderOwnerDashboard(t) {
    const { clusters } = data.runAIClustering(state.requests, state.equipment);
    const effectiveReqs = getEffectiveRequests();

    return `
      <div class="page-header">
        <div>
          <h1 class="page-title">${ICONS.tractor}<span>${escapeHtml(t.owner.title)}</span></h1>
          <p class="page-subtitle">${escapeHtml(t.owner.subtitle)}</p>
        </div>
        <button class="btn btn-secondary" data-nav="marketplace">
          <span>${escapeHtml(t.nav.marketplace)}</span>
          ${ICONS.arrowRight}
        </button>
      </div>

      <div class="portal-grid">
        <div class="card">
          <h2 style="font-size:1.15rem; color:var(--green-900); margin-bottom:14px;">${escapeHtml(t.owner.addTitle)}</h2>
          <form id="owner-add-form" class="form-grid">
            <div class="form-group full">
              <label class="form-label" for="o-name">${escapeHtml(t.owner.eqName)}</label>
              <input id="o-name" class="form-input" type="text" required placeholder="${escapeHtml(t.owner.eqNamePh)}" value="${escapeHtml(state.ownerForm.name)}" />
            </div>

            <div class="form-group">
              <label class="form-label" for="o-type">${escapeHtml(t.owner.eqType)}</label>
              <select id="o-type" class="form-select">
                ${data.EQUIPMENT_TYPES.map(tp => `
                  <option value="${escapeHtml(tp)}" ${state.ownerForm.type === tp ? 'selected' : ''}>${escapeHtml(tEquip(tp, state.lang))}</option>
                `).join('')}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" for="o-village">${escapeHtml(t.owner.village)}</label>
              <select id="o-village" class="form-select">
                ${data.BIHAR_VILLAGES.map(v => `
                  <option value="${escapeHtml(v)}" ${state.ownerForm.village === v ? 'selected' : ''}>${escapeHtml(v)}</option>
                `).join('')}
              </select>
            </div>

            <div class="form-group">
              <label class="form-label" for="o-price">${escapeHtml(t.owner.price)}</label>
              <input id="o-price" class="form-input" type="number" min="200" step="50" required value="${escapeHtml(state.ownerForm.price)}" />
            </div>

            <div class="form-group">
              <label class="form-label" for="o-avail">${escapeHtml(t.owner.availability)}</label>
              <select id="o-avail" class="form-select">
                ${['Available', 'Limited', 'Booked', 'Unavailable'].map(av => `
                  <option value="${av}" ${state.ownerForm.availability === av ? 'selected' : ''}>${escapeHtml(tStatus(av, state.lang))}</option>
                `).join('')}
              </select>
            </div>

            <div class="form-group full" style="margin-top:4px;">
              <button class="btn btn-primary" type="submit" style="width:100%;">
                ${ICONS.plus}
                <span>${escapeHtml(t.owner.addBtn)}</span>
              </button>
            </div>
          </form>
        </div>

        <div class="card">
          <h2 style="font-size:1.15rem; color:var(--green-900); margin-bottom:4px;">${escapeHtml(t.owner.clustersTitle)}</h2>
          <p style="font-size:0.85rem; color:var(--slate-600); margin-bottom:14px;">${escapeHtml(t.owner.clustersSub)}</p>
          <div style="display:flex; flex-direction:column; gap:12px;">
            ${clusters.map(c => `
              <div class="cream-card" style="padding:14px 16px;">
                <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
                  <strong style="color:var(--green-950);">${escapeHtml(c.groupId)} • ${escapeHtml(tEquip(c.equipmentType, state.lang))}</strong>
                  <span class="badge badge-green">${escapeHtml(c.village)}</span>
                </div>
                <div style="font-size:0.86rem; color:var(--slate-700); margin-bottom:6px;">
                  ${ICONS.users} ${escapeHtml(c.farmers.join(', '))} • ${ICONS.calendar} ${escapeHtml(data.formatDateDisplay(c.rentalDate, state.lang))}
                </div>
                <div style="display:flex; justify-content:space-between; font-size:0.85rem; font-weight:700; color:var(--green-800);">
                  <span>${escapeHtml(t.owner.combinedLabel)}: ${c.combinedAcres} ${escapeHtml(tUnit('acre', state.lang))}</span>
                  <span>${escapeHtml(t.owner.groupPayLabel)}: ₹${c.discountedPrice.toLocaleString('en-IN')}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:24px;">
        <h2 style="font-size:1.15rem; color:var(--green-900); margin-bottom:4px;">${escapeHtml(t.owner.listingsTitle)}</h2>
        <p style="font-size:0.85rem; color:var(--slate-600); margin-bottom:14px;">${escapeHtml(t.owner.listingsSub)}</p>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>${escapeHtml(t.owner.eqName)}</th>
                <th>${escapeHtml(t.owner.eqType)}</th>
                <th>${escapeHtml(t.owner.village)}</th>
                <th>${escapeHtml(t.owner.price)}</th>
                <th>${escapeHtml(t.owner.availability)}</th>
              </tr>
            </thead>
            <tbody>
              ${state.equipment.map(eq => {
                const displayName = state.lang === 'hi' && eq.nameHi ? eq.nameHi : eq.name;
                return `
                  <tr>
                    <td><strong>${escapeHtml(eq.id)}</strong></td>
                    <td><strong>${escapeHtml(displayName)}</strong></td>
                    <td>${escapeHtml(tEquip(eq.type, state.lang))}</td>
                    <td>${escapeHtml(eq.village)}</td>
                    <td><strong>₹${Number(eq.price).toLocaleString('en-IN')}</strong></td>
                    <td>
                      <select class="form-select owner-avail-select" data-eq-id="${escapeHtml(eq.id)}" style="min-width:140px; padding:6px 10px; font-size:0.84rem;">
                        ${['Available', 'Limited', 'Booked', 'Unavailable'].map(av => `
                          <option value="${av}" ${eq.availability === av ? 'selected' : ''}>${escapeHtml(tStatus(av, state.lang))}</option>
                        `).join('')}
                      </select>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h2 style="font-size:1.15rem; color:var(--green-900); margin-bottom:14px;">${escapeHtml(t.owner.incomingTitle)}</h2>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>${escapeHtml(t.farmer.cols.id)}</th>
                <th>${escapeHtml(t.farmer.cols.farmer)}</th>
                <th>${escapeHtml(t.farmer.cols.village)}</th>
                <th>${escapeHtml(t.farmer.cols.equipment)}</th>
                <th>${escapeHtml(t.farmer.cols.land)}</th>
                <th>${escapeHtml(t.farmer.cols.date)}</th>
                <th>${escapeHtml(t.farmer.cols.status)}</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${effectiveReqs.map(req => `
                <tr>
                  <td><strong>${escapeHtml(req.id)}</strong></td>
                  <td><strong>${escapeHtml(req.farmerName)}</strong></td>
                  <td>${escapeHtml(req.village)}</td>
                  <td>${escapeHtml(tEquip(req.equipmentType, state.lang))}</td>
                  <td>${req.acres} ${escapeHtml(tUnit('acre', state.lang))}</td>
                  <td>${escapeHtml(data.formatDateDisplay(req.rentalDate, state.lang))}</td>
                  <td><span class="badge ${statusBadgeClass(req.effectiveStatus)}">${escapeHtml(tStatus(req.effectiveStatus, state.lang))}</span></td>
                  <td>
                    <div style="display:flex; gap:6px;">
                      <button class="btn btn-primary btn-sm owner-req-action" data-req-id="${escapeHtml(req.id)}" data-status="Confirmed">${escapeHtml(t.owner.acceptBtn)}</button>
                      <button class="btn btn-ghost btn-sm owner-req-action" data-req-id="${escapeHtml(req.id)}" data-status="On Hold">${escapeHtml(t.owner.declineBtn)}</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function render() {
    const t = TRANSLATIONS[state.lang];
    let pageContent = '';
    switch (state.activePage) {
      case 'farmer':
        pageContent = renderFarmerPortal(t);
        break;
      case 'marketplace':
        pageContent = renderMarketplace(t);
        break;
      case 'ai-cluster':
        pageContent = renderAICluster(t);
        break;
      case 'owner':
        pageContent = renderOwnerDashboard(t);
        break;
      case 'home':
      default:
        pageContent = renderHome(t);
        break;
    }

    const appEl = document.getElementById('app');
    appEl.innerHTML = `
      ${renderHeader(t)}
      <main class="main-container">
        ${pageContent}
      </main>
      <footer class="site-footer">
        <p>${escapeHtml(t.footer.note)}</p>
      </footer>
    `;

    bindEvents();
  }

  function bindEvents() {
    const t = TRANSLATIONS[state.lang];

    // Navigation buttons
    document.querySelectorAll('[data-nav]').forEach(btn => {
      btn.addEventListener('click', () => {
        navigateTo(btn.getAttribute('data-nav'));
      });
    });

    // Language toggle
    const langBtn = document.getElementById('lang-toggle-btn');
    if (langBtn) {
      langBtn.addEventListener('click', () => {
        state.lang = state.lang === 'en' ? 'hi' : 'en';
        saveState();
        render();
      });
    }

    // Reset demo data
    const resetBtn = document.getElementById('reset-demo-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        state.equipment = JSON.parse(JSON.stringify(data.DEFAULT_EQUIPMENT));
        state.requests = JSON.parse(JSON.stringify(data.DEFAULT_REQUESTS));
        state.ownerRequestOverrides = {};
        state.marketSearch = '';
        state.marketType = 'All';
        state.marketOnlyAvail = false;
        saveState();
        render();
        showToast(TRANSLATIONS[state.lang].resetSuccess);
      });
    }

    // Mobile menu
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    if (mobileToggle) {
      mobileToggle.addEventListener('click', () => {
        state.mobileMenuOpen = !state.mobileMenuOpen;
        render();
      });
    }

    // Farmer Portal Events
    const fName = document.getElementById('f-name');
    const fVillage = document.getElementById('f-village');
    const fCustomVillage = document.getElementById('f-custom-village');
    const fCrop = document.getElementById('f-crop');
    const fArea = document.getElementById('f-area');
    const fUnit = document.getElementById('f-unit');
    const fEquip = document.getElementById('f-equipment');
    const fDate = document.getElementById('f-date');

    if (fName) fName.addEventListener('input', e => { state.farmerForm.farmerName = e.target.value; });
    if (fVillage) fVillage.addEventListener('change', e => { state.farmerForm.village = e.target.value; render(); });
    if (fCustomVillage) fCustomVillage.addEventListener('input', e => { state.farmerForm.customVillage = e.target.value; });
    if (fCrop) fCrop.addEventListener('change', e => { state.farmerForm.crop = e.target.value; });
    if (fEquip) fEquip.addEventListener('change', e => { state.farmerForm.equipmentType = e.target.value; });
    if (fDate) fDate.addEventListener('change', e => { state.farmerForm.rentalDate = e.target.value; });

    function updateLandConversionPreview() {
      const preview = document.getElementById('land-conversion-preview');
      if (!preview) return;
      const acres = data.toAcres(state.farmerForm.landArea, state.farmerForm.landUnit);
      preview.innerHTML = `${ICONS.tag}<span>${escapeHtml(t.farmer.convertedHint)}: <strong>${acres} ${escapeHtml(t.units.acre)}</strong> (1 Bigha = 20 Katha ≈ 0.625 Acre)</span>`;
    }

    if (fArea) {
      fArea.addEventListener('input', e => {
        state.farmerForm.landArea = e.target.value;
        updateLandConversionPreview();
      });
    }
    if (fUnit) {
      fUnit.addEventListener('change', e => {
        state.farmerForm.landUnit = e.target.value;
        updateLandConversionPreview();
      });
    }

    const farmerFormEl = document.getElementById('farmer-request-form');
    if (farmerFormEl) {
      farmerFormEl.addEventListener('submit', e => {
        e.preventDefault();
        const chosenVillage = state.farmerForm.village === '__custom__'
          ? state.farmerForm.customVillage.trim()
          : state.farmerForm.village;
        const name = state.farmerForm.farmerName.trim();
        if (!name || !chosenVillage) return;

        const areaNum = parseFloat(state.farmerForm.landArea) || 1;
        const acres = data.toAcres(areaNum, state.farmerForm.landUnit);
        const nextNum = 1001 + state.requests.length;

        const newReq = {
          id: `REQ-${nextNum}`,
          farmerName: name,
          village: chosenVillage,
          crop: state.farmerForm.crop,
          landArea: areaNum,
          landUnit: state.farmerForm.landUnit,
          acres,
          equipmentType: state.farmerForm.equipmentType,
          rentalDate: state.farmerForm.rentalDate,
          status: 'Pending',
          isSample: false
        };

        state.requests = [newReq, ...state.requests];
        state.farmerForm.farmerName = '';
        saveState();
        render();
        showToast(t.farmer.submittedToast);
      });
    }

    document.querySelectorAll('.select-eq-quick').forEach(btn => {
      btn.addEventListener('click', () => {
        state.farmerForm.equipmentType = btn.getAttribute('data-type');
        const v = btn.getAttribute('data-village');
        if (data.BIHAR_VILLAGES.includes(v)) {
          state.farmerForm.village = v;
        }
        render();
      });
    });

    document.querySelectorAll('[data-req-filter]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.farmerReqFilter = btn.getAttribute('data-req-filter');
        render();
      });
    });

    function bindMarketplaceGridEvents() {
      const clearFilters = document.getElementById('clear-market-filters');
      if (clearFilters) {
        clearFilters.addEventListener('click', () => {
          state.marketSearch = '';
          state.marketType = 'All';
          state.marketOnlyAvail = false;
          render();
        });
      }

      document.querySelectorAll('.request-from-market').forEach(btn => {
        btn.addEventListener('click', () => {
          state.farmerForm.equipmentType = btn.getAttribute('data-type');
          const v = btn.getAttribute('data-village');
          if (data.BIHAR_VILLAGES.includes(v)) {
            state.farmerForm.village = v;
          } else {
            state.farmerForm.village = '__custom__';
            state.farmerForm.customVillage = v;
          }
          navigateTo('farmer');
        });
      });
    }

    // Marketplace Events
    const marketSearch = document.getElementById('market-search-input');
    if (marketSearch) {
      marketSearch.addEventListener('input', e => {
        state.marketSearch = e.target.value;
        const container = document.getElementById('marketplace-results-container');
        if (container) {
          container.innerHTML = renderMarketplaceGrid(t, getFilteredMarketplaceEquipment());
          bindMarketplaceGridEvents();
        }
      });
    }

    const marketAvail = document.getElementById('market-avail-toggle');
    if (marketAvail) {
      marketAvail.addEventListener('change', e => {
        state.marketOnlyAvail = e.target.checked;
        render();
      });
    }

    document.querySelectorAll('[data-market-type]').forEach(btn => {
      btn.addEventListener('click', () => {
        state.marketType = btn.getAttribute('data-market-type');
        render();
      });
    });

    bindMarketplaceGridEvents();

    // AI Cluster & Save Events
    const runAiBtn = document.getElementById('run-ai-analysis-btn');
    if (runAiBtn) {
      runAiBtn.addEventListener('click', () => {
        state.isScanning = true;
        render();
        setTimeout(() => {
          state.isScanning = false;
          state.lastAnalyzedAt = new Date().toISOString();
          render();
          showToast(t.ai.analyzedToast);
        }, 480);
      });
    }

    // Owner Dashboard Events
    const oName = document.getElementById('o-name');
    const oType = document.getElementById('o-type');
    const oVillage = document.getElementById('o-village');
    const oPrice = document.getElementById('o-price');
    const oAvail = document.getElementById('o-avail');

    if (oName) oName.addEventListener('input', e => { state.ownerForm.name = e.target.value; });
    if (oType) oType.addEventListener('change', e => { state.ownerForm.type = e.target.value; });
    if (oVillage) oVillage.addEventListener('change', e => { state.ownerForm.village = e.target.value; });
    if (oPrice) oPrice.addEventListener('input', e => { state.ownerForm.price = e.target.value; });
    if (oAvail) oAvail.addEventListener('change', e => { state.ownerForm.availability = e.target.value; });

    const ownerAddForm = document.getElementById('owner-add-form');
    if (ownerAddForm) {
      ownerAddForm.addEventListener('submit', e => {
        e.preventDefault();
        const name = state.ownerForm.name.trim();
        if (!name) return;

        const nextId = `EQ-${101 + state.equipment.length}`;
        const newEq = {
          id: nextId,
          name,
          type: state.ownerForm.type,
          village: state.ownerForm.village,
          owner: 'Local Partner (Demo)',
          price: Math.max(200, parseInt(state.ownerForm.price, 10) || 1500),
          priceUnit: 'day',
          availability: state.ownerForm.availability,
          hpOrSpec: 'Added via Equipment Owner Dashboard (Sample)'
        };

        state.equipment = [newEq, ...state.equipment];
        state.ownerForm.name = '';
        saveState();
        render();
        showToast(t.owner.addedToast);
      });
    }

    document.querySelectorAll('.owner-avail-select').forEach(sel => {
      sel.addEventListener('change', e => {
        const eqId = sel.getAttribute('data-eq-id');
        const newAvail = e.target.value;
        state.equipment = state.equipment.map(eq =>
          eq.id === eqId ? { ...eq, availability: newAvail } : eq
        );
        saveState();
        render();
        showToast(`${eqId} → ${tStatus(newAvail, state.lang)}`);
      });
    });

    document.querySelectorAll('.owner-req-action').forEach(btn => {
      btn.addEventListener('click', () => {
        const reqId = btn.getAttribute('data-req-id');
        const newStatus = btn.getAttribute('data-status');
        state.ownerRequestOverrides[reqId] = newStatus;
        saveState();
        render();
        showToast(`${reqId} → ${tStatus(newStatus, state.lang)}`);
      });
    });
  }

  window.addEventListener('hashchange', () => {
    const hashPage = getHashPage();
    if (hashPage && hashPage !== state.activePage) {
      state.activePage = hashPage;
      render();
    }
  });

  render();
})();
