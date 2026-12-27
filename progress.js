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
const key='calleSol-v1'
const unlock=[1,1,1,2,2,3,4,5,6]
const lessons=['','Pierwsze słowa','Dwa nowe słowa','Pary','Nowe słowo','Dwie sztuki','Pełna półka','Mniej podpisów','Trzy sztuki','Ze słuchu','Trzy różne rzeczy','Dłuższe zdania','Zmiana decyzji','Więcej słuchania','Mieszane zadania','Finał']
const price=[0,35,55,65,75,85]
const pick=a=>a[Math.floor(Math.random()*a.length)]
function blank(){
 return {level:1,xp:0,stars:0,trial:0,errors:0,count:0,order:null,last:'',stats:Array.from({length:9},()=>({seen:false,hits:0,misses:0,score:0,last:-1}))}
}
function loadTrip(){
 try{const data=JSON.parse(localStorage.getItem(key));if(data?.places?.length===stops.length)return data}catch{}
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
const quantity=(i,n)=>n===1?here().single[i]:(n===2?'dos ':'tres ')+here().many[i]
const count=(a,i)=>a.filter(x=>x===i).length
const signature=a=>a.slice().sort().join()
function describe(list){
 const parts=[...new Set(list)].map(i=>quantity(i,count(list,i)))
 return parts.length===1?parts[0]:parts.slice(0,-1).join(', ')+' y '+parts.at(-1)
}
function generate(){
 const l=state.level, all=menu(), stats=state.stats
 const first=all.find(i=>!stats[i].seen)
 const intro=first!==undefined&&!test()
 const easy=state.errors>=2&&!test()
 const task={hint:false,test:test(),intro,listen:false,hidden:false}
 const weak=all.filter(i=>stats[i].seen&&stats[i].score<2&&stats[i].last<state.count-1)
 const overdue=all.filter(i=>state.count-stats[i].last>9)
 const pool=weak.length&&Math.random()<.7?weak:overdue.length?overdue:all
 let a=intro?first:pick(pool)
 if(!intro&&String(a)===state.last)a=pick(all.filter(i=>i!==a))
 let target=[a]
 const b=pick(all.filter(i=>i!==a))
 if(!intro&&!easy){
   if(l>=5&&(task.test||Math.random()<.40))target.push(a)
   if(l>=8&&Math.random()<.3)target=[a,a,a]
   if(task.test||l>=7||(l>=3&&Math.random()<.55))target.push(b)
   if(l>=10&&target.length<4&&Math.random()<.5)target.push(pick(all.filter(i=>!target.includes(i))))
   if(signature(target)===state.last){
     const replacement=pick(all.filter(i=>!target.includes(i)))
     if(replacement!==undefined)target=target.map(i=>i===a?replacement:i)
   }
   task.listen=(task.test&&state.trial===needed()-1)||(l>=9&&state.count%(l>=13?2:4)===0)
   task.hidden=task.test||(l>=7&&(state.count%3===1||task.listen))
 }
 let words=describe(target)
 if(!trip.active&&!intro&&!easy&&l>=10&&state.count%4===2){
   target=[0,6,2]
   words='un café con leche y un cruasán'
 }
 let text=pick([words+', por favor.','Quiero '+words+'.','¿Me das '+words+'?','Para mí, '+words+'.','Me gustaría pedir '+words+'.'].slice(0,Math.min(l,5)))
 if(intro)text=here().single[a]+', por favor.'
 else if(!easy&&l>=12&&state.count%4===3)text='Quiero '+here().single[pick(all.filter(i=>!target.includes(i)))]+'… Mejor '+words+'.'
 if(state.stars===4&&task.test&&state.trial>=needed()-1){
   target=trip.active?[0,1,1,8]:[0,6,8,2]
   text='Buenos días. Quiero '+(trip.active?describe(target):'un café con leche, un chocolate y un cruasán')+', por favor.'
 }
 return {...task,target,buttons:task.hidden?shuffle(all):all,text:text[0].toUpperCase()+text.slice(1)}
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
     stat.misses++
     stat.score=Math.max(0,stat.score-1)
   }else if(ok){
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
