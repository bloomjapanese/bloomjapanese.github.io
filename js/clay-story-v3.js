// Thirty original clay subjects, mapped to Daisy's unchanged copy.
(() => {
  const root='img/clay-story/';
  const q=s=>{const el=document.querySelector(s);if(!el)throw new Error('Clay placement missing: '+s);return el;};
  function art(name){const img=document.createElement('img');img.src=root+name+'.webp';img.alt='';img.className='story-clay';img.width=160;img.height=160;img.loading='lazy';img.decoding='async';img.setAttribute('aria-hidden','true');img.dataset.clayStory=name;return img;}
  function replace(selector,name){const old=q(selector);const img=art(name);img.className=old.className+' story-clay';old.replaceWith(img);return img;}
  function rack(selector,names,position='prepend'){const row=document.createElement('div');row.className='story-clay-rack';row.setAttribute('aria-hidden','true');names.forEach(n=>row.append(art(n)));q(selector)[position](row);return row;}
  replace('.resource-charm','printer');
  replace('.mission-entry:nth-child(2)>.clay-prop','telescope');
  replace('.mission-entry:nth-child(3)>.clay-prop','rainbow');
  replace('.welcome-note>.clay-charm','watering_can');
  q('.explore-section .section-title').append(art('compass'));
  replace('.academic-note>.clay-charm','graduation_cap');
  q('.letter-note:first-child>.clay-prop').remove();
  rack('.letter-note:first-child',['globe','suitcase','bridge']);
  q('.letter-note:nth-child(2)>.clay-prop').remove();
  rack('.letter-note:nth-child(2)',['seedlings','speech_bubbles']);
  replace('.theme-1 .field-note>.clay-charm','flashcards');
  replace('.theme-1 .theme-label>.clay-prop','habit_calendar');
  replace('.theme-2 .theme-label>.clay-prop','teapot');
  replace('.theme-2 .field-note>.clay-charm','open_door');
  replace('.theme-3 .theme-label>.clay-prop','school_clock');
  replace('.theme-3 .field-note>.clay-charm','balance_scale');
  const school=rack('.theme-3 .theme-copy',['school_lunch','broom_dustpan','badminton']);
  q('.theme-3 .field-note').before(school);
  q('#kanji').append(art('writing_brush'));
  const phone=art('phone');phone.classList.add('story-card-badge');q('.dl-card.tall').append(phone);
  replace('.curriculum-set .chapter-prop.left>.clay-prop','headphones');
  q('.dl-sub').append(art('answer_sheet'));
  rack('.howto',['crayons','drawing_tablet']);
  replace('.gallery-shelf>.clay-prop:first-child','easel');
  replace('.gallery-shelf>.clay-prop:last-child','envelope');
  const message=art('art_message');message.classList.add('story-message');q('.howto li:nth-child(3)').append(message);

  // One flower per decorated frame; keep space clear for reading.
  const arrangements={
    home:[['.home-title',2],['.theme-card',2],['.preview-sheet',2],['.mission-entry',2],['.explore-section .section-title',2]],
    about:[['.chapter',2],['.paper',2],['.academic-note',2],['.letter-note',4],['.teaching-journey .section-title',2]],
    themes:[['.chapter',2],['.room-frame',4],['.field-note',2]],
    curriculum:[['.chapter',2],['.dl-card',2],['.study-tabs>a',2]],
    gallery:[['.chapter',2],['.empty-frame',4],['.gallery-shelf',2],['#send-drawing',2],['.consent',2]]
  };
  const colors=['white','yellow','white','pink','white'];
  for(const [page,groups] of Object.entries(arrangements)){
    const view=q('.view[data-view="'+page+'"]');let n=0;
    for(const [selector,count] of groups){
      for(const host of view.querySelectorAll(selector)){
        host.classList.add('daisy-flower-host');
        for(let i=0;i<Math.min(count,1);i++){
          const img=document.createElement('img');img.src='img/clay/clay_brand_daisy_'+colors[n%colors.length]+'.webp';img.alt='';img.setAttribute('aria-hidden','true');img.className='scattered-daisy daisy-corner-'+i;img.width=42;img.height=42;img.loading=page==='home'&&host.classList.contains('home-title')?'eager':'lazy';img.decoding='async';img.style.setProperty('--flower-rotation',((n*29)%55-27)+'deg');img.style.setProperty('--flower-size',(n%3===0?42:34)+'px');host.append(img);n++;
        }
      }
    }
    view.dataset.scatteredDaisies=String(n);
  }
})();
