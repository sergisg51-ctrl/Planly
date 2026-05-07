/* ============================================
   PLANLY — Lógica principal (app.js)
   ============================================ */

// ——— DATOS INICIALES ———
const USER_COLORS = [
  { color: '#e94560', bg: 'rgba(233,69,96,0.15)' },
  { color: '#58a6ff', bg: 'rgba(88,166,255,0.15)' },
  { color: '#3fb950', bg: 'rgba(63,185,80,0.15)' },
  { color: '#f5a623', bg: 'rgba(245,166,35,0.15)' },
  { color: '#a371f7', bg: 'rgba(163,113,247,0.15)' },
  { color: '#39d0d8', bg: 'rgba(57,208,216,0.15)' },
];

const ME = { email: 'yo@email.com', name: 'Yo', initials: 'YO', colorIdx: 0 };

let sharedUsers = [
  { email: 'ana@gmail.com', name: 'Ana', initials: 'AN', colorIdx: 1 },
  { email: 'carlos@gmail.com', name: 'Carlos', initials: 'CA', colorIdx: 2 },
];

let plans = [
  { id: 1, nombre: 'Cena cumpleaños Ana', fecha: '2026-05-02', cat: 'food', lugar: 'Restaurante Botin', web: 'https://sobrino-de-botin.com', ubicacion: 'Cuchilleros 17, Madrid', notas: 'El cochinillo estaba espectacular. Mesa reservada con antelación.', score: 9, authorEmail: 'yo@email.com' },
  { id: 2, nombre: 'Teatro Real', fecha: '2026-05-10', cat: 'culture', lugar: 'Teatro Real', web: 'https://teatroreal.es', ubicacion: 'Plaza de Oriente, Madrid', notas: 'La Traviata. Localidades en el cuarto piso.', score: 8, authorEmail: 'ana@gmail.com' },
  { id: 3, nombre: 'Brunch domingo', fecha: '2026-05-17', cat: 'food', lugar: 'Lateral Castellana', web: 'https://lateral.com', ubicacion: 'Paseo de la Castellana, Madrid', notas: 'Demasiada espera. La comida bien pero la espera fue un coñazo.', score: 5, authorEmail: 'carlos@gmail.com' },
  { id: 4, nombre: 'Viaje a Ávila', fecha: '2026-04-12', cat: 'travel', lugar: 'Ávila centro', web: '', ubicacion: 'Ávila, Castilla y León', notas: 'Las murallas son impresionantes. Volvería sin duda.', score: 10, authorEmail: 'yo@email.com' },
  { id: 5, nombre: 'Cine Cinemadrid', fecha: '2026-04-25', cat: 'culture', lugar: 'Cinemadrid', web: '', ubicacion: 'Madrid', notas: 'Película regular. Cine cómodo.', score: 6, authorEmail: 'ana@gmail.com' },
  { id: 6, nombre: 'Cena de trabajo', fecha: '2026-03-15', cat: 'food', lugar: 'DiverXO', web: 'https://diverxo.com', ubicacion: 'Padre Damián 23, Madrid', notas: 'Increíble. El mejor menú degustación que he probado.', score: 10, authorEmail: 'yo@email.com' },
  { id: 7, nombre: 'Escape Room fallido', fecha: '2026-03-28', cat: 'other', lugar: 'Escape Madrid', web: '', ubicacion: 'Madrid', notas: 'Llena de problemas técnicos, muy decepcionante.', score: 2, authorEmail: 'carlos@gmail.com' },
];

let currentScore = 5;
let currentMonth = 4; // 0-indexed → Mayo
let currentYear = 2026;
let selectedDate = null;

// ——— HELPERS ———

function getAllUsers() {
  return [ME, ...sharedUsers];
}

function getUserByEmail(email) {
  return getAllUsers().find(u => u.email === email) || ME;
}

function getUserColor(email) {
  const u = getUserByEmail(email);
  return USER_COLORS[u.colorIdx % USER_COLORS.length];
}

function formatDate(dateStr) {
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('es-ES', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  });
}

function formatDateShort(dateStr) {
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('es-ES', {
    day: 'numeric', month: 'short', year: 'numeric'
  });
}

function starsHTML(score) {
  const filled = Math.round(score / 2);
  return '★'.repeat(filled) + '☆'.repeat(5 - filled);
}

function googleSearchURL(query) {
  return 'https://www.google.com/search?q=' + encodeURIComponent(query);
}

function googleMapsURL(query) {
  return 'https://www.google.com/maps/search/' + encodeURIComponent(query);
}

function openURL(url) {
  window.open(url, '_blank', 'noopener,noreferrer');
}

// ——— VIEWS ———

function showView(name) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById('view-' + name).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  const navItem = document.querySelector('.nav-item[data-view="' + name + '"]');
  if (navItem) navItem.classList.add('active');

  if (name === 'tracking') renderTracking();
  if (name === 'planes') renderPlanes();
  if (name === 'calendar') renderCalendar();
  if (name === 'compartir') renderShared();
  if (name === 'nuevo') { currentScore = 5; renderScorePicker(); }
}

// ——— SCORE PICKER ———

function renderScorePicker() {
  const c = document.getElementById('score-picker');
  c.innerHTML = '';
  for (let i = 1; i <= 10; i++) {
    const b = document.createElement('button');
    b.className = 'score-btn' + (currentScore === i ? ' active' : '');
    b.textContent = i;
    b.addEventListener('click', () => { currentScore = i; renderScorePicker(); });
    c.appendChild(b);
  }
}

// ——— CALENDAR ———

function renderCalendar() {
  const months = ['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
  document.getElementById('cal-badge').textContent = months[currentMonth] + ' ' + currentYear;
  document.getElementById('cal-month-label').textContent = months[currentMonth] + ' ' + currentYear;

  const grid = document.getElementById('cal-grid');
  grid.innerHTML = '';

  // Headers
  ['LUN','MAR','MIÉ','JUE','VIE','SÁB','DOM'].forEach(h => {
    const d = document.createElement('div');
    d.className = 'cal-header';
    d.textContent = h;
    grid.appendChild(d);
  });

  const first = new Date(currentYear, currentMonth, 1);
  let startDay = first.getDay();
  if (startDay === 0) startDay = 7;
  startDay--;

  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const daysInPrev = new Date(currentYear, currentMonth, 0).getDate();

  // Previous month padding
  for (let i = 0; i < startDay; i++) {
    const d = document.createElement('div');
    d.className = 'cal-day other-month';
    d.textContent = daysInPrev - startDay + 1 + i;
    grid.appendChild(d);
  }

  // Current month days
  const today = new Date();
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = currentYear + '-' + String(currentMonth + 1).padStart(2, '0') + '-' + String(day).padStart(2, '0');
    const d = document.createElement('div');
    d.className = 'cal-day';

    const isToday = today.getDate() === day && today.getMonth() === currentMonth && today.getFullYear() === currentYear;
    if (isToday) d.classList.add('today');
    if (selectedDate === dateStr) d.classList.add('selected');

    const dayPlans = plans.filter(p => p.fecha === dateStr);

    const numEl = document.createElement('span');
    numEl.textContent = day;
    d.appendChild(numEl);

    // Colored dots for plans (by author color)
    if (dayPlans.length > 0) {
      const dotRow = document.createElement('div');
      dotRow.className = 'dot-row';
      const shown = dayPlans.slice(0, 3);
      shown.forEach(p => {
        const dot = document.createElement('div');
        dot.className = 'plan-dot';
        dot.style.background = getUserColor(p.authorEmail).color;
        dotRow.appendChild(dot);
      });
      if (dayPlans.length > 3) {
        const more = document.createElement('div');
        more.className = 'plan-dot';
        more.style.background = 'var(--text-secondary)';
        dotRow.appendChild(more);
      }
      d.appendChild(dotRow);
    }

    d.addEventListener('click', () => {
      selectedDate = dateStr;
      renderCalendar();
      openDayPanel(dateStr);
    });

    grid.appendChild(d);
  }

  // Next month padding
  const total = startDay + daysInMonth;
  const extra = total % 7 === 0 ? 0 : 7 - (total % 7);
  for (let i = 1; i <= extra; i++) {
    const d = document.createElement('div');
    d.className = 'cal-day other-month';
    d.textContent = i;
    grid.appendChild(d);
  }

  // If selected day is in current month, refresh info below
  if (selectedDate) {
    const [y, m] = selectedDate.split('-').map(Number);
    if (y === currentYear && (m - 1) === currentMonth) {
      updateDayInfo(selectedDate);
    }
  }
}

function updateDayInfo(dateStr) {
  const cont = document.getElementById('selected-day-info');
  const dayPlans = plans.filter(p => p.fecha === dateStr);
  if (dayPlans.length === 0) {
    cont.innerHTML = '';
    return;
  }
  cont.innerHTML = '<div style="font-size:12px;color:var(--text-secondary);margin-bottom:8px;">' + formatDate(dateStr) + '</div>' +
    dayPlans.map(p => planCardHTML(p, true)).join('');
}

// ——— DAY PANEL (opens on day click) ———

function openDayPanel(dateStr) {
  const dayPlans = plans.filter(p => p.fecha === dateStr);
  const panel = document.getElementById('day-panel');
  const title = document.getElementById('day-panel-title');
  const content = document.getElementById('day-panel-content');

  title.textContent = formatDate(dateStr);

  let html = '';

  // Plans for this day
  if (dayPlans.length > 0) {
    html += '<div style="margin-bottom:14px;">';
    dayPlans.forEach(p => {
      const uc = getUserColor(p.authorEmail);
      const u = getUserByEmail(p.authorEmail);
      html += '<div class="day-panel-plan" onclick="openPlanModal(' + p.id + ')">';
      html += '<div style="display:flex;justify-content:space-between;align-items:flex-start;">';
      html += '<div><div class="plan-title">' + p.nombre + '</div>';
      if (p.lugar) html += '<div class="plan-date" style="margin-top:2px;">📍 ' + p.lugar + '</div>';
      html += '</div>';
      html += '<div style="display:flex;align-items:center;gap:6px;">';
      html += '<span class="score-num">' + p.score + '/10</span>';
      html += '<span class="author-chip" style="background:' + uc.bg + ';color:' + uc.color + ';border-color:' + uc.color + '33;">' + u.initials + '</span>';
      html += '</div></div></div>';
    });
    html += '</div>';
  } else {
    html += '<div class="empty-state" style="padding:20px 0;"><div class="empty-icon">📋</div><div>Sin planes este día</div></div>';
  }

  // Action bar: Google search + Maps + Add plan
  const searchQuery = (dayPlans[0] && dayPlans[0].lugar) ? dayPlans[0].lugar + ' reserva' : 'restaurantes ' + formatDateShort(dateStr);
  const mapsQuery = (dayPlans[0] && dayPlans[0].ubicacion) ? dayPlans[0].ubicacion : 'Madrid';

  html += '<div class="day-action-bar">';
  html += '<button class="action-link google" onclick="openURL(\'' + googleSearchURL(searchQuery) + '\')" title="Buscar en Google">🔍 Buscar en Google</button>';
  html += '<button class="action-link maps" onclick="openURL(\'' + googleMapsURL(mapsQuery) + '\')" title="Abrir en Google Maps">🗺 Ver en Maps</button>';
  html += '<button class="action-link reserva" onclick="closeDayPanel();prefillDate(\'' + dateStr + '\')">＋ Añadir plan</button>';
  html += '</div>';

  content.innerHTML = html;
  panel.classList.add('open');
}

function closeDayPanel() {
  document.getElementById('day-panel').classList.remove('open');
}

// ——— PLAN CARDS ———

const CAT_LABELS = { food: '🍽 Comida', travel: '✈️ Viaje', culture: '🎭 Cultura', other: '📌 Otro' };

function planCardHTML(p, compact) {
  const uc = getUserColor(p.authorEmail);
  const u = getUserByEmail(p.authorEmail);
  const mapsUrl = googleMapsURL(p.ubicacion || p.lugar);
  return '<div class="plan-card" onclick="openPlanModal(' + p.id + ')">' +
    '<div class="plan-header">' +
      '<div><div class="plan-title">' + p.nombre + '</div>' +
      '<div class="plan-date">' + formatDateShort(p.fecha) + '</div></div>' +
      '<div class="score-display">' +
        '<span class="score-stars">' + starsHTML(p.score) + '</span>' +
        '<span class="score-num">' + p.score + '/10</span>' +
      '</div>' +
    '</div>' +
    (p.lugar ? '<div class="plan-place">📍 ' +
      (p.web ? '<a href="' + p.web + '" onclick="event.stopPropagation()">' + p.lugar + '</a>' : p.lugar) +
    '</div>' : '') +
    '<div class="plan-tags">' +
      '<span class="tag ' + p.cat + '">' + CAT_LABELS[p.cat] + '</span>' +
      (p.ubicacion ? '<button class="action-link maps" style="padding:2px 8px;font-size:11px;" onclick="event.stopPropagation();openURL(\'' + mapsUrl + '\')">🗺 Mapa</button>' : '') +
      '<span class="author-chip" style="background:' + uc.bg + ';color:' + uc.color + ';border-color:' + uc.color + '33;">' + u.name + '</span>' +
    '</div>' +
  '</div>';
}

// ——— PLAN MODAL ———

function openPlanModal(id) {
  const p = plans.find(x => x.id === id);
  if (!p) return;

  const u = getUserByEmail(p.authorEmail);
  const uc = getUserColor(p.authorEmail);
  const mapsUrl = googleMapsURL(p.ubicacion || p.lugar);
  const googleUrl = googleSearchURL((p.lugar || p.nombre) + ' reserva restaurante');

  document.getElementById('modal-title-text').textContent = p.nombre;

  let html = '';

  html += '<div class="detail-row"><div class="detail-label">Fecha</div><div class="detail-value">' + formatDate(p.fecha) + '</div></div>';

  if (p.lugar) html += '<div class="detail-row"><div class="detail-label">Lugar</div><div class="detail-value">' + p.lugar + '</div></div>';

  if (p.ubicacion) html += '<div class="detail-row"><div class="detail-label">Dirección</div><div class="detail-value">' + p.ubicacion + '</div></div>';

  html += '<div class="detail-row"><div class="detail-label">Valoración</div>' +
    '<div style="font-size:22px;font-weight:500;color:var(--gold);">' + p.score +
    '<span style="font-size:14px;font-weight:400;color:var(--text-secondary);">/10</span>' +
    ' <span style="font-size:14px;color:var(--gold);">' + starsHTML(p.score) + '</span></div></div>';

  html += '<div class="detail-row"><div class="detail-label">Añadido por</div>' +
    '<div style="display:flex;align-items:center;gap:6px;">' +
    '<div class="user-avatar" style="width:24px;height:24px;font-size:10px;background:' + uc.bg + ';color:' + uc.color + ';">' + u.initials + '</div>' +
    '<span style="font-size:13px;">' + u.name + '</span></div></div>';

  if (p.notas) html += '<div class="detail-row"><div class="detail-label">Notas</div><div class="detail-note">' + p.notas + '</div></div>';

  // Action links
  html += '<div class="action-links-row">';
  html += '<button class="action-link google" onclick="openURL(\'' + googleUrl + '\')">🔍 Buscar / Reservar en Google</button>';
  if (p.ubicacion || p.lugar) html += '<button class="action-link maps" onclick="openURL(\'' + mapsUrl + '\')">🗺 Ver ubicación</button>';
  if (p.web) html += '<a class="action-link web" href="' + p.web + '" target="_blank" rel="noopener">🌐 Web del sitio</a>';
  html += '</div>';

  document.getElementById('modal-content').innerHTML = html;
  document.getElementById('modal').classList.add('open');
}

function closeModal() {
  document.getElementById('modal').classList.remove('open');
}

// ——— PLANES LIST ———

function renderPlanes() {
  const sorted = [...plans].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
  const list = document.getElementById('planes-list');
  list.innerHTML = sorted.length
    ? sorted.map(p => planCardHTML(p)).join('')
    : '<div class="empty-state"><div class="empty-icon">📋</div><div>No hay planes aún</div></div>';
}

// ——— SAVE NEW PLAN ———

function savePlan() {
  const nombre = document.getElementById('plan-nombre').value.trim();
  const fecha = document.getElementById('plan-fecha').value;
  if (!nombre || !fecha) { alert('Por favor completa al menos el nombre y la fecha'); return; }

  plans.push({
    id: Date.now(),
    nombre,
    fecha,
    cat: document.getElementById('plan-cat').value,
    lugar: document.getElementById('plan-lugar').value.trim(),
    web: document.getElementById('plan-web').value.trim(),
    ubicacion: document.getElementById('plan-ubicacion').value.trim(),
    notas: document.getElementById('plan-notas').value.trim(),
    score: currentScore,
    authorEmail: ME.email,
  });

  ['plan-nombre', 'plan-fecha', 'plan-lugar', 'plan-web', 'plan-ubicacion', 'plan-notas'].forEach(id => {
    document.getElementById(id).value = '';
  });
  currentScore = 5;
  renderScorePicker();

  const msg = document.getElementById('save-msg');
  msg.style.display = 'block';
  setTimeout(() => { msg.style.display = 'none'; showView('planes'); }, 1500);
}

function prefillDate(d) {
  document.getElementById('plan-fecha').value = d;
  showView('nuevo');
}

// ——— TRACKING ———

function renderTracking() {
  const total = plans.length;
  const avg = total ? (plans.reduce((a, p) => a + p.score, 0) / total).toFixed(1) : 0;
  const topScore = total ? Math.max(...plans.map(p => p.score)) : 0;

  document.getElementById('stats-grid').innerHTML =
    '<div class="stat-card"><div class="stat-num">' + total + '</div><div class="stat-label">PLANES TOTALES</div></div>' +
    '<div class="stat-card"><div class="stat-num" style="color:var(--gold);">' + avg + '</div><div class="stat-label">NOTA MEDIA</div></div>' +
    '<div class="stat-card"><div class="stat-num" style="color:var(--green);">' + topScore + '</div><div class="stat-label">MEJOR NOTA</div></div>';

  const dist = new Array(10).fill(0);
  plans.forEach(p => { if (p.score >= 1 && p.score <= 10) dist[p.score - 1]++; });

  document.getElementById('score-dist').innerHTML =
    '<div style="font-size:13px;font-weight:500;color:var(--text-secondary);margin-bottom:12px;">Distribución de notas</div>' +
    dist.map((v, i) => {
      const pct = total ? Math.round(v / total * 100) : 0;
      const col = i >= 7 ? 'var(--green)' : i >= 4 ? 'var(--gold)' : 'var(--accent)';
      return '<div class="bar-row"><div class="bar-label">' + (i + 1) + '</div>' +
        '<div class="bar-track"><div class="bar-fill" style="width:' + pct + '%;background:' + col + ';"></div></div>' +
        '<div class="bar-val">' + v + '</div></div>';
    }).join('');

  const sorted = [...plans].sort((a, b) => b.score - a.score);
  const medals = ['gold', 'silver', 'bronze'];

  document.getElementById('best-list').innerHTML = sorted.slice(0, 3).map((p, i) =>
    '<div class="rank-item">' +
    '<div class="rank-pos ' + medals[i] + '">' + (i + 1) + '</div>' +
    '<div class="rank-info"><div class="rank-name">' + p.nombre + '</div><div class="rank-sub">' + (p.lugar || '–') + '</div></div>' +
    '<div class="rank-score high">' + p.score + '</div></div>'
  ).join('') || '<div class="empty-state">Sin datos</div>';

  const worst = [...plans].sort((a, b) => a.score - b.score);
  document.getElementById('worst-list').innerHTML = worst.slice(0, 3).map((p, i) =>
    '<div class="rank-item">' +
    '<div class="rank-pos bad">' + (i + 1) + '</div>' +
    '<div class="rank-info"><div class="rank-name">' + p.nombre + '</div><div class="rank-sub">' + (p.lugar || '–') + '</div></div>' +
    '<div class="rank-score low">' + p.score + '</div></div>'
  ).join('') || '<div class="empty-state">Sin datos</div>';
}

// ——— COMPARTIR ———

function renderShared() {
  const all = getAllUsers();
  document.getElementById('shared-users-list').innerHTML = all.map(u => {
    const uc = USER_COLORS[u.colorIdx % USER_COLORS.length];
    const isMe = u.email === ME.email;
    return '<div class="user-row">' +
      '<div class="user-avatar" style="background:' + uc.bg + ';color:' + uc.color + ';">' + u.initials + '</div>' +
      '<div style="flex:1;"><div style="font-size:13px;font-weight:500;">' + u.name + (isMe ? ' (tú)' : '') + '</div>' +
      '<div style="font-size:11px;color:var(--text-secondary);">' + u.email + '</div></div>' +
      '<span style="font-size:11px;color:var(--green);background:rgba(63,185,80,0.1);padding:2px 8px;border-radius:8px;">' + (isMe ? 'Propietario' : 'Activo') + '</span>' +
      '</div>';
  }).join('');

  // Color legend
  document.getElementById('color-legend').innerHTML = all.map(u => {
    const uc = USER_COLORS[u.colorIdx % USER_COLORS.length];
    return '<div class="legend-row">' +
      '<div class="legend-dot" style="background:' + uc.color + ';"></div>' +
      '<div class="legend-label">' + u.name + (u.email === ME.email ? ' (tú)' : '') + ' — ' + u.email + '</div>' +
    '</div>';
  }).join('');
}

function inviteUser() {
  const email = document.getElementById('invite-email').value.trim().toLowerCase();
  const name = document.getElementById('invite-name').value.trim();
  if (!email || !email.includes('@')) { alert('Introduce un email válido'); return; }
  if (getAllUsers().find(u => u.email === email)) { alert('Esta persona ya tiene acceso'); return; }

  const displayName = name || email.split('@')[0];
  const initials = displayName.slice(0, 2).toUpperCase();
  const colorIdx = getAllUsers().length % USER_COLORS.length;

  sharedUsers.push({ email, name: displayName, initials, colorIdx });

  document.getElementById('invite-email').value = '';
  document.getElementById('invite-name').value = '';

  const msg = document.getElementById('invite-msg');
  msg.textContent = '✓ Invitación enviada a ' + email;
  msg.style.display = 'block';
  setTimeout(() => { msg.style.display = 'none'; }, 3000);

  renderShared();
}

// ——— SIDEBAR USER CHIP ———

function renderUserChip() {
  const uc = USER_COLORS[ME.colorIdx];
  document.getElementById('current-user-chip').innerHTML =
    '<div class="user-chip-avatar" style="background:' + uc.bg + ';color:' + uc.color + ';">' + ME.initials + '</div>' +
    '<div><div style="font-size:12px;font-weight:500;color:var(--text-primary);">Mi cuenta</div>' +
    '<div style="font-size:11px;color:var(--text-secondary);">' + ME.email + '</div></div>';
}

// ——— EVENT LISTENERS ———

document.addEventListener('DOMContentLoaded', () => {
  // Nav
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', () => showView(item.dataset.view));
  });

  // Calendar nav
  document.getElementById('prev-month').addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) { currentMonth = 11; currentYear--; }
    renderCalendar();
  });
  document.getElementById('next-month').addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) { currentMonth = 0; currentYear++; }
    renderCalendar();
  });

  // Save plan
  document.getElementById('save-plan-btn').addEventListener('click', savePlan);
  document.getElementById('cancel-plan-btn').addEventListener('click', () => showView('planes'));

  // Invite
  document.getElementById('invite-btn').addEventListener('click', inviteUser);
  document.getElementById('invite-email').addEventListener('keydown', e => { if (e.key === 'Enter') inviteUser(); });

  // Modals close
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal').addEventListener('click', e => { if (e.target === document.getElementById('modal')) closeModal(); });

  document.getElementById('day-panel-close').addEventListener('click', closeDayPanel);
  document.getElementById('day-panel').addEventListener('click', e => { if (e.target === document.getElementById('day-panel')) closeDayPanel(); });

  // Init
  renderUserChip();
  renderCalendar();
  renderScorePicker();
});
