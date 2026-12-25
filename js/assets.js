// Inline SVG registry mirrored directly from assets/*.svg (Figma Page 02)
// Ensures instant rendering with zero blank boxes on HTTP, Vercel, Netlify, and file://

const ICON_PATHS = {
  'tire-flat': '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.9"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.8"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5M5.6 5.6l3.5 3.5M14.9 14.9l3.5 3.5M18.4 5.6l-3.5 3.5M9.1 14.9l-3.5 3.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>',
  'battery-jumper': '<rect x="3" y="7" width="18" height="13" rx="2.5" stroke="currentColor" stroke-width="1.9"/><path d="M7 7V5a1 1 0 0 1 1-1h2v3M14 4h2a1 1 0 0 1 1 1v2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M13 10l-3 4h4l-3 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  'check-engine': '<path d="M7 10V8h7v2h3l2 2v5h-3v2H7v-2H4v-5l3-2z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M10.5 5v3M8 5h5M2 13v3M22 13v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="11.5" cy="14" r="1.5" fill="currentColor"/>',
  'wrench': '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  'towing-truck': '<rect x="2" y="13" width="12" height="5" rx="1" stroke="currentColor" stroke-width="1.8"/><path d="M14 10h4.5l3 3.5V18h-7.5v-8z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M2 13L8 7h3v3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.5" cy="18.5" r="2" fill="#FFFFFF" stroke="currentColor" stroke-width="1.8"/><circle cx="17.5" cy="18.5" r="2" fill="#FFFFFF" stroke="currentColor" stroke-width="1.8"/>',
  'oil-drop': '<path d="M12 3.2S6 9.8 6 14a6 6 0 0 0 12 0c0-4.2-6-10.8-6-10.8z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M9.5 14.5a2.5 2.5 0 0 0 2.5 2.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  'motorcycle': '<circle cx="5.5" cy="16.5" r="3" stroke="currentColor" stroke-width="1.8"/><circle cx="18.5" cy="16.5" r="3" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 16.5h4.5l3-6.5h-4M14 7h2.5l2 6.5M5.5 13.5l3-3h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  'car': '<path d="M4 13l2-5.5A2 2 0 0 1 7.9 6h8.2a2 2 0 0 1 1.9 1.5L20 13" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><rect x="2.5" y="12" width="19" height="6" rx="2" stroke="currentColor" stroke-width="1.8"/><circle cx="6.5" cy="18.5" r="1.8" fill="#FFFFFF" stroke="currentColor" stroke-width="1.8"/><circle cx="17.5" cy="18.5" r="1.8" fill="#FFFFFF" stroke="currentColor" stroke-width="1.8"/>',
  'gps-pin': '<path d="M12 21s7-5.8 7-11.2A7 7 0 1 0 5 9.8C5 15.2 12 21 12 21z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="12" cy="9.5" r="2.5" stroke="currentColor" stroke-width="1.8"/>',
  'phone-sos': '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.4 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  'shield-security': '<path d="M12 3l8 3.5V12c0 5-3.4 8.5-8 10-4.6-1.5-8-5-8-10V6.5L12 3z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M8.5 12.2l2.3 2.3 4.8-4.8" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
  'clock-24h': '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.9"/><path d="M12 7v5l3.5 2" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
  'qris': '<rect x="3" y="3" width="7" height="7" rx="1.2" stroke="currentColor" stroke-width="1.8"/><rect x="14" y="3" width="7" height="7" rx="1.2" stroke="currentColor" stroke-width="1.8"/><rect x="3" y="14" width="7" height="7" rx="1.2" stroke="currentColor" stroke-width="1.8"/><path d="M14 14h3v3h-3zM19 14h2v2h-2zM14 19h2v2h-2zM18 18h3v3h-3z" fill="currentColor"/>',
  'warranty': '<circle cx="12" cy="9" r="6" stroke="currentColor" stroke-width="1.9"/><path d="M8.5 14.2L7 21l5-2.5L17 21l-1.5-6.8" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9.5 9.2l1.8 1.8 3.4-3.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  'nav-home': '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  'nav-service': '<rect x="3" y="3" width="7.5" height="7.5" rx="2" stroke="currentColor" stroke-width="1.8"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2" stroke="currentColor" stroke-width="1.8"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2" stroke="currentColor" stroke-width="1.8"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2" stroke="currentColor" stroke-width="1.8"/>',
  'nav-track': '<circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="1.8"/><polygon points="15.5,8.5 13.5,13.5 8.5,15.5 10.5,10.5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>',
  'nav-receipt': '<path d="M5 3h14v18l-2.5-1.6L14 21l-2-1.6L10 21l-2.5-1.6L5 21V3z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 8h6M9 12h6M9 16h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  'nav-palette': '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8"/><circle cx="9" cy="10" r="1.3" fill="currentColor"/><circle cx="14" cy="8.5" r="1.3" fill="currentColor"/><circle cx="16" cy="12.5" r="1.3" fill="currentColor"/><circle cx="11" cy="15.5" r="1.3" fill="currentColor"/>',
  'share': '<circle cx="18" cy="5" r="2.5" stroke="currentColor" stroke-width="1.8"/><circle cx="6" cy="12" r="2.5" stroke="currentColor" stroke-width="1.8"/><circle cx="18" cy="19" r="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M8.3 10.8l7.4-4.5M8.3 13.2l7.4 4.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  'check-circle': '<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.9"/><path d="M8 12.2l2.6 2.6L16.2 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  'alert-triangle': '<path d="M12 3.5L21 19.5H3L12 3.5z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M12 9.5v4.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><circle cx="12" cy="16.8" r="1" fill="currentColor"/>',
  'star': '<path d="M12 3l2.7 5.5 6.1.9-4.4 4.3 1 6-5.4-2.8-5.4 2.8 1-6L3.2 9.4l6.1-.9L12 3z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>',
  'chevron-right': '<path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  'calendar': '<rect x="3" y="5" width="18" height="16" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  'wallet': '<rect x="3" y="6" width="18" height="13" rx="2.5" stroke="currentColor" stroke-width="1.8"/><path d="M3 10h18M15 14h2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  'cash': '<rect x="2.5" y="6" width="19" height="12" rx="2" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="2.6" stroke="currentColor" stroke-width="1.8"/>',
  'bank': '<path d="M3 10l9-6 9 6H3zM5 10v8M9.5 10v8M14.5 10v8M19 10v8M2.5 20h19" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  'bolt': '<path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/>',
  'x': '<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  'download': '<path d="M12 3v12m0 0l-4-4m4 4l4-4M4 19h16" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>',
  'arrow-right': '<path d="M5 12h14m-6-6l6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  'copy': '<rect x="9" y="9" width="11" height="11" rx="2" stroke="currentColor" stroke-width="1.8"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" stroke="currentColor" stroke-width="1.8"/>',
};

window.SANJI_ASSETS = {
  icon(name, cls = 'w-5 h-5') {
    const inner = ICON_PATHS[name] || ICON_PATHS['wrench'];
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
  },

  logoHorizontal(dark = false) {
    if (dark) {
      return `<div class="inline-flex items-center gap-2.5 select-none">
        <img src="assets/brand/logo-mark-dark.svg" alt="Sanji Mobile Repair" class="w-10 h-10 shrink-0"/>
        <div class="leading-tight">
          <div class="font-extrabold text-[18px] tracking-wide text-white">SANJI</div>
          <div class="font-bold text-[10px] tracking-[0.14em] text-amber-300">MOBILE REPAIR · 24H</div>
        </div>
      </div>`;
    }
    return `<div class="inline-flex items-center gap-2.5 select-none">
      <img src="assets/brand/logo-mark.svg" alt="Sanji Mobile Repair" class="w-10 h-10 shrink-0"/>
      <div class="leading-tight">
        <div class="font-extrabold text-[18px] tracking-wide text-[#1E3A8A]">SANJI</div>
        <div class="font-bold text-[10px] tracking-[0.14em] text-slate-500">MOBILE REPAIR · 24H</div>
      </div>
    </div>`;
  },

  // Animated inline Live Tracking Map matching Figma Page 02 asset/map-live-tracking
  liveMapSvg(stageIndex, locationLabel = '') {
    // Fleet van coordinates along route: M 126,171 -> 126,91 -> 397,91 -> 397,142 -> 528,142
    const positions = [
      { x: 126, y: 171, label: 'Mencari armada terdekat' },      // 0: Mencari Armada
      { x: 255, y: 91,  label: 'Sedang meluncur (1,4 km)' },     // 1: Menuju Lokasi
      { x: 397, y: 132, label: 'Tiba · Sedang pengecekan' },     // 2: Pengecekan
      { x: 495, y: 142, label: 'Mekanik sedang pengerjaan' },    // 3: Pengerjaan
      { x: 528, y: 142, label: 'Selesai di titik lokasi' },      // 4: Selesai
    ];
    const p = positions[Math.min(Math.max(stageIndex, 0), 4)];
    const isDone = stageIndex === 4;
    const locUpper = String(locationLabel || '').toUpperCase();
    const roadTop = locUpper.includes('TOL') ? 'JALUR TOL JAGORAWI KM 18'
                  : locUpper.includes('PUNCAK') ? 'JALUR PUNCAK PASS KM 84'
                  : locUpper.includes('BSD') ? 'JL. BOULEVARD BSD CITY'
                  : 'JL. JEND. SUDIRMAN';
    const areaBot = locUpper.includes('TOL') ? 'BAHU JALAN · ARAH BOGOR'
                  : locUpper.includes('PUNCAK') ? 'TITIK TOURING MALAM'
                  : locUpper.includes('BSD') ? 'TANGERANG SELATAN'
                  : 'KAWASAN SCBD';
    return `<svg viewBox="0 0 640 260" class="w-full h-full object-cover" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="260" fill="#E8EEF5"/>
      <!-- City blocks -->
      <rect x="20" y="18" width="95" height="62" rx="8" fill="#F8FAFC"/>
      <rect x="136" y="18" width="120" height="62" rx="8" fill="#F8FAFC"/>
      <rect x="278" y="18" width="108" height="62" rx="8" fill="#DCFCE7"/>
      <rect x="408" y="18" width="110" height="62" rx="8" fill="#F8FAFC"/>
      <rect x="538" y="18" width="84" height="62" rx="8" fill="#F8FAFC"/>
      <rect x="20" y="102" width="95" height="58" rx="8" fill="#F8FAFC"/>
      <rect x="136" y="102" width="120" height="58" rx="8" fill="#DBEAFE" fill-opacity="0.6"/>
      <rect x="278" y="102" width="108" height="58" rx="8" fill="#F8FAFC"/>
      <rect x="408" y="102" width="110" height="58" rx="8" fill="#DCFCE7" fill-opacity="0.75"/>
      <rect x="538" y="102" width="84" height="58" rx="8" fill="#F8FAFC"/>
      <rect x="20" y="182" width="95" height="60" rx="8" fill="#F8FAFC"/>
      <rect x="136" y="182" width="120" height="60" rx="8" fill="#F8FAFC"/>
      <rect x="278" y="182" width="108" height="60" rx="8" fill="#F8FAFC"/>
      <rect x="408" y="182" width="110" height="60" rx="8" fill="#F8FAFC"/>
      <rect x="538" y="182" width="84" height="60" rx="8" fill="#F8FAFC"/>
      <!-- Roads -->
      <path d="M0 91H640M0 171H640M126 0V260M267 0V260M397 0V260M528 0V260" stroke="#FFFFFF" stroke-width="11"/>
      <path d="M0 91H640M0 171H640M126 0V260M397 0V260" stroke="#CBD5E1" stroke-width="1.2" stroke-dasharray="6 6"/>
      <!-- Route path -->
      <path d="M126 171V91H397V142H528" stroke="#1E3A8A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M126 171V91H397V142H528" class="route-dash-anim" stroke="#93C5FD" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="6 6"/>
      <!-- User GPS Pin -->
      <g transform="translate(528, 142)">
        <circle r="24" fill="${isDone ? '#16A34A' : '#DC2626'}" fill-opacity="0.16" class="${isDone ? '' : 'radar-ping'}"/>
        <path d="M0 -30C-11 -30 -20 -21 -20 -10C-20 5 0 22 0 22C0 22 20 5 20 -10C20 -21 11 -30 0 -30Z" fill="${isDone ? '#16A34A' : '#DC2626'}" stroke="#FFFFFF" stroke-width="3"/>
        <circle cy="-11" r="7" fill="#FFFFFF"/>
        <circle cy="-11" r="3.5" fill="${isDone ? '#16A34A' : '#DC2626'}"/>
      </g>
      <!-- Street labels -->
      <text x="148" y="84" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="700" fill="#64748B">${roadTop}</text>
      <text x="415" y="198" font-family="Plus Jakarta Sans, sans-serif" font-size="9" font-weight="700" fill="#64748B">${areaBot}</text>
      <!-- Moving Fleet Van Marker -->
      <g class="van-marker-smooth" style="transform: translate(${p.x}px, ${p.y}px)">
        <circle r="26" fill="${isDone ? '#16A34A' : '#1E3A8A'}" fill-opacity="0.18" class="radar-ping"/>
        <circle r="15" fill="${isDone ? '#16A34A' : '#1E3A8A'}" stroke="#FFFFFF" stroke-width="3"/>
        <rect x="-7" y="-5" width="14" height="9" rx="2" fill="#FFFFFF"/>
        <rect x="-5" y="-3" width="10" height="3.2" rx="1" fill="#F59E0B"/>
      </g>
    </svg>`;
  },

  ICON_NAMES: Object.keys(ICON_PATHS),
};
