import { STAGES } from './stages.js';

const ADMIN_PASSWORD = 'chorizo';
const ADMIN_SESSION_KEY = 'treasure_hunt_fox_admin_unlocked';

function safeSessionGet(key) {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSessionSet(key, val) {
  try {
    window.sessionStorage.setItem(key, val);
  } catch {
    // Ignore in sandboxed iframes
  }
}

function safeSessionRemove(key) {
  try {
    window.sessionStorage.removeItem(key);
  } catch {
    // Ignore in sandboxed iframes
  }
}

export function initAdmin({ getCurrentSlug, navigateToStage, reloadCurrentStage }) {
  const foxBtn = document.getElementById('admin-fox-btn');
  const drawer = document.getElementById('admin-drawer');
  const stageList = document.getElementById('admin-stage-list');
  const resetBtn = document.getElementById('admin-reset-stage-btn');
  const lockBtn = document.getElementById('admin-lock-btn');

  const modalBackdrop = document.getElementById('admin-modal-backdrop');
  const modalCloseBtn = document.getElementById('admin-modal-close');
  const loginForm = document.getElementById('admin-login-form');
  const passwordInput = document.getElementById('admin-password-input');
  const errorMsg = document.getElementById('admin-error-msg');
  const toastEl = document.getElementById('admin-toast');

  let isUnlocked = safeSessionGet(ADMIN_SESSION_KEY) === '1';
  let isDrawerOpen = isUnlocked;
  let toastTimer = null;

  function showToast(message) {
    clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  function buildStageUrl(slug) {
    try {
      if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
        const url = new URL(window.location.href);
        url.search = '';
        url.hash = `#/${slug}`;
        return url.toString();
      }
    } catch {
      // Fallback below
    }
    return `#/${slug}`;
  }

  function renderStageList() {
    const activeSlug = getCurrentSlug();
    stageList.innerHTML = '';

    STAGES.forEach((stage) => {
      const li = document.createElement('li');
      li.className = 'admin-stage-item' + (stage.slug === activeSlug ? ' is-active' : '');

      const navBtn = document.createElement('button');
      navBtn.type = 'button';
      navBtn.className = 'admin-stage-nav-btn';
      navBtn.innerHTML = `
        <span class="admin-stage-name">${stage.shortLabel || stage.title}</span>
        <span class="admin-stage-meta">
          <code class="admin-stage-slug">#/${stage.slug}</code>
          <span class="admin-stage-badge ${stage.status === 'Aktivní' ? 'is-ready' : ''}">${stage.status}</span>
        </span>
      `;
      navBtn.addEventListener('click', () => {
        navigateToStage(stage.slug);
        renderStageList();
      });

      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'admin-copy-btn';
      copyBtn.title = 'Zkopírovat odkaz pro QR kód';
      copyBtn.textContent = '📋 QR odkaz';
      copyBtn.addEventListener('click', async () => {
        const fullUrl = buildStageUrl(stage.slug);
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(fullUrl);
            showToast(`Odkaz ${fullUrl} zkopírován`);
            return;
          }
        } catch {
          // Fallback below
        }
        showToast(`Odkaz pro QR: ${fullUrl}`);
      });

      li.appendChild(navBtn);
      li.appendChild(copyBtn);
      stageList.appendChild(li);
    });
  }

  function syncUI() {
    foxBtn.classList.toggle('is-unlocked', isUnlocked);
    drawer.classList.toggle('is-open', isUnlocked && isDrawerOpen);
    drawer.setAttribute('aria-hidden', String(!(isUnlocked && isDrawerOpen)));
    if (isUnlocked) {
      renderStageList();
    }
  }

  function openModal() {
    errorMsg.textContent = '';
    passwordInput.value = '';
    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
    setTimeout(() => passwordInput.focus(), 60);
  }

  function closeModal() {
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  foxBtn.addEventListener('click', () => {
    if (!isUnlocked) {
      openModal();
    } else {
      isDrawerOpen = !isDrawerOpen;
      syncUI();
    }
  });

  modalCloseBtn.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('is-open')) {
      closeModal();
    }
  });

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const entered = passwordInput.value.trim().toLowerCase();
    if (entered === ADMIN_PASSWORD) {
      isUnlocked = true;
      isDrawerOpen = true;
      safeSessionSet(ADMIN_SESSION_KEY, '1');
      closeModal();
      syncUI();
      showToast('🦊 Liščí režim odemčen');
    } else {
      errorMsg.textContent = 'Špatné heslo, zkus to znovu.';
      passwordInput.classList.remove('is-shaking');
      void passwordInput.offsetWidth;
      passwordInput.classList.add('is-shaking');
      passwordInput.select();
      passwordInput.focus();
    }
  });

  resetBtn.addEventListener('click', () => {
    reloadCurrentStage();
    showToast('Stránka byla vrácena do zamčeného stavu');
  });

  lockBtn.addEventListener('click', () => {
    isUnlocked = false;
    isDrawerOpen = false;
    safeSessionRemove(ADMIN_SESSION_KEY);
    syncUI();
    showToast('Admin režim zamčen');
  });

  syncUI();

  return {
    onRouteChange() {
      if (isUnlocked) renderStageList();
    },
  };
}
