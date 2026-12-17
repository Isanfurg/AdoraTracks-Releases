const $=id=>document.getElementById(id)
$('menu').onclick=()=> $('menu').setAttribute('aria-expanded',$('links').classList.toggle('open'))
$('links').onclick=()=>{$('links').classList.remove('open');$('menu').setAttribute('aria-expanded','false')}
const play=$('play'),seek=$('seek'),hint=$('hint'),message=hint.textContent
let ctx,started=0,playing=false,offset=0,raf,revision=0
const tracks=['Batería','Bajo','Teclado','Pad','Click'].map((name,i)=>{
 const row=document.createElement('div'),color=['#b18bff','#50dcbc','#68baff','#ffad65','#e991c3'][i]
 row.className='row';row.style.setProperty('--c',color)
 row.innerHTML='<b>'+name+'</b><canvas width="1300" height="88"></canvas><input type="range" aria-label="Volumen '+name+'" min="0" max="100" value="75"><button aria-label="Silenciar '+name+'">M</button><button aria-label="Solo '+name+'">S</button>'
 $('tracks').append(row)
 const [mute,solo]=row.querySelectorAll('button'),volume=row.querySelector('input')
 const t={mute,solo,volume,canvas:row.querySelector('canvas'),color,muted:i===4,alone:false}
 mute.onclick=()=>{t.muted=!t.muted;mix()}
 solo.onclick=()=>{t.alone=!t.alone;if(t.alone)t.muted=false;mix()}
 volume.oninput=mix
 return t
})
function mix(){
 const any=tracks.some(t=>t.alone)
 for(const t of tracks){
  const active=!t.muted&&(!any||t.alone)
  t.mute.setAttribute('aria-pressed',t.muted)
  t.solo.setAttribute('aria-pressed',t.alone)
  t.canvas.style.opacity=active?1:.24
  if(t.gain)t.gain.gain.setTargetAtTime(active?t.volume.value/210:0,ctx.currentTime,.01)
 }
}
mix()
function draw(t,samples){
 const c=t.canvas.getContext('2d')
 c.fillStyle=t.color
 const peaks=[]
 for(let x=0;x<325;x++){
  let peak=0
  for(let j=Math.floor(x*samples.length/325);j<(x+1)*samples.length/325;j++)peak=Math.max(peak,Math.abs(samples[j]||0))
  peaks.push(peak)
 }
 const max=Math.max(.001,...peaks)
 peaks.forEach((p,i)=>{const h=2+38*p/max;c.fillRect(i*4,44-h,2.8,2*h)})
}
const ready=(async()=>{
 const decoder=new OfflineAudioContext(1,1,44100)
 await Promise.all(tracks.map(async(t,i)=>{
 const bytes=Uint8Array.from(atob(audioData[i]),v=>v.charCodeAt(0))
 t.buffer=await decoder.decodeAudioData(bytes.buffer)
 draw(t,t.buffer.getChannelData(0))
 }))
 return true
})().catch(()=>{hint.textContent='No se pudo cargar la demo. Prueba con un navegador actualizado.';play.disabled=true;return false})
function show(pos){
 seek.value=pos
 document.querySelector('time').firstChild.nodeValue='0:'+String(Math.floor(pos)).padStart(2,'0')+' '
}
function tick(){
 const pos=ctx.currentTime-started
 if(pos>=32){stop();offset=0;show(0);return}
 show(Math.max(0,pos));raf=requestAnimationFrame(tick)
}
function stop(){
 revision++
 if(playing){
 offset=Math.max(0,Math.min(32,ctx.currentTime-started))
 for(const t of tracks)t.node.stop()
 }
 cancelAnimationFrame(raf);playing=false
 play.setAttribute('aria-label','Reproducir demo')
 play.querySelector('path').setAttribute('d','M6 3L21 12 6 21Z')
}
async function start(){
 const id=++revision
 try{
 ctx??=new AudioContext()
 await ctx.resume()
 if(!await ready||id!==revision)return
 if(offset>=32)offset=0
 for(const t of tracks){
 if(!t.gain){t.gain=ctx.createGain();t.gain.gain.value=0;t.gain.connect(ctx.destination)}
 t.node=ctx.createBufferSource();t.node.buffer=t.buffer;t.node.connect(t.gain)
 }
 mix()
 const when=ctx.currentTime+.03
 for(const t of tracks)t.node.start(when,offset)
 started=when-offset;playing=true;hint.textContent=message
 play.setAttribute('aria-label','Pausar demo')
 play.querySelector('path').setAttribute('d','M5 3H10V21H5ZM14 3H19V21H14Z')
 tick()
 }catch{stop();hint.textContent='No se pudo reproducir el audio. Revisa los permisos de sonido.'}
}
play.onclick=()=>playing?stop():start()
seek.oninput=()=>{const resume=playing;stop();offset=Number(seek.value);show(offset);if(resume)start()}
$('reset').onclick=()=>{stop();offset=0;show(0);tracks.forEach((t,i)=>{t.muted=i===4;t.alone=false;t.volume.value=75});mix()}
window.addEventListener('pagehide',stop)
