// 深海生物的手绘图标（SVG，viewBox 0 0 100 100，画在深蓝色圆形背景上）。没有画的生物用表情图标代替。
const SEA_ART = {
  '鮟鱇鱼': `<path d="M24 56q0-24 27-24t27 22q0 22-27 24T24 56z" fill="#6b4630"/><path d="M76 54l16-11v24z" fill="#6b4630"/>
    <path d="M56 34q6-10 14-4q-6 2-6 8z" fill="#553623"/><path d="M22 52l28 6l-26 12q-4-9-2-18z" fill="#1c0d08"/>
    <path d="M25 53l3 6l3-5l3 6l3-5l3 6l3-5M27 68l3-5l3 4l3-5l3 3l3-4" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="44" cy="45" r="3.6" fill="#fff"/><circle cx="43.4" cy="45" r="1.8" fill="#111"/>
    <path d="M48 33q-4-20-24-12" fill="none" stroke="#a07c62" stroke-width="2" stroke-linecap="round"/>
    <circle cx="23" cy="21" r="9" fill="#fff7a8" opacity=".3"/><circle cx="23" cy="21" r="4" fill="#fff7a8"/>`,
  '管眼鱼': `<path d="M16 56q8-18 36-18q22 0 30 14l11-9v26l-11-9q-8 12-30 12q-26 0-36-16z" fill="#4f453d"/>
    <path d="M52 64l8 11l5-11z" fill="#3a322c"/><path d="M17 56q4-19 32-18q5 10-1 20q-16 2-31-2z" fill="#bfe9f5" opacity=".6"/>
    <circle cx="29" cy="47" r="5.5" fill="#63d64e"/><circle cx="40" cy="46" r="5.5" fill="#63d64e"/>
    <circle cx="28" cy="45" r="1.8" fill="#eaffd9"/><circle cx="39" cy="44" r="1.8" fill="#eaffd9"/>
    <path d="M17 58l7 2" stroke="#1d1814" stroke-width="2" stroke-linecap="round"/><circle cx="21" cy="54" r="1.2" fill="#1d1814"/>`,
  '大王乌贼': `<path d="M8 50q14-13 40-10v20q-26 3-40-10z" fill="#c8452f"/><path d="M6 50l11-14l7 14l-7 14z" fill="#e06a50"/>
    <ellipse cx="54" cy="50" rx="8" ry="9" fill="#c8452f"/>
    <g fill="none" stroke="#e06a50" stroke-width="3" stroke-linecap="round"><path d="M61 45q9-7 17-3M62 48q10-3 19 1M62 52q10 3 19-1M61 55q9 7 17 3"/>
    <path d="M62 50q16-15 30-9M62 51q16 15 30 9" stroke-width="2"/></g>
    <ellipse cx="92" cy="41" rx="4" ry="2.4" fill="#e06a50"/><ellipse cx="92" cy="60" rx="4" ry="2.4" fill="#e06a50"/>
    <circle cx="54" cy="49" r="5.2" fill="#fff"/><circle cx="54.6" cy="49" r="2.8" fill="#111"/>`,
  '小飞象章鱼': `<ellipse cx="25" cy="33" rx="11" ry="5.5" transform="rotate(-32 25 33)" fill="#f7b79c"/><ellipse cx="75" cy="33" rx="11" ry="5.5" transform="rotate(32 75 33)" fill="#f7b79c"/>
    <path d="M26 56q0-27 24-27t24 27q0 7-4 11q-4-7-8 0q-4-7-8 0q-4-7-8 0q-4-7-8 0q-4-7-8 0q-4-4-4-11z" fill="#f29a7a"/>
    <circle cx="41" cy="52" r="5" fill="#2a1a16"/><circle cx="59" cy="52" r="5" fill="#2a1a16"/><circle cx="39.6" cy="50.4" r="1.6" fill="#fff"/><circle cx="57.6" cy="50.4" r="1.6" fill="#fff"/>
    <path d="M46 60q4 3 8 0" fill="none" stroke="#b9604a" stroke-width="1.6" stroke-linecap="round"/>`,
  '礁环冠水母': `<g fill="none" stroke="#e2504f" stroke-width="1.6" stroke-linecap="round"><path d="M30 48q-4 10 0 20M38 50q4 9 0 18M46 51q-3 10 1 20M62 50q-4 9 0 18M70 48q4 10 0 20"/><path d="M54 51q6 14-2 26t2 18"/></g>
    <path d="M20 44q0-21 30-21t30 21q-30 11-60 0z" fill="#b3202a"/><ellipse cx="50" cy="37" rx="15" ry="9" fill="#e2504f"/>
    <g fill="#7fe7ff"><circle cx="24" cy="45" r="2.2"/><circle cx="32" cy="47.5" r="2.2"/><circle cx="41" cy="49" r="2.2"/><circle cx="50" cy="49.5" r="2.2"/><circle cx="59" cy="49" r="2.2"/><circle cx="68" cy="47.5" r="2.2"/><circle cx="76" cy="45" r="2.2"/></g>`,
  '大王具足虫': `<g fill="none" stroke="#b9aecb" stroke-width="2" stroke-linecap="round"><path d="M45 22q-8-8-18-6M55 22q8-8 18-6"/>
    <path d="M31 38l-9-3M30 46l-10-1M30 54l-10 2M31 62l-9 4M33 70l-8 5M69 38l9-3M70 46l10-1M70 54l10 2M69 62l9 4M67 70l8 5"/></g>
    <path d="M50 18q20 0 20 30q0 34-20 38q-20-4-20-38q0-30 20-30z" fill="#cfc5dc"/>
    <g fill="none" stroke="#8d7fa3" stroke-width="1.6"><path d="M31 37q19 5 38 0M30 45q20 5 40 0M30 53q20 5 40 0M31 61q19 5 38 0M33 69q17 5 34 0M37 77q13 4 26 0"/></g>
    <path d="M37 27l8-3l-2 7zM63 27l-8-3l2 7z" fill="#2b2433"/>`,
  '巨型管虫': `<path d="M22 88q10-10 28-9t28 9z" fill="#474747"/>
    <rect x="29" y="40" width="10" height="44" rx="4" fill="#f2efe6"/><rect x="45" y="29" width="10" height="55" rx="4" fill="#f2efe6"/><rect x="61" y="46" width="10" height="38" rx="4" fill="#f2efe6"/>
    <g fill="#d62828"><ellipse cx="34" cy="35" rx="5.5" ry="10"/><ellipse cx="50" cy="24" rx="5.5" ry="10"/><ellipse cx="66" cy="41" rx="5.5" ry="10"/></g>
    <g fill="none" stroke="#cfc9b8" stroke-width="1"><path d="M29 54h10M29 66h10M45 46h10M45 60h10M45 72h10M61 60h10M61 72h10"/></g>`,
  '哥布林鲨': `<path d="M30 50q20-12 44-4l18-11l-6 17l6 12l-18-6q-24 8-44-2z" fill="#e3a6a6"/><path d="M34 45L5 40l25 11z" fill="#e3a6a6"/>
    <path d="M54 42l5-11l8 13z" fill="#d18f8f"/><path d="M48 56l3 13l9-11z" fill="#d18f8f"/>
    <path d="M22 53l16-1l-2 8l-11 1z" fill="#f6d3d3"/><path d="M24 60l2 4l2-4l2 4l2-4l2 4l2-4" fill="none" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/>
    <circle cx="39" cy="48" r="2.2" fill="#111"/><path d="M46 47v5M49 47v5M52 47v5" stroke="#c98585" stroke-width="1.2"/>`,
};
