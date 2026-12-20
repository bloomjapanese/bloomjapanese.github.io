(() => {
  'use strict';
  // A local calendar day is shared by the game, the passport and the garden.
  const plans = [
    {id:'gate',walk:'person',name:'Kaminarimon',label:'雷門',color:'#bd4050',
     goal:'Ask Misaki how to get to Kaminarimon.',jp:'雷門はどこですか？',rom:'Kaminarimon wa doko desu ka?',tip:'Choose “Where’s Kaminarimon?” or ask in Japanese.'},
    {id:'shift',walk:'shop',name:'Store',label:'コンビニ',color:'#236393',
     goal:'Serve one customer at the convenience store.',jp:'いらっしゃいませ！',rom:'Irasshaimase!',tip:'Choose “Work a shift” and help your first customer through checkout.'},
    {id:'ramen',walk:'ramen',name:'Ramen',label:'ラーメン',color:'#ae5624',
     goal:'Order a bowl of ramen.',jp:'ラーメンをください。',rom:'Rāmen o kudasai.',tip:'Choose your broth and topping, hand over your ticket and pick how firm you like your noodles.'},
    {id:'dango',walk:'dango',name:'Dango',label:'お団子',color:'#486f4b',
     goal:'Buy dango on Nakamise Street.',jp:'一本ください。',rom:'Ippon kudasai.',tip:'Choose your dango and finish paying at the stand.'},
    {id:'sushi',walk:'sushi',name:'Sushi',label:'回転寿司',color:'#835595',
     goal:'Order a plate of sushi.',jp:'一皿ください。',rom:'Hitosara kudasai.',tip:'Take a seat, pick your sushi and confirm your order.'}
  ];
  const byId = new Map(plans.map(plan => [plan.id, plan]));
  const prefix = 'jwd-mission-v1:';
  const pad = n => String(n).padStart(2,'0');
  function day(now=new Date()){
    return [now.getFullYear(),pad(now.getMonth()+1),pad(now.getDate())].join('-');
  }
  function planFor(date) {
    const delta = (Date.parse(date+'T00:00:00Z')-Date.UTC(2026,11,20))/86400000;
    return plans[((delta%plans.length)+plans.length)%plans.length];
  }
  const paperDate = date => new Date(date+'T12:00:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});
  const memory = new Map();
  let mode='local';
  function stamps(){
    mode=memory.size?'memory':'local';
    const found = new Map(memory);
    for (const storage of ['sessionStorage','localStorage']) {
      try {
        const db=window[storage];
        for (let i=0;i<db.length;i++) {
          const key=db.key(i);
          if (!key?.startsWith(prefix)) continue;
          const date=key.slice(prefix.length), id=db.getItem(key);
          if (/^\d{4}-\d{2}-\d{2}$/.test(date) && day(new Date(date+'T12:00:00'))===date && byId.has(id)) {
            found.set(date,id);
            if (storage==='sessionStorage' && mode==='local') mode='session';
          }
        }
      } catch { if (storage==='localStorage' && mode==='local') mode='session'; }
    }
    return Array.from(found, ([date,id])=>({date,...byId.get(id)})).sort((a,b)=>a.date.localeCompare(b.date));
  }
  // One key per day. A repeated action or a second tab cannot add a second reward.
  function save(date,id){
    try { localStorage.setItem(prefix+date,id);mode='local'; }
    catch {
      try { sessionStorage.setItem(prefix+date,id);mode='session'; }
      catch { memory.set(date,id);mode='memory'; }
    }
  }
  const game=document.body.hasAttribute('data-mission-game');
  const home=game?'../':'';
  const $=id=>document.getElementById(id);
  const toneFor=id=>['white','pink','yellow'][plans.findIndex(plan=>plan.id===id)%3];
  const flower=(tone='pink')=>home+'img/clay/clay_brand_daisy_'+tone+'.webp';
  const symbols={
    gate:'<path d="M7 20h58M10 18Q36 9 62 18M14 24v26m44-26v26M8 50h14m28 0h14M10 28h52M36 8v6"/><path d="M26 29h20l-2 13q-8 9-16 0zM30 34h12m-12 5h12"/>',
    shift:'<path d="M11 26l6-13h38l6 13M14 33v19h44V33M21 52V36h12v16m7-16h11v9H40zM11 26q5 11 10 0 5 11 10 0 5 11 10 0 5 11 10 0 5 11 10 0H11m10 0 3-13m7 13 1-13m9 13-1-13m11 13-3-13"/>',
    ramen:'<path d="M9 30h54Q60 47 43 50H29Q12 47 9 30zm5 6h44M28 51v4h16v-4M39 27l21-16m-14 16 19-9M21 24c-7-7 6-8 0-15m10 15c-7-7 6-8 0-15"/>',
    dango:'<path d="M14 55l11-11M52 15l5-5"/><circle cx="29" cy="40" r="8"/><circle cx="40" cy="29" r="8"/><circle cx="51" cy="18" r="8"/><path d="M8 22h12m-6-6v12m35 17h10m-5-5v10"/>',
    sushi:'<path d="M11 29q2-16 25-16t25 16l-4 3H15zM17 32q-5 15 7 15h24q12 0 7-15M7 51h58m-48 4h38M32 14 21 30m22-16L32 30m21-12L43 30"/>'
  };
  function seal(entry,dim=false){
    return '<span aria-hidden="true" class="dm-seal'+(dim?' dm-dim':'')+'" style="--ink-stamp:'+entry.color+'"><svg viewBox="0 0 72 60">'+symbols[entry.id]+'</svg><b lang="ja">'+entry.label+'</b></span>';
  }
  function storageNote(){
    if(mode==='memory')return 'Storage is blocked. This stamp only lasts while this page is open.';
    if(mode==='session')return 'Storage is limited. Your stamps only last in this tab.';
    return 'One stamp and one flower per day. Saved in this browser.';
  }
  const book=document.createElement('dialog');
  book.className='dm-book';book.lang='en';
  book.setAttribute('aria-label','My Hinata passport');
  document.body.append(book);
  let sheet=0;
  function passport(page){
    const list=stamps(),last=Math.max(0,Math.ceil(list.length/6)-1);
    sheet=Math.min(last,Math.max(0,page??last));
    const slots=Array.from({length:6},(_,i)=>{
      const n=sheet*6+i, entry=list[n];
      return entry?'<li class="dm-filled" title="'+entry.goal+'">'+seal(entry)+'<strong>'+entry.name+'</strong><time datetime="'+entry.date+'">'+paperDate(entry.date)+'</time></li>':
        '<li class="dm-empty" aria-label="Empty space '+(n+1)+'"><span>'+pad(n+1)+'</span></li>';
    }).join('');
    book.innerHTML='<div class="dm-paper"><button type="button" class="dm-x" aria-label="Close passport">×</button>'+
      '<div class="dm-label">ひなた町 · HINATA TOWN</div><h2>My passport</h2><div class="dm-count">'+list.length+(list.length===1?' stamp':' stamps')+' · '+list.length+(list.length===1?' flower':' flowers')+'</div>'+
      '<ol class="dm-stamps">'+slots+'</ol>'+
      (list.length?'':'<p>Complete today’s mission to earn your first stamp.</p>')+
      (last?'<div class="dm-turn"><button type="button" aria-label="Previous page" '+(sheet===0?'disabled':'')+'>←</button> Page '+(sheet+1)+' of '+(last+1)+' <button type="button" aria-label="Next page" '+(sheet===last?'disabled':'')+'>→</button></div>':'')+
      '<div class="dm-actions"><a href="'+home+'#practice/garden">My garden</a><a href="'+home+'#town/daily">Today’s mission</a></div><small>'+storageNote()+'</small></div>';
    book.querySelector('.dm-x').onclick=()=>book.close();
    book.querySelectorAll('.dm-turn button').forEach((b,i)=>b.onclick=()=>passport(sheet+(i?1:-1)));
    book.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>book.close()));
    if(!book.open)book.showModal();
    book.querySelector('.dm-x').focus({preventScroll:true});
  }
  book.addEventListener('keydown',e=>e.stopPropagation());
  book.addEventListener('click',e=>{if(e.target===book)book.close()});
  const cover='<span class="dm-cover" aria-hidden="true"><b>HINATA</b><img src="'+flower('yellow')+'" alt=""><span>PASSPORT</span></span>';
  let activeDay='',gardenPage=-1;
  function showGarden(list){
    const wrap=$('dm-blooms'),row=$('dm-garden');
    if(!wrap||!row)return;
    const count=list.length;
    const last=Math.max(0,Math.ceil(count/10)-1);
    if(gardenPage<0||gardenPage>last)gardenPage=last;
    const end=count-(last-gardenPage)*10, begin=Math.max(0,end-10);
    const page=list.slice(begin,end);
    wrap.parentElement.classList.toggle('dm-planted',count>0);
    wrap.innerHTML=page.map((entry,i)=>{
      const x=50+(i%2===0?1:-1)*Math.ceil(i/2)*9.1;
      return '<span style="left:'+x+'%;--tilt:'+(i%3-1)*10+'deg" title="'+entry.name+' · '+paperDate(entry.date)+'"><img alt="" src="'+flower(toneFor(entry.id))+'"></span>';
    }).join('');
    row.innerHTML='<div><strong>'+(count===0?'Grow a mission flower':count===1?'1 mission flower':count+' mission flowers')+'</strong>'+
      (last?'<div class="dm-turn"><button type="button" aria-label="Earlier flowers" '+(gardenPage===0?'disabled':'')+'>←</button> '+(begin+1)+'–'+end+' of '+count+' <button type="button" aria-label="Later flowers" '+(gardenPage===last?'disabled':'')+'>→</button></div>':'')+
      '</div><div class="dm-actions"><button type="button" data-book>My passport</button><a href="#town/daily">Today’s mission</a></div>';
    row.querySelector('[data-book]').onclick=()=>passport();
    row.querySelectorAll('.dm-turn button').forEach((b,i)=>b.onclick=()=>{gardenPage+=i?1:-1;showGarden(list)});
  }
  function refresh(){
    const date=day(), plan=planFor(date), list=stamps(), done=list.find(item=>item.date===date);
    if(game && $('dm-hint').open && (done || activeDay!==date))$('dm-hint').close();
    activeDay=date;
    if(book.open)passport(sheet);
    if(game){
      const chip=$('dm-chip');
      chip.innerHTML=done?'✓ My passport · '+list.length:'Today’s mission';
      chip.title=done?'Open your passport':plan.goal;
      chip.onclick=()=>done?passport():showHint(plan);
      return;
    }
    const host=$('daily');
    const start='./town/?walk='+plan.walk+'&daily='+plan.id;
    host.innerHTML='<div class="dm-ticket"><div class="dm-task"><div class="dm-label">'+(done?'✓ Mission complete':'Today’s mission')+' · '+paperDate(date)+'</div>'+
      '<h2>'+plan.goal+'</h2>'+
      (done?'<p>Your passport has a new stamp. A flower bloomed in your garden!</p>':
        '<p><b lang="ja">'+plan.jp+'</b> <span lang="ja-Latn">'+plan.rom+'</span></p>')+
      '<div class="dm-actions">'+(done?'<a href="#practice/garden">See my flower →</a>':'<a class="dm-start" href="'+start+'">Start mission →</a>')+'</div></div>'+
      '<button class="dm-pass" type="button" aria-label="Open my passport, '+list.length+(list.length===1?' stamp':' stamps')+'">'+(done?seal(done):cover)+'<strong>My passport</strong><span>'+list.length+(list.length===1?' stamp':' stamps')+' →</span></button></div>';
    host.querySelector('button').onclick=()=>passport();
    showGarden(list);
  }
  function showHint(plan){
    const el=$('dm-hint');
    el.innerHTML='<div class="dm-label">Today’s mission</div><h2>'+plan.goal+'</h2><p lang="ja">'+plan.jp+'</p><p>'+plan.tip+'</p><div class="dm-actions"><button type="button" data-walk>Take me there</button><button type="button">My passport</button><button type="button" data-close>Keep playing</button></div>';
    el.querySelector('[data-walk]').onclick=()=>{el.close();window.DaisyMission.walk?.(plan.walk)};
    el.querySelector('[data-close]').onclick=()=>el.close();
    el.querySelector('button:nth-child(2)').onclick=()=>{el.close();passport()};
    el.showModal();
  }
  function complete(id){
    const date=day(), plan=planFor(date);
    if(id!==plan.id || stamps().some(stamp=>stamp.date===date))return;
    save(date,id);
    refresh();
    const toast=$('dm-reward');
    toast.innerHTML=seal(plan)+'<span><strong>Mission complete!</strong> +1 stamp · +1 flower<br><u>Open my passport</u></span><img alt="" src="'+flower(toneFor(plan.id))+'">';
    toast.onclick=()=>{toast.hidden=true;passport()};
    toast.hidden=false;
    setTimeout(()=>toast.hidden=true,6200);
  }
  if(game){
    const hud=document.createElement('div');
    hud.className='dm-hud';hud.lang='en';
    hud.innerHTML='<button type="button" id="dm-chip"></button><button type="button" id="dm-reward" aria-live="polite" hidden></button><dialog id="dm-hint" aria-label="Today’s mission"></dialog>';
    document.body.append(hud);
    hud.addEventListener('keydown',e=>{if(e.target!==$('dm-chip')||e.code==='Space')e.stopPropagation()});
    window.DaisyMission={complete};
  }
  let timer;
  function sync(){
    clearTimeout(timer);
    const now=new Date();
    if(day(now)!==activeDay)gardenPage=-1;
    refresh();
    timer=setTimeout(sync,new Date(now.getFullYear(),now.getMonth(),now.getDate()+1)-now+200);
  }
  window.addEventListener('pageshow',event=>{
    sync();
    if(!game && !event.persisted && location.hash==='#town/daily'){
      requestAnimationFrame(()=>$('daily')?.scrollIntoView({block:'start',behavior:'instant'}));
    }
  });
  window.addEventListener('storage',e=>{if(!e.key||e.key.startsWith(prefix)){gardenPage=-1;sync()}});
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)sync()});
  window.addEventListener('hashchange',()=>{if(book.open)book.close();sync()});
  sync();
})();
