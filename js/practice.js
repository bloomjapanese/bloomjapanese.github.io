(() => {
'use strict';
const $=id=>document.getElementById('pr-'+id);
const all=selector=>Array.from(document.querySelectorAll(selector));
const kana=window.DaisyKana;
const groups=[kana.map(r=>r[0]),kana.map(r=>r[1]),[...L.map(l=>l[1]).join('')]];
const labels=['Hiragana','Katakana','Kanji'];
const keys=['kana','katakana','garden'];
const storageKey='jwd-practice-v1';
let saved=true, learned=new Set(), result=null, bed=0, active='';
try {
  const data=JSON.parse(localStorage.getItem(storageKey)||'{}');
  if (Array.isArray(data.known)) learned=new Set(data.known.filter(c=>groups.some(g=>g.includes(c))));
  if(Array.isArray(data.quiz)&&data.quiz.length===10&&data.quiz.every(a=>Number.isInteger(a)&&a>=-1&&a<3))result=data.quiz;
} catch {saved=false}
function storageNote(){
  $('storage').textContent=saved?'Your progress and last score stay in this browser. Clearing site data erases them.':'Storage is unavailable. Your progress lasts until you close or reload this page.';
}
function save(){
  try{localStorage.setItem(storageKey,JSON.stringify({known:[...learned],quiz:result}));saved=true}
  catch{saved=false}
  storageNote();
}
function mark(c){
  if(learned.has(c))learned.delete(c);else learned.add(c);
  save();
}
function button(label,fn){
  const b=document.createElement('button');
  b.type='button';b.textContent=label;b.onclick=fn;return b;
}
// Name input and the picture never enter a request, a route or local storage.
const latin=$('latin'),jp=$('jp'),canvas=$('canvas'),ctx=canvas.getContext('2d');
let design=0,cardReady=false,started=false;
const art={};
const themes=[
  ['#ffe1ea','#e86e99','gallery','clay_japan_sakura','clay_brand_daisy_pink'],
  ['#d9f2ff','#5a91c5','chapter','clay_japan_fuji','clay_brand_daisy_white'],
  ['#d9f5e5','#479572','corners','clay_brand_daisy_pot','clay_brand_daisy_yellow']
];
async function initArt(){
  if(started)return;
  started=true;
  const files=['brand/bloom-japanese',...themes.flatMap(t=>['european-clay/'+t[2],'clay/'+t[3],'clay/'+t[4]])];
  await Promise.allSettled(files.map(async file=>{
    const img=new Image();img.src='img/'+file+(file==='brand/bloom-japanese'?'.png':'.webp');await img.decode();art[file.split('/')[1]]=img;
  }));
  await Promise.allSettled([document.fonts.load('700 64px Nunito'),document.fonts.load('600 100px Klee','カタカナ')]);
  cardReady=true;drawCard();
}
function drawCard(){
  const name=latin.value.trim(),kat=jp.value.trim();
  const valid=!!kat && /^[ァ-ヺー・ヽヾ 　]+$/u.test(kat) && /[ァ-ヺ]/u.test(kat);
  const okName=/^[\p{L}\p{M} .’'\-]+$/u.test(name);
  $('save').disabled=!(cardReady&&valid&&okName);
  $('hint').textContent=kat&&!valid?'Use katakana for the second line. You can include ー and ・.':name&&(!okName||!kat)?'Check your name and add its katakana spelling below.':'Names can sound different. Edit the katakana to match how you say yours.';
  const [bg,accent,frame,prop,flower]=themes[design];
  ctx.fillStyle=bg;ctx.fillRect(0,0,1440,900);
  function image(id,x,y,w,h=w,rotate=0){
    if(!art[id])return;
    ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate(rotate);ctx.drawImage(art[id],-w/2,-h/2,w,h);ctx.restore();
  }
  function text(value,y,size,font,max,color='#244D6B'){
    ctx.font=font.replace('@',size);const width=ctx.measureText(value).width;
    if(width>max)ctx.font=font.replace('@',Math.floor(size*max/width));
    ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(value,720,y,max);
  }
  image(frame,56,60,1328,730);
  image(prop,20,596,292,270,-.09);
  image(flower,1160,28,192,192,.2);
  image(flower,1065,123,100,100,-.18);
  image(flower,184,105,108,108);
  text('はじめまして',240,50,'600 @px Klee,sans-serif',690,accent);
  const demo=!name&&!kat;
  text(demo?'エミリー':kat,416,166,'600 @px Klee,sans-serif',1035);
  text(demo?'Emily':name,593,74,'700 @px Nunito,sans-serif',848);
  if(art['bloom-japanese'])image('bloom-japanese',510,740,420,140);
  else text('Bloom Japanese',808,42,'700 @px Nunito',620);
  canvas.setAttribute('aria-label',demo?'Example card for Emily, エミリー':name+' · '+kat);
}
latin.oninput=()=>{jp.value=window.DaisyName(latin.value).slice(0,44);drawCard()};
jp.oninput=drawCard;
all('#pr-design button').forEach((b,i)=>b.onclick=()=>{
  design=i;all('#pr-design button').forEach((el,j)=>el.setAttribute('aria-pressed',i===j));drawCard();
});
$('save').onclick=()=>{
  const link=document.createElement('a');
  link.download='My-katakana-card.png';link.href=canvas.toDataURL('image/png');link.click();
};
// The chart and the video share Daisy's stroke paths and chapter times.
const voice=new Audio();
let script=0,pos=0,anim,releaseTimer;
const release=Date.parse(document.querySelector('#katakana time')?.dateTime||'2026-12-20T20:00:00+09:00');
function listen(){
  const rom=kana[pos][2];
  $('audio-msg').textContent='';
  voice.src='audio/kana/'+rom+'.mp3';
  voice.play().catch(e=>{if(e.name!=='AbortError')$('audio-msg').textContent='Tap Listen to try the sound again.'});
}
function strokes(replay){
  cancelAnimationFrame(anim);
  const paths=kana[pos][5+script],svg=$('strokes');
  svg.setAttribute('aria-label',kana[pos][script]+' · '+paths.length+(paths.length===1?' stroke':' strokes'));
  svg.innerHTML='<path d="M250 -40V540 M-40 250H540" stroke="#aed3cd" stroke-dasharray="10 12" stroke-width="3"/>'+
    paths.map(d=>'<path d="'+d+'" class="pr-trace"/>').join('')+
    paths.map(d=>'<path d="'+d+'" class="pr-ink"/>').join('');
  const ink=[...svg.querySelectorAll('.pr-ink')];
  if(!replay && matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  let offset=0;
  const segments=ink.map(path=>{
    const len=path.getTotalLength(),duration=Math.max(440,len*1.45),start=offset;
    offset+=duration+175;path.style.strokeDasharray=len+' '+(len+1);path.style.strokeDashoffset=len;
    return {path,len,start,duration};
  });
  const start=performance.now();
  function frame(now){
    const elapsed=now-start;
    for(const s of segments){
      const p=Math.max(0,Math.min(1,(elapsed-s.start)/s.duration));
      s.path.style.opacity=p===0?0:1;s.path.style.strokeDashoffset=(1-p)*s.len;
      s.path.style.stroke=p<1?'#d44f80':'#205989';
    }
    if(elapsed<offset)anim=requestAnimationFrame(frame);
  }
  frame(start);
}
function videoLink(){
  clearTimeout(releaseTimer);
  const link=$('video'),row=kana[pos],sec=row[3+script];
  const left=release-Date.now();
  if(script===1 && left>0){
    link.removeAttribute('href');link.textContent='Video available Dec 20 at 8 PM (Japan time)';
    releaseTimer=setTimeout(videoLink,Math.min(left,2147483647));return;
  }
  const main=document.getElementById(script?'katakana':'hiragana');
  const url=new URL(main.getAttribute('href')||main.dataset.href);
  url.searchParams.set('t',sec+'s');link.href=url;
  link.textContent='Watch '+row[script]+' in the lesson ↗';
}
function updateMarker(){
  const known=learned.has(kana[pos][script]);
  $('learned').setAttribute('aria-pressed',known);
  $('learned').textContent=known?'✓ In my garden · Undo':'I know this one';
  all('#pr-letters button').forEach((b,i)=>{
    b.setAttribute('aria-pressed',i===pos);
    b.classList.toggle('is-known',learned.has(kana[i][script]));
  });
}
function choose(i,sound=true){
  pos=(i+46)%46;const row=kana[pos],count=row[5+script].length;
  $('reading').textContent=row[script]+' · '+(pos===44?'wo (o)':row[2])+' · '+count+(count===1?' stroke':' strokes');
  updateMarker();videoLink();strokes(false);if(sound)listen();
}
function chart(){
  bed=script;const grid=$('letters');grid.replaceChildren();
  all('.pr-switch a').forEach((a,i)=>a.setAttribute('aria-current',script===i?'page':'false'));
  $('sheet').href='downloads/Japanese-with-Daisy_'+labels[script]+'-Chart.pdf';
  kana.forEach((row,i)=>{
    const b=button(row[script],()=>{
      choose(i);
      if(matchMedia('(max-width:760px)').matches && $('strokes').getBoundingClientRect().top<95)
        document.querySelector('.pr-demo').scrollIntoView({block:'start',behavior:'instant'});
    });
    b.lang='ja';const rom=document.createElement('small');rom.lang='en';rom.textContent=row[2];b.append(rom);
    if(i>=35)b.style.gridColumn=[1,3,5,1,2,3,4,5,1,5,1][i-35];
    grid.append(b);
  });
  choose(pos,false);
}
$('prev').onclick=()=>choose(pos-1);
$('next').onclick=()=>choose(pos+1);
$('sound').onclick=listen;
$('replay').onclick=()=>strokes(true);
$('romaji').onchange=()=>$('letters').classList.toggle('pr-no-romaji',!$('romaji').checked);
$('learned').onclick=()=>{mark(kana[pos][script]);updateMarker()};
// A short beginner check. The earliest gap guides the next step.
const questions=[
  ['How do you read ぬ?', ['ne','nu','me'],1,'ぬ is nu. Look for the little loop at the end.'],
  ['Which word says “sakura”?',['さくら','さかな','さくろ'],0,'さ・く・ら spells sakura, a cherry blossom.'],
  ['Which one says “tsu”?',['シ','ン','ツ'],2,'ツ starts with two short strokes that point down.'],
  ['Which word means coffee?',['ケーキ','コーヒー','コピー'],1,'コーヒー means coffee. The two long marks stretch the vowels.'],
  ['Which kanji means “mouth”?',['口','目','日'],0,'口 means mouth. 目 means eye and 日 can mean sun or day.'],
  ['What day is 水曜日?',['Monday','Friday','Wednesday'],2,'水曜日 (すいようび) is Wednesday. Look for 水, water.'],
  ['Which word means “to read”?',['よむ','のむ','きく'],0,'よむ means to read. のむ means to drink and きく can mean to listen.'],
  ['Complete the sentence “I drink water.”',['みず に のみます。','みず を のみます。','みず で のみます。'],1,'を marks what you drink. Here it’s みず, water.'],
  ['How do you say “I went yesterday”?',['きのう いきます。','きのう いきません。','きのう いきました。'],2,'いきました is the polite past form of いく, to go.'],
  ['Which sentence means “I’m reading a book now”?',['いま ほんを よんでいます。','いま ほんを かいています。','いま ほんを よみたいです。'],0,'よんでいます means “am reading.” よみたいです means “want to read.”']
];
const quiz=$('quiz');
let answers=[],pending=false;
function score(a){return questions.filter((q,i)=>q[2]===a[i]).length}
function restart(){answers=[];pending=false;ask()}
function ask(){
  const i=answers.length, [prompt,choices,correct,why]=questions[i];
  quiz.innerHTML='<div class="pr-status">Question '+(i+1)+' of 10</div><progress max="10" value="'+(i+1)+'"></progress><h2 tabindex="-1"></h2><div class="pr-options"></div><div role="status" class="pr-feedback"></div>';
  quiz.querySelector('h2').textContent=prompt;
  const options=quiz.querySelector('.pr-options'),feedback=quiz.querySelector('.pr-feedback');
  function answer(n){
    if(pending)return;pending=true;answers.push(n);
    [...options.children].forEach((b,j)=>{
      b.disabled=true;
      if(j===correct){b.classList.add('pr-right');b.textContent='✓ '+choices[j]}
      else if(j===n)b.classList.add('pr-review');
    });
    feedback.textContent=(n===correct?'You got it! ':n<0?'Let’s take a look. ':'Try this tip. ')+why;
    const next=button(i===9?'See my lesson →':'Next question →',()=>{
      pending=false;
      if(answers.length===10){result=answers.slice();save();showResult()}
      else ask();
    });
    next.className='pr-primary';quiz.append(next);next.focus({preventScroll:true});
  }
  choices.forEach((label,j)=>options.append(button(label,()=>answer(j))));
  options.append(button('I’m not sure yet',()=>answer(-1)));
  if(i)quiz.querySelector('h2').focus({preventScroll:true});
}
function showResult(){
  const count=score(result);
  let gap=result.findIndex((a,i)=>questions[i][2]!==a);
  const rec=gap<0?['Ready for more','You read all ten correctly. Try writing the N5 verbs from memory, then check your answers.','Try the N5 verb quiz','#curriculum/downloads']:
    gap<2?['First steps in hiragana','Start with the sounds in the hiragana chart. Listen and write one row at a time.','Practice hiragana','#practice/kana']:
    gap<4?['Building katakana skills','Try シ and ツ side by side. Then look for familiar words like コーヒー.','Practice katakana','#practice/katakana']:
    gap<6?['Getting started with kanji','Work through the first two kanji lessons. Look for shapes you already know.','See the kanji lessons','#curriculum/kanji']:
    ['Building sentences','Review the plain forms in the N5 verb quiz. Use each verb in a short sentence.','Find the verb quiz','#curriculum/downloads'];
  const petals=['pink','yellow','white'];
  const flowers=Array.from({length:count>=8?3:count>=4?2:1},(_,i)=>'<img src="img/clay/clay_brand_daisy_'+petals[i]+'.webp" alt="">').join('');
  quiz.innerHTML='<div class="pr-result"><div class="pr-bouquet">'+flowers+'</div><strong>'+count+' / 10</strong></div><h2 tabindex="-1">'+rec[0]+'</h2><p>'+rec[1]+'</p><a class="pr-primary" href="'+rec[3]+'">'+rec[2]+'</a><p class="pr-small">This short beginner check suggests what to practice next. It can’t predict a JLPT score.</p>';
  if(gap>=0){
    const review=document.createElement('details');review.innerHTML='<summary>Review the questions I missed</summary>';
    questions.forEach(([q,opts,index,tip],i)=>{
      if(result[i]===index)return;
      const line=document.createElement('p');line.textContent=q+' '+opts[index]+' — '+tip;review.append(line);
    });
    quiz.append(review);
  }
  quiz.append(button('Try again',restart));
  if(active==='quiz')quiz.querySelector('h2').focus({preventScroll:true});
}
function garden(newChar){
  const total=learned.size;
  $('total').textContent=total===0?'Every character you learn grows a flower. Pick one below to start.':
    total===1?'You’ve learned one character! Which one will you learn next?':total+' flowers for '+total+' characters you know.';
  const blooms=$('blooms'),beds=$('beds'),log=$('log');
  blooms.replaceChildren();beds.replaceChildren();log.replaceChildren();
  const colors=['pink','pink','yellow'];
  const flower=i=>'img/clay/clay_brand_daisy_'+colors[i]+'.webp';
  [...learned].forEach((c,index)=>{
    const type=groups.findIndex(g=>g.includes(c));
    const f=document.createElement('span'),pic=new Image();
    // Keep the first few blooms large, then use a denser arrangement.
    const columns=total<=9?9:total<=42?15:total<=105?23:29;
    const rows=total<=9?2:total<=42?3:total<=105?5:6;
    const slots=columns*rows;
    const n=(Math.floor(columns/2)+Math.floor(rows/2)*columns+index*([0,0,5,17,0,47,71][rows]))%slots;
    f.style.width=(rows===2?10:rows===3?6.4:rows===5?4:3.4)+'%';
    f.style.left=((n%columns)+.5)*100/columns+'%';f.style.top=(Math.floor(n/columns)+.5)*100/rows+'%';
    f.className='pr-flower pr-type'+type+(c===newChar?' pr-new':'');pic.src=flower(type);pic.alt='';f.append(pic);blooms.append(f);
  });
  groups.forEach((chars,i)=>{
    const b=button('',()=>{bed=i;garden();beds.children[bed].focus({preventScroll:true})});
    const num=chars.filter(c=>learned.has(c)).length;
    b.setAttribute('aria-pressed',bed===i);
    b.innerHTML='<img class="pr-type'+i+'" alt="" src="'+flower(i)+'"><span>'+labels[i]+'<small>'+num+' / '+chars.length+'</small></span>';
    beds.append(b);
  });
  $('log-note').textContent='Select each '+labels[bed].toLowerCase()+' character you know. Select it again to undo.';
  groups[bed].forEach(c=>{
    const b=button(c,()=>{
      mark(c);garden(learned.has(c)?c:null);
      log.children[groups[bed].indexOf(c)].focus({preventScroll:true});
    });
    b.setAttribute('aria-pressed',learned.has(c));b.lang='ja';log.append(b);
  });
  $('study').href=bed===2?'#curriculum/kanji':'#practice/'+keys[bed];
  $('study').textContent='Practice '+labels[bed].toLowerCase()+' →';
}
window.addEventListener('storage',event=>{
  if(event.key!==storageKey)return;
  try{
    const record=JSON.parse(event.newValue||'{}');
    const chars=record.known||[];
    if(!Array.isArray(chars))return;
    learned=new Set(chars.filter(c=>groups.some(g=>g.includes(c))));
    if(Array.isArray(record.quiz)&&record.quiz.length===10)result=record.quiz;
    if(active==='garden')garden();
    if(active==='kana')updateMarker();
  }catch{}
});
function openPractice(){
  const [page,part]=location.hash.slice(1).split('/');
  voice.pause();cancelAnimationFrame(anim);clearTimeout(releaseTimer);
  if(page!=='practice'){active='';return}
  const route=['name','kana','katakana','quiz','garden'].includes(part)?part:'kana';
  active=route==='katakana'?'kana':route;
  all('.pr-pane').forEach(el=>el.hidden=el.dataset.tool!==active);
  all('.practice-view .practice-nav a').forEach(a=>a.setAttribute('aria-current',a.hash==='#practice/'+active?'page':'false'));
  $('storage').hidden=active==='name';storageNote();
  if(active==='name'){initArt();drawCard()}
  if(active==='kana'){script=+(route==='katakana');chart()}
  if(active==='quiz' && !quiz.childElementCount){if(result)showResult();else restart()}
  if(active==='garden')garden();
  const pane=document.querySelector('.pr-pane:not([hidden])');
  document.title=pane.querySelector('h1').textContent+' · Bloom Japanese';
  requestAnimationFrame(()=>{
    if(!active)return;
    window.scrollTo({top:0,behavior:'instant'});
    pane.querySelector('h1').focus({preventScroll:true});
  });
}
window.addEventListener('hashchange',openPractice);
openPractice();
})();
