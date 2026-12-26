// Instrument geometry is derived from the actual buttons, including after rotation.
const $ = id => document.getElementById(id)
export const position = n => n < 0 ? 'In '+(n === -2?'A':'B') : n >= 14 ? 'Total' :
  (n%2 ? 'B':'A') + (n >= 12 ? ' out':String(1+Math.floor(n/2)))
const svg = 'http://www.w3.org/2000/svg'
const amber = '#ffb447', sky = '#78beea'
export const lane = i => i%2 ? sky : amber
export const reduced = matchMedia('(prefers-reduced-motion: reduce)')

export function grain() {
  const tile = document.createElement('canvas')
  tile.width = tile.height = 160
  const c = tile.getContext('2d'), image = c.createImageData(160,160)
  let seed = 19
  for(let i=0;i<image.data.length;i+=4) {
    seed = (Math.imul(1664525,seed)+1013904223)>>>0
    image.data[i] = image.data[i+1] = image.data[i+2] = seed>>>24
    image.data[i+3] = 255
  }
  c.putImageData(image,0,0)
  document.body.style.setProperty('--grain','url('+tile.toDataURL()+')')
}

export function score(value,quota) {
  const segments = ['M4 3H20','M22 5V19','M22 25V39','M4 41H20','M2 25V39','M2 5V19','M4 22H20']
  const digits = String(value).padStart(3,' ').split('')
  $('total').setAttribute('aria-label',value+' points')
  $('total').innerHTML = '<svg aria-hidden="true" viewBox="-1 0 '+digits.length*29+' 44">'+digits.map((d,i)=>{
    const bits = [63,6,91,79,102,109,125,7,127,111][d] || 0
    return segments.map((path,j)=>`<path d="${path}" transform="translate(${29*i} 0)" stroke-width="4" stroke="${bits&(1<<j)?amber:'#312c1e'}"/>`).join('')
  }).join('')+'</svg>'
  $('progress').style.width = Math.min(100,value/quota*100)+'%'
}

export function scope(trace) {
  const amplitude = Array(8).fill(0)
  for(const e of trace.events) {
    const i = Math.floor(e.slot/2)+1
    if(i<8) amplitude[i] = Math.max(amplitude[i],Math.abs(e.after))
  }
  const peak = Math.max(1,...amplitude)
  let d=''
  for(let i=0;i<=300;i++) {
    const t=i*8/301, f=t%1, a=amplitude[Math.floor(t)]
    const y=36-Math.sin(f*2*Math.PI)*Math.exp(-((f-.5)**2)*7)*(6+40*a/peak)
    d+=(i?'L':'M')+i+' '+y.toFixed(1)
  }
  $('wave').firstElementChild.setAttribute('d',d)
}

let links = []
export function cables(trace,slots) {
  const wires = $('wires'), origin = wires.getBoundingClientRect()
  if (!origin.width) return
  const bounds = new Map([...document.querySelectorAll('[data-node]')].map(el=>[Number(el.dataset.node),el.getBoundingClientRect()]))
  const routes = new Map()
  for(const e of trace.events) if(e.kind==='Travel') routes.set(e.from+','+e.slot, [e.from,e.slot,true])
  for(let from=-2;from<12;from++) {
    const to = (slots[from]?.cross ? from^1 : from)+2
    if (![...routes.values()].some(([x])=>x===from)) routes.set(from+','+to,[from,to,false])
  }
  const sorted = [...routes.values()].sort((a,b)=>Number(a[2])-Number(b[2]))
  links = []
  const scale = Math.max(.67,Math.min(1,origin.width/700))
  wires.innerHTML = sorted.map(([from,to,active])=>{
    const a=bounds.get(from), b=bounds.get(to)
    const x=(from<0 ? a.left+a.width/2 : slots[from]?a.right:a.left)-origin.left
    const end=(to>=12 ? b.left+b.width/2 : b.left)-origin.left
    const y=a.top+a.height/2-origin.top, bottom=b.top+b.height/2-origin.top
    const start = from<0 ? x : a.right-origin.left
    const mid = (start+end)/2
    const d = `M${x} ${y} H${start} `+(y===bottom ? `Q${mid} ${y+4*scale} ${end} ${bottom}` :
      `C${end} ${y} ${start} ${bottom} ${end} ${bottom}`)
    const tint=active?lane(from):'#4c555d'
    const arrow=from>=0 && !slots[from] ? `<path d="M-6 -5l5 5-5 5M1 -5l5 5-5 5" transform="translate(${(x+start)/2} ${y}) scale(${scale})" fill="none" stroke="${tint}" stroke-width="3"/>`:''
    return `<g fill="none" stroke-linecap="round"><path d="${d}" stroke="#060a0e" stroke-width="${9*scale}"/>
      <path d="${d}" stroke="${tint}" stroke-width="${5*scale}"/><path d="${d}" stroke="white" stroke-opacity=".28" stroke-width="${1.3*scale}" transform="translate(0 -1)"/>${arrow}</g>`
  }).join('')
  sorted.forEach(([from,to,active],i)=>{
    if(!active) return
    const path=wires.children[i].firstElementChild
    const dot=document.createElementNS(svg,'circle')
    dot.setAttribute('r',Math.max(3,6*scale))
    dot.setAttribute('fill','#fff')
    dot.setAttribute('stroke',lane(from))
    dot.setAttribute('stroke-width',3)
    dot.setAttribute('visibility','hidden')
    wires.append(dot)
    links.push({path,dot,length:path.getTotalLength(),column:Math.floor(to/2)})
  })
}

// Short, user-enabled Web Audio effects, with slides from Game/Synth.cs.
let audio, enabled=false
const tones = { click:[.055,920,-480], seat:[.14,215,-140], fire:[.38,114,280],
  Bias:[.21,330,2], Gain:[.31,440,110], Fork:[.26,494,246], Dynamo:[.27,165,500],
  Relay:[.24,510,165], Bus:[.28,262,60], dry:[.15,110,-42], score:[.46,660,0],
  clear:[.91,440,0], fail:[.84,180,-105], step:[.08,220,-20] }
export function sound() {
  audio ??= new AudioContext()
  enabled = !enabled
  if(enabled) audio.resume()
  $('audio').textContent='Sound '+(enabled?'on':'off')
  $('audio').setAttribute('aria-pressed',String(enabled))
  tone('click')
}
export function tone(name,pitch=1) {
  if(!enabled) return
  const [duration,hz,slide]=tones[name] || tones.step
  const time=audio.currentTime
  const voice=audio.createOscillator(), volume=audio.createGain()
  voice.type = ['seat','click','fire','dry'].includes(name)?'triangle':'sine'
  voice.frequency.setValueAtTime(hz*pitch,time)
  voice.frequency.linearRampToValueAtTime((hz+slide)*pitch,time+duration)
  volume.gain.setValueAtTime(.0001,time)
  volume.gain.linearRampToValueAtTime(.115,time+.004)
  volume.gain.exponentialRampToValueAtTime(.0001,time+duration)
  voice.connect(volume).connect(audio.destination)
  voice.start(time)
  voice.stop(time+duration)
}

let skip
export const finish = () => skip?.()
export function playback(frame,trace) {
  const beats=Array.from({length:7},(_,i)=>trace.events.filter(e=>Math.floor(e.slot/2)===i))
  tone('fire')
  return new Promise(resolve=>{
    let next=0
    const started=performance.now()
    const impact=i=>{
      const beat=beats[i]
      let notes=0
      for(const e of beat) {
        if(!['Hit','Bypass','Output'].includes(e.kind)) continue
        const slot=document.querySelector('[data-node="'+e.slot+'"]')
        const part=slot.querySelector('.chip') || slot
        part.classList.add('flash')
        const pop=document.createElement('span')
        pop.className='hit'
        pop.textContent=e.kind==='Bypass'?'DRY':e.after
        const previous=slot.querySelector('.hit')
        if(previous) previous.textContent+=' + '+pop.textContent
        else slot.append(pop)
        if(notes++<2) tone(e.kind==='Bypass'?'dry':e.part||'score',1+i*.04)
        setTimeout(()=>{pop.remove();part.classList.remove('flash')},520)
      }
      if(!notes) tone('step',1+i*.1)
      if(beat.length) $('left').textContent=beat.at(-1).energy+' left'
    }
    const complete=()=>{skip=null;resolve()}
    skip=complete
    function tick(now) {
      if(skip!==complete) return
      const time=(now-started)/215
      if(reduced.matches || time>=8.5) return skip()
      while(next<7 && time>=next+.8) impact(next++)
      for(const edge of links) {
        const t=(time-edge.column)/.9
        edge.dot.setAttribute('visibility',t>=0&&t<=1?'visible':'hidden')
        if(t<0||t>1) continue
        const p=edge.path.getPointAtLength(t*edge.length)
        edge.dot.setAttribute('cx',p.x)
        edge.dot.setAttribute('cy',p.y)
      }
      if(time>=6.8) score(frame.points+Math.round(trace.score*Math.min(1,(time-6.8)/1.4)),frame.quota)
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  })
}
