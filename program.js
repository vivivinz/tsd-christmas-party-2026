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
