(() => {
 const film = document.getElementById("town-vision");
 const play = document.querySelector(".town-film-play");
 if (!film || !play) return;
 const page = film.closest("[data-view]");
 const reveal = () => {play.hidden = true; film.controls = true;};
 const reset = () => {film.controls = false; play.hidden = false;};
 reset();
 play.addEventListener("click", () => {
   reveal();
   film.focus({preventScroll:true});
   film.play().catch(() => {film.controls = true;});
 });
 film.addEventListener("play", reveal);
 film.addEventListener("ended", reset);
 const pause = () => { if (!film.paused) film.pause(); };
 new MutationObserver(() => {if(page.hidden) pause();}).observe(page,{attributes:true,attributeFilter:["hidden"]});
 window.addEventListener("pagehide", pause);
 window.addEventListener("hashchange", () => {if(location.hash !== "#town") pause();});
})();
