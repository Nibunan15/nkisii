/* Figma-style pan/zoom for iteration pages. Wraps the first [data-canvas] element.
   Wheel / trackpad = pan · Ctrl/⌘ + wheel or pinch = zoom at cursor · Space+drag, middle-drag or drag on empty canvas = pan
   Keys: + / − zoom · 0 = 100% · 1 = fit all · Shift+2 = fit selection (last focused frame) */
(() => {
  const KEY = 'canvasNav:' + location.pathname;
  let el, s = 1, x = 0, y = 0, space = false, drag = null, ui, pct, top = 0;
  const clamp = v => Math.max(0.05, Math.min(4, v));
  const apply = save => {
    el.style.transform = `translate(${x}px,${y}px) scale(${s})`;
    if (pct) pct.textContent = Math.round(s * 100) + '%';
    if (save !== false) try { localStorage.setItem(KEY, JSON.stringify({ s, x, y })); } catch (e) {}
    window.dispatchEvent(new Event('scroll'));
  };
  const zoomAt = (ns, cx, cy) => { ns = clamp(ns); x = cx - (cx - x) * (ns / s); y = cy - (cy - y) * (ns / s); s = ns; apply(); };
  const fitRect = (w, h, ox, oy) => {
    const vw = innerWidth, vh = innerHeight - top, pad = 48;
    s = clamp(Math.min((vw - pad * 2) / w, (vh - pad * 2) / h, 1));
    x = (vw - w * s) / 2 - ox * s; y = top + (vh - h * s) / 2 - oy * s; apply();
  };
  const fit = () => fitRect(el.scrollWidth, el.scrollHeight, 0, 0);
  const focus = target => {
    const t = typeof target === 'string' ? el.querySelector(target) : target; if (!t) return;
    let ox = 0, oy = 0, n = t; while (n && n !== el) { ox += n.offsetLeft; oy += n.offsetTop; n = n.offsetParent; }
    fitRect(t.offsetWidth, t.offsetHeight, ox, oy);
  };
  const btn = (label, fn, title) => { const b = document.createElement('button'); b.textContent = label; b.title = title || label; b.onclick = fn;
    b.style.cssText = 'height:32px;min-width:32px;padding:0 10px;background:#24302F;border:1px solid #3A4A4C;color:#E6EEEE;font:600 13px Manrope,system-ui,sans-serif;cursor:pointer;white-space:nowrap';
    b.onmouseenter = () => b.style.background = '#2F3D3E'; b.onmouseleave = () => b.style.background = '#24302F'; return b; };
  const cx = () => innerWidth / 2, cy = () => top + (innerHeight - top) / 2;
  function buildUI() {
    ui = document.createElement('div');
    ui.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:2000;display:flex;gap:4px;align-items:center;padding:4px;background:#141C1D;border:1px solid #3A4A4C;box-shadow:0 8px 24px rgba(0,0,0,.5)';
    pct = document.createElement('span'); pct.style.cssText = 'min-width:52px;text-align:center;font:600 13px ui-monospace,monospace;color:#E6EEEE';
    const hint = document.createElement('span'); hint.textContent = 'Scroll = pan · Ctrl/⌘+scroll = zoom · Space+drag = move';
    hint.style.cssText = 'font:500 12px Manrope,system-ui,sans-serif;color:#84999C;padding:0 10px;white-space:nowrap';
    ui.append(hint, btn('−', () => zoomAt(s / 1.2, cx(), cy()), 'Zoom out (−)'), pct, btn('+', () => zoomAt(s * 1.2, cx(), cy()), 'Zoom in (+)'), btn('Fit', fit, 'Fit all (1)'), btn('100%', () => zoomAt(1, cx(), cy()), '100% (0)'));
    document.body.appendChild(ui);
  }
  function init(node) {
    el = node;
    const bar = document.querySelector('[data-canvas-topbar]'); top = bar ? bar.offsetHeight : 0;
    document.documentElement.style.cssText += ';height:100%;overflow:hidden';
    document.body.style.cssText += ';height:100%;overflow:hidden;overscroll-behavior:none';
    el.style.position = 'absolute'; el.style.left = '0'; el.style.top = '0'; el.style.transformOrigin = '0 0'; el.style.willChange = 'transform';
    el.style.zoom = '1';
    buildUI();
    let saved = null; try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
    if (saved && saved.s) { s = saved.s; x = saved.x; y = saved.y; apply(false); } else { requestAnimationFrame(fit); setTimeout(fit, 400); }
    addEventListener('wheel', e => {
      if (e.target.closest && e.target.closest('[data-canvas-ui]')) return;
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) zoomAt(s * Math.exp(-e.deltaY * (e.deltaMode ? 0.05 : 0.0025)), e.clientX, e.clientY);
      else { x -= e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX; y -= e.shiftKey && !e.deltaX ? 0 : e.deltaY; apply(); }
    }, { passive: false });
    addEventListener('keydown', e => {
      if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return;
      if (e.code === 'Space') { if (!space) { space = true; document.body.style.cursor = 'grab'; } e.preventDefault(); }
      else if (e.key === '+' || e.key === '=') zoomAt(s * 1.2, cx(), cy());
      else if (e.key === '-' || e.key === '_') zoomAt(s / 1.2, cx(), cy());
      else if (e.key === '0') zoomAt(1, cx(), cy());
      else if (e.key === '1' || e.key === '!') fit();
    });
    addEventListener('keyup', e => { if (e.code === 'Space') { space = false; document.body.style.cursor = ''; } });
    addEventListener('pointerdown', e => {
      const onBg = e.target === el || e.target === document.body || e.target.hasAttribute('data-canvas-bg');
      if (!(space || e.button === 1 || (e.button === 0 && onBg))) return;
      e.preventDefault(); drag = { sx: e.clientX, sy: e.clientY, x, y }; document.body.style.cursor = 'grabbing';
    }, true);
    addEventListener('pointermove', e => { if (!drag) return; x = drag.x + e.clientX - drag.sx; y = drag.y + e.clientY - drag.sy; apply(); });
    addEventListener('pointerup', () => { if (drag) { drag = null; document.body.style.cursor = space ? 'grab' : ''; } });
    window.canvasNav = { fit, focus, zoomAt };
  }
  const find = () => { const n = document.querySelector('[data-canvas]'); if (n) { init(n); return true; } };
  if (!find()) { const mo = new MutationObserver(() => { if (find()) mo.disconnect(); }); const start = () => mo.observe(document.documentElement, { childList: true, subtree: true }); document.body ? start() : addEventListener('DOMContentLoaded', () => { if (!find()) start(); }); }
})();
