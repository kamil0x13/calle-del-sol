const assert=require('node:assert/strict')
const fs=require('node:fs')
const vm=require('node:vm')
const calls=[], timers=new Set()
let voices=[]
const synth={
 getVoices:()=>voices,
 addEventListener(type,fn){this.changed=fn},
 speak(u){calls.push(u);this.active=u},
 cancel(){this.active?.onerror({error:'canceled'});this.active=null}
}
const status={textContent:'',classList:{add(){},remove(){}}}
const speech=vm.runInNewContext(fs.readFileSync(__dirname+'/speech.js','utf8')+';cafeSpeech',{
 window:{speechSynthesis:synth},document:{getElementById:()=>status},
 SpeechSynthesisUtterance:class{constructor(text){this.text=text}},
 setTimeout(fn){timers.add(fn);return fn},clearTimeout(fn){timers.delete(fn)}
})
speech.say('old',0)
speech.say('order',1)
voices=['Elvira','Dalia','Salome','Elena'].map(name=>({name,lang:'es-ES'}))
synth.changed()
assert.equal(calls.length,1)
assert.equal(synth.active.text,'order')
synth.active.onstart()
speech.product('café')
assert.equal(calls.length,1)
speech.say('thanks',1)
speech.say('next',2)
calls[0].onend()
calls[1].onerror({error:'synthesis-failed'})
assert.equal(synth.active.text,'next')
assert.equal(synth.active.voice.name,'Salome')
assert.equal(status.textContent,'')
assert.equal(timers.size,1)
synth.active.onerror({error:'network'})
speech.say('final',3)
assert.equal(timers.size,1)
assert.equal(synth.active.text,'final')
synth.active.onend()
speech.product('agua')
speech.say('dialog',0)
assert.equal(synth.active.text,'dialog')
speech.enabled=false
speech.say('muted',1)
assert.equal(synth.active,null)
speech.say('replay',1,true)
assert.equal(synth.active.text,'replay')
speech.say('silent',2)
assert.equal(timers.size,0)
assert.equal(synth.active,null)
console.log('OK: rapid transitions, voice loading, late callbacks, retries, product clicks and mute')

// Android must submit speech synchronously even when voices are not ready.
voices=[]
const mobile=vm.runInNewContext(fs.readFileSync(__dirname+'/speech.js','utf8')+';cafeSpeech',{
 window:{speechSynthesis:synth,navigator:{userAgent:'Chrome Android'}},
 document:{getElementById:()=>status},
 SpeechSynthesisUtterance:class{constructor(text){this.text=text}},
 setTimeout(fn){timers.add(fn);return fn},clearTimeout(fn){timers.delete(fn)}
})
mobile.say('hola',0)
const first=synth.active
assert.equal(first.lang,'es-ES')
assert.equal(first.voice,undefined)
voices=[{name:'Español',lang:'es-ES'}]
const fire=()=>{const fn=[...timers][0];timers.delete(fn);fn()}
fire()
fire()
assert.equal(synth.active.voice,voices[0])
first.onend()
assert.equal(timers.size,1)
synth.active.onstart()
synth.active.onend()
assert.equal(timers.size,0)
mobile.say('agua',1)
synth.active.onerror({error:'language-unavailable'})
mobile.say('nuevo',2)
assert.equal(synth.active.text,'nuevo')
mobile.stop()
assert.equal(timers.size,0)
console.log('OK: Android immediate speech, silent start timeout, alternative voice, stale callbacks')
