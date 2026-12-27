// Illustrations share a 100 × 100 viewBox and the outline of the café icons.
{
const red='#ee5346',blue='#51aada',gold='#ffbc34',lime='#9bc34a',green='#429963',cream='#fff6d8',pink='#f18dae',ink='#624133',purple='#9b75cc',wood='#df975a'
const p=(fill,d)=>`<path fill="${fill}" d="${d}"/>`
const l=d=>p('none',d)
const c=(x,y,r,f)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`
const box=(x,y,w,h,r,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`
const turn=(angle,art)=>`<g transform="rotate(${angle} 50 50)">${art}</g>`
const shine=(x,y)=>`<path stroke="#fff9cd" stroke-width="6" fill="none" d="M${x} ${y}q1-9 10-13"/>`
const leaf=l('M49 32Q53 16 42 9')+p(green,'M50 24Q49 3 78 9Q73 28 50 24Z')
const wheels=c(29,76,11,ink)+c(71,76,11,ink)+c(29,76,4,cream)+c(71,76,4,cream)
art.push(
p(lime,'M50 22Q65 21 67 40C70 53 89 56 77 77C66 95 26 91 21 70C17 54 32 49 34 39Q37 22 50 22Z')+leaf+shine(33,63),
p('#ffdc45','M11 59Q60 82 73 21L71 11H82L83 24Q94 76 48 86 18 88 8 68Z')+l('M18 69Q61 91 78 36')+p(ink,'M8 68L5 61 11 57 16 65Z'),
c(50,55,34,'#ff912a')+leaf+shine(26,52)+l('M65 70h1m5-9h1m-15 14h1'),
p(red,'M50 23C-16 13 27 89 50 89S116 13 50 23Z')+p(green,'M50 20L30 9 34 22 18 30 39 30 50 43 59 30 82 30 67 19 70 9Z')+l('M33 44v3m30-3v3M48 53v3M35 61v3m23-3v3M48 73v2'),
turn(42,p('#ffe13a','M41 19Q50 2 59 19C91 24 83 77 59 81Q49 99 40 81C9 73 14 29 41 19Z')+shine(30,48)),
p(green,'M8 25Q51 19 92 25C95 106 5 106 8 25Z')+p(red,'M14 25H86C84 89 17 89 14 25Z')+l('M31 38l2 5m18-6v6m18-5-2 5M40 53l2 4m16-4-1 4'),
l('M48 54Q72 31 57 10')+p(green,'M60 17Q35 2 21 24Q48 32 60 17Z')+c(46,63,26,'#d63449')+shine(31,60),
p(green,'M41 42L19 17 41 25 49 4 59 24 80 15 62 45Z')+box(25,32,50,59,23,gold)+l('M28 52L63 87M36 37L74 75M25 67L58 34M37 85L76 46'),
p('#ff9066','M50 33C88 7 99 69 57 86Q51 92 42 86C-3 66 13 6 50 33Z')+leaf+l('M50 33Q66 55 51 84')+shine(26,52),
// Papelería
turn(37,box(39,7,22,63,4,gold)+box(39,7,22,15,4,pink)+p(cream,'M39 70L50 93 61 70Z')+l('M50 28v37M46 85h8')),
turn(-12,box(19,12,62,76,9,cream)+p(blue,'M19 79V20Q19 11 30 11H81V72H30Q19 72 19 79Z')+l('M31 14V72M32 80H78')+box(41,25,30,16,2,cream)),
box(38,7,24,17,7,cream)+box(11,51,78,32,8,blue)+box(19,17,62,72,21,red)+box(29,53,42,29,8,gold)+l('M32 63h36M60 63v7')+c(50,36,9,cream),
turn(45,box(35,5,30,90,3,gold)+l('M36 15h15M36 25h8M36 35h15M36 45h8M36 55h15M36 65h8M36 75h15M36 85h8')),
turn(36,box(29,12,42,77,8,pink)+box(29,49,42,40,7,blue)+box(28,38,44,19,1,cream)),
box(22,10,57,79,6,purple)+box(35,22,34,25,2,cream)+l('M43 32h17M14 24h15M14 40h15M14 56h15M14 72h15'),
turn(35,p(wood,'M44 42Q43 93 50 93T56 42Z')+box(40,34,20,20,3,'#bcccd6')+p(blue,'M41 34Q30 19 53 5 50 14 62 21Q67 32 58 36Z')),
turn(39,box(42,8,16,67,5,blue)+box(39,8,22,34,5,'#4868ad')+p(cream,'M42 75L50 91 58 75Z')+l('M61 15h7v24')),
turn(-12,box(8,22,84,57,5,cream)+l('M9 75L44 46M90 75L54 46')+p('#ffdd96','M9 24L50 57 91 24Z')+c(50,54,8,red)),
// Juguetería
c(50,50,39,cream)+p(blue,'M48 11Q29 33 37 50T58 88Q91 75 78 63T48 11Z')+p(red,'M12 43Q47 64 84 30L89 50Q64 79 15 66Z')+c(50,50,9,gold),
c(27,22,12,wood)+c(73,22,12,wood)+box(15,55,70,20,10,wood)+c(50,64,24,wood)+c(50,67,13,cream)+c(28,80,12,wood)+c(72,80,12,wood)+c(50,36,27,wood)+c(50,44,13,cream)+c(39,32,2,ink)+c(61,32,2,ink)+c(50,40,3,ink),
p(red,'M8 73V56L22 48 33 27H65L77 48Q94 48 94 71Z')+p('#bceeff','M30 48L39 32H60L70 48Z')+l('M50 32V48')+wheels,
l('M40 71C30 98 88 56 83 90')+p(gold,'M13 30L42 6 80 26 40 74Z')+p(red,'M42 6L40 74 13 30Z')+p(blue,'M13 30L80 26 40 74Z')+l('M40 74L42 6')+p(red,'M55 71L72 85 72 69 55 85Z'),
l('M50 24V10')+c(50,9,5,red)+box(26,53,48,35,6,blue)+box(15,22,70,37,8,'#afc9df')+c(34,40,7,cream)+c(66,40,7,cream)+l('M43 50h14M16 66v16m68-16v16')+box(36,68,28,8,2,gold),
box(11,40,76,31,5,red)+box(53,17,33,49,3,blue)+box(60,25,18,18,2,cream)+box(48,13,43,9,3,gold)+p(ink,'M22 40L17 19H38L34 40Z')+wheels+c(50,77,8,gold),
box(16,36,68,47,10,red)+l('M17 49L30 78 44 49 57 78 72 49 82 78')+box(16,31,68,20,10,cream)+l('M36 37L12 9M65 37L89 10')+c(36,37,5,gold)+c(65,37,5,gold),
l('M41 78v13m18-13v13M28 55L13 69M72 55L87 69')+p(pink,'M36 47H64L77 82H23Z')+c(21,27,13,wood)+c(79,27,13,wood)+c(50,32,24,'#ffc399')+p(wood,'M26 30Q47 26 51 16Q61 28 74 28C70 1 32 0 26 30Z')+l('M40 34v2m20-2v2M46 43q4 4 8 0'),
turn(32,p(gold,'M38 68L50 94 62 68Z')+p(red,'M30 44L15 79 50 66 85 79 70 44Z')+p(cream,'M32 67Q23 29 50 5Q77 29 68 67Z')+c(50,37,10,blue)),
// Moda
p(blue,'M34 14Q50 30 66 14L93 32 79 52 69 46V86H31V46L21 52 7 32Z')+p(cream,'M50 38L55 47 66 48 58 56 59 67 50 61 40 67 42 56 34 48 45 47Z'),
p(pink,'M30 12H41Q50 31 59 12H70L64 42 86 84Q50 94 14 84L36 42Z')+box(34,38,32,9,3,red)+l('M44 55l-5 21m17-21 5 21'),
c(57,21,5,gold)+p(red,'M21 61Q25 12 61 20Q93 22 89 66Z')+p(blue,'M89 66Q30 87 7 71Q2 65 21 60Z')+l('M60 21Q38 33 42 61'),
turn(16,p('#77bfca','M45 10H78V68Q78 88 57 88H26Q5 81 20 64L45 51Z')+box(43,9,37,16,3,cream)+p(red,'M30 59Q44 67 38 88H25Q7 80 19 65Z')+l('M46 37H77')),
p(purple,'M30 24H70L90 79Q51 90 10 79Z')+box(29,14,42,16,3,'#7851a3')+l('M42 37L34 82M58 37L66 82'),
p(red,'M11 60Q36 54 48 32Q53 25 60 37Q64 51 86 36L91 79H10Z')+box(7,70,86,13,5,cream)+l('M33 50L46 58M42 42L54 50'),
p(green,'M25 10Q66 0 79 25Q88 43 70 49V83H47V44H25Z')+p(gold,'M25 13Q6 40 55 42L39 88 16 81 26 54Q1 44 25 13Z')+l('M19 73L42 80M50 73H69'),
turn(-19,p(gold,'M29 77L10 48Q8 32 22 38L30 45V28C30 0 78 0 78 30V53L68 78Z')+box(27,71,45,17,5,red)),
p('#5385b9','M34 12H66L86 29 95 67 77 73 69 49V87H31V49L23 73 5 67 14 29Z')+p(cream,'M34 12L39 37 50 27 61 37 66 12Z')+l('M50 27V87M33 64L42 56M67 64L58 56'),
// Playa
l('M16 40Q50-20 84 40')+p(blue,'M13 39H87L73 85H27Z')+box(9,33,82,12,5,gold)+c(50,60,6,cream),
turn(29,box(35,7,30,21,8,gold)+box(46,28,8,36,2,red)+p(gold,'M29 55H71V68Q50 108 29 68Z')),
turn(14,l('M50 9V92')+p(red,'M6 48Q50-19 94 48Q82 42 69 52Q50 44 31 52Q17 42 6 48Z')+p(cream,'M31 52Q34 25 50 15Q65 25 69 52Q50 44 31 52Z')),
turn(-22,box(23,9,54,80,3,'#53c6c6')+p(cream,'M23 20H77V32H23ZM23 65H77V77H23Z')+l('M30 89v5m14-5v5m14-5v5m12-5v5')),
c(50,50,39,red)+p(cream,'M34 14Q50 7 66 14L58 36H42ZM34 86Q50 93 66 86L58 64H42ZM14 34Q7 50 14 66L36 58V42ZM86 34Q93 50 86 66L64 58V42Z')+c(50,50,17,'#fff6dd'),
p('#ffa890','M36 82L9 44Q4 27 23 28 24 12 39 18 50 4 62 18 77 12 78 29 98 27 91 46L64 82Z')+l('M23 28L42 74M39 18L47 73M62 18L53 73M78 29L58 74')+box(34,74,32,11,4,cream),
p(blue,'M6 65H94L76 86H25Z')+l('M49 65V8')+p(red,'M49 10L13 56H49Z')+p(cream,'M57 21L86 56H57Z'),
p('#ff975a','M50 6Q57 6 63 35L93 40Q94 46 69 61L77 89Q74 93 50 73L23 89Q18 89 31 61L6 40Q7 36 37 35Z')+c(50,50,7,gold)+l('M50 25v5M25 46l5 2m40 0 5-2M37 68l2-3m21 0 3 4'),
turn(29,p('#42c1c6','M50 3Q84 22 65 91H35Q16 22 50 3Z')+p(gold,'M44 10L50 3 56 10 55 91H45Z')+l('M31 60L69 48M32 72L68 60'))
)
}

function extraArt(index){
 const [word,,emoji]=additions[index]
 if(word==='pizarra')return '<rect x="7" y="13" width="86" height="66" rx="4" fill="#df975a"/><rect x="14" y="20" width="72" height="52" fill="#226051"/><path d="M25 57l9-24 9 24m-15-8h12m10-4h18m-9-9v18M64 70h12" stroke="white" fill="none"/>'
 if(word==='carta')return '<rect x="20" y="7" width="60" height="80" fill="#fffcf0"/><path d="M31 22h19m-19 13h36M31 47h36m-36 12h26"/><circle cx="69" cy="69" r="13" fill="#ef625c"/>'
 if(word==='camisa')return '<path d="M32 13h36l24 17-5 53H72V44v43H28V44v39H13L8 30Z" fill="#e1f6ff"/><path d="M50 28v59M32 13l18 15-12 9zm36 0L50 28l12 9z" fill="#59aacc"/><path d="M56 42v4m0 9v4m0 9v4"/>'
 if(word==='tostada')return '<path d="M20 85V42C-16 4 116 4 80 42V85Z" fill="#cf792a"/><path d="M27 77V39C-2 12 102 12 73 39V77Z" fill="#ffe1a1"/><rect x="36" y="36" width="26" height="18" rx="4" fill="#ffcc21"/>'
 return '<text x="50" y="76" stroke="none" text-anchor="middle" font-family="Apple Color Emoji,Segoe UI Emoji,Noto Color Emoji,sans-serif" font-size="75">'+emoji+'</text>'
}
