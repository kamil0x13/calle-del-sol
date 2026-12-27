const stops=[
 {city:'Sevilla',name:'Café Español',tag:'Kawiarnia',color:'#cc412f',words:'café|agua|cruasán|manzana|zumo|pan|leche|té|chocolate',
 phrases:'un café|un vaso de agua|un cruasán|una manzana|un zumo|un pan|un vaso de leche|un té|un chocolate',
 plurals:'cafés|vasos de agua|cruasanes|manzanas|zumos|panes|vasos de leche|tés|chocolates'},
 {city:'Sevilla',name:'Frutería',tag:'Owoce',color:'#298052',words:'pera|plátano|naranja|fresa|limón|sandía|cereza|piña|melocotón'},
 {city:'Madrid',name:'Papelería',tag:'Szkoła',color:'#4568a0',words:'lápiz|libro|mochila|regla|goma|cuaderno|pincel|bolígrafo|sobre'},
 {city:'Madrid',name:'Juguetería',tag:'Zabawki',color:'#a34e96',words:'pelota|oso|coche|cometa|robot|tren|tambor|muñeca|cohete'},
 {city:'Málaga',name:'Moda',tag:'Ubrania',color:'#da6841',words:'camiseta|vestido|gorra|calcetín|falda|zapato|bufanda|guante|chaqueta'},
 {city:'Málaga',name:'Playa',tag:'Plaża',color:'#138c99',words:'cubo|pala|sombrilla|toalla|flotador|concha|barco|estrella de mar|tabla de surf'}
]
const masculine='plátano limón melocotón lápiz libro cuaderno pincel bolígrafo sobre oso coche robot tren tambor cohete vestido calcetín zapato guante cubo flotador barco'.split(' ')
const irregular={flotador:'flotadores','limón':'limones','melocotón':'melocotones','lápiz':'lápices','pincel':'pinceles','robot':'robots','tren':'trenes','tambor':'tambores','calcetín':'calcetines','estrella de mar':'estrellas de mar','tabla de surf':'tablas de surf'}
for(const s of stops){
 s.words=s.words.split('|')
 s.single=s.phrases?s.phrases.split('|'):s.words.map(w=>(masculine.includes(w)?'un ':'una ')+w)
 s.many=s.plurals?s.plurals.split('|'):s.words.map(w=>irregular[w]||w+'s')
}
// Nine more products per stop, in the same order as the base shelves.
const additions=`galleta|ciastko|🍪|galletas
helado|lody|🍦|helados
huevo|jajko|🥚|huevos
bocadillo|kanapka|🥪|bocadillos
donut|pączek|🍩|donuts
magdalena|babeczka|🧁|magdalenas
tostada|tost|🍞|tostadas
tarta|tort|🎂|tartas
gofre|gofr|🧇|gofres
kiwi|kiwi|🥝|kiwis
mango|mango|🥭|mangos
coco|kokos|🥥|cocos
melón|melon|🍈|melones
aguacate|awokado|🥑|aguacates
tomate|pomidor|🍅|tomates
zanahoria|marchewka|🥕|zanahorias
patata|ziemniak|🥔|patatas
pepino|ogórek|🥒|pepinos
clip|spinacz|📎|clips
carpeta|teczka|📁|carpetas
carta|list|✉️|cartas
chincheta|pinezka|📌|chinchetas
calendario|kalendarz|📅|calendarios
pizarra|tablica|🟩|pizarras
mapa|mapa|🗺️|mapas
lupa|lupa|🔍|lupas
ordenador|komputer|💻|ordenadores
dado|kostka|🎲|dados
puzle|puzzle|🧩|puzles
globo|balon|🎈|globos
bicicleta|rower|🚲|bicicletas
avión|samolot|✈️|aviones
helicóptero|helikopter|🚁|helicópteros
guitarra|gitara|🎸|guitarras
piano|pianino|🎹|pianos
patinete|hulajnoga|🛴|patinetes
sombrero|kapelusz|👒|sombreros
bota|kozak|👢|botas
bolso|torebka|👜|bolsos
corbata|krawat|👔|corbatas
anillo|pierścionek|💍|anillos
reloj|zegarek|⌚|relojes
camisa|koszula|👕|camisas
bikini|bikini|👙|bikinis
abrigo|płaszcz|🧥|abrigos
pez|ryba|🐟|peces
cangrejo|krab|🦀|cangrejos
pulpo|ośmiornica|🐙|pulpos
delfín|delfin|🐬|delfines
tortuga|żółw|🐢|tortugas
palmera|palma|🌴|palmeras
sol|słońce|☀️|soles
ola|fala|🌊|olas
castillo|zamek|🏰|castillos`.split('\n').map(line=>line.split('|'))
const masculineExtra='helado huevo bocadillo donut gofre kiwi mango coco melón aguacate tomate pepino clip calendario mapa ordenador dado puzle globo avión helicóptero piano patinete sombrero bolso anillo reloj bikini abrigo pez cangrejo pulpo delfín sol castillo'.split(' ')
additions.forEach(([word,pl,emoji,many],i)=>{
 const shop=stops[Math.floor(i/9)]
 shop.words.push(word)
 shop.single.push((masculineExtra.includes(word)?'un ':'una ')+word)
 shop.many.push(many)
})
const numbers=['','uno','dos','tres','cuatro','cinco']
const numberLevel=[0,1,4,7,10,13]
const capacity=6
const traySize=()=>state.level<10?4:state.level<13?5:capacity
const key='calleSol-v1'
const unlock=[1,1,1,2,2,3,4,5,6,6,7,8,9,10,11,12,13,14]
const lessons=['','Pierwsze słowa','Dwa nowe słowa','Pary','Dos · 2','Większe zakupy','Większy wybór','Tres · 3','Trzy sztuki','Ze słuchu','Cuatro · 4','Dłuższe zdania','Zmiana decyzji','Cinco · 5','Pełna taca','Finał']
const price=[0,35,55,65,75,85]
const pick=a=>a[Math.floor(Math.random()*a.length)]
function blank(){
 return {level:1,xp:0,stars:0,trial:0,errors:0,count:0,order:null,last:'',stats:Array.from({length:unlock.length},()=>({seen:false,hits:0,misses:0,score:0,last:-1}))}
}
function loadTrip(){
 try{const data=JSON.parse(localStorage.getItem(key));if(data?.places?.length===stops.length){
   for(const p of data.places){
     if(p && p.stats.length<unlock.length){
       p.stats.push(...blank().stats.slice(p.stats.length))
       p.order=null
     }
   }
   return data
 }}catch{}
 return {active:0,places:stops.map((_,i)=>i?null:blank()),cash:0,combo:0,best:0,gentle:true,voice:true,auto:true,speed:1,bought:[]}
}
const trip=loadTrip()
let state=trip.places[trip.active]
const here=()=>stops[trip.active]
const menu=()=>unlock.flatMap((l,i)=>l<=state.level?[i]:[])
const test=()=>state.stars<5&&state.level%3===0&&state.xp===30
const needed=()=>trip.gentle?3:5
const mark=s=>'★'.repeat(s.stars)+'☆'.repeat(5-s.stars)
const ready=i=>!!trip.places[i-1]?.stars && trip.cash>=price[i]
function visit(i){
 if(!trip.places[i]){
   if(!ready(i))return false
   trip.cash-=price[i]
   trip.places[i]=blank()
 }
 trip.active=i
 state=trip.places[i]
 return true
}
function save(){
 try{localStorage.setItem(key,JSON.stringify(trip))}
 catch{$('audioNotice').textContent='Postęp zostanie tylko na tej karcie.'}
}
const quantity=(i,n)=>n===1?here().single[i]:(numbers[n]+' ')+here().many[i]
const count=(a,i)=>a.filter(x=>x===i).length
const signature=a=>a.slice().sort().join()
function describe(list){
 const parts=[...new Set(list)].map(i=>quantity(i,count(list,i)))
 return parts.length===1?parts[0]:parts.slice(0,-1).join(', ')+' y '+parts.at(-1)
}
function showSpanish(i){
 const stat=state.stats[i]
 return !stat.hits || !!stat.retry
}
function shelf(all,target){
 if(all.length<=9)return state.level<5?all:shuffle(all)
 const required=[...new Set(target)]
 const rest=shuffle(all.filter(i=>!required.includes(i)))
 return shuffle([...required,...rest.slice(0,9-required.length)])
}
function generate(){
 const l=state.level, all=menu(), stats=state.stats
 const first=all.find(i=>!stats[i].seen)
 const limit=numberLevel.findLastIndex(level=>level<=l)
 const number=first===undefined && (trip.learned||0)<limit ? (trip.learned||0)+1 : 0
 const intro=first!==undefined || !!number
 const easy=state.errors>=2&&!test()
 const task={hint:false,test:!intro&&test(),number,intro,listen:false}
 const weak=all.filter(i=>stats[i].seen&&stats[i].score<2&&stats[i].last<state.count-1)
 const overdue=all.filter(i=>state.count-stats[i].last>9)
 const retry=all.filter(i=>stats[i].retry && stats[i].last<state.count-1)
 const pool=retry.length?retry:weak.length&&Math.random()<.7?weak:overdue.length?overdue:all
 let a=first??pick(pool)
 if(!intro&&String(a)===state.last)a=pick(all.filter(i=>i!==a))
 let target=[a]
 const b=pick(all.filter(i=>i!==a))
 if(number)target=Array(number).fill(a)
 if(!intro&&!easy){
   if(limit>1 && (task.test||Math.random()<.58)){
     const n=Math.random()<.45?limit:2+Math.floor(Math.random()*(limit-1))
     target=Array(n).fill(a)
   }
   if(task.test||l>=7||(l>=3&&Math.random()<.55))target.push(b)
   if(l>=10&&target.length<traySize()&&Math.random()<.55)
     target.push(pick(all.filter(i=>!target.includes(i))))
   if(signature(target)===state.last){
     const replacement=pick(all.filter(i=>!target.includes(i)))
     if(replacement!==undefined)target=target.map(i=>i===a?replacement:i)
   }
   task.listen=(task.test&&state.trial===needed()-1)||(l>=9&&state.count%(l>=13?2:4)===0)

 }
 let words=describe(target)
 if(!trip.active&&!intro&&!easy&&l>=10&&state.count%4===2){
   target=[0,6,2]
   words='un café con leche y un cruasán'
 }
 let text=pick([words+', por favor.','Quiero '+words+'.','¿Me das '+words+'?','Para mí, '+words+'.','Me gustaría pedir '+words+'.'].slice(0,Math.min(l,5)))
 if(number)text=(number===1?'Uno. ':'')+words+', por favor.'
 else if(intro)text=here().single[a]+', por favor.'
 else if(!easy&&l>=12&&state.count%4===3)text='Quiero '+here().single[pick(all.filter(i=>!target.includes(i)))]+'… Mejor '+words+'.'
 if(state.stars===4&&task.test&&state.trial>=needed()-1){
   target=trip.active?[0,1,1,8]:[0,6,8,2]
   text='Buenos días. Quiero '+(trip.active?describe(target):'un café con leche, un chocolate y un cruasán')+', por favor.'
 }
 return {...task,target,buttons:shelf(all,target),text:text[0].toUpperCase()+text.slice(1)}
}
function customer(order){
 if(order.test)return 1
 const id=state.count%4
 // Alba's original phrases cover the first nine products, up to three of each.
 if(id!==2)return id
 const extended=order.number || order.target.some(i=>i>=9 || count(order.target,i)>3)
   || here().single.slice(9).some(item=>order.text.toLowerCase().includes(item+'…'))
 return extended?(state.count%8===2?3:0):2
}
function shuffle(items){
 const result=items.slice()
 for(let i=result.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   const item=result[i]
   result[i]=result[j]
   result[j]=item
 }
 return result
}
function difference(expected,actual){
 const missing=expected.slice(),extra=[]
 for(const i of actual){
   const j=missing.indexOf(i)
   if(j<0)extra.push(i)
   else missing.splice(j,1)
 }
 return {missing,extra}
}
function settle(order,actual){
 const {missing,extra}=difference(order.target,actual)
 const ok=!missing.length&&!extra.length
 const result={ok,missing,extra,cash:0,xp:0,news:''}
 state.count++
 state.last=signature(order.target)
 state.order=null
 if(order.hint)return {...result,news:'Trening • bez nagród i kar'}
 if(order.number){
   if(ok)trip.learned=order.number
   return {...result,news:ok?'¡Muy bien! '+numbers[order.number]+' = '+order.number:'Spróbuj ponownie. Policz obrazki na tacy.'}
 }
 if(order.intro){
   const stat=state.stats[order.target[0]]
   stat.seen=true
   stat.last=state.count
   return {...result,news:ok?'Nowe słowo w albumie!':'Spójrz na obrazek. To była nauka bez kary.'}
 }
 for(const i of new Set([...order.target,...extra])){
   const stat=state.stats[i]
   stat.last=state.count
   if(missing.includes(i)||extra.includes(i)){
     stat.retry=true
     stat.misses++
     stat.score=Math.max(0,stat.score-1)
   }else if(ok){
     stat.retry=false
     stat.hits++
     stat.score=Math.min(5,stat.score+1)
   }
 }
 if(!ok){
   state.errors++
   trip.combo=0
   if(!trip.gentle){
     result.cash=-Math.min(3,trip.cash)
     result.xp=state.stars===5?0:-Math.min(10,state.xp)
     state.xp+=result.xp
   }
   state.trial=0
   result.news=order.test?'Próba przerwana. Spróbuj jeszcze raz!':'Klientka odchodzi. Popatrz, o co prosiła.'
 }else{
   state.errors=0
   trip.best=Math.max(trip.best,++trip.combo)
   result.cash=3+actual.length+Math.min(5,Math.floor(trip.combo/3))
   if(trip.combo%5===0){result.cash+=5;result.news='Premia za serię! +5 €'}
   if(order.test){
     if(++state.trial>=needed()){
       state.trial=0
       state.stars++
       result.star=true
       result.cash+=20
       result.news='★ '+state.stars+'/5 • premia 20 €'
       if(state.stars<5){state.level++;state.xp=0}
       else result.news='Pięć gwiazdek! '+here().name+' ukończone.'
     }else result.news='Próba • '+state.trial+'/'+needed()
   }else if(state.stars<5){
     result.xp=10
     state.xp+=10
     if(test())result.news='Teraz próba o gwiazdkę!'
     else if(state.xp>=30){
       state.level++
       state.xp=0
       result.news='Poziom '+state.level+' • '+lessons[state.level]
     }
   }
 }
 trip.cash+=result.cash
 return result
}
