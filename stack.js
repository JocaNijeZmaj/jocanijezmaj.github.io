const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
function toggleNav(open) {
  menu.setAttribute('aria-expanded', String(open));
  nav.classList.toggle('open', open);
}
menu.onclick = () => toggleNav(!nav.classList.contains('open'));
document.addEventListener('click', e => { if (!menu.contains(e.target)) toggleNav(false); });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleNav(false);
    menu.focus();
  }
});

// Isometric rack with etched traces, a light well and a floating cluster.
const art = document.querySelector('#art');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const repeat = (n, draw) => Array.from({length:n}, (_, i) => draw(i)).join('');
const shape = (d, props = '') => '<path d="' + d + '" ' + props + '/>';
function blade(y,top) {
  return `<g transform="translate(0 ${y})" stroke-linejoin="round">
    <path d="M-190 0v28L0 129l190-101V0" fill="url(#edge)" stroke="#43817b"/>
    <path d="M0 101v28l190-101V0" fill="url(#side)" stroke="#356a68"/>
    <path d="M-190 6 0 107 190 6" stroke="#63ffce" stroke-width="3" filter="url(#halo)"/>
    <path d="M-190 6 0 107 190 6" stroke="#70ffcb" opacity=".96" stroke-width="1.5"/>
    <path d="M-190 0 0-101 190 0 0 101Z" fill="url(#plate)" stroke="#70e3c7" stroke-width="1.3"/>
    <path d="M-175 0 0-93 175 0 0 93Z" fill="url(#mesh)" stroke="#386d6b"/>
    <path d="M-146 0 0-78 146 0 0 78Z" fill="url(#pool)" stroke="#43cfa9"/>
    <g transform="matrix(1 .532 0 1 -182 20)">
      ${repeat(17,i=>`<rect x="${i*5}" y="-5" width="2.6" height="9" rx=".8" fill="#040d12" stroke="#285451" stroke-width=".5"/>`)}
      ${repeat(4,i=>`<circle cx="${132+i*12}" r="2.1" fill="${i===3?'#1a6257':'#77ffcc'}"/>`)}
    </g>
    <g transform="matrix(1 -.532 0 1 16 111)" fill="#061318" stroke="#33716a">
      ${repeat(5,i=>`<rect x="${i*17}" y="-5" width="13" height="9"/>`)}
      <path d="M112 0h44" stroke="#62fcd5" stroke-dasharray="4 3" stroke-width="3"/>
    </g>
    ${top?'<ellipse rx="120" ry="63" fill="url(#pool)" stroke="#6fffd2" stroke-dasharray="2 4"/>':''}
  </g>`;
}
let seed=53;
const random=()=> (seed=seed*16807%2147483647)/2147483647;
const grid=repeat(43,i=>shape(`M-620 ${i*24-800}l1240 660`));
const tracks=repeat(9,i=>{
  const x=120+i*15, y=i*18-74;
  const d=`M${x-110} ${y-58}l${120+i*6} ${64+i*3.2}v${20+i*3}l${260-i*10} ${138-i*5.3}`;
  return shape(d,'stroke="#24665a" opacity=".65"')+shape(d,`class="signal" stroke="#76ffcd" stroke-width="1.7" stroke-dasharray="2 64 24 600" style="animation-delay:-${i*.82}s"/>`);
});
art.innerHTML=`<svg viewBox="-400 -336 800 672" fill="none" xmlns="http://www.w3.org/2000/svg">
<defs>
<radialGradient id="aura"><stop stop-color="#0d805f" stop-opacity=".4"/><stop offset="1" stop-color="#08705e" stop-opacity="0"/></radialGradient>
<radialGradient id="fade"><stop offset=".4" stop-color="white"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
<mask id="field"><ellipse cy="25" rx="430" ry="345" fill="url(#fade)"/></mask>
<radialGradient id="pool"><stop stop-color="#6affcc"/><stop offset="1" stop-color="#0fa58a" stop-opacity=".13"/></radialGradient>
<linearGradient id="plate" x2="0" y2="1"><stop stop-color="#081c26"/><stop offset="1" stop-color="#143b3c"/></linearGradient>
<linearGradient id="edge"><stop stop-color="#215155"/><stop offset=".48" stop-color="#06141a"/><stop offset="1" stop-color="#19463d"/></linearGradient>
<linearGradient id="side"><stop stop-color="#143035"/><stop offset="1" stop-color="#050e15"/></linearGradient>
<linearGradient id="glass" x1="0" y1="0" x2=".9" y2="1"><stop stop-color="#48ffc8" stop-opacity=".35"/><stop offset=".4" stop-color="#0f605d" stop-opacity=".12"/><stop offset="1" stop-color="#1eecb4" stop-opacity=".37"/></linearGradient>
<pattern id="mesh" width="20" height="10.64" patternUnits="userSpaceOnUse"><path d="M0 0 20 10.64M0 10.64 20 0" stroke="#60e8ce" opacity=".34" stroke-width=".6"/></pattern>
<pattern id="scan" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0H4" stroke="#71ffd3" opacity=".3"/></pattern>
<filter id="halo" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>
<filter id="big"><feGaussianBlur stdDeviation="17"/></filter>
<g id="frame"><path d="M-142-165 0-241 142-165V0L0 76-142 0Z M-142-165 0-89 142-165M0-89V76"/></g>
<g id="circuit">${tracks}</g>
</defs>
<style>
.signal{animation:data 6s linear infinite}
@keyframes data{to{stroke-dashoffset:-690}}
#float{animation:lift 6s ease-in-out infinite}
@keyframes lift{50%{transform:translateY(-10px)}}
.spark{animation:spark 4s ease-in-out infinite}
@keyframes spark{50%{opacity:.15}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<ellipse rx="430" ry="345" fill="url(#aura)"/>
<g mask="url(#field)">
<g opacity=".38" stroke="#28544e" stroke-width=".8"><g id="grid">${grid}</g><use href="#grid" transform="scale(-1 1)"/></g>
<g transform="translate(0 143)"><use href="#circuit"/><use href="#circuit" transform="scale(-1 1)"/><use href="#circuit" transform="scale(1 -1)"/><use href="#circuit" transform="scale(-1 -1)"/></g>
${repeat(270,()=>`<circle class="spark" style="animation-delay:-${random()*4}s" cx="${random()*780-390}" cy="${random()*570-285}" r="${random()*1.45}" fill="#65ffcc" fill-opacity="${random()*.8+.2}"/>`)}
</g>
<g id="rack">
<ellipse cy="163" rx="185" ry="87" fill="#10d999" opacity=".22" filter="url(#big)"/>
${blade(127)}${blade(75)}${blade(23,true)}
<g id="float">
<path d="M-142-165 0-241 142-165V0L0 76-142 0Z" fill="#062424" fill-opacity=".62"/>
<path d="M-142 0 0-76 142 0 M0-76V-241" stroke="#47ffbc" opacity=".5" stroke-dasharray="3 6"/>
<path d="M-142-165 0-241 142-165 0-89Z" fill="url(#mesh)"/>
<path d="M-142-165 0-89V76L-142 0Z" fill="url(#glass)"/>
<path d="M142-165 0-89V76L142 0Z" fill="url(#glass)"/>
<path d="M-142-165 0-89 142-165V0L0 76-142 0Z" fill="url(#scan)"/>
<use href="#frame" stroke="#22ffba" stroke-width="5" filter="url(#halo)"/>
<use href="#frame" stroke="#88ffda" stroke-width="1.55"/>
<g fill="#baffdf">${[[-142,-165],[142,-165],[0,-241],[0,-89],[0,76],[142,0],[-142,0]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>
<g transform="matrix(1 .535 0 1 -71 -45)">
<image x="-48" y="-48" width="96" height="96" href="icons/kubernetes.svg" style="filter:brightness(0) invert(1) drop-shadow(0 0 6px #42ffbf)"/>
</g>
<g transform="matrix(1 -.535 0 1 71 -45)" stroke="#96ffdb" stroke-linejoin="round" stroke-width="3">
<path d="M0-42Q17-29 34-29V-1Q34 24 0 43Q-34 24-34-1V-29Q-17-29 0-42Z" fill="#083c35" fill-opacity=".75"/>
<path d="m-14-1 10 10 19-21" stroke-width="5"/>
</g></g></g></svg>`;
const rack = art.querySelector('#rack');
art.parentElement.addEventListener('pointermove', e => {
  if(motion.matches || e.pointerType !== 'mouse') return;
  const rect = art.getBoundingClientRect();
  rack.style.transform = 'translate(' + ((e.clientX-rect.left)/rect.width-.5)*10 + 'px,' + ((e.clientY-rect.top)/rect.height-.5)*12 + 'px)';
});
rack.style.transition='transform .45s ease-out';
art.parentElement.onpointerleave=()=>rack.style.transform='';

