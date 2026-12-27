const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const scope=vm.createContext({assert})
const run=file=>vm.runInContext(fs.readFileSync(file,'utf8'),scope,{filename:file})
run('progress.js')
run('recordings.js')
run('cafe-audio.js')
for(let shop=0;shop<6;shop++){
  if(shop)run('shop'+shop+'-audio.js')
  vm.runInContext(`{
    trip.active=${shop}
    state=blank();trip.learned=5
    const check=(line,id)=>assert(recordedSpeech.resolve(line,id),id+' / '+line)
    for(const id of [0,1,3]){
      for(const [i,word] of here().words.entries()){
        check(word,id)
        for(let n=1;n<=5;n++){
          const item=quantity(i,n)
          for(const prefix of ['Quería ','No he pedido eso. Quería ','Solo pedí ',n===1?'Me falta ':'Me faltan '])check(prefix+item,id)
          check(item+', por favor.',id)
        }
      }
      check(['¡Perfecto! ¡Muchas gracias!','¡Genial, gracias!','¡Qué bien! ¡Mil gracias!','¡Justo lo que quería! Gracias.'][id],id)
      check('¡Excelente! Te doy una estrella.',id)
      state.stats.forEach(stat=>stat.seen=true)
      for(state.level=1;state.level<=15;state.level++){
        state.stars=Math.floor((state.level-1)/3)
        for(state.count=0;state.count<40;state.count++){
          state.trial=needed()-1
          state.xp=state.count===39?30:0
          const order=generate()
          check(order.text,order.test?1:id)
          check(order.text,customer(order))
          check('Quería '+describe(order.target),customer(order))
        }
      }
    }
  }`,scope)
}
console.log('OK: 6 shops, quantities, reactions and 10800 orders')
