/* =====================================================================
   PROGRAM: "Wired for Greatness" lights timeline
   Self-contained: program.js + program.css + <section id="program">.
   ===================================================================== */

/* ---------------------------------------------------------------------
   SETTINGS
   SHOW_ITEM_TIMES:    false hides every time pill (Mass included).
   SHOW_PROGRAM_TIMES: false hides the pills on the Program Proper cards
                       only, so just the Mass time and the
                       "6:00 PM Onwards" header line show. The estimated
                       times stay in the data below, ready to switch on.
   KA_VOICE:           spelling of the special event name; every place it
                       appears on the site is shown in bold.
   --------------------------------------------------------------------- */
var SHOW_ITEM_TIMES = true;
var SHOW_PROGRAM_TIMES = false;
var KA_VOICE = 'Ka-Voice';

/* ---------------------------------------------------------------------
   EDIT THE PROGRAM HERE (one entry per card, in order)
   part:    "before" (Before the Program) or "program" (Program Proper)
   time:    text in the time pill ("" hides the pill for that card)
   title:   creative title (large serif)
   segment: what it is (smaller line under the title)
   people:  optional speakers, [{ name: '...', role: '...' }]
            (role '' = no role line)
   note:    optional closing line inside the card
   items:   optional sub-items, shown as a list (long) or chips (short);
            on a card that also has people they join the people list
   sections: optional mini-blocks, [{ label: '...', people: [...] }]
   Titles/segments containing "Raffle" get a gift-ticket icon; the LAST
   card is styled as the finale (disco ball + confetti).
   --------------------------------------------------------------------- */
var PROGRAM = [
  { part: 'before', time: '3:00 PM', title: 'Blessed Connection',
    segment: 'Mass' },
  { part: 'before', time: '4:00 PM', title: 'Plug In & Play',
    segment: 'Games' },
  { part: 'program', time: '6:00 PM', title: 'Power On!',
    segment: 'Program Proper: 1st Band Set' },
  { part: 'program', time: '6:30 PM', title: 'Energizing the Night',
    segment: 'Opening Remarks',
    people: [ { name: 'Engr. Mayorico C. Lara', role: 'TSD Manager' } ] },
  { part: 'program', time: '6:40 PM', title: 'Empowering Messages',
    segment: 'Messages',
    people: [
      { name: 'Engr. Octavious M. Mendoza', role: 'BATELEC II - General Manager' },
      { name: 'Dir. Alma Macala Mendoza',   role: 'BATELEC II - Director, Lipa District' },
      { name: 'Sir Greggy Rizzi Marinay',   role: 'BEA President' },
      { name: 'Engr. Arvin Barbosa',        role: 'BATELEC II - Assistant General Manager' },
      { name: 'Board of Directors',         role: '' }
    ],
    items: ['Inspirational messages from all TSD Engineers'] },
  { part: 'program', time: '7:20 PM', title: 'Re-energize & Refuel',
    segment: 'Dinner Time with 2nd Band Set' },
  { part: 'program', time: '8:00 PM', title: KA_VOICE + ' Looks Familiar',
    segment: KA_VOICE + ' Contest',
    sections: [
      { label: 'Presentation of Judges', people: [
        { name: 'Sir Ronnie Saludo',         role: 'Liaison Officer' },
        { name: 'Mr. Emerick Garilao',       role: 'Taysan Unit Head' },
        { name: 'Mrs. Larize Reyes - Malia', role: 'CAO Rosario Branch Office' }
      ] }
    ] },
  { part: 'program', time: '9:00 PM', title: 'Surprise Surge',
    segment: 'Surprise Intermission from the TSD Management Team' },
  { part: 'program', time: '9:30 PM', title: 'Stronger Awards',
    segment: 'Awarding and Teaser of the Substation Contest' },
  { part: 'program', time: '10:00 PM', title: 'Power Draw',
    segment: 'Raffle' },
  { part: 'program', time: '10:30 PM', title: 'Full Load Finale',
    segment: 'Finale Band Performance and Party' }
];

/* The two headers. style "quiet" = calm header (Mass); "main" = prominent.
   marker = element hanging on the light wire, deco = beside the header. */
var PARTS = {
  before:  { title: 'Before the Program', style: 'quiet', deco: 'candle' },
  program: { title: 'Program Proper', note: '6:00 PM Onwards', style: 'main',
             marker: 'black-bow', deco: 'gift-red' }
};

/* Cards whose segment is listed here get the playful look (Games). */
var PLAYFUL_SEGMENTS = ['Games'];

/* ATTIRE ("Wired in Blue"): shown after the timeline, before the closing.
   Edit the swatch labels / colours here. Only the labels are shown on the
   page; the colour codes are used for the bulbs and never displayed. */
var ATTIRE = {
  title: 'Wired in Blue',
  line: 'Attire: come dressed in shades of dark blue and blue.',
  examplesLabel: 'Examples:',
  swatches: [
    { label: 'Navy Blue',        color: '#0B2A72' },
    { label: 'Royal Blue',       color: '#1F4FD1' },
    { label: 'Cobalt Blue',      color: '#3B78E7' },
    { label: 'Sky Blue',         color: '#7FB2FF' }
  ]
};

/* Section text */
var PROGRAM_COPY = {
  eyebrow: 'TSD Christmas Party 2026',
  title: 'The Program',
  lede: 'Follow the lights — here’s how the night unfolds.',
  closingLine: 'Wired for Greatness,\nPowered by Passion',
  backLabel: 'Back to invitation'
};
/* ===================================================================== */


(function () {
  'use strict';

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
    im.src = 'assets/' + name + '.webp';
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
  function hexToRgb(h) {
    var m = /^#?([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(String(h).trim());
    return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [127, 178, 255];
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

    var string = el('div', 'attire__string');
    string.insertAdjacentHTML('beforeend',
      '<svg class="attire__wire" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M0 6 Q200 46 400 6"/></svg>');
    var list = el('ul', 'attire__swatches');
    var n = ATTIRE.swatches.length;
    ATTIRE.swatches.forEach(function (sw, i) {
      // where the drooping wire is above this bulb (quadratic curve, 40px tall)
      var t = (i + 0.5) / n;
      var y = 6 * (1 - t) * (1 - t) + 2 * 46 * t * (1 - t) + 6 * t * t;
      var rgb = hexToRgb(sw.color);
      var glow = 'rgba(' + rgb.map(function (c) { return Math.round(c + (255 - c) * 0.45); }).join(',') + ',.7)';
      var li = el('li', 'attire__swatch');
      li.style.setProperty('--c', sw.color);
      li.style.setProperty('--glow', glow);
      li.style.setProperty('--drop', y.toFixed(1) + 'px');
      li.style.setProperty('--i', i);
      var bulb = el('span', 'attire__bulb');
      bulb.setAttribute('aria-hidden', 'true');
      bulb.appendChild(el('i', 'attire__glass'));
      li.appendChild(bulb);
      li.appendChild(el('span', 'attire__name', sw.label));
      list.appendChild(li);
    });
    string.appendChild(list);
    box.appendChild(string);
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

  function init() {
    fillCopy();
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
