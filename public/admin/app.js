// Application State
const state = {
  token: localStorage.getItem('usw_admin_token') || null,
  activeTab: 'products',
  data: {
    products: [],
    projects: [],
    services: []
  },
  editingId: null // If null, we are adding new item
};

// API Base Endpoints
const API = {
  login: '/api/auth/login',
  products: '/api/products',
  projects: '/api/projects',
  services: '/api/services'
};

// Form Definitions for Dynamic Fields
const formsConfig = {
  products: [
    { name: 'id', label: 'Product ID (Unique, e.g. ss-automatic-flap-barrier)', type: 'text', required: true, isPrimaryKey: true },
    { name: 'title', label: 'Product Title', type: 'text', required: true },
    { name: 'category', label: 'Category', type: 'text', required: true },
    { name: 'description', label: 'Description', type: 'textarea', required: true },
    { name: 'features', label: 'Features (separate with " | ")', type: 'textarea', required: false, placeholder: 'Feature 1 | Feature 2 | Feature 3' },
    { name: 'imageLabel', label: 'Image Label / Alternative Text', type: 'text', required: false },
    { name: 'product_img', label: 'Product Image (URL / Path)', type: 'text', required: false },
    { name: 'iconName', label: 'Icon Name (e.g. Shield, Lock, Unlock)', type: 'text', required: false }
  ],
  projects: [
    { name: 'id', label: 'Project ID (Unique, e.g. the-laburnum-cctv-amc)', type: 'text', required: true, isPrimaryKey: true },
    { name: 'name', label: 'Project Name', type: 'text', required: true },
    { name: 'industry', label: 'Industry (e.g. Residential Township)', type: 'text', required: true },
    { name: 'category', label: 'Category (e.g. CCTV AMC)', type: 'text', required: true },
    { name: 'imageLabel', label: 'Image Label', type: 'text', required: false },
    { name: 'project_img', label: 'Project Image (URL / Path)', type: 'text', required: false },
    { name: 'clientProfile', label: 'Client Profile Summary', type: 'text', required: false, placeholder: '100 IP Cameras | 2 NVRs | premium client' },
    { name: 'challenge', label: 'Challenge Description', type: 'textarea', required: false },
    { name: 'solution', label: 'Solution Summary', type: 'textarea', required: false },
    { name: 'outcome', label: 'Brief Outcome', type: 'textarea', required: false },
    { name: 'background', label: 'Full Background Context', type: 'textarea', required: false },
    { name: 'approach', label: 'Approach Steps (separate with " | ")', type: 'textarea', required: false, placeholder: 'Step 1 | Step 2 | Step 3' },
    { name: 'approachSummary', label: 'Approach Summary Text', type: 'textarea', required: false },
    { name: 'investigation', label: 'Investigation Detail', type: 'textarea', required: false },
    { name: 'permanentSolution', label: 'Permanent Solution Detail', type: 'textarea', required: false },
    { name: 'resultsList', label: 'Results List (separate with " | ")', type: 'textarea', required: false, placeholder: 'Result 1 | Result 2' },
    { name: 'outcomeDetail', label: 'Detailed Outcome', type: 'textarea', required: false },
    { name: 'keyLearning', label: 'Key Learning', type: 'textarea', required: false }
  ],
  services: [
    { name: 'id', label: 'Service ID (Unique, e.g. core-security-expansion)', type: 'text', required: true, isPrimaryKey: true },
    { name: 'title', label: 'Service Title', type: 'text', required: true },
    { name: 'description', label: 'Description', type: 'textarea', required: true },
    { name: 'benefits', label: 'Benefits (separate with " | ")', type: 'textarea', required: false, placeholder: 'Benefit 1 | Benefit 2' },
    { name: 'ctaText', label: 'CTA Button Text (e.g. Consult Security)', type: 'text', required: false },
    { name: 'iconName', label: 'Icon Name (e.g. Shield, Lock, Settings)', type: 'text', required: false }
  ]
};

// UI Elements
const el = {
  loginContainer: document.getElementById('login-container'),
  loginForm: document.getElementById('login-form'),
  loginError: document.getElementById('login-error'),
  dashboardContainer: document.getElementById('dashboard-container'),
  btnLogout: document.getElementById('btn-logout'),
  navItems: document.querySelectorAll('.nav-item[data-tab]'),
  sectionTitle: document.getElementById('section-title'),
  sectionSubtitle: document.getElementById('section-subtitle'),
  btnAddItem: document.getElementById('btn-add-item'),
  loadingIndicator: document.getElementById('loading-indicator'),
  tableHeaders: document.getElementById('table-headers'),
  tableBody: document.getElementById('table-body'),
  emptyState: document.getElementById('empty-state'),
  modalContainer: document.getElementById('modal-container'),
  modalTitle: document.getElementById('modal-title'),
  btnCloseModal: document.getElementById('btn-close-modal'),
  btnCancelModal: document.getElementById('btn-cancel-modal'),
  dynamicForm: document.getElementById('dynamic-form'),
  formFieldsContainer: document.getElementById('form-fields-container'),
  toastContainer: document.getElementById('toast-container'),
  statProductsCount: document.getElementById('stat-products-count'),
  statProjectsCount: document.getElementById('stat-projects-count'),
  statServicesCount: document.getElementById('stat-services-count'),
  lightLinesContainer: document.getElementById('light-lines-container'),
  btnMobileToggle: document.getElementById('btn-mobile-toggle'),
  sidebarOverlay: document.getElementById('sidebar-overlay'),
  sidebar: document.querySelector('.sidebar')
};

// --- Toast Notifications ---
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const icon = document.createElement('i');
  icon.setAttribute('data-lucide', type === 'success' ? 'check-circle' : 'alert-circle');

  const span = document.createElement('span');
  span.textContent = message;

  toast.appendChild(icon);
  toast.appendChild(span);
  el.toastContainer.appendChild(toast);
  lucide.createIcons();
  
  setTimeout(() => {
    toast.classList.add('toast-fade-out');
    toast.addEventListener('animationend', () => {
      toast.remove();
    });
  }, 4700);
}

// --- Check Auth Status on Load ---
function checkAuth() {
  if (state.token) {
    el.loginContainer.classList.add('hidden');
    if (el.lightLinesContainer) el.lightLinesContainer.classList.add('hidden');
    el.dashboardContainer.classList.remove('hidden');
    document.body.classList.remove('login-page-active');
    // Fetch all tables once
    fetchAllData();
  } else {
    el.loginContainer.classList.remove('hidden');
    if (el.lightLinesContainer) el.lightLinesContainer.classList.remove('hidden');
    el.dashboardContainer.classList.add('hidden');
    document.body.classList.add('login-page-active');
  }
}

// --- Login Handlers ---
el.loginForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = el.loginForm.username.value.trim();
  const password = el.loginForm.password.value;
  
  el.loginError.textContent = '';
  
  try {
    const res = await fetch(API.login, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.error || 'Login failed');
    }
    
    state.token = data.token;
    localStorage.setItem('usw_admin_token', data.token);
    showToast('Successfully logged in!');
    checkAuth();
  } catch (err) {
    el.loginError.textContent = err.message;
  }
});

// --- Logout Handler ---
el.btnLogout.addEventListener('click', () => {
  state.token = null;
  localStorage.removeItem('usw_admin_token');
  showToast('Logged out successfully');
  checkAuth();
  closeMobileSidebar();
});

// --- Tab Switching ---
el.navItems.forEach(item => {
  item.addEventListener('click', (e) => {
    el.navItems.forEach(nav => nav.classList.remove('active'));
    
    const target = e.currentTarget;
    target.classList.add('active');
    state.activeTab = target.dataset.tab;
    
    updateHeaderLabels();
    
    // Render from memory (no API call)
    renderTable(state.data[state.activeTab]);
    
    closeMobileSidebar();
  });
});

function updateHeaderLabels() {
  const collectionName = state.activeTab.charAt(0).toUpperCase() + state.activeTab.slice(1);
  el.sectionTitle.textContent = collectionName;
  el.sectionSubtitle.textContent = `Manage the ${state.activeTab} list displayed on the website.`;
  el.btnAddItem.querySelector('span').textContent = `Add ${collectionName.slice(0, -1)}`;
}

// --- Mobile Navigation Drawer Handlers ---
function openMobileSidebar() {
  if (el.sidebar && el.sidebarOverlay) {
    el.sidebar.classList.add('open');
    el.sidebarOverlay.classList.remove('hidden');
  }
}

function closeMobileSidebar() {
  if (el.sidebar && el.sidebarOverlay) {
    el.sidebar.classList.remove('open');
    el.sidebarOverlay.classList.add('hidden');
  }
}

if (el.btnMobileToggle) {
  el.btnMobileToggle.addEventListener('click', openMobileSidebar);
}

if (el.sidebarOverlay) {
  el.sidebarOverlay.addEventListener('click', closeMobileSidebar);
}

// --- Fetch All Data Once ---
async function fetchAllData() {
  el.loadingIndicator.classList.remove('hidden');
  el.emptyState.classList.add('hidden');
  
  try {
    const [productsRes, projectsRes, servicesRes] = await Promise.all([
      fetch(API.products),
      fetch(API.projects),
      fetch(API.services)
    ]);
    
    if (!productsRes.ok || !projectsRes.ok || !servicesRes.ok) {
      throw new Error('Failed to fetch one or more database tables');
    }
    
    state.data.products = await productsRes.json();
    state.data.projects = await projectsRes.json();
    state.data.services = await servicesRes.json();
    
    // Update dashboard UI counters
    updateStatsUI();
    
    // Render the initial active collection
    renderTable(state.data[state.activeTab]);
  } catch (err) {
    showToast(`Error initializing data: ${err.message}`, 'error');
  } finally {
    el.loadingIndicator.classList.add('hidden');
  }
}

// --- Update Stats UI from Local State ---
function updateStatsUI() {
  const collections = ['products', 'projects', 'services'];
  collections.forEach(col => {
    const badge = document.getElementById(`stat-${col}-count`);
    if (badge) badge.textContent = state.data[col].length;
  });
}

// --- Render Table ---
function renderTable(items) {
  el.tableHeaders.innerHTML = '';
  el.tableBody.innerHTML = '';
  
  if (!items || items.length === 0) {
    el.emptyState.classList.remove('hidden');
    return;
  }
  
  el.emptyState.classList.add('hidden');
  
  // Set up table headers based on active collection
  let headers = [];
  if (state.activeTab === 'products') {
    headers = ['ID', 'Image', 'Title', 'Category', 'Icon', 'Actions'];
  } else if (state.activeTab === 'projects') {
    headers = ['ID', 'Image', 'Project Name', 'Industry', 'Category', 'Actions'];
  } else if (state.activeTab === 'services') {
    headers = ['ID', 'Service Title', 'ctaText', 'Icon', 'Actions'];
  }
  
  headers.forEach(h => {
    const th = document.createElement('th');
    th.textContent = h;
    el.tableHeaders.appendChild(th);
  });
  
  // Render table body
  items.forEach(item => {
    const tr = document.createElement('tr');

    if (state.activeTab === 'products') {
      tr.appendChild(createBadgeCell(item.id));
      tr.appendChild(createImageCell(item.product_img));
      tr.appendChild(createTextCell(item.title, { bold: true }));
      tr.appendChild(createTextCell(item.category));
      tr.appendChild(createTextCell(item.iconName || '-', { code: true }));
      tr.appendChild(createActionsCell(item.id));
    } else if (state.activeTab === 'projects') {
      tr.appendChild(createBadgeCell(item.id));
      tr.appendChild(createImageCell(item.project_img));
      tr.appendChild(createTextCell(item.name, { bold: true }));
      tr.appendChild(createTextCell(item.industry));
      tr.appendChild(createTextCell(item.category));
      tr.appendChild(createActionsCell(item.id));
    } else if (state.activeTab === 'services') {
      tr.appendChild(createBadgeCell(item.id));
      tr.appendChild(createTextCell(item.title, { bold: true }));
      tr.appendChild(createTextCell(item.ctaText || '-', { code: true }));
      tr.appendChild(createTextCell(item.iconName || '-', { code: true }));
      tr.appendChild(createActionsCell(item.id));
    }

    el.tableBody.appendChild(tr);
  });

  lucide.createIcons();
}

function getSafeImageUrl(url) {
  const fallback = 'https://placehold.co/40x40?text=No+Img';
  if (!url || typeof url !== 'string') return fallback;
  const trimmed = url.trim();
  if (trimmed.startsWith('/')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? trimmed : fallback;
  } catch {
    return fallback;
  }
}

function createBadgeCell(value) {
  const td = document.createElement('td');
  const span = document.createElement('span');
  span.className = 'badge badge-outline';
  span.textContent = value ?? '';
  td.appendChild(span);
  return td;
}

function createImageCell(url) {
  const td = document.createElement('td');
  const img = document.createElement('img');
  img.src = getSafeImageUrl(url);
  img.style.cssText = 'width: 36px; height: 36px; object-fit: cover; border-radius: var(--radius-sm); border: 1px solid var(--border-color);';
  img.addEventListener('error', () => {
    img.src = 'https://placehold.co/40x40?text=Error';
  }, { once: true });
  td.appendChild(img);
  return td;
}

function createTextCell(value, { bold = false, code = false } = {}) {
  const td = document.createElement('td');
  if (bold) td.style.fontWeight = '500';
  if (code) {
    const codeEl = document.createElement('code');
    codeEl.textContent = value ?? '';
    td.appendChild(codeEl);
  } else {
    td.textContent = value ?? '';
  }
  return td;
}

function createActionsCell(id) {
  const td = document.createElement('td');
  const wrapper = document.createElement('div');
  wrapper.style.cssText = 'display: flex; gap: 8px;';

  const editBtn = document.createElement('button');
  editBtn.className = 'btn btn-icon-only btn-edit';
  editBtn.type = 'button';
  editBtn.addEventListener('click', () => openEditModal(id));
  const editIcon = document.createElement('i');
  editIcon.setAttribute('data-lucide', 'edit-3');
  editBtn.appendChild(editIcon);

  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'btn btn-icon-only btn-delete';
  deleteBtn.type = 'button';
  deleteBtn.addEventListener('click', () => handleDelete(id));
  const deleteIcon = document.createElement('i');
  deleteIcon.setAttribute('data-lucide', 'trash-2');
  deleteBtn.appendChild(deleteIcon);

  wrapper.appendChild(editBtn);
  wrapper.appendChild(deleteBtn);
  td.appendChild(wrapper);
  return td;
}

// --- Dynamic Form Construction ---
function buildDynamicForm(editingItem = null) {
  el.formFieldsContainer.innerHTML = '';
  const fields = formsConfig[state.activeTab];
  
  fields.forEach(field => {
    const group = document.createElement('div');
    group.className = 'form-group';
    
    const label = document.createElement('label');
    label.textContent = field.label;
    label.htmlFor = `field-${field.name}`;
    group.appendChild(label);
    
    let input;
    if (field.type === 'textarea') {
      input = document.createElement('textarea');
      input.rows = 4;
      input.className = 'form-control scrollable';
    } else {
      input = document.createElement('input');
      input.type = field.type;
      input.className = 'form-control';
    }
    
    input.id = `field-${field.name}`;
    input.name = field.name;
    input.required = field.required;
    if (field.placeholder) input.placeholder = field.placeholder;
    
    // Disable primary keys during edit mode
    if (field.isPrimaryKey && editingItem) {
      input.disabled = true;
      input.value = editingItem[field.name] || '';
    } else if (editingItem) {
      input.value = editingItem[field.name] || '';
    }
    
    group.appendChild(input);
    el.formFieldsContainer.appendChild(group);
  });
}

// --- Modal Handlers ---
el.btnAddItem.addEventListener('click', () => {
  state.editingId = null;
  el.modalTitle.textContent = `Add New ${state.activeTab.charAt(0).toUpperCase() + state.activeTab.slice(1, -1)}`;
  buildDynamicForm();
  el.modalContainer.classList.remove('hidden');
  lucide.createIcons();
});

window.openEditModal = function(id) {
  state.editingId = id;
  const item = state.data[state.activeTab].find(i => i.id === id);
  if (!item) return;
  
  el.modalTitle.textContent = `Edit ${state.activeTab.charAt(0).toUpperCase() + state.activeTab.slice(1, -1)}`;
  buildDynamicForm(item);
  el.modalContainer.classList.remove('hidden');
  lucide.createIcons();
};

function closeModal() {
  el.modalContainer.classList.add('hidden');
  el.dynamicForm.reset();
}

el.btnCloseModal.addEventListener('click', closeModal);
el.btnCancelModal.addEventListener('click', closeModal);

// Close modal when clicking outside content area
el.modalContainer.addEventListener('click', (e) => {
  if (e.target === el.modalContainer) closeModal();
});

// --- Handle Save (Add/Edit Form Submission) ---
el.dynamicForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const formData = {};
  const fieldsConfig = formsConfig[state.activeTab];
  
  fieldsConfig.forEach(f => {
    const input = document.getElementById(`field-${f.name}`);
    if (input) {
      formData[f.name] = input.value;
    }
  });

  const isEdit = state.editingId !== null;
  const url = isEdit ? `${API[state.activeTab]}/${state.editingId}` : API[state.activeTab];
  const method = isEdit ? 'PUT' : 'POST';
  
  try {
    const res = await fetch(url, {
      method: method,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${state.token}`
      },
      body: JSON.stringify(formData)
    });
    
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to save changes');
    
    // Update local memory data state
    if (isEdit) {
      const idx = state.data[state.activeTab].findIndex(i => i.id === state.editingId);
      if (idx !== -1) {
        state.data[state.activeTab][idx] = data;
      }
    } else {
      state.data[state.activeTab].push(data);
    }
    
    showToast(isEdit ? 'Item updated successfully!' : 'New item added successfully!');
    closeModal();
    
    // Update local UI state
    updateStatsUI();
    renderTable(state.data[state.activeTab]);
  } catch (err) {
    showToast(`Error: ${err.message}`, 'error');
  }
});

// --- Handle Delete ---
window.handleDelete = async function(id) {
  const confirmed = confirm(`Are you sure you want to delete this ${state.activeTab.slice(0, -1)}? This cannot be undone.`);
  if (!confirmed) return;
  
  try {
    const res = await fetch(`${API[state.activeTab]}/${id}`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${state.token}`
      }
    });
    
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Failed to delete item');
    
    // Update local memory data state
    state.data[state.activeTab] = state.data[state.activeTab].filter(i => i.id !== id);
    
    showToast('Item deleted successfully!');
    
    // Update local UI state
    updateStatsUI();
    renderTable(state.data[state.activeTab]);
  } catch (err) {
    showToast(`Error: ${err.message}`, 'error');
  }
};

// --- Light Lines Background Animation ---
function initLightLines() {
  const container = document.getElementById('light-lines-container');
  if (!container) return;

  const lightsDown = [
    { selector: '.light4', from: -1080, to: 1080 },
    { selector: '.light5', from: -1080, to: 1080 },
    { selector: '.light6', from: -1080, to: 1080 },
    { selector: '.light7', from: -1080, to: 1080 },
    { selector: '.light8', from: -1080, to: 1080 },
    { selector: '.light11', from: -1080, to: 1080 },
    { selector: '.light12', from: -1080, to: 1080 },
    { selector: '.light13', from: -1080, to: 1080 },
    { selector: '.light14', from: -1080, to: 1080 },
    { selector: '.light15', from: -1080, to: 1080 },
    { selector: '.light16', from: -1080, to: 1080 },
  ];

  const lightsUp = [
    { selector: '.light1', from: 1080, to: -1080 },
    { selector: '.light2', from: 1080, to: -1080 },
    { selector: '.light3', from: 1080, to: -1080 },
    { selector: '.light9', from: 1080, to: -1080 },
    { selector: '.light10', from: 1080, to: -1080 },
    { selector: '.light17', from: 1080, to: -1080 },
  ];

  const allLights = [...lightsDown, ...lightsUp];
  const animations = allLights.map((light) => {
    const element = container.querySelector(light.selector);
    const duration = (Math.floor(Math.random() * 59) + 2) * 0.5 + 0.5;
    return {
      element,
      from: light.from,
      to: light.to,
      duration: duration,
    };
  });

  const animationState = animations.map(() => ({
    startTime: performance.now() - Math.random() * 5000,
  }));

  let frameId = null;

  function animate(time) {
    const isHidden = container.classList.contains('hidden');
    if (!isHidden) {
      animations.forEach((ref, index) => {
        if (!ref.element) return;
        const state = animationState[index];
        const elapsed = (time - state.startTime) / 1000;
        const progress = (elapsed % ref.duration) / ref.duration;
        const currentY = ref.from + (ref.to - ref.from) * progress;
        ref.element.style.transform = `translateY(${currentY}px)`;
      });
    }
    frameId = requestAnimationFrame(animate);
  }

  function handleScroll() {
    if (container.classList.contains('hidden')) return;
    const opacity = Math.max(0, 1 - window.scrollY / 250);
    container.style.opacity = opacity;
  }

  window.addEventListener('scroll', handleScroll);
  frameId = requestAnimationFrame(animate);
}

// Initialize App
initLightLines();
checkAuth();
