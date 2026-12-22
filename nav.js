"use strict";
// Live walking navigation on top of the route built by script.js.
let navData = null; // { place, steps, line: [[lon, lat], ...] }
const nav = { watch: null, lock: null, along: [], turns: [], next: 0, warned: false, off: 0, last: 0, rerouting: false, text: "", weakAt: 0 };
const L2 = (ru, en) => (LANG === "ru" ? ru : en);

const navBox = document.createElement("div");
navBox.innerHTML = `<p style="font-size:1.4em;font-weight:700"></p><div class="route-actions"><button type="button" class="btn btn-primary"></button><button type="button" class="btn btn-secondary"></button></div>`;
const [navText, navStart, navRepeat] = [navBox.querySelector("p"), ...navBox.querySelectorAll("button")];
navStart.textContent = L2("▶ Начать навигацию", "▶ Start navigation");
navRepeat.textContent = L2("Повторить подсказку", "Repeat instruction");
document.getElementById("routeResults").prepend(navBox);

function navSay(message) { nav.text = message; navText.textContent = message; say(message); }

// Position projected onto the route: metres from the line and metres travelled along it.
function project(point) {
  const k = 111320 * Math.cos(point[0] * Math.PI / 180);
  const xy = ([lon, lat]) => [(lon - point[1]) * k, (lat - point[0]) * 110540];
  let best = { off: Infinity, along: 0 };
  for (let i = 1; i < navData.line.length; i++) {
    const [ax, ay] = xy(navData.line[i - 1]), [bx, by] = xy(navData.line[i]);
    const dx = bx - ax, dy = by - ay, length = Math.hypot(dx, dy);
    const t = length ? Math.max(0, Math.min(1, -(ax * dx + ay * dy) / (length * length))) : 0;
    const off = Math.hypot(ax + t * dx, ay + t * dy);
    if (off < best.off) best = { off, along: nav.along[i - 1] + t * length };
  }
  return best;
}

function prepare() {
  nav.along = [0];
  for (let i = 1; i < navData.line.length; i++) {
    const [a, b] = [navData.line[i - 1], navData.line[i]];
    nav.along.push(nav.along[i - 1] + distanceMeters([a[1], a[0]], [b[1], b[0]]));
  }
  nav.turns = navData.steps.filter((s) => s.maneuver?.location && !["depart", "arrive"].includes(s.maneuver.type))
    .map((s) => ({ along: project([s.maneuver.location[1], s.maneuver.location[0]]).along, text: tr(instruction({ ...s, distance: 0 })) }));
  nav.next = 0; nav.warned = false; nav.off = 0;
}

function onPosition({ coords }) {
  if (nav.rerouting) return;
  const here = [coords.latitude, coords.longitude];
  userPosition = here;
  if (map) {
    if (locationMarker) map.removeLayer(locationMarker);
    locationMarker = L.circleMarker(here, { radius: 10, color: "#0b223b", fillColor: "#a5e2d2", fillOpacity: 1 }).addTo(map);
    map.setView(here, 17, { animate: false });
  }
  if (coords.accuracy > 40) {
    if (Date.now() - nav.weakAt > 30000) { nav.weakAt = Date.now(); navSay(L2("Слабый сигнал GPS. Подсказки приостановлены, будьте осторожны.", "Weak GPS signal. Guidance is paused, take care.")); }
    return;
  }
  const { off, along } = project(here);
  if (distanceMeters(here, [navData.place.lat, navData.place.lon]) < 20) {
    navSay(L2("Место назначения рядом. Навигация завершена.", "The destination is close. Navigation finished."));
    return stopNav(false);
  }
  nav.off = off > Math.max(35, coords.accuracy) ? nav.off + 1 : 0;
  if (nav.off >= 3 && Date.now() - nav.last > 30000) return reroute(here);
  if (nav.off) return;
  while (nav.turns[nav.next] && along > nav.turns[nav.next].along + 10) { nav.next++; nav.warned = false; }
  const turn = nav.turns[nav.next];
  const left = Math.round(((turn ? turn.along : nav.along.at(-1)) - along) / 5) * 5;
  if (turn && left <= 15) {
    navSay(L2("Сейчас: ", "Now: ") + turn.text);
    nav.next++; nav.warned = false;
  } else if (turn && left <= 50 && !nav.warned) {
    nav.warned = true;
    navSay(L2(`Через ${left} метров: `, `In ${left} metres: `) + turn.text);
  } else {
    navText.textContent = turn ? L2(`Через ${left} м: `, `In ${left} m: `) + turn.text : L2(`До цели ${left} м`, `${left} m to the destination`);
  }
}

async function reroute(here) {
  nav.rerouting = true; nav.last = Date.now();
  navSay(L2("Вы ушли с маршрута. Перестраиваю.", "You left the route. Recalculating."));
  const old = navData;
  navData = null;
  await planRoute(old.place, here);
  if (!nav.rerouting) return; // stopped by the person meanwhile
  nav.rerouting = false;
  if (navData) prepare();
  else { navData = old; nav.off = 0; navSay(L2("Не удалось перестроить маршрут. Остановитесь и проверьте путь.", "Could not recalculate. Stop and check your way.")); }
}

async function startNav() {
  if (nav.watch !== null) return;
  if (!navData) return navSay(L2("Сначала постройте маршрут.", "Build a route first."));
  if (!navigator.geolocation || !window.isSecureContext) return navSay(L2("Навигации нужна геолокация и адрес HTTPS.", "Navigation needs location access over HTTPS."));
  $("#routeStart").value = "gps";
  prepare();
  nav.last = 0;
  navSay(L2("Навигация начата. Не выключайте экран. Переходы и препятствия не проверяются.", "Navigation started. Keep the screen on. Crossings and obstacles are not checked."));
  navStart.textContent = L2("■ Остановить навигацию", "■ Stop navigation");
  nav.watch = navigator.geolocation.watchPosition(onPosition, (error) => {
    if (error.code === 1) { navSay(L2("Нет доступа к геолокации.", "Location access denied.")); stopNav(false); }
    else navText.textContent = L2("Ищу сигнал GPS…", "Looking for GPS signal…");
  }, { enableHighAccuracy: true, maximumAge: 2000, timeout: 15000 });
  try { nav.lock = await navigator.wakeLock?.request("screen"); } catch { /* optional */ }
}

function stopNav(announceIt = true) {
  if (nav.watch === null) return;
  navigator.geolocation.clearWatch(nav.watch);
  nav.watch = null; nav.rerouting = false;
  nav.lock?.release().catch(() => {});
  navStart.textContent = L2("▶ Начать навигацию", "▶ Start navigation");
  if (announceIt) navSay(L2("Навигация остановлена.", "Navigation stopped."));
}

// Voice and typed commands. Returns true when handled here.
function navCommand(raw) {
  const text = raw.toLocaleLowerCase("ru").replace(/ё/g, "е");
  if (/(стоп|останови|заверши|отмени).*навигац|stop navigation/.test(text)) stopNav();
  else if (/(начни|начать|запусти|включи).*навигац|start navigation|^веди( меня)?[.!]?$/.test(text)) startNav();
  else if (nav.watch !== null && /что дальше|повтори|repeat|what next/.test(text)) say(navText.textContent);
  else return false;
  return true;
}

navStart.addEventListener("click", () => (nav.watch === null ? startNav() : stopNav()));
navRepeat.addEventListener("click", () => say(navText.textContent || nav.text));
document.addEventListener("visibilitychange", async () => {
  if (!document.hidden && nav.watch !== null) try { nav.lock = await navigator.wakeLock?.request("screen"); } catch { /* optional */ }
});
