(() => {
  const get = id => document.getElementById(id)
  const tabs = [...get('screens').children]
  const dialog = get('zoom')
  const preview = get('shot').firstElementChild
  const enlarged = get('zoomImage')
  const pane = enlarged.parentElement
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let current = 0
  const screenCopy = {
    'overview_17.jpg': {
      line: get('studioLine').textContent,
      features: [
        ['Multitrack MIDI', 'The audio is a preview. You get a separate MIDI track for each instrument, so you can swap sounds or rewrite a single part.'],
        ['Arranged by genre', 'Each genre guides the rhythm, harmony and phrasing. In trap, the 808 follows the kick. In neo-soul, the keys roll through ninth chords.'],
        ['Players with feeling', 'Strings breathe, guitars are strummed and picked, horns punch. Nobody sits stiffly on the grid.']
      ]
    },
    'studio_17.png': {
      line: 'Compare four takes on the same beat, lock your favourite parts and regenerate the rest of the band.',
      features: [
        ['Compare takes', 'Switch between four arrangements without losing your place. Solo the bass or mute the drums to hear how the parts fit together.'],
        ['Keep a performance', 'Lock a guitar riff and regenerate the band around it. You can also rewrite just four bars or a single section.'],
        ['Drag MIDI into your DAW', 'Drag the MID button on a track to move one part into your session. Use Export MIDI to bring in the entire arrangement.']
      ]
    },
    'arrange_17.png': {
      line: 'Decide who plays where, and draw the energy of the whole song.',
      features: [
        ['Draw the energy', 'Raise the curve and more players join in with a stronger touch. Lower it and the band thins out. Your faders stay where you put them.'],
        ['Choose the players', 'Pick who plays in each section, from a bare intro to a full last chorus.'],
        ['Mix the takes', 'Borrow a part from another take, or ask for a new theme and keep the rest of the band.']
      ]
    },
    'piano_17.png': {
      line: 'Double-click a track to open the Piano Roll. Adjust pitch, timing and dynamics while the arrangement plays.',
      features: [
        ['Edit individual notes', 'Drag a note to change its pitch or timing. Pull the right edge to change how long it rings.'],
        ['Shape a phrase', 'Select a group of notes to transpose them together. Use Snap to align the phrase to the beat and Solo to hear it on its own.'],
        ['Draw expression', 'Adjust note velocity or draw MIDI curves for expression, modulation and sustain. Hold Shift while dragging to create a straight ramp.']
      ]
    },
    'chords_17.png': {
      line: 'Build your chord progression and song structure first. The band will follow your changes.',
      features: [
        ['Choose the harmony', 'Pick chords from the circle of fifths. Try a major ninth or change the bass note, then click the chord to hear its voicing.'],
        ['Add passing chords', 'Split a bar into two or three chords. Try a short turnaround in the last bar before the chorus.'],
        ['Shape the song', 'Drag section boundaries to extend a verse or shorten a bridge. Start playback from any bar to check the transition.']
      ]
    },
    'link_17.png': {
      line: 'Let the band play your own instruments inside your DAW, with the included VST3 plugin.',
      features: [
        ['Saved in your project', 'The take is stored inside the DAW project. Reopen it and it plays the same take, even with the app closed.'],
        ['Live Link or Frozen', 'Follow the app while you try ideas, or freeze the take you want to keep.'],
        ['Play from anywhere', 'Start in the middle of the song: held notes and pedal are already in place.']
      ]
    }
  }
  function describe(tab) {
    const copy = screenCopy[tab.dataset.src]
    get('studioLine').textContent = get('zoomDescription').textContent = copy.line
    get('features').replaceChildren(...copy.features.map(([label, text]) => {
      const item = document.createElement('div')
      const title = document.createElement('h2')
      const body = document.createElement('p')
      title.textContent = label
      body.textContent = text
      item.append(title, body)
      return item
    }))
  }
  describe(tabs[current])

  function magnify(large, x = .5, y = .5) {
    dialog.classList.toggle('large', large)
    const control = get('magnify')
    control.setAttribute('aria-pressed', String(large))
    control.setAttribute('aria-label', large ? 'Zoom out' : 'Zoom in')
    control.textContent = large ? '−' : '+'
    pane.scrollTo(x * pane.scrollWidth - pane.clientWidth / 2, y * pane.scrollHeight - pane.clientHeight / 2)
  }
  function select(index) {
    current = (index + tabs.length) % tabs.length
    const active = tabs[current]
    tabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab === active)))
    tabs[0].parentElement.scrollLeft = active.offsetLeft - 60
    preview.src = enlarged.src = 'assets/screenshots/' + active.dataset.src
    preview.alt = enlarged.alt = active.dataset.alt
    get('shotName').textContent = active.textContent
    describe(active)
    magnify(false)
    if (!motion.matches) {
      const shown = dialog.open ? enlarged : preview
      shown.animate([{ opacity: .35, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], {duration: 260, easing:'ease-out'})
    }
  }
  tabs.forEach((tab, i) => {
    tab.onclick = () => select(i)
    tab.onkeydown = e => {
      if (!['ArrowLeft','ArrowRight'].includes(e.key)) return
      e.preventDefault()
      select(i + (e.key === 'ArrowLeft' ? -1 : 1))
      tabs[current].focus()
    }
  })
  get('shot').onclick = get('expand').onclick = () => {
    dialog.showModal()
    select(current)
  }
  get('closeZoom').onclick = () => dialog.close()
  get('older').onclick = () => select(current - 1)
  get('newer').onclick = () => select(current + 1)
  get('magnify').onclick = () => magnify(!dialog.classList.contains('large'))
  enlarged.onclick = e => {
    const rect = enlarged.getBoundingClientRect()
    const ratio = Math.min(rect.width / enlarged.naturalWidth, rect.height / enlarged.naturalHeight)
    const x = .5 + (e.clientX-rect.left-rect.width/2) / (ratio * enlarged.naturalWidth)
    const y = .5 + (e.clientY-rect.top-rect.height/2) / (ratio * enlarged.naturalHeight)
    magnify(!dialog.classList.contains('large'), x, y)
  }
  dialog.onclick = e => { if (e.target === dialog) dialog.close() }
  dialog.onkeydown = e => {
    e.stopPropagation()
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      select(current + (e.key === 'ArrowRight' ? 1 : -1))
    }
  }
  function section() {
    const wf = get('workflow')
    const inWorkflow = wf && wf.getBoundingClientRect().top < innerHeight * .45
    const sessions = get('music').getBoundingClientRect().top < innerHeight * .42
    document.body.classList.toggle('listening', sessions)
    const activeHash = inWorkflow ? '#workflow' : (sessions ? '#music' : '#studio')
    for (const link of document.querySelectorAll('nav a[href^="#"]')) {
      if (link.hash === activeHash) link.setAttribute('aria-current','location')
      else link.removeAttribute('aria-current')
    }
  }
  window.addEventListener('scroll', section, {passive:true})
  section()

  // A static layer holds the resting network. Only active paths are redrawn.
  const canvas = get('network')
  const ctx = canvas.getContext('2d')
  const base = document.createElement('canvas')
  const ground = base.getContext('2d')
  const nodes = [], links = [], waves = []
  let w,h,scale,frame=0,lastPulse=-1000,prevX=0,prevY=0,lastPaint=0
  const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y)
  const orange = '255,118,65', blue = '77,185,253'
  function dot(c,x,y,r,color,alpha) {
    c.fillStyle = 'rgba('+color+','+alpha+')'
    c.beginPath()
    c.arc(x,y,r,0,Math.PI*2)
    c.fill()
  }
  function glow(c,x,y,r,color,strength) {
    const gradient = c.createRadialGradient(x,y,0,x,y,r)
    gradient.addColorStop(0,'rgba('+color+','+strength+')')
    gradient.addColorStop(1,'rgba('+color+',0)')
    c.fillStyle=gradient
    c.fillRect(x-r,y-r,2*r,2*r)
  }
  // Each node of the network is a music symbol: notes, beamed notes, rests and accidentals.
  const glyphs = [['\u2669',5],['\u266A',6],['\u266B',4],['\u266C',3],['\u{1D15D}',1],['\u{1D15E}',2],['\u{1D15F}',2],['\u266D',3],['\u266F',3],['\u266E',2],['\u{1D13D}',2],['\u{1D13E}',3],['\u{1D13F}',2],['\u{1D13C}',1]]
  const glyphTotal = glyphs.reduce((t,g)=>t+g[1],0)
  const musicFont = '"Segoe UI Symbol","Noto Music","Apple Symbols","Bravura Text","Noto Sans Symbols 2",serif'
  function pick(v){for(const [g,n] of glyphs){if((v-=n/glyphTotal)<0)return g}return glyphs[0][0]}
  function symbol(c,a,size,color,alpha) {
    c.font=size.toFixed(1)+'px '+musicFont
    c.textAlign='center'
    c.textBaseline='middle'
    c.fillStyle='rgba('+color+','+alpha+')'
    c.fillText(a.glyph,a.x,a.y)
  }
  function wire(c,a,b,alpha,width) {
    c.beginPath()
    c.moveTo(a.x,a.y)
    c.lineTo(b.x,b.y)
    c.lineWidth=width
    c.strokeStyle='rgba('+a.color+','+alpha+')'
    c.stroke()
  }
  function setup() {
    section()
    w=innerWidth;h=innerHeight;scale=Math.min(devicePixelRatio,1.75)
    for(const c of [ground,ctx]){
      c.canvas.width=Math.round(w*scale)
      c.canvas.height=Math.round(h*scale)
      c.setTransform(scale,0,0,scale,0,0)
    }
    nodes.length=links.length=waves.length=0
    let seed=8463
    function random(){seed=(1664525*seed+1013904223)>>>0;return seed/4294967296}
    const space=Math.max(39,Math.min(75,Math.sqrt(w*h/370)))
    for(let i=0;i<Math.ceil(w*h/(space*space)*1.48);i++) {
      const x=random()*w,y=random()*h
      if(nodes.some(p=>Math.hypot(x-p.x,y-p.y)<space*.3))continue
      const side=Math.abs(x/w-.5)*2
      const weight=.13+.87*Math.min(1,side**3*1.6)
      const r=random()**3*2.35+.68
      nodes.push({x,y,r,weight,color:x<w/2?orange:blue,glyph:pick(random()),size:10+r*3.3})
    }
    nodes.forEach((a,i)=>{
      const near=nodes.map((b,j)=>({b,j,d:distance(a,b)})).filter(p=>p.d>0&&p.d<space*2.55).sort((a,b)=>a.d-b.d)
      for(const {b,j,d} of near.slice(0,6)){
        if(i>j)continue
        links.push([a,b])
        wire(ground,a,b,(.13+.2*(1-d/(space*2.55)))*a.weight,.8)
      }
    })
    for(const a of nodes){
      if(a.r>1.8)glow(ground,a.x,a.y,a.r*6,a.color,.24*a.weight)
      symbol(ground,a,a.size,a.color,(.42+.16*a.r)*a.weight)
      if(a.r>2.45)symbol(ground,a,a.size,'255,244,226',a.weight*.32)
    }
    rest()
  }
  function rest(){
    ctx.clearRect(0,0,w,h)
    ctx.drawImage(base,0,0,w,h)
  }
  function animate(now){
    frame=0
    if(now-lastPaint<30){frame=requestAnimationFrame(animate);return}
    lastPaint=now
    rest()
    if(motion.matches||document.hidden||dialog.open){waves.length=0;return}
    while(waves.length && now-waves[0].start>1050) waves.shift()
    if(!waves.length)return
    for(const a of nodes)a.energy=0
    for(const pulse of waves){
      const age=Math.max(0,now-pulse.start)/1050
      const radius=age*Math.min(310,w*.46)
      for(const a of nodes){
        const dist=Math.abs(distance(a,pulse)-radius)
        if(dist<95)a.energy=Math.max(a.energy,(1-dist/95)**2*(1-age))
      }
    }
    for(const [a,b] of links){
      const strength=Math.max(a.energy,b.energy)
      if(strength<.055)continue
      wire(ctx,a,b,strength*.64,1)
      const t=(now%770)/770
      const u=a.energy>b.energy?t:1-t
      if(strength>.36)dot(ctx,a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u,1.4,'255,246,232',strength)
    }
    for(const a of nodes){
      if(a.energy<.035)continue
      glow(ctx,a.x,a.y,19,a.color,.49*a.energy)
      symbol(ctx,a,a.size+4*a.energy,a.color,a.energy)
      symbol(ctx,a,a.size+4*a.energy,'255,249,230',.55*a.energy)
    }
    frame=requestAnimationFrame(animate)
  }
  function excite(e) {
    if(motion.matches||dialog.open)return
    const now=performance.now()
    const x=e.clientX,y=e.clientY
    if(e.type==='pointermove' && (now-lastPulse<105 || Math.hypot(x-prevX,y-prevY)<14))return
    const bounds=get('shot').getBoundingClientRect()
    waves.push({x,y,start:now})
    if(x>bounds.left && x<bounds.right && y>bounds.top && y<bounds.bottom){
      // Project movement across the opaque screenshot to the closest visible side.
      waves.push({x:x<w/2?bounds.left:bounds.right,y,start:now})
    }
    prevX=x;prevY=y;lastPulse=now
    if(!frame)frame=requestAnimationFrame(animate)
  }
  let resize
  window.addEventListener('resize',()=>{clearTimeout(resize);resize=setTimeout(setup,100)})
  window.addEventListener('pointermove',excite,{passive:true})
  window.addEventListener('pointerdown',excite,{passive:true})
  setup()
})()
