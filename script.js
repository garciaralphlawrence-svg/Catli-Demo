/* Catli concept: before/after slider, book-by-text form and nav. Works with or without anim.js. */
(function () {
  'use strict';
  var D = window.CATLI;
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* ---------- before / after slider ---------- */
  var ba = $('.ba'), range = $('.ba-range'), cap = $('.case-cap');
  var imgA = $('.ba-after'), imgB = $('.ba-before img');
  function setPos(v) { ba.style.setProperty('--pos', v + '%'); }
  range.addEventListener('input', function () { setPos(range.value); });
  /* pointer drag (mouse + touch); the range input stays for keyboard users */
  var dragging = false;
  function fromX(x) {
    var r = ba.getBoundingClientRect();
    var v = Math.max(0, Math.min(100, (x - r.left) / r.width * 100));
    range.value = Math.round(v); setPos(v.toFixed(1));
  }
  ba.addEventListener('pointerdown', function (e) { dragging = true; ba.setPointerCapture(e.pointerId); fromX(e.clientX); });
  ba.addEventListener('pointermove', function (e) { if (dragging) fromX(e.clientX); });
  ['pointerup', 'pointercancel'].forEach(function (t) { ba.addEventListener(t, function () { dragging = false; }); });
  window.catliSetBA = function (v) { range.value = v; setPos(v); }; // used by the scroll "peek"
  document.querySelector('.cases').addEventListener('click', function (e) {
    var b = e.target.closest('.case'); if (!b) return;
    var id = b.dataset.case, label = D.cases[id];
    [].forEach.call(document.querySelectorAll('.case'), function (c) { c.setAttribute('aria-selected', c === b ? 'true' : 'false'); });
    imgA.src = 'assets/img/ba-' + id + '-after.webp'; imgA.alt = 'After: ' + label;
    imgB.src = 'assets/img/ba-' + id + '-before.webp'; imgB.alt = 'Before: ' + label;
    cap.textContent = label;
    range.value = 50; setPos(50);
  });

  /* ---------- book by text ---------- */
  var form = $('#book'), msg = $('.book-msg'), preview = $('.book-preview');
  var dateIn = form.elements.date;
  var today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  dateIn.min = today.toISOString().slice(0, 10);

  var ua = navigator.userAgent || '';
  var isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var isAndroid = /Android/i.test(ua);
  var isMobile = isIOS || isAndroid || /Mobi/i.test(ua);

  function smsLink(body) {
    // iOS uses sms:NUMBER&body=, Android (and most others) use sms:NUMBER?body=
    return 'sms:' + D.sms + (isIOS ? '&' : '?') + 'body=' + encodeURIComponent(body);
  }
  window.catliSmsLink = smsLink;

  function buildMessage(f) {
    var d = new Date(f.date.value + 'T00:00:00');
    var notes = f.notes.value.trim();
    return 'Hi Catli Dental Clinic! I would like to set an appointment.\n' +
      'Name: ' + f.name.value.trim() + '\n' +
      'Patient: ' + f.ptype.value + '\n' +
      'Concern: ' + f.concern.value + '\n' +
      'Preferred date: ' + d.toLocaleDateString('en-PH', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' }) + '\n' +
      'Preferred time: ' + f.time.value + '\n' +
      (notes ? 'Notes: ' + notes + '\n' : '') +
      'Is there an available slot? Thank you!';
  }

  function say(text, kind) { msg.textContent = text; msg.className = 'book-msg' + (kind ? ' ' + kind : ''); }

  form.addEventListener('input', function (e) {
    if (e.target.classList.contains('invalid') && e.target.value.trim()) { e.target.classList.remove('invalid'); e.target.setAttribute('aria-invalid', 'false'); }
  });

  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    var f = form.elements, bad = [];
    ['name', 'date', 'time', 'concern'].forEach(function (k) {
      var el = f[k], ok = el.value.trim() !== '';
      if (ok && k === 'date' && el.value < el.min) ok = false;
      el.classList.toggle('invalid', !ok); el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (!ok) bad.push(k);
    });
    if (bad.length) {
      var names = { name: 'your name', date: 'a date from today onward', time: 'a time', concern: 'your concern' };
      say('Please add ' + bad.map(function (k) { return names[k]; }).join(', ') + '.', 'err');
      preview.hidden = true;
      f[bad[0]].focus();
      return;
    }
    var text = buildMessage(f);
    preview.textContent = text; preview.hidden = false;

    function copy() {
      if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
      return Promise.reject();
    }
    if (isMobile) {
      say('Opening your messages app with the text ready. Just press send to ' + D.smsPretty + '.', 'ok');
      copy().catch(function () {});
      window.location.href = smsLink(text);
    } else {
      copy().then(function () {
        say('Copied! Messenger is opening: paste the message and send it. Or text it to ' + D.smsPretty + ' from your phone.', 'ok');
      }, function () {
        say('Messenger is opening. Copy the message below and send it, or text it to ' + D.smsPretty + '.', 'ok');
      }).then(function () { window.open(D.messenger, '_blank', 'noopener'); });
    }
  });

  /* ---------- nav ---------- */
  var nav = $('.nav'), last = 0;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    nav.classList.toggle('scrolled', y > 40);
    nav.classList.toggle('hide', y > last && y > 400);
    last = y;
  }, { passive: true });
})();
