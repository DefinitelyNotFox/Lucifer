import { DEFAULT_STAGE_SLUG, getStageBySlug } from './stages.js';
import { initAdmin } from './admin.js';

const stageRoot = document.getElementById('stage-root');
let cleanupCurrentStage = null;
let currentSlug = null;

/**
 * Resolves the requested stage slug from:
 * 1) Optional global override (window.__INITIAL_STAGE__)
 * 2) Hash route: #/brana-1 or #brana-1 (works on GitHub Pages, Netlify, & static hosts)
 * 3) Query param: ?stage=brana-1 or ?s=brana-1
 * 4) Clean path fallback: /brana-1
 */
function resolveSlugFromLocation() {
  try {
    const rawHash = (window.location.hash || '').replace(/^#\/?/, '').trim();
    if (rawHash) return rawHash;

    const params = new URLSearchParams(window.location.search || '');
    const querySlug = (params.get('stage') || params.get('s') || '').trim();
    if (querySlug) return querySlug;

    const pathPart = (window.location.pathname || '')
      .replace(/^\/+|\/+$/g, '')
      .replace(/\.html$/i, '');
    if (pathPart && getStageBySlug(pathPart)) {
      return pathPart;
    }
  } catch {
    // Sandboxed iframe fallback
  }

  return window.__INITIAL_STAGE__ || DEFAULT_STAGE_SLUG;
}

function renderNotFound(slug) {
  stageRoot.innerHTML = `
    <section class="placeholder-stage">
      <div class="placeholder-card">
        <div class="placeholder-emblem" aria-hidden="true">🗺️</div>
        <h1 class="placeholder-title">Tuhle bránu mapa nezná</h1>
        <p class="placeholder-desc">
          Odkaz <code>#/${slug}</code> nevede k žádnému aktivnímu stanovišti. Zkontroluj prosím naskenovaný QR kód.
        </p>
      </div>
    </section>
  `;
  return () => {};
}

function mountStage(slug) {
  if (typeof cleanupCurrentStage === 'function') {
    cleanupCurrentStage();
    cleanupCurrentStage = null;
  }

  currentSlug = slug;
  const stage = getStageBySlug(slug);

  if (!stage) {
    try { document.title = 'Neznámá brána — Treasure Hunt'; } catch {}
    cleanupCurrentStage = renderNotFound(slug);
    return;
  }

  try { document.title = `${stage.title} — Treasure Hunt`; } catch {}
  cleanupCurrentStage = stage.render(stageRoot, stage) || null;
}

function navigateToStage(slug) {
  mountStage(slug);
  admin.onRouteChange();
  try {
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      const targetHash = `#/${slug}`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, '', targetHash);
      }
    }
  } catch {
    // Ignore history/hash restrictions in sandboxed previews
  }
}

const admin = initAdmin({
  getCurrentSlug: () => currentSlug || DEFAULT_STAGE_SLUG,
  navigateToStage,
  reloadCurrentStage: () => mountStage(currentSlug || DEFAULT_STAGE_SLUG),
});

function handleRouteChange() {
  const slug = resolveSlugFromLocation();
  if (slug !== currentSlug) {
    mountStage(slug);
    admin.onRouteChange();
  }
}

window.addEventListener('hashchange', handleRouteChange);
window.addEventListener('popstate', handleRouteChange);

// Initial render
mountStage(resolveSlugFromLocation());
admin.onRouteChange();
