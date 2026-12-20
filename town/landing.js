(() => {
  'use strict';
  const root = document.querySelector('.town-page');
  root.classList.add('town-ready');
  const motion = root.querySelector('.town-motion');
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const bubble = root.querySelector('.town-greeting');
  const lines = [
    ['こんにちは！', 'Konnichiwa!', 'Hello!'],
    ['おはよう！', 'Ohayō!', 'Morning!'],
    ['元気？', 'Genki?', 'How are you?'],
    ['またね！', 'Mata ne!', 'See you!']
  ];
  let index = 0;
  let paused = media.matches;
  let timer;
  function nextLine() {
    index = (index + 1) % lines.length;
    const [ja, rom, en] = lines[index];
    bubble.querySelector('[lang=ja]').textContent = ja;
    bubble.querySelector('[lang=ja-Latn]').textContent = rom;
    bubble.querySelector('.town-english').textContent = en;
  }
  const film = root.querySelector('#town-vision');
  const audio = new Audio();
  film?.addEventListener('play', resetAudio);
  const message = root.querySelector('.town-audio-message');
  const readings = {"station": {"times": [0.052, 0.35, 0.649, 0.947, 1.245, 1.554, 1.852, 2.229, 2.527, 2.825, 3.123, 3.423], "kana": ["か", "み", "な", "り", "も", "ん", "は", "ど", "こ", "で", "す", "か"]}, "dango": {"times": [0.052, 0.35, 0.577, 0.878, 1.255, 1.553, 1.851, 2.15], "kana": ["い", "っ", "ぽ", "ん", "く", "だ", "さ", "い"]}, "store": {"times": [0.052, 0.35, 0.649, 0.875, 1.181, 1.479, 1.777], "kana": ["い", "ら", "っ", "しゃ", "い", "ま", "せ"]}};
  let current, frame;
  function follow(card, beats) {
    if (card !== current) return;
    const {times} = readings[card.dataset.phrase];
    const active = times.filter(time => time <= audio.currentTime).length - 1;
    for (let i = 0; i < beats.length; i++) {
      beats[i].classList.toggle('sounding', i === active);
    }
    frame = requestAnimationFrame(() => follow(card, beats));
  }
  function resetAudio() {
    cancelAnimationFrame(frame);
    if (current) {
      current.querySelector('.sounding')?.classList.remove('sounding');
      current.classList.remove('is-playing');
      current.querySelector('.town-listen span').textContent = 'Listen';
      current = null;
    }
    audio.pause();
  }
  audio.addEventListener('ended', resetAudio);
  for (const card of root.querySelectorAll('[data-phrase]')) {
    const phrase = card.querySelector('[lang=ja]');
    const track = document.createElement('span');
    track.className = 'town-beats';
    track.setAttribute('aria-hidden','true');
    for (const kana of readings[card.dataset.phrase].kana) {
      const beat = document.createElement('span');
      beat.textContent = kana;
      track.append(beat);
    }
    phrase.append(track);
    card.addEventListener('click', async () => {
      const same = current === card;
      resetAudio();
      message.textContent = '';
      if (same) return;
      film?.pause();
      current = card;
      card.classList.add('is-playing');
      card.querySelector('.town-listen span').textContent = 'Stop';
      for (const beat of track.children) beat.classList.remove('sounding');
      audio.src = 'town/voice/' + card.dataset.phrase + '.mp3';
      try {
        await audio.play();
        follow(card, track.children);
      } catch (error) {
        if (error.name !== 'AbortError' && current === card) {
          resetAudio();
          message.textContent = 'The recording didn’t play. Tap the card to try again.';
        }
      }
    });
  }

  function updateMotion() {
    clearInterval(timer);
    const hidden = root.hidden || document.hidden;
    root.classList.toggle('town-still', paused || hidden);
    const label = paused ? 'Play train and greetings' : 'Pause train and greetings';
    motion.setAttribute('aria-label', label);
    motion.title = label;
    if (!paused && !hidden) timer = setInterval(nextLine, 5000);
    if (hidden) resetAudio();
  }
  motion.addEventListener('click', () => {
    paused = !paused;
    updateMotion();
  });
  media.addEventListener('change', () => {
    paused = media.matches;
    updateMotion();
  });
  new MutationObserver(updateMotion).observe(root, {attributes:true, attributeFilter:['hidden']});
  document.addEventListener('visibilitychange', updateMotion);
  window.addEventListener('pagehide', () => {
    clearInterval(timer);
    resetAudio();
  });
  window.addEventListener('pageshow', updateMotion);
  updateMotion();

  const map = root.querySelector('.town-map');
  function highlight(el) {
    const destination = el?.closest?.('[data-stop]')?.dataset.stop;
    for (const link of map.querySelectorAll('[data-stop]')) {
      link.classList.toggle('is-selected', link.dataset.stop === destination);
    }
  }
  map.addEventListener('pointerover', e => highlight(e.target));
  map.addEventListener('pointerleave', () => highlight(document.activeElement));
  map.addEventListener('focusin', e => highlight(e.target));
  map.addEventListener('focusout', e => highlight(e.relatedTarget));
})();
