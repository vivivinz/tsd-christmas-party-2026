/* =====================================================================
   TSD Christmas Party 2026: SHARED SCRIPT (guest + judges pages)
   Design and behaviour only: envelope opening, confetti, music, lights
   timeline, attire block and the .ics download. All text, times, people,
   program data and calendar details come from the page's content file
   (/content/guest.js or /content/judges.js), loaded before this script.
   ===================================================================== */

/* ---------- 1. setup: resolve {callTime}, then add the page markup ---------- */
(function () {
  'use strict';
  var INVITE = window.INVITE;
  if (!INVITE) { if (window.console) console.error('No invitation content file loaded.'); return; }

  // replace "{callTime}" in every text value with the content file's callTime
  (function resolve(o) {
    Object.keys(o).forEach(function (k) {
      var v = o[k];
      if (typeof v === 'string') o[k] = v.split('{callTime}').join(INVITE.callTime || '');
      else if (v && typeof v === 'object') resolve(v);
    });
  })(INVITE);

  // the page markup (identical for every invitation; text is filled in from the content file)
  document.body.insertAdjacentHTML('afterbegin', `
  <main>
    <!-- =========================================================
         1. COVER: closed envelope
         ========================================================= -->
    <section class="cover" id="cover" aria-label="Invitation cover">
      <div class="stage cover-stage">

        <h1 class="cover-title anim" style="--d:0ms">
          <span class="cover-title__top" data-copy="cover.titleTop"></span>
          <span class="cover-title__main" data-copy="cover.titleMain"></span>
        </h1>

        <span class="disco-wrap anim" style="--d:450ms" aria-hidden="true">
          <img src="/assets/disco-ball.webp" width="245" height="291" alt="" decoding="async">
          <span class="twinkles"><i></i><i></i><i></i><i></i></span>
        </span>

        <button class="envelope anim" style="--d:200ms" id="openBtn" type="button" aria-label="Open the invitation">
          <span class="envelope__float">
            <span class="envelope__body">
              <span class="envelope__back"></span>
              <!-- the card that slides out -->
              <span class="envelope__card">
                <span class="mini-card">
                  <span class="mini-card__theme" data-copy="card.theme"></span>
                  <span class="mini-card__line" data-copy="card.date"></span>
                  <span class="mini-card__line" data-copy="card.venue"></span>
                </span>
              </span>
              <img class="envelope__pocket" src="/assets/envelope-pocket.webp" width="659" height="461" alt="">
              <!-- the top flap (front = artwork incl. top half of the seal, back = inside of the flap) -->
              <span class="envelope__flap">
                <span class="flap-face flap-face--front">
                  <span class="envelope__script"><span class="envelope__script-main" data-copy="cover.script"></span><span class="envelope__script-sub" data-copy="cover.scriptSub"></span></span>
                  <span class="flap-shade flap-shade--front"></span>
                </span>
                <span class="flap-face flap-face--back"><span class="flap-shade flap-shade--back"></span></span>
              </span>
              <span class="seal-shine" aria-hidden="true"><i></i></span>
              <svg class="seal-crack" viewBox="0 0 659 461" aria-hidden="true" preserveAspectRatio="none">
                <path d="M262 212 L280 226 L290 222 L304 241 L313 238 L329 260 L344 239 L353 243 L366 224 L377 228 L397 212" />
              </svg>
            </span>
          </span>
        </button>

        <img class="deco flourish anim" style="--d:650ms" src="/assets/gold-flourish.webp" width="243" height="253" alt="" decoding="async">
        <img class="deco champagne anim" style="--d:550ms" src="/assets/champagne-glasses.webp" width="322" height="290" alt="" decoding="async">

        <p class="cover-prompt anim" style="--d:900ms"><span data-copy="cover.prompt"></span></p>
      </div>
    </section>

    <!-- =========================================================
         2. OPENED INVITATION
         ========================================================= -->
    <section class="scene" id="scene" aria-label="Invitation" hidden>
      <div class="stage scene-stage">
        <img class="s-item s-confetti" style="--d:150ms" data-anim="fade" src="/assets/confetti.webp" width="816" height="595" alt="" decoding="async">
        <img class="s-item s-streamers s-streamers--l" style="--d:250ms" data-anim="drop" src="/assets/streamers.webp" width="466" height="436" alt="" decoding="async">
        <img class="s-item s-streamers s-streamers--r" style="--d:330ms" data-anim="drop" src="/assets/streamers.webp" width="466" height="436" alt="" decoding="async">
        <img class="s-item s-tree" style="--d:700ms" data-anim="rise" src="/assets/christmas-tree.webp" width="520" height="777" alt="" decoding="async">

        <!-- envelope: back / card / front pocket -->
        <div class="s-item s-envelope" style="--d:0ms" data-anim="fade">
          <img class="s-envelope__back" src="/assets/envelope-open-back.webp" width="882" height="816" alt="" decoding="async">
          <div class="s-card">
            <h2 class="s-card__theme" data-copy="card.theme" tabindex="-1" id="sceneHeading"></h2>
            <p class="s-card__venue">
              <a class="venue-link" id="venueLink" target="_blank" rel="noopener">
                <svg class="pin" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5a7 7 0 0 0-7 7c0 5.1 6.1 11.4 6.4 11.7a.8.8 0 0 0 1.2 0C12.9 20.9 19 14.6 19 9.5a7 7 0 0 0-7-7Zm0 9.6a2.6 2.6 0 1 1 0-5.2 2.6 2.6 0 0 1 0 5.2Z"/></svg><span data-copy="card.venue"></span><span class="sr-only"> (opens map in a new tab)</span>
              </a>
              <span class="s-card__address" data-copy="card.address"></span>
            </p>
            <span class="divider divider--wide" aria-hidden="true"></span>
            <p class="s-card__date" data-copy="card.date"></p>
            <span class="divider" aria-hidden="true"></span>
            <p class="s-card__time" data-copy="card.time"></p>
          </div>
          <img class="s-envelope__pocket" src="/assets/envelope-open-pocket.webp" width="882" height="816" alt="" decoding="async">
        </div>

        <img class="s-item s-holly" style="--d:900ms" data-anim="drop" src="/assets/holly.webp" width="216" height="184" alt="" decoding="async">
        <img class="s-item s-ornament" style="--d:780ms" data-anim="swing" src="/assets/red-ornament.webp" width="184" height="311" alt="" decoding="async">

        <div class="s-item s-label" style="--d:450ms" data-anim="rise">
          <img src="/assets/cream-label.webp" width="880" height="585" alt="" decoding="async">
          <img class="s-label__squiggle" src="/assets/gold-squiggle.webp" width="446" height="46" alt="" decoding="async">
          <p class="s-label__text">
            <span class="s-label__line1" data-copy="label.line1"></span>
            <span class="s-label__line2"><span class="s-label__script" data-copy="label.script"></span><span data-copy="label.year"></span></span>
          </p>
        </div>

        <img class="s-item s-bow" style="--d:650ms" data-anim="pop" src="/assets/black-bow.webp" width="207" height="190" alt="" decoding="async">

        <img class="s-item s-bottle" style="--d:1000ms" data-anim="rise" src="/assets/bottle.webp" width="142" height="497" alt="" decoding="async">
        <img class="s-item s-ribbon" style="--d:1250ms" data-anim="swing" src="/assets/gold-ribbon.webp" width="224" height="175" alt="" decoding="async">
        <span class="s-item s-candle" style="--d:1100ms" data-anim="rise">
          <img src="/assets/candle.webp" width="242" height="386" alt="" decoding="async">
          <i class="s-candle__glow" aria-hidden="true"></i>
        </span>

        <img class="s-item s-gift s-gift--black" style="--d:1050ms" data-anim="drop" src="/assets/gift-black.webp" width="304" height="310" alt="" decoding="async">
        <img class="s-item s-gift s-gift--red" style="--d:1180ms" data-anim="drop" src="/assets/gift-red.webp" width="204" height="223" alt="" decoding="async">
        <img class="s-item s-gift s-gift--cream" style="--d:1300ms" data-anim="drop" src="/assets/gift-cream.webp" width="194" height="212" alt="" decoding="async">

        <a class="s-item details-btn" style="--d:1500ms" data-anim="fade" href="#program" id="detailsBtn">
          <span data-copy="button.details"></span>
          <span class="details-btn__ring" aria-hidden="true"></span>
          <span class="details-btn__shine" aria-hidden="true"><i></i></span>
          <svg class="details-btn__hand" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 11.24V7.5a2.5 2.5 0 0 1 5 0v3.74a4.49 4.49 0 0 0 2-3.74 4.5 4.5 0 0 0-9 0c0 1.56.79 2.93 2 3.74Zm9.84 4.63-4.54-2.26a1.3 1.3 0 0 0-.54-.11H13v-6a1.5 1.5 0 0 0-3 0v10.74l-3.43-.72-.24-.03c-.31 0-.59.13-.79.33l-.79.8 4.94 4.94c.27.27.65.44 1.06.44h6.79c.75 0 1.33-.55 1.44-1.28l.75-5.27.02-.2c0-.62-.38-1.16-.91-1.38Z"/></svg>
        </a>
      </div>
    </section>

    <!-- =========================================================
         3. PROGRAM  ("Wired for Greatness" lights timeline)
            Rendered by this script (part 3). The program items are edited
            in the page's content file (/content/*.js);
            the timeline itself is rendered into #programTimeline.
         ========================================================= -->
    <section class="program" id="program" aria-labelledby="programTitle" hidden>
      <div class="program__snow" aria-hidden="true"></div>

      <header class="program__intro">
        <button class="program__back program__back--top js-back" type="button">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 5-7 7 1.4 1.4L11 8.8V20h2V8.8l4.6 4.6L19 12z"/></svg>
          <span data-program-copy="backLabel"></span>
        </button>
        <p class="program__eyebrow" data-program-copy="eyebrow"></p>
        <h2 class="program__title" id="programTitle" tabindex="-1" data-program-copy="title"></h2>
        <span class="program__squiggle squiggle" aria-hidden="true"></span>
        <p class="program__lede" data-program-copy="lede"></p>
      </header>

      <div class="timeline" id="programTimeline">
        <div class="timeline__wire" aria-hidden="true"><span class="timeline__fill"></span></div>
        <!-- part headers + cards are rendered here by part 3 of this script -->
      </div>

      <!-- ATTIRE "Wired in Blue": rendered by part 3 of this script from the content file -->
      <section class="attire" id="attire" aria-labelledby="attireTitle"></section>

      <footer class="program__closing">
        <div class="closing-label">
          <img class="closing-label__bg" src="/assets/cream-label.webp" width="880" height="585" alt="" loading="lazy" decoding="async">
          <div class="closing-label__text">
            <p class="closing-label__line" data-program-copy="closingLine"></p>
            <p class="closing-label__meta">
              <a class="closing-label__venue" id="closingVenue" target="_blank" rel="noopener"><span data-copy="card.venue"></span><span class="sr-only"> (opens map in a new tab)</span></a><br>
              <span data-copy="card.date"></span> · <span data-copy="card.time"></span>
            </p>
          </div>
          <img class="closing-deco closing-deco--l" src="/assets/gift-black.webp" width="304" height="310" alt="" loading="lazy" decoding="async">
          <img class="closing-deco closing-deco--r" src="/assets/candle.webp" width="242" height="386" alt="" loading="lazy" decoding="async">
        </div>

        <div class="program__actions">
          <!-- the .ics file is generated from the calendar details in the content file -->
          <button class="program__cal" id="calBtn" type="button">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2v2H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2H7Zm12 7v10H5V9h14Zm-8 2v3H8v2h3v3h2v-3h3v-2h-3v-3h-2Z"/></svg>
            <span data-copy="details.calendarButton"></span>
          </button>
          <button class="program__back js-back" type="button">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 5-7 7 1.4 1.4L11 8.8V20h2V8.8l4.6 4.6L19 12z"/></svg>
            <span data-program-copy="backLabel"></span>
          </button>
        </div>
      </footer>
    </section>
    <!-- ======================= END PROGRAM ======================= -->
  </main>

  <div class="confetti-layer" id="confetti" aria-hidden="true"></div>

  <!-- floating "back to invitation" (shown while reading the program) -->
  <button class="back-float js-back" id="backFloat" type="button" aria-label="Back to invitation" hidden>
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 5-7 7 1.4 1.4L11 8.8V20h2V8.8l4.6 4.6L19 12z"/></svg>
    <span>Invitation</span>
  </button>

  <button class="sound" id="soundBtn" type="button" aria-pressed="false" aria-label="Mute music" hidden>
    <svg class="sound__on" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4Zm-2.5-8.8v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6Z"/></svg>
    <svg class="sound__off" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4Zm12.6 3 2.7-2.7-1.3-1.3-2.7 2.7-2.7-2.7-1.3 1.3 2.7 2.7-2.7 2.7 1.3 1.3 2.7-2.7 2.7 2.7 1.3-1.3-2.7-2.7Z"/></svg>
  </button>
`);
})();


/* ---------- 2. invitation: cover, opening animation, music, confetti ---------- */
(function () {
  'use strict';

  /* Invitation text + music settings come from the page's content file
     (/content/guest.js or /content/judges.js). */
  var INVITE = window.INVITE || {};
  var CONTENT = INVITE.copy || {};
  CONTENT.music = INVITE.music || {};

  var doc = document;
  var $ = function (sel) { return doc.querySelector(sel); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  /* ---------- copy ---------- */
  function lookup(path) {
    return path.split('.').reduce(function (o, k) { return o ? o[k] : undefined; }, CONTENT);
  }
  function fillCopy() {
    doc.querySelectorAll('[data-copy]').forEach(function (el) {
      var v = lookup(el.getAttribute('data-copy'));
      if (typeof v === 'string') el.textContent = v;
    });
    ['#venueLink', '#closingVenue'].forEach(function (sel) {
      var a = $(sel);
      if (a) a.href = CONTENT.card.mapUrl;
    });
  }

  /* =====================================================================
     MUSIC
     Started inside the envelope tap (browsers only allow sound after a
     user gesture). Web Audio is used for the fade because iOS ignores
     audio.volume. Every step is guarded: if anything fails, the page
     simply stays silent.
     ===================================================================== */
  var Music = (function () {
    var audio = null, ctx = null, gain = null;
    var started = false, muted = false, failed = false, wantPlaying = false;
    var target = CONTENT.music.volume;
    var fadeTimer = null;

    try { muted = sessionStorage.getItem('tsd-muted') === '1'; } catch (e) { /* storage blocked */ }

    function init() {
      try {
        audio = new Audio();
        audio.loop = true;
        audio.preload = 'auto';
        audio.setAttribute('playsinline', '');
        audio.addEventListener('error', function () { failed = true; onFail(); });
        audio.src = CONTENT.music.src;
      } catch (e) { failed = true; }
    }

    function onFail() {
      var btn = $('#soundBtn');
      if (btn) { btn.classList.remove('is-shown'); btn.hidden = true; }
    }

    function setLevel(v, seconds) {
      if (gain && ctx) {
        try {
          var now = ctx.currentTime;
          gain.gain.cancelScheduledValues(now);
          gain.gain.setValueAtTime(gain.gain.value, now);
          gain.gain.linearRampToValueAtTime(v, now + Math.max(0.01, seconds));
          return;
        } catch (e) { /* fall through to element volume */ }
      }
      if (!audio) return;
      clearInterval(fadeTimer);
      var from = audio.volume, steps = Math.max(1, Math.round(seconds * 20)), i = 0;
      fadeTimer = setInterval(function () {
        i++;
        try { audio.volume = Math.min(1, Math.max(0, from + (v - from) * (i / steps))); } catch (e) { /* ignore */ }
        if (i >= steps) clearInterval(fadeTimer);
      }, 50);
    }

    function play() {
      if (!audio || failed) return;
      try {
        if (ctx && ctx.state !== 'running' && ctx.resume) ctx.resume().catch(function () {});
        var p = audio.play();
        if (p && p.catch) p.catch(function () { /* blocked or interrupted: stay silent */ });
      } catch (e) { /* ignore */ }
    }

    // must be called synchronously inside the tap handler
    function start() {
      if (started || failed || !audio) return;
      started = true;
      wantPlaying = !muted;
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* not supported */ }
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          ctx = new AC();
          var source = ctx.createMediaElementSource(audio);
          gain = ctx.createGain();
          gain.gain.value = 0;
          source.connect(gain);
          gain.connect(ctx.destination);
        } else {
          audio.volume = 0;
        }
      } catch (e) {
        ctx = null; gain = null;
        try { audio.volume = 0; } catch (e2) { /* ignore */ }
      }
      if (!muted) {
        play();
        setLevel(target, CONTENT.music.fadeInSeconds);
      }
    }

    function setMuted(m) {
      muted = m;
      wantPlaying = !m;
      try { sessionStorage.setItem('tsd-muted', m ? '1' : '0'); } catch (e) { /* ignore */ }
      if (!started || failed) return;
      if (m) {
        setLevel(0, 0.35);
        setTimeout(function () { if (muted && audio) audio.pause(); }, 380);
      } else {
        play();
        setLevel(target, 0.8);
      }
    }

    // pause in the background, resume when the tab comes back
    doc.addEventListener('visibilitychange', function () {
      if (!started || failed || !audio) return;
      if (doc.hidden) {
        audio.pause();
        if (ctx && ctx.suspend) ctx.suspend().catch(function () {});
      } else if (wantPlaying) {
        play();
      }
    });
    // iOS sometimes refuses to resume without a gesture: retry on the next tap
    doc.addEventListener('pointerdown', function () {
      if (started && wantPlaying && audio && (audio.paused || (ctx && ctx.state !== 'running'))) play();
    }, { passive: true });

    return {
      init: init,
      start: start,
      setMuted: setMuted,
      isMuted: function () { return muted; },
      hasFailed: function () { return failed; }
    };
  })();

  /* =====================================================================
     CONFETTI (light DOM burst: transform/opacity only)
     ===================================================================== */
  function confettiBurst(x, y) {
    if (reduceMotion) return;
    var layer = $('#confetti');
    if (!layer || !layer.animate) return;
    // blue theme (from the CSS palette) with white, silver and a little gold
    var cs = getComputedStyle(doc.documentElement);
    var css = function (v, fb) { return (cs.getPropertyValue(v) || '').trim() || fb; };
    var colors = [css('--accent', '#1F4FD1'), css('--accent-glow', '#7FB2FF'), '#ffffff',
      css('--accent', '#1F4FD1'), css('--silver', '#c3cbd8'), css('--accent-deep', '#0B2A72'),
      '#ffffff', css('--accent-glow', '#7FB2FF'), css('--gold', '#d1a01f')];
    var count = window.innerWidth < 500 ? 46 : 64;
    var frag = doc.createDocumentFragment();
    for (var i = 0; i < count; i++) {
      var p = doc.createElement('i');
      var w = 6 + Math.random() * 7, h = w * (0.4 + Math.random() * 0.8);
      p.style.width = w + 'px';
      p.style.height = h + 'px';
      p.style.background = colors[i % colors.length];
      if (colors[i % colors.length] === '#ffffff') p.style.boxShadow = '0 0 0 1px rgba(31,79,209,.25)';
      frag.appendChild(p);
      var angle = (-90 + (Math.random() - 0.5) * 150) * Math.PI / 180;
      var dist = 90 + Math.random() * Math.min(260, window.innerWidth * 0.55);
      var dx = Math.cos(angle) * dist, dy = Math.sin(angle) * dist;
      var fall = 160 + Math.random() * 220;
      var rot = (Math.random() - 0.5) * 900;
      var dur = 1500 + Math.random() * 900;
      p.animate([
        { transform: 'translate(' + x + 'px,' + y + 'px) rotate(0deg) scale(.6)', opacity: 1 },
        { transform: 'translate(' + (x + dx) + 'px,' + (y + dy) + 'px) rotate(' + rot * 0.5 + 'deg) scale(1)', opacity: 1, offset: 0.35 },
        { transform: 'translate(' + (x + dx * 1.25) + 'px,' + (y + dy + fall) + 'px) rotate(' + rot + 'deg) scale(.9)', opacity: 0 }
      ], { duration: dur, easing: 'cubic-bezier(.15,.7,.35,1)', fill: 'forwards' })
        .onfinish = (function (el) { return function () { el.remove(); }; })(p);
    }
    layer.appendChild(frag);
  }

  /* =====================================================================
     OPENING SEQUENCE
     ===================================================================== */
  var opened = false;

  function openInvitation() {
    if (opened) return;
    opened = true;
    Music.start(); // same tap → allowed to play

    var cover = $('#cover');
    cover.classList.add('is-opening');
    $('#openBtn').setAttribute('aria-expanded', 'true');

    if (reduceMotion || !Element.prototype.animate) {
      wait(250).then(showScene);
      return;
    }

    var body = $('.envelope__body');
    var flap = $('.envelope__flap');
    var card = $('.envelope__card');
    var crack = $('.seal-crack path');
    var shadeFront = $('.flap-shade--front');
    var shadeBack = $('.flap-shade--back');
    var env = $('#openBtn');
    var persp = 'perspective(' + Math.round(env.offsetWidth * 2.6) + 'px) ';

    /* One timeline (ms from the tap). Every step is a WAAPI animation with a
       delay on the same document timeline, so they stay in sync even when
       frames are dropped; nothing is chained with setTimeout. */
    var T = {
      crack: 110,    // seal crack starts drawing
      flip: 420,     // flap starts lifting
      half1: 420,    // 0 → 90deg (edge-on)
      half2: 480,    // 90 → 180deg, incl. a small paper settle at the end
      card: 940,     // card starts sliding (flap ≈ 120deg)
      confetti: 1200,
      scene: 2450    // hand over to the opened scene
    };
    var mid = T.flip + T.half1;
    var finished = function (a) {
      return a.finished || new Promise(function (res) { a.onfinish = res; });
    };
    var at = function (ms) { // timeline marker (no visual effect)
      return finished(env.animate([{ opacity: 1 }, { opacity: 1 }], { delay: ms, duration: 1 }));
    };

    env.classList.add('is-animating'); // will-change on flap + card, only while opening

    // 1. press + crack the seal
    body.animate([{ transform: 'scale(1)' }, { transform: 'scale(.975)' }, { transform: 'scale(1)' }],
      { duration: 340, easing: 'ease-out' });
    var len = 400;
    try { len = crack.getTotalLength(); } catch (e) { /* ignore */ }
    crack.style.strokeDasharray = len;
    crack.animate([{ strokeDashoffset: len, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }],
      { delay: T.crack, duration: 240, easing: 'ease-in', fill: 'forwards' });
    crack.animate([{ opacity: 1 }, { opacity: 0 }],
      { delay: T.flip, duration: 200, fill: 'forwards' });

    // 2. flap: two halves on the same element (perspective stays inside the flap's own transform)
    var flip1 = flap.animate([
      { transform: persp + 'rotateX(0deg)' },
      { transform: persp + 'rotateX(90deg)' }
    ], { delay: T.flip, duration: T.half1, easing: 'cubic-bezier(.45,0,.75,.4)', fill: 'forwards' });
    flap.animate([
      { transform: persp + 'rotateX(90deg)', easing: 'cubic-bezier(.25,.6,.35,1)' },
      { transform: persp + 'rotateX(180deg)', offset: 0.7, easing: 'ease-in-out' },
      { transform: persp + 'rotateX(176deg)', offset: 0.85, easing: 'ease-in-out' },
      { transform: persp + 'rotateX(180deg)' }
    ], { delay: mid, duration: T.half2, fill: 'forwards' });
    // shading: front darkens towards edge-on, back lightens as it comes down
    shadeFront.animate([{ opacity: 0 }, { opacity: 0.35 }],
      { delay: T.flip, duration: T.half1, easing: 'cubic-bezier(.45,0,.75,.4)', fill: 'forwards' });
    shadeBack.animate([{ opacity: 0.35 }, { opacity: 0 }],
      { delay: mid, duration: T.half2 * 0.7, easing: 'cubic-bezier(.25,.6,.35,1)', fill: 'both' });
    // edge-on (invisible) → tuck the flap behind the card exactly here
    finished(flip1).then(function () { flap.style.zIndex = '1'; });

    // 3. card slides out (overlaps the end of the flip), slight overshoot, bottom stays in the pocket
    var slide = card.animate([
      { transform: 'translateY(0)', easing: 'cubic-bezier(.2,.75,.25,1)' },
      { transform: 'translateY(-52%)', offset: 0.8, easing: 'ease-in-out' },
      { transform: 'translateY(-50%)' }
    ], { delay: T.card, duration: 1050, fill: 'forwards' });

    // 4. confetti, then the opened scene
    at(T.confetti).then(function () {
      var r = env.getBoundingClientRect();
      confettiBurst(r.left + r.width / 2, r.top + r.height * 0.05);
    });
    finished(slide).then(function () { env.classList.remove('is-animating'); });
    at(T.scene).then(showScene);
  }

  function showScene() {
    var cover = $('#cover');
    var scene = $('#scene');
    var program = $('#program');

    window.scrollTo(0, 0);
    cover.classList.add('is-overlay');           // keep the cover on top while the scene appears under it
    scene.hidden = false;
    if (program) program.hidden = false;
    doc.body.classList.remove('is-locked');

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        scene.classList.add('is-in');
        cover.classList.add('is-leaving');
        showSoundButton();
      });
    });

    setTimeout(function () {
      cover.hidden = true;
      var h = $('#sceneHeading');
      if (h) { try { h.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
    }, reduceMotion ? 450 : 900);
  }

  /* =====================================================================
     SOUND BUTTON
     ===================================================================== */
  function showSoundButton() {
    var btn = $('#soundBtn');
    if (!btn || Music.hasFailed()) return;
    syncSoundButton();
    btn.hidden = false;
    requestAnimationFrame(function () { btn.classList.add('is-shown'); });
  }
  function syncSoundButton() {
    var btn = $('#soundBtn');
    var m = Music.isMuted();
    btn.setAttribute('aria-pressed', m ? 'true' : 'false');
    btn.setAttribute('aria-label', m ? 'Play music' : 'Mute music');
  }

  /* The second cover line (e.g. "to be part of our Judges!") shrinks a little
     if it is wider than ~56% of the envelope, so it stays clear of the disco
     ball and the seal. Short lines are left exactly as designed. */
  function fitCoverScript() {
    var sub = $('.envelope__script-sub');
    var env = $('#openBtn');
    if (!sub || !env || !sub.textContent) return;
    sub.style.fontSize = '';
    var probe = doc.createElement('span');
    probe.textContent = sub.textContent;
    probe.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;left:0;top:0';
    sub.appendChild(probe);
    var w = probe.offsetWidth, max = env.offsetWidth * 0.56;
    sub.removeChild(probe);
    if (w > max) {
      var u = env.offsetWidth / 82;                                    // 1 stage unit (envelope is 82u wide)
      var fs = parseFloat(getComputedStyle(sub).fontSize) / u * (max / w);
      sub.style.fontSize = 'calc(' + fs.toFixed(3) + ' * var(--u))';
    }
  }

  /* =====================================================================
     INIT
     ===================================================================== */
  // browser theme colour follows the --backdrop palette variable
  function syncThemeColor() {
    try {
      var c = getComputedStyle(doc.documentElement).getPropertyValue('--backdrop').trim();
      var m = doc.querySelector('meta[name="theme-color"]');
      if (c && m) m.setAttribute('content', c);
    } catch (e) { /* ignore */ }
  }

  function init() {
    fillCopy();
    syncThemeColor();
    Music.init();

    var cover = $('#cover');
    var btn = $('#openBtn');
    btn.setAttribute('aria-expanded', 'false');
    // the whole cover is tappable; the envelope is the keyboard-focusable control
    cover.addEventListener('click', openInvitation);

    $('#soundBtn').addEventListener('click', function () {
      Music.setMuted(!Music.isMuted());
      syncSoundButton();
    });

    $('#detailsBtn').addEventListener('click', function (e) {
      var target = $('#program');
      if (!target) return;
      e.preventDefault();
      this.classList.add('was-used'); // stops the "tap me" hint
      target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      var title = $('#programTitle');
      if (title) {
        setTimeout(function () { try { title.focus({ preventScroll: true }); } catch (e2) { /* ignore */ } }, reduceMotion ? 0 : 900);
      }
    });

    // start the entrance once fonts are ready (or after a short timeout)
    var go = function () { fitCoverScript(); doc.documentElement.classList.add('is-ready'); };
    var fontsReady = doc.fonts && doc.fonts.ready ? doc.fonts.ready : Promise.resolve();
    Promise.race([fontsReady, wait(1200)]).then(go, go);
  }

  // small shared hooks for part 3 (program)
  window.TSD = { confettiBurst: confettiBurst, reduceMotion: reduceMotion };

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();
})();


/* ---------- 3. program: lights timeline, attire, calendar ---------- */
(function () {
  'use strict';

  /* Program data, attire and section text come from the content file. */
  var P = (window.INVITE && window.INVITE.program) || {};
  var SHOW_ITEM_TIMES = P.showItemTimes !== false;
  var SHOW_PROGRAM_TIMES = !!P.showProgramTimes;
  var KA_VOICE = P.kaVoice || '';
  var PARTS = P.parts || {};
  var PLAYFUL_SEGMENTS = P.playfulSegments || [];
  var ATTIRE = P.attire || null;
  var PROGRAM_COPY = P.copy || {};
  var PROGRAM = programItems(P);

  /* programMode: "full" (default) shows every card.
     TODO "judgesOnly": show only the Ka-Voice segment plus the Opening,
     Messages and Finale cards. Not implemented yet; falls back to "full". */
  function programItems(cfg) {
    var all = cfg.items || [];
    var mode = cfg.programMode || 'full';
    if (mode !== 'full' && window.console) console.warn('programMode "' + mode + '" is not implemented yet; showing the full program.');
    return all;
  }

  var doc = document;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // intrinsic sizes of the decorative webp files (for width/height attributes)
  var SIZES = {
    'black-bow': [207, 190], 'holly': [216, 184], 'red-ornament': [184, 311], 'gold-ribbon': [224, 175],
    'candle': [242, 386], 'gift-red': [204, 223], 'gift-black': [304, 310], 'gift-cream': [194, 212],
    'champagne-glasses': [322, 290], 'christmas-tree': [520, 777], 'bottle': [142, 497],
    'disco-ball': [245, 291], 'gold-squiggle': [446, 46]
  };
  // card-corner and wide-screen margin decorations (rotated, never the same twice in a row)
  var CORNER_DECOS = ['holly', 'gold-ribbon', 'red-ornament', 'black-bow'];
  var MARGIN_DECOS = ['champagne-glasses', 'gift-cream', 'bottle', 'gift-black', 'christmas-tree', 'candle', 'holly'];

  var lastDeco = '';
  function pick(list, i) {
    for (var k = 0; k < list.length; k++) {
      var n = list[(i + k) % list.length];
      if (n !== lastDeco) { lastDeco = n; return n; }
    }
    return list[i % list.length];
  }
  function deco(name, cls) {
    var im = doc.createElement('img');
    im.loading = 'lazy';
    im.decoding = 'async';
    im.alt = '';
    im.className = cls;
    var s = SIZES[name] || [200, 200];
    im.width = s[0];
    im.height = s[1];
    im.src = '/assets/' + name + '.webp';
    lastDeco = name;
    return im;
  }
  function el(tag, cls, text) {
    var e = doc.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  var TICKET_SVG =
    '<svg class="p-ticket" viewBox="0 0 28 20" aria-hidden="true">' +
    '<path class="p-ticket__body" d="M3 2h22a1.5 1.5 0 0 1 1.5 1.5v3.6a2.9 2.9 0 0 0 0 5.8v3.6A1.5 1.5 0 0 1 25 18H3a1.5 1.5 0 0 1-1.5-1.5v-3.6a2.9 2.9 0 0 0 0-5.8V3.5A1.5 1.5 0 0 1 3 2Z"/>' +
    '<path class="p-ticket__cut" d="M19 4.5v11"/>' +
    '<rect class="p-ticket__gift" x="7.5" y="8.6" width="7" height="5.6" rx=".5"/>' +
    '<path class="p-ticket__ribbon" d="M11 8.6v5.6M7.5 10.6h7"/>' +
    '<path class="p-ticket__bow" d="M11 8.4c-1.6-2.2-3.6-1-2.4.1.6.5 1.6.3 2.4-.1Zm0 0c1.6-2.2 3.6-1 2.4.1-.6.5-1.6.3-2.4-.1Z"/>' +
    '</svg>';

  /* ---------------------------------------------------------------- render */
  function hasTime(item) {
    if (!SHOW_ITEM_TIMES) return false;
    if (item.part === 'program' && !SHOW_PROGRAM_TIMES) return false;
    return item.time != null && String(item.time).trim() !== '';
  }

  function people(list) {
    var ul = el('ul', 'p-people' + (list.length > 1 ? ' p-people--many' : ''));
    list.forEach(function (p) {
      var li = el('li', 'p-person');
      li.appendChild(el('span', 'p-person__name', p.name));
      if (p.role && String(p.role).trim()) li.appendChild(el('span', 'p-person__role', p.role));
      ul.appendChild(li);
    });
    return ul;
  }

  // squiggle flourish in the accent colour (the gold PNG is only used as a shape mask)
  function squiggle(cls) {
    var sq = el('span', cls + ' squiggle');
    sq.setAttribute('aria-hidden', 'true');
    return sq;
  }

  // bold every occurrence of KA_VOICE anywhere inside root
  function emphasizeKaVoice(root) {
    if (!KA_VOICE || !root || !doc.createTreeWalker) return;
    var walker = doc.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var hits = [], n;
    while ((n = walker.nextNode())) {
      if (n.nodeValue.indexOf(KA_VOICE) === -1) continue;
      var p = n.parentNode;
      if (!p || (p.closest && p.closest('.ka-voice, script, style, title, svg'))) continue;
      hits.push(n);
    }
    hits.forEach(function (node) {
      var parts = node.nodeValue.split(KA_VOICE);
      var frag = doc.createDocumentFragment();
      parts.forEach(function (txt, i) {
        if (txt) frag.appendChild(doc.createTextNode(txt));
        if (i < parts.length - 1) frag.appendChild(el('strong', 'ka-voice', KA_VOICE));
      });
      node.parentNode.replaceChild(frag, node);
    });
  }

  function header(part, key, gi) {
    var head = el('header', 'act__head act__head--' + (part.style || 'main') + (gi % 2 ? ' act__head--flip' : ''));
    if (part.style === 'quiet') {
      var dot = el('span', 'act__dot');
      dot.setAttribute('aria-hidden', 'true');
      head.appendChild(dot);
    } else if (part.marker) {
      head.appendChild(deco(part.marker, 'act__marker act__marker--' + part.marker));
    }
    var text = el('div', 'act__text');
    var h = el('h3', 'act__title', part.title || key);
    h.id = 'part-title-' + gi;
    text.appendChild(h);
    if (part.style !== 'quiet') text.appendChild(squiggle('act__squiggle'));
    if (part.note) text.appendChild(el('p', 'act__badge', part.note));
    head.appendChild(text);
    if (part.deco) head.appendChild(deco(part.deco, 'act__deco act__deco--' + part.deco));
    return head;
  }

  function subItems(items) {
    var long = items.length > 3 || items.some(function (t) { return String(t).length > 26; });
    var ul = el('ul', long ? 'p-sublist' : 'p-chips');
    items.forEach(function (t) { ul.appendChild(el('li', null, t)); });
    return ul;
  }

  function render() {
    var timeline = $('#programTimeline');
    if (!timeline) return;

    // group consecutive cards by part, keeping order
    var groups = [];
    PROGRAM.forEach(function (item, idx) {
      var g = groups[groups.length - 1];
      if (!g || g.part !== item.part) { g = { part: item.part, items: [] }; groups.push(g); }
      g.items.push({ data: item, index: idx });
    });

    var side = 0;           // alternates left/right on wide screens
    var cardCount = 0;
    var frag = doc.createDocumentFragment();

    groups.forEach(function (g, gi) {
      var part = PARTS[g.part] || { title: g.part, style: 'main' };
      var section = el('section', 'act act--' + (part.style || 'main'));
      section.setAttribute('aria-labelledby', 'part-title-' + gi);
      section.appendChild(header(part, g.part, gi));

      var list = el('ol', 'act__list');
      g.items.forEach(function (entry) {
        var item = entry.data;
        var isFinale = entry.index === PROGRAM.length - 1;
        var isRaffle = /raffle/i.test(item.title + ' ' + (item.segment || ''));
        var isQuiet = part.style === 'quiet';
        var hasItems = item.items && item.items.length;
        var nPeople = item.people ? item.people.length : 0;
        var hasSections = item.sections && item.sections.length;
        var isPlayful = PLAYFUL_SEGMENTS.indexOf(item.segment) !== -1;
        var li = el('li', 'p-item ' + (side % 2 ? 'p-item--right' : 'p-item--left') +
          (isRaffle ? ' p-item--raffle' : '') + (isFinale ? ' p-item--finale' : '') +
          (isQuiet && !isPlayful ? ' p-item--quiet' : '') + (isPlayful ? ' p-item--playful' : ''));
        side++;

        var bulb = el('span', 'p-bulb');
        bulb.setAttribute('aria-hidden', 'true');
        bulb.appendChild(el('i', 'p-bulb__glass'));
        li.appendChild(bulb);

        var card = el('div', 'p-card');
        // a small corner decoration on every other regular card (not on long lists)
        if (isPlayful) {
          card.classList.add('p-card--deco', 'p-card--playful');
          card.appendChild(deco('red-ornament', 'p-card__corner p-card__corner--ornament'));
        } else if (!isFinale && !isRaffle && !isQuiet && !hasSections && !(hasItems && item.items.length > 3) && nPeople < 3 && cardCount % 2 === 1) {
          card.classList.add('p-card--deco');
          card.appendChild(deco(pick(CORNER_DECOS, cardCount), 'p-card__corner'));
        }
        if (hasTime(item)) card.appendChild(el('span', 'p-time', item.time));
        if (item.badge) card.appendChild(el('span', 'p-badge', item.badge));
        var title = el('p', 'p-title');
        if (isRaffle) title.insertAdjacentHTML('afterbegin', TICKET_SVG);
        title.appendChild(doc.createTextNode(item.title));
        card.appendChild(title);
        if (item.segment) card.appendChild(el('p', 'p-segment', item.segment));
        if (nPeople) {
          // extra items on a people card join the list, styled like the names
          var rows = item.people.concat(hasItems ? item.items.map(function (t) { return { name: t, role: '' }; }) : []);
          card.appendChild(people(rows));
        } else if (hasItems) {
          card.appendChild(subItems(item.items));
        }
        if (hasSections) {
          item.sections.forEach(function (sec) {
            var box = el('div', 'p-section');
            if (sec.label) box.appendChild(el('p', 'p-section__label', sec.label));
            if (sec.people && sec.people.length) box.appendChild(people(sec.people));
            card.appendChild(box);
          });
        }
        if (item.note) card.appendChild(el('p', 'p-note', item.note));
        if (isFinale) {
          card.appendChild(deco('disco-ball', 'p-card__disco'));
          var sp = el('span', 'p-card__sparkles');
          sp.setAttribute('aria-hidden', 'true');
          sp.innerHTML = '<i></i><i></i><i></i>';
          card.appendChild(sp);
        }
        li.appendChild(card);

        // wide screens: a decoration in the empty half of every other row
        if (!isFinale && cardCount % 2 === 0) {
          li.appendChild(deco(pick(MARGIN_DECOS, cardCount), 'p-margin'));
        }
        cardCount++;
        list.appendChild(li);
      });
      section.appendChild(list);
      frag.appendChild(section);
    });

    timeline.appendChild(frag);
  }

  /* ------------------------------------------------------------ attire */
  // one short-sleeve polo, filled with var(--c); shading uses black/white overlays (no ids needed)
  var SHIRT_BODY = 'M45 14 L25 20 Q14 24 5 36 L15 52 L29 45 L29 112 Q60 117 91 112 L91 45 L105 52 L115 36 Q106 24 95 20 L75 14 Q60 22 45 14 Z';
  var COLLAR_L = 'M45 14 Q52 20 60 24 L52 34 L41 19 Z';
  var COLLAR_R = 'M75 14 Q68 20 60 24 L68 34 L79 19 Z';
  function shirtSVG(label) {
    return '<svg class="attire__shirt" viewBox="0 0 120 120" role="img" aria-label="' + label.replace(/"/g, '&quot;') + ' shirt">' +
      '<path d="' + SHIRT_BODY + '" fill="none" stroke="rgba(6,14,40,.55)" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="' + SHIRT_BODY + '" style="fill:var(--c)"/>' +
      // shoulder highlights
      '<path d="M27 21 Q40 17 46 18 Q44 25 30 29 Z M93 21 Q80 17 74 18 Q76 25 90 29 Z" fill="#fff" opacity=".2"/>' +
      // side + sleeve + hem folds
      '<path d="M29 48 Q37 78 31 112 L29 112 Z M91 48 Q83 78 89 112 L91 112 Z M15 52 L29 45 L29 51 L18 56 Z M105 52 L91 45 L91 51 L102 56 Z M29 104 Q60 109 91 104 L91 112 Q60 117 29 112 Z" fill="#000" opacity=".2"/>' +
      '<path d="M44 66 Q48 86 44 104 M77 62 Q73 82 78 100" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" opacity=".13"/>' +
      // placket + buttons
      '<path d="M57 24 L63 24 L63 52 L57 52 Z" fill="#000" opacity=".14"/>' +
      '<circle cx="60" cy="32" r="1.7" fill="#fff" opacity=".8"/><circle cx="60" cy="41" r="1.7" fill="#fff" opacity=".8"/><circle cx="60" cy="50" r="1.7" fill="#fff" opacity=".8"/>' +
      // collar
      '<path d="' + COLLAR_L + ' ' + COLLAR_R + '" style="fill:var(--c)" stroke="rgba(6,14,40,.45)" stroke-width="1.2" stroke-linejoin="round"/>' +
      '<path d="' + COLLAR_L + ' ' + COLLAR_R + '" fill="#fff" opacity=".16"/>' +
      // light outline on top (keeps the darkest blue visible on a dark backdrop)
      '<path d="' + SHIRT_BODY + '" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="1.1" stroke-linejoin="round"/>' +
      // clothespin
      '<g class="attire__pin"><rect x="55.5" y="1" width="9" height="17" rx="2" fill="#e8ecf3" stroke="#6d7891" stroke-width="1"/>' +
      '<path d="M60 2.5 L60 16.5" stroke="#9aa4b8" stroke-width="1"/><circle cx="60" cy="8" r="1.4" fill="#9aa4b8"/></g>' +
      '</svg>';
  }

  function renderAttire() {
    var box = $('#attire');
    if (!box || !ATTIRE || !ATTIRE.swatches) return;

    var head = el('header', 'attire__head');
    head.appendChild(deco('holly', 'attire__holly'));
    var h = el('h3', 'attire__title', ATTIRE.title);
    h.id = 'attireTitle';
    head.appendChild(h);
    head.appendChild(squiggle('attire__squiggle'));
    head.appendChild(el('p', 'attire__line', ATTIRE.line));
    box.appendChild(head);
    if (ATTIRE.examplesLabel) box.appendChild(el('p', 'attire__examples', ATTIRE.examplesLabel));

    var list = el('ul', 'attire__shirts');
    ATTIRE.swatches.forEach(function (sw, i) {
      var li = el('li', 'attire__item');
      li.style.setProperty('--c', sw.color);   // colour is used for drawing only, never shown as text
      li.style.setProperty('--i', i);
      // its own short drooping section of wire, with two tiny bulbs
      var seg = el('span', 'attire__seg');
      seg.setAttribute('aria-hidden', 'true');
      seg.innerHTML = '<svg class="attire__wire" viewBox="0 0 100 24" preserveAspectRatio="none"><path d="M0 6 Q50 18 100 6"/></svg>' +
        '<i class="attire__mini attire__mini--l"></i><i class="attire__mini attire__mini--r"></i>';
      li.appendChild(seg);
      var hang = el('span', 'attire__hang');
      hang.innerHTML = shirtSVG(sw.label);
      li.appendChild(hang);
      li.appendChild(el('span', 'attire__name', sw.label));
      list.appendChild(li);
    });
    box.appendChild(list);
  }

  function fillCopy() {
    doc.querySelectorAll('[data-program-copy]').forEach(function (e) {
      var v = PROGRAM_COPY[e.getAttribute('data-program-copy')];
      if (typeof v === 'string') e.textContent = v;
    });
  }

  /* ---------------------------------------------------------- light-up */
  function lightUp(li) {
    li.classList.add('is-lit');
    if (li.classList.contains('p-item--finale') && !reduceMotion && window.TSD && window.TSD.confettiBurst) {
      setTimeout(function () {
        var r = li.querySelector('.p-card').getBoundingClientRect();
        if (r.bottom > 0 && r.top < window.innerHeight) window.TSD.confettiBurst(r.left + r.width / 2, r.top + r.height * 0.3);
      }, 420);
    }
  }

  function observe() {
    var items = doc.querySelectorAll('.p-item, .act__head, .attire');
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (i) { i.classList.add('is-lit', 'is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var t = en.target;
        if (t.classList.contains('p-item')) lightUp(t); else t.classList.add('is-in');
        io.unobserve(t); // once lit, stays lit
      });
    }, { rootMargin: '0px 0px -18% 0px', threshold: 0.01 });
    items.forEach(function (i) { io.observe(i); });
  }

  /* ------------------------------------------- snow + wire progress + back */
  function makeSnow() {
    var box = $('.program__snow');
    if (!box || reduceMotion) return;
    var n = window.innerWidth < 600 ? 14 : 22;
    var html = '';
    for (var i = 0; i < n; i++) {
      var left = (Math.random() * 100).toFixed(1);
      var size = (3 + Math.random() * 4).toFixed(1);
      var dur = (9 + Math.random() * 9).toFixed(1);
      var delay = (-Math.random() * 18).toFixed(1);
      var drift = ((Math.random() - 0.5) * 60).toFixed(0);
      var round = Math.random() < 0.55;
      // mostly blue / white / silver, a little gold
      var r = Math.random();
      var tone = r < 0.15 ? '' : r < 0.45 ? 'sn-glow' : r < 0.75 ? 'sn-white' : r < 0.92 ? 'sn-silver' : 'sn-gold';
      html += '<i class="' + tone + '" style="left:' + left + '%;width:' + size + 'px;height:' + (round ? size : (size * 0.55).toFixed(1)) +
        'px;animation-duration:' + dur + 's;animation-delay:' + delay + 's;--drift:' + drift + 'px;' +
        (round ? 'border-radius:50%;' : '') + '"></i>';
    }
    box.innerHTML = html;
  }

  function scrollEffects() {
    var program = $('#program');
    var timeline = $('#programTimeline');
    var fill = $('.timeline__fill');
    var backFloat = $('#backFloat');
    var ticking = false;
    var active = false;

    function update() {
      ticking = false;
      if (program.hidden) return;
      var vh = window.innerHeight;
      var pr = program.getBoundingClientRect();
      var nowActive = pr.top < vh && pr.bottom > 0;
      if (nowActive !== active) {
        active = nowActive;
        program.classList.toggle('is-active', active);
      }
      if (fill && active) {
        var tr = timeline.getBoundingClientRect();
        var p = (vh * 0.72 - tr.top) / tr.height;
        p = Math.max(0, Math.min(1, p));
        fill.style.transform = 'scaleY(' + p.toFixed(4) + ')';
      }
      if (backFloat) {
        var show = pr.top < -vh * 0.4 && pr.bottom > vh * 0.5;
        if (show && backFloat.hidden) {
          backFloat.hidden = false;
          requestAnimationFrame(function () { backFloat.classList.add('is-shown'); });
        } else if (!show && backFloat.classList.contains('is-shown')) {
          backFloat.classList.remove('is-shown');
        }
      }
    }
    function onScroll() {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
  }

  function backButtons() {
    doc.querySelectorAll('.js-back').forEach(function (b) {
      b.addEventListener('click', function () {
        var scene = $('#scene');
        if (scene && !scene.hidden) scene.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        else window.scrollTo(0, 0);
        var h = $('#sceneHeading');
        if (h) setTimeout(function () { try { h.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }, reduceMotion ? 0 : 900);
      });
    });
  }

  /* --------------------------------------------------- Add to Calendar */
  function icsTime(date, time) {               // '2026-12-18' + '6:00 PM' -> 20261218T180000
    var m = /^(\d{1,2}):(\d{2})\s*([AP]M)$/i.exec(String(time).trim());
    var h = m ? (+m[1] % 12) + (/p/i.test(m[3]) ? 12 : 0) : 0;
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };
    return String(date).replace(/-/g, '') + 'T' + pad(h) + (m ? m[2] : '00') + '00';
  }
  function icsText(s) {
    return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
  }
  function icsFold(line) {                     // RFC 5545: lines of at most 75 octets
    var out = [], cur = '', curLen = 0;
    Array.from(line).forEach(function (ch) {
      var add = unescape(encodeURIComponent(ch)).length;
      if (curLen + add > (out.length ? 74 : 75)) { out.push(cur); cur = ''; curLen = 0; }
      cur += ch; curLen += add;
    });
    out.push(cur);
    return out.join('\r\n ');
  }
  function buildICS(c) {
    var stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    var tz = c.timezone || 'Asia/Manila', off = c.utcOffset || '+0800';
    var lines = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//TSD//Christmas Party 2026 Invitation//EN',
      'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VTIMEZONE', 'TZID:' + tz, 'X-LIC-LOCATION:' + tz,
      'BEGIN:STANDARD', 'TZOFFSETFROM:' + off, 'TZOFFSETTO:' + off, 'TZNAME:PST', 'DTSTART:19700101T000000',
      'END:STANDARD', 'END:VTIMEZONE',
      'BEGIN:VEVENT', 'UID:' + (c.uid || 'tsd-christmas-party-2026@tsd-invite'), 'DTSTAMP:' + stamp,
      'DTSTART;TZID=' + tz + ':' + icsTime(c.date, c.start),
      'DTEND;TZID=' + tz + ':' + icsTime(c.date, c.end),
      'SUMMARY:' + icsText(c.title),
      'LOCATION:' + icsText(c.location),
      'DESCRIPTION:' + icsText(c.description + (c.url ? '\nMap: ' + c.url : ''))
    ];
    if (c.url) lines.push('URL:' + c.url);
    if (c.reminder) lines.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + icsText(c.reminder), 'TRIGGER:-P1D', 'END:VALARM');
    lines.push('END:VEVENT', 'END:VCALENDAR');
    return lines.map(icsFold).join('\r\n') + '\r\n';
  }
  function setupCalendar() {
    var btn = $('#calBtn');
    var cal = window.INVITE && window.INVITE.calendar;
    if (!btn || !cal) return;
    btn.addEventListener('click', function () {
      var ics = buildICS(cal);
      var name = cal.filename || 'invitation.ics';
      var dataUrl = 'data:text/calendar;charset=utf-8,' + encodeURIComponent(ics);
      var isIOS = /iP(hone|od|ad)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      if (isIOS) { window.location.href = dataUrl; return; }   // iOS opens it straight in Calendar
      try {
        var url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
        var a = doc.createElement('a');
        a.href = url; a.download = name;
        doc.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      } catch (e) { window.location.href = dataUrl; }
    });
  }

  function init() {
    fillCopy();
    setupCalendar();
    render();
    renderAttire();
    emphasizeKaVoice(doc.body);
    makeSnow();
    observe();
    scrollEffects();
    backButtons();
  }

  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init);
  else init();
})();
