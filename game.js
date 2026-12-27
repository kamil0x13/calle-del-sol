const $=id=>document.getElementById(id)
const names=['Lucía','Inés','Alba','Sofía']
const captions={
 café:'kawa',agua:'woda',cruasán:'rogalik',manzana:'jabłko',zumo:'sok',
 pan:'chleb',leche:'mleko',té:'herbata',chocolate:'czekolada',
 pera:'gruszka',plátano:'banan',naranja:'pomarańcza',fresa:'truskawka',limón:'cytryna',
 sandía:'arbuz',cereza:'czereśnia',piña:'ananas',melocotón:'brzoskwinia',
 lápiz:'ołówek',libro:'książka',mochila:'plecak',regla:'linijka',goma:'gumka',
 cuaderno:'zeszyt',pincel:'pędzel',bolígrafo:'długopis',sobre:'koperta',
 pelota:'piłka',oso:'miś',coche:'samochód',cometa:'latawiec',robot:'robot',
 tren:'pociąg',tambor:'bębenek',muñeca:'lalka',cohete:'rakieta',
 camiseta:'koszulka',vestido:'sukienka',gorra:'czapka z daszkiem',calcetín:'skarpetka',
 falda:'spódnica',zapato:'but',bufanda:'szalik',guante:'rękawiczka',chaqueta:'kurtka',
 cubo:'wiaderko',pala:'łopatka',sombrilla:'parasol plażowy',toalla:'ręcznik',
 flotador:'koło do pływania',concha:'muszla',barco:'łódka',
 'estrella de mar':'rozgwiazda','tabla de surf':'deska surfingowa'
}
function picture(i,place=trip.active){
 const pl=i>=9?additions[place*9+i-9][1]:captions[stops[place].words[i]]
 return icon(i,place)+'<span class="caption" lang="pl">'+pl+'</span>'
}
const scenes=['plaza.svg','madrid.svg','malaga.svg']
const modal=document.querySelector('dialog')
const seals=()=>trip.places.filter(p=>p?.stars).length
const availableNext=()=>trip.places.findIndex(s=>!s)
const gifts=[
 ['Kwiaty','🌻',20],['Kot na ladzie','🐈',45],['Kolorowe lampki','💡',60],['Papuga','🦜',75],['Złota korona','👑',120]
]
let tray=[],order,done=false,speaker,phrase,offer=false
cafeSpeech.enabled=trip.auto
cafeSpeech.speed=trip.speed
cafeSpeech.alternate=!!trip.alternate
$('silent').onclick=()=>{
 trip.auto=trip.voice=false
 cafeSpeech.enabled=false
 if($('reveal'))$('order').textContent=phrase
 $('welcome').close()
 save()
}
function react(mood,text,read=true){
 $('scene').dataset.mood=mood
 $('guest').innerHTML=guest(speaker,mood)
 $('order').textContent=phrase=text
 if(read)cafeSpeech.say(text,speaker)
}
function header(){
 document.querySelector('h1').textContent=here().name
 $('city').textContent=here().city
 document.body.style.setProperty('--stripe',here().color)
 $('scene').style.backgroundImage='url('+scenes[Math.floor(trip.active/2)]+')'
 $('postcard').style.backgroundImage=$('scene').style.backgroundImage
 $('money').textContent=trip.cash
 $('level').textContent='Poziom '+state.level
 $('xp').textContent=state.stars===5?'Brawo!':test()?state.trial+'/'+needed()+' ✓':state.xp+'/30 XP'
 $('fill').style.width=(test()?100*state.trial/needed():100*state.xp/30)+'%'
 $('stars').textContent=mark(state)
 const next=availableNext()
 $('map').classList.toggle('ready',next>0&&ready(next))
 $('goal').textContent=test()?'Próba o gwiazdkę':state.stars===5?'Komplet!':!state.stars?'Zdobądź pierwszą ★':'Dalej · '+(state.level%3===0?'Próba':lessons[state.level+1])
 $('combo').textContent='🔥 Seria '+trip.combo
 $('decor').innerHTML=trip.bought.filter(i=>i!==2&&i!==4).map(i=>'<span>'+gifts[i][1]+'</span>').join('')
 $('scene').classList.toggle('lights',trip.bought.includes(2))
 $('scene').classList.toggle('royal',trip.bought.includes(4))
}
function renderTray(){
 $('items').innerHTML=Array.from({length:traySize()},(_,j)=>j<tray.length?`<button ${done?'disabled':''} aria-label="Usuń ${here().words[tray[j]]}">${icon(tray[j])}</button>`:'<button disabled aria-label="Puste miejsce"></button>').join('')
 Array.from($('items').children).forEach((el,j)=>el.onclick=()=>{tray.splice(j,1);renderTray()})
 $('undo').disabled=done||!tray.length
 $('serve').disabled=!done&&!tray.length
 for(const el of $('products').children)el.disabled=done||tray.length===traySize()
}
function showHint(){
 order.hint=true
 $('order').textContent=order.text
 $('clue').innerHTML=order.target.map(i=>icon(i)).join('')
 $('status').textContent='Trening bez nagród i kar. Dopasuj tacę do obrazków.'
 save()
}
function start(read=true){
 done=offer=false
 tray=[]
 order=state.order??generate()
 state.order=order
 save()
 header()
 speaker=customer(order)
 $('name').textContent=order.test?'★ Inés':names[speaker]
 $('reward').replaceChildren()
 react('neutral',order.text,read)
 $('clue').innerHTML='<button title="Trening bez nagród i kar">Podpowiedź · trening</button>'
 $('clue').firstChild.onclick=showHint
 $('serve').textContent='Podaj →'
 $('status').textContent=order.test?'Próba o gwiazdkę • '+(state.trial+1)+' z '+needed():'Kliknij obrazek, a potem „Podaj”. Kliknięcie na tacy usuwa produkt.'
 if(order.listen&&cafeSpeech.enabled){
   $('order').innerHTML='<button id="reveal">♫ Pokaż tekst</button>'
   $('reveal').onclick=()=>{$('order').textContent=phrase;order.listen=false;save()}
 }
 if(order.number){
   const n=order.number
   $('clue').innerHTML='<b class="number">'+n+' · '+numbers[n]+'</b>'+order.target.map(i=>icon(i)).join('')
   $('status').textContent='Policz obrazki. Kliknij produkt '+(n===1?'raz':n+' razy')+' i podaj. Bez kar.'
 }else if(order.intro){
   $('clue').innerHTML=icon(order.target[0])+'<span>Nowe słowo</span>'
   $('status').textContent='Kliknij podświetlony obrazek i podaj. Tu nie tracisz punktów.'
 }else if(order.hint)showHint()
 const available=order.buttons??menu()
 $('products').style.setProperty('--count',available.length)
 $('products').dataset.size=available.length
 $('products').innerHTML=available.map(i=>`<button class="${order.intro&&i===order.target[0]?'focus':''}" lang="es" aria-label="${here().words[i]}">${picture(i)}${showSpanish(i)?here().words[i]:''}</button>`).join('')
 Array.from($('products').children).forEach((el,i)=>el.onclick=()=>{
   const p=available[i]
   tray.push(p);renderTray()
   if(trip.voice)cafeSpeech.product(here().words[p])
 })
 renderTray()
}
function complaint(extra,missing){
 const i=extra[0]??missing[0]
 if(!extra.length){
   const n=count(missing,i)
   return (n===1?'Me falta ':'Me faltan ')+quantity(i,n)+'.'
 }
 const n=count(order.target,i)
 if(n)return 'Solo pedí '+quantity(i,n)+'.'
 return 'No he pedido eso. Quería '+describe(order.target)+'.'
}
$('listen').onclick=()=>cafeSpeech.say(phrase,speaker,true)
$('undo').onclick=()=>{tray.pop();renderTray()}
$('serve').onclick=()=>{
 if(done){if(offer)showMap();else start();return}
 if(!tray.length)return
 done=true
 const r=settle(order,tray)
 save()
 const thanks=['¡Perfecto! ¡Muchas gracias!','¡Genial, gracias!','¡Qué bien! ¡Mil gracias!','¡Justo lo que quería! Gracias.']
 const practice=order.intro||order.hint
 if(r.ok){
   react('happy',r.star?'¡Excelente! Te doy una estrella.':thanks[speaker])
   $('clue').textContent=practice?'¡Muy bien!':'+'+r.cash+' €'+(r.xp?'   +'+r.xp+' XP':'')
 }else{
   react(practice||trip.gentle?'sad':'angry',practice?'Quería '+describe(order.target)+'.':complaint(r.extra,r.missing))
   $('clue').innerHTML=order.target.map(i=>icon(i)).join('')
   $('guest').classList.add('leaving')
 }
 const result=document.createElement('span')
 result.className=r.ok?'won':'lost'
 result.textContent=practice?(order.number?numbers[order.number]:order.intro?here().words[order.target[0]]:'Trening'):r.ok?(r.star?'★ Brawo!':'+'+r.cash+' €'):trip.gentle?'0 €':r.cash+' €  ·  '+r.xp+' XP'
 $('reward').replaceChildren(result)
 if(r.ok&&(r.star||(!practice&&trip.combo%5===0)))celebrate()
 const next=availableNext()
 offer=!!(r.star&&state.stars===1)
 $('status').textContent=r.news||('Jeszcze '+(5-trip.combo%5)+' do premii za serię.')
 if(offer)$('status').textContent=next<0?'Masz komplet pieczątek! Otwórz mapę.':'Nowa pieczątka! Na mapie czeka '+stops[next].name+'.'
 if(r.star&&trip.places.every(p=>p?.stars===5)){
   offer=true
   $('status').textContent='¡Bravo! Wszystkie 30 gwiazdek jest Twoje!'
 }
 header()
 renderTray()
 $('serve').textContent=offer?'Mapa →':'Dalej →'
}
function celebrate(){
 for(let i=0;i<24;i++){
   const dot=document.createElement('i')
   dot.className='confetti'
   dot.style.cssText='left:'+Math.random()*98+'%;background:'+pick(['#f5465e','#ffca26','#0a977f','#91deff'])+';animation-delay:'+Math.random()*.55+'s'
   $('scene').append(dot)
   setTimeout(()=>dot.remove(),2300)
 }
}
function panel(title,html,wide=false){
 cafeSpeech.stop()
 modal.classList.toggle('wide',wide)
 $('content').innerHTML='<h2>'+title+'</h2>'+html
 if(!modal.open)modal.showModal()
 modal.scrollTop=0
}
$('close').onclick=()=>{cafeSpeech.stop();modal.close()}
modal.oncancel=()=>cafeSpeech.stop()
modal.onclose=()=>{if(offer){offer=false;$('serve').textContent='Dalej →'}}
function showMap(){
 const total=seals()
 const message=trip.places.every(p=>p?.stars===5)?'🏆 ¡Enhorabuena! Cała trasa ukończona. Masz 30 gwiazdek i 108 słów w albumie.':total===6?'¡Enhorabuena! Masz wszystkie pieczątki. Zdobądź po pięć gwiazdek w każdym miejscu.':'Pierwsza gwiazdka daje pieczątkę. Z nią i monetami otworzysz kolejne miejsce.'
 panel('☀ Calle del Sol',`<div class="summary"><span>Pieczątki ${total}/6</span><span>${trip.cash} €</span></div><p>${message}</p><div id="route"></div>`,true)
 scenes.forEach((image,j)=>{
   const city=document.createElement('section')
   city.innerHTML=`<h3 style="background-image:url(${image})"><span>${stops[j*2].city}</span></h3>`
   $('route').append(city)
   for(const i of [j*2,j*2+1]){
     const place=trip.places[i],stop=stops[i],btn=document.createElement('button')
     const label=place?(i===trip.active?'Tu jesteś':'Odwiedź'):ready(i)?'Otwórz · '+price[i]+' €':!trip.places[i-1]?.stars?'★ w '+stops[i-1].name:'Brakuje '+(price[i]-trip.cash)+' €'
     btn.disabled=!place&&!ready(i)
     btn.className=i===trip.active?'current':place?'open':''
     btn.innerHTML=`${place?.stars?'<i class="seal">✓</i>':''}${icon([0,5,2,8,2,2][i],i)}<div><strong>${stop.name}</strong><small>${stop.tag} · ${place?.stats.filter(s=>s.seen).length||0}/18</small>${place?'<b>'+mark(place)+'</b>':'<b>'+price[i]+' €</b>'}</div><span>${label}</span>`
     btn.onclick=()=>{
       if(!visit(i))return
       if(btn.className==='current'&&!done){modal.close();return}
       offer=false
       modal.close()
       start()
     }
     city.append(btn)
   }
 })
}
$('map').onclick=showMap
$('goals').onclick=()=>{
 panel('Gwiazdy • '+here().name,`<div class="summary">${mark(state)} · Poziom ${state.level}</div>
 <p>Trzy samodzielne trafienia dają poziom. Co trzeci poziom przychodzi Inés. Obsłuż ją poprawnie ${needed()} razy z rzędu, aby zdobyć gwiazdkę i 20 €.</p>
 <p>Rekord serii: ${trip.best}. Co pięć trafień dostajesz dodatkowe 5 €.</p>
 <button id="travel">Zobacz mapę →</button><br><br>`+
 lessons.slice(1).map((label,i)=>`<div class="step ${state.level===i+1?'here':''}">${i+1}. ${label} ${i%3===2?'★':''} ${state.level>i+1||state.stars===5?'✓':''}</div>`).join(''))
 $('travel').onclick=showMap
}
$('help').onclick=()=>{
 panel('Jak grać?',`<button id="audioTools">Sprawdź dźwięk</button><p>Posłuchaj i kliknij obrazki. Dwie sztuki? Kliknij dwa razy. Zdejmij przedmiot, klikając go na tacy. Masz jedną próbę.</p>
 <p>Na półce mieści się do 9 z 18 produktów. Hiszpański podpis znika po trafieniu i wraca po pomyłce. Nowe słowa, liczby i podpowiedzi to nauka bez nagród i kar. „Powtórz” możesz naciskać do woli.</p>
 <label><input id="gentle" type="checkbox"> Łagodna gra</label>
 <small>Włączona • błąd przerywa serię, próba trwa 3 zamówienia.<br>Wyłączona • tracisz też do 3 € i 10 XP, próba trwa 5 zamówień.</small>
 <label><input type="checkbox" id="auto"> Czytaj dialogi</label>
 <label><input type="checkbox" id="voice"> Wymawiaj nazwy obrazków</label>
 <label>Tempo <select id="speed"><option value="0.8">Wolniej</option><option value="1">Normalnie</option><option value="1.15">Szybciej</option></select></label>
 <p><button id="testVoice">♫ Test głosu</button></p>
 <label><input id="alternate" type="checkbox"> Alternatywny głos systemowy (awaryjny)</label>
 <small id="voiceReport" role="status"></small>
 <p><small>Podróż zapisuje się w tej przeglądarce.</small></p>`)
 $('voiceReport').textContent='Gra ma własne nagrania AI. Jeśli nic nie słyszysz, sprawdź głośność multimediów i wybierz „Sprawdź dźwięk”.'
 $('audioTools').onclick=audioTools
 $('testVoice').onclick=()=>cafeSpeech.say('¡Hola! Un café, por favor.',0,true)
 $('alternate').checked=cafeSpeech.alternate
 $('alternate').onchange=e=>{
   trip.alternate=cafeSpeech.alternate=e.target.checked
   save()
   cafeSpeech.testSystem()
 }
 for(const id of ['auto','voice','gentle']){
   $(id).checked=trip[id]
   $(id).onchange=e=>{
     trip[id]=e.target.checked
     if(id==='auto'){
       cafeSpeech.enabled=trip.auto
       if(trip.auto)cafeSpeech.say(phrase,speaker)
       else if($('reveal'))$('order').textContent=phrase
     }
     if(id==='gentle'){
       for(const p of trip.places)if(p)p.trial=0
       header()
       if(!done&&order.test)$('status').textContent='Próba o gwiazdkę • 1 z '+needed()
     }
     save()
   }
 }
 $('speed').value=trip.speed
 $('speed').onchange=e=>{cafeSpeech.speed=trip.speed=Number(e.target.value);save()}
}
function shop(){
 panel('Pamiątki',`<div class="summary">Portfel · ${trip.cash} €</div><p>Ozdoby zostają z Tobą w każdym mieście. Monety przydadzą się też na mapie.</p>`)
 gifts.forEach(([name,emoji,cost],i)=>{
   const owned=trip.bought.includes(i)
   const btn=document.createElement('button')
   btn.className='buy'
   btn.textContent=emoji+' '+name+' · '+(owned?'Masz ✓':cost+' €')
   btn.disabled=owned||trip.cash<cost
   btn.onclick=()=>{trip.cash-=cost;trip.bought.push(i);save();header();shop()}
   $('content').append(btn)
 })
}
$('shop').onclick=shop
function album(place){
 const seen=trip.places.reduce((sum,p)=>sum+(p?.stats.filter(s=>s.seen).length||0),0)
 panel('Słowa · '+seen+'/108','<button id="review">♫ Powtórka ze słuchu</button><p>Kliknij obrazek i posłuchaj. Gwiazdki pokazują, jak często trafiasz.</p><div id="tabs"></div><div id="cards"></div>')
 $('review').disabled=seen<3
 if(seen<3)$('review').textContent='Powtórka od 3 słów'
 $('review').onclick=review
 trip.places.forEach((p,i)=>{
   if(!p)return
   const tab=document.createElement('button')
   tab.textContent=stops[i].name
   if(i===place)tab.className='selected'
   tab.onclick=()=>album(i)
   $('tabs').append(tab)
 })
 stops[place].words.forEach((word,i)=>{
   const card=document.createElement('button')
   const stat=trip.places[place].stats[i]
   card.disabled=!stat.seen
   card.innerHTML=card.disabled?'?':picture(i,place)+word+'<br><small>'+'★'.repeat(stat.score)+'☆'.repeat(5-stat.score)+'</small>'
   card.onclick=()=>cafeSpeech.say(word,speaker,true)
   $('cards').append(card)
 })
}
$('album').onclick=()=>album(trip.active)
let testContext
function audioTools(){
 panel('Sprawdź dźwięk',`
 <p>Dotknij po kolei trzech przycisków. Po każdym odczekaj kilka sekund.</p>
 <div style="display:flex;flex-wrap:wrap;gap:10px">
 <button id="tone">1. Sygnał</button><button id="polish">2. Polski (system)</button>
 <button id="spanish">3. Hiszpański (MP3)</button></div>
 <label><input id="alternate" type="checkbox"> Alternatywny głos systemowy (awaryjny)</label>
 <p>Przeglądarka zgłasza start i koniec, ale nie wie, czy było słychać dźwięk. Zaznacz, co słyszysz.</p>
 <div id="heard" style="display:flex;gap:10px;flex-wrap:wrap">
 <label><input type="checkbox" value="sygnał">Sygnał</label>
 <label><input type="checkbox" value="PL">Polski</label>
 <label><input type="checkbox" value="ES">Hiszpański</label></div>
 <button id="copyReport">Kopiuj raport</button>
 <pre id="soundLog" style="white-space:pre-wrap;overflow-wrap:anywhere;font:13px/1.35 monospace;background:#fffaf0;padding:10px;border-radius:12px;user-select:text"></pre>
 <small>Raport jest tylko tutaj. Możesz go skopiować lub zrobić zrzut ekranu.</small>`)
 cafeSpeech.log()
 $('tone').onclick=async()=>{
   cafeSpeech.stop()
   try{
     const Context=window.AudioContext||window.webkitAudioContext
     testContext??=new Context()
     const ctx=testContext
     cafeSpeech.log('Sygnał: '+ctx.state)
     if(ctx.state!=='running')await ctx.resume()
     const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime
     osc.frequency.setValueAtTime(523,t)
     osc.frequency.setValueAtTime(659,t+.32)
     gain.gain.setValueAtTime(0,t)
     gain.gain.linearRampToValueAtTime(.12,t+.03)
     gain.gain.linearRampToValueAtTime(0,t+.75)
     osc.connect(gain).connect(ctx.destination)
     osc.onended=()=>{osc.disconnect();gain.disconnect();cafeSpeech.log('Sygnał: koniec, '+ctx.state)}
     osc.start(t)
     osc.stop(t+.76)
   }catch(e){cafeSpeech.log('Sygnał: '+e.name)}
 }
 $('polish').onclick=cafeSpeech.polish
 $('spanish').onclick=()=>cafeSpeech.say('¡Hola! Un café, por favor.',0,true)
 $('alternate').checked=cafeSpeech.alternate
 $('alternate').onchange=e=>{
   trip.alternate=cafeSpeech.alternate=e.target.checked
   save()
   cafeSpeech.testSystem()
 }
 $('copyReport').onclick=async()=>{
   const heard=Array.from($('heard').querySelectorAll('input:checked'),el=>el.value)
   const answer='Zaznaczone: '+(heard.join(', ')||'brak')
   const btn=$('copyReport')
   try{
     await navigator.clipboard.writeText(cafeSpeech.diagnostics()+'\n'+answer)
     btn.textContent='Skopiowano ✓'
   }catch{
     btn.textContent='Zaznacz tekst lub zrób zrzut'
     $('soundLog').textContent=cafeSpeech.diagnostics()+'\n'+answer
   }
 }
}
if(new URLSearchParams(location.search).get('audio')==='1'){
 start(false)
 audioTools()
}else if(cafeSpeech.android || typeof recordedSpeech!=='undefined'){
 // Run speak() inside the first real tap, even if getVoices() is still empty.
 const welcome=$('welcome')
 welcome.querySelector('button').textContent='Zaczynamy z dźwiękiem →'
 welcome.querySelector('button').onclick=()=>{
   if(!trip.auto&&!trip.voice)trip.voice=true
   trip.auto=cafeSpeech.enabled=true
   welcome.close()
   cafeSpeech.say(phrase,speaker)
   save()
 }
 welcome.oncancel=e=>e.preventDefault()
 start(false)
 welcome.showModal()
}else start()
function review(){
 const all=[]
 trip.places.forEach((place,j)=>place?.stats.forEach((stat,i)=>{
   if(stat.seen)all.push({i,j,word:stops[j].words[i],score:stat.score})
 }))
 const deck=shuffle(all).sort((a,b)=>a.score-b.score).slice(0,5)
 let turn=0,points=0
 function question(){
   if(turn===deck.length){
     panel('¡Bravo!',`<div class="summary">Rozpoznane słowa · ${points}/${deck.length}</div><p>Jeszcze jedna runda?</p><button id="review">Jeszcze raz</button> <button id="back">Album</button>`)
     $('review').onclick=review
     $('back').onclick=()=>album(trip.active)
     return
   }
   const goal=deck[turn]
   const choices=shuffle([goal,...shuffle(all.filter(x=>x!==goal)).slice(0,2)])
   panel('Posłuchaj · '+(turn+1)+'/'+deck.length,`<button id="again">♫ Powtórz</button> <button id="showWord">Pokaż słowo</button><p id="question">Wybierz obrazek.</p><div id="choices"></div><button hidden id="nextWord">Dalej →</button>`)
   $('again').onclick=()=>cafeSpeech.say(goal.word,speaker,true)
   $('showWord').onclick=()=>{$('question').textContent=goal.word}
   $('question').lang='es'
   $('again').click()
   choices.forEach(item=>{
     const btn=document.createElement('button')
     btn.innerHTML=picture(item.i,item.j)
     btn.setAttribute('aria-label',item.word)
     btn.onclick=()=>{
       const right=item===goal
       if(right)points++
       else btn.classList.add('wrong')
       Array.from($('choices').children).forEach((el,k)=>{
         el.disabled=true
         if(choices[k]===goal){el.classList.add('right');el.append('✓')}
       })
       $('question').textContent=(right?'¡Muy bien! ':'')+goal.word
       $('again').click()
       $('nextWord').hidden=false
       $('nextWord').onclick=()=>{turn++;question()}
     }
     $('choices').append(btn)
   })
 }
 question()
}
