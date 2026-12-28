'use strict'
const $=id=>document.getElementById(id)
const audio=new Audio()
const paths={
 play:'M6 3.5Q6 2 7.5 3L21 11Q22.5 12 21 13L7.5 21Q6 22 6 20.5Z',
 pause:'M5 4h5v16H5zM14 4h5v16h-5z',
 prev:'M4 5h3v14H4zM20 5L8 12l12 7z',next:'M17 5h3v14h-3zM4 5l12 7-12 7z',
 grid:'M2 2h8v8H2zM14 2h8v8h-8zM2 14h8v8H2zM14 14h8v8h-8z',
 windows:'M1 4L10 2.8V11H1zM11.5 2.6L23 1V11H11.5zM1 12.5H10V21L1 19.7ZM11.5 12.5H23V23L11.5 21.3Z'
}
const strokes={
 download:'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
 notes:'M2 5h8M14 5h7M7 10h8M2 15h4M10 15h12M6 20h8',
 external:'M6 18 18 6M6 6h12v12',list:'M3 5h1M3 12h1M3 19h1M9 5h12M9 12h12M9 19h12',
 disc:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M14 12a2 2 0 1 1-4 0 2 2 0 1 1 4 0M5 12a7 7 0 0 1 7-7',
 volume:'M3 9h4l5-4v14l-5-4H3ZM16 9q3 3 0 6M19 5q6 7 0 14',
 mute:'M3 9h4l5-4v14l-5-4H3ZM16 9l6 6m-6 0 6-6',
 shuffle:'M2 6h3c6 0 7 12 13 12h4m-4-4 4 4-4 4M2 18h3q2 0 4-3m5-6q2-3 4-3h4m-4-4 4 4-4 4',
 repeat:'M20 10V8a3 3 0 0 0-3-3H4m4-4-4 4 4 4M4 14v2a3 3 0 0 0 3 3h13m-4-4 4 4-4 4'
}
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path '+(paths[k]?'':'fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" ')+'d="'+(paths[k]||strokes[k])+'"/></svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
document.querySelectorAll('.track-total').forEach(el=>el.textContent=DEMOS.length)
const colors={hiphop:'#ffd046',rnb:'#ff5987',jazz:'#ff803c',rock:'#ff5155',blues:'#5aa7ff',funk:'#3fd08a',electronic:'#b591ff',cinematic:'#ffbc3f',ambient:'#62ded4',pop:'#ff8fb7'}
const accent=d=>['rap','hiphop_knight_shift'].includes(d.art)?'#c4e632':colors[d.filter]
const cover=d=>'assets/covers/'+(d.art||d.filter)+'.jpg'
const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
const genre=f=>f==='hiphop'?'Hip-Hop':f==='rnb'?'R&B':f[0].toUpperCase()+f.slice(1)
const pressed=(el,on)=>el.setAttribute('aria-pressed',String(on))
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
let drag=null
let index=0,filter='all',random=false,repeat=false,mode='vinyl',started=false,transportVisible=true
let bag=[],historyStack=[],hover=-1,frame=0,lastPaint=0
const track=()=>DEMOS[index],duration=()=>audio.duration||track().duration
const queue=()=>DEMOS.map((_,i)=>i).filter(i=>filter==='all'||DEMOS[i].filter===filter)
function toggle(){if(audio.paused)play();else audio.pause()}
function play(){audio.play().catch(e=>{if(e.name!=='AbortError')$('error').textContent='Unable to play this track. Try another session.'})}
const pads=DEMOS.map((d,i)=>{
 const b=document.createElement('button')
 b.className='pad'
 b.style.setProperty('--hue',accent(d))
 b.title=d.title+' · '+d.genre+' · '+d.bpm+' BPM'
 b.innerHTML=`<span class="number">${String(i+1).padStart(2,'0')}</span><span class="sleeve"><img alt="" src="${cover(d)}" draggable="false"><span class="action"></span><span class="meter"><b></b><b></b><b></b><b></b></span>${d.label?`<span class="fresh">${d.label}</span>`:''}</span><span class="caption"><strong>${d.title}</strong><small>${genre(d.filter)}<span class="tempo">${d.bpm} BPM</span></small></span><span class="length">${fmt(d.duration)}</span><i class="rowPlay"></i>`
 b.onclick=()=>i===index?toggle():load(i)
 $('list').append(b)
 return b
})
function updateMini(){$('mini').hidden=transportVisible||!started}
function draw(){
 const playing=!audio.paused
 pads.forEach((b,i)=>{
  const on=i===index&&playing
  b.setAttribute('aria-current',String(i===index))
  b.classList.toggle('isPlaying',on)
  b.setAttribute('aria-label',(on?'Pause ':'Play ')+DEMOS[i].title)
  b.querySelectorAll('.action,.rowPlay').forEach(el=>el.innerHTML=icon(on?'pause':'play'))
 })
 for(const id of ['play','miniPlay']){
  $(id).innerHTML=icon(playing?'pause':'play')
  $(id).setAttribute('aria-label',playing?'Pause':'Play')
 }
 $('discControl').setAttribute('aria-label',playing?'Pause record':'Play record')
 $('deck').classList.toggle('running',playing)
 $('state').textContent=playing?'Now playing':audio.currentTime>0?'Paused':'On deck'
 updateMini()
}
function load(i,start=true){
 if(start&&index!==i)historyStack.push(index)
 index=i
 const d=track()
 $('error').textContent=''
 $('art').src=$('miniArt').src=cover(d)
 $('title').textContent=$('miniTitle').textContent=d.title
 $('meta').textContent=(d.label?d.label+'  ·  ':'')+d.genre+'  ·  '+d.bpm+' BPM'
 $('midi').href=d.mid
 document.documentElement.style.setProperty('--accent',accent(d))
 if(!reduced.matches&&start){
  $('record').animate([{opacity:.25,scale:'.87'},{opacity:1,scale:'1'}],{duration:420,easing:'ease-out'})
  $('title').animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:320})
 }
 audio.src=d.mp3
 draw();render()
 if(start)play()
}
function step(delta){
 const q=queue(),pos=q.indexOf(index)
 if(random){
  if(delta<0&&historyStack.length){
   const old=historyStack.pop();load(old);historyStack.pop();return
  }
  bag=bag.filter(k=>k!==index)
  if(!bag.length)bag=q.filter(k=>k!==index)
  load(bag.length?bag.splice(Math.floor(Math.random()*bag.length),1)[0]:q[0]);return
 }
 load(q[pos<0?(delta===1?0:q.length-1):(pos+delta+q.length)%q.length])
}
$('play').onclick=$('miniPlay').onclick=toggle
$('prev').onclick=$('back').onclick=()=>step(-1)
$('next').onclick=$('forward').onclick=()=>step(1)
$('repeat').onclick=()=>pressed($('repeat'),repeat=!repeat)
$('shuffle').onclick=()=>{bag=[];historyStack=[];pressed($('shuffle'),random=!random)}
audio.onended=()=>{if(repeat){audio.currentTime=0;play()}else step(1)}
audio.onplay=()=>{started=true;draw()}
audio.onpause=draw
$('seek').oninput=e=>{audio.currentTime=e.target.value/10000*duration();render()}
function volume(){
 const value=audio.muted?0:Math.round(audio.volume*100)
 $('volume').value=value
 $('volume').style.setProperty('--vol',value+'%')
 $('mute').innerHTML=icon(value?'volume':'mute')
 $('mute').setAttribute('aria-label',value?'Mute':'Unmute')
}
$('mute').onclick=()=>{if(!audio.volume){audio.volume=.8;audio.muted=false}else audio.muted=!audio.muted;volume()}
$('volume').oninput=e=>{audio.muted=false;audio.volume=e.target.value/100;volume()}
audio.volume=.8;volume()
for(const f of ['all',...new Set(DEMOS.map(d=>d.filter))]){
 const b=document.createElement('button')
 b.innerHTML=f==='all'?'All <sup>'+DEMOS.length+'</sup>':genre(f)
 pressed(b,f===filter)
 b.onclick=()=>{
  filter=f;bag=[];historyStack=[]
  Array.from($('filters').children).forEach(el=>pressed(el,el===b))
  const q=queue()
  pads.forEach((p,i)=>{p.hidden=!q.includes(i)})
  animateGrid()
 }
 $('filters').append(b)
}
function animateGrid(){
 if(reduced.matches)return
 queue().forEach((i,k)=>pads[i].animate([{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:250,delay:Math.min(k*16,160),fill:'backwards'}))
}
for(const type of ['grid','rows'])$(type).onclick=()=>{
 $('list').classList.toggle('rows',type==='rows')
 pressed($('grid'),type==='grid');pressed($('rows'),type==='rows');animateGrid()
}
for(const id of ['vinyl','midiMode'])$(id).onclick=()=>{
 mode=id
 const vinyl=id==='vinyl'
 $('table').hidden=!vinyl;$('roll').hidden=vinyl
 pressed($('vinyl'),vinyl);pressed($('midiMode'),!vinyl)
 render()
}
new IntersectionObserver(([entry])=>{transportVisible=entry.isIntersecting;updateMini()}).observe($('play'))
document.addEventListener('keydown',e=>{
 if(e.altKey||e.ctrlKey||e.metaKey||e.target.matches('button,a,input')||e.repeat)return
 if(e.code==='Space'){e.preventDefault();toggle()}
 if(e.code==='ArrowRight')step(1)
 if(e.code==='ArrowLeft')step(-1)
})

// Canvas coordinates stay in CSS pixels, including on high DPI screens.
function surface(id){
 const el=$(id),w=el.clientWidth,h=el.clientHeight,r=Math.min(devicePixelRatio,2)
 if(!w||!h)return null
 if(el.width!==Math.round(w*r)||el.height!==Math.round(h*r)){
  el.width=Math.round(w*r);el.height=Math.round(h*r)
 }
 const ctx=el.getContext('2d')
 ctx.setTransform(r,0,0,r,0,0);ctx.clearRect(0,0,w,h)
 return {ctx,w,h}
}
function waveform(p){
 const s=surface('peaks');if(!s)return
 const {ctx:c,w,h}=s,peaks=track().peaks,N=Math.floor(w/3.5),step=w/N
 for(let i=0;i<N;i++){
  const x=i/N,y=Math.max(2,peaks[Math.floor(x*peaks.length)]*(h-5))
  c.fillStyle=x<p?accent(track()):x<hover?'#e7e5df':'#8c8d91'
  c.fillRect(i*step,(h-y)/2,step*.63,y)
 }
 c.fillStyle=accent(track());c.fillRect(p*(w-2),0,2,h)
}
let rollStart=0,rollLength=0
function piano(t){
 const s=surface('piano');if(!s)return
 const {ctx:c,w,h}=s,bar=240000/track().bpm
 rollLength=bar*4
 rollStart=Math.max(0,Math.min((track().bars-4)*bar,t-rollLength*.26))
 const scale=w/rollLength,row=(h-14)/72
 c.font='10px Consolas, monospace'
 for(let i=0;i<=track().bars*4;i++){
  let x=(i*bar/4-rollStart)*scale
  if(x<-15||x>w)continue
  if(i%4===0){
   c.fillStyle='#aaabb1';c.fillText(String(i/4+1),x+3,10)
  }
  c.fillStyle=i%4?'#ffffff0d':'#ffffff2c';c.fillRect(x,14,1,h)
 }
 for(let i=0;i<72;i++){
  c.fillStyle=[1,3,6,8,10].includes(i%12)?'#0004':'#ffffff05'
  c.fillRect(0,h-row*(i+1),w,row)
 }
 let sounding=0
 for(const [ms,len,note,channel,v] of ROLLS[index]){
  if(ms>rollStart+rollLength)break
  if(ms+len<rollStart)continue
  const on=ms<=t&&t<ms+len
  if(on)sounding++
  c.globalAlpha=on?1:.4+.56*v/127
  c.fillStyle=on?'#fff':channel===9?'#ff8b50':['#68cbff','#b68afe','#ffcc5d','#46dcc0','#ff6c91'][channel%5]
  c.fillRect((ms-rollStart)*scale,h-(note-23)*row,Math.max(1.7,len*scale-1),Math.max(1.5,row*.88))
 }
 c.globalAlpha=1;c.fillStyle='#fff';c.fillRect(Math.min(w-1,(t-rollStart)*scale),13,1.4,h)
 $('bars').textContent='Bar '+Math.min(track().bars,Math.floor(t/bar)+1)+' / '+track().bars
 $('notes').textContent=sounding+' notes'
}
function render(){
 const t=audio.currentTime,p=Math.min(1,t/duration())
 $('elapsed').textContent=fmt(t);$('duration').textContent=fmt(duration())
 $('seek').value=Math.round(p*10000);$('seek').setAttribute('aria-valuetext',fmt(t)+' of '+fmt(duration()))
 waveform(p)
 // Scrubbing temporarily pauses audio but keeps the stylus over the record.
 const engaged = !audio.paused || Boolean(drag?.moved)
 $('deck').style.setProperty('--angle',engaged ? (23+22*p)+'deg' : '5deg')
 if(mode==='vinyl'){
  $('art').style.transform='rotate('+(reduced.matches?0:t*200)+'deg)'
 }else piano(t*1000)
}
function update(now){
 if(document.hidden||audio.paused)return
 if(now-lastPaint>(reduced.matches?130:30)){render();lastPaint=now}
 frame=requestAnimationFrame(update)
}
function restart(){
 cancelAnimationFrame(frame);render()
 if(!audio.paused&&!document.hidden)frame=requestAnimationFrame(update)
}
for(const ev of ['playing','pause','seeking','seeked','loadedmetadata','ended'])audio.addEventListener(ev,restart)
document.addEventListener('visibilitychange',restart)
reduced.addEventListener('change',restart)
new ResizeObserver(render).observe($('deck'))
$('wave').onpointermove=e=>{
 const rect=$('wave').getBoundingClientRect()
 hover=Math.min(1,Math.max(0,(e.clientX-rect.left)/rect.width))
 $('hint').hidden=false;$('hint').style.left=hover*100+'%';$('hint').textContent=fmt(hover*duration());waveform(audio.currentTime/duration())
}
$('wave').onpointerleave=()=>{hover=-1;$('hint').hidden=true;render()}
$('piano').onpointerdown=e=>{
 const r=e.currentTarget.getBoundingClientRect()
 audio.currentTime=Math.min(duration(),(rollStart+(e.clientX-r.left)/r.width*rollLength)/1000)
 render()
}
// A full drag around the platter seeks eight seconds.
const disc=$('discControl')
function polar(e){
 const r=disc.getBoundingClientRect()
 return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)
}
disc.onpointerdown=e=>{
 if(e.button!==0)return
 disc.setPointerCapture(e.pointerId)
 drag={x:e.clientX,y:e.clientY,angle:polar(e),resume:!audio.paused,moved:false}
}
disc.onpointermove=e=>{
 if(!drag||!disc.hasPointerCapture(e.pointerId))return
 if(!drag.moved&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return
 if(!drag.moved){drag.moved=true;audio.pause()}
 const angle=polar(e),delta=angle-drag.angle
 audio.currentTime=Math.max(0,Math.min(duration()-.01,audio.currentTime+Math.atan2(Math.sin(delta),Math.cos(delta))*4/Math.PI))
 drag.angle=angle;render()
}
disc.onpointerup=e=>{
 if(!drag)return
 const {moved,resume}=drag;drag=null
 if(!moved)toggle();else if(resume)play()
 render()
}
disc.onpointercancel=disc.onlostpointercapture=()=>{
 if(!drag)return
 const resume=drag.moved && drag.resume
 drag=null
 if(resume)play()
 render()
}
disc.onclick=e=>{if(e.detail===0)toggle()}
load(0,false)
const phone=matchMedia('(max-width:550px)')
function positionLink(){
 document.querySelector(phone.matches?'.controls':'.info').append($('midi'))
}
phone.addEventListener('change',positionLink)
positionLink()
