'use strict';

(function () {
  const mapContainer = document.getElementById('trackMap');
  const section = document.getElementById('track');
  const stickySection = document.getElementById('track-map-section');

  if (!mapContainer || !section || !stickySection) return;

  if (typeof L === 'undefined') {
    mapContainer.innerHTML = '<div style="display:flex;align-items:center;justify-content:center;height:100%;background:#f3f4f6;color:#333;font-family:sans-serif;font-size:16px;">Map loading failed. Please enable JavaScript.</div>';
    return;
  }

  const route = [
    [29.76042, -95.37018],
    [29.76043, -95.36970],
    [29.76044, -95.36920],
    [29.76045, -95.36872],
    [29.76046, -95.36824],
    [29.76047, -95.36776],
    [29.76048, -95.36728],
    [29.76050, -95.36680],
    [29.76052, -95.36632],
    [29.76054, -95.36584],
    [29.76056, -95.36536],
    [29.76058, -95.36488],
    [29.76060, -95.36440],
    [29.76088, -95.36412],
    [29.76126, -95.36400],
    [29.76166, -95.36390],
    [29.76208, -95.36378],
    [29.76250, -95.36368],
    [29.76292, -95.36356],
    [29.76334, -95.36344],
    [29.76376, -95.36334],
    [29.76418, -95.36322],
    [29.76458, -95.36310],
    [29.76498, -95.36296],
    [29.76538, -95.36282],
    [29.76578, -95.36268],
    [29.76602, -95.36246],
    [29.76614, -95.36210],
    [29.76616, -95.36168],
    [29.76618, -95.36124],
    [29.76620, -95.36082],
    [29.76622, -95.36040],
    [29.76624, -95.35998],
    [29.76626, -95.35956],
    [29.76628, -95.35914],
    [29.76630, -95.35872],
    [29.76632, -95.35830],
    [29.76634, -95.35788],
    [29.76636, -95.35746],
    [29.76638, -95.35704]
  ];

  const startLocations = [
    'Washington Ave, Houston',
    'Smith St, Houston',
    'Main St, Houston',
    'Commerce St, Houston'
  ];

  const endLocations = [
    'Franklin St, Houston',
    'Louisiana St, Houston',
    'Bagby St, Houston',
    'Dallas St, Houston'
  ];

  const eventDefinitions = [
    {
      id: 'overspeed',
      progress: 0.24,
      label: 'Overspeeding',
      detail: '92 km/h',
      emoji: '\u26A1',
      state: 'overspeed',
      iconPath: 'assets/images/sppeding.png'
    },
    {
      id: 'hard-brake',
      progress: 0.45,
      label: 'Hard Brake',
      detail: 'Safety event',
      emoji: '\uD83D\uDED1',
      state: 'braking',
      iconPath: 'assets/images/hardbreak.png'
    },
    {
      id: 'hard-left',
      progress: 0.63,
      label: 'Hard Left Turn',
      detail: 'Cornering event',
      emoji: '\u21B0',
      state: 'turn-left',
      iconPath: 'assets/images/hardTurn.png'
    },
    {
      id: 'hard-acceleration',
      progress: 0.82,
      label: 'Hard Acceleration',
      detail: 'Rapid pickup',
      emoji: '\uD83D\uDE80',
      state: 'accelerating',
      iconPath: 'assets/images/sppeding.png'
    },
    {
      id: 'hard-right',
      progress: 0.93,
      label: 'Hard Right Turn',
      detail: 'Cornering event',
      emoji: '\u21B1',
      state: 'turn-right',
      iconPath: 'assets/images/hardTurn.png'
    }
  ];

  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);
  const lerp = (start, end, amount) => start + (end - start) * amount;
  const randomItem = (items) => items[Math.floor(Math.random() * items.length)];

  function formatMinutes(totalMinutes) {
    const hours24 = Math.floor(totalMinutes / 60) % 24;
    const minutes = totalMinutes % 60;
    const suffix = hours24 >= 12 ? 'PM' : 'AM';
    const hours12 = hours24 % 12 || 12;
    return `${hours12}:${String(minutes).padStart(2, '0')} ${suffix}`;
  }

  const tripStartMinutes = 8 * 60 + 12 + Math.floor(Math.random() * 18);
  const tripDurationMinutes = 21 + Math.floor(Math.random() * 8);

  const tripStart = {
    label: 'Trip Start',
    location: randomItem(startLocations),
    minutes: tripStartMinutes,
    time: formatMinutes(tripStartMinutes),
    iconPath: 'assets/images/tripstart.png'
  };

  const tripEnd = {
    label: 'Trip End',
    location: randomItem(endLocations),
    minutes: tripStartMinutes + tripDurationMinutes,
    time: formatMinutes(tripStartMinutes + tripDurationMinutes),
    duration: `${tripDurationMinutes} min`,
    iconPath: 'assets/images/tripend.png'
  };

  const events = eventDefinitions.map((event) => ({
    ...event,
    time: formatMinutes(tripStartMinutes + Math.round(tripDurationMinutes * event.progress))
  }));

  const tripScrollPortion = 0.82;
  const phoneNotificationsHost = document.getElementById('trackPhoneNotifications');
  const phoneTripsImage = document.getElementById('trackPhoneTrips');
  const phoneDetailsImage = document.getElementById('trackPhoneDetails');
  const phoneDrawer = document.getElementById('trackPhoneDrawer');

  function computeDistance(a, b) {
    const latDelta = b[0] - a[0];
    const lngDelta = b[1] - a[1];
    return Math.sqrt((latDelta * latDelta) + (lngDelta * lngDelta));
  }

  const segmentLengths = [];
  const cumulativeDistances = [0];
  let totalDistance = 0;

  for (let index = 0; index < route.length - 1; index += 1) {
    const length = computeDistance(route[index], route[index + 1]);
    segmentLengths.push(length);
    totalDistance += length;
    cumulativeDistances.push(totalDistance);
  }

  function interpolateRoute(progress) {
    if (progress <= 0) {
      return {
        latlng: route[0],
        segmentIndex: 0,
        segmentProgress: 0
      };
    }

    if (progress >= 1) {
      return {
        latlng: route[route.length - 1],
        segmentIndex: route.length - 2,
        segmentProgress: 1
      };
    }

    const targetDistance = totalDistance * progress;

    for (let index = 0; index < segmentLengths.length; index += 1) {
      const segmentStart = cumulativeDistances[index];
      const segmentEnd = cumulativeDistances[index + 1];

      if (targetDistance <= segmentEnd) {
        const amount = segmentLengths[index] === 0 ? 0 : (targetDistance - segmentStart) / segmentLengths[index];
        return {
          latlng: [
            lerp(route[index][0], route[index + 1][0], amount),
            lerp(route[index][1], route[index + 1][1], amount)
          ],
          segmentIndex: index,
          segmentProgress: amount
        };
      }
    }

    return {
      latlng: route[route.length - 1],
      segmentIndex: route.length - 2,
      segmentProgress: 1
    };
  }

  function getBearing(from, to) {
    const toRadians = (value) => value * (Math.PI / 180);
    const toDegrees = (value) => value * (180 / Math.PI);
    const lat1 = toRadians(from[0]);
    const lat2 = toRadians(to[0]);
    const deltaLng = toRadians(to[1] - from[1]);
    const y = Math.sin(deltaLng) * Math.cos(lat2);
    const x = (Math.cos(lat1) * Math.sin(lat2)) - (Math.sin(lat1) * Math.cos(lat2) * Math.cos(deltaLng));
    return (toDegrees(Math.atan2(y, x)) + 360) % 360;
  }

  function buildCompletedRoute(progress, point) {
    const latLngs = [route[0]];
    const traveledDistance = totalDistance * progress;

    for (let index = 1; index < cumulativeDistances.length; index += 1) {
      if (cumulativeDistances[index] < traveledDistance) {
        latLngs.push(route[index]);
      } else {
        break;
      }
    }

    latLngs.push(point);
    return latLngs;
  }

  function createFloatingCard(className, html) {
    const element = document.createElement('div');
    element.className = `track-map__floating-card ${className}`;
    element.innerHTML = html;
    mapContainer.appendChild(element);
    return element;
  }

  function createRouteEventIcon(iconPath, label) {
    const iconSize = 82;
    const iconAnchor = iconSize / 2;
    return L.divIcon({
      className: 'track-map__route-event',
      html: `
        <span class="track-map__route-event-shell">
          <img class="track-map__route-event-image" src="${iconPath}" alt="${label}">
        </span>
      `,
      iconSize: [iconSize, iconSize],
      iconAnchor: [iconAnchor, iconAnchor]
    });
  }

  const map = L.map(mapContainer, {
    zoomControl: false,
    attributionControl: true,
    scrollWheelZoom: false,
    dragging: false,
    doubleClickZoom: false,
    boxZoom: false,
    keyboard: false,
    touchZoom: false,
    tap: false,
  
  });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    maxZoom: 19,
    opacity: 0.5 
    
  }).addTo(map);

  const mapBounds = L.latLngBounds(route);

  function applyTrackingFrame() {
    const isMobile = window.innerWidth <= 640;
    const leftPadding = isMobile
      ? Math.max(Math.round(mapContainer.clientWidth * 0.1), 28)
      : Math.max(Math.round(mapContainer.clientWidth * 0.28), 150);
    const rightPadding = isMobile
      ? Math.max(Math.round(mapContainer.clientWidth * 0.1), 28)
      : Math.max(Math.round(mapContainer.clientWidth * 0.08), 44);
    const topPadding = isMobile
      ? Math.max(Math.round(mapContainer.clientHeight * 0.18), 72)
      : Math.max(Math.round(mapContainer.clientHeight * 0.24), 132);
    const bottomPadding = isMobile
      ? Math.max(Math.round(mapContainer.clientHeight * 0.24), 128)
      : Math.max(Math.round(mapContainer.clientHeight * 0.08), 48);

    map.fitBounds(mapBounds, {
      paddingTopLeft: [leftPadding, topPadding],
      paddingBottomRight: [rightPadding, bottomPadding],
      maxZoom: 16
    });
  }

  applyTrackingFrame();

  const lockedZoom = map.getZoom();
  map.setMinZoom(lockedZoom);
  map.setMaxZoom(lockedZoom);

  const upcomingRoute = L.polyline(route, {
    color: '#c8d0de',
    weight: 4,
    opacity: 0.65,
    lineCap: 'round',
    lineJoin: 'round',
    dashArray: '4 10'
  }).addTo(map);

  const completedRoute = L.polyline([route[0]], {
    color: '#5933E5',
    weight: 5,
    opacity: 1,
    lineCap: 'round',
    lineJoin: 'round'
  }).addTo(map);

  function createPinIcon(type) {
    return L.divIcon({
      className: `track-map__pin-icon track-map__pin-icon--${type}`,
      html: `
        <span class="track-map__pin-pulse"></span>
        <span class="track-map__pin-glyph">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 10.4A2.4 2.4 0 1112 7.6a2.4 2.4 0 010 4.8z"></path>
          </svg>
        </span>
      `,
      iconSize: [46, 62],
      iconAnchor: [23, 58]
    });
  }

  function createCarIcon() {
    return L.divIcon({
      className: 'track-map__car-icon',
      html: `
        <div class="track-map__car-shell">
          <img class="track-map__car-visual" src="assets/images/car3d.jpg" alt="Tracked vehicle">
        </div>
      `,
      iconSize: [92, 92],
      iconAnchor: [46, 46]
    });
  }

  const carMarker = L.marker(route[0], {
    icon: createCarIcon(),
    keyboard: false,
    interactive: false,
    zIndexOffset: 800
  }).addTo(map);

  function cancelMarkerAnimation(marker) {
    if (!marker || !marker.__chunkAnimation) return;

    const animation = marker.__chunkAnimation;

    if (animation.frameId) {
      window.cancelAnimationFrame(animation.frameId);
    }

    if (animation.pauseTimeoutId) {
      window.clearTimeout(animation.pauseTimeoutId);
    }

    marker.__chunkAnimation = null;
  }

  function animateMarkerInSteps(marker, fromLat, fromLng, toLat, toLng, options) {
    if (!marker) return;

    const settings = options || {};
    const totalSteps = Math.max(1, Number(settings.steps) || 15);
    const stepDuration = Math.max(16, Number(settings.stepDuration) || 90);
    const pauseBetweenSteps = Math.max(0, Number(settings.pauseBetweenSteps) || 0);
    const startLat = Number(fromLat);
    const startLng = Number(fromLng);
    const finalLat = Number(toLat);
    const finalLng = Number(toLng);

    if (![startLat, startLng, finalLat, finalLng].every(Number.isFinite)) return;

    cancelMarkerAnimation(marker);

    if (startLat === finalLat && startLng === finalLng) {
      marker.setLatLng([finalLat, finalLng]);
      if (typeof settings.onComplete === 'function') {
        settings.onComplete([finalLat, finalLng]);
      }
      return;
    }

    const animation = {
      token: Symbol('marker-animation'),
      frameId: 0,
      pauseTimeoutId: 0,
      stepIndex: 0
    };

    marker.__chunkAnimation = animation;

    const latStep = (finalLat - startLat) / totalSteps;
    const lngStep = (finalLng - startLng) / totalSteps;

    const moveNextStep = () => {
      if (!marker.__chunkAnimation || marker.__chunkAnimation.token !== animation.token) return;

      animation.stepIndex += 1;

      const isFinalStep = animation.stepIndex >= totalSteps;
      const nextLat = isFinalStep ? finalLat : startLat + (latStep * animation.stepIndex);
      const nextLng = isFinalStep ? finalLng : startLng + (lngStep * animation.stepIndex);
      const stepStart = performance.now();
      const currentPosition = marker.getLatLng();
      const stepFromLat = currentPosition.lat;
      const stepFromLng = currentPosition.lng;

      const renderStep = (now) => {
        if (!marker.__chunkAnimation || marker.__chunkAnimation.token !== animation.token) return;

        const progress = Math.min((now - stepStart) / stepDuration, 1);
        const lat = stepFromLat + ((nextLat - stepFromLat) * progress);
        const lng = stepFromLng + ((nextLng - stepFromLng) * progress);

        marker.setLatLng([lat, lng]);

        if (typeof settings.onStep === 'function') {
          settings.onStep([lat, lng], progress, animation.stepIndex, totalSteps);
        }

        if (progress < 1) {
          animation.frameId = window.requestAnimationFrame(renderStep);
          return;
        }

        marker.setLatLng([nextLat, nextLng]);

        if (isFinalStep) {
          marker.__chunkAnimation = null;
          if (typeof settings.onComplete === 'function') {
            settings.onComplete([finalLat, finalLng]);
          }
          return;
        }

        animation.pauseTimeoutId = window.setTimeout(moveNextStep, pauseBetweenSteps);
      };

      animation.frameId = window.requestAnimationFrame(renderStep);
    };

    moveNextStep();
  }

  window.cancelLeafletMarkerAnimation = cancelMarkerAnimation;
  window.animateLeafletMarkerInSteps = animateMarkerInSteps;

  const startCard = createFloatingCard(
    'track-map__floating-card--start',
    `
      <div class="track-map__card-label">${tripStart.label}</div>
      <div class="track-map__card-title">${tripStart.location}</div>
      <div class="track-map__card-meta">${tripStart.time}</div>
    `
  );

  const endCard = createFloatingCard(
    'track-map__floating-card--end',
    `
      <div class="track-map__card-label">${tripEnd.label}</div>
      <div class="track-map__card-title">${tripEnd.location}</div>
      <div class="track-map__card-meta">${tripEnd.time}</div>
      <div class="track-map__card-meta">Duration: ${tripEnd.duration}</div>
    `
  );

  const eventCard = createFloatingCard(
    'track-map__floating-card--event',
    `
      <div class="track-map__event-head">
        <span class="track-map__event-emoji">
          <img class="track-map__event-icon-image" src="assets/images/sppeding.png" alt="Overspeeding event">
        </span>
        <strong class="track-map__event-label">Overspeeding</strong>
      </div>
      <div class="track-map__card-meta">
        <span class="track-map__event-detail">92 km/h</span>
        <span class="track-map__event-time">08:31 AM</span>
      </div>
    `
  );

  const state = {
    currentProgress: 0,
    targetProgress: 0,
    rafId: 0,
    carStateTimeout: 0,
    eventHideTimeout: 0,
    hasEntered: false,
    tripEnded: false,
    tripStarted: false,
    visibleEvents: new Set(),
    revealedRouteIcons: new Set(),
    phoneQueue: [],
    phoneActiveToasts: [],
    phoneSeen: new Set(),
    phoneEndTimer: 0,
    phoneDetailsVisible: false,
    phoneToastTimer: 0,
    phoneToastCounter: 0
  };

  const routeEventDefs = [
    {
      id: 'trip-start',
      progress: 0.015,
      label: tripStart.label,
      iconPath: tripStart.iconPath,
      latlng: route[0]
    },
    ...events.map((event) => ({
      id: event.id,
      progress: event.progress,
      label: event.label,
      iconPath: event.iconPath,
      latlng: interpolateRoute(event.progress).latlng
    })),
    {
      id: 'trip-end',
      progress: 0.97,
      label: tripEnd.label,
      iconPath: tripEnd.iconPath,
      latlng: route[route.length - 1]
    }
  ];

  const routeEventMarkers = new Map(
    routeEventDefs.map((event) => [
      event.id,
      L.marker(event.latlng, {
        icon: createRouteEventIcon(event.iconPath, event.label),
        keyboard: false,
        interactive: false,
        zIndexOffset: event.id === 'trip-end' ? 920 : 760
      })
    ])
  );

  function setPhoneScreen(mode) {
    if (!phoneTripsImage) return;

    phoneTripsImage.classList.add('is-visible');

    if (phoneDrawer) {
      phoneDrawer.classList.toggle('is-open', mode === 'details');
    }
  }

  function getPhoneNotificationItem(kind, event) {
    if (kind === 'trip-start') {
      return {
        id: 'trip-start',
        emoji: '🚗',
        title: 'Trip Started',
        meta: `${tripStart.location} • ${tripStart.time}`
      };
    }

    if (kind === 'trip-end') {
      return {
        id: 'trip-end',
        emoji: '✅',
        title: 'Trip Completed',
        meta: `${tripEnd.location} • ${tripEnd.time}`
      };
    }

    return {
      id: event.id,
      emoji: event.emoji,
      title: event.label,
      meta: `${event.detail} • ${event.time}`
    };
  }

  function getPhoneNotificationItem(kind, event) {
    if (kind === 'trip-start') {
      return {
        id: 'trip-start',
        emoji: '\uD83D\uDE97',
        iconPath: tripStart.iconPath,
        title: 'Trip Started',
        meta: `${tripStart.location} • ${tripStart.time}`
      };
    }

    if (kind === 'trip-end') {
      return {
        id: 'trip-end',
        emoji: '\u2705',
        iconPath: tripEnd.iconPath,
        title: 'Trip Completed',
        meta: `${tripEnd.location} • ${tripEnd.time}`
      };
    }

    return {
      id: event.id,
      emoji: event.emoji,
      iconPath: event.iconPath,
      title: event.label,
      meta: `${event.detail} • ${event.time}`
    };
  }

  function renderPhoneNotifications() {
    if (!phoneNotificationsHost) return;

    phoneNotificationsHost.innerHTML = state.phoneActiveToasts.map((item) => `
      <div class="track-map__phone-toast${item.isLeaving ? ' is-leaving' : ''}" data-toast="${item.instanceId}">
        <span class="track-map__phone-toast-icon">
          ${item.iconPath ? `<img src="${item.iconPath}" alt="${item.title}">` : item.emoji}
        </span>
        <div>
          <div class="track-map__phone-toast-title">${item.title}</div>
          <div class="track-map__phone-toast-meta">${item.meta}</div>
        </div>
      </div>
    `).join('');
  }

  function scheduleNextPhoneToast() {
    if (!phoneNotificationsHost) return;
    if (state.phoneToastTimer || !state.phoneQueue.length || state.phoneActiveToasts.length >= 2) return;

    const nextToast = state.phoneQueue.shift();
    if (!nextToast) return;

    phoneNotificationsHost.classList.remove('is-hidden');
    state.phoneActiveToasts.push({
      ...nextToast,
      instanceId: `phone-toast-${state.phoneToastCounter += 1}`,
      isLeaving: false
    });
    renderPhoneNotifications();

    state.phoneToastTimer = window.setTimeout(() => {
      state.phoneToastTimer = 0;

      const activeToast = state.phoneActiveToasts[0];
      if (!activeToast) {
        scheduleNextPhoneToast();
        return;
      }

      activeToast.isLeaving = true;
      renderPhoneNotifications();

      window.setTimeout(() => {
        state.phoneActiveToasts = state.phoneActiveToasts.filter((item) => item.instanceId !== activeToast.instanceId);
        renderPhoneNotifications();
        scheduleNextPhoneToast();
      }, 260);
    }, 3000);
  }

  function clearPhoneNotifications() {
    if (!phoneNotificationsHost) return;
    window.clearTimeout(state.phoneEndTimer);
    window.clearTimeout(state.phoneToastTimer);
    state.phoneToastTimer = 0;
    state.phoneQueue = [];
    state.phoneActiveToasts = [];
    phoneNotificationsHost.classList.add('is-hidden');
    phoneNotificationsHost.innerHTML = '';
  }

  function queuePhoneNotification(kind, event) {
    const id = kind === 'event' ? event.id : kind;
    if (state.phoneSeen.has(id)) return;

    state.phoneSeen.add(id);
    state.phoneQueue.push(getPhoneNotificationItem(kind, event));
    scheduleNextPhoneToast();
  }

  function syncPhoneMockup(progress) {
    const isTripComplete = progress >= 0.97;

    if (isTripComplete) {
      if (!state.phoneDetailsVisible && !state.phoneEndTimer) {
        state.phoneEndTimer = window.setTimeout(() => {
          state.phoneEndTimer = 0;
          state.phoneDetailsVisible = true;
          clearPhoneNotifications();
          setPhoneScreen('details');
        }, 1400);
      }
    } else {
      if (state.phoneEndTimer) {
        window.clearTimeout(state.phoneEndTimer);
        state.phoneEndTimer = 0;
      }
      state.phoneDetailsVisible = false;
      if (phoneNotificationsHost) {
        phoneNotificationsHost.classList.remove('is-hidden');
      }
      scheduleNextPhoneToast();
      setPhoneScreen('trips');
    }
  }

  function showCard(card, latlng, yOffset) {
    const point = map.latLngToContainerPoint(latlng);
    card.classList.add('is-visible');
    const cardWidth = card.offsetWidth || 180;
    const cardHeight = card.offsetHeight || 96;
    const horizontalPadding = window.innerWidth <= 640 ? 14 : 20;
    const topPadding = window.innerWidth <= 640 ? 74 : 28;
    const bottomPadding = window.innerWidth <= 640 ? 28 : 20;
    const minX = horizontalPadding + (cardWidth / 2);
    const maxX = mapContainer.clientWidth - horizontalPadding - (cardWidth / 2);
    const minY = topPadding + cardHeight;
    const maxY = mapContainer.clientHeight - bottomPadding;
    const clampedX = clamp(point.x, minX, Math.max(minX, maxX));
    const clampedY = clamp(point.y + yOffset, minY, Math.max(minY, maxY));

    card.style.left = `${clampedX}px`;
    card.style.top = `${clampedY}px`;
  }

  function hideCard(card) {
    card.classList.remove('is-visible');
  }

  function setCarState(name) {
    const markerElement = carMarker.getElement();
    if (!markerElement) return;

    markerElement.classList.remove('is-overspeed', 'is-braking', 'is-turn-left', 'is-turn-right', 'is-accelerating');

    if (name) {
      markerElement.classList.add(`is-${name}`);
      window.clearTimeout(state.carStateTimeout);
      state.carStateTimeout = window.setTimeout(() => {
        const currentMarker = carMarker.getElement();
        if (currentMarker) {
          currentMarker.classList.remove(`is-${name}`);
        }
      }, 600);
    }
  }

  function renderEvent(event) {
    const eventIcon = eventCard.querySelector('.track-map__event-icon-image');
    if (eventIcon) {
      eventIcon.src = event.iconPath;
      eventIcon.alt = `${event.label} event`;
    }

    eventCard.querySelector('.track-map__event-label').textContent = event.label;
    eventCard.querySelector('.track-map__event-detail').textContent = event.detail;
    eventCard.querySelector('.track-map__event-time').textContent = event.time;
    queuePhoneNotification('event', event);
    showCard(eventCard, carMarker.getLatLng(), -82);
    setCarState(event.state);
    window.clearTimeout(state.eventHideTimeout);
    state.eventHideTimeout = window.setTimeout(() => {
      hideCard(eventCard);
    }, 2000);
  }

  function revealRouteEventIcon(id) {
    if (state.revealedRouteIcons.has(id)) return;

    const marker = routeEventMarkers.get(id);
    if (!marker) return;

    state.revealedRouteIcons.add(id);
    marker.addTo(map);

    window.requestAnimationFrame(() => {
      const markerElement = marker.getElement();
      if (markerElement) {
        markerElement.classList.add('is-visible');
      }
    });
  }

  function hideRouteEventIcon(id) {
    const marker = routeEventMarkers.get(id);
    if (!marker) return;

    state.revealedRouteIcons.delete(id);

    const markerElement = marker.getElement();
    if (markerElement) {
      markerElement.classList.remove('is-visible');
    }

    if (map.hasLayer(marker)) {
      map.removeLayer(marker);
    }
  }

  function getSectionProgress() {
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const travelDistance = Math.max(section.offsetHeight - window.innerHeight, 1);
    const scrolled = clamp(window.scrollY - sectionTop, 0, travelDistance);
    const animationDistance = Math.max(travelDistance * tripScrollPortion, 1);
    return clamp(scrolled / animationDistance, 0, 1);
  }

  function ensureStartExperience() {
    if (state.hasEntered) return;
    state.hasEntered = true;
  }

  function ensureEndExperience() {
    if (state.tripEnded) return;
    state.tripEnded = true;
    revealRouteEventIcon('trip-end');
    showCard(endCard, route[route.length - 1], -84);
  }

  function resetEndExperience() {
    if (!state.tripEnded) return;
    state.tripEnded = false;
    hideCard(endCard);
  }

  function computeSpeed(progress, segmentIndex) {
    const nextPoint = route[Math.min(segmentIndex + 1, route.length - 1)];
    const previousPoint = route[Math.max(segmentIndex - 1, 0)];
    const currentPoint = route[segmentIndex];
    const entryBearing = getBearing(previousPoint, currentPoint);
    const exitBearing = getBearing(currentPoint, nextPoint);
    const turnIntensity = Math.abs((((exitBearing - entryBearing) + 540) % 360) - 180);
    let speed = turnIntensity > 34 ? 38 : 64;

    if (progress < 0.12) speed = 26 + (progress * 170);

    for (const event of events) {
      const distance = Math.abs(progress - event.progress);
      if (distance < 0.04) {
        if (event.id === 'overspeed') speed = 92;
        if (event.id === 'hard-brake') speed = lerp(26, 18, 1 - (distance / 0.04));
        if (event.id === 'hard-left') speed = 31;
        if (event.id === 'hard-acceleration') speed = lerp(34, 78, 1 - (distance / 0.04));
      }
    }

    return clamp(speed, 18, 96);
  }

  function syncFloatingCards() {
    if (startCard.classList.contains('is-visible')) {
      showCard(startCard, route[0], -84);
    }
    if (endCard.classList.contains('is-visible')) {
      showCard(endCard, route[route.length - 1], -84);
    }
    if (eventCard.classList.contains('is-visible')) {
      showCard(eventCard, carMarker.getLatLng(), -82);
    }
  }

  function updateEvents(progress) {
    for (const event of events) {
      if (progress >= event.progress && !state.visibleEvents.has(event.id)) {
        state.visibleEvents.add(event.id);
        revealRouteEventIcon(event.id);
        renderEvent(event);
      }

      if (progress < event.progress - 0.06) {
        state.visibleEvents.delete(event.id);
        hideRouteEventIcon(event.id);
      }
    }
  }

  function updateScene(progress) {
    const routePoint = interpolateRoute(progress);
    const lookAhead = interpolateRoute(clamp(progress + 0.01, 0, 1)).latlng;
    const lookBehind = interpolateRoute(clamp(progress - 0.01, 0, 1)).latlng;
    const point = routePoint.latlng;
    const bearing = getBearing(lookBehind, lookAhead);
    const speed = computeSpeed(progress, routePoint.segmentIndex);

    carMarker.setLatLng(point);
    completedRoute.setLatLngs(buildCompletedRoute(progress, point));

    const carVisual = carMarker.getElement()?.querySelector('.track-map__car-visual');
    if (carVisual) {
      carVisual.style.transform = `rotate(${bearing}deg)`;
      carVisual.dataset.speed = String(Math.round(speed));
    }

    syncFloatingCards();
    updateEvents(progress);
    syncPhoneMockup(progress);

    if (progress >= 0.015) {
      if (!state.tripStarted) {
        state.tripStarted = true;
        queuePhoneNotification('trip-start');
        revealRouteEventIcon('trip-start');
      }
      showCard(startCard, route[0], -84);
    } else {
      state.tripStarted = false;
      hideCard(startCard);
      hideRouteEventIcon('trip-start');
    }

    if (progress >= 0.97) {
      if (!state.tripEnded) {
        queuePhoneNotification('trip-end');
        revealRouteEventIcon('trip-end');
      }
      ensureEndExperience();
    } else {
      resetEndExperience();
      hideRouteEventIcon('trip-end');
    }
  }

  function frame() {
    state.rafId = 0;
    const delta = state.targetProgress - state.currentProgress;

    if (Math.abs(delta) > 0.0008) {
      state.currentProgress += delta * 0.16;
    } else {
      state.currentProgress = state.targetProgress;
    }

    updateScene(state.currentProgress);

    if (Math.abs(state.targetProgress - state.currentProgress) > 0.0008) {
      state.rafId = window.requestAnimationFrame(frame);
    }
  }

  function requestRender() {
    if (!state.rafId) {
      state.rafId = window.requestAnimationFrame(frame);
    }
  }

  function onScroll() {
    const bounds = section.getBoundingClientRect();
    const isOnScreen = bounds.bottom > 0 && bounds.top < window.innerHeight;

    if (isOnScreen) {
      ensureStartExperience();
    }

    state.targetProgress = getSectionProgress();
    requestRender();
  }

  const intersectionObserver = new IntersectionObserver((entries) => {
    const entry = entries[0];
    if (entry && entry.isIntersecting) {
      ensureStartExperience();
      state.targetProgress = getSectionProgress();
      requestRender();
    }
  }, {
    threshold: 0.1
  });

  intersectionObserver.observe(section);

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    map.invalidateSize(false);
    applyTrackingFrame();
    state.targetProgress = getSectionProgress();
    requestRender();
  });

  map.on('move zoom', syncFloatingCards);

  upcomingRoute.bringToBack();
  completedRoute.bringToFront();
  syncPhoneMockup(0);
  onScroll();
})();

/**
 * ============================================================
 * MAP INITIALIZATION - TrackPro GPS Solutions
 *
 * File: js/map.js
 * Purpose: Initializes an interactive Leaflet.js map on the
 *          Contact page showing the company office location.
 *          Includes custom marker styling and popup info.
 *          Uses OpenStreetMap tiles (free, no API key needed).
 *
 * Requires: Leaflet.js loaded via CDN
 * ============================================================
 */

(function () {
  const mapContainer = document.getElementById('map');
  if (!mapContainer) return;

  if (typeof L === 'undefined') {
    console.warn('[map.js] Leaflet.js is not loaded.');
    mapContainer.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:center;height:100%;
        background:#F6F4FF;color:#4B5563;font-family:sans-serif;font-size:14px;border-radius:24px;">
        Map loading failed. Please enable JavaScript.
      </div>`;
    return;
  }

  const office = {
    lat: 29.731965,
    lng: -95.515839,
    title: 'Qarhami Location',
    label: '9494 Southwest Fwy Suite 450-Q',
    address: '9494 Southwest Fwy Suite 450-Q, Houston, TX 77074, USA'
  };

  const map = L.map(mapContainer, {
    center: [office.lat, office.lng],
    zoom: 14,
    zoomControl: false,
    scrollWheelZoom: false,
    dragging: true,
    attributionControl: false
  });

  L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    subdomains: 'abcd',
    maxZoom: 19
  }).addTo(map);

  const pinIcon = L.divIcon({
    className: 'lp-office-pin',
    html: `
      <span class="lp-office-pin-dot"></span>
    `,
    iconSize: [50, 68],
    iconAnchor: [25, 62],
    popupAnchor: [42, -20]
  });

  const smallPinIcon = L.divIcon({
    className: 'lp-office-pin lp-office-pin-small',
    html: `
      <span class="lp-office-pin-dot"></span>
    `,
    iconSize: [42, 58],
    iconAnchor: [21, 52]
  });

  const popupHtml = `
    <div class="lp-map-popup-card">
      <h4>${office.title}</h4>
      <p class="lp-map-popup-line">${office.label}</p>
      <p class="lp-map-popup-line">${office.address}</p>
    </div>
  `;

  const mainMarker = L.marker([office.lat, office.lng], { icon: pinIcon }).addTo(map);
  mainMarker.bindPopup(popupHtml, {
    closeButton: false,
    autoClose: false,
    closeOnClick: false,
    className: 'lp-map-popup',
    offset: [18, -10],
    maxWidth: 320
  }).openPopup();

})();
