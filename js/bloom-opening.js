(()=>{
 const link=document.querySelector('.top a.clay-wordmark')
 if(!link)return
 const wrap=document.createElement('div')
 wrap.className='brand clay-wordmark opening-wrap'
 link.before(wrap)
 link.className='logo-home'
 wrap.append(link)
 const canvas=document.createElement('canvas'),video=document.createElement('video')
 canvas.width=960;canvas.height=320;canvas.hidden=true
 canvas.setAttribute('aria-hidden','true')
 link.append(canvas)
 const button=document.createElement('button')
 button.type='button';button.className='logo-sound'
 wrap.append(button)
 const ctx=canvas.getContext('2d'),buffer=document.createElement('canvas')
 buffer.width=960;buffer.height=640
 const g=buffer.getContext('2d',{willReadFrequently:true})
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 const home=()=>['','#home','#main-content'].includes(location.hash)
 let serial=0,started=false,cb
 video.playsInline=true;video.preload='none';video.src='img/brand/bloom-opening.mp4'
 const sound='<path d="M3 9h4l5-4v14l-5-4H3z M16 8q4 4 0 8 M19 5q7 7 0 14"/>'
 function label(playing){
  const name=playing?'Stop intro':'Play intro with sound'
  button.title=name;button.setAttribute('aria-label',name)
  button.innerHTML='<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">'+(playing?'<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>':sound)+'</svg>'
 }
 function stop(){
  serial++;video.pause();cancelAnimationFrame(cb)
  wrap.classList.remove('moving');canvas.hidden=true;label(false)
 }
 function paint(n){
  if(n!==serial||video.ended)return
  if(video.readyState>=2){
   g.drawImage(video,0,0)
   const im=g.getImageData(0,0,960,320),alpha=g.getImageData(0,320,960,320).data
   for(let j=3;j<im.data.length;j+=4)im.data[j]=alpha[j-3]
   ctx.putImageData(im,0,0)
   canvas.hidden=false;wrap.classList.add('moving')
  }
  if(video.requestVideoFrameCallback)video.requestVideoFrameCallback(()=>paint(n))
  else cb=requestAnimationFrame(()=>paint(n))
 }
 async function play(manual){
  stop()
  const n=serial
  video.muted=false;video.currentTime=0
  try{await video.play()}catch(e){
   if(n!==serial)return
   if(manual||e.name!=='NotAllowedError')return stop()
   video.muted=true
   try{await video.play()}catch{if(n===serial)stop();return}
  }
  if(n===serial){label(!video.muted);paint(n)}
 }
 function update(){
  button.hidden=!home()
  if(!home()||document.hidden){stop();return}
  if(!started&&!reduced.matches){started=true;play(false)}
 }
 button.onclick=()=>{if(!video.paused&&!video.muted)stop();else play(true)}
 video.onended=stop;video.onerror=stop
 window.addEventListener('hashchange',update)
 window.addEventListener('pagehide',stop)
 document.addEventListener('visibilitychange',update)
 reduced.addEventListener('change',stop)
 label(false);update()
})()
