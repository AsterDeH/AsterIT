(function () {
  "use strict";

  const storageKey = "asterit-ethiopia-smart-taxi";
  const downloadUnlockKey = "asterit-smart-taxi-app-unlocked";
  const state = {
    language: (["am", "sv", "en"].includes(localStorage.getItem("asterit-language") || "") ? localStorage.getItem("asterit-language") : "en"),
    theme: localStorage.getItem("asterit-tax-theme") || "light",
    settings: { startFare: 25, perKm: 12, waitingPerMinute: 3 },
    trips: [],
    expenses: [],
    activeTrip: null,
    watchId: null,
    waitingInterval: null,
    lastPosition: null,
    waitingSeconds: 0,
    elapsedInterval: null
  };

  const copy = {
    en: {
      "offline-ready":"Offline ready","meter":"Taximeter","trips":"Trips","payments":"Payments","reports":"Reports","tax-settings":"Tax settings",
      "current-fare":"CURRENT FARE","ready":"Ready","running":"Running","ended":"Ended","distance":"Distance","time":"Time","waiting":"Waiting",
      "start-place":"Start place","destination":"Destination","fixed-price":"Agreed fixed price","use-meter":"Use meter","start-trip":"START TRIP",
      "stop-trip":"END TRIP","show-fare":"SHOW FARE","record-payment":"RECORD PAYMENT","create-receipt":"CREATE RECEIPT",
      "gps-ready":"GPS ready. Outdoor location gives the best result.","route-map":"ROUTE MAP","waiting-gps":"Waiting for GPS","start-wait":"Start waiting","stop-wait":"Stop waiting",
      "estimated-time":"Estimated time","estimated-fare":"Estimated fare","trip-history":"TRIP HISTORY","your-trips":"Your trips","export":"Export",
      "payment-overview":"Payment overview","add-expense":"Add expense","today-revenue":"Today's revenue","cash":"Cash","digital":"Digital","unpaid":"Unpaid trips",
      "driver-overview":"Driver overview","today":"Today","week":"This week","month":"This month","expenses":"Expenses","expense-description":"Fuel, parking, service, repairs and other vehicle costs.",
      "payment":"PAYMENT","payment-method":"Payment method","reference":"Payment reference","save-payment":"SAVE PAYMENT","expense":"EXPENSE","expense-category":"Category",
      "expense-amount":"Amount","expense-note":"Note","save-expense":"SAVE EXPENSE","start-fare":"Start fare","price-km":"Price per km","waiting-rate":"Waiting per minute","save-settings":"SAVE SETTINGS",
      "fuel":"Fuel","parking":"Parking","service":"Service","repair":"Repair","other":"Other","gps-unavailable":"GPS unavailable. Keep the app open and retry outdoors.","gps-low":"Location accuracy is low. Distance update paused.",
      "trip-saved":"Trip saved locally.","payment-saved":"Payment saved locally.","receipt":"RECEIPT","driver":"Driver","vehicle":"Vehicle","date":"Date","start":"Start","destination":"Destination",
      "route-distance":"Distance","fare":"Fare","method":"Payment method","status":"Status","receipt-number":"Receipt number","paid":"Paid","unpaid-status":"Unpaid","digital-verified":"Digital - manually recorded"
    },
    am: {
      "offline-ready":"ከመስመር ውጭ ዝግጁ","meter":"ታክሲ ሜትር","trips":"ጉዞዎች","payments":"ክፍያዎች","reports":"ሪፖርቶች","tax-settings":"የታክስ ቅንብሮች",
      "current-fare":"አሁን ያለው ታሪፍ","ready":"ዝግጁ","running":"በሂደት ላይ","ended":"ተጠናቋል","distance":"ርቀት","time":"ጊዜ","waiting":"የመጠበቅ ጊዜ",
      "start-place":"መነሻ ቦታ","destination":"መድረሻ","fixed-price":"የተስማማ ዋጋ","use-meter":"ሜትር ተጠቀም","start-trip":"ጉዞ ጀምር","stop-trip":"ጉዞ አቁም",
      "show-fare":"ዋጋ አሳይ","record-payment":"ክፍያ ቅዳ","create-receipt":"ደረሰኝ ፍጠር","gps-ready":"GPS ዝግጁ ነው። በውጭ ቦታ የተሻለ ውጤት አለው።",
      "route-map":"የመንገድ ካርታ","waiting-gps":"GPS በመጠበቅ ላይ","start-wait":"መጠበቅ ጀምር","stop-wait":"መጠበቅ አቁም","estimated-time":"የሚጠበቅ ጊዜ","estimated-fare":"የሚጠበቅ ዋጋ",
      "trip-history":"የጉዞ ታሪክ","your-trips":"የእርስዎ ጉዞዎች","export":"ላክ","payment-overview":"የክፍያ አጠቃላይ","add-expense":"ወጪ ጨምር","today-revenue":"የዛሬ ገቢ","cash":"ተቀባይ",
      "digital":"ዲጂታል","unpaid":"ያልተከፈሉ ጉዞዎች","driver-overview":"የአሽከርካሪ አጠቃላይ","today":"ዛሬ","week":"ይህ ሳምንት","month":"ይህ ወር","expenses":"ወጪዎች",
      "expense-description":"ነዳጅ፣ ማቆሚያ፣ ጥገና፣ ጥገና እና ሌሎች የመኪና ወጪዎች።","payment":"ክፍያ","payment-method":"የክፍያ ዘዴ","reference":"የክፍያ ማጣቀሻ","save-payment":"ክፍያ አስቀምጥ",
      "expense":"ወጪ","expense-category":"ምድብ","expense-amount":"መጠን","expense-note":"ማስታወሻ","save-expense":"ወጪ አስቀምጥ","start-fare":"የመነሻ ዋጋ","price-km":"ዋጋ በኪሎሜትር","waiting-rate":"የመጠበቅ ዋጋ በደቂቃ",
      "save-settings":"ቅንብሮችን አስቀምጥ","fuel":"ነዳጅ","parking":"ማቆሚያ","service":"ጥገና","repair":"ጥገና","other":"ሌላ",
      "gps-unavailable":"GPS አይገኝም። መተግበሪያውን ክፍት ይዘው ወደ ውጭ ይሂዱ።","gps-low":"የቦታ ትክክለኛነት ዝቅተኛ ነው። ርቀት አልተዘመነም።",
      "trip-saved":"ጉዞ በመሣሪያው ተቀምጧል።","payment-saved":"ክፍያ በመሣሪያው ተቀምጧል።","receipt":"ደረሰኝ","driver":"አሽከርካሪ","vehicle":"ተሽከርካሪ","date":"ቀን","start":"መነሻ","destination":"መድረሻ",
      "route-distance":"ርቀት","fare":"ዋጋ","method":"የክፍያ ዘዴ","status":"ሁኔታ","receipt-number":"የደረሰኝ ቁጥር","paid":"ተከፍሏል","unpaid-status":"ያልተከፈለ","digital-verified":"ዲጂታል - በእጅ ተመዝግቧል"
    }
  };

  function el(id) { return document.getElementById(id); }
  function text(key) { return copy[state.language][key] || copy.en[key] || key; }
  function money(value) { return Number(value || 0).toFixed(2) + " ETB"; }
  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, char => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;" }[char]));
  }

  function load() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || "null");
      if (saved) {
        state.settings = saved.settings || state.settings;
        state.trips = saved.trips || [];
        state.expenses = saved.expenses || [];
      }
    } catch (_) {}
  }

  function save() {
    localStorage.setItem(storageKey, JSON.stringify({
      settings: state.settings,
      trips: state.trips,
      expenses: state.expenses
    }));
  }

  function applyLanguage() {
    document.documentElement.lang = state.language === "am" ? "am" : "en";
    document.querySelectorAll("[data-i18n]").forEach(node => {
      const key = node.dataset.i18n;
      node.textContent = text(key);
    });
    el("language-toggle").textContent = "AM / SV / EN";
    el("language-toggle").setAttribute("aria-label", "Switch language: AM / SV / EN");
    renderAll();
  }

  function applyTheme() {
    document.body.classList.toggle("taxi-theme-dark", state.theme === "dark");
    el("theme-toggle").setAttribute("aria-label", state.theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  }

  function haversine(a, b) {
    const rad = Math.PI / 180;
    const dLat = (b.lat - a.lat) * rad;
    const dLon = (b.lon - a.lon) * rad;
    const lat1 = a.lat * rad;
    const lat2 = b.lat * rad;
    const sinLat = Math.sin(dLat / 2);
    const sinLon = Math.sin(dLon / 2);
    const h = sinLat * sinLat + Math.cos(lat1) * Math.cos(lat2) * sinLon * sinLon;
    return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  }

  function calculateFare(trip) {
    if (trip.fixedFare !== null && trip.fixedFare !== undefined && trip.fixedFare !== "") {
      return Math.max(0, Number(trip.fixedFare));
    }
    return state.settings.startFare + trip.distanceKm * state.settings.perKm + trip.waitingSeconds / 60 * state.settings.waitingPerMinute;
  }

  function formatDuration(seconds) {
    const total = Math.max(0, Math.floor(seconds));
    const minutes = Math.floor(total / 60);
    const remaining = total % 60;
    return String(minutes).padStart(2, "0") + ":" + String(remaining).padStart(2, "0");
  }

  function startTrip() {
    if (state.activeTrip?.endedAt) {
      state.activeTrip = null;
      el("ended-actions").hidden = true;
      resetLiveValues();
    }
    if (state.activeTrip) return;
    const fixed = el("fixed-fare").value.trim();
    state.activeTrip = {
      id: "EST-" + Date.now(),
      startedAt: new Date().toISOString(),
      endedAt: null,
      startPlace: el("start-place").value.trim(),
      destination: el("destination-place").value.trim(),
      distanceKm: 0,
      waitingSeconds: 0,
      elapsedSeconds: 0,
      fixedFare: fixed === "" ? null : Number(fixed),
      route: [],
      payment: null
    };
    state.lastPosition = null;
    state.waitingSeconds = 0;
    updateStatus("running");
    el("start-trip").hidden = true;
    el("stop-trip").hidden = false;
    el("wait-toggle").hidden = false;
    el("ended-actions").hidden = true;
    el("gps-message").textContent = text("gps-ready");
    updateLiveValues();

    state.elapsedInterval = window.setInterval(() => {
      if (!state.activeTrip) return;
      state.activeTrip.elapsedSeconds += 1;
      if (state.waitingSeconds > 0) state.activeTrip.waitingSeconds += 1;
      updateLiveValues();
    }, 1000);

    startGps();
  }

  function stopTrip() {
    if (!state.activeTrip) return;
    window.clearInterval(state.elapsedInterval);
    if (state.watchId !== null && navigator.geolocation) navigator.geolocation.clearWatch(state.watchId);
    state.watchId = null;
    stopWaiting();
    state.activeTrip.endedAt = new Date().toISOString();
    state.activeTrip.fare = calculateFare(state.activeTrip);
    updateStatus("ended");
    el("start-trip").hidden = false;
    el("stop-trip").hidden = true;
    el("wait-toggle").hidden = true;
    el("ended-actions").hidden = false;
    el("gps-message").textContent = text("trip-saved");
    updateLiveValues();
    const savedTrip = Object.assign({}, state.activeTrip);
    savedTrip.payment = savedTrip.payment || { method: "unpaid", reference: "", status: "unpaid", recordedAt: null };
    const existing = state.trips.findIndex(trip => trip.id === savedTrip.id);
    if (existing >= 0) state.trips[existing] = savedTrip;
    else state.trips.unshift(savedTrip);
    save();
  }

  function saveEndedTrip() {
    if (!state.activeTrip || !state.activeTrip.endedAt) return;
    const trip = Object.assign({}, state.activeTrip);
    trip.fare = calculateFare(trip);
    trip.destination = trip.destination || text("destination");
    trip.startPlace = trip.startPlace || text("start");
    trip.payment = trip.payment || { method: "unpaid", reference: "", status: "unpaid", recordedAt: null };
    state.trips.unshift(trip);
    save();
    state.activeTrip = null;
    el("ended-actions").hidden = true;
    el("gps-message").textContent = text("trip-saved");
    updateStatus("ready");
    el("start-place").value = "";
    el("destination-place").value = "";
    el("fixed-fare").value = "";
    resetLiveValues();
    renderAll();
  }

  function updateStatus(status) {
    const statusNode = el("trip-status");
    statusNode.className = "trip-status " + (status === "ready" ? "is-ready" : status === "running" ? "is-running" : "is-ended");
    statusNode.querySelector("span").textContent = text(status);
  }

  function resetLiveValues() {
    el("live-fare").innerHTML = '0.00 <span>ETB</span>';
    el("live-distance").textContent = "0.0 km";
    el("live-time").textContent = "00:00";
    el("live-waiting").textContent = "00:00";
    el("estimate-time").textContent = "-- min";
    el("estimate-fare").textContent = "0.00 ETB";
    drawRoute([]);
  }

  function updateLiveValues() {
    const trip = state.activeTrip;
    if (!trip) return;
    const fare = calculateFare(trip);
    el("live-fare").innerHTML = fare.toFixed(2) + " <span>ETB</span>";
    el("live-distance").textContent = trip.distanceKm.toFixed(1) + " km";
    el("live-time").textContent = formatDuration(trip.elapsedSeconds);
    el("live-waiting").textContent = formatDuration(trip.waitingSeconds);
    el("estimate-time").textContent = trip.distanceKm > 0 ? Math.max(1, Math.round(trip.distanceKm / 0.4)) + " min" : "-- min";
    el("estimate-fare").textContent = money(fare);
  }

  function startGps() {
    if (!navigator.geolocation) {
      el("gps-message").textContent = text("gps-unavailable");
      el("gps-quality").textContent = "No GPS";
      return;
    }
    state.watchId = navigator.geolocation.watchPosition(position => {
      if (!state.activeTrip) return;
      const point = { lat: position.coords.latitude, lon: position.coords.longitude, accuracy: position.coords.accuracy, at: Date.now() };
      el("gps-quality").textContent = point.accuracy <= 20 ? "GPS good" : point.accuracy <= 35 ? "GPS fair" : "GPS weak";
      if (point.accuracy > 35) {
        el("gps-message").textContent = text("gps-low");
        return;
      }
      if (!state.lastPosition) {
        state.lastPosition = point;
        state.activeTrip.route.push(point);
      } else {
        const step = haversine(state.lastPosition, point);
        const elapsed = (point.at - state.lastPosition.at) / 1000;
        const unrealisticJump = elapsed > 0 && step / elapsed > 0.050;
        if (step >= 0.008 && !unrealisticJump) {
          state.activeTrip.distanceKm += step;
          state.lastPosition = point;
          state.activeTrip.route.push(point);
        } else if (step > 0.001 && point.accuracy < state.lastPosition.accuracy) {
          state.lastPosition = point;
        }
      }
      el("gps-message").textContent = text("gps-ready");
      updateLiveValues();
      drawRoute(state.activeTrip.route);
    }, error => {
      el("gps-message").textContent = text("gps-unavailable");
      el("gps-quality").textContent = "GPS unavailable";
    }, { enableHighAccuracy: true, maximumAge: 2000, timeout: 10000 });
  }

  function toggleWaiting() {
    if (state.waitingInterval) {
      stopWaiting();
    } else {
      state.waitingSeconds = 1;
      el("wait-toggle").textContent = text("stop-wait");
      state.waitingInterval = window.setInterval(() => {
        state.waitingSeconds += 1;
      }, 1000);
    }
  }

  function stopWaiting() {
    if (state.waitingInterval) window.clearInterval(state.waitingInterval);
    state.waitingInterval = null;
    state.waitingSeconds = 0;
    el("wait-toggle").textContent = text("start-wait");
  }

  function drawRoute(route) {
    const canvas = el("route-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    if (canvas.width !== Math.round(rect.width * dpr) || canvas.height !== Math.round(rect.height * dpr)) {
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
    }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = rect.width;
    const h = rect.height;
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = "#edf4f1";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = "rgba(73,112,101,.12)";
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 34) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = 0; y < h; y += 34) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.strokeStyle = "rgba(73,112,101,.18)";
    ctx.setLineDash([5, 8]);
    ctx.beginPath(); ctx.moveTo(w * .18, h * .74); ctx.bezierCurveTo(w * .38, h * .58, w * .48, h * .82, w * .72, h * .62); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w * .42, h * .16); ctx.bezierCurveTo(w * .55, h * .34, w * .66, h * .22, w * .86, h * .38); ctx.stroke();
    ctx.setLineDash([]);

    if (!route.length) {
      ctx.fillStyle = "#91a49d";
      ctx.beginPath(); ctx.arc(w / 2, h / 2, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fff";
      ctx.beginPath(); ctx.arc(w / 2, h / 2, 3, 0, Math.PI * 2); ctx.fill();
      return;
    }
    const lats = route.map(p => p.lat);
    const lons = route.map(p => p.lon);
    const minLat = Math.min(...lats), maxLat = Math.max(...lats);
    const minLon = Math.min(...lons), maxLon = Math.max(...lons);
    const latRange = Math.max(maxLat - minLat, .0002);
    const lonRange = Math.max(maxLon - minLon, .0002);
    const points = route.map(p => ({
      x: 30 + ((p.lon - minLon) / lonRange) * (w - 60),
      y: h - 30 - ((p.lat - minLat) / latRange) * (h - 60)
    }));
    ctx.strokeStyle = "#277e68";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    points.forEach((p, index) => index ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y));
    ctx.stroke();
    const last = points[points.length - 1];
    ctx.fillStyle = "#102d3a";
    ctx.beginPath(); ctx.arc(last.x, last.y, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#54cfaf";
    ctx.beginPath(); ctx.arc(last.x, last.y, 4, 0, Math.PI * 2); ctx.fill();
  }

  function openDialog(id) { el(id).hidden = false; }
  function closeDialog(id) { el(id).hidden = true; }

  function recordPayment() {
    if (!state.activeTrip || !state.activeTrip.endedAt) return;
    el("payment-fare").textContent = money(calculateFare(state.activeTrip));
    openDialog("payment-dialog");
  }

  function savePayment() {
    if (!state.activeTrip) return;
    const method = el("payment-method").value;
    const reference = el("payment-reference").value.trim();
    if (method === "digital" && !reference) {
      el("gps-message").textContent = state.language === "am" ? "የዲጂታል ክፍያ ማጣቀሻ ያስፈልጋል።" : "A digital payment reference is required.";
      el("payment-reference").focus();
      return;
    }
    state.activeTrip.payment = {
      method,
      reference,
      status: "paid",
      recordedAt: new Date().toISOString()
    };
    const existing = state.trips.findIndex(trip => trip.id === state.activeTrip.id);
    if (existing >= 0) state.trips[existing] = Object.assign({}, state.activeTrip);
    save();
    closeDialog("payment-dialog");
    el("gps-message").textContent = text("payment-saved");
    unlockAppDownload();
    renderAll();
  }

  function unlockAppDownload() {
    localStorage.setItem(downloadUnlockKey, "true");
    refreshDownloadUnlock();
  }

  function refreshDownloadUnlock() {
    const hasPaidTrip = state.trips.some(trip => trip.payment && trip.payment.status === "paid");
    const unlocked = localStorage.getItem(downloadUnlockKey) === "true" || hasPaidTrip;
    const dialogButton = el("download-ready-app");
    const paymentsButton = el("payments-download-app");
    if (dialogButton) dialogButton.hidden = !unlocked;
    if (paymentsButton) paymentsButton.hidden = !unlocked;
  }

  function downloadReadyApp() {
    const link = document.createElement("a");
    link.href = "ethiopia-smart-taxi-ready.zip";
    link.download = "Ethiopia-Smart-Taxi-Ready-App.zip";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function createReceipt() {
    const trip = state.activeTrip;
    if (!trip || !trip.endedAt) return;
    if (!trip.payment) trip.payment = { method: "unpaid", reference: "", status: "unpaid", recordedAt: null };
    const receiptNumber = "EST-" + new Date(trip.endedAt).toISOString().slice(0,10).replace(/-/g,"") + "-" + trip.id.slice(-5);
    const paidLabel = trip.payment.status === "paid" ? text("paid") : text("unpaid-status");
    const receipt = el("receipt");
    receipt.hidden = false;
    receipt.innerHTML =
      "<header><div><p class='taxi-kicker'>ETHIOPIA SMART TAXI</p><h1>" + text("receipt") + "</h1></div><strong>" + receiptNumber + "</strong></header>" +
      "<dl><dt>" + text("driver") + "</dt><dd>________________</dd><dt>" + text("vehicle") + "</dt><dd>________________</dd>" +
      "<dt>" + text("date") + "</dt><dd>" + new Date(trip.endedAt).toLocaleString() + "</dd><dt>" + text("start") + "</dt><dd>" + escapeHtml(trip.startPlace || "-") + "</dd>" +
      "<dt>" + text("destination") + "</dt><dd>" + escapeHtml(trip.destination || "-") + "</dd><dt>" + text("route-distance") + "</dt><dd>" + trip.distanceKm.toFixed(2) + " km</dd>" +
      "<dt>" + text("method") + "</dt><dd>" + (trip.payment.method === "digital" ? text("digital") : trip.payment.method === "cash" ? text("cash") : paidLabel) + "</dd>" +
      "<dt>" + text("status") + "</dt><dd>" + paidLabel + "</dd></dl>" +
      "<div class='receipt-total'><strong>" + text("fare") + ": " + money(calculateFare(trip)) + "</strong></div>";
    receipt.scrollIntoView({ behavior: "smooth", block:"start" });
    const existing = state.trips.findIndex(item => item.id === trip.id);
    if (existing >= 0) state.trips[existing] = Object.assign({}, trip);
    save();
    renderAll();
    window.setTimeout(() => window.print(), 300);
  }

  function saveSettings() {
    state.settings.startFare = Number(el("setting-start-fare").value || 0);
    state.settings.perKm = Number(el("setting-per-km").value || 0);
    state.settings.waitingPerMinute = Number(el("setting-waiting").value || 0);
    save();
    closeDialog("settings-dialog");
    if (state.activeTrip) updateLiveValues();
  }

  function saveExpense() {
    const amount = Number(el("expense-amount").value || 0);
    if (amount <= 0) return;
    state.expenses.unshift({
      id:"EXP-"+Date.now(),
      category:el("expense-category").value,
      amount,
      note:el("expense-note").value.trim(),
      createdAt:new Date().toISOString()
    });
    el("expense-amount").value = "";
    el("expense-note").value = "";
    save();
    closeDialog("expense-dialog");
    renderAll();
  }

  function sameDay(a, b) { return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate(); }
  function inCurrentWeek(date, now) {
    const start = new Date(now);
    start.setHours(0,0,0,0);
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    return date >= start && date <= now;
  }

  function renderAll() {
    renderTrips();
    renderPayments();
    renderReports();
    refreshDownloadUnlock();
  }

  function renderTrips() {
    const list = el("trip-list");
    if (!state.trips.length) {
      list.innerHTML = '<div class="taxi-empty">' + escapeHtml(text("trip-history")) + '</div>';
      return;
    }
    list.innerHTML = state.trips.map(trip => {
      const date = new Date(trip.endedAt || trip.startedAt);
      const paid = trip.payment && trip.payment.status === "paid";
      return '<article class="taxi-list-item"><div class="taxi-list-icon">' + escapeHtml(date.toLocaleDateString().slice(0,5)) + '</div><div><h3>' + escapeHtml(trip.startPlace || "-") + " → " + escapeHtml(trip.destination || "-") + '</h3><p>' + escapeHtml(date.toLocaleString()) + " · " + trip.distanceKm.toFixed(2) + " km</p></div><strong>" + money(trip.fare) + '<span>' + (paid ? text("paid") : text("unpaid-status")) + "</span></strong></article>";
    }).join("");
  }

  function renderPayments() {
    const now = new Date();
    const todayTrips = state.trips.filter(trip => sameDay(new Date(trip.endedAt || trip.startedAt), now));
    const paidToday = todayTrips.filter(trip => trip.payment && trip.payment.status === "paid");
    const cash = paidToday.filter(trip => trip.payment.method === "cash").reduce((sum, trip) => sum + Number(trip.fare || 0), 0);
    const digital = paidToday.filter(trip => trip.payment.method === "digital").reduce((sum, trip) => sum + Number(trip.fare || 0), 0);
    el("today-revenue").textContent = money(cash + digital);
    el("cash-total").textContent = money(cash);
    el("digital-total").textContent = money(digital);
    el("unpaid-total").textContent = String(state.trips.filter(trip => !trip.payment || trip.payment.status !== "paid").length);
    const list = el("payment-list");
    if (!state.trips.length) {
      list.innerHTML = '<div class="taxi-empty">' + escapeHtml(text("payment-overview")) + '</div>';
      return;
    }
    list.innerHTML = state.trips.map(trip => {
      const paid = trip.payment && trip.payment.status === "paid";
      const method = paid ? (trip.payment.method === "digital" ? text("digital") : text("cash")) : text("unpaid-status");
      return '<article class="taxi-list-item"><div class="taxi-list-icon">' + (paid ? "✓" : "!") + '</div><div><h3>' + escapeHtml(trip.id) + '</h3><p>' + escapeHtml(trip.payment?.reference || method) + '</p></div><strong>' + money(trip.fare) + '<span>' + method + "</span></strong></article>";
    }).join("");
  }

  function renderReports() {
    const now = new Date();
    const todayTrips = state.trips.filter(trip => sameDay(new Date(trip.endedAt || trip.startedAt), now));
    const weekTrips = state.trips.filter(trip => inCurrentWeek(new Date(trip.endedAt || trip.startedAt), now));
    const monthTrips = state.trips.filter(trip => {
      const date = new Date(trip.endedAt || trip.startedAt);
      return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
    });
    const weekRevenue = weekTrips.reduce((sum, trip) => sum + Number(trip.fare || 0), 0);
    const monthRevenue = monthTrips.reduce((sum, trip) => sum + Number(trip.fare || 0), 0);
    const monthExpenses = state.expenses.filter(expense => {
      const date = new Date(expense.createdAt);
      return date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth();
    }).reduce((sum, expense) => sum + Number(expense.amount || 0), 0);
    el("today-rides").textContent = String(todayTrips.length);
    el("today-km").textContent = todayTrips.reduce((sum, trip) => sum + Number(trip.distanceKm || 0), 0).toFixed(1) + " km";
    el("week-revenue").textContent = money(weekRevenue);
    el("week-rides").textContent = weekTrips.length + (state.language === "am" ? " ጉዞዎች" : " trips");
    el("month-revenue").textContent = money(monthRevenue);
    el("month-net").textContent = "Net " + money(monthRevenue - monthExpenses);
    el("expense-list").innerHTML = state.expenses.length ? state.expenses.slice(0,12).map(expense =>
      '<div class="expense-row"><div><b>' + text(expense.category) + '</b><br><span>' + escapeHtml(expense.note || new Date(expense.createdAt).toLocaleDateString()) + '</span></div><strong>' + money(expense.amount) + '</strong></div>'
    ).join("") : '<div class="taxi-empty">' + escapeHtml(text("expenses")) + '</div>';
  }

  function switchView(view) {
    document.querySelectorAll(".taxi-nav button").forEach(button => button.classList.toggle("is-active", button.dataset.view === view));
    document.querySelectorAll(".taxi-view").forEach(section => { section.hidden = section.id !== view + "-view"; });
  }

  function exportTrips() {
    const data = { exportedAt: new Date().toISOString(), settings: state.settings, trips: state.trips, expenses: state.expenses };
    const blob = new Blob([JSON.stringify(data,null,2)], { type:"application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ethiopia-smart-taxi-export.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  function networkChanged() {
    const node = el("network-status");
    node.classList.toggle("is-offline", !navigator.onLine);
    node.querySelector("span").textContent = navigator.onLine ? text("offline-ready") : (state.language === "am" ? "ከመስመር ውጭ" : "Offline");
  }

  load();
  el("setting-start-fare").value = state.settings.startFare;
  el("setting-per-km").value = state.settings.perKm;
  el("setting-waiting").value = state.settings.waitingPerMinute;
  applyLanguage();
  applyTheme();
  resetLiveValues();

  document.addEventListener("asterit-language-change", (event) => {
    const nextLanguage = event.detail?.language;
    if (["am", "sv", "en"].includes(nextLanguage)) {
      state.language = nextLanguage;
      applyLanguage();
    }
  });
  el("theme-toggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("asterit-tax-theme", state.theme);
    applyTheme();
  });
  document.querySelectorAll(".taxi-nav button").forEach(button => button.addEventListener("click", () => switchView(button.dataset.view)));
  el("start-trip").addEventListener("click", startTrip);
  el("stop-trip").addEventListener("click", stopTrip);
  el("show-fare").addEventListener("click", () => {
    if (state.activeTrip) el("live-fare").focus?.();
  });
  el("record-payment").addEventListener("click", recordPayment);
  el("create-receipt").addEventListener("click", createReceipt);
  el("wait-toggle").addEventListener("click", toggleWaiting);
  el("clear-fixed-fare").addEventListener("click", () => { el("fixed-fare").value = ""; updateLiveValues(); });
  el("fixed-fare").addEventListener("input", () => { if (state.activeTrip) updateLiveValues(); });
  el("save-payment").addEventListener("click", savePayment);
  el("save-expense").addEventListener("click", saveExpense);
  el("save-settings").addEventListener("click", saveSettings);
  el("export-trips").addEventListener("click", exportTrips);
  el("download-ready-app").addEventListener("click", downloadReadyApp);
  el("payments-download-app").addEventListener("click", downloadReadyApp);
  el("add-expense").addEventListener("click", () => openDialog("expense-dialog"));
  el("settings-button").addEventListener("click", () => openDialog("settings-dialog"));
  document.querySelectorAll("[data-close-dialog]").forEach(button => button.addEventListener("click", () => closeDialog("payment-dialog")));
  document.querySelectorAll("[data-close-expense]").forEach(button => button.addEventListener("click", () => closeDialog("expense-dialog")));
  document.querySelectorAll("[data-close-settings]").forEach(button => button.addEventListener("click", () => closeDialog("settings-dialog")));
  window.addEventListener("online", networkChanged);
  window.addEventListener("offline", networkChanged);
  window.addEventListener("resize", () => drawRoute(state.activeTrip?.route || []));
  networkChanged();
  if (window.location.hash === "#payments") switchView("payments");

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => navigator.serviceWorker.register("taxi-sw.js").catch(() => {}));
  }
})();
