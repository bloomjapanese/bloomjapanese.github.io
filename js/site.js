'use strict';
const views = [...document.querySelectorAll('.view')];
const menu = document.querySelector('.menu-toggle');
const navigation = document.getElementById('navigation');
const titles = {home:'Home',about:'About me',themes:'Themes',curriculum:'Curriculum',gallery:'Art gallery',town:'3D Game',practice:'Practice'};
function closeMenu(){ menu.setAttribute('aria-expanded','false'); navigation.classList.remove('is-open'); }
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(open));navigation.classList.toggle('is-open',open);});
document.addEventListener('keydown',event=>{if(event.key==='Escape' && menu.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus();}});
navigation.addEventListener('click',event=>{if(event.target.closest('a'))closeMenu();});
function show({focus=false}={}){
  if(location.hash==='#main-content'){document.getElementById('main-content').focus();return;}
  const [requested,anchor]=(location.hash.slice(1)||'home').split('/');
  const name=Object.hasOwn(titles,requested)?requested:'home';
  const current=views.find(view=>view.dataset.view===name);
  views.forEach(view=>{view.hidden=view!==current;});
  document.querySelectorAll('[data-link]').forEach(link=>{if(link.dataset.link===name)link.setAttribute('aria-current','page');else link.removeAttribute('aria-current');});
  document.title=`${titles[name]} · Japanese with Daisy`;
  closeMenu();
  requestAnimationFrame(()=>{
    if(name==='practice')return;
    const target=anchor?document.getElementById(anchor):null;
    if(target && current.contains(target)){target.scrollIntoView({block:'start'});if(focus){if(!target.matches('a')) target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}}
    else{window.scrollTo(0,0);if(focus)current.querySelector('h1')?.focus({preventScroll:true});}
  });
}
window.addEventListener('hashchange',()=>{show({focus:true});if(window.SITE.trackPageView)window.SITE.trackPageView();});
show();
document.querySelectorAll('.fl[data-fl]').forEach(el=>{const color=['pink','yellow'].includes(el.dataset.fl)?el.dataset.fl:'white';el.innerHTML=`<img src="img/clay/clay_brand_daisy_${color}.webp" alt="" aria-hidden="true">`;});

// ---------- lesson paths (videos) ----------
const YT=id=>"https://www.youtube.com/watch?v="+id;
function lessonCard(n,title,chars,vid){
  const b=document.createElement(vid?"a":"div");
  b.className="lesson"+(vid?"":" is-soon");
  if(vid){b.href=YT(vid);b.target="_blank";b.rel="noopener";}
  b.innerHTML=`<div><div class="n">Lesson ${String(n).padStart(2,"0")}</div><div class="t"></div><div class="k" lang="ja"></div></div>`+(vid?`<span class="watch">▶ Watch</span>`:`<span class="soon">Coming Soon</span>`);
  b.querySelector(".t").textContent=title;b.querySelector(".k").textContent=chars;
  if(vid)b.setAttribute("aria-label",`Watch Lesson ${n}: ${title} on YouTube`);
  return b;
}
// Keep the scheduled lesson inactive until its YouTube release, even in an open tab.
const scheduledLesson=document.querySelector(".kana-video[data-href]");
if(scheduledLesson){
  const notice=scheduledLesson.querySelector("time");
  const remaining=Date.parse(notice.dateTime)-Date.now();
  function enableLesson(){
    scheduledLesson.href=scheduledLesson.dataset.href;
    scheduledLesson.removeAttribute("data-href");
    notice.remove();
  }
  if(remaining>0) setTimeout(enableLesson,remaining);
  else enableLesson();
}
const L=[["Basic Kanji & Building Blocks","口日目田門人","IMU-MBGbzhM"],["Days & Weekdays","月火水木金土","kr9j_BTN2dE"],["Time Expressions","年今毎時間分半午前後"],["People, Family & Identity","男女子父母友名何私"],["School & Learning","先生学校本語文字"],["Positions","上下中外左右"],["Countries, Nature & Weather","王国山川天気雨"],["Movement & Transportation","行来帰入出乗車駅"],["Communication & Language","見聞話読書言"],["Daily Life & Activities","食飲買休会立電"],["Size, Quantity & Qualities","大小高安長多少新古"]];
[["kgrid",L]].forEach(([id,list])=>{const g=document.getElementById(id);list.forEach((l,i)=>g.appendChild(lessonCard(i+1,l[0],l[1],l[2])));});

// ---------- gallery (approved pictures listed in gallery.json) ----------
fetch("gallery.json",{cache:"no-cache"}).then(r=>r.ok?r.json():[]).then(list=>{
  const items=(Array.isArray(list)?list:[]).filter(x=>x&&x.file);
  if(!items.length)return;
  const box=document.getElementById("galleryBox");box.innerHTML="";
  const grid=document.createElement("div");grid.className="gallery";
  items.forEach(v=>{const fig=document.createElement("figure");fig.className="art";if(typeof v.title==="string")fig.dataset.title=v.title;
    const img=document.createElement("img");img.loading="lazy";img.src=v.file;img.alt=v.like?("Drawing: "+v.like):"Learner drawing";
    const cap=document.createElement("figcaption");const q=document.createElement("p");q.className="q";q.textContent=v.like||"";
    const who=document.createElement("div");who.className="who";const sp=document.createElement("span");sp.textContent=v.sign||"A Japanese learner";who.appendChild(sp);
    cap.append(q,who);fig.append(img,cap);grid.appendChild(fig);});
  box.appendChild(grid);

}).catch(()=>{});
