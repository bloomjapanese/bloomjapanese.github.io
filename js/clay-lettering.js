/* Actual 3D clay renders. Semantic source text remains in the DOM. */
(()=>{'use strict';
const selectors='h1,h2,h3,h4,.btn,#navigation a,.menu-toggle,.theme-jump a span,.explore-directory strong,.study-tabs strong,.tab-action,.dl-card .cap,.sheet-label strong,.download-action,.archive-label,.eyebrow,.step,.footer-links a,.cookie-link,.yt-all,summary,.llist a,.kgrid .t,.kgrid .watch,.chapter p,.empty b,.empty-frame span,.start-strip strong,.mini-label';
const skip='.cw-run,.clay-text-source,.home-title,.clay-wordmark,[aria-hidden="true"],.download-description,.download-audience,script,style';
fetch('img/clay-type/manifest.json?v=20261220-town').then(r=>{if(!r.ok)throw Error(r.status);return r.json()}).then(map=>{
const pending=new Set();
const loader=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){const art=entry.target.querySelector('.cw-art');art.src=art.dataset.src;loader.unobserve(entry.target)}}),{rootMargin:'600px'});
function enhance(){
 const nodes=new Set();
 document.querySelectorAll(selectors).forEach(host=>{
  if(host.closest(skip))return;
  if(host.matches('h1,h2,h3,h4')&&!host.hasAttribute('aria-label'))host.setAttribute('aria-label',host.textContent.trim());
  const walker=document.createTreeWalker(host,NodeFilter.SHOW_TEXT);
  let node;while((node=walker.nextNode()))if(node.textContent.trim()&&!node.parentElement.closest(skip))nodes.add(node);
 });
 nodes.forEach(node=>{
  const style=getComputedStyle(node.parentElement);
  const font=style.fontFamily.includes('Cormorant')?'serif':style.fontFamily.includes('Nunito')?'round':'sans';
  const run=document.createElement('span');run.className='cw-run';
  let found=false;
  for(const token of node.textContent.match(/\s+|[\u3040-\u30ff\u3400-\u9fff]|[^\s\u3040-\u30ff\u3400-\u9fff]+/gu)||[]){
   const family=/[\u3040-\u30ff\u3400-\u9fff]/u.test(token)?'japanese':font;
   const word=style.textTransform==='uppercase'?token.toUpperCase():token;
   const entry=map[family+'|'+word];
   if(!entry){run.append(document.createTextNode(token));if(/[\p{L}\p{N}&]/u.test(token))pending.add(family+'|'+word);continue;}
   found=true;
   const wrap=document.createElement('span');wrap.className='cw-word';
   const source=document.createElement('span');source.className='cw-source';source.textContent=token;
   const art=document.createElement('img');art.className='cw-art';art.alt='';art.setAttribute('aria-hidden','true');
   art.width=entry.px[0];art.height=entry.px[1];art.decoding='async';art.loading='eager';
   const opticalScale=family==='sans'?1.25:family==='round'?1.2:1;
   art.style.width=entry.w*opticalScale+'em';art.style.height=entry.h*opticalScale+'em';art.style.verticalAlign=entry.b*opticalScale+'em';
   art.addEventListener('load',()=>wrap.classList.add('is-ready'),{once:true});
   art.dataset.src='img/clay-type/'+entry.id+'.webp';wrap.append(source,art);run.append(wrap);
  }
  if(found){node.replaceWith(run);run.parentElement.classList.add('has-clay-lettering');run.querySelectorAll('.cw-word').forEach(word=>loader.observe(word));}
 });
 document.documentElement.dataset.clayMissing=JSON.stringify([...pending]);
}
enhance();
let queued=false;
const observer=new MutationObserver(records=>{
 if(!records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&!n.closest('.cw-run'))))return;
 if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;enhance()})}
});
observer.observe(document.querySelector('main'),{childList:true,subtree:true});
window.addEventListener('hashchange',enhance);
}).catch(()=>{/* Native text is the durable, accessible fallback. */});
})();
