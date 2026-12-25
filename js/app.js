// Sanji Mobile Repair — Interactive Prototype Application
// Follows Figma Design System (Page 01, 02, 03) — Zero dead links

(function () {
  const D = window.SANJI_DATA;
  const A = window.SANJI_ASSETS;

  const rupiah = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');

  const state = {
    view: 'home',              // 'home' | 'catalog' | 'tracking' | 'receipt' | 'system'
    serviceMode: 'ondemand',   // 'ondemand' | 'scheduled'
    scheduleDate: '2026-12-26',
    scheduleTime: '09:00',
    vehicleType: 'mobil',      // 'motor' | 'mobil'
    selectedServiceIds: ['c-aki', 'c-ban'],
    gpsId: 'scbd',
    customGpsText: '',
    customDistanceKm: null,
    noteText: '',
    plateError: '',
    activeOrder: {
      id: 'SNJ-2026-0842',
      vehicleType: 'mobil',
      vehicleLabel: 'Toyota Avanza 1.5 G (B 1234 KLM)',
      locationLabel: 'Jl. Jend. Sudirman Kav. 52, SCBD JakSel',
      distanceKm: 1.4,
      etaMin: 12,
      mode: 'ondemand',
      items: [
        { name: 'Tambal Ban Tubeless Mobil', price: 75000, partEstimate: 15000 },
        { name: 'Jumper Aki Mobil 12V', price: 120000, partEstimate: 0 },
      ],
      calloutFee: 7000,
      stage: 1, // 0..4
      paid: false,
      paymentMethod: 'qris',
      createdAt: '25 Des 2026 · 17:10 WIB',
    },
    history: [...D.initialHistory],
    sosModalOpen: false,
    receiptFilter: 'all',
  };

  function getGpsInfo() {
    const preset = D.gpsPresets.find(g => g.id === state.gpsId) || D.gpsPresets[0];
    const km = state.customDistanceKm !== null ? Number(state.customDistanceKm) : preset.distanceKm;
    const label = state.customGpsText.trim() || preset.label;
    const eta = Math.max(8, Math.round(8 + km * 1.9));
    return { ...preset, distanceKm: km, label, etaMin: eta };
  }

  function calcEstimate() {
    const list = D.services[state.vehicleType];
    const picked = list.filter(s => state.selectedServiceIds.includes(s.id));
    const serviceTotal = picked.reduce((sum, s) => sum + s.price, 0);
    const partTotal = picked.reduce((sum, s) => sum + s.partEstimate, 0);
    const gps = getGpsInfo();
    const calloutFee = Math.round(gps.distanceKm * D.calloutRatePerKm);
    return {
      picked,
      serviceTotal,
      partTotal,
      calloutFee,
      total: serviceTotal + partTotal + calloutFee,
      gps,
    };
  }

  function badgeHtml(text, tone = 'blue') {
    const map = {
      blue:  'bg-[#EFF6FF] text-[#1E3A8A] border-[#DBEAFE] [&_span]:bg-[#2563EB]',
      amber: 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A] [&_span]:bg-[#F59E0B]',
      red:   'bg-[#FEE2E2] text-[#B91C1C] border-[#FECACA] [&_span]:bg-[#DC2626]',
      green: 'bg-[#DCFCE7] text-[#15803D] border-[#86EFAC] [&_span]:bg-[#16A34A]',
      slate: 'bg-slate-100 text-slate-600 border-slate-200 [&_span]:bg-slate-400',
    };
    return `<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold whitespace-nowrap ${map[tone] || map.blue}">
      <span class="w-1.5 h-1.5 rounded-full"></span>${text}
    </span>`;
  }

  function showToast(title, subtitle = '') {
    const container = document.getElementById('toast-root');
    if (!container) return;
    const id = 'toast-' + Date.now();
    const el = document.createElement('div');
    el.id = id;
    el.className = 'toast-enter fixed bottom-24 lg:bottom-8 left-1/2 -translate-x-1/2 z-[100] w-[calc(100%-32px)] max-w-[400px] bg-[#0F172A] text-white rounded-2xl px-4 py-3.5 shadow-floating border border-slate-800 flex items-center gap-3';
    el.innerHTML = `
      <div class="w-8 h-8 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center shrink-0">
        ${A.icon('check-circle', 'w-5 h-5')}
      </div>
      <div class="min-w-0 flex-1">
        <div class="text-sm font-semibold leading-tight">${title}</div>
        ${subtitle ? `<div class="text-xs text-slate-400 mt-0.5 truncate">${subtitle}</div>` : ''}
      </div>
      <button type="button" onclick="this.parentElement.remove()" class="text-slate-400 hover:text-white p-1">${A.icon('x', 'w-4 h-4')}</button>
    `;
    container.innerHTML = '';
    container.appendChild(el);
    setTimeout(() => { if (document.getElementById(id)) el.remove(); }, 3400);
  }

  function navigate(view) {
    const changed = state.view !== view;
    state.view = view;
    render(changed);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openSosModal() {
    state.sosModalOpen = true;
    renderModal();
  }
  function closeSosModal() {
    state.sosModalOpen = false;
    renderModal();
  }

  function confirmSosDispatch() {
    const gps = getGpsInfo();
    const vObj = D.vehicles.find(v => v.type === state.vehicleType) || D.vehicles[1];
    state.activeOrder = {
      id: 'SNJ-SOS-' + String(Math.floor(1000 + Math.random() * 9000)),
      vehicleType: state.vehicleType,
      vehicleLabel: `${vObj.name} (${vObj.plate})`,
      locationLabel: gps.label,
      distanceKm: gps.distanceKm,
      etaMin: Math.max(8, gps.etaMin - 2),
      mode: 'ondemand',
      items: [
        state.vehicleType === 'motor'
          ? { name: 'Penanganan Darurat SOS Motor', price: 55000, partEstimate: 0 }
          : { name: 'Penanganan Darurat SOS Mobil', price: 120000, partEstimate: 0 },
      ],
      calloutFee: Math.round(gps.distanceKm * D.calloutRatePerKm),
      stage: 1,
      paid: false,
      paymentMethod: 'qris',
      createdAt: '25 Des 2026 · Baru saja',
    };
    state.sosModalOpen = false;
    renderModal();
    navigate('tracking');
    showToast('Armada Darurat SOS Meluncur!', `Mekanik resmi ${D.mechanics[state.vehicleType].idCode} menuju lokasi Anda`);
  }

  function placeOrderFromCatalog() {
    const est = calcEstimate();
    if (est.picked.length === 0) {
      showToast('Pilih minimal 1 layanan', 'Silakan pilih keluhan kendaraan terlebih dahulu.');
      return;
    }
    const vObj = D.vehicles.find(v => v.type === state.vehicleType) || D.vehicles[1];
    state.activeOrder = {
      id: 'SNJ-2026-' + String(Math.floor(1000 + Math.random() * 9000)),
      vehicleType: state.vehicleType,
      vehicleLabel: `${vObj.name} (${vObj.plate})`,
      locationLabel: est.gps.label,
      distanceKm: est.gps.distanceKm,
      etaMin: est.gps.etaMin,
      mode: state.serviceMode,
      scheduleText: state.serviceMode === 'scheduled' ? `${state.scheduleDate} · ${state.scheduleTime} WIB` : null,
      items: est.picked.map(s => ({ name: s.name, price: s.price, partEstimate: s.partEstimate })),
      calloutFee: est.calloutFee,
      stage: state.serviceMode === 'ondemand' ? 1 : 0,
      paid: false,
      paymentMethod: 'qris',
      createdAt: '25 Des 2026 · Baru saja',
    };
    navigate('tracking');
    showToast(
      state.serviceMode === 'scheduled' ? 'Servis Terjadwal Dikonfirmasi' : 'Mekanik Resmi Dipanggil!',
      `Order #${state.activeOrder.id} · Estimasi ${rupiah(est.total)}`
    );
  }

  function setStage(idx) {
    state.activeOrder.stage = idx;
    render();
    const st = D.trackingStages[idx];
    showToast(`Status: ${st.title}`, st.desc);
  }

  function shareEmergencyLocation() {
    const o = state.activeOrder;
    const mech = D.mechanics[o.vehicleType];
    const url = `https://sanjirepair.id/live/${o.id}?loc=${encodeURIComponent(o.locationLabel)}`;
    const shareText = `[SANJI EMERGENCY SHARE] Order #${o.id} · Lokasi: ${o.locationLabel} · Mekanik Resmi: ${mech.name} (${mech.idCode}) · Armada: ${mech.fleetNo}. Lacak real-time: ${url}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
    showToast('Tautan Lokasi Darurat Disalin!', 'Siap dibagikan ke keluarga via WhatsApp / SMS.');
  }

  function completePayment() {
    const o = state.activeOrder;
    if (o.paid) {
      showToast('Pembayaran Sudah Lunas', `Nota #${o.id} sudah tersimpan di riwayat.`);
      return;
    }
    o.paid = true;
    o.stage = 4;
    const subItems = o.items.reduce((s, i) => s + i.price + i.partEstimate, 0);
    const total = subItems + o.calloutFee;
    const payLabel = (D.paymentMethods.find(p => p.id === o.paymentMethod) || D.paymentMethods[0]).label;
    const mech = D.mechanics[o.vehicleType];
    state.history.unshift({
      id: o.id,
      date: '25 Des 2026 · Baru saja',
      vehicle: o.vehicleLabel,
      services: o.items.map(i => i.name),
      mechanic: `${mech.name} (${mech.idCode})`,
      location: o.locationLabel,
      total,
      payment: payLabel,
      status: 'Selesai',
      warrantyStatus: 'Garansi Aktif · 14 Hari / 500 km',
      warrantyActive: true,
    });
    render();
    showToast('Pembayaran Berhasil & Garansi Aktif!', `Nota digital #${o.id} lunas via ${payLabel}`);
  }

  // ===== RENDER VIEWS =====
  function renderHome() {
    const lastHist = state.history[0];
    return `
    <div class="view-enter space-y-5">
      <!-- Hero Grid -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <!-- Left Banner Card -->
        <div class="lg:col-span-7 rounded-2xl overflow-hidden shadow-floating bg-sanji-hero relative border border-blue-900/30">
          <img src="assets/illustrations/banner-hero-fleet.svg" alt="Armada Bengkel Keliling Resmi Sanji Mobile Repair" class="w-full h-auto block object-cover min-h-[190px] sm:min-h-[220px]"/>
        </div>

        <!-- Right Quick Emergency SOS Panel -->
        <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200 shadow-card p-5 flex flex-col justify-between gap-4">
          <div class="space-y-2.5">
            <div class="flex items-center justify-between gap-2 flex-wrap">
              ${badgeHtml('Siaga 24 Jam · GPS Aktif', 'blue')}
              <span class="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">Respon ±12 mnt</span>
            </div>
            <h1 class="text-xl sm:text-2xl font-extrabold text-[#0F172A] leading-snug tracking-tight">Mogok di Jalan? Mekanik Resmi Siap Meluncur</h1>
            <p class="text-sm text-slate-500 leading-relaxed">Tanpa biaya tersembunyi. Semua mekanik adalah tim internal berseragam lengkap dengan ID resmi &amp; garansi pengerjaan.</p>
          </div>
          <div class="space-y-2.5">
            <button data-action="open-sos" class="pulse-sos w-full h-12 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] active:scale-[0.99] text-white font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer">
              ${A.icon('phone-sos', 'w-5 h-5')}
              <span>Darurat Sekarang (SOS 24 Jam)</span>
            </button>
            <button data-nav="catalog" class="w-full h-11 rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-navy transition cursor-pointer">
              <span>Lihat Katalog &amp; Estimasi Tarif</span>
              ${A.icon('arrow-right', 'w-4 h-4')}
            </button>
          </div>
        </div>
      </section>

      <!-- 2 Mode Pilihan: On-Demand vs Servis Terjadwal -->
      <section class="space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="text-base sm:text-lg font-bold text-[#0F172A]">Pilih Mode Layanan</h2>
          <span class="text-xs font-semibold text-slate-500">Tarif transparan di muka</span>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <button data-mode="ondemand" class="text-left p-4 rounded-2xl border-2 transition shadow-card cursor-pointer ${state.serviceMode === 'ondemand' ? 'bg-[#EFF6FF] border-[#1E3A8A]' : 'bg-white border-slate-200 hover:border-slate-300'}">
            <div class="flex items-start gap-3.5">
              <div class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${state.serviceMode === 'ondemand' ? 'bg-[#DC2626] text-white' : 'bg-red-50 text-[#DC2626]'}">
                ${A.icon('bolt', 'w-5 h-5')}
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between gap-2">
                  <div class="font-bold text-[#0F172A] text-sm sm:text-base">Bantuan Darurat (On-Demand)</div>
                  ${state.serviceMode === 'ondemand' ? badgeHtml('Aktif', 'blue') : ''}
                </div>
                <p class="text-xs text-slate-500 mt-1 leading-relaxed">Mekanik langsung dikirim sekarang ke titik GPS Anda (ban bocor, aki tekor, mogok tol/touring).</p>
              </div>
            </div>
          </button>

          <button data-mode="scheduled" class="text-left p-4 rounded-2xl border-2 transition shadow-card cursor-pointer ${state.serviceMode === 'scheduled' ? 'bg-[#EFF6FF] border-[#1E3A8A]' : 'bg-white border-slate-200 hover:border-slate-300'}">
            <div class="flex items-start gap-3.5">
              <div class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${state.serviceMode === 'scheduled' ? 'bg-[#1E3A8A] text-white' : 'bg-blue-50 text-[#1E3A8A]'}">
                ${A.icon('calendar', 'w-5 h-5')}
              </div>
              <div class="flex-1 min-w-0">
                <div class="flex items-center justify-between gap-2">
                  <div class="font-bold text-[#0F172A] text-sm sm:text-base">Servis Terjadwal</div>
                  ${state.serviceMode === 'scheduled' ? badgeHtml('Aktif', 'blue') : ''}
                </div>
                <p class="text-xs text-slate-500 mt-1 leading-relaxed">Pesan jadwal ganti oli, cek aki, atau inspeksi kendaraan di rumah / kantor sesuai waktu pilihan.</p>
              </div>
            </div>
          </button>
        </div>
      </section>

      <!-- Kendaraan Tersimpan -->
      <section class="space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="text-base sm:text-lg font-bold text-[#0F172A]">Kendaraan Tersimpan</h2>
          <button data-nav="catalog" class="text-xs font-semibold text-[#1E3A8A] hover:underline cursor-pointer">Pilih &amp; Hitung Tarif →</button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          ${D.vehicles.map(v => {
            const selected = state.vehicleType === v.type;
            return `<button data-pick-vehicle="${v.type}" class="text-left bg-white rounded-2xl border-2 ${selected ? 'border-[#1E3A8A] bg-[#EFF6FF]/40' : 'border-slate-200 hover:border-slate-300'} p-3.5 shadow-card transition flex items-center gap-4 cursor-pointer">
              <img src="${v.image}" alt="${v.name}" class="w-28 sm:w-36 h-[72px] sm:h-[88px] rounded-xl object-cover shrink-0 border border-slate-100"/>
              <div class="min-w-0 flex-1">
                <div class="flex items-center gap-2 flex-wrap">
                  <span class="text-[11px] font-bold uppercase tracking-wider text-[#1E3A8A]">${v.category}</span>
                  <span class="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">${v.plate}</span>
                </div>
                <div class="font-bold text-[#0F172A] text-sm sm:text-base mt-1 truncate">${v.name}</div>
                <div class="text-xs text-slate-500 mt-1 truncate">${v.lastService}</div>
              </div>
              <div class="text-slate-400 shrink-0">${A.icon('chevron-right', 'w-5 h-5')}</div>
            </button>`;
          }).join('')}
        </div>
      </section>

      <!-- Layanan Darurat Populer + Ringkasan Riwayat Terakhir -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-7 space-y-3">
          <h2 class="text-base sm:text-lg font-bold text-[#0F172A]">Layanan Darurat Populer</h2>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            ${[
              ['Ban Bocor', 'Mulai Rp35rb', 'tire-flat', 'bg-blue-50 text-[#1E3A8A]', 'motor', 'm-ban'],
              ['Jumper Aki', 'Mulai Rp120rb', 'battery-jumper', 'bg-amber-50 text-[#D97706]', 'mobil', 'c-aki'],
              ['Cek Mesin', 'Mulai Rp150rb', 'check-engine', 'bg-red-50 text-[#DC2626]', 'mobil', 'c-obd'],
              ['Towing 24J', 'Mulai Rp140rb', 'towing-truck', 'bg-emerald-50 text-[#16A34A]', 'motor', 'm-tow'],
            ].map(([title, price, ic, tone, vt, sid]) => `
              <button data-quick-service="${vt}:${sid}" class="bg-white rounded-2xl border border-slate-200 hover:border-[#1E3A8A] p-3.5 text-center shadow-xs-sanji hover:shadow-card transition cursor-pointer flex flex-col items-center gap-2">
                <div class="w-11 h-11 rounded-xl ${tone} flex items-center justify-center">${A.icon(ic, 'w-5 h-5')}</div>
                <div class="font-bold text-xs sm:text-sm text-[#0F172A]">${title}</div>
                <div class="text-[11px] font-semibold text-[#1E3A8A]">${price}</div>
              </button>
            `).join('')}
          </div>
        </div>

        <div class="lg:col-span-5 space-y-3">
          <div class="flex items-center justify-between">
            <h2 class="text-base sm:text-lg font-bold text-[#0F172A]">Servis Terakhir</h2>
            <button data-nav="receipt" class="text-xs font-semibold text-[#1E3A8A] hover:underline cursor-pointer">Lihat Semua →</button>
          </div>
          <div class="bg-white rounded-2xl border border-slate-200 shadow-card p-4 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <div class="font-bold text-xs text-[#1E3A8A]">#${lastHist.id}</div>
              ${badgeHtml(lastHist.warrantyActive ? 'Garansi Aktif' : 'Selesai', lastHist.warrantyActive ? 'green' : 'slate')}
            </div>
            <div>
              <div class="font-bold text-sm text-[#0F172A]">${lastHist.services.join(', ')}</div>
              <div class="text-xs text-slate-500 mt-0.5">${lastHist.vehicle} · ${lastHist.date}</div>
            </div>
            <div class="flex items-center justify-between pt-2.5 border-t border-slate-100">
              <div class="font-extrabold text-base text-[#1E3A8A]">${rupiah(lastHist.total)}</div>
              <button data-nav="receipt" class="px-3.5 py-1.5 rounded-lg bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1E3A8A] text-xs font-semibold transition cursor-pointer">Cek Nota &amp; Garansi</button>
            </div>
          </div>
        </div>
      </section>

      <!-- Trust Bar -->
      <section class="bg-white rounded-2xl border border-slate-200 px-4 py-3.5 shadow-xs-sanji flex flex-wrap items-center justify-between gap-3">
        <div class="flex items-center gap-2.5 text-sm font-semibold text-emerald-700">
          ${A.icon('shield-security', 'w-5 h-5 text-[#16A34A]')}
          <span>100% Mekanik Internal Ber-ID Resmi</span>
        </div>
        <div class="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs font-medium text-slate-600">
          <span class="inline-flex items-center gap-1.5">${A.icon('check-circle', 'w-4 h-4 text-[#16A34A]')} Tarif Transparan di Muka</span>
          <span class="inline-flex items-center gap-1.5">${A.icon('warranty', 'w-4 h-4 text-[#16A34A]')} Garansi Digital Resmi</span>
          <span class="inline-flex items-center gap-1.5">${A.icon('clock-24h', 'w-4 h-4 text-[#1E3A8A]')} Operasional 24 Jam</span>
        </div>
      </section>
    </div>`;
  }

  function renderCatalog() {
    const est = calcEstimate();
    const svcList = D.services[state.vehicleType];
    return `
    <div class="view-enter space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 class="text-xl sm:text-2xl font-extrabold text-[#0F172A]">Katalog Layanan &amp; Estimasi Tarif</h1>
          <p class="text-sm text-slate-500 mt-0.5">Harga resmi jasa, biaya panggil per km, dan estimasi suku cadang ditampilkan transparan di muka.</p>
        </div>
        ${badgeHtml(state.serviceMode === 'ondemand' ? 'Mode On-Demand' : 'Mode Terjadwal', state.serviceMode === 'ondemand' ? 'amber' : 'blue')}
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <!-- Left Column: Inputs & Services -->
        <div class="lg:col-span-8 space-y-4">
          <!-- Vehicle Toggle + Mode & Schedule -->
          <div class="bg-white rounded-2xl border border-slate-200 shadow-card p-4 space-y-4">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label class="block text-xs font-bold text-slate-600 mb-1.5">Jenis Kendaraan</label>
                <div class="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
                  <button data-set-vehicle="motor" class="h-10 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${state.vehicleType === 'motor' ? 'bg-white text-[#1E3A8A] shadow-xs-sanji' : 'text-slate-500 hover:text-slate-800'}">
                    ${A.icon('motorcycle', 'w-4 h-4')} Motor
                  </button>
                  <button data-set-vehicle="mobil" class="h-10 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition cursor-pointer ${state.vehicleType === 'mobil' ? 'bg-white text-[#1E3A8A] shadow-xs-sanji' : 'text-slate-500 hover:text-slate-800'}">
                    ${A.icon('car', 'w-4 h-4')} Mobil
                  </button>
                </div>
              </div>

              <div>
                <label for="gps-preset" class="block text-xs font-bold text-slate-600 mb-1.5">Simulasi Titik Lokasi GPS</label>
                <select id="gps-preset" class="w-full h-12 rounded-xl border border-slate-300 bg-[#EFF6FF] text-[#1E3A8A] text-sm font-semibold px-3 truncate focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/30 focus:border-[#1E3A8A]">
                  ${D.gpsPresets.map(g => `<option value="${g.id}" ${state.gpsId === g.id ? 'selected' : ''}>${g.label.split(',')[0]} (${g.distanceKm} km)</option>`).join('')}
                </select>
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3.5 items-end">
              <div class="sm:col-span-2">
                <label for="custom-gps" class="block text-xs font-bold text-slate-600 mb-1.5">Detail Patokan / KM (Opsional)</label>
                <div class="relative">
                  <span class="absolute left-3 top-1/2 -translate-y-1/2 text-[#DC2626]">${A.icon('gps-pin', 'w-4 h-4')}</span>
                  <input id="custom-gps" type="text" value="${state.customGpsText}" placeholder="Contoh: Bahu jalan Tol Cipali KM 102" class="w-full h-11 pl-9 pr-3 rounded-xl border border-slate-200 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/25 focus:border-[#1E3A8A]"/>
                </div>
              </div>
              <div>
                <label for="distance-slider" class="flex justify-between text-xs font-bold text-slate-600 mb-1.5">
                  <span>Jarak Armada</span>
                  <span class="text-[#1E3A8A]">${est.gps.distanceKm.toFixed(1)} km</span>
                </label>
                <input id="distance-slider" type="range" min="1" max="20" step="0.5" value="${est.gps.distanceKm}" class="w-full accent-[#1E3A8A] cursor-pointer"/>
              </div>
            </div>

            ${state.serviceMode === 'scheduled' ? `
              <div class="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                <div>
                  <label for="sched-date" class="block text-xs font-bold text-slate-600 mb-1">Tanggal Jadwal</label>
                  <input id="sched-date" type="date" value="${state.scheduleDate}" class="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:border-[#1E3A8A]"/>
                </div>
                <div>
                  <label for="sched-time" class="block text-xs font-bold text-slate-600 mb-1">Jam Kedatangan</label>
                  <select id="sched-time" class="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm font-medium focus:outline-none focus:border-[#1E3A8A]">
                    ${['08:00','09:00','11:00','14:00','16:30','19:00'].map(t => `<option value="${t}" ${state.scheduleTime === t ? 'selected' : ''}>${t} WIB</option>`).join('')}
                  </select>
                </div>
              </div>
            ` : ''}

            <div class="flex flex-wrap items-center gap-2 text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
              ${A.icon('check-circle', 'w-4 h-4 text-[#16A34A] shrink-0')}
              <span>GPS terdeteksi (${est.gps.zone}) · Biaya panggil <strong>${rupiah(D.calloutRatePerKm)}/km</strong> × ${est.gps.distanceKm.toFixed(1)} km = <strong>${rupiah(est.calloutFee)}</strong> · Estimasi tiba ±${est.gps.etaMin} menit</span>
            </div>
          </div>

          <!-- Service Price Cards -->
          <div class="space-y-2.5">
            <div class="flex items-center justify-between">
              <h2 class="text-sm sm:text-base font-bold text-[#0F172A]">Pilih Keluhan / Layanan (${state.vehicleType === 'motor' ? 'Motor' : 'Mobil'})</h2>
              <span class="text-xs font-semibold text-slate-500">${est.picked.length} dipilih</span>
            </div>
            <div class="space-y-2.5">
              ${svcList.map(s => {
                const active = state.selectedServiceIds.includes(s.id);
                return `<button data-toggle-svc="${s.id}" class="w-full text-left p-4 rounded-2xl border-2 transition flex items-center gap-3.5 cursor-pointer ${active ? 'bg-[#EFF6FF] border-[#1E3A8A] shadow-card' : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs-sanji'}">
                  <div class="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition ${active ? 'bg-[#1E3A8A] text-white' : 'bg-slate-100 text-[#1E3A8A]'}">
                    ${A.icon(s.icon, 'w-6 h-6')}
                  </div>
                  <div class="min-w-0 flex-1">
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="font-bold text-sm text-[#0F172A]">${s.name}</span>
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded-md ${s.badge === 'Populer' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}">${s.badge}</span>
                    </div>
                    <div class="text-xs text-slate-500 mt-0.5">${s.desc}</div>
                    ${s.partEstimate > 0 ? `<div class="text-[11px] text-slate-600 mt-1">Est. suku cadang/material: <strong>${rupiah(s.partEstimate)}</strong></div>` : ''}
                  </div>
                  <div class="text-right shrink-0">
                    <div class="font-extrabold text-sm sm:text-base text-[#1E3A8A]">${rupiah(s.price)}</div>
                    <div class="text-xs font-semibold mt-0.5 ${active ? 'text-[#16A34A]' : 'text-slate-400'}">${active ? 'Dipilih ✓' : '+ Pilih'}</div>
                  </div>
                </button>`;
              }).join('')}
            </div>
          </div>
        </div>

        <!-- Right Sticky Estimate Summary -->
        <aside class="lg:col-span-4 lg:sticky lg:top-24 bg-[#0F172A] text-white rounded-2xl p-5 shadow-floating space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="text-base font-bold">Ringkasan Estimasi Resmi</h2>
            <span class="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40">Harga di Muka</span>
          </div>

          <div class="space-y-2.5 text-sm border-b border-slate-800 pb-3.5">
            <div class="flex justify-between gap-2 text-slate-300">
              <span>Jasa (${est.picked.length} layanan)</span>
              <span class="font-semibold text-white">${rupiah(est.serviceTotal)}</span>
            </div>
            <div class="flex justify-between gap-2 text-slate-300">
              <span>Biaya Panggil (${est.gps.distanceKm.toFixed(1)} km)</span>
              <span class="font-semibold text-white">${rupiah(est.calloutFee)}</span>
            </div>
            <div class="flex justify-between gap-2 text-slate-300">
              <span>Est. Suku Cadang</span>
              <span class="font-semibold text-white">${rupiah(est.partTotal)}</span>
            </div>
          </div>

          <div class="flex items-baseline justify-between">
            <div>
              <div class="text-xs text-slate-400">Estimasi Total Transparan</div>
              <div class="text-[11px] text-emerald-400 mt-0.5">✓ Termasuk garansi resmi digital</div>
            </div>
            <div class="text-2xl font-extrabold text-amber-300">${rupiah(est.total)}</div>
          </div>

          <button data-action="place-order" ${est.picked.length === 0 ? 'disabled' : ''} class="w-full h-12 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition ${est.picked.length === 0 ? 'bg-slate-700 text-slate-400 cursor-not-allowed' : 'bg-[#2563EB] hover:bg-blue-500 text-white shadow-navy cursor-pointer'}">
            ${A.icon('shield-security', 'w-5 h-5')}
            <span>Panggil Mekanik Resmi</span>
          </button>

          <button data-action="open-sos" class="w-full h-10 rounded-xl bg-red-600/20 hover:bg-red-600/35 border border-red-500/50 text-red-200 text-xs font-semibold flex items-center justify-center gap-1.5 transition cursor-pointer">
            ${A.icon('phone-sos', 'w-4 h-4')}
            <span>Butuh Prioritas Tol? Tekan Darurat SOS</span>
          </button>
        </aside>
      </div>
    </div>`;
  }

  function renderTracking() {
    const o = state.activeOrder;
    const mech = D.mechanics[o.vehicleType];
    const curStage = D.trackingStages[o.stage];
    const subTotal = o.items.reduce((s, i) => s + i.price + i.partEstimate, 0);
    const total = subTotal + o.calloutFee;
    const etaRemaining = [o.etaMin + 3, o.etaMin, 0, 0, 0][o.stage];

    return `
    <div class="view-enter space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 class="text-xl sm:text-2xl font-extrabold text-[#0F172A]">Live Tracking Mekanik</h1>
          <p class="text-sm text-slate-500 mt-0.5">Order <strong>#${o.id}</strong> · ${o.locationLabel}</p>
        </div>
        ${badgeHtml(curStage.badge, curStage.badgeColor)}
      </div>

      <!-- Interactive Progress Stepper (5 Stages) -->
      <div class="bg-white rounded-2xl border border-slate-200 shadow-card p-4 sm:p-5 space-y-4">
        <div class="grid grid-cols-5 gap-2">
          ${D.trackingStages.map((st, idx) => {
            const done = idx < o.stage || (idx === 4 && o.stage === 4);
            const active = idx === o.stage && idx < 4;
            return `<button data-set-stage="${idx}" class="flex flex-col items-center gap-2 text-center group cursor-pointer" title="Simulasi ke tahap: ${st.title}">
              <div class="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs font-bold border-2 transition ${done ? 'bg-[#16A34A] border-[#16A34A] text-white' : active ? 'bg-[#1E3A8A] border-blue-200 ring-4 ring-blue-100 text-white' : 'bg-slate-100 border-slate-200 text-slate-500 group-hover:border-[#1E3A8A]'}">
                ${done ? '✓' : idx + 1}
              </div>
              <span class="text-[10px] sm:text-xs font-semibold leading-tight ${done ? 'text-[#16A34A]' : active ? 'text-[#1E3A8A]' : 'text-slate-500'}">${st.short}<span class="hidden sm:inline"> ${st.title.split(' ')[1] || ''}</span></span>
            </button>`;
          }).join('')}
        </div>

        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
          <div class="text-xs sm:text-sm text-slate-600"><strong class="text-[#0F172A]">${curStage.title}:</strong> ${curStage.desc}</div>
          <div class="flex items-center gap-2 shrink-0">
            <button data-step-delta="-1" ${o.stage <= 0 ? 'disabled' : ''} class="px-3 py-1.5 rounded-lg border text-xs font-semibold transition ${o.stage <= 0 ? 'border-slate-200 text-slate-300 cursor-not-allowed' : 'border-slate-300 text-slate-700 hover:bg-slate-100 cursor-pointer'}">← Mundur</button>
            <button data-step-delta="1" ${o.stage >= 4 ? 'disabled' : ''} class="px-3 py-1.5 rounded-lg text-xs font-semibold transition ${o.stage >= 4 ? 'bg-slate-200 text-slate-400 cursor-not-allowed' : 'bg-[#1E3A8A] text-white hover:bg-[#172554] cursor-pointer'}">Simulasi Status →</button>
          </div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <!-- Map -->
        <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-card overflow-hidden relative">
          <div class="aspect-[16/9] sm:aspect-[20/11] w-full relative">
            ${A.liveMapSvg(o.stage, o.locationLabel)}
            <div class="absolute top-3 left-3 bg-[#0F172A]/95 text-white px-3.5 py-2 rounded-full shadow-floating flex items-center gap-2 text-xs font-semibold">
              <span class="w-2 h-2 rounded-full ${o.stage === 4 ? 'bg-emerald-400' : 'bg-amber-400 animate-pulse'}"></span>
              <span>${etaRemaining > 0 ? `ETA ${etaRemaining} menit · ${o.distanceKm.toFixed(1)} km` : o.stage === 4 ? 'Pengerjaan Selesai' : 'Armada Di Lokasi Anda'}</span>
            </div>
          </div>
        </div>

        <!-- Mechanic Card & Emergency Share -->
        <div class="lg:col-span-5 space-y-4">
          <div class="bg-white rounded-2xl border border-slate-200 shadow-card p-5 space-y-4">
            <div class="flex items-center justify-between">
              <h2 class="font-bold text-base text-[#0F172A]">Mekanik Internal Resmi</h2>
              <span class="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">Terverifikasi</span>
            </div>

            <div class="flex items-center gap-3.5 bg-[#F8FAFC] p-3.5 rounded-xl border border-slate-200">
              <img src="${mech.avatar}" alt="${mech.name}" class="w-16 h-16 rounded-full shrink-0 border-2 border-white shadow-xs-sanji"/>
              <div class="min-w-0 flex-1">
                <div class="font-bold text-[#0F172A] text-base leading-tight">${mech.name}</div>
                <div class="text-xs font-bold text-[#1E3A8A] mt-0.5">ID Resmi: ${mech.idCode}</div>
                <div class="text-xs text-slate-500 mt-0.5 truncate">${mech.fleetNo}</div>
                <div class="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 mt-1">
                  <span class="text-amber-500">${A.icon('star', 'w-3.5 h-3.5')}</span>
                  <span>${mech.rating} · ${mech.jobs} servis terverifikasi</span>
                </div>
              </div>
              <a href="tel:${mech.phone.replace(/[^0-9]/g, '')}" class="w-10 h-10 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#DBEAFE] text-[#1E3A8A] flex items-center justify-center shrink-0 transition" title="Hubungi Mekanik">
                ${A.icon('phone-sos', 'w-4 h-4')}
              </a>
            </div>

            <div class="space-y-1.5 text-sm border-t border-slate-100 pt-3">
              <div class="flex justify-between gap-2">
                <span class="text-slate-500">Kendaraan</span>
                <span class="font-semibold text-[#0F172A] text-right">${o.vehicleLabel}</span>
              </div>
              <div class="flex justify-between gap-2">
                <span class="text-slate-500">Estimasi Terkunci</span>
                <span class="font-extrabold text-[#1E3A8A]">${rupiah(total)}</span>
              </div>
            </div>

            <button data-action="share-location" class="w-full h-11 rounded-xl bg-[#FEE2E2] hover:bg-red-200 border border-[#DC2626] text-[#B91C1C] font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer">
              ${A.icon('share', 'w-4 h-4')}
              <span>Bagikan Lokasi Darurat (Emergency Share)</span>
            </button>

            <button data-nav="receipt" class="w-full h-12 rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-navy transition cursor-pointer">
              <span>${o.stage === 4 ? 'Buka Nota Digital & Bayar' : 'Selesaikan & Lihat Nota Digital'}</span>
              ${A.icon('arrow-right', 'w-4 h-4')}
            </button>
          </div>
        </div>
      </div>
    </div>`;
  }

  function renderReceipt() {
    const o = state.activeOrder;
    const mech = D.mechanics[o.vehicleType];
    const itemsSum = o.items.reduce((s, i) => s + i.price + i.partEstimate, 0);
    const total = itemsSum + o.calloutFee;
    const filteredHistory = state.receiptFilter === 'active'
      ? state.history.filter(h => h.warrantyActive)
      : state.history;

    return `
    <div class="view-enter space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h1 class="text-xl sm:text-2xl font-extrabold text-[#0F172A]">Nota Digital, Pembayaran &amp; Garansi</h1>
          <p class="text-sm text-slate-500 mt-0.5">Rincian tagihan sesuai estimasi awal tanpa biaya tambahan tersembunyi.</p>
        </div>
        ${badgeHtml(o.paid ? 'Lunas · Garansi Aktif' : 'Menunggu Pembayaran', o.paid ? 'green' : 'amber')}
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <!-- Digital Receipt Card -->
        <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 shadow-card p-5 sm:p-6 space-y-4">
          <div class="flex items-center justify-between gap-3 flex-wrap">
            ${A.logoHorizontal(false)}
            <div class="text-right">
              <div class="text-xs font-bold text-[#1E3A8A]">#${o.id}</div>
              <div class="text-[11px] text-slate-500">${o.createdAt}</div>
            </div>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs bg-[#F8FAFC] rounded-xl border border-slate-200 p-3.5">
            <div><span class="text-slate-500">Kendaraan:</span> <strong class="text-[#0F172A]">${o.vehicleLabel}</strong></div>
            <div><span class="text-slate-500">Mekanik:</span> <strong class="text-[#0F172A]">${mech.name} (${mech.idCode})</strong></div>
            <div class="sm:col-span-2"><span class="text-slate-500">Lokasi:</span> <strong class="text-[#0F172A]">${o.locationLabel}</strong></div>
          </div>

          <div class="space-y-2.5 text-sm border-b border-dashed border-slate-300 pb-4">
            ${o.items.map(it => `
              <div class="flex justify-between gap-3">
                <span class="text-slate-700">${it.name}</span>
                <span class="font-semibold text-[#0F172A]">${rupiah(it.price)}</span>
              </div>
              ${it.partEstimate > 0 ? `<div class="flex justify-between gap-3 pl-3 text-xs text-slate-500"><span>↳ Suku cadang / material resmi</span><span>${rupiah(it.partEstimate)}</span></div>` : ''}
            `).join('')}
            <div class="flex justify-between gap-3">
              <span class="text-slate-700">Biaya Panggil Armada (${o.distanceKm.toFixed(1)} km)</span>
              <span class="font-semibold text-[#0F172A]">${rupiah(o.calloutFee)}</span>
            </div>
          </div>

          <div class="flex items-center justify-between">
            <span class="text-base font-bold text-[#0F172A]">Total Tagihan Akhir</span>
            <span class="text-2xl font-extrabold text-[#1E3A8A]">${rupiah(total)}</span>
          </div>

          <!-- Payment Methods -->
          <div class="space-y-2.5 pt-2">
            <h3 class="text-xs font-bold uppercase tracking-wider text-slate-500">Pilih Metode Pembayaran</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${D.paymentMethods.map(pm => {
                const active = o.paymentMethod === pm.id;
                return `<button data-pay-method="${pm.id}" ${o.paid ? 'disabled' : ''} class="text-left p-3 rounded-xl border-2 flex items-center gap-3 transition ${active ? 'bg-[#EFF6FF] border-[#1E3A8A]' : 'bg-white border-slate-200 hover:border-slate-300'} ${o.paid ? 'opacity-80 cursor-default' : 'cursor-pointer'}">
                  <div class="w-9 h-9 rounded-lg bg-slate-100 text-[#0F172A] flex items-center justify-center shrink-0">${A.icon(pm.icon, 'w-5 h-5')}</div>
                  <div class="min-w-0 flex-1">
                    <div class="text-xs font-bold text-[#0F172A]">${pm.label}</div>
                    <div class="text-[11px] text-slate-500 truncate">${pm.desc}</div>
                  </div>
                </button>`;
              }).join('')}
            </div>
          </div>

          <div class="flex flex-col sm:flex-row gap-2.5 pt-2">
            ${o.paid ? `
              <button data-action="download-receipt" class="flex-1 h-12 rounded-xl border-2 border-[#1E3A8A] text-[#1E3A8A] hover:bg-[#EFF6FF] font-semibold text-sm flex items-center justify-center gap-2 transition cursor-pointer">
                ${A.icon('download', 'w-4 h-4')} Unduh Nota (TXT)
              </button>
              <button data-nav="catalog" class="flex-1 h-12 rounded-xl bg-[#1E3A8A] hover:bg-[#172554] text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-navy transition cursor-pointer">
                Pesan Layanan Lain
              </button>
            ` : `
              <button data-action="pay-now" class="w-full h-12 rounded-xl bg-[#16A34A] hover:bg-emerald-700 text-white font-semibold text-sm flex items-center justify-center gap-2 shadow-sm transition cursor-pointer">
                ${A.icon('check-circle', 'w-5 h-5')}
                <span>Konfirmasi Pembayaran · ${rupiah(total)}</span>
              </button>
            `}
          </div>
        </div>

        <!-- Right: Warranty Certificate & History -->
        <div class="lg:col-span-5 space-y-4">
          <div class="bg-[#DCFCE7] border-2 border-[#86EFAC] rounded-2xl p-5 space-y-2.5">
            <div class="flex items-center justify-between gap-2">
              <div class="w-10 h-10 rounded-xl bg-white text-[#16A34A] flex items-center justify-center shadow-xs-sanji">${A.icon('warranty', 'w-6 h-6')}</div>
              ${badgeHtml(o.paid ? 'Garansi Aktif' : 'Aktif Usai Bayar', 'green')}
            </div>
            <h2 class="text-base font-extrabold text-emerald-950">Garansi Resmi Digital 14 Hari / 500 km</h2>
            <p class="text-xs text-emerald-800 leading-relaxed">Jika masalah yang sama muncul kembali dalam masa garansi, mekanik internal Sanji akan melakukan perbaikan ulang <strong>GRATIS tanpa biaya kunjungan</strong>.</p>
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 shadow-card p-4 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <h3 class="font-bold text-sm text-[#0F172A]">Riwayat Servis &amp; Garansi</h3>
              <div class="inline-flex bg-slate-100 p-0.5 rounded-lg text-[11px] font-semibold">
                <button data-filter-hist="all" class="px-2.5 py-1 rounded-md cursor-pointer ${state.receiptFilter === 'all' ? 'bg-white text-[#1E3A8A] shadow-xs-sanji' : 'text-slate-500'}">Semua</button>
                <button data-filter-hist="active" class="px-2.5 py-1 rounded-md cursor-pointer ${state.receiptFilter === 'active' ? 'bg-white text-[#16A34A] shadow-xs-sanji' : 'text-slate-500'}">Garansi Aktif</button>
              </div>
            </div>

            <div class="space-y-2.5">
              ${filteredHistory.map(h => `
                <div class="p-3 rounded-xl border border-slate-200 bg-[#F8FAFC] space-y-1.5">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-[11px] font-bold text-[#1E3A8A]">#${h.id}</span>
                    ${badgeHtml(h.warrantyActive ? 'Garansi Aktif' : 'Selesai', h.warrantyActive ? 'green' : 'slate')}
                  </div>
                  <div class="text-xs font-bold text-[#0F172A]">${h.services.join(', ')}</div>
                  <div class="text-[11px] text-slate-500">${h.vehicle} · ${h.payment}</div>
                  <div class="flex items-center justify-between pt-1.5 border-t border-slate-200/70">
                    <span class="text-[11px] font-semibold ${h.warrantyActive ? 'text-emerald-700' : 'text-slate-500'}">${h.warrantyStatus}</span>
                    <span class="text-xs font-extrabold text-[#0F172A]">${rupiah(h.total)}</span>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>`;
  }

  function renderSystem() {
    const swatches = [
      ['White', '#FFFFFF', 'BG & Kartu'],
      ['Surface Soft', '#F8FAFC', 'Kanvas App'],
      ['Text Dark', '#0F172A', 'Teks Utama'],
      ['Navy Primary', '#1E3A8A', 'Brand / CTA'],
      ['Navy Dark', '#172554', 'Hover Accent'],
      ['SOS Amber', '#F59E0B', 'Warning / Proses'],
      ['SOS Red', '#DC2626', 'Darurat SOS'],
      ['Verified Green', '#16A34A', 'Garansi Aktif'],
      ['Slate 100', '#F1F5F9', 'Track / Subtle'],
      ['Slate 200', '#E2E8F0', 'Border Kartu'],
      ['Slate 400', '#94A3B8', 'Placeholder'],
      ['Slate 600', '#475569', 'Label Form'],
    ];
    return `
    <div class="view-enter space-y-5">
      <div class="bg-sanji-hero text-white rounded-2xl p-6 shadow-floating space-y-2">
        <div class="text-[11px] font-bold tracking-[0.14em] text-amber-300 uppercase">01–02 · Dokumentasi Design System (Synced with Figma)</div>
        <h1 class="text-2xl sm:text-3xl font-extrabold">Sanji Mobile Repair UI Kit</h1>
        <p class="text-sm text-blue-100 max-w-2xl">Dokumentasi token warna, tipografi Plus Jakarta Sans, komponen tombol, input form, badge status, dan 24+ ikon vektor SVG yang sama persis dengan file Figma.</p>
      </div>

      <!-- Color Palette -->
      <section class="bg-white rounded-2xl border border-slate-200 shadow-card p-5 space-y-4">
        <h2 class="font-bold text-lg text-[#0F172A]">Palet Warna &amp; Semantic Tokens</h2>
        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          ${swatches.map(([n, hex, role]) => `
            <div class="rounded-xl border border-slate-200 overflow-hidden bg-white">
              <div class="h-14 ${hex === '#FFFFFF' || hex === '#F8FAFC' ? 'border-b border-slate-200' : ''}" style="background:${hex}"></div>
              <div class="p-2.5">
                <div class="text-xs font-bold text-[#0F172A]">${n}</div>
                <div class="text-[11px] font-mono text-slate-600">${hex}</div>
                <div class="text-[10px] text-slate-400">${role}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </section>

      <!-- Typography & Components -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section class="bg-white rounded-2xl border border-slate-200 shadow-card p-5 space-y-3">
          <h2 class="font-bold text-lg text-[#0F172A]">Tipografi — Plus Jakarta Sans</h2>
          <div class="divide-y divide-slate-100">
            <div class="py-2.5 flex justify-between items-baseline gap-3"><span class="text-xs font-bold text-[#1E3A8A]">H1 · 32px</span><span class="text-2xl font-extrabold text-[#0F172A]">Bengkel Resmi</span></div>
            <div class="py-2.5 flex justify-between items-baseline gap-3"><span class="text-xs font-bold text-[#1E3A8A]">H2 · 24px</span><span class="text-xl font-bold text-[#0F172A]">Estimasi Transparan</span></div>
            <div class="py-2.5 flex justify-between items-baseline gap-3"><span class="text-xs font-bold text-[#1E3A8A]">H3 · 18px</span><span class="text-lg font-semibold text-[#0F172A]">Mekanik Internal</span></div>
            <div class="py-2.5 flex justify-between items-baseline gap-3"><span class="text-xs font-bold text-[#1E3A8A]">Body · 14px</span><span class="text-sm text-slate-600">Garansi digital resmi 14 hari / 500 km.</span></div>
            <div class="py-2.5 flex justify-between items-baseline gap-3"><span class="text-xs font-bold text-[#1E3A8A]">Price Tag</span><span class="text-xl font-extrabold text-[#1E3A8A]">Rp 185.000</span></div>
          </div>
        </section>

        <section class="bg-white rounded-2xl border border-slate-200 shadow-card p-5 space-y-4">
          <h2 class="font-bold text-lg text-[#0F172A]">Tombol &amp; Status Badge</h2>
          <div class="flex flex-wrap gap-2.5">
            <button data-action="toast-demo" class="px-5 h-11 rounded-xl bg-[#1E3A8A] text-white text-sm font-semibold shadow-navy cursor-pointer">Primary</button>
            <button data-action="toast-demo" class="px-5 h-11 rounded-xl bg-white border-2 border-[#1E3A8A] text-[#1E3A8A] text-sm font-semibold cursor-pointer">Secondary</button>
            <button data-action="open-sos" class="px-5 h-11 rounded-xl bg-[#DC2626] text-white text-sm font-semibold shadow-sos inline-flex items-center gap-1.5 cursor-pointer">${A.icon('phone-sos', 'w-4 h-4')} SOS</button>
            <button disabled class="px-5 h-11 rounded-xl bg-slate-200 text-slate-400 text-sm font-semibold cursor-not-allowed">Disabled</button>
          </div>
          <div class="flex flex-wrap gap-2 pt-2 border-t border-slate-100">
            ${badgeHtml('Buka 24 Jam', 'blue')}
            ${badgeHtml('Sedang Meluncur', 'amber')}
            ${badgeHtml('Pengerjaan', 'red')}
            ${badgeHtml('Selesai', 'green')}
            ${badgeHtml('Garansi Aktif', 'green')}
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-100">
            <input type="text" placeholder="Input Default (0812-...)" class="h-10 px-3 rounded-xl border border-slate-200 text-xs"/>
            <input type="text" value="Plat tidak valid" class="h-10 px-3 rounded-xl border-2 border-[#DC2626] bg-red-50 text-red-700 text-xs font-semibold"/>
          </div>
        </section>
      </div>

      <!-- Icon Gallery -->
      <section class="bg-white rounded-2xl border border-slate-200 shadow-card p-5 space-y-3">
        <h2 class="font-bold text-lg text-[#0F172A]">Icon Set (24×24px Vector SVG)</h2>
        <div class="grid grid-cols-4 sm:grid-cols-8 lg:grid-cols-11 gap-2.5">
          ${A.ICON_NAMES.map(name => `
            <div class="p-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200 flex flex-col items-center gap-1.5 text-[#1E3A8A]">
              ${A.icon(name, 'w-5 h-5')}
              <span class="text-[9px] text-slate-500 text-center truncate w-full">${name}</span>
            </div>
          `).join('')}
        </div>
      </section>
    </div>`;
  }

  function renderModal() {
    const root = document.getElementById('modal-root');
    if (!root) return;
    if (!state.sosModalOpen) { root.innerHTML = ''; return; }
    const gps = getGpsInfo();
    root.innerHTML = `
      <div class="fixed inset-0 z-[90] bg-[#0F172A]/65 backdrop-blur-[2px] flex items-center justify-center p-4" data-action="close-sos-backdrop">
        <div class="view-enter bg-white rounded-3xl border-2 border-red-100 shadow-floating max-w-[380px] w-full p-6 text-center space-y-4">
          <img src="assets/brand/sos-beacon-mark.svg" alt="SOS" class="w-14 h-14 mx-auto"/>
          <div class="space-y-1.5">
            <h2 class="text-xl font-extrabold text-[#0F172A]">Kirim Armada Darurat SOS?</h2>
            <p class="text-sm text-slate-500 leading-relaxed">Mekanik internal resmi terdekat (<strong>${gps.distanceKm.toFixed(1)} km</strong>) akan langsung meluncur ke:<br/><span class="font-semibold text-[#1E3A8A]">${gps.label}</span></p>
          </div>
          <div class="text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl py-2 px-3">
            Estimasi tiba ±${Math.max(8, gps.etaMin - 2)} menit · Tarif resmi dikunci di muka
          </div>
          <div class="grid grid-cols-2 gap-2.5 pt-1">
            <button data-action="close-sos" class="h-12 rounded-xl border-2 border-[#1E3A8A] text-[#1E3A8A] font-semibold text-sm hover:bg-[#EFF6FF] transition cursor-pointer">Batal</button>
            <button data-action="confirm-sos" class="h-12 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-semibold text-sm shadow-sos flex items-center justify-center gap-1.5 transition cursor-pointer">
              ${A.icon('phone-sos', 'w-4 h-4')} Kirim SOS
            </button>
          </div>
        </div>
      </div>`;
  }

  function renderNav() {
    const tabs = [
      { id: 'home',    label: 'Beranda',  icon: 'nav-home' },
      { id: 'catalog', label: 'Layanan',  icon: 'nav-service' },
      { id: 'tracking',label: 'Lacak',    icon: 'nav-track' },
      { id: 'receipt', label: 'Nota',     icon: 'nav-receipt' },
      { id: 'system',  label: 'UI Kit',   icon: 'nav-palette' },
    ];
    // Desktop nav
    const deskNav = document.getElementById('desktop-nav');
    if (deskNav) {
      deskNav.innerHTML = tabs.map(t => `
        <button data-nav="${t.id}" class="px-3.5 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${state.view === t.id ? 'bg-[#EFF6FF] text-[#1E3A8A]' : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'}">${t.label}</button>
      `).join('');
    }
    // Mobile bottom bar
    const mobNav = document.getElementById('mobile-nav');
    if (mobNav) {
      mobNav.innerHTML = tabs.map(t => {
        const act = state.view === t.id;
        return `<button data-nav="${t.id}" class="flex-1 flex flex-col items-center gap-1 py-1 cursor-pointer">
          <div class="px-3 py-1 rounded-full transition ${act ? 'bg-[#EFF6FF] text-[#1E3A8A]' : 'text-slate-500'}">
            ${A.icon(t.icon, 'w-5 h-5')}
          </div>
          <span class="text-[11px] leading-none ${act ? 'font-bold text-[#1E3A8A]' : 'font-medium text-slate-500'}">${t.label}</span>
        </button>`;
      }).join('');
    }
  }

  function render(animate = false) {
    const main = document.getElementById('app-main');
    if (!main) return;
    if (state.view === 'home') main.innerHTML = renderHome();
    else if (state.view === 'catalog') main.innerHTML = renderCatalog();
    else if (state.view === 'tracking') main.innerHTML = renderTracking();
    else if (state.view === 'receipt') main.innerHTML = renderReceipt();
    else main.innerHTML = renderSystem();
    if (!animate) {
      const inner = main.firstElementChild;
      if (inner) inner.classList.remove('view-enter');
    }
    renderNav();
    renderModal();
  }

  function downloadReceiptTxt() {
    const o = state.activeOrder;
    const mech = D.mechanics[o.vehicleType];
    const total = o.items.reduce((s, i) => s + i.price + i.partEstimate, 0) + o.calloutFee;
    const txt = [
      'SANJI MOBILE REPAIR — NOTA DIGITAL RESMI',
      '========================================',
      `Order ID   : #${o.id}`,
      `Waktu      : ${o.createdAt}`,
      `Kendaraan  : ${o.vehicleLabel}`,
      `Lokasi     : ${o.locationLabel}`,
      `Mekanik    : ${mech.name} (${mech.idCode})`,
      '----------------------------------------',
      ...o.items.map(i => `${i.name}: ${rupiah(i.price + i.partEstimate)}`),
      `Biaya Panggil (${o.distanceKm.toFixed(1)} km): ${rupiah(o.calloutFee)}`,
      '----------------------------------------',
      `TOTAL LUNAS: ${rupiah(total)}`,
      `GARANSI    : Aktif 14 Hari / 500 km`,
    ].join('\n');
    const blob = new Blob([txt], { type: 'text/plain;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `nota-${o.id}.txt`;
    a.click();
    showToast('Nota Digital Diunduh', `File nota-${o.id}.txt tersimpan.`);
  }

  // Event delegation
  document.addEventListener('click', (e) => {
    const navBtn = e.target.closest('[data-nav]');
    if (navBtn) { navigate(navBtn.dataset.nav); return; }

    const modeBtn = e.target.closest('[data-mode]');
    if (modeBtn) {
      state.serviceMode = modeBtn.dataset.mode;
      render();
      showToast(
        state.serviceMode === 'ondemand' ? 'Mode Bantuan Darurat Aktif' : 'Mode Servis Terjadwal Aktif',
        state.serviceMode === 'ondemand' ? 'Armada langsung siaga menuju lokasi GPS.' : 'Pilih tanggal & jam kedatangan di Katalog.'
      );
      return;
    }

    const vehBtn = e.target.closest('[data-pick-vehicle]');
    if (vehBtn) {
      state.vehicleType = vehBtn.dataset.pickVehicle;
      state.selectedServiceIds = state.vehicleType === 'motor' ? ['m-ban'] : ['c-aki', 'c-ban'];
      navigate('catalog');
      return;
    }

    const setVeh = e.target.closest('[data-set-vehicle]');
    if (setVeh) {
      state.vehicleType = setVeh.dataset.setVehicle;
      state.selectedServiceIds = state.vehicleType === 'motor' ? ['m-ban'] : ['c-aki'];
      render();
      return;
    }

    const quick = e.target.closest('[data-quick-service]');
    if (quick) {
      const [vt, sid] = quick.dataset.quickService.split(':');
      state.vehicleType = vt;
      state.selectedServiceIds = [sid];
      navigate('catalog');
      return;
    }

    const tog = e.target.closest('[data-toggle-svc]');
    if (tog) {
      const id = tog.dataset.toggleSvc;
      if (state.selectedServiceIds.includes(id)) state.selectedServiceIds = state.selectedServiceIds.filter(x => x !== id);
      else state.selectedServiceIds.push(id);
      render();
      return;
    }

    const stageBtn = e.target.closest('[data-set-stage]');
    if (stageBtn) { setStage(Number(stageBtn.dataset.setStage)); return; }

    const deltaBtn = e.target.closest('[data-step-delta]');
    if (deltaBtn) {
      const next = Math.min(4, Math.max(0, state.activeOrder.stage + Number(deltaBtn.dataset.stepDelta)));
      setStage(next);
      return;
    }

    const payMethodBtn = e.target.closest('[data-pay-method]');
    if (payMethodBtn && !state.activeOrder.paid) {
      state.activeOrder.paymentMethod = payMethodBtn.dataset.payMethod;
      render();
      return;
    }

    const filterBtn = e.target.closest('[data-filter-hist]');
    if (filterBtn) {
      state.receiptFilter = filterBtn.dataset.filterHist;
      render();
      return;
    }

    const act = e.target.closest('[data-action]');
    if (!act) return;
    const action = act.dataset.action;
    if (action === 'open-sos') openSosModal();
    else if (action === 'close-sos') closeSosModal();
    else if (action === 'close-sos-backdrop' && e.target === act) closeSosModal();
    else if (action === 'confirm-sos') confirmSosDispatch();
    else if (action === 'place-order') placeOrderFromCatalog();
    else if (action === 'share-location') shareEmergencyLocation();
    else if (action === 'pay-now') completePayment();
    else if (action === 'download-receipt') downloadReceiptTxt();
    else if (action === 'toast-demo') showToast('Komponen Interaktif Aktif', 'Sesuai Design System Figma Page 01 & 02.');
  });

  document.addEventListener('change', (e) => {
    if (e.target.id === 'gps-preset') {
      state.gpsId = e.target.value;
      state.customDistanceKm = null;
      state.customGpsText = '';
      render();
    } else if (e.target.id === 'sched-date') state.scheduleDate = e.target.value;
    else if (e.target.id === 'sched-time') state.scheduleTime = e.target.value;
  });

  document.addEventListener('input', (e) => {
    if (e.target.id === 'distance-slider') {
      state.customDistanceKm = Number(e.target.value);
      render();
    } else if (e.target.id === 'custom-gps') {
      state.customGpsText = e.target.value;
    }
  });

  // Boot header logo
  document.addEventListener('DOMContentLoaded', () => {
    const logoSlot = document.getElementById('header-logo');
    if (logoSlot) logoSlot.innerHTML = A.logoHorizontal(false);
    render();
  });
})();
