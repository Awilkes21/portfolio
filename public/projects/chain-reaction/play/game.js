import {grain, score, scope, cables, position, lane, sound, tone, playback, finish, reduced} from './instruments.js'

const $ = id => document.getElementById(id)
const dialog=document.querySelector('dialog'), main=document.querySelector('main')
const levels=['First light','Overload','Brownout']
const hints=[
  ['A shot adds to your total. Two big Plain cells can clear this quota with the starting circuit.',
   'For a one-shot challenge, select one 4 and link the other. Twin starts a signal on each track.',
   'Cross a Dynamo into Bias so both signals reach Gain. Put Fork after Gain.'],
  ['A copy is worth triple at Relay. Place it on the other track, one column after Fork.',
   'Split after Gain. Select one 4, then link the other to send an extra copy through Relay.'],
  ['Brownout cuts your power by two. Dynamo can restore three during the shot.',
   'Bus pulls both tracks into one when the opposite socket is empty. Merge after Relay to earn Focus.']
]
let api, state, last, held=-1, playing=false, showing=false, cue='', hintIndex=0, drag
let replayId=0
const history=[]
const wins=new Set()
const ended=()=>state.phase!=='Playing'
const won=()=>state.phase==='Shopping'
const trace=()=>state.preview || last
const call=(action,a=-1,b=-1)=>JSON.parse(api.Act(action,a,b))
const amount=(events,key)=>events.reduce((sum,e)=>sum+(e.kind===key?e.points:0),0)
const btn=(action,text)=>`<button data-do="${action}">${text}</button>`
const slotLabel=n=>n<12?position(n):'Bench '+(n-11)

function prompt(message='') {
  const target=$('prompt')
  if(cue) target.textContent=cue
  else if(message) target.textContent=message
  else if(won()&&wins.size===3) target.textContent='All 3 challenges cleared! Try a faster clear or take on the full nine-round run.'
  else if(ended()) target.textContent=won()?
    `Quota met! ${state.points} / ${state.quota} in ${3-state.shots} shot${state.shots===2?'':'s'}. ${showing?'':state.challenge===2?'Try all three in fewer shots.':'Next challenge starts with a new loadout.'}`:
    `Out of shots. ${state.quota-state.points} short of quota. Restart or try a hint.`
  else if(held>=0) target.textContent=state.slots[held].name+' • '+state.slots[held].detail
  else if(state.points+state.preview.score>=state.quota) target.textContent='Ready to clear! Fire to reach '+(state.points+state.preview.score)+' / '+state.quota+' points.'
  else if(state.boss) target.textContent=(last?'Last shot +'+last.score+'. ':'')+state.boss+' Reach '+state.quota+' points.'
  else if(state.points) target.textContent=`Last shot +${last.score}. Need ${state.quota-state.points} more. Choose another cell or rewire.`
  else if(state.challenge===1) target.textContent='Reach 144 points. Relay triples copies from Fork or Twin.'
  else target.textContent='Reach 65 points in 3 shots. Pick an input cell, check the preview, then fire.'
}

function part(n) {
  const chip=state.slots[n], name=slotLabel(n)
  if(!chip) return `<button data-slot="${n}" aria-label="${name} empty" class="vacant ${held>=0?'target':''}"><b>${n<12?name:''}</b></button>`
  const {name:title,detail,mark,cost,cross}=chip
  const dry=trace().events.some(e=>e.slot===n && e.kind==='Bypass')
  const route=chip.canCross?(cross?'X':'OUT'):'A+B'
  const label=`${name} ${title}, ${cost} energy. ${detail}`
  return `<button data-slot="${n}" data-part="${title}" data-tip="${label}" aria-label="${label}"
    aria-pressed="${held===n}" class="chip ${held===n?'held':''} ${dry?'dry':''}">
    ${n<12?`<strong>${title}</strong><em>${mark}</em><small>${dry?'DRY':cost+'E'}  ${route}</small>`:
    `<em>${mark}</em><b>${title}</b><small>${cost} E${cross?' • X':''}</small>`}</button>`
}
function board() {
  let html=''
  for(let n=-2;n<=13;n++) {
    const title=position(n), style=`data-node="${n}" style="--lane:${lane(n)}"`
    if(n<0) {
      const selected=state.track===n+2
      html+=`<button class="port ${selected?'selected':''}" ${style} data-track="${n+2}" aria-pressed="${selected}" aria-label="Start on track ${title.at(-1)}">IN<i></i><b>${title.at(-1)}</b></button>`
    } else if(n>=12) {
      const total=trace().events.filter(e=>e.kind==='Output'&&e.slot===n).reduce((sum,e)=>sum+e.points,0)
      html+=`<div class="port" ${style}>OUT<i></i><b>${total}</b></div>`
    } else {
      const chip=state.slots[n], can=chip?.canCross
      html+=`<div class="socket ${chip?'':'empty'}" ${style}>${part(n)}${can?
        `<button class="jack ${chip.cross?'cross':''}" data-cross="${n}" aria-label="Cross ${title} to the other track" aria-pressed="${chip.cross}" data-tip="Switch ${title} output to the ${chip.cross?'same':'opposite'} track.">${chip.cross?'×':''}</button>`:
        '<span class="jack"></span>'}</div>`
    }
  }
  $('grid').innerHTML=html
  // Show occupied bench slots and enough empty bays to park every available part.
  const spares=state.slots.map((c,i)=>i).slice(12).filter(i=>state.slots[i]||i<18)
  $('spares').innerHTML=spares.map(part).join('')
  $('context').innerHTML=ended()?'<span>Last shot • Inspect the trace to see each signal and its energy cost.</span>':
    held<0?'<span>Tap a part to move it. Choose Cross to switch tracks.</span>':
    '<span>Choose a socket to move or swap.</span>'+
    (held<12&&state.slots[held].canCross?btn('cross',state.slots[held].cross?'Straight':'Cross'):'')+
    (held<12?btn('park','Bench'):'')+btn('cancel','Cancel')
}
function hand() {
  $('hand').innerHTML=state.hand.map(({trait,value,detail,compatible},i)=>{
    const lead=i===state.lead && !ended(), linked=i===state.link
    const label=`${trait} ${value}. ${detail}`
    return `<div class="cellBox"><button data-cell="${i}" aria-pressed="${lead||linked}" aria-label="${label}" data-tip="${label}" class="cell ${trait} ${lead||linked?'chosen':''} ${linked?'linked':''}">
      <strong>${trait}</strong><b>${value}</b><small>0${i+1} ${lead?'LEAD':''}</small></button>
      ${compatible?`<button class="link" data-link="${i}" aria-label="${linked?'Unlink':'Link'} ${trait} ${value}">${linked?'Unlink':'Link +'}</button>`:''}</div>`
  }).join('')
  $('redraw').disabled=!state.next
  $('redraw').textContent=state.next?'Redraw':'No redraw'
  $('redraw').dataset.tip=state.next?'Replace the selected cell with '+state.next+'. Once per challenge.':'Redraw unavailable.'
  const link=state.preview?.events.find(e=>e.kind==='Link')
  $('linkValue').textContent=link?'Linked → '+link.after+' · −'+(state.preview.events[0].energy-link.energy)+'E':state.next?'Next '+state.next:''
}

function results() {
  $('inputs').hidden=$('bench').hidden=ended()
  $('results').hidden=!ended()
  if(!ended()) return
  $('verdict').className=won()?'good':'warn'
  const title=!won()?'Out of shots':wins.size===3?'All three cleared':'Quota met'
  $('verdict').innerHTML=`<h2>${title}</h2><strong>${state.points} / ${state.quota}</strong>
    <span>${won()?'Desktop payout $'+state.reward:state.quota-state.points+' points short'}</span>`
  $('ledger').innerHTML=history.map((t,i)=>{
    const feed=t.events.filter(e=>e.kind==='Input'||e.kind==='Link').map(e=>e.cell.trait+' '+e.cell.value).join(' + ')
    return `<button data-shot="${i}"><span>0${i+1}</span><span>${feed}</span><b>+${t.score}</b> Inspect ↗</button>`
  }).join('')
}

function instruments() {
  const t=trace(), focus=amount(t.events,'Focus'), power=t.events.find(e=>e.kind==='Link')?.energy??t.events[0].energy
  const gap=state.quota-state.points-(ended()?0:t.score)
  $('monitor').textContent=ended()?'Last shot':'Shot preview'
  $('preview').textContent='+'+t.score
  $('math').textContent=amount(t.events,'Output')+' output'+(focus?' + '+focus+' Focus':'')
  $('math').dataset.tip='One output earns +50% Focus, or +100% with 5 or more energy left.'
  $('counts').innerHTML=t.hits+' hits<br>'+t.outputs+' out'
  scope(t)
  $('power').textContent='Energy '+power
  $('left').textContent=t.energy+' left'
  $('bars').innerHTML=Array.from({length:Math.max(1,power,t.energy)},(_,i)=>`<i class="${i<t.energy?'left':'spent'}"></i>`).join('')
  $('forecast').className=gap<=0?'good':t.bypasses?'warn':''
  $('forecast').textContent=ended()?(won()?'Quota met • '+state.points+' points':'Quota missed • '+gap+' short'):
    (t.bypasses?t.bypasses+' dry · ':'')+(gap<=0?'Clears quota!':gap+' more after this shot')
  $('fire').querySelector('span').textContent=ended()?(won()&&state.challenge<2?'Next':'Retry'):'Fire'
  $('fire').querySelector('kbd').hidden=ended()
  $('projected').style.width=Math.min(100,(state.points+(ended()?0:t.score))*100/state.quota)+'%'
  score(state.points,state.quota)
}

function render(note='') {
  cancelDrag()
  const active=document.activeElement, keyboard=active?.matches(':focus-visible')
  const attr=['slot','cell','cross','track','link'].find(x=>active?.dataset[x]!==undefined)
  $('tip').hidden=true
  $('name').textContent=levels[state.challenge]
  document.querySelectorAll('[data-level]').forEach((el,i)=>{
    el.setAttribute('aria-current',String(i===state.challenge))
    el.classList.toggle('won',wins.has(i))
  })
  $('quota').textContent=state.quota
  $('lamps').innerHTML=[0,1,2].map(i=>'<i class="'+(i<state.shots?'lit':'')+'"></i>').join('')
  $('lamps').setAttribute('aria-label',state.shots+' shots remaining')
  $('undo').disabled=!state.undo
  $('solution').textContent=showing?'Stop':'Solution'
  $('status').textContent=ended()?won()?'Quota met':'Quota missed':state.points+' / '+state.quota+' points'
  board()
  hand()
  results()
  instruments()
  for(const id of ['grid','hand','spares']) $(id).inert=ended()||showing
  for(const el of main.querySelectorAll('button')) {
    if(showing && !['solution','audio'].includes(el.id)) el.inert=true
    else el.inert=false
  }
  prompt(note)
  cables(trace(),state.slots)
  if(keyboard && attr) document.querySelector(`[data-${attr}="${active.dataset[attr]}"]`)?.focus({preventScroll:true})
}

function start(i) {
  state=call('start',i)
  last=null
  history.length=0
  held=-1
  hintIndex=0
  render()
}

async function act(action,a=-1,b=-1) {
  if(playing) return
  const next=call(action,a,b)
  if(next.error) { prompt(next.error);tone('dry');return }
  if(next.fired) {
    playing=true
    $('tip').hidden=true
    $('fire').querySelector('span').textContent='Skip'
    $('monitor').textContent='Firing'
    $('prompt').textContent=cue||'Firing…'
    last=next.fired
    history.push(last)
    await playback(state,last)
    playing=false
    if(next.phase==='Shopping'&&!showing) wins.add(next.challenge)
    tone(next.phase==='Shopping'?'clear':next.phase==='Lost'?'fail':'score')
  } else tone(action==='swap'?'seat':'click')
  state=next
  held=-1
  let note=''
  if(action==='select') {
    const cell=state.hand[a]
    note=cell.trait+' '+cell.value+' • '+cell.detail+(state.hand.some(c=>c.compatible)?' Choose Link to combine a matching cell.':'')
  }
  if(action==='link' && state.link>=0) {
    const cost=state.preview.events[0].energy-state.preview.events.find(e=>e.kind==='Link').energy
    note=(cost?'Mixed link costs '+cost+' energy.':'Free link.')+' Both traits apply. Spend two cells, draw one.'
  }
  if(action==='cross') note=slotLabel(a)+' now feeds the '+(state.slots[a].cross?'other':'same')+' track.'
  render(note)
}

function pick(n) {
  if(held>=0&&held!==n) return act('swap',held,n)
  if(!state.slots[n]) return prompt('Select a part on the bench or in the circuit first.')
  held=held===n?-1:n
  tone('click')
  render()
}

function modal(title,body) {
  $('tip').hidden=true
  $('title').textContent=title
  $('content').innerHTML=body
  $('content').scrollTop=0
  if(!dialog.open) dialog.showModal()
  $('content').focus({preventScroll:true})
}
function inspect(prior=false,index=-1,travel=false) {
  const t=index>=0?history[index]:prior||ended()?last:state.preview
  const terms=t.events.filter(e=>e.points).map(e=>e.points+(e.kind==='Focus'?' Focus':''))
  modal(index>=0?'Shot 0'+(index+1):prior||ended()?'Last shot':'Simulation preview',
    (last&&!ended()?btn(prior?'preview':'previous',prior?'Preview':'Last shot'):'')+
    `<p><strong>${terms.join(' + ')||0} = ${t.score} points</strong></p>
    <p>${t.outputs===1?'One output earns 50% Focus, or 100% with 5+ energy left.':t.outputs+' outputs combine without a Focus bonus.'} ${t.bypasses?'Dry parts pass signals unchanged.':''}</p>
    <button id="travel">${travel?'Hide travel':'Show travel'}</button>
    <button id="toTotal">To total ↓</button>
    <table><thead><tr><th>Event</th><th>In → Out</th><th>Energy</th><th>Pts</th></tr></thead><tbody>`+
    t.events.filter(e=>travel||e.kind!=='Travel').map(e=>{
      const where=e.kind==='Travel'?position(e.from)+' → '+position(e.slot):position(e.slot)
      const label=['Travel','Output'].includes(e.kind)?'':e.kind==='Hit'?e.part:e.kind==='Bypass'?e.part+' dry':e.kind
      return `<tr data-kind="${e.kind}"><td>${where} ${label}</td><td>${e.before} → ${e.after}</td><td>${e.energy}</td><td>${e.points||'·'}</td></tr>`
    }).join('')+'</tbody></table><p>End of trace · '+t.score+' points · '+t.energy+' energy left</p>')
  $('travel').onclick=()=>inspect(prior,index,!travel)
  $('toTotal').onclick=()=>{
    $('content').focus({preventScroll:true})
    $('content').scrollTop=$('content').scrollHeight
  }
}
function guide() {
  modal('How to play',`<p><b>Reach the quota in three shots.</b> Each shot adds to your total. Try a different cell and watch the preview. Fire when ready.</p>
  <p><b>Build left to right.</b> Drag a part, or tap it and then a socket. Gaps carry the signal. Tap IN to choose A or B. Select a part and use Cross to change tracks at the next column.</p>
  <p><b>Energy refills each shot.</b> Every arrival pays the printed cost. A dry part does nothing. Dynamo supplies power. One output earns extra Focus, shown under the wave.</p>
  <p><b>Link</b> matching numbers or shared non-Plain traits. The lead sets the sign. Mixed traits cost 3 energy. Spend two cells, draw one. Redraw replaces the lead once.</p>
  <p><b>Three challenges</b> start at fixed checkpoints on Standard seed 9. Each starts fresh. Try clearing in fewer shots. In the full game, spare shots earn cash for the shop.</p>
  <p><b>Keys</b> &nbsp; 1–5 select · Shift + number links · A/B inlet · Space fires or skips · Z undoes wiring · R redraws · P inspects · M sound · Esc cancels · Tab and Enter operate buttons.</p>`)
}
function solution() {
  modal('Example solution',`<p>Replay resets this challenge, then shows these moves on the circuit.</p><ol>${JSON.parse(api.Solution()).map(s=>'<li>'+s.text+'</li>').join('')}</ol>${btn('watch','Replay solution')} ${btn('back','Keep playing')}`)
}
const wait=ms=>new Promise(done=>setTimeout(done,ms))
async function replay() {
  const id=++replayId
  dialog.close()
  showing=true
  start(state.challenge)
  const steps=JSON.parse(api.Solution())
  for(const [i,s] of steps.entries()) {
    cue=`Replay ${i+1}/${steps.length} · ${s.text}`
    await act(s.action,s.a,s.b)
    if(id!==replayId) return
    await wait(reduced.matches?460:1050)
    if(id!==replayId) return
  }
  showing=false
  cue=''
  render('Solution complete · '+state.points+' points. Restart to try it yourself.')
}
function stop() {
  if(!showing) return
  replayId++
  showing=false
  cue=''
  finish()
  render('Replay stopped.')
}
function fire() {
  if(playing) return finish()
  if(ended()) return start(won()&&state.challenge<2?state.challenge+1:state.challenge)
  act('fire')
}
function click(el) {
  if(!el || el.disabled) return
  const d=el.dataset, key=d.do||el.id
  if(key==='audio') return sound()
  if(showing) {if(key==='solution') stop(); return}
  if(playing) {if(key==='fire') finish();return}
  if('level' in d && +d.level===state.challenge && !ended()) return
  if('level' in d) return start(+d.level)
  if('shot' in d) return inspect(false,+d.shot)
  if('cell' in d) return act('select',+d.cell)
  if('slot' in d) return pick(+d.slot)
  for(const k of ['track','cross','link']) if(k in d) return act(k,+d[k])
  switch(key) {
    case 'cancel': held=-1;return render()
    case 'park': return act('swap',held,state.slots.findIndex((c,i)=>i>=12&&!c))
    case 'cross': return act('cross',held)
    case 'solution': return solution()
    case 'watch': return replay()
    case 'back': case 'close': return dialog.close()
    case 'help': return guide()
    case 'previous': return inspect(true)
    case 'trace': case 'preview': return inspect()
    case 'reset': return start(state.challenge)
    case 'undo': case 'redraw': return act(key)
    case 'fire': return fire()
    case 'hint': {
      const list=hints[state.challenge], i=hintIndex++%list.length
      return prompt(`Hint ${i+1}/${list.length} · ${list[i]}`)
    }
  }
}

document.addEventListener('click',e=>click(e.target.closest('button')))
document.addEventListener('keydown',e=>{
  if(!state || dialog.open || e.ctrlKey || e.metaKey || e.altKey) return
  const k=e.key.toLowerCase()
  if(k==='escape') {
    cancelDrag()
    if(showing) stop()
    else if(playing) finish()
    else if(held>=0) {held=-1;render()}
    else if(state.link>=0) act('link')
    return
  }
  if(k===' ') {e.preventDefault();if(!e.repeat&&!showing) fire();return}
  if(e.repeat||showing||playing) return
  if(k==='p') return inspect()
  if(k==='m') return sound()
  if(ended()) return
  if(/^Digit[1-5]$/.test(e.code)) return act(e.shiftKey?'link':'select',Number(e.code.at(-1))-1)
  if(k==='a'||k==='b') return act('track',Number(k==='b'))
  if(k==='z') act('undo')
  if(k==='r') act('redraw')
})
main.addEventListener('contextmenu',e=>{
  const el=e.target.closest('[data-cell],[data-slot]')
  if(!el||playing||showing||ended()) return
  e.preventDefault()
  if('cell' in el.dataset) act('link',+el.dataset.cell)
  else if(+el.dataset.slot<12) act('swap',+el.dataset.slot,state.slots.findIndex((c,i)=>i>=12&&!c))
})

function tooltip(e) {
  const target=held>=0 && e.target.closest('[data-slot]')
  const el=target||e.target.closest('[data-tip]'), tip=$('tip')
  tip.hidden=true
  if(!el||drag||playing||showing||e.pointerType==='touch'||(e.type==='focusin'&&!el.matches(':focus-visible'))) return
  const r=el.getBoundingClientRect()
  const fit=target?api.Fit(held,+target.dataset.slot):-1
  tip.textContent=fit<0?el.dataset.tip:'Test fit · '+state.preview.score+' → '+fit+' points'
  tip.hidden=false
  tip.style.left=Math.max(5,Math.min(innerWidth-tip.offsetWidth-5,r.x+r.width/2-tip.offsetWidth/2))+'px'
  tip.style.top=(r.top>tip.offsetHeight+8?r.top-tip.offsetHeight-7:r.bottom+7)+'px'
}
main.addEventListener('pointerover',tooltip)
main.addEventListener('focusin',tooltip)
for(const type of ['pointerout','focusout','pointerdown','scroll']) document.addEventListener(type,()=>$('tip').hidden=true)

main.addEventListener('pointerdown',e=>{
  const el=e.target.closest('.chip')
  if(!el||!e.isPrimary||e.button||playing||showing||ended()) return
  drag={el,id:e.pointerId,x:e.clientX,y:e.clientY,from:+el.dataset.slot}
  el.setPointerCapture(e.pointerId)
})
// Chrome can classify a fast drop as a fling and swallow the very next tap.
// Cancel native scrolling only while a movable part owns the gesture.
main.addEventListener('touchmove',e=>{
  if(drag && e.cancelable) e.preventDefault()
},{passive:false})
function destination(e) {
  const el=document.elementFromPoint(e.clientX,e.clientY)
  return el?.closest('[data-slot]') || el?.closest('.socket')?.querySelector('[data-slot]')
}
main.addEventListener('pointermove',e=>{
  if(!drag||e.pointerId!==drag.id) return
  if(!drag.ghost) {
    if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6) return
    const ghost=drag.el.cloneNode(true)
    ghost.id='ghost'
    ghost.removeAttribute('data-slot')
    ghost.inert=true
    document.body.append(ghost)
    drag.ghost=ghost
  }
  drag.ghost.style.left=e.clientX+'px'
  drag.ghost.style.top=e.clientY+'px'
  const target=destination(e)
  if(target===drag.target) return
  drag.target?.classList.remove('drop')
  drag.target=target
  target?.classList.add('drop')
  const fit=target?api.Fit(drag.from,+target.dataset.slot):-1
  if(fit<0) delete drag.ghost.dataset.fit
  else drag.ghost.dataset.fit=state.preview.score+' → '+fit+' pts'
})
function cancelDrag() {
  drag?.ghost?.remove()
  drag?.target?.classList.remove('drop')
  drag=null
}
main.addEventListener('pointercancel',cancelDrag)
main.addEventListener('lostpointercapture',cancelDrag)
window.addEventListener('blur',cancelDrag)
main.addEventListener('pointerup',e=>{
  if(!drag||e.pointerId!==drag.id) return
  const {from,ghost,id,el}=drag, dest=destination(e)
  cancelDrag()
  if(!ghost) return
  // Pointer capture can synthesize a click on the original part even after a drop.
  const suppress=e=>{
    if(e.pointerId===id || el.contains(e.target)) e.stopImmediatePropagation()
  }
  document.addEventListener('click',suppress,{once:true,capture:true})
  setTimeout(()=>document.removeEventListener('click',suppress,true),0)
  if(dest&&from!==+dest.dataset.slot) act('swap',from,+dest.dataset.slot)
})

async function boot() {
  grain()
  const {dotnet}=await import('./_framework/dotnet.js')
  const runtime=await dotnet.create()
  api=(await runtime.getAssemblyExports(runtime.getConfig().mainAssemblyName)).Bridge
  $('boot').hidden=true
  main.hidden=false
  start(0)
  new ResizeObserver(()=>cables(trace(),state.slots)).observe($('field'))
  performance.mark('circuit-ready')
}
boot().catch(err=>{
  console.error(err)
  main.hidden=true
  $('boot').hidden=false
  $('boot').innerHTML='Could not start the circuit. Check WebAssembly support and your connection. <a href="./">Retry</a>'
})
