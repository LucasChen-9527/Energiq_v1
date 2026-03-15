/* ============================================================
   energiq – Interactive Prototype App Logic
   Technologies: Vanilla JS + Leaflet.js
   Mock Data + Simulated APIs
============================================================ */

'use strict';

// ============================================================
// MOCK DATA
// ============================================================
const MOCK_STATIONS = [
  { id:1, name:'Central Station Hub', area:'Central', district:'HK Island', lat:22.2813, lng:114.1574, type:'fast', operator:'energiq x Tesla', piles:6, free:4, price_peak:3.2, price_off:2.1, rating:4.7, reviews:128, wait:5, amenities:['parking','wifi','restroom'], connectors:['CCS','CHAdeMO','Type 2'], power:'150kW DC' },
  { id:2, name:'Admiralty Charge Point', area:'Admiralty', district:'HK Island', lat:22.2786, lng:114.1653, type:'fast', operator:'ChargePoint HK', piles:4, free:1, price_peak:2.8, price_off:1.9, rating:4.2, reviews:87, wait:25, amenities:['wifi'], connectors:['CCS','Type 2'], power:'100kW DC' },
  { id:3, name:'Wan Chai Green Station', area:'Wan Chai', district:'HK Island', lat:22.2789, lng:114.1733, type:'medium', operator:'EV-Link', piles:8, free:0, price_peak:2.2, price_off:1.5, rating:3.9, reviews:54, wait:40, amenities:['parking','restroom','cafe'], connectors:['Type 2','AC'], power:'22kW AC' },
  { id:4, name:'Causeway Bay Mega Hub', area:'Causeway Bay', district:'HK Island', lat:22.2801, lng:114.1837, type:'fast', operator:'BYD Charge', piles:10, free:7, price_peak:3.0, price_off:2.0, rating:4.5, reviews:213, wait:0, amenities:['parking','wifi','restroom','cafe'], connectors:['CCS','CHAdeMO','GB/T'], power:'120kW DC' },
  { id:5, name:'North Point Depot', area:'North Point', district:'HK Island', lat:22.2912, lng:114.1929, type:'medium', operator:'HKEV Co.', piles:5, free:3, price_peak:2.0, price_off:1.4, rating:4.1, reviews:41, wait:10, amenities:['parking'], connectors:['Type 2'], power:'22kW AC' },
  { id:6, name:'Mong Kok Speed Charge', area:'Mong Kok', district:'Kowloon', lat:22.3193, lng:114.1694, type:'fast', operator:'energiq x Tesla', piles:6, free:2, price_peak:3.5, price_off:2.3, rating:4.6, reviews:176, wait:15, amenities:['wifi','restroom'], connectors:['CCS','Type 2'], power:'150kW DC' },
  { id:7, name:'Tsim Sha Tsui Harbour', area:'Tsim Sha Tsui', district:'Kowloon', lat:22.2988, lng:114.1722, type:'fast', operator:'ChargePoint HK', piles:8, free:5, price_peak:3.2, price_off:2.1, rating:4.8, reviews:302, wait:0, amenities:['parking','wifi','restroom','cafe'], connectors:['CCS','CHAdeMO','Type 2'], power:'150kW DC' },
  { id:8, name:'Yau Ma Tei Express', area:'Yau Ma Tei', district:'Kowloon', lat:22.3105, lng:114.1706, type:'medium', operator:'EV-Link', piles:4, free:0, price_peak:2.4, price_off:1.6, rating:3.7, reviews:33, wait:45, amenities:['parking'], connectors:['Type 2','AC'], power:'22kW AC' },
  { id:9, name:'Kowloon Tong Tech Hub', area:'Kowloon Tong', district:'Kowloon', lat:22.3367, lng:114.1742, type:'fast', operator:'energiq Premium', piles:12, free:9, price_peak:3.0, price_off:2.0, rating:4.9, reviews:421, wait:0, amenities:['parking','wifi','restroom','cafe'], connectors:['CCS','CHAdeMO','Type 2','GB/T'], power:'250kW DC' },
  { id:10, name:'Wong Tai Sin Station', area:'Wong Tai Sin', district:'Kowloon', lat:22.3419, lng:114.1939, type:'medium', operator:'HKEV Co.', piles:6, free:4, price_peak:2.1, price_off:1.5, rating:4.0, reviews:67, wait:5, amenities:['parking','wifi'], connectors:['Type 2'], power:'22kW AC' },
  { id:11, name:'Sha Tin Megacharge', area:'Sha Tin', district:'New Territories', lat:22.3832, lng:114.1883, type:'fast', operator:'BYD Charge', piles:16, free:12, price_peak:2.9, price_off:1.9, rating:4.6, reviews:189, wait:0, amenities:['parking','wifi','restroom','cafe'], connectors:['CCS','CHAdeMO','GB/T'], power:'120kW DC' },
  { id:12, name:'Tuen Mun Valley Hub', area:'Tuen Mun', district:'New Territories', lat:22.3934, lng:113.9766, type:'fast', operator:'ChargePoint HK', piles:8, free:6, price_peak:2.7, price_off:1.8, rating:4.3, reviews:95, wait:5, amenities:['parking','wifi'], connectors:['CCS','Type 2'], power:'100kW DC' },
  { id:13, name:'Tai Po Innovation Charge', area:'Tai Po', district:'New Territories', lat:22.4508, lng:114.1621, type:'medium', operator:'EV-Link', piles:6, free:3, price_peak:2.0, price_off:1.3, rating:4.1, reviews:44, wait:12, amenities:['parking','restroom'], connectors:['Type 2','AC'], power:'22kW AC' },
  { id:14, name:'Tseung Kwan O New Town', area:'Tseung Kwan O', district:'New Territories', lat:22.3078, lng:114.2576, type:'fast', operator:'energiq x Tesla', piles:10, free:7, price_peak:3.1, price_off:2.0, rating:4.7, reviews:158, wait:0, amenities:['parking','wifi','restroom'], connectors:['CCS','CHAdeMO','Type 2'], power:'150kW DC' },
  { id:15, name:'Sai Kung Eco Charge', area:'Sai Kung', district:'New Territories', lat:22.3817, lng:114.2727, type:'slow', operator:'GreenCharge', piles:4, free:3, price_peak:1.8, price_off:1.2, rating:4.4, reviews:28, wait:0, amenities:['parking','wifi','cafe'], connectors:['Type 2','AC'], power:'7kW AC' },
  { id:16, name:'Aberdeen Marina Hub', area:'Aberdeen', district:'HK Island', lat:22.2482, lng:114.1549, type:'medium', operator:'HKEV Co.', piles:5, free:2, price_peak:2.3, price_off:1.5, rating:4.0, reviews:39, wait:15, amenities:['parking'], connectors:['Type 2'], power:'22kW AC' },
  { id:17, name:'Kennedy Town Fast', area:'Kennedy Town', district:'HK Island', lat:22.2816, lng:114.1274, type:'fast', operator:'energiq Premium', piles:4, free:4, price_peak:3.3, price_off:2.2, rating:4.8, reviews:61, wait:0, amenities:['wifi','restroom'], connectors:['CCS','Type 2'], power:'150kW DC' },
  { id:18, name:'Kwun Tong Industrial', area:'Kwun Tong', district:'Kowloon', lat:22.3114, lng:114.2257, type:'fast', operator:'BYD Charge', piles:8, free:3, price_peak:2.8, price_off:1.9, rating:4.1, reviews:73, wait:20, amenities:['parking'], connectors:['CCS','GB/T'], power:'120kW DC' },
  { id:19, name:'Lantau Discovery Bay', area:'Lantau', district:'Outlying Islands', lat:22.2958, lng:113.9733, type:'slow', operator:'GreenCharge', piles:6, free:5, price_peak:2.0, price_off:1.4, rating:4.5, reviews:52, wait:0, amenities:['parking','wifi','cafe'], connectors:['Type 2','AC'], power:'7kW AC' },
  { id:20, name:'Kwai Chung Logistics Hub', area:'Kwai Chung', district:'New Territories', lat:22.3568, lng:114.1279, type:'fast', operator:'energiq Fleet', piles:20, free:14, price_peak:2.6, price_off:1.7, rating:4.3, reviews:109, wait:0, amenities:['parking','wifi','restroom'], connectors:['CCS','CHAdeMO','GB/T','Type 2'], power:'200kW DC' },
];

const MOCK_REVIEWS = [
  { id:1, name:'Alex C.', initials:'AC', stars:5, text:'Super fast charging! Was done in 35 mins for my Model Y. App predicted 40 mins accurately.', time:'2h ago' },
  { id:2, name:'May L.', initials:'ML', stars:4, text:'Good location near the MTR. Parking a bit tight but the chargers are reliable.', time:'5h ago' },
  { id:3, name:'David K.', initials:'DK', stars:5, text:'Best charging experience in HK. Love the real-time availability on energiq!', time:'1d ago' },
  { id:4, name:'Sarah T.', initials:'ST', stars:3, text:'Two piles were out of order during my visit. Staff was helpful. Hope it gets fixed.', time:'2d ago' },
  { id:5, name:'Tommy W.', initials:'TW', stars:5, text:'Convenient location, fast charge, and the app QR code worked seamlessly. 10/10.', time:'3d ago' },
  { id:6, name:'Jennifer H.', initials:'JH', stars:4, text:'Love the off-peak pricing. Charged overnight for only $28. Great value!', time:'4d ago' },
];

const MOCK_BOOKINGS = [
  { id:'BK-20240315-001', station:'Kowloon Tong Tech Hub', pile:'Pile 3 (250kW DC)', date:'16 Mar 2026', time:'10:00 – 11:00', status:'upcoming', cost:'$42.50', payment:'Octopus', energy:'18 kWh' },
  { id:'BK-20240315-002', station:'Causeway Bay Mega Hub', pile:'Pile 7 (120kW DC)', date:'15 Mar 2026', time:'14:30 – 15:30', status:'active', cost:'$31.20', payment:'Alipay HK', energy:'14 kWh' },
  { id:'BK-20240314-003', station:'Tsim Sha Tsui Harbour', pile:'Pile 1 (150kW DC)', date:'14 Mar 2026', time:'09:00 – 10:00', status:'past', cost:'$38.40', payment:'Visa ****4521', energy:'16 kWh' },
  { id:'BK-20240313-004', station:'Sha Tin Megacharge', pile:'Pile 12 (120kW DC)', date:'13 Mar 2026', time:'20:00 – 21:00', status:'past', cost:'$22.80', payment:'Octopus', energy:'12 kWh' },
];

const MOCK_NOTIFICATIONS = [
  { id:1, type:'charge', icon:'⚡', title:'Charging Complete!', msg:'Your EV at Kowloon Tong Tech Hub is 100% charged. Booking ends in 15 mins.', time:'Just now', unread:true, bg:'rgba(40,167,69,0.15)' },
  { id:2, type:'promo', icon:'🎁', title:'Weekend Promo', msg:'Get 20% off peak charges this weekend at all energiq Premium stations.', time:'2h ago', unread:true, bg:'rgba(255,193,7,0.1)' },
  { id:3, type:'queue', icon:'🔔', title:'Slot Available', msg:'A fast charger just opened at Causeway Bay Mega Hub near you.', time:'4h ago', unread:false, bg:'rgba(0,123,255,0.1)' },
  { id:4, type:'booking', icon:'📅', title:'Booking Reminder', msg:'Your charging session at Kowloon Tong tomorrow at 10:00 AM starts in 18 hours.', time:'6h ago', unread:false, bg:'rgba(0,123,255,0.05)' },
  { id:5, type:'community', icon:'👥', title:'New Review', msg:'Alex C. rated your favourite station Central Station Hub 5 stars: "Perfect as always!"', time:'1d ago', unread:false, bg:'transparent' },
  { id:6, type:'system', icon:'🔧', title:'Maintenance Notice', msg:'Wan Chai Green Station will undergo maintenance 18–19 Mar 2026. Plan alternate routes.', time:'2d ago', unread:false, bg:'transparent' },
];

const RECENT_SEARCHES = ['Fast charger near Central', 'Sha Tin DC charging', 'Tesla compatible Kowloon', 'Off-peak overnight charge'];

// ============================================================
// STATE
// ============================================================
const state = {
  currentScreen: 'screenHome',
  activeFilters: { type:'all', status:'all', maxPrice:5, amenities:[] },
  batteryPct: 65,
  filterOpen: false,
  selectedStation: null,
  bookingStep: 1,
  bookingData: { station:null, time:null, pile:null, payment:'octopus' },
  bookingTab: 'upcoming',
  demoMode: { peakHours: false, lowBattery: false, busyMode: false },
  fleetMode: false,
  map: null,
  markers: [],
  tickerInterval: null,
  simulatedUpdates: [],
};

// ============================================================
// UTILITIES
// ============================================================
function showToast(msg, duration=2500) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._to);
  t._to = setTimeout(() => t.classList.remove('show'), duration);
}

function openModal(id) {
  document.getElementById(id).classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

function getStatusColor(station) {
  if (station.free === 0) return 'full';
  if (station.free / station.piles < 0.5) return 'partial';
  return 'available';
}

function getStatusLabel(station) {
  const s = getStatusColor(station);
  if (s === 'full') return 'Full';
  if (s === 'partial') return 'Partial';
  return 'Available';
}

function getAvailClass(station) {
  const s = getStatusColor(station);
  if (s === 'full') return 'avail-red';
  if (s === 'partial') return 'avail-yellow';
  return 'avail-green';
}

function getTagClass(station) {
  const s = getStatusColor(station);
  if (s === 'full') return 'red';
  if (s === 'partial') return 'yellow';
  return 'green';
}

function isPeak() {
  const h = new Date().getHours();
  return state.demoMode.peakHours || (h >= 8 && h < 20);
}

function stars(n) {
  return '★'.repeat(Math.floor(n)) + (n % 1 >= 0.5 ? '½' : '') + '☆'.repeat(5 - Math.ceil(n));
}

function randomBetween(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }

function updateTime() {
  const now = new Date();
  const h = now.getHours().toString().padStart(2, '0');
  const m = now.getMinutes().toString().padStart(2, '0');
  const el = document.getElementById('statusTime');
  if (el) el.textContent = `${h}:${m}`;
}

// ============================================================
// NAVIGATION
// ============================================================
function navigateTo(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById(screenId).classList.add('active');
  document.querySelector(`.nav-item[data-screen="${screenId}"]`).classList.add('active');
  state.currentScreen = screenId;

  if (screenId === 'screenSearch') renderSearchScreen();
  if (screenId === 'screenBookings') renderBookingScreen();
  if (screenId === 'screenProfile') renderProfileScreen();
  if (screenId === 'screenHome' && state.map) {
    setTimeout(() => state.map.invalidateSize(), 100);
  }
}

// ============================================================
// MAP
// ============================================================
function initMap() {
  const map = L.map('mapContainer', {
    center: [22.3193, 114.1694],
    zoom: 12,
    zoomControl: false,
    attributionControl: false,
  });

  // Dark CartoDB tiles
  L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
    attribution: '© OpenStreetMap contributors © CARTO',
    maxZoom: 19,
    subdomains: 'abcd',
  }).addTo(map);

  // Attribution small
  L.control.attribution({ position: 'bottomleft', prefix: false }).addTo(map);
  map.attributionControl.setPrefix('');

  state.map = map;
  renderMarkers();
  startLiveTicker();
  startSimulatedUpdates();
}

function renderMarkers() {
  // Clear existing
  state.markers.forEach(m => m.remove());
  state.markers = [];

  const filtered = getFilteredStations();

  filtered.forEach(station => {
    const statusClass = getStatusColor(station);
    const icon = L.divIcon({
      className: '',
      html: `
        <div class="station-marker marker-${statusClass}" onclick="openStationModal(${station.id})">
          <div class="marker-pulse"></div>
          ${station.type === 'fast' ? '⚡' : station.type === 'medium' ? '🔋' : '🐢'}
        </div>`,
      iconSize: [28, 28],
      iconAnchor: [14, 14],
    });

    const currentPrice = isPeak() ? station.price_peak : station.price_off;
    const marker = L.marker([station.lat, station.lng], { icon })
      .bindPopup(`
        <div class="popup-inner">
          <div class="popup-name">${station.name}</div>
          <div class="popup-avail">${station.free}/${station.piles} piles free · $${currentPrice}/kWh</div>
          <button class="popup-btn" onclick="openStationModal(${station.id}); state.map.closePopup();">View Details & Book</button>
        </div>
      `, { closeButton: false, autoPan: false })
      .addTo(state.map);

    state.markers.push(marker);
  });
}

function getFilteredStations() {
  return MOCK_STATIONS.filter(s => {
    if (state.activeFilters.type !== 'all' && s.type !== state.activeFilters.type) return false;
    const statusVal = getStatusColor(s);
    if (state.activeFilters.status !== 'all') {
      if (state.activeFilters.status === 'available' && statusVal !== 'available') return false;
      if (state.activeFilters.status === 'partial' && statusVal !== 'partial') return false;
      if (state.activeFilters.status === 'full' && statusVal !== 'full') return false;
    }
    const price = isPeak() ? s.price_peak : s.price_off;
    if (price > state.activeFilters.maxPrice) return false;
    if (state.activeFilters.amenities.length > 0) {
      for (const a of state.activeFilters.amenities) {
        if (!s.amenities.includes(a)) return false;
      }
    }
    return true;
  });
}

function startLiveTicker() {
  const tickers = [
    'Live: 34 stations updated · 12 new slots opened',
    '⚡ Kowloon Tong Tech Hub: 9/12 piles now free',
    '🔄 Causeway Bay: 2 fast chargers back online',
    '📊 Off-peak rates active at 3 stations near you',
    '🤖 AI: Best charging window is 2PM–4PM today',
    '🚕 Fleet priority lanes available at Kwai Chung',
  ];
  let idx = 0;
  state.tickerInterval = setInterval(() => {
    idx = (idx + 1) % tickers.length;
    const el = document.getElementById('tickerText');
    if (el) el.textContent = tickers[idx];
  }, 4000);
}

function startSimulatedUpdates() {
  setInterval(() => {
    const station = MOCK_STATIONS[randomBetween(0, MOCK_STATIONS.length - 1)];
    const delta = randomBetween(-2, 2);
    station.free = Math.max(0, Math.min(station.piles, station.free + delta));
    renderMarkers();
  }, 8000);
}

// ============================================================
// STATION MODAL
// ============================================================
function openStationModal(stationId) {
  const s = MOCK_STATIONS.find(x => x.id === stationId);
  if (!s) return;
  state.selectedStation = s;
  renderStationModal(s);
  openModal('stationModal');
}

function renderStationModal(s) {
  const peak = isPeak();
  const price = peak ? s.price_peak : s.price_off;
  const statusLabel = getStatusLabel(s);
  const statusClass = getStatusColor(s);
  const batteryPct = state.demoMode.lowBattery ? 15 : state.batteryPct;
  const energyNeeded = ((100 - batteryPct) / 100) * 70; // assume 70kWh battery
  const chargePowerKW = s.type === 'fast' ? 150 : s.type === 'medium' ? 22 : 7;
  const chargeTimeMin = Math.round((energyNeeded / chargePowerKW) * 60);
  const estCost = (energyNeeded * price).toFixed(1);

  // Pile mock data
  const piles = [];
  for (let i = 1; i <= s.piles; i++) {
    const isFree = i <= s.free;
    const isBooked = !isFree && i === s.free + 1;
    piles.push({
      num: i,
      free: isFree,
      booked: isBooked,
      power: i <= s.free + 1 ? s.power : (s.type === 'fast' ? '150kW DC' : s.type === 'medium' ? '22kW AC' : '7kW AC'),
      connector: s.connectors[i % s.connectors.length],
    });
  }

  // Pricing bars (24h)
  const priceBars = Array.from({length: 24}, (_, h) => {
    const isPeakH = h >= 8 && h < 20;
    const p = isPeakH ? s.price_peak : s.price_off;
    const heightPct = ((p - 1) / (4 - 1)) * 100;
    return { h, p, peak: isPeakH, height: Math.max(10, heightPct) };
  });
  const currentHour = new Date().getHours();

  // Rating bars
  const ratingDist = [85, 10, 3, 1, 1]; // 5,4,3,2,1 star %

  document.getElementById('stationModalContent').innerHTML = `
    <div class="modal-header">
      <div>
        <div class="modal-station-name">${s.name}</div>
        <div class="modal-station-op">
          <span class="tag ${getTagClass(s)}">${statusLabel}</span>
          &nbsp;${s.operator} · ${s.area}
          &nbsp;·&nbsp;${s.free}/${s.piles} free
        </div>
      </div>
      <button class="modal-close" onclick="closeModal('stationModal')">✕</button>
    </div>

    <!-- AI Insight -->
    <div class="modal-section">
      <div class="ai-insight">
        <div class="ai-icon">🤖</div>
        <div>
          <div class="ai-label">AI Prediction</div>
          <div class="ai-text">
            ${s.wait > 0 ? `⏱ Estimated wait: <strong>${s.wait} mins</strong> · ` : '✅ No wait expected · '}
            🔋 Charge to 100% in <strong>~${chargeTimeMin} mins</strong> (est. cost <strong>$${estCost}</strong>)<br>
            📈 Best time to visit: <strong>${s.wait > 10 ? '2:00 PM (low queue)' : 'Now is a good time!'}</strong>
          </div>
        </div>
      </div>
    </div>

    <!-- Piles -->
    <div class="modal-section">
      <div class="modal-section-title">Charging Piles (${s.free}/${s.piles} available)</div>
      <div class="pile-list">
        ${piles.slice(0, 6).map(p => `
          <div class="pile-item">
            <div>
              <div class="pile-name">Pile ${p.num}</div>
              <div class="pile-spec">${p.power} · ${p.connector}</div>
            </div>
            <div class="pile-status ${p.free ? 'pile-free' : p.booked ? 'pile-soon' : 'pile-occupied'}">
              ${p.free ? '● Free' : p.booked ? '◐ Soon' : '● Occupied'}
            </div>
          </div>
        `).join('')}
        ${s.piles > 6 ? `<div class="text-sm text-center" style="padding:4px">+${s.piles - 6} more piles</div>` : ''}
      </div>
    </div>

    <!-- Pricing -->
    <div class="modal-section">
      <div class="modal-section-title">Pricing (24h Overview)</div>
      <div class="flex-row" style="margin-bottom:6px">
        <div>
          <div class="price-current">$${price}/kWh</div>
          <div class="price-subtext">${peak ? '🔴 Peak rate (8AM–8PM)' : '🟢 Off-peak rate'}</div>
        </div>
        <div style="margin-left:12px;font-size:11px;color:rgba(255,255,255,0.4);line-height:1.7">
          Peak: <span style="color:#e74c3c">$${s.price_peak}</span>/kWh<br>
          Off-peak: <span style="color:#28A745">$${s.price_off}</span>/kWh
        </div>
      </div>
      <div class="pricing-bars">
        ${priceBars.map((b, i) => `
          <div class="price-bar ${b.peak ? 'peak' : 'offpeak'}"
               style="height:${b.height}%;${i === currentHour ? 'outline:2px solid #00BFFF;' : ''}"
               data-price="$${b.p} (${b.h}:00)"
               title="${b.h}:00 – $${b.p}/kWh">
          </div>
        `).join('')}
      </div>
      <div class="price-timeline">
        <span>12AM</span><span>6AM</span><span>12PM</span><span>6PM</span><span>11PM</span>
      </div>
    </div>

    <!-- Connectors & Specs -->
    <div class="modal-section">
      <div class="modal-section-title">Specifications</div>
      <div style="display:flex;gap:6px;flex-wrap:wrap">
        ${s.connectors.map(c => `<span class="tag">${c}</span>`).join('')}
        <span class="tag green">${s.power}</span>
        ${s.amenities.map(a => `<span class="tag" style="background:rgba(255,255,255,0.06);color:rgba(255,255,255,0.5);border-color:rgba(255,255,255,0.1)">${a === 'parking' ? '🅿' : a === 'wifi' ? '📶' : a === 'restroom' ? '🚻' : '☕'} ${a}</span>`).join('')}
      </div>
    </div>

    <!-- Reviews -->
    <div class="modal-section">
      <div class="modal-section-title">Customer Feedback</div>
      <div class="rating-summary">
        <div>
          <div class="rating-big">${s.rating}</div>
          <div class="rating-stars-big">${'★'.repeat(Math.round(s.rating))}</div>
          <div class="rating-count">${s.reviews} reviews</div>
        </div>
        <div class="rating-bars">
          ${ratingDist.map((pct, i) => `
            <div class="rating-bar-row">
              <span>${5 - i}</span>
              <div class="rating-bar-fill"><div class="rating-bar-inner" style="width:${pct}%"></div></div>
              <span>${pct}%</span>
            </div>
          `).join('')}
        </div>
      </div>
      ${MOCK_REVIEWS.slice(0, 3).map(r => `
        <div class="review-item">
          <div class="review-avatar">${r.initials}</div>
          <div class="review-body">
            <div class="review-header">
              <span class="review-name">${r.name}</span>
              <span class="review-time">${r.time}</span>
            </div>
            <div class="review-stars">${'★'.repeat(r.stars)}</div>
            <div class="review-text">${r.text}</div>
          </div>
        </div>
      `).join('')}
    </div>

    <!-- Actions -->
    <div class="modal-actions">
      <button class="btn-outline" onclick="navigateTo('screenHome');closeModal('stationModal');showToast('Opening navigation…')">🗺 Navigate</button>
      <button class="btn-primary" onclick="openBookingModal(${s.id})">📅 Book Now</button>
    </div>
    <div style="height:12px"></div>
  `;
}

// ============================================================
// BOOKING FLOW
// ============================================================
function openBookingModal(stationId) {
  const s = MOCK_STATIONS.find(x => x.id === stationId);
  if (!s) return;
  state.bookingData = { station: s, time: null, pile: null, payment: 'octopus' };
  state.bookingStep = 1;
  closeModal('stationModal');
  renderBookingStep();
  openModal('bookingModal');
}

function renderBookingStep() {
  const { bookingData, bookingStep } = state;
  const s = bookingData.station;

  const stepContent = document.getElementById('bookingModalContent');

  if (bookingStep === 1) {
    // Time Selection
    const times = [];
    const now = new Date();
    const baseHour = now.getHours() + 1;
    for (let i = 0; i < 9; i++) {
      const h = (baseHour + i) % 24;
      const isUnavailable = (h >= 12 && h <= 13) || h === 17;
      times.push({ label: `${h.toString().padStart(2,'0')}:00`, available: !isUnavailable, hour: h });
    }

    stepContent.innerHTML = `
      <div class="booking-step">
        <button class="modal-close" style="float:right;margin-bottom:8px" onclick="closeModal('bookingModal')">✕</button>
        <div class="booking-step-title">📅 Select Time Slot</div>
        <div class="booking-step-sub">${s.name}</div>
        <div class="step-indicator">
          <div class="step-dot active"></div><div class="step-dot"></div><div class="step-dot"></div><div class="step-dot"></div>
        </div>
        <div class="modal-section-title">Available slots (1h session)</div>
        <div class="time-grid">
          ${times.map(t => `
            <div class="time-slot ${!t.available ? 'unavailable' : ''}" onclick="selectTime('${t.label}', this)">
              <div class="time-slot-time">${t.label}</div>
              <div class="time-slot-avail">${t.available ? (t.hour >= 8 && t.hour < 20 ? '🔴 Peak' : '🟢 Off-peak') : '❌ Full'}</div>
            </div>
          `).join('')}
        </div>
        <button class="btn-primary" style="width:100%;margin-top:4px" onclick="bookingNext()" id="timeNextBtn" disabled>Next: Select Pile →</button>
      </div>
    `;
  } else if (bookingStep === 2) {
    // Pile Selection
    const freePiles = [];
    for (let i = 1; i <= s.piles; i++) {
      if (i <= s.free) {
        freePiles.push({ num: i, power: s.power, connector: s.connectors[i % s.connectors.length] });
      }
    }

    stepContent.innerHTML = `
      <div class="booking-step">
        <button class="modal-close" style="float:right;margin-bottom:8px" onclick="closeModal('bookingModal')">✕</button>
        <div class="booking-step-title">⚡ Select Pile</div>
        <div class="booking-step-sub">${s.name} · ${bookingData.time}</div>
        <div class="step-indicator">
          <div class="step-dot done"></div><div class="step-dot active"></div><div class="step-dot"></div><div class="step-dot"></div>
        </div>
        <div class="pile-select-list">
          ${freePiles.slice(0, 6).map(p => `
            <div class="pile-select-item" onclick="selectPile('Pile ${p.num}', this)">
              <div>
                <div style="font-size:13px;font-weight:700;color:#e0e8ff">Pile ${p.num}</div>
                <div style="font-size:11px;color:rgba(255,255,255,0.4)">${p.power} · ${p.connector}</div>
              </div>
              <div class="pile-status pile-free">● Free</div>
            </div>
          `).join('')}
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn-outline" onclick="state.bookingStep=1;renderBookingStep()">← Back</button>
          <button class="btn-primary" onclick="bookingNext()" id="pileNextBtn" disabled>Next: Payment →</button>
        </div>
      </div>
    `;
  } else if (bookingStep === 3) {
    // Payment
    const peak = isPeak();
    const price = peak ? s.price_peak : s.price_off;
    const energyEst = s.type === 'fast' ? 25 : s.type === 'medium' ? 20 : 7;
    const subtotal = (energyEst * price).toFixed(2);
    const fee = (parseFloat(subtotal) * 0.05).toFixed(2);
    const total = (parseFloat(subtotal) + parseFloat(fee)).toFixed(2);

    stepContent.innerHTML = `
      <div class="booking-step">
        <button class="modal-close" style="float:right;margin-bottom:8px" onclick="closeModal('bookingModal')">✕</button>
        <div class="booking-step-title">💳 Payment</div>
        <div class="booking-step-sub">${s.name} · ${bookingData.time} · ${bookingData.pile}</div>
        <div class="step-indicator">
          <div class="step-dot done"></div><div class="step-dot done"></div><div class="step-dot active"></div><div class="step-dot"></div>
        </div>
        <div class="payment-options">
          <div class="payment-option selected" onclick="selectPayment('octopus', this)">
            <div class="payment-icon">🟠</div>
            <div><div class="payment-name">Octopus</div><div class="payment-sub">Balance: $284.50</div></div>
            <div class="payment-check">✓</div>
          </div>
          <div class="payment-option" onclick="selectPayment('alipay', this)">
            <div class="payment-icon">🔵</div>
            <div><div class="payment-name">Alipay HK</div><div class="payment-sub">Linked account</div></div>
            <div class="payment-check">✓</div>
          </div>
          <div class="payment-option" onclick="selectPayment('visa', this)">
            <div class="payment-icon">💳</div>
            <div><div class="payment-name">Visa ****4521</div><div class="payment-sub">Expires 12/27</div></div>
            <div class="payment-check">✓</div>
          </div>
          <div class="payment-option" onclick="selectPayment('wechat', this)">
            <div class="payment-icon">💚</div>
            <div><div class="payment-name">WeChat Pay</div><div class="payment-sub">Link account</div></div>
            <div class="payment-check">✓</div>
          </div>
        </div>
        <div class="summary-box">
          <div class="summary-row"><span>Charging (~${energyEst} kWh est.)</span><span>$${subtotal}</span></div>
          <div class="summary-row"><span>Platform fee (5%)</span><span>$${fee}</span></div>
          <div class="summary-row total"><span>Total</span><span style="color:#00BFFF">$${total}</span></div>
        </div>
        <div style="font-size:10px;color:rgba(255,255,255,0.3);margin-bottom:12px;text-align:center">
          Final amount billed by actual kWh consumed · Covered by PDPO privacy standards
        </div>
        <div style="display:flex;gap:8px">
          <button class="btn-outline" onclick="state.bookingStep=2;renderBookingStep()">← Back</button>
          <button class="btn-primary" onclick="confirmBooking()">Confirm & Pay $${total}</button>
        </div>
      </div>
    `;
  } else if (bookingStep === 4) {
    // Confirmation
    const bookingId = 'BK-' + Date.now().toString().slice(-8);
    const qrPattern = generateQRPattern();

    stepContent.innerHTML = `
      <div class="booking-step text-center">
        <button class="modal-close" style="float:right;margin-bottom:8px" onclick="closeModal('bookingModal')">✕</button>
        <div class="success-check">✅</div>
        <div class="success-title">Booking Confirmed!</div>
        <div class="success-sub" style="margin-bottom:16px">Your slot is reserved. Tap QR code at the station.</div>
        <div class="qr-section">
          <div class="qr-label">Scan at charger</div>
          <div class="qr-code">
            <div class="qr-grid">${qrPattern}</div>
          </div>
          <div class="qr-id">${bookingId}</div>
        </div>
        <div class="summary-box" style="text-align:left;margin-top:12px">
          <div class="summary-row"><span>Station</span><span style="color:#e0e8ff">${s.name}</span></div>
          <div class="summary-row"><span>Pile</span><span style="color:#e0e8ff">${bookingData.pile}</span></div>
          <div class="summary-row"><span>Time</span><span style="color:#e0e8ff">${bookingData.time}</span></div>
          <div class="summary-row"><span>Payment</span><span style="color:#e0e8ff">${bookingData.payment}</span></div>
        </div>
        <div style="display:flex;gap:8px;margin-top:12px">
          <button class="btn-outline" onclick="closeModal('bookingModal');showToast('📅 Added to calendar')">📆 Add to Calendar</button>
          <button class="btn-primary" onclick="closeModal('bookingModal');navigateTo('screenBookings')">View Bookings</button>
        </div>
        <button class="btn-danger" style="width:100%;margin-top:10px" onclick="closeModal('bookingModal');showToast('Booking cancelled')">Cancel Booking</button>
      </div>
    `;
    // Add new booking to mock data
    MOCK_BOOKINGS.unshift({
      id: bookingId,
      station: s.name,
      pile: bookingData.pile + ` (${s.power})`,
      date: 'Today',
      time: bookingData.time + ' – ' + (parseInt(bookingData.time) + 1).toString().padStart(2,'0') + ':00',
      status: 'upcoming',
      cost: 'TBD',
      payment: bookingData.payment === 'octopus' ? 'Octopus' : bookingData.payment === 'alipay' ? 'Alipay HK' : bookingData.payment === 'visa' ? 'Visa ****4521' : 'WeChat Pay',
      energy: 'TBD',
    });
    document.getElementById('bookingBadge').textContent = MOCK_BOOKINGS.filter(b => b.status === 'upcoming').length;
  }
}

function selectTime(label, el) {
  document.querySelectorAll('.time-slot.selected').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
  state.bookingData.time = label;
  document.getElementById('timeNextBtn').disabled = false;
}

function selectPile(label, el) {
  document.querySelectorAll('.pile-select-item.selected').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
  state.bookingData.pile = label;
  document.getElementById('pileNextBtn').disabled = false;
}

function selectPayment(method, el) {
  document.querySelectorAll('.payment-option').forEach(e => e.classList.remove('selected'));
  el.classList.add('selected');
  state.bookingData.payment = method;
}

function bookingNext() {
  state.bookingStep++;
  renderBookingStep();
}

function confirmBooking() {
  const btn = document.querySelector('.booking-step .btn-primary');
  if (btn) { btn.textContent = 'Processing…'; btn.disabled = true; }
  setTimeout(() => {
    state.bookingStep = 4;
    renderBookingStep();
    showToast('🎉 Booking confirmed! Check your bookings.');
  }, 1500);
}

function generateQRPattern() {
  // Generate pseudo-random QR-like pattern
  const cells = [];
  const size = 10;
  const pattern = [
    [1,1,1,1,1,1,1,0,0,0],
    [1,0,0,0,0,0,1,0,1,1],
    [1,0,1,1,1,0,1,0,0,1],
    [1,0,1,1,1,0,1,0,1,0],
    [1,0,0,0,0,0,1,0,0,1],
    [1,1,1,1,1,1,1,0,1,0],
    [0,0,0,0,0,0,0,1,0,1],
    [1,0,1,1,0,0,1,1,1,0],
    [0,1,1,0,1,1,0,1,0,1],
    [1,0,0,1,0,1,0,0,1,1],
  ];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      cells.push(`<div class="qr-cell ${pattern[r][c] ? 'qr-black' : 'qr-white'}"></div>`);
    }
  }
  return cells.join('');
}

// ============================================================
// BOOKING SCREEN
// ============================================================
function renderBookingScreen() {
  const tabsContainer = document.getElementById('bookingList');
  const activeTab = state.bookingTab;
  const filtered = MOCK_BOOKINGS.filter(b => b.status === activeTab);

  if (filtered.length === 0) {
    tabsContainer.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">📅</div>
        No ${activeTab} bookings.<br>
        ${activeTab === 'upcoming' ? 'Book a charging slot from the Map or Search tab.' : 'Your completed sessions will appear here.'}
      </div>
    `;
    return;
  }

  tabsContainer.innerHTML = filtered.map(b => `
    <div class="booking-card">
      <div class="booking-card-top">
        <div class="booking-station">${b.station}</div>
        <span class="booking-status-badge status-${b.status}">${b.status === 'active' ? '● Active' : b.status === 'upcoming' ? '⏰ Upcoming' : '✓ Completed'}</span>
      </div>
      <div class="booking-details">
        📅 <span>${b.date}</span> &nbsp; ⏱ <span>${b.time}</span><br>
        ⚡ <span>${b.pile}</span><br>
        💳 <span>${b.payment}</span> &nbsp; 💰 <span>${b.cost}</span>
      </div>
      <div class="booking-actions">
        ${b.status === 'upcoming' ? `
          <button class="btn-outline" onclick="showToast('🗺 Opening navigation…')">🗺 Navigate</button>
          <button class="btn-danger" onclick="showToast('⚠ Cancellation requested')">Cancel</button>
        ` : b.status === 'active' ? `
          <button class="btn-outline" onclick="showToast('📊 Live session details')">View Live</button>
          <button class="btn-primary" onclick="showToast('🔔 Reminder set for 10 mins before')">Extend</button>
        ` : `
          <button class="btn-outline" onclick="showToast('📄 Receipt sent to email')">Receipt</button>
          <button class="btn-primary" onclick="openStationModal(${MOCK_STATIONS[0].id});closeModal('bookingModal')">Rebook</button>
        `}
      </div>
    </div>
  `).join('');
}

// ============================================================
// SEARCH SCREEN
// ============================================================
function renderSearchScreen() {
  // Recent list
  document.getElementById('recentList').innerHTML = RECENT_SEARCHES.map(s => `
    <div class="recent-item" onclick="document.getElementById('mainSearchInput').value='${s}';showToast('Searching: ${s}')">
      <span>🕐</span><span>${s}</span>
    </div>
  `).join('');

  // Nearby stations (sorted by distance mock)
  const nearby = [...MOCK_STATIONS]
    .sort(() => Math.random() - 0.5)
    .slice(0, 8)
    .map(s => renderStationCard(s))
    .join('');

  document.getElementById('nearbyStationList').innerHTML = nearby;
  document.getElementById('nearbyCount').textContent = MOCK_STATIONS.length;

  // Favourites
  const favs = [MOCK_STATIONS[8], MOCK_STATIONS[6], MOCK_STATIONS[3]];
  document.getElementById('favouritesList').innerHTML = favs.map(s => renderStationCard(s)).join('');

  // Search input
  document.getElementById('mainSearchInput').addEventListener('input', debounce(function() {
    const q = this.value.toLowerCase().trim();
    if (!q) { renderSearchScreen(); return; }
    const results = MOCK_STATIONS.filter(s =>
      s.name.toLowerCase().includes(q) ||
      s.area.toLowerCase().includes(q) ||
      s.district.toLowerCase().includes(q) ||
      s.type.toLowerCase().includes(q) ||
      s.operator.toLowerCase().includes(q)
    );
    document.getElementById('nearbyStationList').innerHTML = results.length
      ? results.map(s => renderStationCard(s)).join('')
      : `<div class="empty-state"><div class="empty-icon">🔍</div>No stations found for "${q}"</div>`;
    document.getElementById('nearbyCount').textContent = results.length;
  }, 300));
}

function renderStationCard(s) {
  const statusClass = getStatusColor(s);
  const price = isPeak() ? s.price_peak : s.price_off;
  const dist = (Math.random() * 3 + 0.2).toFixed(1);
  const iconMap = { fast: '⚡', medium: '🔋', slow: '🐢' };
  const iconBg = statusClass === 'available' ? 'rgba(40,167,69,0.15)' : statusClass === 'partial' ? 'rgba(255,193,7,0.12)' : 'rgba(220,53,69,0.12)';

  return `
    <div class="station-card" onclick="openStationModal(${s.id});navigateTo('screenHome')">
      <div class="station-card-icon" style="background:${iconBg}">${iconMap[s.type]}</div>
      <div class="station-card-body">
        <div class="station-card-name">${s.name}</div>
        <div class="station-card-meta">${s.operator} · ${s.area} · ⭐ ${s.rating}</div>
        <div class="station-card-tags">
          <span class="tag ${getTagClass(s)}">${getStatusLabel(s)}</span>
          <span class="tag">${s.type === 'fast' ? '⚡ Fast' : s.type === 'medium' ? '🔋 Medium' : '🐢 Slow'}</span>
          <span class="tag">$${price}/kWh</span>
        </div>
      </div>
      <div class="station-card-right">
        <span class="station-dist">${dist} km</span>
        <span class="station-avail ${getAvailClass(s)}">${s.free}/${s.piles}</span>
      </div>
    </div>
  `;
}

function debounce(fn, delay) {
  let t;
  return function(...args) {
    clearTimeout(t);
    t = setTimeout(() => fn.apply(this, args), delay);
  };
}

// ============================================================
// PROFILE SCREEN
// ============================================================
function renderProfileScreen() {
  const el = document.getElementById('profileContent');
  const loyaltyPct = 72;
  const vehicles = [
    { name: 'Tesla Model Y LR', range: '350 km range', icon: '🚗', charge: '78%' },
    { name: 'BYD Han EV', range: '605 km range', icon: '🚙', charge: '45%' },
  ];

  el.innerHTML = `
    <div class="profile-hero">
      <div class="profile-avatar">JL</div>
      <div>
        <div class="profile-name">James Lau</div>
        <div class="profile-tier">⭐ Gold Member</div>
        <div class="profile-iam">✅ Verified via iAM Smart · james.lau@email.com</div>
      </div>
    </div>

    <!-- Loyalty -->
    <div class="loyalty-bar-wrap">
      <div class="loyalty-header">
        <span class="loyalty-pts">2,840 pts</span>
        <span class="loyalty-next">1,160 pts to Platinum</span>
      </div>
      <div class="loyalty-bar">
        <div class="loyalty-fill" style="width:${loyaltyPct}%"></div>
      </div>
      <div style="display:flex;justify-content:space-between;margin-top:4px">
        <span class="text-sm">Gold (2000 pts)</span>
        <span class="text-sm">Platinum (4000 pts)</span>
      </div>
    </div>

    <!-- Vehicles -->
    <div style="padding:10px 16px 0">
      <div class="section-title">My Vehicles</div>
      ${vehicles.map(v => `
        <div class="vehicle-card">
          <div class="vehicle-icon">${v.icon}</div>
          <div class="vehicle-info">
            <div class="vehicle-name">${v.name}</div>
            <div class="vehicle-range">${v.range} · Battery: <span style="color:#28A745">${v.charge}</span></div>
          </div>
          <span class="vehicle-badge">Active</span>
        </div>
      `).join('')}
      <div class="vehicle-card" style="border-style:dashed;cursor:pointer;opacity:0.5" onclick="showToast('🚗 Add vehicle feature coming soon')">
        <div class="vehicle-icon">➕</div>
        <div class="vehicle-info">
          <div class="vehicle-name">Add New Vehicle</div>
          <div class="vehicle-range">Tap to add your EV</div>
        </div>
      </div>
    </div>

    <!-- Menu -->
    <div class="profile-menu">
      <div class="section-title">Account</div>
      ${[
        { icon:'💳', label:'Payment Methods', sub:'', badge:'' },
        { icon:'📊', label:'Charging History', sub:'', badge:'' },
        { icon:'🎁', label:'Loyalty Rewards', sub:'', badge:'NEW' },
        { icon:'🔔', label:'Notifications', sub:'', badge:'3' },
        { icon:'🏢', label:'Fleet Dashboard (B2B)', sub:'', badge:'' },
        { icon:'🔒', label:'Privacy & Data (PDPO)', sub:'', badge:'' },
        { icon:'❓', label:'Help & Support', sub:'', badge:'' },
        { icon:'⚙️', label:'Settings', sub:'', badge:'' },
      ].map(m => `
        <div class="menu-item" onclick="${m.label === 'Fleet Dashboard (B2B)' ? "openFleetDashboard()" : m.label === 'Notifications' ? "openModal('notifModal');renderNotifications()" : `showToast('Opening ${m.label}…')`}">
          <span class="menu-icon">${m.icon}</span>
          <span class="menu-label">${m.label}</span>
          ${m.badge ? `<span class="menu-badge">${m.badge}</span>` : ''}
          <span class="menu-arrow">›</span>
        </div>
      `).join('')}
    </div>

    <div style="padding:14px 16px">
      <button style="width:100%;padding:10px;background:rgba(220,53,69,0.1);border:1px solid rgba(220,53,69,0.2);color:#DC3545;border-radius:12px;font-size:13px;font-weight:600;cursor:pointer" onclick="showToast('👋 Signed out')">Sign Out</button>
    </div>
    <div style="height:8px"></div>
  `;
}

// ============================================================
// NOTIFICATIONS
// ============================================================
function renderNotifications() {
  document.getElementById('notifModalContent').innerHTML = `
    <div style="padding:12px 16px 8px;border-bottom:1px solid rgba(0,191,255,0.1);display:flex;justify-content:space-between;align-items:center">
      <div style="font-size:16px;font-weight:800;color:#fff">Notifications</div>
      <div style="display:flex;gap:8px;align-items:center">
        <button class="text-btn" style="font-size:11px;padding:4px 10px" onclick="showToast('✓ All marked as read')">Mark all read</button>
        <button class="modal-close" onclick="closeModal('notifModal')">✕</button>
      </div>
    </div>
    ${MOCK_NOTIFICATIONS.map(n => `
      <div class="notif-item ${n.unread ? 'unread' : ''}" style="background:${n.bg}" onclick="showToast('${n.title}')">
        <div class="notif-ico" style="background:${n.bg || 'rgba(255,255,255,0.04)'}">${n.icon}</div>
        <div class="notif-body">
          <div class="notif-title">${n.title}</div>
          <div class="notif-msg">${n.msg}</div>
          <div class="notif-time">${n.time}</div>
        </div>
        ${n.unread ? '<div class="unread-dot"></div>' : ''}
      </div>
    `).join('')}
    <div style="height:10px"></div>
  `;
}

// ============================================================
// FLEET DASHBOARD
// ============================================================
function openFleetDashboard() {
  renderFleetDashboard();
  openModal('fleetModal');
}

function renderFleetDashboard() {
  const kpis = [
    { val: '47', unit: 'Vehicles', label: 'Fleet Size', delta: '+3 this month', up: true },
    { val: '1,284', unit: 'kWh', label: 'This Week', delta: '+12% vs last', up: true },
    { val: '$3,842', unit: 'HKD', label: 'Monthly Cost', delta: '-8% vs last', up: false },
    { val: '94.2%', unit: '', label: 'Uptime Rate', delta: '+1.2% vs last', up: true },
  ];

  const chartData = [
    { day: 'Mon', val: 85 }, { day: 'Tue', val: 120 }, { day: 'Wed', val: 95 },
    { day: 'Thu', val: 140 }, { day: 'Fri', val: 180 }, { day: 'Sat', val: 65 }, { day: 'Sun', val: 45 },
  ];
  const maxVal = Math.max(...chartData.map(d => d.val));

  const vehicles = [
    { plate: 'HK 1234', model: 'Tesla Model 3', charge: 82, status: 'Charging', station: 'Kwai Chung' },
    { plate: 'HK 5678', model: 'BYD Han EV', charge: 45, status: 'En Route', station: '—' },
    { plate: 'HK 9012', model: 'Nissan Leaf', charge: 91, status: 'Idle', station: 'Sha Tin' },
    { plate: 'HK 3456', model: 'Tesla Model Y', charge: 23, status: 'Low Battery', station: '⚠ Needs charge' },
    { plate: 'HK 7890', model: 'MG ZS EV', charge: 67, status: 'Charging', station: 'Kowloon Tong' },
  ];

  document.getElementById('fleetModalContent').innerHTML = `
    <div class="fleet-modal-header">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div>
          <div class="fleet-modal-title">🏢 Fleet Dashboard</div>
          <div class="fleet-modal-sub">energiq B2B · Last updated: just now</div>
        </div>
        <button class="modal-close" onclick="closeModal('fleetModal')">✕</button>
      </div>
    </div>

    <!-- KPIs -->
    <div class="fleet-kpis">
      ${kpis.map(k => `
        <div class="fleet-kpi">
          <div class="fleet-kpi-val">${k.val}</div>
          <div class="fleet-kpi-unit">${k.unit}</div>
          <div class="fleet-kpi-label">${k.label}</div>
          <div class="fleet-kpi-delta ${k.up ? 'delta-up' : 'delta-down'}">${k.up ? '↑' : '↓'} ${k.delta}</div>
        </div>
      `).join('')}
    </div>

    <!-- Chart -->
    <div class="chart-wrap">
      <div class="chart-title">Weekly Energy Consumption (kWh)</div>
      <div class="bar-chart">
        ${chartData.map(d => `
          <div class="bar-chart-col">
            <div class="bar-chart-bar" style="height:${(d.val / maxVal) * 55}px"></div>
            <div class="bar-chart-label">${d.day}</div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Vehicle Table -->
    <div class="fleet-table">
      <div class="chart-title" style="padding:0 0 6px">Fleet Status</div>
      <div class="fleet-table-header">
        <span>Plate</span><span>Model</span><span>Batt.</span><span>Status</span>
      </div>
      ${vehicles.map(v => {
        const battColor = v.charge < 30 ? '#DC3545' : v.charge < 60 ? '#FFC107' : '#28A745';
        const statusColor = v.status === 'Charging' ? 'rgba(40,167,69,0.2)' : v.status === 'Low Battery' ? 'rgba(220,53,69,0.2)' : 'rgba(0,123,255,0.15)';
        const statusTextColor = v.status === 'Charging' ? '#28A745' : v.status === 'Low Battery' ? '#DC3545' : '#00BFFF';
        return `
          <div class="fleet-table-row">
            <span style="font-family:monospace;font-size:10px">${v.plate}</span>
            <span style="font-size:10px">${v.model}</span>
            <span style="color:${battColor};font-weight:700">${v.charge}%</span>
            <span><span class="status-chip" style="background:${statusColor};color:${statusTextColor}">${v.status}</span></span>
          </div>
        `;
      }).join('')}
    </div>

    <!-- Quick Actions -->
    <div style="padding:12px 16px">
      <div class="chart-title">Quick Actions</div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px">
        ${[
          { icon:'📊', label:'Export Report', sub:'CSV/PDF' },
          { icon:'🤖', label:'AI Optimization', sub:'Route & charge' },
          { icon:'📅', label:'Bulk Schedule', sub:'Book for fleet' },
          { icon:'⚙️', label:'Fleet Settings', sub:'Manage vehicles' },
        ].map(a => `
          <div onclick="showToast('${a.label} feature active')" style="background:rgba(255,255,255,0.04);border:1px solid rgba(0,191,255,0.1);border-radius:12px;padding:10px;cursor:pointer;text-align:center;transition:all 0.2s" onmouseenter="this.style.borderColor='rgba(0,191,255,0.3)'" onmouseleave="this.style.borderColor='rgba(0,191,255,0.1)'">
            <div style="font-size:20px">${a.icon}</div>
            <div style="font-size:12px;font-weight:700;color:#e0e8ff;margin-top:4px">${a.label}</div>
            <div style="font-size:10px;color:rgba(255,255,255,0.35)">${a.sub}</div>
          </div>
        `).join('')}
      </div>
    </div>
    <div style="height:10px"></div>
  `;
}

// ============================================================
// ROUTE PLANNER
// ============================================================
function openRouteModal() {
  renderRoutePlanner();
  openModal('routeModal');
}

function renderRoutePlanner(hasResult = false) {
  const batteryPct = state.demoMode.lowBattery ? 15 : state.batteryPct;
  const range = Math.round(batteryPct * 3.5); // km remaining

  document.getElementById('routeModalContent').innerHTML = `
    <div class="route-header">
      <div style="display:flex;justify-content:space-between;align-items:flex-start">
        <div>
          <div class="route-title">🤖 AI Route Planner</div>
          <div class="route-sub">Battery: ${batteryPct}% · Estimated range: ${range} km</div>
        </div>
        <button class="modal-close" onclick="closeModal('routeModal')">✕</button>
      </div>
    </div>
    <div class="route-input-row">
      <input class="route-input" placeholder="📍 Current: Central, HK Island" value="Central, HK Island" id="routeFrom" />
    </div>
    <div class="route-input-row">
      <input class="route-input" placeholder="🏁 Destination" id="routeTo" />
      <button class="route-go-btn" onclick="computeRoute()">Plan →</button>
    </div>
    ${!hasResult ? `
      <div style="padding:20px 16px;text-align:center;color:rgba(255,255,255,0.3)">
        <div style="font-size:32px;margin-bottom:8px">🗺️</div>
        <div style="font-size:12px;line-height:1.6">Enter your destination above.<br>AI will factor in battery level, traffic,<br>and available charging stops.</div>
      </div>
    ` : ''}
    <div id="routeResult"></div>
  `;
}

function computeRoute() {
  const dest = document.getElementById('routeTo').value;
  if (!dest.trim()) { showToast('Please enter a destination'); return; }

  document.getElementById('routeResult').innerHTML = `<div class="spinner" style="margin:20px auto"></div>`;

  setTimeout(() => {
    const batteryPct = state.demoMode.lowBattery ? 15 : state.batteryPct;
    const stops = batteryPct < 40
      ? [MOCK_STATIONS[8], MOCK_STATIONS[3]]
      : batteryPct < 70
        ? [MOCK_STATIONS[3]]
        : [];

    let html = `
      <div style="padding:10px 16px 6px">
        <div class="ai-insight">
          <div class="ai-icon">🤖</div>
          <div>
            <div class="ai-label">AI Route Analysis</div>
            <div class="ai-text">
              Route to <strong>${dest}</strong> optimized.<br>
              ${stops.length > 0 ? `<strong>${stops.length} charging stop${stops.length > 1 ? 's' : ''}</strong> recommended based on battery (${batteryPct}%) and traffic.` : '<strong>No charging stops needed</strong> – battery sufficient for direct route.'}
            </div>
          </div>
        </div>
      </div>
    `;

    const allStops = [
      { name: 'Start: Central, HK Island', detail: 'Current location · Battery: ' + batteryPct + '%', isStation: false },
      ...stops.map(s => ({ name: s.name, detail: `${s.area} · +${Math.round((100 - batteryPct) * 0.6)}% charge · ~25 mins · $${(Math.round((100 - batteryPct) * 0.6) * 0.7 * s.price_peak).toFixed(0)}`, isStation: true, id: s.id })),
      { name: `Destination: ${dest}`, detail: `Estimated arrival: ${stops.length * 30 + 20} mins · Battery on arrival: ${Math.min(100, batteryPct + stops.reduce((a, _) => a + 40, 0))}%`, isStation: false },
    ];

    allStops.forEach((stop, i) => {
      html += `
        <div class="route-stop">
          <div class="route-stop-num">${i + 1}</div>
          <div class="route-stop-body">
            <div class="route-stop-name">${stop.name}</div>
            <div class="route-stop-detail">${stop.detail}</div>
            ${stop.isStation ? `<button class="btn-primary" style="margin-top:6px;padding:5px 14px;font-size:11px" onclick="openBookingModal(${stop.id});closeModal('routeModal')">Book Charging Slot</button>` : ''}
          </div>
        </div>
        ${i < allStops.length - 1 ? '<div class="route-connector"></div>' : ''}
      `;
    });

    html += `
      <div style="padding:12px 16px">
        <div style="display:flex;gap:8px">
          <div style="flex:1;background:rgba(255,255,255,0.04);border:1px solid rgba(0,191,255,0.1);border-radius:12px;padding:10px;text-align:center">
            <div style="font-size:18px;font-weight:800;color:#fff">${stops.length * 30 + 20} min</div>
            <div style="font-size:10px;color:rgba(255,255,255,0.35)">Total time</div>
          </div>
          <div style="flex:1;background:rgba(255,255,255,0.04);border:1px solid rgba(0,191,255,0.1);border-radius:12px;padding:10px;text-align:center">
            <div style="font-size:18px;font-weight:800;color:#00BFFF">${stops.reduce((a, s) => a + s.price_peak * 15, 0).toFixed(0)} HKD</div>
            <div style="font-size:10px;color:rgba(255,255,255,0.35)">Est. charge cost</div>
          </div>
          <div style="flex:1;background:rgba(255,255,255,0.04);border:1px solid rgba(0,191,255,0.1);border-radius:12px;padding:10px;text-align:center">
            <div style="font-size:18px;font-weight:800;color:#28A745">${stops.length}</div>
            <div style="font-size:10px;color:rgba(255,255,255,0.35)">Charge stops</div>
          </div>
        </div>
        <button class="btn-primary" style="width:100%;margin-top:10px" onclick="closeModal('routeModal');showToast('🗺 Route saved & navigation started!')">Start Navigation</button>
      </div>
      <div style="height:8px"></div>
    `;

    document.getElementById('routeResult').innerHTML = html;
  }, 1500);
}

// ============================================================
// DEMO MODE
// ============================================================
function openDemoPanel() {
  document.getElementById('demoModalContent').innerHTML = `
    <div class="demo-content">
      <button class="modal-close" style="float:right" onclick="closeModal('demoModal')">✕</button>
      <div class="demo-title">🎮 Demo Mode</div>
      <div class="demo-sub">Simulate scenarios for pitch & presentation</div>

      <div class="demo-toggle-row">
        <div>
          <div class="demo-toggle-label">🔴 Peak Hours</div>
          <div class="demo-toggle-sub">Force peak-rate pricing across all stations</div>
        </div>
        <label class="toggle-switch">
          <input type="checkbox" ${state.demoMode.peakHours ? 'checked' : ''} onchange="state.demoMode.peakHours=this.checked;renderMarkers();showToast(this.checked?'🔴 Peak hours activated':'🟢 Off-peak mode')">
          <div class="toggle-track"></div>
        </label>
      </div>

      <div class="demo-toggle-row">
        <div>
          <div class="demo-toggle-label">🔋 Low Battery (15%)</div>
          <div class="demo-toggle-sub">Simulate low battery for AI routing demo</div>
        </div>
        <label class="toggle-switch">
          <input type="checkbox" ${state.demoMode.lowBattery ? 'checked' : ''} onchange="state.demoMode.lowBattery=this.checked;updateBatteryDisplay();showToast(this.checked?'🔋 Low battery mode (15%)':'🔋 Normal battery')">
          <div class="toggle-track"></div>
        </label>
      </div>

      <div class="demo-toggle-row">
        <div>
          <div class="demo-toggle-label">🚦 Busy Station Mode</div>
          <div class="demo-toggle-sub">Show high-demand scenario with red markers</div>
        </div>
        <label class="toggle-switch">
          <input type="checkbox" ${state.demoMode.busyMode ? 'checked' : ''} onchange="toggleBusyMode(this.checked)">
          <div class="toggle-track"></div>
        </label>
      </div>

      <div style="height:1px;background:rgba(255,255,255,0.06);margin:12px 0"></div>

      <div style="font-size:11px;font-weight:700;color:rgba(255,255,255,0.4);margin-bottom:10px;text-transform:uppercase;letter-spacing:0.5px">Quick Demo Flows</div>

      <button class="demo-btn demo-btn-blue" onclick="runDemoFlow('booking')">📅 Demo: Full Booking Flow</button>
      <button class="demo-btn demo-btn-green" onclick="runDemoFlow('route');closeModal('demoModal')" style="margin-top:8px">🤖 Demo: AI Route Planning</button>
      <button class="demo-btn" style="margin-top:8px;background:rgba(255,193,7,0.15);border:1px solid rgba(255,193,7,0.3);color:#FFC107" onclick="runDemoFlow('fleet');closeModal('demoModal')">🏢 Demo: Fleet Dashboard</button>

      <div style="height:1px;background:rgba(255,255,255,0.06);margin:12px 0"></div>
      <div style="font-size:10px;color:rgba(255,255,255,0.2);text-align:center;line-height:1.6">
        energiq Prototype v1.0 · Investment Demo<br>
        All data is simulated · Not for commercial use
      </div>
    </div>
  `;
  openModal('demoModal');
}

function updateBatteryDisplay() {
  const pct = state.demoMode.lowBattery ? 15 : state.batteryPct;
  document.getElementById('batterySlider').value = pct;
  document.getElementById('batteryPct').textContent = pct + '%';
}

function toggleBusyMode(active) {
  state.demoMode.busyMode = active;
  if (active) {
    MOCK_STATIONS.forEach(s => { s._savedFree = s.free; s.free = 0; });
  } else {
    MOCK_STATIONS.forEach(s => { if (s._savedFree !== undefined) s.free = s._savedFree; });
  }
  renderMarkers();
  showToast(active ? '🚦 Busy mode: all stations full' : '✅ Normal capacity restored');
}

function runDemoFlow(type) {
  closeModal('demoModal');
  if (type === 'booking') {
    setTimeout(() => {
      navigateTo('screenHome');
      setTimeout(() => openStationModal(9), 300);
      showToast('▶ Demo: Booking flow started');
    }, 200);
  } else if (type === 'route') {
    setTimeout(() => {
      navigateTo('screenHome');
      setTimeout(() => openRouteModal(), 300);
      showToast('▶ Demo: Route planning started');
    }, 200);
  } else if (type === 'fleet') {
    setTimeout(() => {
      openFleetDashboard();
      showToast('▶ Demo: Fleet dashboard open');
    }, 200);
  }
}

// ============================================================
// EVENT LISTENERS & INIT
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  updateTime();
  setInterval(updateTime, 30000);

  // Navigation
  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.addEventListener('click', () => navigateTo(btn.dataset.screen));
  });

  // New booking button
  document.getElementById('newBookingBtn').addEventListener('click', () => {
    navigateTo('screenHome');
    showToast('Select a station on the map to book');
  });

  // Filter toggle
  document.getElementById('filterToggleBtn').addEventListener('click', () => {
    state.filterOpen = !state.filterOpen;
    const panel = document.getElementById('filterPanel');
    panel.classList.toggle('open', state.filterOpen);
  });

  // Filter chips
  document.querySelectorAll('.chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      const val = chip.dataset.val;
      if (filter === 'type') {
        document.querySelectorAll('.chip[data-filter="type"]').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        state.activeFilters.type = val;
      } else if (filter === 'status') {
        document.querySelectorAll('.chip[data-filter="status"]').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        state.activeFilters.status = val;
      } else if (filter === 'amenity') {
        chip.classList.toggle('active');
        const idx = state.activeFilters.amenities.indexOf(val);
        if (idx === -1) state.activeFilters.amenities.push(val);
        else state.activeFilters.amenities.splice(idx, 1);
      }
      renderMarkers();
    });
  });

  // Price range filter
  document.getElementById('priceRange').addEventListener('input', function() {
    const v = parseFloat(this.value);
    state.activeFilters.maxPrice = v;
    document.getElementById('priceRangeVal').textContent = v >= 5 ? 'Any price' : `Up to $${v.toFixed(1)}`;
    renderMarkers();
  });

  // Battery slider
  document.getElementById('batterySlider').addEventListener('input', function() {
    state.batteryPct = parseInt(this.value);
    document.getElementById('batteryPct').textContent = this.value + '%';
  });

  // Plan route button
  document.getElementById('planRouteBtn').addEventListener('click', () => {
    openRouteModal();
  });

  // Notifications
  document.getElementById('notifBtn').addEventListener('click', () => {
    renderNotifications();
    openModal('notifModal');
  });

  // Demo mode
  document.getElementById('demoToggleBtn').addEventListener('click', () => {
    openDemoPanel();
  });

  // Fleet toggle
  document.getElementById('fleetToggleBtn').addEventListener('click', () => {
    openFleetDashboard();
  });

  // Booking tabs
  document.querySelectorAll('.btab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.btab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.bookingTab = tab.dataset.tab;
      renderBookingScreen();
    });
  });

  // Close modals by clicking overlay
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) overlay.classList.remove('open');
    });
  });

  // Home search input
  document.getElementById('homeSearchInput').addEventListener('input', debounce(function() {
    const q = this.value.toLowerCase().trim();
    if (!q) { renderMarkers(); return; }
    const results = MOCK_STATIONS.filter(s =>
      s.name.toLowerCase().includes(q) || s.area.toLowerCase().includes(q)
    );
    if (results.length === 1) {
      state.map.flyTo([results[0].lat, results[0].lng], 15, { animate: true, duration: 0.8 });
      showToast(`📍 Showing: ${results[0].name}`);
    } else if (results.length > 1) {
      showToast(`🔍 Found ${results.length} stations`);
    }
  }, 400));

  // Init map
  setTimeout(() => {
    initMap();
    showToast('⚡ energiq loaded · 20 stations near you');
  }, 100);

  // Update badge
  document.getElementById('bookingBadge').textContent = MOCK_BOOKINGS.filter(b => b.status === 'upcoming').length;
});
