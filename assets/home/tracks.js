const reel = document.querySelector('.reel');
const button = reel.querySelector('button');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const tracks = [...reel.querySelectorAll('.track')].map((el, i) => {
  const film = el.firstElementChild;
  const copy = film.cloneNode(true);
  copy.setAttribute('aria-hidden','true');
  el.append(copy);
  const state = {el, film, speed:i ? -17 : 21, pos:0, width:0};
  const resize = () => {
    const ratio = state.width ? el.scrollLeft / state.width : i ? .067 : 0;
    state.width = film.offsetWidth;
    state.pos = ratio * state.width;
    el.scrollLeft = state.pos;
  };
  resize();
  new ResizeObserver(resize).observe(film);
  el.onpointerdown = () => pause(true);
  el.addEventListener('wheel', e => {if(e.deltaX || e.shiftKey) pause(true)}, {passive:true});
  el.onkeydown = e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    pause(true);
    const x = el.scrollLeft % state.width;
    const stops = [...film.children].map(img => img.offsetLeft);
    el.scrollLeft = e.key === 'ArrowRight' ? stops.find(n => n > x+2) ?? 0
      : stops.reverse().find(n => n < x-2) ?? stops[0];
  };
  return state;
});
let visible = false, paused = reduced.matches, frame, last;
function sync(){
  cancelAnimationFrame(frame);
  if (paused || !visible) return;
  for(const t of tracks) t.pos=t.el.scrollLeft;
  last=performance.now();
  frame=requestAnimationFrame(advance);
}
function advance(now){
  const dt=Math.max(0,Math.min(now-last,60))/1000;
  last=now;
  for (const t of tracks){
    t.pos=(t.pos+t.speed*dt+t.width)%t.width;
    t.el.scrollLeft=t.pos;
  }
  frame=requestAnimationFrame(advance);
}
function pause(value){
  paused=value;
  button.classList.toggle('paused',value);
  button.setAttribute('aria-label',value?'Resume scrolling':'Pause scrolling');
  sync();
}
button.hidden=false;
button.onclick=()=>pause(!paused);
reduced.onchange=()=>pause(reduced.matches);
pause(paused);
new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;
  sync();
}).observe(reel);
