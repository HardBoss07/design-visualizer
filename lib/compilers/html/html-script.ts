/** Lightweight vanilla interactivity for the exported specimen. */
export function htmlInlineScript(sampleUris: Record<string, string> = {}): string {
  return `(function () {
  var SAMPLE_URIS = ${JSON.stringify(sampleUris)};
  function each(selector, callback) {
    Array.prototype.forEach.call(document.querySelectorAll(selector), callback);
  }
  each('[data-theme-toggle]', function (button) {
    var label = button.querySelector('[data-theme-toggle-label]');
    function current() {
      var pinned = document.documentElement.getAttribute('data-theme');
      if (pinned === 'light' || pinned === 'dark') return pinned;
      return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    function paint() {
      if (label) label.textContent = current() === 'dark' ? 'Dark' : 'Light';
    }
    paint();
    button.addEventListener('click', function () {
      document.documentElement.setAttribute('data-theme', current() === 'dark' ? 'light' : 'dark');
      paint();
    });
  });
  each('[data-page-tab]', function (tab) {
    tab.addEventListener('click', function () {
      var target = tab.getAttribute('data-page-tab');
      each('[data-page-tab]', function (other) {
        var active = other === tab;
        other.setAttribute('aria-selected', String(active));
        other.setAttribute('data-active', String(active));
      });
      each('[data-page-view]', function (view) {
        var visible = view.getAttribute('data-page-view') === target;
        view.hidden = !visible;
        view.setAttribute('data-active', String(visible));
      });
    });
  });
  each('[data-nav-link]', function (link) {
    link.addEventListener('click', function () {
      var nav = link.closest('.dv-navbar');
      var list = nav ? nav.querySelectorAll('[data-nav-link]') : document.querySelectorAll('[data-nav-link]');
      Array.prototype.forEach.call(list, function (other) {
        other.setAttribute('data-active', String(other === link));
      });
    });
  });
  each('[data-switch]', function (button) {
    button.setAttribute('data-state', button.getAttribute('aria-checked') === 'true' ? 'on' : 'off');
    button.addEventListener('click', function () {
      var next = button.getAttribute('aria-checked') !== 'true';
      button.setAttribute('aria-checked', String(next));
      button.setAttribute('data-state', next ? 'on' : 'off');
      var name = button.getAttribute('data-switch-name');
      if (name === 'texture') {
        var layer = document.querySelector('.ds-texture-layer');
        if (layer) layer.style.display = next ? '' : 'none';
      }
      if (name === 'alert') {
        var panel = button.closest('.ds-panel') || document;
        var badge = panel.querySelector('[data-control-badge]');
        if (badge) badge.textContent = next ? 'ALERT' : 'ARMED';
      }
    });
  });
  var gain = 82;
  var pulse = 0;
  each('[data-telemetry-recalibrate]', function (button) {
    button.addEventListener('click', function () {
      gain = gain >= 94 ? 68 : gain + 6;
      pulse += 1;
      each('[data-telemetry-bar]', function (bar) { bar.style.width = gain + '%'; });
      each('[data-telemetry-value]', function (value) { value.textContent = (gain * 1.2).toFixed(1) + ' dB'; });
      each('[data-telemetry-pulse]', function (counter) { counter.textContent = String(pulse); });
    });
  });
  each('[data-control-apply]', function (button) {
    button.addEventListener('click', function () {
      var panel = button.closest('.ds-panel') || document;
      var input = panel.querySelector('[data-control-input]');
      var feedback = panel.querySelector('[data-control-feedback]');
      if (input && feedback) {
        var tag = input.value.trim().toUpperCase() || 'UNTITLED';
        feedback.textContent = 'TAG COMMITTED // ' + tag;
      }
    });
  });
  each('[data-nav-tab]', function (tab) {
    tab.addEventListener('click', function () {
      var panel = tab.closest('.ds-panel') || document;
      Array.prototype.forEach.call(panel.querySelectorAll('[data-nav-tab]'), function (other) {
        var on = other === tab;
        other.setAttribute('data-state', on ? 'on' : 'off');
        other.setAttribute('aria-selected', String(on));
      });
      var label = panel.querySelector('[data-nav-brand-label]');
      if (label) label.textContent = tab.textContent.trim();
    });
  });
  each('[data-nav-filter]', function (pill) {
    pill.addEventListener('click', function () {
      var panel = pill.closest('.ds-panel') || document;
      Array.prototype.forEach.call(panel.querySelectorAll('[data-nav-filter]'), function (other) {
        other.setAttribute('aria-pressed', String(other === pill));
      });
    });
  });
  each('[data-range]', function (range) {
    range.addEventListener('input', function () {
      var panel = range.closest('.ds-panel') || document;
      var output = panel.querySelector('[data-range-output]');
      if (output) output.textContent = range.value + '%';
    });
  });
  function fallbackCopy(text, done) {
    var area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try { document.execCommand('copy'); } catch (error) { /* clipboard unavailable */ }
    area.remove();
    done();
  }
  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  }
  each('[data-copy-text]', function (button) {
    var label = button.getAttribute('data-copy-label') || 'Copy';
    button.addEventListener('click', function () {
      copyText(button.getAttribute('data-copy-text') || '', function () {
        button.textContent = 'Copied!';
        window.setTimeout(function () { button.textContent = label; }, 1600);
      });
    });
  });
  each('[data-sample-img]', function (img) {
    var host = img.closest('[data-sample]');
    var id = host && host.getAttribute('data-sample-id');
    var src = id && SAMPLE_URIS[id];
    if (src) img.setAttribute('src', src);
  });
  var mediaImage = document.querySelector('[data-media-img]');
  if (mediaImage) {
    var mediaId = mediaImage.getAttribute('data-media-id');
    var mediaSrc = mediaId && SAMPLE_URIS[mediaId];
    if (mediaSrc) mediaImage.setAttribute('src', mediaSrc);
  }
  each('[data-sample]', function (sample) {
    sample.addEventListener('click', function () {
      var image = document.querySelector('[data-media-img]');
      var note = document.querySelector('[data-media-note]');
      var id = sample.getAttribute('data-sample-id');
      var src = (id && SAMPLE_URIS[id]) || sample.getAttribute('data-sample-src');
      if (image && src) {
        image.setAttribute('src', src);
        image.setAttribute('alt', sample.getAttribute('data-sample-label') || 'CC0 sample');
      }
      if (note) note.textContent = sample.getAttribute('data-sample-credit') || 'CC0 sample';
    });
  });
})();`;
}
