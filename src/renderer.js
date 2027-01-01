import appIconUrl from './assets/images/icon.png';

// ==========================================================================
// DOM References
// ==========================================================================

const el = (id) => document.getElementById(id);

const appShell = el('app-shell');
const sidebarBrandLogo = el('sidebar-brand-logo');
const welcomeBrandLogo = el('welcome-brand-logo');

// Sidebar
const btnRescan = el('btn-rescan');
const btnSettings = el('btn-settings');
const aiActiveDot = el('ai-active-dot');
const btnSelectProject = el('btn-select-project');
const projectCard = el('project-card');
const projectNameEl = el('project-name');
const projectTypeBadge = el('project-type-badge');
const projectRouteCount = el('project-route-count');
const btnSwitchProject = el('btn-switch-project');

const sidebarControls = el('sidebar-controls');
const routeSearch = el('route-search');
const btnClearSearch = el('btn-clear-search');
const searchKbd = el('search-kbd');
const methodFilterButtons = document.querySelectorAll('.filter-pill');
const btnToggleGroup = el('btn-toggle-group');
const routeList = el('route-list');

const scanModeBtn = el('scan-mode-btn');
const scanModeDot = el('scan-mode-dot');
const scanModeLabel = el('scan-mode-label');
const btnShortcuts = el('btn-shortcuts');
const sidebarResizer = el('sidebar-resizer');

// Main / Welcome / Workspace
const welcomeView = el('welcome-view');
const workspaceView = el('workspace-view');
const welcomeOpenProject = el('welcome-open-project');
const welcomeManualRequest = el('welcome-manual-request');
const recentProjectsSection = el('recent-projects-section');
const recentProjectsList = el('recent-projects-list');

// Topbar & Context Bar
const btnToggleSidebar = el('btn-toggle-sidebar');
const requestMethodSelect = el('request-method');
const requestUrl = el('request-url');
const btnCopyCurl = el('btn-copy-curl');
const btnSend = el('btn-send');
const sendLabel = btnSend.querySelector('.send-label');
const sendIcon = btnSend.querySelector('.send-icon');
const sendSpinner = el('send-spinner');
const btnToggleLayout = el('btn-toggle-layout');
const iconLayoutHorizontal = el('icon-layout-horizontal');
const iconLayoutVertical = el('icon-layout-vertical');
const btnHistory = el('btn-history');
const historyBadge = el('history-badge');

const routeMetaInfo = el('route-meta-info');
const routeFileBadge = el('route-file-badge');
const routeFileText = el('route-file-text');
const routeDetectBadge = el('route-detect-badge');
const btnRedetectParams = el('btn-redetect-params');

// Workbench & Request Tabs
const workbench = el('workbench');
const workbenchResizer = el('workbench-resizer');
const tabs = document.querySelectorAll('.pane-tabs .tab');
const tabPanes = document.querySelectorAll('.tab-pane');

const countParams = el('count-params');
const countPath = el('count-path');
const countHeaders = el('count-headers');
const dotBody = el('dot-body');

const queryParamsList = el('query-params-list');
const paramsTableHead = el('params-table-head');
const btnAddParam = el('btn-add-param');

const pathParamsList = el('path-params-list');
const pathTableHead = el('path-table-head');
const btnAddPathVar = el('btn-add-path-var');

const headersList = el('headers-list');
const headersTableHead = el('headers-table-head');
const btnAddHeader = el('btn-add-header');
const presetChips = document.querySelectorAll('.preset-chip');

const bodyOptions = document.querySelectorAll('input[name="bodyType"]');
const bodyNoneHint = el('body-none-hint');
const bodyFormWrapper = el('body-form-wrapper');
const bodyTableHead = el('body-table-head');
const bodyAutoForm = el('body-auto-form');
const bodyFormActions = el('body-form-actions');
const btnFormToJson = el('btn-form-to-json');
const btnAddBodyField = el('btn-add-body-field');
const bodyJsonActions = el('body-json-actions');
const bodyRawJson = el('body-raw-json');
const jsonValidationStatus = el('json-validation-status');
const btnFormatJson = el('btn-format-json');
const btnClearJson = el('btn-clear-json');

// Response Viewer
const viewModeButtons = document.querySelectorAll('.view-mode-btn');
const countRespHeaders = el('count-resp-headers');
const responseStatus = el('response-status');
const responseTime = el('response-time');
const responseSize = el('response-size');
const btnWrapToggle = el('btn-wrap-toggle');
const btnCopyResponse = el('btn-copy-response');

const responseEmpty = el('response-empty');
const responseLoading = el('response-loading');
const responseLoadingUrl = el('response-loading-url');
const responseError = el('response-error');
const responseErrorMsg = el('response-error-msg');
const responseErrorHint = el('response-error-hint');
const btnRetryRequest = el('btn-retry-request');

const responsePretty = el('response-pretty');
const responsePrettyContent = el('response-pretty-content');
const responseRaw = el('response-raw');
const responseRawContent = el('response-raw-content');
const responseHeadersPane = el('response-headers');
const responseHeadersBody = el('response-headers-body');
const responseHtml = el('response-html');
const responseHtmlFrame = el('response-html-frame');

// Drawers & Modals
const drawerBackdrop = el('drawer-backdrop');
const historyDrawer = el('history-drawer');
const historyList = el('history-list');
const btnClearHistory = el('btn-clear-history');
const btnCloseHistory = el('btn-close-history');

const settingsModal = el('settings-modal');
const btnCloseSettings = el('btn-close-settings');
const btnCloseSettingsX = el('btn-close-settings-x');
const btnSaveSettings = el('btn-save-settings');
const btnClearApiKey = el('btn-clear-api-key');
const inputApiKey = el('input-api-key');
const btnToggleApiKey = el('btn-toggle-api-key');
const iconEye = el('icon-eye');
const iconEyeOff = el('icon-eye-off');
const aiStatusBanner = el('ai-status-banner');
const aiModalDot = el('ai-modal-dot');
const aiModalStatusText = el('ai-modal-status-text');

const shortcutsModal = el('shortcuts-modal');
const btnCloseShortcuts = el('btn-close-shortcuts');

const toastContainer = el('toast-container');

// ==========================================================================
// Constants & State
// ==========================================================================

const STORAGE_KEYS = {
  aiKey: 'api_xray_ai_key',
  recents: 'api_xray_recent_projects',
  layout: 'api_xray_layout',
  groupRoutes: 'api_xray_group_routes',
  sidebarWidth: 'api_xray_sidebar_width',
  paneRatio: 'api_xray_pane_ratio',
};

const VALID_HTTP_METHODS = ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'];

const METHOD_COLORS = {
  GET: 'var(--method-get)',
  POST: 'var(--method-post)',
  PUT: 'var(--method-put)',
  PATCH: 'var(--method-patch)',
  DELETE: 'var(--method-delete)',
  HEAD: 'var(--method-head)',
  OPTIONS: 'var(--method-options)',
};

const FRAMEWORK_LABELS = {
  nextjs: 'Next.js',
  express: 'Express',
  fastapi: 'FastAPI',
  flask: 'Flask',
};

const DEFAULT_PORTS = {
  nextjs: 3000,
  express: 3000,
  fastapi: 8000,
  flask: 5000,
};

let state = {
  project: { path: null, name: null, type: null },
  routes: [],
  currentRoute: null,
  activeRouteKey: null,
  searchQuery: '',
  methodFilter: 'ALL',
  groupByFile: readStorage(STORAGE_KEYS.groupRoutes, 'true') !== 'false',
  collapsedGroups: new Set(),
  aiKey: readStorage(STORAGE_KEYS.aiKey, ''),
  layout: readStorage(STORAGE_KEYS.layout, 'vertical'),
  wordWrap: true,
  responseViewMode: 'pretty',
  responseState: 'empty', // empty | loading | error | content
  lastResult: null,
  lastRawCopyText: '',
  history: [],
  routeSelectionSeq: 0,
  manualMode: false,
};

// ==========================================================================
// Initialization
// ==========================================================================

function init() {
  // Set bundled logo images
  if (sidebarBrandLogo) sidebarBrandLogo.src = appIconUrl;
  if (welcomeBrandLogo) welcomeBrandLogo.src = appIconUrl;

  // Restore layout & splitter preferences
  applyLayout(state.layout);
  const savedSidebarWidth = parseInt(readStorage(STORAGE_KEYS.sidebarWidth, ''), 10);
  if (savedSidebarWidth >= 220 && savedSidebarWidth <= 460) {
    document.documentElement.style.setProperty('--sidebar-width', `${savedSidebarWidth}px`);
  }
  const savedRatio = parseFloat(readStorage(STORAGE_KEYS.paneRatio, ''));
  if (savedRatio >= 20 && savedRatio <= 80) {
    document.documentElement.style.setProperty('--request-pane-ratio', `${savedRatio}%`);
  }

  // Group button state
  btnToggleGroup.classList.toggle('active', state.groupByFile);

  // Sync AI status indicators & method color
  syncAiIndicators();
  updateMethodSelectColor();

  // Seed one empty editable header row for quick convenience
  addKvRow(headersList, {
    key: '',
    val: '',
    keyPlaceholder: 'Header (e.g., Authorization)',
    valPlaceholder: 'Value (e.g., Bearer ...)',
    removable: true,
    onChange: updateTabCounts,
  });

  updateTabCounts();
  renderRecentProjects();
  setupEventListeners();
  setupResizers();
}

// ==========================================================================
// Event Listeners
// ==========================================================================

function setupEventListeners() {
  // Project selection
  btnSelectProject.addEventListener('click', handleSelectProject);
  btnSwitchProject.addEventListener('click', handleSelectProject);
  welcomeOpenProject.addEventListener('click', handleSelectProject);
  btnRescan.addEventListener('click', () => {
    if (state.project.path) {
      loadRoutes({ announce: true });
    }
  });

  welcomeManualRequest.addEventListener('click', () => {
    state.manualMode = true;
    showWorkspaceView();
    requestUrl.focus();
  });

  // Sidebar search & filters
  routeSearch.addEventListener('input', () => {
    state.searchQuery = routeSearch.value.trim().toLowerCase();
    const hasQuery = routeSearch.value.length > 0;
    btnClearSearch.classList.toggle('hidden', !hasQuery);
    searchKbd.classList.toggle('hidden', hasQuery || document.activeElement === routeSearch);
    renderRouteList();
  });
  routeSearch.addEventListener('focus', () => searchKbd.classList.add('hidden'));
  routeSearch.addEventListener('blur', () => {
    searchKbd.classList.toggle('hidden', routeSearch.value.length > 0);
  });
  btnClearSearch.addEventListener('click', () => {
    routeSearch.value = '';
    state.searchQuery = '';
    btnClearSearch.classList.add('hidden');
    searchKbd.classList.remove('hidden');
    renderRouteList();
    routeSearch.focus();
  });

  methodFilterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      methodFilterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.methodFilter = btn.dataset.method;
      renderRouteList();
    });
  });

  btnToggleGroup.addEventListener('click', () => {
    state.groupByFile = !state.groupByFile;
    btnToggleGroup.classList.toggle('active', state.groupByFile);
    writeStorage(STORAGE_KEYS.groupRoutes, String(state.groupByFile));
    renderRouteList();
  });

  // Sidebar toggle & layout toggle
  btnToggleSidebar.addEventListener('click', () => {
    appShell.classList.toggle('sidebar-collapsed');
  });

  btnToggleLayout.addEventListener('click', () => {
    state.layout = state.layout === 'vertical' ? 'horizontal' : 'vertical';
    writeStorage(STORAGE_KEYS.layout, state.layout);
    applyLayout(state.layout);
  });

  // Request topbar
  requestMethodSelect.addEventListener('change', updateMethodSelectColor);
  btnSend.addEventListener('click', handleSendRequest);
  btnRetryRequest.addEventListener('click', handleSendRequest);
  btnCopyCurl.addEventListener('click', handleCopyCurl);

  requestUrl.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendRequest();
    }
  });

  btnRedetectParams.addEventListener('click', () => {
    if (state.currentRoute) {
      detectAndRenderRouteParams(state.currentRoute, { autoFocusTab: false, announce: true });
    }
  });

  // Request Tabs
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  // Add buttons for KV rows
  btnAddParam.addEventListener('click', () => {
    removeEmptyHint(queryParamsList);
    addKvRow(queryParamsList, {
      keyPlaceholder: 'param_name',
      valPlaceholder: 'value',
      removable: true,
      focusKey: true,
      onChange: updateTabCounts,
    });
    updateTabCounts();
  });

  btnAddPathVar.addEventListener('click', () => {
    removeEmptyHint(pathParamsList);
    addKvRow(pathParamsList, {
      keyPlaceholder: 'variable',
      valPlaceholder: 'value',
      removable: true,
      focusKey: true,
      onChange: updateTabCounts,
    });
    updateTabCounts();
  });

  btnAddHeader.addEventListener('click', () => {
    removeEmptyHint(headersList);
    addKvRow(headersList, {
      keyPlaceholder: 'Header-Name',
      valPlaceholder: 'Value',
      removable: true,
      focusKey: true,
      onChange: updateTabCounts,
    });
    updateTabCounts();
  });

  btnAddBodyField.addEventListener('click', () => {
    removeEmptyHint(bodyAutoForm);
    addKvRow(bodyAutoForm, {
      keyPlaceholder: 'field_name',
      valPlaceholder: 'value',
      removable: true,
      focusKey: true,
      onChange: updateTabCounts,
    });
    updateTabCounts();
  });

  presetChips.forEach((chip) => {
    chip.addEventListener('click', () => applyHeaderPreset(chip.dataset.preset));
  });

  // Body type switching & JSON editor helpers
  bodyOptions.forEach((radio) => {
    radio.addEventListener('change', (e) => {
      switchBodyType(e.target.value);
      updateTabCounts();
    });
  });

  btnFormToJson.addEventListener('click', () => {
    const formObj = collectKeyValue(bodyAutoForm, { includeEmptyValues: true });
    bodyRawJson.value = JSON.stringify(formObj, null, 2);
    const jsonRadio = document.querySelector('input[name="bodyType"][value="json"]');
    if (jsonRadio) jsonRadio.checked = true;
    switchBodyType('json');
    updateJsonValidation();
    updateTabCounts();
    bodyRawJson.focus();
  });

  bodyRawJson.addEventListener('input', () => {
    updateJsonValidation();
    updateTabCounts();
  });

  bodyRawJson.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = bodyRawJson.selectionStart;
      const end = bodyRawJson.selectionEnd;
      bodyRawJson.value = bodyRawJson.value.slice(0, start) + '  ' + bodyRawJson.value.slice(end);
      bodyRawJson.selectionStart = bodyRawJson.selectionEnd = start + 2;
    }
  });

  btnFormatJson.addEventListener('click', () => {
    const raw = bodyRawJson.value.trim();
    if (!raw) return;
    try {
      bodyRawJson.value = JSON.stringify(JSON.parse(raw), null, 2);
      updateJsonValidation();
      showToast('JSON formatted', 'success');
    } catch (err) {
      updateJsonValidation();
      showToast(`Invalid JSON: ${err.message}`, 'error');
    }
  });

  btnClearJson.addEventListener('click', () => {
    bodyRawJson.value = '';
    updateJsonValidation();
    updateTabCounts();
    bodyRawJson.focus();
  });

  // Response view modes & tools
  viewModeButtons.forEach((btn) => {
    btn.addEventListener('click', () => switchResponseMode(btn.dataset.mode));
  });

  btnWrapToggle.addEventListener('click', () => {
    state.wordWrap = !state.wordWrap;
    btnWrapToggle.classList.toggle('active', state.wordWrap);
    document.querySelectorAll('.code-view').forEach((pre) => {
      pre.classList.toggle('wrap-lines', state.wordWrap);
    });
  });

  btnCopyResponse.addEventListener('click', async () => {
    if (!state.lastRawCopyText) {
      showToast('Nothing to copy yet', 'warning');
      return;
    }
    await copyToClipboard(state.lastRawCopyText, 'Response copied to clipboard');
  });

  // History drawer
  btnHistory.addEventListener('click', openHistoryDrawer);
  btnCloseHistory.addEventListener('click', closeHistoryDrawer);
  drawerBackdrop.addEventListener('click', closeHistoryDrawer);
  btnClearHistory.addEventListener('click', () => {
    state.history = [];
    renderHistory();
    showToast('History cleared');
  });

  // AI Settings Modal
  btnSettings.addEventListener('click', openSettingsModal);
  scanModeBtn.addEventListener('click', openSettingsModal);
  btnCloseSettings.addEventListener('click', closeSettingsModal);
  btnCloseSettingsX.addEventListener('click', closeSettingsModal);
  settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) closeSettingsModal();
  });

  btnSaveSettings.addEventListener('click', () => {
    state.aiKey = inputApiKey.value.trim();
    writeStorage(STORAGE_KEYS.aiKey, state.aiKey);
    syncAiIndicators();
    closeSettingsModal();
    showToast(
      state.aiKey ? 'AI Deep Scanning enabled' : 'Switched to local regex scanning',
      'success'
    );
  });

  btnClearApiKey.addEventListener('click', () => {
    state.aiKey = '';
    inputApiKey.value = '';
    writeStorage(STORAGE_KEYS.aiKey, '');
    syncAiIndicators();
    closeSettingsModal();
    showToast('Gemini API key removed');
  });

  btnToggleApiKey.addEventListener('click', () => {
    const show = inputApiKey.type === 'password';
    inputApiKey.type = show ? 'text' : 'password';
    iconEye.classList.toggle('hidden', show);
    iconEyeOff.classList.toggle('hidden', !show);
  });

  inputApiKey.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      btnSaveSettings.click();
    }
  });

  // Shortcuts Modal
  btnShortcuts.addEventListener('click', openShortcutsModal);
  btnCloseShortcuts.addEventListener('click', closeShortcutsModal);
  shortcutsModal.addEventListener('click', (e) => {
    if (e.target === shortcutsModal) closeShortcutsModal();
  });

  // Global keyboard shortcuts
  document.addEventListener('keydown', handleGlobalKeydown);
}

function handleGlobalKeydown(e) {
  const isMod = e.ctrlKey || e.metaKey;
  const tag = (document.activeElement?.tagName || '').toLowerCase();
  const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select';

  if (e.key === 'Escape') {
    if (!settingsModal.classList.contains('hidden')) closeSettingsModal();
    else if (!shortcutsModal.classList.contains('hidden')) closeShortcutsModal();
    else if (!historyDrawer.classList.contains('hidden')) closeHistoryDrawer();
    return;
  }

  if (isMod && e.key === 'Enter') {
    if (!workspaceView.classList.contains('hidden')) {
      e.preventDefault();
      handleSendRequest();
    }
    return;
  }

  if (isMod && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    appShell.classList.remove('sidebar-collapsed');
    routeSearch.focus();
    routeSearch.select();
    return;
  }

  if (e.key === '/' && !isTyping && !isMod && settingsModal.classList.contains('hidden')) {
    e.preventDefault();
    appShell.classList.remove('sidebar-collapsed');
    routeSearch.focus();
    return;
  }

  if (isMod && e.key.toLowerCase() === 'o') {
    e.preventDefault();
    handleSelectProject();
    return;
  }

  if (isMod && e.key.toLowerCase() === 'l') {
    if (!workspaceView.classList.contains('hidden')) {
      e.preventDefault();
      requestUrl.focus();
      requestUrl.select();
    }
    return;
  }

  if (isMod && e.key === '\\') {
    e.preventDefault();
    appShell.classList.toggle('sidebar-collapsed');
    return;
  }

  if (e.key === '?' && !isTyping && !isMod) {
    e.preventDefault();
    openShortcutsModal();
  }
}

// ==========================================================================
// Project Loading & Route Discovery
// ==========================================================================

async function handleSelectProject() {
  const folderPath = await window.electronAPI.selectFolder();
  if (!folderPath) return;
  await openProject(folderPath);
}

async function openProject(folderPath) {
  const type = await window.electronAPI.detectProject(folderPath);

  if (type === 'other') {
    showToast(
      'Could not detect a Next.js, Express, FastAPI, or Flask project in this folder.',
      'error'
    );
    return false;
  }

  const folderName = getBaseName(folderPath) || folderPath;
  state.project = { path: folderPath, name: folderName, type };
  state.currentRoute = null;
  state.activeRouteKey = null;
  state.collapsedGroups.clear();

  // Save to recent projects
  saveRecentProject({ path: folderPath, name: folderName, type });
  renderRecentProjects();

  // Update project card in sidebar
  btnSelectProject.classList.add('hidden');
  projectCard.classList.remove('hidden');
  sidebarControls.classList.remove('hidden');
  btnRescan.classList.remove('hidden');
  projectNameEl.textContent = folderName;
  projectNameEl.title = folderPath;
  projectTypeBadge.textContent = FRAMEWORK_LABELS[type] || type.toUpperCase();
  projectTypeBadge.dataset.fw = type;

  // Hide route context bar until a route is selected
  routeMetaInfo.classList.add('hidden');

  // Switch straight into workspace view
  showWorkspaceView();

  // Load routes
  await loadRoutes({ announce: false });
  return true;
}

async function loadRoutes({ announce = false } = {}) {
  renderSidebarScanning(state.aiKey ? 'Analyzing project structure...' : 'Scanning endpoints...');
  projectRouteCount.textContent = 'Scanning...';

  let routes = [];
  let usedAi = false;

  if (state.aiKey) {
    try {
      const likelyFiles = await window.electronAPI.aiScanStructure(state.project.path, state.aiKey);
      if (likelyFiles && likelyFiles.length > 0) {
        renderSidebarScanning('Extracting endpoints...');
        routes = await window.electronAPI.scanSpecificFiles(
          state.project.path,
          likelyFiles,
          state.project.type
        );
        usedAi = routes.length > 0;
      }
    } catch (err) {
      console.warn('AI structure scan failed, falling back to regex scan:', err);
    }
  }

  if (routes.length === 0) {
    renderSidebarScanning('Scanning routes...');
    try {
      routes = await window.electronAPI.scanRoutes(state.project.path, state.project.type);
    } catch (err) {
      console.error('Route scan error:', err);
      routes = [];
    }
  }

  // Deduplicate routes
  const uniqueRoutes = [];
  const seenKeys = new Set();
  for (const route of routes) {
    const key = `${route.method}:${route.path}`;
    if (!seenKeys.has(key)) {
      seenKeys.add(key);
      uniqueRoutes.push({
        ...route,
        relativeFile: getRelativePath(state.project.path, route.file),
        key,
      });
    }
  }

  // Sort by file group then path then method
  uniqueRoutes.sort((a, b) => {
    const fileCmp = (a.relativeFile || '').localeCompare(b.relativeFile || '');
    if (fileCmp !== 0) return fileCmp;
    const pathCmp = (a.path || '').localeCompare(b.path || '');
    if (pathCmp !== 0) return pathCmp;
    return (a.method || '').localeCompare(b.method || '');
  });

  state.routes = uniqueRoutes;
  projectRouteCount.textContent = `${uniqueRoutes.length} route${uniqueRoutes.length === 1 ? '' : 's'}`;
  renderRouteList();

  if (announce) {
    if (uniqueRoutes.length === 0) {
      showToast('No routes found in this project', 'warning');
    } else {
      showToast(
        `Found ${uniqueRoutes.length} route${uniqueRoutes.length === 1 ? '' : 's'}${usedAi ? ' (AI)' : ''}`,
        'success'
      );
    }
  }
}

function renderSidebarScanning(label) {
  routeList.textContent = '';
  const wrap = document.createElement('div');
  wrap.className = 'sidebar-scanning';
  const spinner = document.createElement('span');
  spinner.className = 'spinner spinner-lg';
  const text = document.createElement('span');
  text.textContent = label;
  wrap.append(spinner, text);
  routeList.appendChild(wrap);
}

function getFilteredRoutes() {
  return state.routes.filter((route) => {
    if (state.methodFilter !== 'ALL') {
      if (route.method !== state.methodFilter) return false;
    }
    if (state.searchQuery) {
      const q = state.searchQuery;
      const inPath = (route.path || '').toLowerCase().includes(q);
      const inMethod = (route.method || '').toLowerCase().includes(q);
      const inFile = (route.relativeFile || '').toLowerCase().includes(q);
      if (!inPath && !inMethod && !inFile) return false;
    }
    return true;
  });
}

function renderRouteList() {
  routeList.textContent = '';

  if (!state.project.path) {
    const empty = document.createElement('div');
    empty.className = 'sidebar-empty';
    const p = document.createElement('p');
    p.textContent = 'Open a Next.js, Express, FastAPI, or Flask folder to list its API routes.';
    empty.appendChild(p);
    routeList.appendChild(empty);
    return;
  }

  if (state.routes.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'sidebar-empty';
    const p = document.createElement('p');
    p.textContent = 'No API routes detected in this folder.';
    const rescanBtn = document.createElement('button');
    rescanBtn.type = 'button';
    rescanBtn.className = 'btn btn-secondary btn-sm';
    rescanBtn.textContent = 'Rescan';
    rescanBtn.addEventListener('click', () => loadRoutes({ announce: true }));
    empty.append(p, rescanBtn);
    routeList.appendChild(empty);
    return;
  }

  const filtered = getFilteredRoutes();

  if (filtered.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'sidebar-empty';
    const p = document.createElement('p');
    p.textContent = 'No endpoints match your filters.';
    const clearBtn = document.createElement('button');
    clearBtn.type = 'button';
    clearBtn.className = 'btn btn-secondary btn-sm';
    clearBtn.textContent = 'Clear filters';
    clearBtn.addEventListener('click', () => {
      routeSearch.value = '';
      state.searchQuery = '';
      state.methodFilter = 'ALL';
      btnClearSearch.classList.add('hidden');
      searchKbd.classList.remove('hidden');
      methodFilterButtons.forEach((b) => {
        b.classList.toggle('active', b.dataset.method === 'ALL');
      });
      renderRouteList();
    });
    empty.append(p, clearBtn);
    routeList.appendChild(empty);
    return;
  }

  if (!state.groupByFile) {
    filtered.forEach((route) => {
      routeList.appendChild(createRouteButton(route));
    });
    return;
  }

  // Group routes by relative file path
  const groups = new Map();
  for (const route of filtered) {
    const groupKey = route.relativeFile || 'routes';
    if (!groups.has(groupKey)) groups.set(groupKey, []);
    groups.get(groupKey).push(route);
  }

  const isSearching = Boolean(state.searchQuery);

  for (const [groupName, items] of groups.entries()) {
    const groupEl = document.createElement('div');
    groupEl.className = 'route-group';
    if (!isSearching && state.collapsedGroups.has(groupName)) {
      groupEl.classList.add('collapsed');
    }

    const header = document.createElement('button');
    header.type = 'button';
    header.className = 'route-group-header';
    header.title = groupName;

    const titleWrap = document.createElement('span');
    titleWrap.className = 'route-group-title';
    titleWrap.innerHTML =
      '<svg class="route-group-chevron" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>';

    const nameSpan = document.createElement('span');
    nameSpan.className = 'route-group-name';
    nameSpan.textContent = formatGroupLabel(groupName);
    titleWrap.appendChild(nameSpan);

    const countSpan = document.createElement('span');
    countSpan.className = 'route-group-count';
    countSpan.textContent = String(items.length);

    header.append(titleWrap, countSpan);
    header.addEventListener('click', () => {
      if (state.collapsedGroups.has(groupName)) {
        state.collapsedGroups.delete(groupName);
        groupEl.classList.remove('collapsed');
      } else {
        state.collapsedGroups.add(groupName);
        groupEl.classList.add('collapsed');
      }
    });

    const itemsContainer = document.createElement('div');
    itemsContainer.className = 'route-group-items';
    items.forEach((route) => {
      itemsContainer.appendChild(createRouteButton(route));
    });

    groupEl.append(header, itemsContainer);
    routeList.appendChild(groupEl);
  }
}

function createRouteButton(route) {
  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'route-item';
  btn.dataset.routeKey = route.key;
  if (state.activeRouteKey === route.key) btn.classList.add('active');
  btn.title = `${route.method} ${route.path}${route.relativeFile ? '\n' + route.relativeFile : ''}`;

  const methodSpan = document.createElement('span');
  const safeMethodClass = VALID_HTTP_METHODS.includes(route.method)
    ? route.method
    : ['ANY', 'ALL', 'UNKNOWN'].includes(route.method)
      ? route.method
      : 'ANY';
  methodSpan.className = `route-method method-${safeMethodClass}`;
  methodSpan.textContent = route.method;

  const pathSpan = document.createElement('span');
  pathSpan.className = 'route-path';
  pathSpan.textContent = route.path;

  btn.append(methodSpan, pathSpan);
  btn.addEventListener('click', () => selectRoute(route));
  return btn;
}

// ==========================================================================
// Route Selection & Parameter Detection
// ==========================================================================

async function selectRoute(route) {
  state.currentRoute = route;
  state.activeRouteKey = route.key;

  // Highlight active item without rebuilding list
  document.querySelectorAll('.route-item').forEach((item) => {
    item.classList.toggle('active', item.dataset.routeKey === route.key);
  });

  showWorkspaceView();

  // Populate default localhost URL for the detected framework
  const defaultPort = DEFAULT_PORTS[state.project.type] || 3000;
  const routePath = route.path.startsWith('/') ? route.path : `/${route.path}`;
  requestUrl.value = `http://localhost:${defaultPort}${routePath}`;

  // Safely assign HTTP method (ANY/ALL/UNKNOWN fall back to GET)
  if (VALID_HTTP_METHODS.includes(route.method)) {
    requestMethodSelect.value = route.method;
  } else {
    requestMethodSelect.value = 'GET';
  }
  updateMethodSelectColor();

  // Update route context bar
  routeMetaInfo.classList.remove('hidden');
  routeFileText.textContent = route.relativeFile || getBaseName(route.file);
  routeFileBadge.title = route.file || '';

  // Detect parameters
  await detectAndRenderRouteParams(route, { autoFocusTab: true, announce: false });
}

async function detectAndRenderRouteParams(route, { autoFocusTab = true, announce = false } = {}) {
  const seq = ++state.routeSelectionSeq;

  setLoadingHint(queryParamsList, paramsTableHead, 'Detecting query parameters...');
  setLoadingHint(pathParamsList, pathTableHead, 'Detecting path variables...');
  setLoadingHint(bodyAutoForm, bodyTableHead, 'Detecting body fields...');
  routeDetectBadge.textContent = 'Scanning...';
  routeDetectBadge.classList.remove('is-ai');

  let params = { query: [], body: [], params: [] };
  let usedAi = false;

  if (state.aiKey) {
    try {
      params = await window.electronAPI.aiDetectParams(
        state.project.path,
        route.path,
        route.method,
        route.file,
        state.aiKey
      );
      usedAi = true;
    } catch (err) {
      console.warn('AI parameter detection failed, falling back to local regex:', err);
      params = await window.electronAPI.detectParams(
        route.file,
        route.method,
        state.project.type
      );
    }
  } else {
    params = await window.electronAPI.detectParams(
      route.file,
      route.method,
      state.project.type
    );
  }

  // Ignore stale responses if the user clicked a different route
  if (seq !== state.routeSelectionSeq) return;

  const queryList = Array.isArray(params?.query) ? params.query : [];
  const pathList = Array.isArray(params?.params) ? params.params : [];
  const bodyList = Array.isArray(params?.body) ? params.body : [];

  renderDetectedParams(queryParamsList, paramsTableHead, queryList, {
    emptyText: 'No query parameters detected. Add one manually if needed.',
    placeholderPrefix: 'Value for',
  });
  renderDetectedParams(pathParamsList, pathTableHead, pathList, {
    emptyText: 'No path variables detected for this endpoint.',
    placeholderPrefix: 'Value for',
  });
  renderDetectedParams(bodyAutoForm, bodyTableHead, bodyList, {
    emptyText: 'No body fields detected. Click + Add Field or switch to Raw JSON.',
    placeholderPrefix: 'Value for',
  });

  // Update body mode automatically based on detected fields
  if (bodyList.length > 0) {
    const formRadio = document.querySelector('input[name="bodyType"][value="form"]');
    if (formRadio) formRadio.checked = true;
    switchBodyType('form');
  } else {
    const noneRadio = document.querySelector('input[name="bodyType"][value="none"]');
    if (noneRadio) noneRadio.checked = true;
    switchBodyType('none');
  }

  // Detection badge
  const isFlexibleMethod = ['ANY', 'ALL', 'UNKNOWN'].includes(route.method);
  if (usedAi) {
    routeDetectBadge.textContent = isFlexibleMethod ? 'AI · Any Method' : 'AI';
    routeDetectBadge.classList.add('is-ai');
  } else {
    routeDetectBadge.textContent = isFlexibleMethod ? 'Local · Any Method' : 'Local';
    routeDetectBadge.classList.remove('is-ai');
  }

  updateTabCounts();

  // Smartly jump to the most useful tab
  if (autoFocusTab) {
    if (bodyList.length > 0) switchTab('body');
    else if (pathList.length > 0) switchTab('path');
    else if (queryList.length > 0) switchTab('params');
  }

  if (announce) {
    const total = queryList.length + pathList.length + bodyList.length;
    showToast(
      `Detected ${total} parameter${total === 1 ? '' : 's'}${usedAi ? ' using AI' : ''}`,
      'success'
    );
  }
}

function setLoadingHint(container, tableHead, text) {
  if (tableHead) tableHead.classList.add('hidden');
  container.textContent = '';
  const hint = document.createElement('div');
  hint.className = 'empty-hint';
  hint.textContent = text;
  container.appendChild(hint);
}

function renderDetectedParams(container, tableHead, paramNames, { emptyText, placeholderPrefix }) {
  container.textContent = '';

  if (paramNames.length === 0) {
    if (tableHead) tableHead.classList.add('hidden');
    const hint = document.createElement('div');
    hint.className = 'empty-hint';
    hint.textContent = emptyText;
    container.appendChild(hint);
    return;
  }

  if (tableHead) tableHead.classList.remove('hidden');

  paramNames.forEach((paramName) => {
    addKvRow(container, {
      key: paramName,
      val: '',
      readonlyKey: true,
      autoTag: true,
      keyPlaceholder: 'key',
      valPlaceholder: `${placeholderPrefix} ${paramName}`,
      removable: true,
      onChange: updateTabCounts,
    });
  });
}

function addKvRow(
  container,
  {
    key = '',
    val = '',
    enabled = true,
    readonlyKey = false,
    autoTag = false,
    keyPlaceholder = 'Key',
    valPlaceholder = 'Value',
    removable = true,
    focusKey = false,
    focusVal = false,
    onChange = null,
  } = {}
) {
  const row = document.createElement('div');
  row.className = 'kv-row';
  if (!enabled) row.classList.add('disabled');

  const check = document.createElement('input');
  check.type = 'checkbox';
  check.className = 'kv-check';
  check.checked = enabled;
  check.title = 'Enable or disable this row';
  check.addEventListener('change', () => {
    row.classList.toggle('disabled', !check.checked);
    if (onChange) onChange();
  });

  const keyWrap = document.createElement('div');
  keyWrap.className = 'kv-key-wrap';

  const keyInput = document.createElement('input');
  keyInput.type = 'text';
  keyInput.className = 'kv-key';
  keyInput.value = key;
  keyInput.placeholder = keyPlaceholder;
  keyInput.spellcheck = false;
  if (readonlyKey) keyInput.readOnly = true;
  if (onChange) keyInput.addEventListener('input', onChange);
  keyWrap.appendChild(keyInput);

  if (autoTag) {
    const tag = document.createElement('span');
    tag.className = 'kv-auto-tag';
    tag.textContent = 'auto';
    keyWrap.appendChild(tag);
  }

  const valInput = document.createElement('input');
  valInput.type = 'text';
  valInput.className = 'kv-val';
  valInput.value = val;
  valInput.placeholder = valPlaceholder;
  valInput.spellcheck = false;
  if (onChange) valInput.addEventListener('input', onChange);

  const removeBtn = document.createElement('button');
  removeBtn.type = 'button';
  removeBtn.className = 'btn-remove';
  removeBtn.title = 'Remove row';
  removeBtn.setAttribute('aria-label', 'Remove row');
  removeBtn.innerHTML =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';

  if (removable) {
    removeBtn.addEventListener('click', () => {
      row.remove();
      syncTableHeadVisibility();
      maybeRestoreEmptyHint(container);
      if (onChange) onChange();
    });
  } else {
    removeBtn.style.visibility = 'hidden';
  }

  row.append(check, keyWrap, valInput, removeBtn);
  container.appendChild(row);
  syncTableHeadVisibility();

  if (focusKey) keyInput.focus();
  else if (focusVal) valInput.focus();

  return { row, keyInput, valInput, check };
}

function removeEmptyHint(container) {
  const hint = container.querySelector('.empty-hint');
  if (hint) hint.remove();
}

function maybeRestoreEmptyHint(container) {
  if (container.querySelectorAll('.kv-row').length > 0) return;
  let text = '';
  if (container === queryParamsList) text = 'No query parameters detected. Add one manually if needed.';
  else if (container === pathParamsList) text = 'No path variables detected for this endpoint.';
  else if (container === bodyAutoForm) text = 'No body fields detected. Click + Add Field or switch to Raw JSON.';
  else return;

  const hint = document.createElement('div');
  hint.className = 'empty-hint';
  hint.textContent = text;
  container.appendChild(hint);
}

function syncTableHeadVisibility() {
  paramsTableHead.classList.toggle('hidden', queryParamsList.querySelectorAll('.kv-row').length === 0);
  pathTableHead.classList.toggle('hidden', pathParamsList.querySelectorAll('.kv-row').length === 0);
  headersTableHead.classList.toggle('hidden', headersList.querySelectorAll('.kv-row').length === 0);
  bodyTableHead.classList.toggle('hidden', bodyAutoForm.querySelectorAll('.kv-row').length === 0);
}

function applyHeaderPreset(preset) {
  removeEmptyHint(headersList);
  if (preset === 'bearer') {
    const existing = findHeaderRow('authorization');
    if (existing) {
      existing.querySelector('.kv-check').checked = true;
      existing.classList.remove('disabled');
      const valInput = existing.querySelector('.kv-val');
      if (!valInput.value) valInput.value = 'Bearer ';
      valInput.focus();
    } else {
      addKvRow(headersList, {
        key: 'Authorization',
        val: 'Bearer ',
        focusVal: true,
        onChange: updateTabCounts,
      });
    }
  } else if (preset === 'json') {
    const existing = findHeaderRow('content-type');
    if (existing) {
      existing.querySelector('.kv-check').checked = true;
      existing.classList.remove('disabled');
      existing.querySelector('.kv-val').value = 'application/json';
    } else {
      addKvRow(headersList, {
        key: 'Content-Type',
        val: 'application/json',
        onChange: updateTabCounts,
      });
    }
  } else if (preset === 'apikey') {
    const existing = findHeaderRow('x-api-key');
    if (existing) {
      existing.querySelector('.kv-check').checked = true;
      existing.classList.remove('disabled');
      existing.querySelector('.kv-val').focus();
    } else {
      addKvRow(headersList, {
        key: 'X-API-Key',
        val: '',
        valPlaceholder: 'Your API key',
        focusVal: true,
        onChange: updateTabCounts,
      });
    }
  }
  updateTabCounts();
}

function findHeaderRow(lowerKey) {
  for (const row of headersList.querySelectorAll('.kv-row')) {
    const keyVal = row.querySelector('.kv-key')?.value.trim().toLowerCase();
    if (keyVal === lowerKey) return row;
  }
  return null;
}

function collectKeyValue(container, { includeEmptyValues = false } = {}) {
  const result = {};
  container.querySelectorAll('.kv-row').forEach((row) => {
    const check = row.querySelector('.kv-check');
    if (check && !check.checked) return;
    const key = row.querySelector('.kv-key')?.value.trim() || '';
    const val = row.querySelector('.kv-val')?.value.trim() || '';
    if (key && (includeEmptyValues || val !== '')) {
      result[key] = val;
    }
  });
  return result;
}

function countActiveRows(container) {
  let count = 0;
  container.querySelectorAll('.kv-row').forEach((row) => {
    const check = row.querySelector('.kv-check');
    const key = row.querySelector('.kv-key')?.value.trim();
    if ((!check || check.checked) && key) count++;
  });
  return count;
}

function updateTabCounts() {
  const pCount = countActiveRows(queryParamsList);
  const pathCount = countActiveRows(pathParamsList);
  const hCount = countActiveRows(headersList);

  setBadgeCount(countParams, pCount);
  setBadgeCount(countPath, pathCount);
  setBadgeCount(countHeaders, hCount);

  const bodyType = getSelectedBodyType();
  const hasBody =
    (bodyType === 'form' && countActiveRows(bodyAutoForm) > 0) ||
    (bodyType === 'json' && bodyRawJson.value.trim().length > 0);
  dotBody.classList.toggle('hidden', !hasBody);
}

function setBadgeCount(node, count) {
  node.textContent = String(count);
  node.classList.toggle('hidden', count === 0);
}

function getSelectedBodyType() {
  return document.querySelector('input[name="bodyType"]:checked')?.value || 'none';
}

function updateJsonValidation() {
  const raw = bodyRawJson.value.trim();
  if (!raw) {
    jsonValidationStatus.classList.add('hidden');
    return true;
  }
  jsonValidationStatus.classList.remove('hidden');
  try {
    JSON.parse(raw);
    jsonValidationStatus.textContent = 'Valid JSON';
    jsonValidationStatus.className = 'json-status valid';
    return true;
  } catch {
    jsonValidationStatus.textContent = 'Invalid JSON';
    jsonValidationStatus.className = 'json-status invalid';
    return false;
  }
}

// ==========================================================================
// Request Execution & Response Rendering
// ==========================================================================

async function handleSendRequest() {
  const rawUrl = requestUrl.value.trim();
  if (!rawUrl) {
    showToast('Enter a request URL first', 'warning');
    requestUrl.focus();
    return;
  }

  const pathParams = collectKeyValue(pathParamsList);
  const queryParams = collectKeyValue(queryParamsList);
  const headers = collectKeyValue(headersList);
  const method = requestMethodSelect.value;

  let body = null;
  const bodyType = getSelectedBodyType();
  if (bodyType === 'json') {
    const raw = bodyRawJson.value.trim();
    if (raw) {
      try {
        body = JSON.parse(raw);
      } catch (err) {
        switchTab('body');
        updateJsonValidation();
        bodyRawJson.focus();
        showToast(`Invalid JSON body: ${err.message}`, 'error');
        return;
      }
    } else {
      body = {};
    }
  } else if (bodyType === 'form') {
    body = collectKeyValue(bodyAutoForm);
  }

  const requestData = {
    url: rawUrl,
    method,
    pathParams,
    queryParams,
    headers,
    body,
  };

  setSendingState(true, rawUrl);

  try {
    const result = await window.electronAPI.sendRequest(requestData);
    state.lastResult = result;

    if (!result.success) {
      renderResponseError(result.error || 'Network or parsing error');
      addHistoryItem({
        method,
        url: rawUrl,
        status: 'ERR',
        timeTaken: null,
        requestData,
        bodyType,
        rawJsonText: bodyRawJson.value,
      });
      return;
    }

    renderResponseSuccess(result);
    addHistoryItem({
      method,
      url: result.requestDetails?.url || rawUrl,
      status: result.status,
      timeTaken: result.timeTaken || null,
      requestData,
      bodyType,
      rawJsonText: bodyRawJson.value,
    });
  } catch (err) {
    renderResponseError(err.message || 'Unexpected execution error');
  } finally {
    setSendingState(false);
  }
}

function setSendingState(isSending, urlText = '') {
  btnSend.disabled = isSending;
  sendLabel.textContent = isSending ? 'Sending' : 'Send';
  sendIcon.classList.toggle('hidden', isSending);
  sendSpinner.classList.toggle('hidden', !isSending);

  if (isSending) {
    responseLoadingUrl.textContent = urlText;
    showResponseState('loading');
    responseStatus.textContent = '...';
    responseStatus.className = 'status-pill status-idle';
    responseTime.textContent = '...';
    responseSize.classList.add('hidden');
  }
}

function showResponseState(mode) {
  state.responseState = mode;
  responseEmpty.classList.toggle('hidden', mode !== 'empty');
  responseLoading.classList.toggle('hidden', mode !== 'loading');
  responseError.classList.toggle('hidden', mode !== 'error');

  const showContent = mode === 'content';
  responsePretty.classList.toggle('hidden', !showContent || state.responseViewMode !== 'pretty');
  responseRaw.classList.toggle('hidden', !showContent || state.responseViewMode !== 'raw');
  responseHeadersPane.classList.toggle('hidden', !showContent || state.responseViewMode !== 'headers');
  responseHtml.classList.toggle('hidden', !showContent || state.responseViewMode !== 'html');
}

function renderResponseError(errorMessage) {
  responseStatus.textContent = 'ERR';
  responseStatus.className = 'status-pill status-error';
  responseTime.textContent = '---';
  responseSize.classList.add('hidden');
  countRespHeaders.classList.add('hidden');
  state.lastRawCopyText = '';

  responseErrorMsg.textContent = errorMessage;
  const lower = String(errorMessage).toLowerCase();
  if (lower.includes('fetch failed') || lower.includes('econnrefused')) {
    responseErrorHint.textContent =
      'Make sure your backend server is running and listening at this host and port.';
  } else if (lower.includes('invalid url')) {
    responseErrorHint.textContent =
      'Check that the URL starts with http:// or https:// and has no unreplaced characters.';
  } else {
    responseErrorHint.textContent =
      'Check your request URL, headers, and server logs, then try again.';
  }

  showResponseState('error');
}

function renderResponseSuccess(result) {
  const statusCode = Number(result.status);
  const statusLabel = `${result.status}${result.statusText ? ' ' + result.statusText : ''}`;
  responseStatus.textContent = statusLabel;
  responseStatus.className = `status-pill ${getStatusClass(statusCode)}`;
  responseTime.textContent = result.timeTaken || '---';

  // Raw string representation
  const rawText =
    result.data === null || result.data === undefined
      ? ''
      : typeof result.data === 'object'
        ? JSON.stringify(result.data, null, 2)
        : String(result.data);
  state.lastRawCopyText = rawText;

  // Size pill
  const byteSize = new Blob([rawText]).size;
  responseSize.textContent = formatBytes(byteSize);
  responseSize.classList.remove('hidden');

  // Raw view
  responseRawContent.textContent = rawText || '(Empty response body)';

  // Pretty view (syntax-highlighted JSON when parseable, else plain text)
  let isJson = false;
  let parsedJson = null;
  if (result.data !== null && typeof result.data === 'object') {
    isJson = true;
    parsedJson = result.data;
  } else if (typeof result.data === 'string' && result.data.trim()) {
    try {
      parsedJson = JSON.parse(result.data);
      isJson = true;
    } catch {
      isJson = false;
    }
  }

  if (isJson) {
    const prettyJson = JSON.stringify(parsedJson, null, 2);
    responsePrettyContent.innerHTML = highlightJson(prettyJson);
  } else {
    responsePrettyContent.textContent = rawText || '(Empty response body)';
  }

  // Response Headers table
  const headersObj = result.headers || {};
  const headerEntries = Object.entries(headersObj);
  setBadgeCount(countRespHeaders, headerEntries.length);
  responseHeadersBody.textContent = '';

  if (headerEntries.length === 0) {
    const tr = document.createElement('tr');
    const td = document.createElement('td');
    td.colSpan = 2;
    td.style.color = 'var(--text-muted)';
    td.textContent = 'No headers returned.';
    tr.appendChild(td);
    responseHeadersBody.appendChild(tr);
  } else {
    headerEntries.forEach(([k, v]) => {
      const tr = document.createElement('tr');
      const tdKey = document.createElement('td');
      tdKey.textContent = k;
      const tdVal = document.createElement('td');
      tdVal.textContent = String(v);
      tr.append(tdKey, tdVal);
      responseHeadersBody.appendChild(tr);
    });
  }

  // HTML preview frame (safe sandbox without allow-same-origin)
  renderHtmlPreview(rawText, isJson ? JSON.stringify(parsedJson, null, 2) : null);

  // Auto-select HTML preview when response content-type is HTML, else Pretty
  const contentType = String(headersObj['content-type'] || '').toLowerCase();
  if (contentType.includes('text/html') && !isJson) {
    switchResponseMode('html');
  } else if (state.responseViewMode === 'html') {
    switchResponseMode('pretty');
  } else {
    showResponseState('content');
  }
}

function renderHtmlPreview(rawText, prettyJson) {
  const bodyHtml = prettyJson
    ? `<pre>${escapeHtml(prettyJson)}</pre>`
    : rawText || '<p style="color:#64748b;">(Empty response body)</p>';

  const doc = `<!doctype html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      padding: 16px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 13px;
      line-height: 1.55;
      background: #0f131c;
      color: #e2e8f0;
    }
    pre {
      background: #141a27;
      border: 1px solid rgba(148,163,184,0.16);
      border-radius: 8px;
      padding: 12px;
      overflow-x: auto;
      font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 12px;
    }
    a { color: #60a5fa; }
    img { max-width: 100%; height: auto; border-radius: 6px; }
    table { border-collapse: collapse; width: 100%; margin: 10px 0; }
    th, td { border: 1px solid rgba(148,163,184,0.2); padding: 8px; text-align: left; }
    th { background: #141a27; }
    code { background: #141a27; padding: 2px 5px; border-radius: 4px; font-family: monospace; }
  </style>
</head>
<body>${bodyHtml}</body>
</html>`;

  responseHtmlFrame.srcdoc = doc;
}

function highlightJson(jsonText) {
  return jsonText.replace(
    /("(?:\\u[a-fA-F0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?|[{}\[\],:])/g,
    (match) => {
      if (match.startsWith('"')) {
        if (match.endsWith(':')) {
          const colonIdx = match.lastIndexOf(':');
          const keyPart = match.slice(0, colonIdx);
          const trailingWs = match.slice(colonIdx, -1);
          return `<span class="tok-key">${escapeHtml(keyPart)}</span>${escapeHtml(trailingWs)}<span class="tok-punc">:</span>`;
        }
        return `<span class="tok-str">${escapeHtml(match)}</span>`;
      }
      if (match === 'true' || match === 'false') return `<span class="tok-bool">${match}</span>`;
      if (match === 'null') return `<span class="tok-null">${match}</span>`;
      if (/^[{}\[\],:]$/.test(match)) return `<span class="tok-punc">${match}</span>`;
      return `<span class="tok-num">${match}</span>`;
    }
  );
}

// ==========================================================================
// Copy as cURL
// ==========================================================================

async function handleCopyCurl() {
  let finalUrl = requestUrl.value.trim();
  if (!finalUrl) {
    showToast('Enter a request URL first', 'warning');
    return;
  }

  if (!finalUrl.startsWith('http://') && !finalUrl.startsWith('https://')) {
    finalUrl = finalUrl.startsWith('/') ? `http://localhost:3000${finalUrl}` : `http://${finalUrl}`;
  }

  const pathParams = collectKeyValue(pathParamsList);
  for (const [key, value] of Object.entries(pathParams)) {
    finalUrl = finalUrl
      .replace(`:${key}`, encodeURIComponent(value))
      .replace(`{${key}}`, encodeURIComponent(value))
      .replace(new RegExp(`<(?:[a-zA-Z0-9_]+:)?${key}>`, 'g'), encodeURIComponent(value));
  }

  const queryParams = collectKeyValue(queryParamsList);
  if (Object.keys(queryParams).length > 0) {
    try {
      const urlObj = new URL(finalUrl);
      for (const [key, value] of Object.entries(queryParams)) {
        urlObj.searchParams.append(key, value);
      }
      finalUrl = urlObj.toString();
    } catch {
      // Keep original URL if invalid
    }
  }

  const method = requestMethodSelect.value.toUpperCase();
  const headers = collectKeyValue(headersList);
  const parts = [`curl -X ${method} ${shellQuote(finalUrl)}`];

  Object.entries(headers).forEach(([k, v]) => {
    parts.push(`-H ${shellQuote(`${k}: ${v}`)}`);
  });

  const bodyType = getSelectedBodyType();
  if (!['GET', 'HEAD'].includes(method)) {
    let bodyStr = '';
    if (bodyType === 'json' && bodyRawJson.value.trim()) {
      bodyStr = bodyRawJson.value.trim();
    } else if (bodyType === 'form') {
      const formObj = collectKeyValue(bodyAutoForm);
      if (Object.keys(formObj).length > 0) bodyStr = JSON.stringify(formObj);
    }

    if (bodyStr) {
      const hasContentType = Object.keys(headers).some((k) => k.toLowerCase() === 'content-type');
      if (!hasContentType) parts.push(`-H 'Content-Type: application/json'`);
      parts.push(`-d ${shellQuote(bodyStr)}`);
    }
  }

  await copyToClipboard(parts.join(' \\\n  '), 'cURL command copied');
}

function shellQuote(str) {
  return `'${String(str).replace(/'/g, `'\\''`)}'`;
}

// ==========================================================================
// Recent Projects Persistence
// ==========================================================================

function getRecentProjects() {
  try {
    const raw = JSON.parse(readStorage(STORAGE_KEYS.recents, '[]'));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveRecentProject(project) {
  const recents = getRecentProjects().filter((p) => p.path !== project.path);
  recents.unshift(project);
  writeStorage(STORAGE_KEYS.recents, JSON.stringify(recents.slice(0, 5)));
}

function removeRecentProject(projectPath) {
  const recents = getRecentProjects().filter((p) => p.path !== projectPath);
  writeStorage(STORAGE_KEYS.recents, JSON.stringify(recents));
  renderRecentProjects();
}

function renderRecentProjects() {
  const recents = getRecentProjects();
  recentProjectsList.textContent = '';

  if (recents.length === 0) {
    recentProjectsSection.classList.add('hidden');
    return;
  }

  recentProjectsSection.classList.remove('hidden');
  recents.forEach((proj) => {
    const row = document.createElement('div');
    row.className = 'recent-project-item';
    row.setAttribute('role', 'button');
    row.tabIndex = 0;

    const info = document.createElement('div');
    info.className = 'recent-project-info';
    const name = document.createElement('span');
    name.className = 'recent-project-name';
    name.textContent = proj.name || getBaseName(proj.path);
    const fullPath = document.createElement('span');
    fullPath.className = 'recent-project-path';
    fullPath.textContent = proj.path;
    fullPath.title = proj.path;
    info.append(name, fullPath);

    const right = document.createElement('div');
    right.className = 'recent-project-right';

    const badge = document.createElement('span');
    badge.className = 'fw-badge';
    badge.dataset.fw = proj.type || 'other';
    badge.textContent = FRAMEWORK_LABELS[proj.type] || (proj.type || '').toUpperCase();

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'recent-remove-btn';
    removeBtn.title = 'Remove from recents';
    removeBtn.innerHTML =
      '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
    removeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      removeRecentProject(proj.path);
    });

    right.append(badge, removeBtn);
    row.append(info, right);

    row.addEventListener('click', () => openProject(proj.path));
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProject(proj.path);
      }
    });

    recentProjectsList.appendChild(row);
  });
}

// ==========================================================================
// Request History Drawer
// ==========================================================================

function addHistoryItem(entry) {
  state.history.unshift({
    ...entry,
    timestamp: Date.now(),
  });
  if (state.history.length > 25) state.history.pop();
  renderHistory();
}

function renderHistory() {
  historyBadge.textContent = String(state.history.length);
  historyBadge.classList.toggle('hidden', state.history.length === 0);

  historyList.textContent = '';
  if (state.history.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'empty-hint';
    empty.textContent = 'Requests you send in this session will appear here.';
    historyList.appendChild(empty);
    return;
  }

  state.history.forEach((item) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'history-item';

    const top = document.createElement('div');
    top.className = 'history-item-top';

    const method = document.createElement('span');
    const safeClass = VALID_HTTP_METHODS.includes(item.method) ? item.method : 'GET';
    method.className = `route-method method-${safeClass}`;
    method.textContent = item.method;

    const meta = document.createElement('span');
    meta.className = 'history-item-meta';

    const status = document.createElement('span');
    const statusNum = Number(item.status);
    status.className = `status-pill ${item.status === 'ERR' ? 'status-error' : getStatusClass(statusNum)}`;
    status.textContent = String(item.status);

    const time = document.createElement('span');
    time.textContent = item.timeTaken || formatClockTime(item.timestamp);

    meta.append(status, time);
    top.append(method, meta);

    const url = document.createElement('div');
    url.className = 'history-item-url';
    url.textContent = item.url;
    url.title = item.url;

    btn.append(top, url);
    btn.addEventListener('click', () => restoreHistoryItem(item));
    historyList.appendChild(btn);
  });
}

function restoreHistoryItem(item) {
  showWorkspaceView();
  requestUrl.value = item.requestData.url;
  if (VALID_HTTP_METHODS.includes(item.requestData.method)) {
    requestMethodSelect.value = item.requestData.method;
    updateMethodSelectColor();
  }

  restoreKvList(queryParamsList, paramsTableHead, item.requestData.queryParams || {});
  restoreKvList(pathParamsList, pathTableHead, item.requestData.pathParams || {});
  restoreKvList(headersList, headersTableHead, item.requestData.headers || {});

  const bType = item.bodyType || 'none';
  const radio = document.querySelector(`input[name="bodyType"][value="${bType}"]`);
  if (radio) radio.checked = true;
  switchBodyType(bType);

  if (bType === 'json') {
    bodyRawJson.value = item.rawJsonText || '';
    updateJsonValidation();
  } else if (bType === 'form' && item.requestData.body && typeof item.requestData.body === 'object') {
    restoreKvList(bodyAutoForm, bodyTableHead, item.requestData.body);
  }

  updateTabCounts();
  closeHistoryDrawer();
  showToast('Request restored from history');
}

function restoreKvList(container, headEl, obj) {
  container.textContent = '';
  const entries = Object.entries(obj);
  if (entries.length === 0) {
    if (headEl) headEl.classList.add('hidden');
    maybeRestoreEmptyHint(container);
    return;
  }
  if (headEl) headEl.classList.remove('hidden');
  entries.forEach(([k, v]) => {
    addKvRow(container, {
      key: k,
      val: String(v),
      removable: true,
      onChange: updateTabCounts,
    });
  });
}

function openHistoryDrawer() {
  renderHistory();
  drawerBackdrop.classList.remove('hidden');
  historyDrawer.classList.remove('hidden');
}

function closeHistoryDrawer() {
  drawerBackdrop.classList.add('hidden');
  historyDrawer.classList.add('hidden');
}

// ==========================================================================
// Modals, Tabs, Layout & Resizers
// ==========================================================================

function showWorkspaceView() {
  welcomeView.classList.add('hidden');
  workspaceView.classList.remove('hidden');
}

function switchTab(tabId) {
  tabs.forEach((t) => {
    const active = t.dataset.tab === tabId;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', String(active));
  });
  tabPanes.forEach((p) => {
    p.classList.toggle('active', p.id === `tab-${tabId}`);
  });
}

function switchBodyType(type) {
  bodyNoneHint.classList.toggle('hidden', type !== 'none');
  bodyFormWrapper.classList.toggle('hidden', type !== 'form');
  bodyFormActions.classList.toggle('hidden', type !== 'form');
  btnFormToJson.classList.toggle('hidden', type !== 'form');
  btnAddBodyField.classList.toggle('hidden', type !== 'form');

  bodyRawJson.classList.toggle('hidden', type !== 'json');
  bodyJsonActions.classList.toggle('hidden', type !== 'json');

  if (type === 'form') {
    syncTableHeadVisibility();
  }
  if (type === 'json') {
    updateJsonValidation();
  }
}

function switchResponseMode(mode) {
  state.responseViewMode = mode;
  viewModeButtons.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });
  if (state.responseState === 'content') {
    showResponseState('content');
  }
}

function applyLayout(layout) {
  const isHorizontal = layout === 'horizontal';
  workbench.classList.toggle('layout-horizontal', isHorizontal);
  workbench.classList.toggle('layout-vertical', !isHorizontal);
  iconLayoutHorizontal.classList.toggle('hidden', isHorizontal);
  iconLayoutVertical.classList.toggle('hidden', !isHorizontal);
}

function updateMethodSelectColor() {
  const method = requestMethodSelect.value;
  requestMethodSelect.style.color = METHOD_COLORS[method] || 'var(--text-primary)';
}

function syncAiIndicators() {
  const enabled = Boolean(state.aiKey);
  aiActiveDot.classList.toggle('hidden', !enabled);
  scanModeDot.classList.toggle('active', enabled);
  scanModeLabel.textContent = enabled ? 'AI Deep Scan' : 'Local Regex';
  scanModeBtn.classList.toggle('ai-enabled', enabled);

  aiModalDot.classList.toggle('active', enabled);
  aiStatusBanner.classList.toggle('active', enabled);
  aiModalStatusText.textContent = enabled
    ? 'Gemini AI Deep Scanning is active'
    : 'Using fast local regex scanning';
  btnClearApiKey.classList.toggle('hidden', !enabled);
}

function openSettingsModal() {
  inputApiKey.value = state.aiKey;
  inputApiKey.type = 'password';
  iconEye.classList.remove('hidden');
  iconEyeOff.classList.add('hidden');
  syncAiIndicators();
  settingsModal.classList.remove('hidden');
  setTimeout(() => inputApiKey.focus(), 40);
}

function closeSettingsModal() {
  settingsModal.classList.add('hidden');
}

function openShortcutsModal() {
  shortcutsModal.classList.remove('hidden');
}

function closeShortcutsModal() {
  shortcutsModal.classList.add('hidden');
}

function setupResizers() {
  // Sidebar width resizer
  sidebarResizer.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    sidebarResizer.classList.add('dragging');
    document.body.style.cursor = 'col-resize';
    document.body.style.userSelect = 'none';

    const onMove = (moveEvt) => {
      const clamped = Math.min(460, Math.max(220, moveEvt.clientX));
      document.documentElement.style.setProperty('--sidebar-width', `${clamped}px`);
      writeStorage(STORAGE_KEYS.sidebarWidth, String(clamped));
    };

    const onUp = () => {
      sidebarResizer.classList.remove('dragging');
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  });

  sidebarResizer.addEventListener('dblclick', () => {
    document.documentElement.style.setProperty('--sidebar-width', '296px');
    writeStorage(STORAGE_KEYS.sidebarWidth, '296');
  });

  // Workbench split resizer
  workbenchResizer.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const isHorizontal = state.layout === 'horizontal';
    workbenchResizer.classList.add('dragging');
    document.body.style.cursor = isHorizontal ? 'col-resize' : 'row-resize';
    document.body.style.userSelect = 'none';

    const rect = workbench.getBoundingClientRect();

    const onMove = (moveEvt) => {
      let pct;
      if (isHorizontal) {
        pct = ((moveEvt.clientX - rect.left) / rect.width) * 100;
      } else {
        pct = ((moveEvt.clientY - rect.top) / rect.height) * 100;
      }
      const clamped = Math.min(78, Math.max(22, pct));
      document.documentElement.style.setProperty('--request-pane-ratio', `${clamped}%`);
      writeStorage(STORAGE_KEYS.paneRatio, clamped.toFixed(1));
    };

    const onUp = () => {
      workbenchResizer.classList.remove('dragging');
      document.body.style.cursor = '';
      document.body.style.userSelect = '';
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  });

  workbenchResizer.addEventListener('dblclick', () => {
    document.documentElement.style.setProperty('--request-pane-ratio', '46%');
    writeStorage(STORAGE_KEYS.paneRatio, '46');
  });
}

// ==========================================================================
// Toast & Utilities
// ==========================================================================

function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const dot = document.createElement('span');
  dot.className = 'toast-dot';

  const text = document.createElement('span');
  text.textContent = message;

  toast.append(dot, text);
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(6px)';
    toast.style.transition = 'opacity 180ms ease, transform 180ms ease';
    setTimeout(() => toast.remove(), 190);
  }, 2800);
}

async function copyToClipboard(text, successMsg = 'Copied!') {
  try {
    await navigator.clipboard.writeText(text);
    showToast(successMsg, 'success');
  } catch {
    // Fallback
    const temp = document.createElement('textarea');
    temp.value = text;
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      showToast(successMsg, 'success');
    } catch {
      showToast('Failed to copy to clipboard', 'error');
    }
    temp.remove();
  }
}

function getStatusClass(statusCode) {
  if (statusCode >= 200 && statusCode < 300) return 'status-2xx';
  if (statusCode >= 300 && statusCode < 400) return 'status-3xx';
  if (statusCode >= 400 && statusCode < 500) return 'status-4xx';
  if (statusCode >= 500) return 'status-5xx';
  return 'status-error';
}

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatClockTime(ts) {
  try {
    return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

function getBaseName(filePath) {
  if (!filePath) return '';
  const parts = filePath.replace(/\\/g, '/').split('/').filter(Boolean);
  return parts[parts.length - 1] || filePath;
}

function getRelativePath(basePath, fullPath) {
  if (!fullPath) return '';
  const normBase = (basePath || '').replace(/\\/g, '/').replace(/\/+$/, '');
  const normFull = fullPath.replace(/\\/g, '/');
  if (normBase && normFull.startsWith(normBase + '/')) {
    return normFull.slice(normBase.length + 1);
  }
  return getBaseName(fullPath);
}

function formatGroupLabel(relPath) {
  if (!relPath) return 'routes';
  const parts = relPath.split('/');
  if (parts.length <= 2) return relPath;
  return `${parts[parts.length - 2]}/${parts[parts.length - 1]}`;
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;',
  };
  return String(text).replace(/[&<>"']/g, (m) => map[m]);
}

function readStorage(key, fallback) {
  try {
    const val = localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Ignore storage errors
  }
}

// Start
init();
