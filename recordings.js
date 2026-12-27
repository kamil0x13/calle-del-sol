// Each pack contains MP3 clips indexed by speaker and Spanish text.
const recordedSpeech = (() => {
  const voices = Array.from({length:4},()=>new Map())
  const pending = new Map()
  const playing = new Set()
  let context
  const normalize = text => text.toLowerCase().replace(/[^a-záéíóúüñ]+/g,' ').trim()
  function register(rows){
    rows.forEach((row,i)=>{
      for(const [text,mp3] of Object.entries(row))voices[i].set(normalize(text),mp3)
    })
  }
  function resolve(text,id){
    const key=normalize(text), voice=voices[id]
    // Inés also narrates the vocabulary album.
    const whole=voice.get(key)||voices[1].get(key)
    if(whole)return [whole]
    const words=key.split(' '), clips=[]
    for(let i=0;i<words.length;){
      let end=words.length
      while(end>i && !voice.has(words.slice(i,end).join(' ')))end--
      if(end===i)return null
      clips.push(voice.get(words.slice(i,end).join(' ')))
      i=end
    }
    return clips
  }
  function load(shop){
    if(!pending.has(shop)){
      const script=document.createElement('script')
      const request=new Promise((ok,fail)=>{
        script.onload=ok
        script.onerror=()=>fail(Error('Nie udało się pobrać '+script.src))
        script.src='shop'+shop+'-audio.js?v=words18'
        document.head.append(script)
      })
      pending.set(shop,request.catch(e=>{pending.delete(shop);script.remove();throw e}))
    }
    return pending.get(shop)
  }
  function stop(){
    for(const node of playing){
      node.onended=null
      node.stop()
      node.disconnect()
    }
    playing.clear()
  }
  async function play(text,id,speed,active,finish){
    // Resume synchronously with the user's tap, before any network or decoding work.
    context ||= new (window.AudioContext||window.webkitAudioContext)()
    const ready=context.resume()
    let clips=resolve(text,id)
    const shop=stops.findIndex(s=>s.words.includes(normalize(text)))
    const pack=shop<0?trip.active:shop
    if(!clips && pack){
      await Promise.all([ready,load(pack)])
      clips=resolve(text,id)
    }else await ready
    if(!active())return
    if(!clips)throw Error('Brak nagrania: '+text)
    const buffers=await Promise.all(clips.map(mp3=>{
      const bytes=Uint8Array.from(atob(mp3),c=>c.charCodeAt(0))
      return context.decodeAudioData(bytes.buffer)
    }))
    if(!active())return
    let time=context.currentTime+.02
    for(const buffer of buffers){
      const node=context.createBufferSource()
      node.buffer=buffer
      node.playbackRate.value=speed
      node.connect(context.destination)
      playing.add(node)
      node.onended=()=>{
        node.disconnect()
        playing.delete(node)
        if(!playing.size && active())finish()
      }
      node.start(time)
      time+=buffer.duration/speed
    }
  }
  return {register,resolve,play,stop}
})()
function registerSpanish(rows){recordedSpeech.register(rows)}
