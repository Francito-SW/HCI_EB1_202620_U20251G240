const state = {
  user: null,
  activeMenu: 'inicio',
  selectedDay: 7,
  doctorStatus: 'Disponible en sede principal',
  activities: [
    { id: 1, title: 'Campaña de Salud Preventiva', date: '07/12/2026', detail: 'Control general y orientación comunitaria.' },
    { id: 2, title: 'Taller de Nutrición y Bienestar', date: '12/12/2026', detail: 'Sesión abierta para pacientes y familias.' }
  ],
  appointments: [
    { id: 1, patient: 'Carlos Quispe', date: '07/12/2026', time: '11:30', status: 'Confirmada' },
    { id: 2, patient: 'María Flores', date: '15/12/2026', time: '09:00', status: 'Programada' }
  ],
  notifications: [
    'Recordatorio: Revisión de agenda del mes de Diciembre.',
    'Servicios activos verificados en sede.'
  ]
};

const roleConfig = {
  paciente: {
    label: 'Paciente',
    greetingPrefix: 'Bienvenida',
    topMenu: [
      { id: 'inicio', label: '🏠 Inicio' },
      { id: 'citas', label: '📅 Citas' },
      { id: 'calendario', label: '🗓️ Calendario' },
      { id: 'actividades', label: '➕ Actividades' },
      { id: 'historial', label: '📋 Historial' },
      { id: 'problemas', label: '❓ Problemas' }
    ]
  },
  voluntario: {
    label: 'Voluntario',
    greetingPrefix: 'Hola',
    topMenu: [
      { id: 'inicio', label: '🏠 Inicio' },
      { id: 'calendario', label: '🗓️ Calendario' },
      { id: 'correo', label: '✉️ Correo' },
      { id: 'registro_actividad', label: '➕ Registro Actividad' }
    ]
  },
  doctor: {
    label: 'Doctor',
    greetingPrefix: 'Hola',
    topMenu: [
      { id: 'inicio', label: '🏠 Inicio' },
      { id: 'actividades', label: '➕ Actividades' },
      { id: 'historial_citas', label: '📋 Historial citas' },
      { id: 'estado', label: '➕ Estado' }
    ]
  }
};

// Elementos del DOM
const hamburgerBtn = document.getElementById('hamburgerBtn');
const navMenu = document.getElementById('navMenu');
const notifBtn = document.getElementById('notifBtn');
const brandLogo = document.getElementById('brandLogo');
const registerForm = document.getElementById('registerForm');
const userNameInput = document.getElementById('userName');
const userEmailInput = document.getElementById('userEmail');
const userRoleSelect = document.getElementById('userRole');
const formError = document.getElementById('formError');
const quickRoleBtns = document.querySelectorAll('.quick-role-btn');

const landingView = document.getElementById('landingView');
const portalView = document.getElementById('portalView');
const sidebarTopMenu = document.getElementById('sidebarTopMenu');
const portalGreeting = document.getElementById('portalGreeting');
const portalRoleBadge = document.getElementById('portalRoleBadge');
const calendarPanel = document.getElementById('calendarPanel');
const detailsPanel = document.getElementById('detailsPanel');

const sidebarAccBtn = document.getElementById('sidebarAccBtn');
const sidebarProfileBtn = document.getElementById('sidebarProfileBtn');
const logoutBtn = document.getElementById('logoutBtn');
const chatFabBtn = document.getElementById('chatFabBtn');

const contrastToggleBtn = document.getElementById('contrastToggleBtn');
const fontSizeToggleBtn = document.getElementById('fontSizeToggleBtn');

const infoModal = document.getElementById('infoModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');
const closeModalBtn = document.getElementById('closeModalBtn');

// Menú sanguichito
hamburgerBtn.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('open');
  hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
});

navMenu.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
  });
});

// Modal auxiliar
function openModal(title, htmlContent) {
  modalTitle.textContent = title;
  modalBody.innerHTML = htmlContent;
  infoModal.classList.remove('hidden');
}

function closeModal() {
  infoModal.classList.add('hidden');
}

closeModalBtn.addEventListener('click', closeModal);
infoModal.addEventListener('click', (e) => {
  if (e.target === infoModal) closeModal();
});

notifBtn.addEventListener('click', () => {
  const listHtml = state.notifications
    .map((item) => `<div class="info-card">${item}</div>`)
    .join('');
  openModal('Notificaciones', listHtml);
});

brandLogo.addEventListener('click', (e) => {
  if (state.user) {
    e.preventDefault();
    state.activeMenu = 'inicio';
    renderPortal();
  }
});

// Accesibilidad
contrastToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('high-contrast');
});

fontSizeToggleBtn.addEventListener('click', () => {
  document.body.classList.toggle('large-text');
});

sidebarAccBtn.addEventListener('click', () => {
  openModal(
    'Accesibilidad',
    `
      <p>Ajusta la visualización según tu necesidad:</p>
      <button type="button" class="btn-secondary" id="modalContrastBtn">Alternar Modo Claro / Oscuro</button>
      <button type="button" class="btn-secondary" id="modalFontBtn">Alternar Tamaño de Letra</button>
    `
  );
  document.getElementById('modalContrastBtn').addEventListener('click', () => {
    document.body.classList.toggle('high-contrast');
  });
  document.getElementById('modalFontBtn').addEventListener('click', () => {
    document.body.classList.toggle('large-text');
  });
});

// Perfil
sidebarProfileBtn.addEventListener('click', () => {
  if (!state.user) return;
  openModal(
    'Perfil de Usuario',
    `
      <form id="profileForm" class="inline-form">
        <label for="editProfileName">Nombre</label>
        <input type="text" id="editProfileName" value="${state.user.name}" required />
        <label for="editProfileEmail">Correo</label>
        <input type="email" id="editProfileEmail" value="${state.user.email}" required />
        <p><strong>Segmento:</strong> ${roleConfig[state.user.role].label}</p>
        <button type="submit" class="btn-primary">Guardar Cambios</button>
      </form>
    `
  );
  document.getElementById('profileForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.user.name = document.getElementById('editProfileName').value.trim() || state.user.name;
    state.user.email = document.getElementById('editProfileEmail').value.trim() || state.user.email;
    renderPortal();
    closeModal();
  });
});

// Chat contextual por segmento
chatFabBtn.addEventListener('click', () => {
  const role = state.user ? state.user.role : 'paciente';
  const defaultReply =
    role === 'paciente'
      ? 'Puedo ayudarte con horarios de actividades, citas y servicios activos por sede.'
      : role === 'voluntario'
      ? 'Puedo apoyarte con detalles de actividades, listas de asistencia y correos de recomendación.'
      : 'Puedo ayudarte a consultar citas del día, historial clínico y cambios de disponibilidad.';

  openModal(
    `Chat - ${roleConfig[role].label}`,
    `
      <div id="chatLog" class="info-list">
        <div class="info-card"><strong>Asistente Conecta Salud:</strong> ${defaultReply}</div>
      </div>
      <form id="chatForm" class="inline-form">
        <input type="text" id="chatInput" placeholder="Escribe tu consulta..." required />
        <button type="submit" class="btn-primary">Enviar</button>
      </form>
    `
  );

  document.getElementById('chatForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('chatInput');
    const msg = input.value.trim();
    if (!msg) return;
    const chatLog = document.getElementById('chatLog');
    chatLog.innerHTML += `
      <div class="info-card"><strong>Tú:</strong> ${msg}</div>
      <div class="info-card"><strong>Asistente:</strong> Consulta registrada sobre "${msg}". Revisa tu sección activa para más detalle.</div>
    `;
    input.value = '';
  });
});

// Validación de registro y acceso por segmento
function enterSegmentPortal(name, email, role) {
  state.user = { name, email, role };
  state.activeMenu = 'inicio';
  landingView.classList.add('hidden');
  portalView.classList.remove('hidden');
  renderPortal();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

registerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = userNameInput.value.trim();
  const email = userEmailInput.value.trim();
  const role = userRoleSelect.value;

  if (!name || !email || !role) {
    formError.textContent = 'Completa tu nombre, correo y selecciona un segmento válido.';
    return;
  }

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailValid) {
    formError.textContent = 'Ingresa un correo electrónico válido.';
    return;
  }

  formError.textContent = '';
  enterSegmentPortal(name, email, role);
});

quickRoleBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const role = btn.dataset.role;
    userRoleSelect.value = role;
    if (!userNameInput.value.trim()) {
      userNameInput.value = roleConfig[role].label;
    }
    if (!userEmailInput.value.trim()) {
      userEmailInput.value = `${role}@conectasalud.org`;
    }
    enterSegmentPortal(userNameInput.value.trim(), userEmailInput.value.trim(), role);
  });
});

logoutBtn.addEventListener('click', () => {
  state.user = null;
  portalView.classList.add('hidden');
  landingView.classList.remove('hidden');
});

// Calendario base (Diciembre)
function renderCalendar() {
  const daysInMonth = 31;
  const startWeekday = 1; // 1 de diciembre de 2026 es martes (0=Lun .. 6=Dom)
  let html = `
    <div class="calendar-title">Diciembre</div>
    <table class="calendar-table" aria-label="Calendario de Diciembre">
      <thead>
        <tr>
          <th>Lu</th><th>Ma</th><th>Mi</th><th>Ju</th><th>Vi</th><th>Sa</th><th>Do</th>
        </tr>
      </thead>
      <tbody><tr>
  `;

  for (let i = 0; i < startWeekday; i++) {
    html += '<td></td>';
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const cellIndex = startWeekday + day - 1;
    if (cellIndex > 0 && cellIndex % 7 === 0) {
      html += '</tr><tr>';
    }
    const isSelected = day === state.selectedDay ? 'selected' : '';
    html += `
      <td>
        <button type="button" class="calendar-day-btn ${isSelected}" data-day="${day}">${day}</button>
      </td>
    `;
  }

  const trailing = (startWeekday + daysInMonth) % 7;
  if (trailing !== 0) {
    for (let i = trailing; i < 7; i++) {
      html += '<td></td>';
    }
  }

  html += '</tr></tbody></table>';
  calendarPanel.innerHTML = html;

  calendarPanel.querySelectorAll('.calendar-day-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedDay = Number(btn.dataset.day);
      renderCalendar();
      renderSectionDetails();
    });
  });
}

function renderSidebar() {
  const config = roleConfig[state.user.role];
  sidebarTopMenu.innerHTML = config.topMenu
    .map(
      (item) => `
      <button type="button" class="sidebar-item ${state.activeMenu === item.id ? 'active' : ''}" data-menu="${item.id}">
        ${item.label}
      </button>
    `
    )
    .join('');

  sidebarTopMenu.querySelectorAll('.sidebar-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeMenu = btn.dataset.menu;
      renderSidebar();
      renderSectionDetails();
    });
  });
}

function renderSectionDetails() {
  const role = state.user.role;
  const menu = state.activeMenu;

  if (role === 'paciente') {
    if (menu === 'inicio' || menu === 'calendario') {
      detailsPanel.innerHTML = `
        <h2>Resumen del Día (${state.selectedDay}/12/2026)</h2>
        <div class="info-list">
          <div class="info-card"><strong>Estado de servicios:</strong> Medicina General y Triaje activos en sede principal.</div>
          <div class="info-card"><strong>Actividad recomendada:</strong> ${state.activities[0].title} — ${state.activities[0].detail}</div>
          <div class="info-card"><strong>Próxima cita:</strong> ${state.appointments[0].date} a las ${state.appointments[0].time} (${state.appointments[0].status}).</div>
        </div>
      `;
    } else if (menu === 'citas') {
      detailsPanel.innerHTML = `
        <h2>Citas</h2>
        <div class="info-list">
          ${state.appointments.map((a) => `<div class="info-card"><strong>${a.date} (${a.time})</strong> — ${a.status}</div>`).join('')}
        </div>
      `;
    } else if (menu === 'actividades') {
      detailsPanel.innerHTML = `
        <h2>Actividades</h2>
        <div class="info-list">
          ${state.activities.map((act) => `<div class="info-card"><strong>${act.title}</strong> (${act.date})<p>${act.detail}</p></div>`).join('')}
        </div>
      `;
    } else if (menu === 'historial') {
      detailsPanel.innerHTML = `
        <h2>Historial</h2>
        <div class="info-list">
          <div class="info-card"><strong>Control preventivo:</strong> Sin observaciones pendientes.</div>
          <div class="info-card"><strong>Recomendación:</strong> Mantener asistencia a controles programados.</div>
        </div>
      `;
    } else if (menu === 'problemas') {
      detailsPanel.innerHTML = `
        <h2>Problemas y Soporte</h2>
        <form id="problemForm" class="inline-form">
          <input type="text" id="problemText" placeholder="Describe tu inconveniente con citas o servicios..." required />
          <button type="submit" class="btn-primary">Enviar reporte</button>
        </form>
        <div id="problemStatus" class="info-list"></div>
      `;
      document.getElementById('problemForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const txt = document.getElementById('problemText').value.trim();
        document.getElementById('problemStatus').innerHTML = `<div class="info-card">Reporte registrado: "${txt}".</div>`;
        document.getElementById('problemText').value = '';
      });
    }
  }

  if (role === 'voluntario') {
    if (menu === 'inicio' || menu === 'calendario') {
      detailsPanel.innerHTML = `
        <h2>Tareas y Actividades (${state.selectedDay}/12/2026)</h2>
        <div class="info-list">
          ${state.activities.map((act) => `<div class="info-card"><strong>${act.title}</strong> (${act.date})<p>${act.detail}</p></div>`).join('')}
        </div>
      `;
    } else if (menu === 'correo') {
      detailsPanel.innerHTML = `
        <h2>Correo de Recomendación y Encuesta</h2>
        <form id="volunteerMailForm" class="inline-form">
          <input type="email" id="recEmail" placeholder="Correo del asistente o paciente" required />
          <input type="text" id="recActivity" placeholder="Actividad recomendada" required />
          <select id="surveyState">
            <option value="Encuesta antes de actividad">Encuesta antes de actividad</option>
            <option value="Encuesta durante actividad">Encuesta durante actividad</option>
            <option value="Encuesta después de actividad">Encuesta después de actividad</option>
          </select>
          <button type="submit" class="btn-primary">Enviar recomendación y encuesta</button>
        </form>
        <div id="volunteerMailStatus" class="info-list"></div>
      `;
      document.getElementById('volunteerMailForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const recEmail = document.getElementById('recEmail').value.trim();
        const recAct = document.getElementById('recActivity').value.trim();
        const sState = document.getElementById('surveyState').value;
        document.getElementById('volunteerMailStatus').innerHTML = `
          <div class="info-card">Enviado a <strong>${recEmail}</strong> — Actividad: <strong>${recAct}</strong> (${sState}).</div>
        `;
      });
    } else if (menu === 'registro_actividad') {
      detailsPanel.innerHTML = `
        <h2>Registro de Actividad</h2>
        <form id="newActivityForm" class="inline-form">
          <input type="text" id="actTitle" placeholder="Nombre de la actividad o campaña" required />
          <input type="text" id="actDate" value="${String(state.selectedDay).padStart(2, '0')}/12/2026" required />
          <textarea id="actDetail" rows="3" placeholder="Información y programa de la actividad" required></textarea>
          <button type="submit" class="btn-primary">Guardar actividad</button>
        </form>
      `;
      document.getElementById('newActivityForm').addEventListener('submit', (e) => {
        e.preventDefault();
        state.activities.push({
          id: Date.now(),
          title: document.getElementById('actTitle').value.trim(),
          date: document.getElementById('actDate').value.trim(),
          detail: document.getElementById('actDetail').value.trim()
        });
        state.activeMenu = 'inicio';
        renderSidebar();
        renderSectionDetails();
      });
    }
  }

  if (role === 'doctor') {
    if (menu === 'inicio') {
      detailsPanel.innerHTML = `
        <h2>Agenda del Día (${state.selectedDay}/12/2026)</h2>
        <div class="info-list">
          <div class="info-card"><strong>Estado actual:</strong> ${state.doctorStatus}</div>
          ${state.appointments.map((a) => `<div class="info-card"><strong>${a.time}</strong> — Paciente: ${a.patient} (${a.status})</div>`).join('')}
        </div>
      `;
    } else if (menu === 'actividades') {
      detailsPanel.innerHTML = `
        <h2>Actividades Médicas</h2>
        <div class="info-list">
          ${state.activities.map((act) => `<div class="info-card"><strong>${act.title}</strong> (${act.date})<p>${act.detail}</p></div>`).join('')}
        </div>
      `;
    } else if (menu === 'historial_citas') {
      detailsPanel.innerHTML = `
        <h2>Historial de Citas y Pacientes</h2>
        <div class="info-list">
          ${state.appointments.map((a) => `<div class="info-card"><strong>${a.patient}</strong> (${a.date} - ${a.time}) — Estado: ${a.status}</div>`).join('')}
        </div>
      `;
    } else if (menu === 'estado') {
      detailsPanel.innerHTML = `
        <h2>Estado de Disponibilidad</h2>
        <form id="doctorStatusForm" class="inline-form">
          <select id="statusSelect">
            <option value="Disponible en sede principal">Disponible en sede principal</option>
            <option value="Traslado entre sedes">Traslado entre sedes</option>
            <option value="Vacaciones / No disponible">Vacaciones / No disponible</option>
          </select>
          <button type="submit" class="btn-primary">Actualizar estado</button>
        </form>
        <div id="statusSavedMsg" class="info-list">
          <div class="info-card">Estado activo: <strong>${state.doctorStatus}</strong></div>
        </div>
      `;
      document.getElementById('statusSelect').value = state.doctorStatus;
      document.getElementById('doctorStatusForm').addEventListener('submit', (e) => {
        e.preventDefault();
        state.doctorStatus = document.getElementById('statusSelect').value;
        document.getElementById('statusSavedMsg').innerHTML = `
          <div class="info-card">Estado actualizado a: <strong>${state.doctorStatus}</strong></div>
        `;
      });
    }
  }
}

function renderPortal() {
  if (!state.user) return;
  const config = roleConfig[state.user.role];
  portalGreeting.textContent = `${config.greetingPrefix} ${state.user.name}`;
  portalRoleBadge.textContent = config.label;
  renderSidebar();
  renderCalendar();
  renderSectionDetails();
}