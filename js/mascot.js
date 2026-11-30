// Lumi le lion : mascotte VECTORIELLE découpée en parties animables (corps, tête, oreilles, paupières, bouche, deux pattes).
// Aucune photo : chaque partie est un élément SVG distinct, animé en CSS (transform / opacity uniquement, léger pour les téléphones modestes).
// États : repos, salut, parole, réflexion, encouragement, réussite, fête et pause.
// Animations coupées par « réduire les animations » (prefers-reduced-motion) et par le mode calme : la pose reste, l'image est statique.
// Ce module ne dépend d'aucun autre ; il est testable seul (voir tests/tests.js).
window.Mascot = (function () {
  const STATES = ['rest', 'wave', 'talk', 'think', 'happy', 'oops', 'cheer', 'pause'];
  const INK = '#522311', GOLD = '#ffc84a', MANE = '#a34c23', CREAM = '#fff0c8', EAR = '#e9a23a';

  let uidN = 0;
  function manePuffs(u) {
    let s = '';
    for (let i = 0; i < 14; i++) { const a = i * 2 * Math.PI / 14; s += `<circle cx="${(100 + 47 * Math.cos(a)).toFixed(1)}" cy="${(96 + 45 * Math.sin(a)).toFixed(1)}" r="17" fill="url(#${u}m)"/>`; }
    return s;
  }
  // Une patte dorée pivote autour de l'épaule.
  const arm = (side, u) => `<g class="l-arm l-arm-${side}"><rect x="-9" y="0" width="18" height="38" rx="9" fill="url(#${u}f)"/><rect x="-6" y="30" width="12" height="30" rx="6" fill="url(#${u}f)"/>
    <circle cx="0" cy="62" r="11" fill="url(#${u}f)" stroke="${INK}" stroke-width="2"/><ellipse cx="-3" cy="58" rx="3.5" ry="2.4" fill="#fff" opacity=".45"/><path d="M-4 66v-5M0 67v-6M4 66v-5" stroke="${EAR}" stroke-width="1.6" stroke-linecap="round"/></g>`;

  // uid : évite les doublons d'identifiants si plusieurs Lumi sont affichés ensemble
  function markup(state) {
    const st = STATES.includes(state) ? state : 'rest', u = 'lm' + (uidN++) + '-';
    return `<svg class="lumi" viewBox="0 15 200 258" role="img" aria-label="Lumi" data-state="${st}" data-speaking="0" xmlns="http://www.w3.org/2000/svg">
      <defs><radialGradient id="${u}f" cx=".38" cy=".3" r=".85"><stop offset="0" stop-color="#ffe9a0"/><stop offset=".55" stop-color="${GOLD}"/><stop offset="1" stop-color="#e29a2c"/></radialGradient>
        <radialGradient id="${u}m" cx=".35" cy=".3" r=".9"><stop offset="0" stop-color="#d98a3a"/><stop offset=".6" stop-color="${MANE}"/><stop offset="1" stop-color="#8f4a14"/></radialGradient>
        <linearGradient id="${u}shoe" x2="0" y2="1"><stop stop-color="#49b6ff"/><stop offset="1" stop-color="#1354aa"/></linearGradient>
        <radialGradient id="${u}eye" cx=".45" cy=".75" r=".7"><stop stop-color="#bb7439"/><stop offset="1" stop-color="#542a17"/></radialGradient>
      </defs>
      <ellipse cx="100" cy="265" rx="54" ry="6" fill="#000" opacity=".16"/>
      <g class="l-body">
        <path d="M132 218C164 237 187 213 176 179" stroke="#e29a2c" stroke-width="9" fill="none" stroke-linecap="round"/><path d="M175 186C157 185 156 164 174 159q10-4 14-14c11 19 3 35-13 41z" fill="url(#${u}m)"/>
        <path d="M76 224v24m48-24v24" stroke="url(#${u}f)" stroke-width="17" stroke-linecap="round"/>
        <path d="M86 244v13q0 5-6 5H55q-9 0-7-8 3-9 16-11l8-6q7 8 14 7zm28 0v13q0 5 6 5h25q9 0 7-8-3-9-16-11l-8-6q-7 8-14 7z" fill="url(#${u}shoe)" stroke="#214a7d" stroke-width="2"/>
        <path d="M51 256q11 3 32-1m34 0q21 4 32 1M62 247l8 2m68-2-8 2" stroke="#fff8ee" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <path d="M54 232C52 192 64 158 100 158S148 192 146 232z" fill="url(#${u}f)"/>
        <path d="M66 226C62 196 72 168 90 160L101 200 94 226z" fill="#ffcf3f" stroke="#d93a2b" stroke-width="3.5" stroke-linejoin="round"/><path d="M134 226C138 196 128 168 110 160L99 200 106 226z" fill="#ffcf3f" stroke="#d93a2b" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M72 200l9-14 9 14zM80 220l8-12 8 12z" fill="#2f7de1"/><path d="M84 186l8-13 8 13z" fill="#d93a2b"/><path d="M126 200l-9-14-9 14zM120 220l-8-12-8 12z" fill="#3fae49"/><path d="M116 186l-8-13-8 13z" fill="#2f7de1"/>
        <path d="M61 215q39 7 78 0l2 17q-13 7-36 3l-5-8-5 8q-23 4-36-3z" fill="#ffd23f" stroke="#d59121" stroke-width="2"/>
        <path d="M67 221q4 6 12 7m54-7q-4 6-12 7" stroke="#bf7819" stroke-width="2" fill="none" stroke-linecap="round"/>
        <g transform="translate(62 168)">${arm('l', u)}</g><g transform="translate(138 168)">${arm('r', u)}</g>
      </g>
      <g class="l-head">
        ${manePuffs(u)}
        <g class="l-ear l-ear-l"><circle cx="54" cy="64" r="17" fill="url(#${u}f)"/><circle cx="54" cy="64" r="10" fill="#df8876"/></g>
        <g class="l-ear l-ear-r"><circle cx="146" cy="64" r="17" fill="url(#${u}f)"/><circle cx="146" cy="64" r="10" fill="#df8876"/></g>
        <circle cx="100" cy="98" r="45" fill="url(#${u}f)"/><path d="M70 78Q78 62 100 62Q84 68 76 84z" fill="#fff" opacity=".28"/>
        <path d="M58 76q42-26 84 0l-4 9q-38-18-76 0z" fill="#b9281c" stroke="#ffcb45" stroke-width="2"/>
        <path d="M63 81l7-10 8 4zm15-6 7-10 9 7zm16-3 7-10 8 10zm15 0 8-7 8 11zm16 4 8-5 6 10z" fill="#ffcb45"/>
        <path d="M81 74l4-6 5 4zm16-3 4-6 5 6zm15 1 5-4 5 6z" fill="#349958"/><path d="M88 65l9-1-4 6zm33 3 10 4-5 3z" fill="#236aca"/>
        <ellipse cx="100" cy="118" rx="22" ry="16" fill="${CREAM}"/><ellipse cx="94" cy="111" rx="9" ry="4" fill="#fff" opacity=".4"/><path d="M93 106h14l-7 8z" fill="${INK}"/><ellipse cx="98" cy="108" rx="2.6" ry="1.2" fill="#fff" opacity=".55"/>
        <g class="l-brows"><path class="l-brow l-brow-l" d="M72 84q9-5 17 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/><path class="l-brow l-brow-r" d="M111 84q9-5 17 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/></g>
        <g class="l-eyes">
          <ellipse cx="80" cy="98" rx="11" ry="12" fill="#fff8e7" stroke="${INK}" stroke-width="1.3"/><ellipse cx="120" cy="98" rx="11" ry="12" fill="#fff8e7" stroke="${INK}" stroke-width="1.3"/>
          <ellipse cx="82" cy="99" rx="7" ry="9" fill="url(#${u}eye)"/><ellipse cx="118" cy="99" rx="7" ry="9" fill="url(#${u}eye)"/>
          <ellipse cx="82" cy="99" rx="4" ry="6" fill="#2c160e"/><ellipse cx="118" cy="99" rx="4" ry="6" fill="#2c160e"/>
          <circle cx="79.5" cy="95" r="2.6" fill="#fff"/><circle cx="115.5" cy="95" r="2.6" fill="#fff"/>
          <rect class="l-lid" x="69" y="85" width="22" height="26" rx="11" fill="${GOLD}"/><rect class="l-lid" x="109" y="85" width="22" height="26" rx="11" fill="${GOLD}"/></g>
        <path d="M81 116q-8-5-17-4m17 7q-9-2-17 1m55-4q8-5 17-4m-17 7q9-2 17 1" fill="none" stroke="#945022" stroke-width="1.4" stroke-linecap="round"/>
        <g class="l-mouth">
          <path class="m m-rest" d="M88 123q12 10 24 0" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
          <ellipse class="m m-talk" cx="100" cy="127" rx="8" ry="8" fill="#7a2a1a" stroke="${INK}" stroke-width="2"/>
          <path class="m m-happy" d="M86 121q14 22 28 0z" fill="#7a2a1a" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>
          <path class="m m-oops" d="M91 124q9 9 18 1" stroke="${INK}" stroke-width="3" fill="none" stroke-linecap="round"/>
          <ellipse class="m m-pause" cx="100" cy="126" rx="6" ry="7" fill="${INK}"/>
        </g>
      </g>
      <g class="l-thought" fill="#fff6df" stroke="${INK}" stroke-width="2">
        <circle cx="151" cy="56" r="4"/><circle cx="161" cy="46" r="5"/><circle cx="174" cy="30" r="9"/>
      </g>
      <g class="l-pause-sign" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round">
        <path d="M151 52h9l-9 9h9M165 32h13l-13 13h13"/>
      </g>
    </svg>`;
  }

  const reduced = () => { try { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } };
  const calm = () => { try { return document.body.classList.contains('calm'); } catch (e) { return false; } };
  // true = les animations tournent ; false = pose statique de secours (mêmes parties, mêmes poses, sans mouvement)
  const isAnimated = () => !reduced() && !calm();

  const live = new Set();
  // Place Lumi dans un conteneur. Retourne un contrôleur ; destroy() nettoie les minuteries.
  function mount(el, opts) {
    if (!el) return null;
    opts = opts || {};
    el.innerHTML = markup(opts.state || 'rest');
    const svg = el.querySelector('svg');
    const base = STATES.includes(opts.state) ? opts.state : 'rest';
    let timer = null, speaking = false;
    const restingPose = () => speaking && ['rest', 'think'].includes(base) ? 'talk' : base;
    const ctl = {
      el: svg,
      get state() { return svg.getAttribute('data-state'); },
      // set('happy', 1600) : prend la pose, puis revient au repos (ou à « parle » si la voix parle encore)
      set(state, holdMs) {
        if (!STATES.includes(state)) state = 'rest';
        clearTimeout(timer); svg.setAttribute('data-state', state);
        if (holdMs) timer = setTimeout(() => { svg.setAttribute('data-state', restingPose()); }, holdMs);
        return ctl;
      },
      // Synchronisation avec la narration : la bouche bouge tant que la voix parle (sauf pose de fête / d'erreur en cours).
      setSpeaking(on) {
        speaking = !!on; svg.setAttribute('data-speaking', on ? '1' : '0');
        const s = svg.getAttribute('data-state');
        if (on && ['rest', 'think'].includes(s)) svg.setAttribute('data-state', 'talk');
        else if (!on && s === 'talk') svg.setAttribute('data-state', base);
        return ctl;
      },
      destroy() { clearTimeout(timer); live.delete(ctl); }
    };
    live.add(ctl);
    return ctl;
  }
  function destroyAll() { [...live].forEach(c => c.destroy()); }
  // Branche la narration : Sound.onSpeaking(cb) prévient quand une voix commence / s'arrête.
  function bindSpeech(sound) { if (sound && sound.onSpeaking) sound.onSpeaking(on => live.forEach(c => c.setSpeaking(on))); }

  return { STATES, markup, mount, destroyAll, bindSpeech, isAnimated, reduced, calm, count: () => live.size };
})();
