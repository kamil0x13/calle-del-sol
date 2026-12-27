const cafeSpeech = (() => {
  const synth = window.speechSynthesis
  const ua=window.navigator?.userAgent || ''
  const android = /Android/i.test(ua)
  const notice = document.getElementById('audioNotice')
  const replay = document.getElementById('listen')
  const profiles = [
    {name:'Elvira', rate:.88, pitch:1},
    {name:'Dalia', rate:.84, pitch:.97},
    {name:'Salome', rate:.92, pitch:1.07},
    {name:'Elena', rate:.89, pitch:.93}
  ]
  let current, timer, enabled=true, speed=1, waited=false, alternate=false
  const spanish=()=>synth?.getVoices().filter(v=>/^es([-_]|$)/i.test(v.lang)) || []
  const events=[]
  function diagnostics(){
    const voices=synth?.getVoices()||[]
    const langs=[...new Set(spanish().map(v=>v.lang))].slice(0,6)
    return [
      'Calle del Sol · audio 3',
      [ua.match(/Android [\d.]+/)?.[0],ua.match(/Chrome\/\d+/)?.[0]].filter(Boolean).join(' ')||'Przeglądarka',
      'TTS: '+(synth?'tak':'nie')+' | głosy: '+voices.length+' | PL: '+voices.filter(v=>/^pl/i.test(v.lang)).length+' | ES: '+spanish().length,
      'Języki ES: '+(langs.join(', ')||'brak na liście'),
      'Auto: '+enabled+' | wariant: '+(alternate?2:1)+' | pauza: '+!!synth?.paused,
      ...events
    ].join('\n')
  }
  function log(event){
    if(event)events.push(event)
    if(events.length>16)events.shift()
    const output=document.getElementById('soundLog')
    if(output?.id==='soundLog')output.textContent=diagnostics()
  }
  function report(message){
    notice.textContent=message
    const test=document.getElementById('voiceReport')
    if(test)test.textContent=message
  }

  function cast(voices) {
    const pool=[...voices].sort((a,b)=>Number(b.lang==='es-ES')-Number(a.lang==='es-ES'))
    const take=i=>pool.splice(i,1)[0]
    const assigned=profiles.map(p=>{
      const i=pool.findIndex(v=>v.name.includes(p.name))
      return i<0 ? null : take(i)
    })
    return assigned.map((v,i)=>v || pool.shift() || voices[i%voices.length])
  }
  function stop(){
    if(current)log('Przerwano: '+current.text)
    clearTimeout(timer)
    current=null
    replay.classList.remove('speaking')
    if(typeof recordedSpeech!=='undefined')recordedSpeech.stop()
    synth?.cancel()
  }
  function speak(job){
    // Invalidate the previous utterance before cancel() can fire its callbacks.
    if(current)stop()
    if(!job.system && !job.lang && typeof recordedSpeech!=='undefined'){
      current=job
      log('MP3 → '+job.text)
      report('')
      if(!job.product)replay.classList.add('speaking')
      const active=()=>current===job
      function fallback(error){
        if(!active())return
        clearTimeout(timer)
        recordedSpeech.stop()
        current=null
        replay.classList.remove('speaking')
        log('MP3: '+error.message)
        systemVoice({...job})
      }
      timer=setTimeout(()=>fallback(Error('Przekroczono czas ładowania')),10000)
      recordedSpeech.play(job.text,job.id,speed,active,()=>{
        current=null
        replay.classList.remove('speaking')
        log('MP3 koniec')
      }).then(()=>{if(active())clearTimeout(timer)},fallback)
      return
    }
    systemVoice(job)
  }
  function systemVoice(job){
    if(!synth || typeof SpeechSynthesisUtterance==='undefined'){
      log('Brak API syntezy mowy')
      report('Brak syntezy mowy. Otwórz grę bezpośrednio w Chrome lub Edge.')
      return
    }
    current=job
    function play(){
      if(current!==job || job.utterance)return
      clearTimeout(timer)
      waited=true
      const voices=spanish()
      // Some Android engines work only with lang, without an explicit voice.
      const byLanguage=android?!alternate:alternate
      const chosen=job.lang||byLanguage?null:cast(voices)[job.id]
      const profile=profiles[job.id]
      const u=job.utterance=new SpeechSynthesisUtterance(job.text)
      if(chosen)u.voice=chosen
      u.lang=job.lang || chosen?.lang.replace('_','-') || 'es-ES'
      u.rate=job.lang?1:profile.rate*speed
      u.pitch=android||voices.length>=4 ? 1 : profile.pitch
      const active=()=>current===job && job.utterance===u
      const stamp=Date.now()
      const label=u.lang+' '+(chosen?(chosen.localService?'lokalny':'sieciowy'):'system')
      log(label+' → '+job.text)
      function finish(error){
        if(!active())return
        if(!error)log(label+' koniec '+(Date.now()-stamp)+' ms')
        clearTimeout(timer)
        current=null
        replay.classList.remove('speaking')
        if(error){
          report(error==='not-allowed' ? 'Dotknij „Powtórz”, aby włączyć dźwięk.' : android?'Brak głosu. Sprawdź w Androidzie „Zamiana tekstu na mowę” i pobierz język hiszpański. Potem dotknij „Powtórz”.':'Nie udało się odtworzyć głosu. Sprawdź internet i kliknij „Powtórz”.')
          if(error==='not-allowed' && !navigator.userActivation?.hasBeenActive){
            const welcome=document.getElementById('welcome')
            welcome.showModal()
            welcome.oncancel=()=>{notice.textContent='Kliknij „Powtórz”, żeby usłyszeć zamówienie.'}
            welcome.querySelector('button').onclick=()=>{
              welcome.close()
              notice.textContent=''
              if(enabled && !current) say(job.text,job.id)
            }
          }
        }
      }
      let started=false
      function fail(error){
        if(!active())return
        log(label+' błąd: '+error+' ('+(Date.now()-stamp)+' ms)')
        if(!started && !job.lang && !job.retried && error!=='not-allowed'){
          clearTimeout(timer)
          job.retried=true
          job.utterance=null
          alternate=!alternate
          const toggle=document.getElementById('alternate')
          if(toggle)toggle.checked=alternate
          synth.cancel()
          timer=setTimeout(play,250)
          return
        }
        finish(error)
        if(error==='timeout')synth.cancel()
      }
      u.onstart=()=>{
        if(!active())return
        started=true
        log(label+' start '+(Date.now()-stamp)+' ms')
        clearTimeout(timer)
        timer=setTimeout(()=>fail('timeout'),20000)
        report('')
        if(!job.product)replay.classList.add('speaking')
      }
      u.onend=()=>{
        if(!started && Date.now()-stamp<100)fail('end-without-start')
        else finish()
      }
      u.onerror=e=>fail(e.error||'synthesis-failed')
      timer=setTimeout(()=>fail('timeout'),android?3500:9000)
      try{
        if(synth.paused)synth.resume()
        synth.speak(u)
      }catch(e){
        fail(e.name==='NotAllowedError'?'not-allowed':'synthesis-failed')
      }
    }
    job.play=play
    if(job.lang || android || spanish().length || waited)play()
    else timer=setTimeout(play,2200)
  }
  synth?.addEventListener('voiceschanged',()=>{log();if(spanish().length)current?.play?.()})
  function say(text,id,manual=false){
    if(!enabled && !manual){
      if(current)stop()
      return
    }
    speak({text,id})
  }
  function product(text){
    if(current && !current.product)return
    speak({text,id:0,product:true})
  }
  function polish(){speak({text:'Dzień dobry! Słyszysz mnie?',id:0,lang:'pl-PL'})}
  function testSystem(){speak({text:'¡Hola! Un café, por favor.',id:0,system:true})}
  return {testSystem,say,product,stop,android,spanish,log,diagnostics,polish,get alternate(){return alternate},set alternate(value){alternate=value},get enabled(){return enabled},set enabled(value){
    enabled=value
    if(!enabled){stop();notice.textContent=''}
  },get speed(){return speed},set speed(value){speed=value}}
})()
