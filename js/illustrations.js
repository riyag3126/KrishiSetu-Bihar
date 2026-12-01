// KrishiSetu Bihar — Custom Crisp SVG Icons & AgriTech Illustrations

window.KrishiSetu = window.KrishiSetu || {};

(function (KS) {
const ICONS = {
  logo: `<svg viewBox="0 0 36 36" fill="none" class="icon-svg" aria-hidden="true">
    <rect width="36" height="36" rx="10" fill="#1B5E20"/>
    <path d="M9 24C9 17.5 14 13 20 13C24 13 27 15 27 15C27 15 26 23 19 25C15 26.2 11.5 25 9 24Z" fill="#A7F3D0"/>
    <path d="M9 24C13 21 18 18 24 16" stroke="#1B5E20" stroke-width="2" stroke-linecap="round"/>
    <circle cx="25.5" cy="10.5" r="3" fill="#FBBF24"/>
  </svg>`,
  tractor: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M3 4h9l1 7h5l3 4v3h-2"/><circle cx="7" cy="17" r="4"/><circle cx="18" cy="18" r="2.5"/><path d="M11 17h4.5"/><path d="M5 11V5"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M12 3l1.9 5.8L20 10.7l-6.1 1.9L12 18.4l-1.9-5.8L4 10.7l6.1-1.9L12 3z"/><path d="M5 3v4M3 5h4M19 17v4M17 19h4"/></svg>`,
  users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
  search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>`,
  checkCircle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg>`,
  truck: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>`,
  sprout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M7 20h10"/><path d="M10 20c5.5-2.5.8-6.4 3-10"/><path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z"/><path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z"/></svg>`,
  shieldAlert: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><circle cx="12" cy="12" r="10"/><line x1="12" x2="12" y1="8" y2="12"/><line x1="12" x2="12.01" y1="16" y2="16"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M5 12h14"/><path d="M12 5v14"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
  rupee: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M6 3h12"/><path d="M6 8h12"/><path d="m6 13 8.5 8"/><path d="M6 13h3"/><path d="M9 13c6.667 0 6.667-10 0-10"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>`,
  close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>`,
  refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>`,
  arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>`,
  tag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-svg"><path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/></svg>`
};

function getEquipmentIllustration(type) {
  switch (type) {
    case 'Tractor':
      return `<svg viewBox="0 0 280 160" class="equip-svg" role="img" aria-label="Tractor illustration">
        <defs>
          <linearGradient id="skyT" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ECFDF5"/><stop offset="100%" stop-color="#D1FAE5"/></linearGradient>
        </defs>
        <rect width="280" height="160" rx="14" fill="url(#skyT)"/>
        <path d="M0 122 Q70 110 140 122 T280 118 L280 160 L0 160 Z" fill="#A7F3D0"/>
        <path d="M0 132 Q90 124 180 134 T280 130 L280 160 L0 160 Z" fill="#15803D" opacity="0.2"/>
        <circle cx="235" cy="34" r="14" fill="#FDE68A"/>
        <!-- Tractor Body -->
        <rect x="108" y="64" width="66" height="38" rx="6" fill="#16A34A"/>
        <rect x="88" y="42" width="42" height="44" rx="5" fill="#15803D"/>
        <rect x="94" y="48" width="28" height="22" rx="3" fill="#E0F2FE"/>
        <rect x="160" y="44" width="7" height="22" rx="3" fill="#374151"/>
        <circle cx="163" cy="40" r="4" fill="#9CA3AF" opacity="0.5"/>
        <rect x="172" y="74" width="12" height="14" rx="2" fill="#F59E0B"/>
        <!-- Rear Big Wheel -->
        <circle cx="105" cy="108" r="24" fill="#1F2937"/>
        <circle cx="105" cy="108" r="12" fill="#FBBF24"/>
        <circle cx="105" cy="108" r="4" fill="#1F2937"/>
        <!-- Front Small Wheel -->
        <circle cx="174" cy="116" r="14" fill="#1F2937"/>
        <circle cx="174" cy="116" r="7" fill="#FBBF24"/>
        <!-- Hitch -->
        <rect x="70" y="102" width="14" height="6" rx="2" fill="#4B5563"/>
      </svg>`;

    case 'Seed Drill':
      return `<svg viewBox="0 0 280 160" class="equip-svg" role="img" aria-label="Seed Drill illustration">
        <rect width="280" height="160" rx="14" fill="#F0FDF4"/>
        <path d="M0 125 L280 125 L280 160 L0 160 Z" fill="#BBF7D0"/>
        <line x1="20" y1="138" x2="260" y2="138" stroke="#15803D" stroke-width="2" stroke-dasharray="8 6" opacity="0.5"/>
        <!-- Seed Hopper Box -->
        <polygon points="75,54 205,54 192,90 88,90" fill="#15803D"/>
        <rect x="72" y="46" width="136" height="10" rx="4" fill="#166534"/>
        <rect x="115" y="62" width="50" height="16" rx="3" fill="#DCFCE7"/>
        <!-- Seed Tubes -->
        <path d="M96 90 L92 126 M118 90 L116 126 M140 90 L140 126 M162 90 L164 126 M184 90 L188 126" stroke="#374151" stroke-width="4" stroke-linecap="round"/>
        <!-- Depth Blades -->
        <polygon points="88,126 96,126 92,135" fill="#F59E0B"/>
        <polygon points="112,126 120,126 116,135" fill="#F59E0B"/>
        <polygon points="136,126 144,126 140,135" fill="#F59E0B"/>
        <polygon points="160,126 168,126 164,135" fill="#F59E0B"/>
        <polygon points="184,126 192,126 188,135" fill="#F59E0B"/>
        <!-- Side Wheels -->
        <circle cx="72" cy="114" r="15" fill="#1F2937"/>
        <circle cx="72" cy="114" r="6" fill="#FBBF24"/>
        <circle cx="208" cy="114" r="15" fill="#1F2937"/>
        <circle cx="208" cy="114" r="6" fill="#FBBF24"/>
        <!-- Sprouts -->
        <circle cx="92" cy="144" r="2.5" fill="#16A34A"/>
        <circle cx="140" cy="144" r="2.5" fill="#16A34A"/>
        <circle cx="188" cy="144" r="2.5" fill="#16A34A"/>
      </svg>`;

    case 'Rotavator':
      return `<svg viewBox="0 0 280 160" class="equip-svg" role="img" aria-label="Rotavator illustration">
        <rect width="280" height="160" rx="14" fill="#FEFCE8"/>
        <path d="M0 124 L280 124 L280 160 L0 160 Z" fill="#D9F99D"/>
        <!-- Top Mast -->
        <polygon points="140,42 122,72 158,72" fill="none" stroke="#166534" stroke-width="6" stroke-linejoin="round"/>
        <!-- Hood -->
        <path d="M62 72 H218 V105 C218 112 210 116 202 116 H78 C70 116 62 112 62 105 Z" fill="#DC2626"/>
        <rect x="70" y="76" width="140" height="10" rx="3" fill="#B91C1C"/>
        <rect x="128" y="64" width="24" height="16" rx="3" fill="#374151"/>
        <!-- Rotary Blades -->
        <g stroke="#1F2937" stroke-width="4" stroke-linecap="round">
          <path d="M84 114 L78 130 L88 132"/>
          <path d="M108 114 L102 130 L112 132"/>
          <path d="M132 114 L126 130 L136 132"/>
          <path d="M156 114 L150 130 L160 132"/>
          <path d="M180 114 L174 130 L184 132"/>
          <path d="M202 114 L196 130 L206 132"/>
        </g>
        <!-- Soil Clods -->
        <circle cx="92" cy="136" r="3" fill="#78350F" opacity="0.5"/>
        <circle cx="144" cy="138" r="3.5" fill="#78350F" opacity="0.5"/>
        <circle cx="190" cy="135" r="3" fill="#78350F" opacity="0.5"/>
      </svg>`;

    case 'Sprayer':
      return `<svg viewBox="0 0 280 160" class="equip-svg" role="img" aria-label="Sprayer illustration">
        <rect width="280" height="160" rx="14" fill="#ECFEFF"/>
        <path d="M0 125 L280 125 L280 160 L0 160 Z" fill="#BBF7D0"/>
        <!-- Tank -->
        <rect x="108" y="44" width="64" height="54" rx="14" fill="#16A34A"/>
        <rect x="126" y="36" width="28" height="10" rx="3" fill="#1F2937"/>
        <rect x="120" y="56" width="40" height="18" rx="4" fill="#FFFFFF" opacity="0.85"/>
        <!-- Boom Arms -->
        <rect x="38" y="78" width="204" height="6" rx="3" fill="#374151"/>
        <!-- Spray Nozzles & Mist -->
        <g fill="#0284C7" opacity="0.45">
          <polygon points="52,84 42,118 62,118"/>
          <polygon points="86,84 76,118 96,118"/>
          <polygon points="140,84 130,118 150,118"/>
          <polygon points="194,84 184,118 204,118"/>
          <polygon points="228,84 218,118 238,118"/>
        </g>
        <!-- Frame -->
        <rect x="102" y="96" width="76" height="12" rx="3" fill="#1F2937"/>
      </svg>`;

    case 'Harvester':
    default:
      return `<svg viewBox="0 0 280 160" class="equip-svg" role="img" aria-label="Harvester illustration">
        <rect width="280" height="160" rx="14" fill="#FFFBEB"/>
        <path d="M0 125 L280 125 L280 160 L0 160 Z" fill="#FDE68A"/>
        <!-- Main Body -->
        <rect x="86" y="52" width="112" height="52" rx="8" fill="#15803D"/>
        <rect x="96" y="34" width="44" height="24" rx="4" fill="#166534"/>
        <rect x="102" y="38" width="26" height="15" rx="2" fill="#E0F2FE"/>
        <!-- Grain Unloader Pipe -->
        <path d="M180 56 L222 36 L228 44 L186 64 Z" fill="#F59E0B"/>
        <!-- Cutter Header -->
        <rect x="44" y="88" width="46" height="26" rx="5" fill="#D97706"/>
        <circle cx="56" cy="96" r="14" fill="none" stroke="#FEF3C7" stroke-width="3"/>
        <line x1="42" y1="96" x2="70" y2="96" stroke="#FEF3C7" stroke-width="2"/>
        <line x1="56" y1="82" x2="56" y2="110" stroke="#FEF3C7" stroke-width="2"/>
        <!-- Wheels -->
        <circle cx="110" cy="112" r="20" fill="#1F2937"/>
        <circle cx="110" cy="112" r="9" fill="#FBBF24"/>
        <circle cx="176" cy="116" r="14" fill="#1F2937"/>
        <circle cx="176" cy="116" r="6" fill="#FBBF24"/>
      </svg>`;
  }
}

function getHeroIllustration() {
  return `<svg viewBox="0 0 520 380" class="hero-svg" role="img" aria-label="Bihar AgriTech Smart Equipment Sharing Illustration">
    <defs>
      <linearGradient id="heroSky" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#ECFDF5"/>
        <stop offset="100%" stop-color="#FEF3C7"/>
      </linearGradient>
    </defs>
    <rect width="520" height="380" rx="24" fill="url(#heroSky)"/>
    <!-- Sun -->
    <circle cx="430" cy="72" r="36" fill="#FDE68A"/>
    <circle cx="430" cy="72" r="24" fill="#FBBF24" opacity="0.85"/>
    <!-- Rolling Bihar Green Fields -->
    <path d="M0 245 Q130 205 260 238 T520 220 L520 380 L0 380 Z" fill="#86EFAC"/>
    <path d="M0 278 Q160 248 330 276 T520 262 L520 380 L0 380 Z" fill="#22C55E" opacity="0.45"/>
    <path d="M0 315 Q180 295 360 322 T520 310 L520 380 L0 380 Z" fill="#15803D" opacity="0.35"/>

    <!-- Village Cluster Network Nodes -->
    <line x1="110" y1="115" x2="260" y2="85" stroke="#16A34A" stroke-width="2.5" stroke-dasharray="6 5"/>
    <line x1="260" y1="85" x2="395" y2="140" stroke="#16A34A" stroke-width="2.5" stroke-dasharray="6 5"/>
    <line x1="110" y1="115" x2="395" y2="140" stroke="#16A34A" stroke-width="2" stroke-dasharray="6 5" opacity="0.5"/>

    <!-- Node 1: Farmer Ramesh -->
    <g transform="translate(62,74)">
      <rect width="98" height="44" rx="12" fill="#FFFFFF" stroke="#16A34A" stroke-width="2"/>
      <circle cx="22" cy="22" r="10" fill="#DCFCE7"/>
      <circle cx="22" cy="20" r="4" fill="#15803D"/>
      <text x="38" y="20" font-size="10" font-weight="700" fill="#14532D">Ramesh</text>
      <text x="38" y="33" font-size="9" fill="#4B5563">1 Acre • Bihta</text>
    </g>

    <!-- Node 2: AI Cluster Hub -->
    <g transform="translate(198,38)">
      <rect width="126" height="48" rx="14" fill="#14532D"/>
      <circle cx="24" cy="24" r="11" fill="#FBBF24"/>
      <path d="M24 17l1.8 4.6 4.6 1.8-4.6 1.8L24 30l-1.8-4.8-4.6-1.8 4.6-1.8z" fill="#14532D"/>
      <text x="42" y="21" font-size="10" font-weight="700" fill="#FFFFFF">AI Cluster</text>
      <text x="42" y="35" font-size="9" fill="#A7F3D0">Save 15% Cost</text>
    </g>

    <!-- Node 3: Farmer Sita + Mohan -->
    <g transform="translate(344,104)">
      <rect width="128" height="44" rx="12" fill="#FFFFFF" stroke="#16A34A" stroke-width="2"/>
      <circle cx="22" cy="22" r="10" fill="#FEF3C7"/>
      <circle cx="22" cy="20" r="4" fill="#D97706"/>
      <text x="38" y="20" font-size="10" font-weight="700" fill="#14532D">Sita &amp; Mohan</text>
      <text x="38" y="33" font-size="9" fill="#4B5563">2 Acres • Same Date</text>
    </g>

    <!-- Main Tractor + Seed Drill on Field -->
    <g transform="translate(125,176)">
      <!-- Attached Seed Drill -->
      <rect x="0" y="64" width="68" height="24" rx="4" fill="#15803D"/>
      <circle cx="14" cy="94" r="11" fill="#1F2937"/>
      <circle cx="14" cy="94" r="5" fill="#FBBF24"/>
      <line x1="68" y1="80" x2="92" y2="80" stroke="#374151" stroke-width="5"/>
      <!-- Tractor -->
      <rect x="115" y="36" width="84" height="46" rx="8" fill="#16A34A"/>
      <rect x="92" y="10" width="52" height="52" rx="6" fill="#15803D"/>
      <rect x="100" y="18" width="34" height="24" rx="4" fill="#E0F2FE"/>
      <rect x="182" y="14" width="8" height="24" rx="3" fill="#374151"/>
      <circle cx="114" cy="86" r="28" fill="#1F2937"/>
      <circle cx="114" cy="86" r="13" fill="#FBBF24"/>
      <circle cx="196" cy="95" r="16" fill="#1F2937"/>
      <circle cx="196" cy="95" r="7" fill="#FBBF24"/>
    </g>

    <!-- Bottom Pill -->
    <g transform="translate(115,326)">
      <rect width="290" height="34" rx="17" fill="#FFFFFF" opacity="0.95"/>
      <circle cx="22" cy="17" r="6" fill="#16A34A"/>
      <text x="36" y="21" font-size="11" font-weight="700" fill="#14532D">1 Shared Dispatch • 3 Acres • Bihta</text>
    </g>
  </svg>`;
}

  KS.illustrations = {
    ICONS,
    getEquipmentIllustration,
    getHeroIllustration
  };
})(window.KrishiSetu);
