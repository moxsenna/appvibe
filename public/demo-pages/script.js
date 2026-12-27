(function () {
  'use strict';

  var FOCUSABLE_SELECTOR = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled]):not([type="hidden"])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])'
  ].join(',');

  function isEnglish() {
    return (document.documentElement.lang || '').toLowerCase().indexOf('en') === 0;
  }

  function escapeHTML(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /* ------------------------------------------------------------
     Toast stack (positioned cleanly above .x-fab)
     ------------------------------------------------------------ */
  var toastStack = null;

  function ensureToastStack() {
    if (toastStack && document.body.contains(toastStack)) return toastStack;
    toastStack = document.createElement('div');
    toastStack.className = 'demo-toast-stack';
    toastStack.setAttribute('aria-live', 'polite');
    toastStack.setAttribute('aria-atomic', 'false');
    document.body.appendChild(toastStack);
    return toastStack;
  }

  function toast(message, options) {
    var opts = options || {};
    var duration = typeof opts.duration === 'number' ? opts.duration : 2800;
    var stack = ensureToastStack();

    while (stack.children.length >= 3) {
      stack.firstElementChild.remove();
    }

    var el = document.createElement('div');
    el.className = 'demo-toast';
    el.setAttribute('role', 'status');
    el.textContent = String(message || (isEnglish() ? 'Action completed successfully.' : 'Aksi berhasil dijalankan.'));
    stack.appendChild(el);

    requestAnimationFrame(function () {
      el.classList.add('show');
    });

    setTimeout(function () {
      el.classList.remove('show');
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 240);
    }, duration);
  }

  /* ------------------------------------------------------------
     Accessible Modal Dialog
     ------------------------------------------------------------ */
  var modalBackdrop = null;
  var modalLastFocus = null;
  var modalOnClose = null;

  function ensureModal() {
    if (modalBackdrop && document.body.contains(modalBackdrop)) return modalBackdrop;
    modalBackdrop = document.createElement('div');
    modalBackdrop.className = 'demo-modal-backdrop';
    modalBackdrop.setAttribute('aria-hidden', 'true');
    modalBackdrop.innerHTML =
      '<div class="demo-modal" role="dialog" aria-modal="true" aria-labelledby="demo-modal-title">' +
        '<div class="demo-modal-head">' +
          '<div>' +
            '<h3 id="demo-modal-title"></h3>' +
            '<p id="demo-modal-subtitle" hidden></p>' +
          '</div>' +
          '<button type="button" class="demo-modal-close" aria-label="' + (isEnglish() ? 'Close dialog' : 'Tutup dialog') + '">&times;</button>' +
        '</div>' +
        '<div class="demo-modal-body" id="demo-modal-body"></div>' +
      '</div>';

    document.body.appendChild(modalBackdrop);

    modalBackdrop.addEventListener('click', function (e) {
      if (e.target === modalBackdrop) closeModal();
    });

    modalBackdrop.querySelector('.demo-modal-close').addEventListener('click', closeModal);

    modalBackdrop.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key !== 'Tab') return;
      var dialog = modalBackdrop.querySelector('.demo-modal');
      var focusables = Array.prototype.slice.call(dialog.querySelectorAll(FOCUSABLE_SELECTOR));
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });

    return modalBackdrop;
  }

  function closeModal() {
    if (!modalBackdrop || !modalBackdrop.classList.contains('open')) return;
    modalBackdrop.classList.remove('open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    var cb = modalOnClose;
    modalOnClose = null;
    if (typeof cb === 'function') cb();

    if (modalLastFocus && typeof modalLastFocus.focus === 'function') {
      modalLastFocus.focus();
    }
    modalLastFocus = null;
  }

  function openModal(config) {
    var opts = config || {};
    var backdrop = ensureModal();
    var titleEl = backdrop.querySelector('#demo-modal-title');
    var subtitleEl = backdrop.querySelector('#demo-modal-subtitle');
    var bodyEl = backdrop.querySelector('#demo-modal-body');

    modalLastFocus = document.activeElement;
    modalOnClose = typeof opts.onClose === 'function' ? opts.onClose : null;

    titleEl.textContent = opts.title || 'Detail';
    if (opts.subtitle) {
      subtitleEl.textContent = opts.subtitle;
      subtitleEl.hidden = false;
    } else {
      subtitleEl.textContent = '';
      subtitleEl.hidden = true;
    }

    bodyEl.innerHTML = opts.html || '';

    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (typeof opts.onMount === 'function') {
      opts.onMount(bodyEl, backdrop);
    }

    requestAnimationFrame(function () {
      var firstInput = bodyEl.querySelector(FOCUSABLE_SELECTOR);
      var closeBtn = backdrop.querySelector('.demo-modal-close');
      (firstInput || closeBtn).focus();
    });
  }

  /* ------------------------------------------------------------
     Currency & WhatsApp Helpers
     ------------------------------------------------------------ */
  function formatIDR(amount) {
    var num = Number(amount);
    if (!isFinite(num)) return 'Rp 0';
    return 'Rp ' + Math.round(num).toLocaleString('id-ID');
  }

  function buildWhatsAppText(title, fields) {
    var lines = [];
    if (title) lines.push('*' + String(title) + '*');
    if (Array.isArray(fields)) {
      fields.forEach(function (pair) {
        if (pair && pair.label && pair.value !== undefined && pair.value !== '') {
          lines.push('- ' + pair.label + ': ' + pair.value);
        }
      });
    } else if (fields && typeof fields === 'object') {
      Object.keys(fields).forEach(function (key) {
        var val = fields[key];
        if (val !== undefined && val !== '') {
          lines.push('- ' + key + ': ' + val);
        }
      });
    }
    return lines.join('\n');
  }

  function openWhatsAppPreview(options) {
    var opts = options || {};
    var text = opts.text || buildWhatsAppText(opts.title || 'Inquiry Demo', opts.fields || {});
    var brand = opts.brand || document.title.split('—')[0].trim();

    var en = isEnglish();
    openModal({
      title: opts.modalTitle || (en ? 'WhatsApp Message Preview' : 'Preview Pesan WhatsApp'),
      subtitle: en
        ? ('Structured summary ready to send to the ' + brand + ' team.')
        : ('Ringkasan terstruktur siap dikirim ke tim ' + brand + '.'),
      html:
        '<pre class="demo-modal-pre" id="wa-preview-text">' + escapeHTML(text) + '</pre>' +
        '<div class="tool-actions">' +
          '<button type="button" class="tool-btn-wa" id="wa-sim-send">' + escapeHTML(opts.ctaLabel || (en ? 'Simulate Send to WhatsApp' : 'Simulasi Kirim ke WhatsApp')) + '</button>' +
          '<button type="button" class="tool-btn-secondary" id="wa-copy-btn">' + (en ? 'Copy Message' : 'Salin Pesan') + '</button>' +
        '</div>' +
        '<p class="tool-note">' + (en ? 'Interactive demo mode — messages are not sent to an external number.' : 'Mode demo interaktif — pesan tidak dikirim ke nomor eksternal.') + '</p>',
      onMount: function (body) {
        body.querySelector('#wa-copy-btn').addEventListener('click', function () {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(text).then(function () {
              toast(en ? 'WhatsApp message summary copied to clipboard.' : 'Ringkasan pesan WhatsApp disalin ke clipboard.');
            }).catch(function () {
              toast(en ? 'Message ready to copy from preview.' : 'Pesan siap disalin dari preview.');
            });
          } else {
            toast(en ? 'Message ready to copy from preview.' : 'Pesan siap disalin dari preview.');
          }
        });
        body.querySelector('#wa-sim-send').addEventListener('click', function () {
          closeModal();
          toast(en
            ? ('Simulated WhatsApp message sent to ' + brand + ' — team responds during business hours.')
            : ('Simulasi WhatsApp terkirim ke ' + brand + ' — tim merespons dalam jam kerja.'));
        });
      }
    });
  }

  /* ------------------------------------------------------------
     FAQ Accordion with aria-expanded & aria-controls
     ------------------------------------------------------------ */
  function initFAQ() {
    var buttons = document.querySelectorAll('.x-faq-q');
    buttons.forEach(function (btn, idx) {
      if (!btn.getAttribute('type')) btn.setAttribute('type', 'button');
      var item = btn.closest('.x-item');
      var panel = item ? item.querySelector('.x-faq-a') : null;
      var isOpen = Boolean(item && item.classList.contains('open'));
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

      if (panel) {
        if (!panel.id) panel.id = 'faq-panel-' + (idx + 1);
        btn.setAttribute('aria-controls', panel.id);
      }

      btn.addEventListener('click', function () {
        if (!item) return;
        var group = btn.closest('.x-faq');
        var willOpen = !item.classList.contains('open');
        if (group && group.hasAttribute('data-single')) {
          group.querySelectorAll('.x-item.open').forEach(function (other) {
            other.classList.remove('open');
            var otherBtn = other.querySelector('.x-faq-q');
            if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
          });
        }
        item.classList.toggle('open', willOpen);
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
      });
    });
  }

  /* ------------------------------------------------------------
     Responsive Mobile Nav Drawer (<= 850px)
     ------------------------------------------------------------ */
  function initMobileNav() {
    var nav = document.querySelector('.site-nav');
    if (!nav) return;
    var links = nav.querySelector('.nav-links');
    if (!links) return;

    var toggle = nav.querySelector('.nav-toggle');
    if (!toggle) {
      toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'nav-toggle';
      toggle.setAttribute('aria-label', isEnglish() ? 'Open navigation menu' : 'Buka menu navigasi');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
          '<line x1="4" y1="7" x2="20" y2="7"></line>' +
          '<line x1="4" y1="12" x2="20" y2="12"></line>' +
          '<line x1="4" y1="17" x2="20" y2="17"></line>' +
        '</svg>';
      var cta = nav.querySelector('.nav-cta');
      if (cta) {
        nav.insertBefore(toggle, cta);
      } else {
        nav.appendChild(toggle);
      }
    }

    var drawer = document.querySelector('.nav-drawer');
    if (!drawer) {
      drawer = document.createElement('nav');
      drawer.className = 'nav-drawer';
      drawer.setAttribute('aria-label', isEnglish() ? 'Mobile menu' : 'Menu mobile');
      drawer.id = 'mobile-nav-drawer';

      links.querySelectorAll('a').forEach(function (anchor) {
        var copy = anchor.cloneNode(true);
        drawer.appendChild(copy);
      });

      var navCta = nav.querySelector('.nav-cta');
      if (navCta) {
        var ctaCopy = document.createElement('button');
        ctaCopy.type = 'button';
        ctaCopy.className = 'button nav-drawer-cta';
        ctaCopy.textContent = navCta.textContent;
        ctaCopy.addEventListener('click', function () {
          setDrawer(false);
          navCta.click();
        });
        drawer.appendChild(ctaCopy);
      }

      document.body.appendChild(drawer);
    }

    if (drawer.id) toggle.setAttribute('aria-controls', drawer.id);

    function setDrawer(open) {
      drawer.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute(
        'aria-label',
        isEnglish()
          ? (open ? 'Close navigation menu' : 'Open navigation menu')
          : (open ? 'Tutup menu navigasi' : 'Buka menu navigasi')
      );
    }

    toggle.addEventListener('click', function (e) {
      e.stopPropagation();
      setDrawer(!drawer.classList.contains('open'));
    });

    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        setDrawer(false);
      });
    });

    document.addEventListener('click', function (e) {
      if (drawer.classList.contains('open') && !drawer.contains(e.target) && !toggle.contains(e.target)) {
        setDrawer(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        setDrawer(false);
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------
     Scroll Reveal (respects prefers-reduced-motion)
     ------------------------------------------------------------ */
  function initReveal() {
    var els = document.querySelectorAll('.x-reveal');
    if (!els.length) return;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach(function (el) {
        el.classList.add('in');
      });
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    els.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ------------------------------------------------------------
     Default .demo-action fallback handler
     ------------------------------------------------------------ */
  function initDemoActions() {
    document.addEventListener('click', function (event) {
      var el = event.target.closest('.demo-action');
      if (!el) return;
      event.preventDefault();

      var scrollTarget = el.getAttribute('data-scroll-to');
      if (scrollTarget) {
        var targetEl = document.querySelector(scrollTarget);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          if (el.dataset.message) toast(el.dataset.message);
          return;
        }
      }

      if (el.dataset.waTitle) {
        openWhatsAppPreview({
          title: el.dataset.waTitle,
          text: el.dataset.waText || undefined,
          fields: isEnglish() ? { Source: el.textContent.trim() } : { Sumber: el.textContent.trim() }
        });
        return;
      }

      toast(el.dataset.message || (isEnglish() ? 'Interactive demo ready to try.' : 'Demo interaktif siap dicoba.'));
    });
  }

  window.AppVibeDemo = {
    toast: toast,
    openModal: openModal,
    closeModal: closeModal,
    formatIDR: formatIDR,
    buildWhatsAppText: buildWhatsAppText,
    openWhatsAppPreview: openWhatsAppPreview,
    escapeHTML: escapeHTML
  };

  function boot() {
    initFAQ();
    initMobileNav();
    initReveal();
    initDemoActions();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
