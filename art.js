const art=[
`<path fill="#fffaf0" d="M66 38Q99 26 94 52 92 69 66 66v-9q18 1 19-10 1-7-17 0z"/><ellipse fill="#f3cfa9" cx="47" cy="79" rx="43" ry="10"/><path fill="#fffdf3" d="M13 38q0 43 33 43t33-43z"/><path fill="#efd3ae" stroke="none" d="M18 45q5 38 38 33-24-5-26-33"/><ellipse fill="#78402a" cx="46" cy="38" rx="33" ry="10"/><ellipse fill="#472519" stroke="#cf8147" cx="46" cy="40" rx="28" ry="6"/><path stroke="#b37c56" fill="none" d="M34 24q-7-5 0-12m13 11q-7-8 0-17m13 18q-6-4 0-12"/>`,
`<path fill="#d7f4f4" d="M14 19h72L77 85q-27 9-54 0z"/><path fill="#64c8ed" d="M19 41h62l-6 42q-25 7-50 0z" stroke="none"/><ellipse fill="#a5eaff" stroke="#4093b7" cx="50" cy="41" rx="31" ry="6"/><ellipse fill="#efffff" cx="50" cy="19" rx="36" ry="8"/><path stroke="white" stroke-width="6" d="M29 33l4 34m38-14-2 12"/>`,
`<path fill="#ffc052" d="M9 81Q-4 27 50 26q54 0 41 55L65 61H35z"/><path fill="#ffb132" d="M10 55Q13 24 34 25l32 0q21-1 24 30L68 70 50 58 32 70z"/><path fill="#ed8a24" d="M28 27q2-13 22-13t22 13l-9 37q-13 7-26 0z"/><path stroke="#ffdb74" stroke-width="7" fill="none" d="M38 31q2-10 19-8M18 46l5-9m56 2 4 9"/>`,
`<path fill="#f54b39" d="M50 32C-7 6 8 100 48 87 90 104 111 9 50 32Z"/><path fill="#65ac4e" d="M49 27Q53 3 81 10 69 31 49 27"/><path fill="none" stroke-width="5" d="M49 36q1-18-10-25"/><path stroke="#ffc3a0" fill="none" stroke-width="7" d="M26 53q0-9 8-12"/>`,
`<path stroke="#3b8c81" fill="none" stroke-width="6" d="M56 61 72 9h18"/><path fill="#ffaf23" d="M19 30h62l-8 57q-23 6-46 0z"/><path stroke="#ffe89a" stroke-width="6" d="M32 42l4 31"/><circle fill="#ffac20" cx="24" cy="29" r="20"/><circle stroke="#ffe699" fill="none" cx="24" cy="29" r="15"/><path stroke="#ffe699" d="M24 15v28M10 29h28M14 19l20 20m0-20L14 39"/>`,
`<path fill="#dd8436" d="M11 70q-7-5 2-17 16-23 56-23 20 1 21 15v25q0 12-36 13T11 70z"/><path fill="#ffbf59" d="M11 62Q3 36 42 21t48 22q-5 29-79 19z"/><path stroke="#fff1b1" stroke-width="6" fill="none" d="M25 35q14 1 15 13m0-22q11 0 16 15m-1-20q12 2 15 13"/>`
]
function icon(i,place=trip.active){return `<svg viewBox="0 0 100 100" stroke="#5b3023" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse fill="#b566342e" stroke="none" cx="50" cy="87" rx="42" ry="7"/>${i<9?art[place*9+i]:extraArt(place*9+i-9)}</svg>`}
function guest(n,mood='neutral'){
const happy=mood==='happy', angry=mood==='angry',sad=mood==='sad'
const [hair,skin,shirt]=[['#542b25','#ffbf8a','#169987'],['#34252a','#c48057','#e9573f'],['#ae4826','#ffd4a4','#7799cf'],['#563326','#eea575','#efa527']][n]
return `<svg class="${mood}" role="img" aria-label="${happy?'Zachwycona klientka':sad?'Smutna klientka':angry?'Zdenerwowana klientka':'Klientka'}" viewBox="0 0 300 325" stroke="#42231e" stroke-width="5" stroke-linejoin="round" stroke-linecap="round">
<g fill="${hair}"><circle cx="150" cy="45" r="40"/><path d="M65 252Q23 247 47 153Q38 39 150 35T253 153Q279 248 219 260Z"/></g>
<path fill="${shirt}" d="M29 330q8-101 121-101t121 101"/>
<path fill="${skin}" d="M123 203v34l-19 6q47 66 92 0l-19-6v-34"/>
<g fill="${skin}"><circle cx="65" cy="163" r="21"/><circle cx="235" cy="163" r="21"/>
<path d="M64 133Q118 124 148 77Q168 116 236 133V163C236 263 64 263 64 163Z"/></g>
${angry?'<path fill="#ed493e" opacity=".32" stroke="none" d="M67 134Q116 128 148 81Q176 121 233 135V173H67Z"/>':''}
<path fill="none" d="M147 166l-3 8 7 2"/>
<path fill="none" stroke-width="${angry?9:5}" d="${sad?'M93 134q19-1 27-12m60 0q8 11 27 12':angry?'M88 122l41 18m42 0 41-18':happy?'M90 128q16-14 32-4m56 0q16-10 32 4':'M93 134q13-9 25-2m64 0q13-7 25 2'}"/>
<g fill="#f4765b" opacity=".55" stroke="none"><ellipse cx="93" cy="178" rx="15" ry="8"/><ellipse cx="207" cy="178" rx="15" ry="8"/></g>
${happy?'<path fill="none" d="M98 158q9-15 18 0m68 0q9-15 18 0"/>':'<g fill="#39211c"><ellipse cx="109" cy="155" rx="5" ry="9"/><ellipse cx="191" cy="155" rx="5" ry="9"/></g>'}
${happy?`<path fill="#80252b" d="M113 185Q150 193 187 185C180 233 120 233 113 185Z"/>
<path fill="#fffdf3" stroke="none" d="M117 189q33 7 66 0l-4 9q-29 6-58 0z"/>
<path fill="#ff8681" stroke="none" d="M130 212q20-15 40 0-20 13-40 0"/>`:angry?
`<path fill="#922e2a" d="M122 207Q150 169 178 207Q150 201 122 207Z"/><path stroke-width="3" d="M134 212h10"/>`:
sad?'<path fill="none" d="M131 207q19-19 38 0"/>':'<path fill="#f07666" d="M127 190q23 6 46 0-21 36-46 0Z"/>'}
${n%2?'<g fill="none"><circle cx="109" cy="155" r="25"/><circle cx="191" cy="155" r="25"/><path d="M134 154q16-10 32 0"/></g>':'<g fill="#ffc338" stroke-width="3"><circle cx="61" cy="184" r="9"/><circle cx="239" cy="184" r="9"/></g>'}
<path stroke="#fff4cf" stroke-width="10" fill="none" d="M85 257l19 73m111-73-19 73"/><path fill="#fff4cf" stroke="none" d="M93 290h114v40H93z"/>
<path fill="#ffbc27" d="M79 85Q150 27 221 85l6-14Q158 3 73 71z"/>
${happy?`<g class="hearts" fill="#ff4960" stroke="#8c2133" stroke-width="4">
<path d="M49 85C-23 53 20 9 44 42C65 2 103 43 49 85Z"/>
<path d="M247 65C214 22 248 9 256 32C280 11 293 50 247 65Z"/>
<path fill="#ffda40" stroke="#af5722" d="M262 71l6 19 18 7-18 6-6 19-6-19-18-6 18-7Z"/></g>
<g fill="${skin}"><path d="M38 327l-1-30q-14-10-10-32l1-15q2-9 15-10l10-25q4-11 13-6 9 6 2 34h17q14 2 9 16 6 7-1 16 2 12-10 19l-5 33"/>
<path fill="none" stroke-width="3" d="M94 259H76m17 16H76"/></g>`:angry?
`<g fill="${skin}"><path d="M44 305q-3-27 21-26l112 7 24-19q22-7 20 16l-10 32-154 10z"/>
<path d="M244 283Q267 305 242 322L87 300l-13-14q-1-21 22-18l29 12z"/>
<path fill="none" stroke-width="3" d="M80 281l17 4m-10 6 11 2"/></g>
<g stroke="#fff4dd" stroke-width="12" fill="none"><path id="anger" d="M224 27q1 19-17 19m32-19q-1 19 17 19M239 77q-1-18 17-18M224 77q1-18-17-18"/>
<use href="#anger" stroke="#e03224" stroke-width="7"/></g>
<path stroke="#de3823" stroke-width="8" d="M39 65L21 48m18 39-27-1m35-40-4-20"/>`:''}
</svg>`}

art.push(
`<path fill="#fffefa" d="M12 32L24 13H78L90 32V83L73 91H12Z"/>
<path fill="#97dafa" d="M73 32L78 13 90 32V83L73 91Z"/>
<path fill="#3486cb" d="M12 32L24 13H78L73 32Z"/>
<rect x="24" y="5" width="54" height="10" rx="3" fill="#f3fcff"/>
<path fill="#3486cb" d="M12 71Q25 64 43 72T73 71V91H12Z"/>
<path fill="#fff" stroke="none" d="M42 60C38 66 34 71 34 76a8 8 0 0016 0c0-5-4-10-8-16"/>
<text x="42" y="55" font-family="Arial,sans-serif" font-weight="1000" font-size="16" textLength="55" lengthAdjust="spacingAndGlyphs" text-anchor="middle" fill="#154e91" stroke="none">MLEKO</text>`,
`<path fill="none" stroke-width="8" d="M75 41c29-7 19 26-4 23"/><path fill="#96cc80" d="M11 37q4 45 34 45t34-45Z"/><ellipse fill="#a76729" cx="45" cy="37" rx="34" ry="10"/><path fill="none" d="M51 40l14 16v8"/><rect fill="#ffda54" x="57" y="59" width="16" height="16"/><path fill="#67b465" d="M32 35Q8 31 16 7q24 7 16 28 1-24 26-24-2 23-26 24"/>`,
`<path fill="none" stroke-width="9" d="M70 45Q96 33 91 56 89 71 71 70"/><path fill="#de6953" d="M15 34h60v44q-30 15-60 0Z"/><ellipse fill="#783825" cx="45" cy="35" rx="30" ry="10"/><path fill="#fff5dc" d="M21 35q-7-11 8-14-4-10 14-14-3 9 10 9 15 1 12 11 13 14-15 13Z"/><path fill="#7f3926" d="M64 33l7-21 12 5-9 20Z"/><path fill="#ffcf95" stroke="none" d="M44 74Q16 53 34 53l10 5q12-13 16 0z"/>`
)
