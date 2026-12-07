/* =====================================================================
   JUDGES INVITATION: CONTENT  (page: /judges/)
   Everything that is text, a time, program data, people or calendar
   details for the judges page lives here. Design and behaviour live in
   /shared (shared with the guest page). Started as a copy of
   /content/guest.js; the differences are marked "JUDGES:".

   "\n" forces a line break. "{callTime}" anywhere below is replaced with
   the callTime value, so the start time is set in exactly one place.
   (Link-preview / Open Graph tags must stay in the <head> of
   /judges/index.html: preview bots don't run JavaScript.)
   ===================================================================== */
(function () {
  var KA_VOICE = 'Ka-Voice';   // spelling of the special event; shown in bold everywhere

  window.INVITE = {
    id: 'judges',

    /* START TIME: used on the opened card, the "Program Proper" header and
       the calendar file. */
    callTime: '6:00 PM',

    /* ------------------------------------------------ invitation text */
    copy: {
      cover: {
        titleTop: 'TSD',
        titleMain: 'Christmas\nParty 2026',
        script: 'You’re Invited',
        scriptSub: 'to be part of our Judges!',   // JUDGES: second line of the cover script
        prompt: 'CLICK TO OPEN'
      },
      card: {
        theme: 'STRONGER: Wired for\nGreatness, Powered by Passion',
        venue: 'SLD Events Pavilion',
        address: 'Antipolo Del Norte, Lipa City',
        date: 'December 18, 2026',
        time: '{callTime} Onwards',
        mapUrl: 'https://maps.app.goo.gl/RPTJfF8uCEnWGuTv6?g_st=ic'
      },
      label: {
        line1: 'Christmas',
        script: 'Party',
        year: '2026'
      },
      button: {
        details: 'Tap to View Details'
      },
      details: {
        calendarButton: 'Add to Calendar'
      }
    },

    music: {
      src: '/assets/christmas.mp3',
      volume: 0.35,        // 0–1, target volume after the fade-in
      fadeInSeconds: 2.5
    },

    /* ------------------------------------------------ program section */
    program: {
      /* JUDGES: programMode
         "full"       (default) shows the same full program as the guests.
         "judgesOnly" TODO, not implemented yet (falls back to "full"): would
                      show only the Ka-Voice segment plus the Opening,
                      Messages and Finale cards. */
      programMode: 'full',

      /* SHOW_ITEM_TIMES:    false hides every time pill (Mass included).
         SHOW_PROGRAM_TIMES: false hides the pills on the Program Proper
                             cards only (the estimated times stay below). */
      showItemTimes: true,
      showProgramTimes: false,
      kaVoice: KA_VOICE,

      copy: {
        eyebrow: 'TSD Christmas Party 2026',
        title: 'The Program',
        lede: 'Follow the lights — here’s how the night unfolds.',
        closingLine: 'Wired for Greatness,\nPowered by Passion',
        backLabel: 'Back to invitation'
      },

      /* Headers. style "quiet" = calm header; "main" = prominent.
         marker = element hanging on the light wire, deco = beside the header. */
      parts: {
        before:  { title: 'Before the Program', style: 'quiet', deco: 'candle' },
        program: { title: 'Program Proper', note: '{callTime} Onwards', style: 'main',
                   marker: 'black-bow', deco: 'gift-red' }
      },

      /* Cards whose segment is listed here get the playful look. */
      playfulSegments: ['Games'],

      /* One entry per card, in order.
         part:     "before" or "program"
         time:     text in the time pill ("" hides it)
         title:    creative title (large serif)
         segment:  what it is (smaller line under the title)
         people:   optional [{ name, role }] (role '' = no role line)
         items:    optional sub-items (join the people list if both exist)
         sections: optional [{ label, people: [...] }]
         badge:    optional highlighted pill on the card
         note:     optional short line at the end of the card
         Titles/segments containing "Raffle" get a ticket icon; the LAST
         card is the finale (disco ball + confetti). */
      items: [
        { part: 'before', time: '4:00 – 5:00 PM', title: 'Blessed Connection',
          segment: 'Mass' },
        { part: 'before', time: '5:00 – 6:00 PM', title: 'Plug In & Play',
          segment: 'Games' },
        { part: 'program', time: '6:00 PM', title: 'Power On!',
          segment: 'Program Proper: 1st Band Set' },
        { part: 'program', time: '6:30 PM', title: 'Energizing the Night',
          segment: 'Opening Remarks',
          people: [ { name: 'Engr. Mayorico C. Lara', role: 'TSD Manager' } ] },
        { part: 'program', time: '6:40 PM', title: 'Empowering Messages',
          segment: 'Messages',
          people: [
            { name: 'Engr. Octavious M. Mendoza', role: 'Acting General Manager' },
            { name: 'Engr. Arvin G. Barbosa',     role: 'OIC - Office of the Assistant General Manager' },
            { name: 'Dir. Alma Macala Mendoza',   role: 'BATELEC II - Director, Lipa District' },
            { name: 'Board of Directors',         role: '' },
            { name: 'Sir Greggy Rizzi Marinay',   role: 'BEA President' }
          ],
          items: ['Inspirational messages from all TSD Engineers'] },
        { part: 'program', time: '7:20 PM', title: 'Re-energize & Refuel',
          segment: 'Dinner Time with 2nd Band Set' },
        { part: 'program', time: '8:00 PM', title: KA_VOICE + ' Looks Familiar',
          segment: KA_VOICE + ' Contest',
          badge: 'Your Segment',                                            // JUDGES
          note: 'Thank you for being part of ' + KA_VOICE + ' Looks Familiar as one of our judges.',  // JUDGES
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
      ],

      /* ATTIRE ("Wired in Blue"): only the labels are shown on the page;
         the colours are used to draw the shirts and are never displayed. */
      attire: {
        title: 'Wired in Blue',
        line: 'Attire: come dressed in shades of dark blue and blue.',
        examplesLabel: 'Examples:',
        swatches: [
          { label: 'Navy Blue',   color: '#0B2A72' },
          { label: 'Royal Blue',  color: '#1F4FD1' },
          { label: 'Cobalt Blue', color: '#3B78E7' },
          { label: 'Sky Blue',    color: '#7FB2FF' }
        ]
      }
    },

    /* ------------------------------------------------ Add to Calendar (.ics) */
    calendar: {
      title: 'TSD Christmas Party 2026 (Judges)',   // JUDGES
      date: '2026-12-18',          // YYYY-MM-DD
      start: '{callTime}',         // start time (the callTime above)
      end: '11:00 PM',             // assumed end time ("Onwards" on the invite)
      timezone: 'Asia/Manila',
      utcOffset: '+0800',
      location: 'SLD Events Pavilion, Antipolo Del Norte, Lipa City',
      description: 'STRONGER: Wired for Greatness, Powered by Passion\n{callTime} onwards',
      url: 'https://maps.app.goo.gl/RPTJfF8uCEnWGuTv6',
      reminder: 'TSD Christmas Party tomorrow',
      uid: 'tsd-christmas-party-2026-judges@tsd-invite',
      filename: 'TSD-Christmas-Party-2026-Judges.ics'
    }
  };
})();
