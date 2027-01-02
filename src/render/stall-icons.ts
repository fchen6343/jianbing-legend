type StallIcon='cross'|'arrow'|'check'|'save'|'book'|'album'|'lock'|'turn'|'shine'|'coin'|'star'|'bus'|'eggs'|'catch'|'snap'|'herbs'|'usual'|'sunrise';

export function stallIcon(name:StallIcon){
 return `<svg class="stall-icon" aria-hidden="true"><use href="#stall-${name}"></use></svg>`;
}

export function mountStallIcons(){
 document.querySelector('#stall-symbols')!.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" aria-hidden="true" width="0" height="0" style="position:absolute;overflow:hidden">
<defs>
 <linearGradient id="stall-amber" x2=".25" y2="1"><stop stop-color="#fff6a3"/><stop offset=".33" stop-color="#ffda51"/><stop offset=".77" stop-color="#ffac14"/><stop offset="1" stop-color="#f47d15"/></linearGradient>
 <linearGradient id="stall-jade" x2=".18" y2="1"><stop stop-color="#b3f1d0"/><stop offset=".32" stop-color="#48cdb2"/><stop offset=".74" stop-color="#169388"/><stop offset="1" stop-color="#0d5155"/></linearGradient>
 <linearGradient id="stall-chili" x2=".25" y2="1"><stop stop-color="#ffb683"/><stop offset=".37" stop-color="#ff7250"/><stop offset="1" stop-color="#bd3426"/></linearGradient>
 <linearGradient id="stall-milk" x2=".23" y2="1"><stop stop-color="white"/><stop offset=".67" stop-color="#fff0c4"/><stop offset="1" stop-color="#c48c59"/></linearGradient>
 <linearGradient id="stall-silver" x2=".34" y2="1"><stop stop-color="#fffcf0"/><stop offset=".44" stop-color="#b6cdda"/><stop offset="1" stop-color="#6d7a9a"/></linearGradient>
 <linearGradient id="stall-green" x2=".34" y2="1"><stop stop-color="#c7ed71"/><stop offset=".47" stop-color="#7bc53a"/><stop offset="1" stop-color="#37873a"/></linearGradient>
 
 <symbol id="stall-cross" viewBox="0 0 32 32"><path d="M7 7l18 18M25 7L7 25" stroke="currentColor" stroke-width="5.2" stroke-linecap="round"/></symbol>
 <symbol id="stall-arrow" viewBox="0 0 32 32"><path d="M11 6l10 10-10 10" fill="none" stroke-width="5" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"/></symbol>
 <symbol id="stall-check" viewBox="0 0 32 32"><path d="M5 16l7 7L27 8" stroke="currentColor" stroke-width="5.5" stroke-linecap="round" fill="none" stroke-linejoin="round"/></symbol>
 <symbol id="stall-save" viewBox="0 0 32 32"><path d="M16 3v17m-7-7 7 7 7-7M4 20v5q0 3 3 3h18q3 0 3-3v-5" stroke="currentColor" fill="none" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/></symbol>
 
 <symbol id="stall-book" viewBox="0 0 32 32"><g stroke-width="2.7" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M16 9Q10 5 3 6v19q7-1 13 2 6-3 13-2V6q-7-1-13 3v18"/><path d="M7.5 12l4 1m9 0 4-1m-17 5 4 1m9 0 4-1" stroke-width="2"/></g></symbol>
 <symbol id="stall-album" viewBox="0 0 32 32"><g fill="none" stroke="currentColor" stroke-width="2.8" stroke-linejoin="round"><rect x="8" y="3" width="21" height="21" rx="3"/><path d="M3 9v17q0 3 3 3h17M8 20l7-7 5 5 4-4 5 5"/><circle cx="22" cy="9" r="2" fill="currentColor" stroke="none"/></g></symbol>
 <symbol id="stall-lock" viewBox="0 0 32 32"><rect x="4" y="13" width="24" height="17" rx="5" fill="currentColor"/><path d="M9 14V9a7 7 0 0 1 14 0v5" fill="none" stroke="currentColor" stroke-width="4"/><path d="M16 19v5" stroke="#49372f" stroke-width="3.5" stroke-linecap="round"/></symbol>
 <symbol id="stall-turn" viewBox="0 0 32 32"><path d="M26 25C3 27 3 8 18 8h8m-6-5 6 5-6 6" stroke-linejoin="round" stroke-linecap="round" fill="none" stroke="currentColor" stroke-width="3.5"/></symbol>
 <symbol id="stall-shine" viewBox="0 0 30 30"><path fill="currentColor" d="M15 0C17 10 20 13 30 15 20 17 17 20 15 30 13 20 10 17 0 15 10 13 13 10 15 0Z"/></symbol>
 <symbol id="stall-coin" viewBox="0 0 52 52"><circle cx="26" cy="28" r="23" fill="#c56716" stroke="#96471e" stroke-width="2"/><circle cx="26" cy="24" r="22" fill="url(#stall-amber)" stroke="#ffe492" stroke-width="2"/><circle cx="26" cy="24" r="17" fill="#de7814"/><circle cx="26" cy="25.6" r="16" fill="url(#stall-amber)"/><path d="M14 8q6-5 16-4" stroke="#fff8c1" stroke-width="3" fill="none" stroke-linecap="round"/><text x="26" y="35" fill="#a9510a" text-anchor="middle" font-family="Arial,sans-serif" font-size="27" font-weight="900">¥</text></symbol>
 <symbol id="stall-star" viewBox="0 0 66 66"><path d="M27 9Q33-2 39 9l6 12 13 2q12 2 4 11l-10 10 2 13q1 10-8 6l-13-7-13 7q-10 4-8-6l2-13L4 34q-8-9 4-11l13-2Z" fill="#ba5215" stroke="#8e3c13" stroke-width="2"/><path d="M28 6q5-10 10 0l7 13 13 2q10 1 3 9L50 41l2 12q3 11-7 6l-12-7-13 7q-9 5-6-6l2-12L5 30q-7-8 3-9l13-2Z" fill="url(#stall-amber)" stroke="#ffdc60" stroke-linejoin="round" stroke-width="2.5"/><path d="M11 25l13-2 7-14" fill="none" stroke="#fffcbb" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.6"/><path d="M47 40l1 11" fill="none" stroke="#ffdf57" stroke-linecap="round" stroke-width="3.5"/></symbol>
 
 <symbol id="stall-bus" viewBox="0 0 48 48"><rect x="5" y="2" width="38" height="39" rx="8" fill="currentColor"/><rect x="10" y="12" width="28" height="14" rx="2" fill="var(--window,#fdf3ce)"/><path stroke="currentColor" stroke-width="3" d="M24 12v14M12 38v6m24-6v6" stroke-linecap="round"/><g fill="var(--window,#fdf3ce)"><circle cx="13" cy="33" r="3"/><circle cx="35" cy="33" r="3"/><rect x="17" y="6" width="14" height="3.4" rx="1.7"/></g></symbol>
 
</defs>

<defs>
<symbol id="stall-eggs" viewBox="0 0 64 64">
<g stroke="#93471b" stroke-width="2.2">
 <path d="M7 28C7 14 18 6 31 13q14 8 8 30L21 53Q3 48 7 28Z" fill="url(#stall-milk)" transform="rotate(-18 22 31)"/>
 <path fill="url(#stall-milk)" d="M12 40C6 51 23 60 35 56c10-3 24 1 25-15 2-11-10-10-13-16-6-12-23-11-26 2-2 7-7 6-9 13Z"/>
</g>
<circle cx="37" cy="37" r="13" fill="url(#stall-amber)" stroke="#e78112" stroke-width="1.8"/><ellipse cx="33" cy="31" rx="5.3" ry="3.5" fill="#fff9c5" transform="rotate(-31 33 31)"/><path d="M10 28q0-8 5-11" stroke="white" stroke-linecap="round" stroke-width="3.5" fill="none"/>
</symbol>
<symbol id="stall-catch" viewBox="0 0 64 64">
 <path d="M10 18l-4 3m16-11-2-6m13 4 4-5" stroke="#f58519" stroke-width="3.5" stroke-linecap="round"/>
 <g transform="rotate(-20 28 22)" stroke="#a5511a" stroke-width="2"><ellipse cx="29" cy="24" rx="23" ry="10.8" fill="#ce762c"/><ellipse cx="29" cy="21" rx="23" ry="10.5" fill="url(#stall-amber)"/><path d="M14 17q12-6 23-2" stroke="#fff3b4" stroke-width="3.5" stroke-linecap="round" fill="none"/></g>
 <g fill="#ba6127"><circle cx="22" cy="23" r="1.8"/><circle cx="33" cy="18" r="1.6"/><circle cx="38" cy="22" r="1.5"/></g>
 <path d="M13 46Q6 42 9 51q10 19 32 1l8-8-6-9q-11 10-30 11Z" stroke="#744124" stroke-width="2.4" fill="url(#stall-silver)"/>
 <path d="M44 41l14-15" stroke="#753520" stroke-linecap="round" stroke-width="12.5"/><path d="M44 39l14-15" stroke="#df7731" stroke-linecap="round" stroke-width="8"/><path d="M46 37l10-11" stroke="#ffcd71" stroke-linecap="round" stroke-width="3"/>
</symbol>
<symbol id="stall-snap" viewBox="0 0 64 64">
 <g stroke="#993f13" stroke-width="2.2" stroke-linejoin="round">
 <path d="M3 16l8-1 1-4 9 1 3-4 8 1 11-5 2 6 6 4-1 7 8 12-4 4-10 1-10 5-10 3-6 3-3-8-6-5 1-9Z" fill="url(#stall-amber)"/>
 <path d="M7 26l10-2 11 3 6-3 10 2 11-1 1 6-1 7 4 7-3 9-8 1-7-2-6 4-11-1-8 2-7-4-1-8 2-7-4-8Z" fill="url(#stall-amber)" transform="rotate(11 33 41)"/>
 </g>
 <path d="M12 26l10 2 6-1m9 2 12 3M12 18l9-4" stroke="#fff69f" stroke-width="3" fill="none" stroke-linecap="round"/>
 <g fill="#cd6714"><circle cx="27" cy="18" r="2.3"/><circle cx="37" cy="14" r="2"/><circle cx="31" cy="39" r="2.1"/><circle cx="22" cy="44" r="2.6"/><circle cx="44" cy="46" r="2.7"/><circle cx="45" cy="38" r="1.5"/><circle cx="18" cy="36" r="2"/></g>
</symbol>
<symbol id="stall-herbs" viewBox="0 0 64 64">
 <g stroke="#366529" stroke-width="2.1"><path d="M32 45C13 45-1 16 9 13s12 13 17 19C17 8 33 1 36 12l-2 20C42 12 48 1 55 9s-2 23-23 36Z" fill="url(#stall-green)"/>
 <path d="M22 33c-13 8-1 15 7 12 5 9 14 3 14-2 14 3 22-7 14-12 2-10-7-9-12-6-5-7-14-4-12 5-5-3-9-1-11 3Z" fill="url(#stall-green)"/></g>
 <path d="M4 36q28 7 55 0l-2 6Q49 59 33 59T4 36Z" fill="url(#stall-jade)" stroke="#21544a" stroke-width="2.2"/><path d="M7 37q24 7 50 0" stroke="#ffedb6" fill="none" stroke-width="4" stroke-linecap="round"/>
 <path d="M31 13l-1 10M11 17l4 6M52 12l-5 6" fill="none" stroke="#dfef94" stroke-linecap="round" stroke-width="3"/>
</symbol>
<symbol id="stall-usual" viewBox="0 0 64 64">
<g stroke-width="2" stroke-linejoin="round" transform="rotate(14 33 32)">
 <path d="M11 33 9 12q3-6 12-3l11 5 19-8 4 26-22 17Z" fill="url(#stall-amber)" stroke="#97401d"/>
 <path d="M14 12l3 11m20 1 8-12" fill="none" stroke="#ffe18d" stroke-width="3"/>
 <path d="M10 22q-9-12 1-12 5-6 10 1 4-5 10 3 8-3 11 3 8-4 12 1l-3 9-31 5Z" fill="url(#stall-green)" stroke="#386333"/>
 <path d="M16 31l8-19 11 5 7-5 7 19Z" stroke="#994016" fill="url(#stall-amber)"/>
 <path d="M8 22q20 2 25 11l23-12-5 33-34 5-5-19Z" fill="url(#stall-milk)" stroke="#864226"/>
 <path d="M11 32q12 4 22 12 10-6 20-10l-1 13-35 5Z" stroke="#be4320" fill="url(#stall-chili)"/>
 <circle cx="33" cy="46" r="6" stroke="#ffecae" fill="#fd9c21"/>
</g></symbol>
<symbol id="stall-sunrise" viewBox="0 0 64 64">
 <path d="M32 3l6 10 12-5-1 12 12 2-7 10 7 10-12 3 1 11-12-4-6 10-6-10-12 4 1-11-12-3 7-10-7-10 12-2-1-12 12 5Z" fill="url(#stall-amber)" stroke="#d16b10" stroke-width="2.2" stroke-linejoin="round"/><circle cx="32" cy="32" r="18" fill="url(#stall-amber)" stroke="#e17b0d" stroke-width="2"/><path d="M19 27q4-9 12-9" stroke="#fff7c8" stroke-linecap="round" stroke-width="3.5" fill="none"/>
 <path d="M23 33q2-5 5 0m8 0q3-5 5 0m-12 6q3 4 6 0" stroke="#89401b" stroke-linecap="round" stroke-width="2.5" fill="none"/>
</symbol>
</defs></svg>`;
}
