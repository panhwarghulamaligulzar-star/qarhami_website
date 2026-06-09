// map-animate.js: Scroll-driven animated vehicle tracking demo
// Assumes Leaflet.js is loaded and car3d.jpg is in assets/images/

// ====== CONFIGURATION ======
const routeCoords = [
  [29.7604, -95.3698], // Start: Washington Ave, Houston
  [29.7610, -95.3680],
  [29.7620, -95.3660], // Hard Left Turn
  [29.7630, -95.3640], // Overspeed
  [29.7640, -95.3620], // Hard Brake
  [29.7650, -95.3600], // Hard Acceleration
  [29.7660, -95.3580], // End: Franklin St, Houston
];
const eventPoints = [
  { idx: 2, type: 'Hard Turn', label: '↰ Hard Left Turn', emoji: '↰', speed: 32 },
  { idx: 3, type: 'Overspeed', label: '⚡ Overspeeding — 92 km/h', emoji: '⚡', speed: 92 },
  { idx: 4, type: 'Hard Brake', label: '🛑 Hard Brake', emoji: '🛑', speed: 18 },
  { idx: 5, type: 'Hard Acceleration', label: '🚀 Hard Acceleration', emoji: '🚀', speed: 60 },
];
const tripStart = {
  label: 'Trip Start',
  location: 'Washington Ave, Houston',
  time: '08:24 AM',
};
const tripEnd = {
  label: 'Trip End',
  location: 'Franklin St, Houston',
  time: '08:47 AM',
  duration: '23 min',
};

// ====== MAP SETUP ======
const map = L.map('map-animate', {
  center: routeCoords[0],
  zoom: 16,
  zoomControl: false,
  dragging: false,
  scrollWheelZoom: false,
  doubleClickZoom: false,
  boxZoom: false,
  keyboard: false,
  touchZoom: false,
  tap: false,
  attributionControl: false,
});
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19,
}).addTo(map);

// ====== ROUTE LINES ======
const upcomingLine = L.polyline(routeCoords, { color: '#b0b8c1', weight: 4, opacity: 0.5 }).addTo(map);
const completedLine = L.polyline([routeCoords[0]], { color: '#2979FF', weight: 5 }).addTo(map);

// ====== MARKERS ======
const startMarker = L.marker(routeCoords[0], {
  icon: L.divIcon({
    className: 'marker-pulse',
    html: '<div class="marker-pulse"></div>',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  })
}).addTo(map);
startMarker.bindPopup(`<b>${tripStart.label}</b><br>${tripStart.location}<br>${tripStart.time}`).openPopup();

const endMarker = L.marker(routeCoords[routeCoords.length-1], {
  icon: L.divIcon({
    className: 'marker-pulse end',
    html: '<div class="marker-pulse end"></div>',
    iconSize: [32, 32],
    iconAnchor: [16, 16],
  })
});

// ====== VEHICLE ICON ======
const carIcon = L.icon({
  iconUrl: 'assets/images/car3d.jpg',
  iconSize: [48, 48],
  iconAnchor: [24, 24],
});
const carMarker = L.marker(routeCoords[0], { icon: carIcon, rotationAngle: 0 }).addTo(map);

// ====== SPEED BADGE ======
const speedBadge = L.DomUtil.create('div', 'vehicle-speed-badge');
speedBadge.innerText = '0 km/h';
carMarker._icon.appendChild(speedBadge);

// ====== EVENT POPUP ======
const eventPopup = L.DomUtil.create('div', 'vehicle-event-popup');
document.body.appendChild(eventPopup);

// ====== SCROLL ANIMATION ======
let scrollPercent = 0;
let lastEventIdx = -1;

function lerp(a, b, t) { return a + (b - a) * t; }
function interpolateCoords(a, b, t) {
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
}
function getBearing(a, b) {
  const toRad = x => x * Math.PI / 180;
  const toDeg = x => x * 180 / Math.PI;
  const dLon = toRad(b[1] - a[1]);
  const y = Math.sin(dLon) * Math.cos(toRad(b[0]));
  const x = Math.cos(toRad(a[0])) * Math.sin(toRad(b[0])) - Math.sin(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.cos(dLon);
  return (toDeg(Math.atan2(y, x)) + 360) % 360;
}

function updateVehicle(progress) {
  // progress: 0 (start) to 1 (end)
  const totalSegments = routeCoords.length - 1;
  const segFloat = progress * totalSegments;
  const segIdx = Math.floor(segFloat);
  const segT = segFloat - segIdx;
  const from = routeCoords[segIdx];
  const to = routeCoords[Math.min(segIdx+1, totalSegments)];
  const pos = interpolateCoords(from, to, segT);
  carMarker.setLatLng(pos);
  // Rotate car
  const bearing = getBearing(from, to);
  carMarker._icon.style.transform = `rotate(${bearing}deg)`;
  // Update completed line
  const completedCoords = routeCoords.slice(0, segIdx+1);
  completedCoords.push(pos);
  completedLine.setLatLngs(completedCoords);
  // Speed logic
  let speed = lerp(40, 70, Math.abs(Math.sin(progress * Math.PI))); // Vary speed
  for (const ev of eventPoints) {
    if (ev.idx === segIdx) speed = ev.speed;
  }
  speedBadge.innerText = `${Math.round(speed)} km/h`;
  // Event popups
  const event = eventPoints.find(ev => ev.idx === segIdx);
  if (event && lastEventIdx !== segIdx) {
    showEventPopup(event);
    lastEventIdx = segIdx;
  }
}

function showEventPopup(event) {
  eventPopup.innerHTML = `<span>${event.emoji}</span> <b>${event.type}</b><span style="margin-left:8px;font-size:13px;color:#888;">${randomTime()}</span>`;
  eventPopup.classList.add('active');
  setTimeout(() => eventPopup.classList.remove('active'), 2000);
  // Position popup above car
  const mapPos = map.latLngToContainerPoint(carMarker.getLatLng());
  eventPopup.style.left = `${mapPos.x}px`;
  eventPopup.style.top = `${mapPos.y - 70}px`;
}

function randomTime() {
  const h = 8;
  const m = 24 + Math.floor(Math.random()*24);
  return `${h}:${m<10?'0':''}${m} AM`;
}

// ====== SCROLL HANDLER ======
function onScroll() {
  const section = document.getElementById('map-animate-section');
  const rect = section.getBoundingClientRect();
  const windowH = window.innerHeight;
  if (rect.top > windowH || rect.bottom < 0) return;
  const total = rect.height + windowH;
  const scrolled = windowH - rect.top;
  scrollPercent = Math.min(Math.max(scrolled / total, 0), 1);
  updateVehicle(scrollPercent);
  // Show/hide start/end markers
  if (scrollPercent < 0.01) {
    startMarker.addTo(map);
    endMarker.remove();
  } else if (scrollPercent > 0.99) {
    endMarker.addTo(map);
    startMarker.remove();
    endMarker.bindPopup(`<b>${tripEnd.label}</b><br>${tripEnd.location}<br>${tripEnd.time}<br>Duration: ${tripEnd.duration}`).openPopup();
  } else {
    startMarker.remove();
    endMarker.remove();
  }
}

window.addEventListener('scroll', onScroll);
window.addEventListener('resize', onScroll);

// Initial update
onScroll();
