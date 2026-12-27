const cafeSpeech = (() => {
  const synth = window.speechSynthesis
  const notice = document.getElementById('audioNotice')
  const replay = document.getElementById('listen')
  const profiles = [
    {name:'Elvira', rate:.88, pitch:1},
    {name:'Dalia', rate:.84, pitch:.97},
    {name:'Salome', rate:.92, pitch:1.07},
    {name:'Elena', rate:.89, pitch:.93}
  ]
  let current, timer, enabled=true, speed=1, waited=false
  const spanish=()=>synth?.getVoices().filter(v=>/^es([-_]|$)/i.test(v.lang)) || []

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
    clearTimeout(timer)
    current=null
    replay.classList.remove('speaking')
    synth?.cancel()
  }
  function speak(job){
    // Invalidate the previous utterance before cancel() can fire its callbacks.
    if(current)stop()
    if(!synth){
      notice.textContent='Brak syntezy mowy. Spróbuj w Edge lub Chrome.'
      return
    }
    current=job
    function play(){
      if(current!==job || job.utterance)return
      clearTimeout(timer)
      waited=true
      const voices=spanish()
      const chosen=cast(voices)[job.id]
      const profile=profiles[job.id]
      const u=job.utterance=new SpeechSynthesisUtterance(job.text)
      if(chosen)u.voice=chosen
      u.lang=chosen?.lang || 'es-ES'
      u.rate=profile.rate*speed
      u.pitch=voices.length>=4 ? 1 : profile.pitch
      function finish(error){
        if(current!==job)return
        clearTimeout(timer)
        current=null
        replay.classList.remove('speaking')
        if(error){
          notice.textContent=error==='not-allowed' ? 'Kliknij w grę, aby włączyć dźwięk.' : 'Nie udało się odtworzyć głosu. Sprawdź internet i kliknij „Powtórz”.'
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
      u.onstart=()=>{
        if(current!==job)return
        started=true
        notice.textContent=''
        if(!job.product)replay.classList.add('speaking')
      }
      u.onend=()=>finish()
      u.onerror=e=>{
        if(current!==job)return
        if(!started && !job.retried && ['synthesis-failed','network','voice-unavailable'].includes(e.error)){
          clearTimeout(timer)
          job.retried=true
          job.utterance=null
          timer=setTimeout(play,350)
          return
        }
        finish(e.error)
      }
      timer=setTimeout(()=>{
        if(current===job){synth.cancel();finish('timeout')}
      },15000)
      synth.speak(u)
    }
    job.play=play
    if(spanish().length || waited)play()
    else timer=setTimeout(play,2200)
  }
  synth?.addEventListener('voiceschanged',()=>{if(spanish().length)current?.play()})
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
  return {say,product,stop,get enabled(){return enabled},set enabled(value){
    enabled=value
    if(!enabled){stop();notice.textContent=''}
  },get speed(){return speed},set speed(value){speed=value}}
})()
