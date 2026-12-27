const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const localStorage={getItem:k=>localStorage[k]??null,setItem:(k,v)=>localStorage[k]=v}
const ctx=vm.createContext({localStorage})
vm.runInContext(['art.js','icons.js','progress.js'].map(x=>fs.readFileSync(__dirname+'/'+x,'utf8')).join('\n;'),ctx)
const run=code=>vm.runInContext(code,ctx)
assert.equal(run('art.length'),54)
assert(!run('visit(2)'))
assert(!run('visit(1)'))
for(const gentle of [true,false]){
 run('trip.gentle='+gentle+';trip.places=stops.map((_,i)=>i?null:blank());visit(0);trip.cash=0')
 for(let n=0;n<6;n++){
  assert(run('visit('+n+')'))
  const task=run('generate()')
  assert(task.intro)
  run('state.order=generate();save()')
  assert.equal(run('loadTrip().places[trip.active].order.text'),task.text)
  run('settle(state.order,[])')
  assert.equal(run('state.errors'),0)
  run('while(generate().intro){const o=generate();settle(o,o.target)}')
  run('settle({...generate(),hint:true},[])')
  assert.equal(run('state.errors'),0)
  run('settle(generate(),[])')
  assert.equal(run('state.errors'),1)
  assert(run('trip.cash>=0 && state.xp>=0'))
  let turns=0
  while(run('state.stars<5')){
    const o=run('state.order=generate()')
    assert(o.target.length<=4&&o.target.length>0)
    assert(run('state.order.target.every(i=>menu().includes(i))'))
    assert(!o.text.includes('undefined'))
    assert(run('settle(state.order,state.order.target).ok'))
    assert(++turns<=85)
  }
  assert.equal(run('state.stats.filter(s=>s.seen).length'),9)
  assert.equal(run('state.level'),15)
 }
 assert.equal(run('trip.places.reduce((a,b)=>a+b.stars,0)'),30)
}
console.log('OK: 54 words, 6 stops, 30 stars in both modes')
