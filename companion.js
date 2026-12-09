/* The Weekend House Companion: a small "ask us" chat on every page (except the
   Concierge, which has its own). It answers questions about the houses, helps a
   visitor choose, and takes booking enquiries while online booking is not live.
   The thinking happens in the Base44 function twhCompanion; this file is only the
   window. Plain JavaScript, no dependencies. */
(function () {
  if (window.__twhCompanion) return;
  window.__twhCompanion = true;
  if (/\/concierge(\.html)?$/.test(location.pathname)) return;

  var ENDPOINT = 'https://twh.base44.app/functions/twhCompanion';
  // Booking settings live in site-config.js. While booking is not live, booking buttons open the Companion.
  var CFG = window.TWH_CONFIG || {};
  var BOOKING_LIVE = !!CFG.bookingLive;
  var KEY = 'twh-companion-v1';

  var path = location.pathname.replace(/\.html$/, '');
  var onWeymouth = /weymouth|old-post-office/i.test(path);
  var onBrighton = /brighton/i.test(path);
  var GREETING = onWeymouth
    ? 'Hello. Ask me anything about The Old Post Office: the rooms, the loft, bringing your dog, getting there, or your dates.'
    : onBrighton
    ? 'Hello. Ask me anything about The Weekend House Brighton: the house, the area, getting there, or your dates.'
    : 'Hello. I can help you choose between our houses in Brighton and Weymouth, answer questions, or take a booking enquiry.';

  var state = { open: false, busy: false, messages: [], saved: false };
  try {
    var kept = JSON.parse(sessionStorage.getItem(KEY) || 'null');
    if (kept && Array.isArray(kept.messages)) { state.messages = kept.messages.slice(-20); state.saved = !!kept.saved; }
  } catch (e) {}
  function keep() {
    try { sessionStorage.setItem(KEY, JSON.stringify({ messages: state.messages, saved: state.saved })); } catch (e) {}
  }

  var css = '' +
    '.twhc-btn{position:fixed;right:clamp(14px,2.4vw,28px);bottom:clamp(14px,2.4vw,28px);z-index:650;display:flex;align-items:center;gap:12px;' +
    'background:#FFFFFF;color:#14110D;border:0;border-radius:999px;padding:10px 20px 10px 12px;cursor:pointer;' +
    "font:500 11.5px/1 'IBM Plex Mono',ui-monospace,monospace;letter-spacing:0.14em;text-transform:uppercase;box-shadow:0 12px 34px rgba(0,0,0,0.32),0 0 0 1px rgba(20,17,13,0.06);transition:transform .2s,box-shadow .2s}" +
    '.twhc-btn:hover{transform:translateY(-2px);box-shadow:0 16px 40px rgba(0,0,0,0.36),0 0 0 1px rgba(20,17,13,0.06)}.twhc-btn:focus-visible{outline:2px solid #BB6240;outline-offset:3px}' +
    '.twhc-logo{display:flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:#F3EFE7;flex-shrink:0}' +
    '.twhc-logo img{width:32px;height:auto;display:block}' +
    '.twhc-dot{width:8px;height:8px;border-radius:50%;background:#BB6240;flex-shrink:0;margin-left:-2px}' +
    '@media (prefers-reduced-motion:no-preference){.twhc-dot{animation:twhcPulse 2.4s ease-in-out infinite}}' +
    '@keyframes twhcPulse{0%,100%{box-shadow:0 0 0 0 rgba(187,98,64,0.55)}50%{box-shadow:0 0 0 6px rgba(187,98,64,0)}}' +
    '@media (max-width:520px){.twhc-btn{padding:8px 16px 8px 8px;gap:10px;font-size:10.5px}.twhc-logo{width:38px;height:38px}.twhc-logo img{width:28px}}' +
    '.twhc-panel{position:fixed;right:clamp(14px,2.4vw,28px);bottom:clamp(14px,2.4vw,28px);z-index:651;width:min(400px,calc(100vw - 28px));height:min(600px,calc(100vh - 110px));' +
    "display:none;flex-direction:column;background:#F3EFE7;color:#14110D;box-shadow:0 24px 60px rgba(0,0,0,0.35);font-family:'MomoTrust Sans',system-ui,sans-serif}" +
    '.twhc-panel.is-open{display:flex}' +
    '.twhc-head{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:16px 18px;background:#14110D;color:#F3EFE7}' +
    ".twhc-title{margin:0;font-weight:400;font-size:17px;letter-spacing:-0.01em}.twhc-sub{margin:3px 0 0;font:400 10px/1.3 'IBM Plex Mono',monospace;letter-spacing:0.12em;text-transform:uppercase;color:rgba(243,239,231,0.55)}" +
    '.twhc-x{background:none;border:none;color:rgba(243,239,231,0.75);font-size:24px;line-height:1;cursor:pointer;padding:4px 6px}.twhc-x:focus-visible{outline:2px solid #BB6240}' +
    '.twhc-log{flex:1;overflow-y:auto;padding:18px;display:flex;flex-direction:column;gap:12px}' +
    '.twhc-m{max-width:88%;padding:11px 14px;font-weight:300;font-size:15px;line-height:1.5;white-space:pre-wrap}' +
    '.twhc-a{align-self:flex-start;background:#fff;border:1px solid rgba(20,17,13,0.08)}.twhc-u{align-self:flex-end;background:#14110D;color:#F3EFE7}' +
    ".twhc-typing{align-self:flex-start;font:400 11px 'IBM Plex Mono',monospace;letter-spacing:0.1em;color:rgba(20,17,13,0.5);padding:4px 2px}" +
    '.twhc-chips{display:flex;flex-wrap:wrap;gap:8px;padding:0 18px 12px}' +
    ".twhc-chip{background:transparent;border:1px solid rgba(20,17,13,0.22);color:#14110D;padding:8px 12px;cursor:pointer;font:300 13.5px 'MomoTrust Sans',system-ui,sans-serif}" +
    '.twhc-chip:hover{border-color:#BB6240;color:#9E4E2E}' +
    '.twhc-form{display:flex;gap:8px;padding:12px 14px 14px;border-top:1px solid rgba(20,17,13,0.1);background:#F3EFE7}' +
    ".twhc-in{flex:1;min-width:0;border:1px solid rgba(20,17,13,0.22);background:#fff;padding:12px 13px;font:300 16px 'MomoTrust Sans',system-ui,sans-serif;color:#14110D;outline:none}" +
    '.twhc-in:focus{border-color:#BB6240}' +
    ".twhc-send{background:#BB6240;color:#F3EFE7;border:none;padding:0 16px;cursor:pointer;font:500 11px 'IBM Plex Mono',monospace;letter-spacing:0.14em;text-transform:uppercase}" +
    '.twhc-send:disabled{opacity:0.5;cursor:default}' +
    ".twhc-note{margin:0;padding:0 18px 10px;font:400 10px/1.5 'IBM Plex Mono',monospace;color:rgba(20,17,13,0.45)}" +
    '@media (max-width:520px){.twhc-panel{right:0;bottom:0;width:100vw;height:min(86vh,640px)}}' +
    '@media (prefers-reduced-motion:no-preference){.twhc-panel.is-open{animation:twhcIn .28s cubic-bezier(.22,.61,.36,1)}}' +
    '@keyframes twhcIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function build() {
    var style = el('style'); style.textContent = css; document.head.appendChild(style);

    var btn = el('button', 'twhc-btn');
    btn.type = 'button';
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.setAttribute('aria-expanded', 'false');
    var logo = el('span', 'twhc-logo');
    var img = el('img'); img.src = '/assets/icons/twh-mark-blue.svg'; img.alt = ''; img.width = 32; img.height = 14;
    logo.appendChild(img);
    btn.appendChild(logo);
    btn.appendChild(el('span', null, 'Ask about the houses'));
    btn.appendChild(el('span', 'twhc-dot'));

    var panel = el('div', 'twhc-panel');
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'The Weekend House Companion');
    var head = el('div', 'twhc-head');
    var t = el('div');
    t.appendChild(el('p', 'twhc-title', 'The Weekend House'));
    t.appendChild(el('p', 'twhc-sub', 'Ask us anything · Booking enquiries'));
    var x = el('button', 'twhc-x', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Close');
    head.appendChild(t); head.appendChild(x);
    var log = el('div', 'twhc-log'); log.setAttribute('aria-live', 'polite');
    var chips = el('div', 'twhc-chips');
    var note = el('p', 'twhc-note', 'Replies are written by AI from what we know about the houses. The family confirm every booking by email.');
    var form = el('form', 'twhc-form');
    var input = el('input', 'twhc-in'); input.type = 'text'; input.placeholder = 'Ask a question'; input.setAttribute('aria-label', 'Your message'); input.maxLength = 600;
    var send = el('button', 'twhc-send', 'Send'); send.type = 'submit';
    form.appendChild(input); form.appendChild(send);
    panel.appendChild(head); panel.appendChild(log); panel.appendChild(chips); panel.appendChild(note); panel.appendChild(form);
    document.body.appendChild(btn); document.body.appendChild(panel);

    var CHIPS = onWeymouth ? ['Can I bring my dog?', 'How far is the beach?', 'Check dates for a weekend']
      : onBrighton ? ['What is the house like?', 'How do I get there?', 'Check dates for a weekend']
      : ['Which house suits us?', 'Which house takes dogs?', 'Check dates for a weekend'];

    function render() {
      log.innerHTML = '';
      log.appendChild(el('div', 'twhc-m twhc-a', GREETING));
      state.messages.forEach(function (m) { log.appendChild(el('div', 'twhc-m ' + (m.role === 'user' ? 'twhc-u' : 'twhc-a'), m.content)); });
      if (state.busy) log.appendChild(el('div', 'twhc-typing', 'Writing…'));
      chips.innerHTML = '';
      if (!state.messages.length) CHIPS.forEach(function (c) {
        var b = el('button', 'twhc-chip', c); b.type = 'button';
        b.addEventListener('click', function () { ask(c); });
        chips.appendChild(b);
      });
      send.disabled = state.busy;
      log.scrollTop = log.scrollHeight;
    }

    function open(prefill) {
      state.open = true; panel.classList.add('is-open'); btn.style.display = 'none';
      btn.setAttribute('aria-expanded', 'true');
      render();
      if (prefill) ask(prefill); else setTimeout(function () { input.focus(); }, 30);
    }
    function close() {
      state.open = false; panel.classList.remove('is-open'); btn.style.display = '';
      btn.setAttribute('aria-expanded', 'false'); btn.focus();
    }

    function ask(text) {
      text = String(text || '').trim();
      if (!text || state.busy) return;
      state.messages.push({ role: 'user', content: text.slice(0, 600) });
      state.busy = true; keep(); render();
      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: state.messages.slice(-20), page: path || '/', enquiry_saved: state.saved }),
      }).then(function (r) { if (!r.ok) throw new Error('bad'); return r.json(); })
        .then(function (d) {
          state.messages.push({ role: 'assistant', content: (d && d.reply) || 'Tell me a little more.' });
          if (d && d.enquiry_saved) state.saved = true;
        })
        .catch(function () {
          state.messages.push({ role: 'assistant', content: "I can't connect just now. Please try again in a moment, or email hello@theweekendhouse.co.uk." });
        })
        .then(function () { state.busy = false; keep(); render(); input.focus(); });
    }

    btn.addEventListener('click', function () { open(); });
    x.addEventListener('click', close);
    panel.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
    form.addEventListener('submit', function (e) { e.preventDefault(); var v = input.value; input.value = ''; ask(v); });

    if (!BOOKING_LIVE) {
      document.addEventListener('click', function (e) {
        var a = e.target && e.target.closest && e.target.closest('a[href="book"],a[href="/book"],a[href$="/book"],a[href*="book.theweekendhouse.co.uk"]');
        if (!a) return;
        e.preventDefault();
        var house = onWeymouth ? ' at The Old Post Office' : onBrighton ? ' at The Weekend House Brighton' : '';
        open(state.messages.length ? null : "I'd like to check dates for a weekend" + house + '.');
      }, true);
    }
    window.twhCompanionOpen = open;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})();
