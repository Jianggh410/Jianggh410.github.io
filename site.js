const $ = selector => document.querySelector(selector);
const labels = [...document.querySelectorAll('[data-zh]')].map(node=>[node,node.textContent,node.dataset.zh]);
function translate(zh){
  document.documentElement.lang = zh ? 'zh-CN':'en';
  for(const [node,en,cn] of labels) node.textContent = zh ? cn:en;
}
translate(location.search.includes('lang=zh'));
$('#language').onclick = () => {
  const zh = document.documentElement.lang==='en';
  translate(zh);
  history.replaceState(null,'',location.pathname+(zh?'?lang=zh':'')+location.hash);
};
$('#zoom').onclick = e => {e.preventDefault(); $('dialog').showModal()};
$('dialog').onclick = e => {if(e.target===$('dialog')) e.target.close()};
function highlight(){
  let id='about';
  for(const s of document.querySelectorAll('section')) if(s.getBoundingClientRect().top<innerHeight*.36) id=s.id;
  if(innerHeight+scrollY>=document.body.scrollHeight-2) id=location.hash==='#education'?'education':'awards';
  for(const a of document.querySelectorAll('nav a')) a.classList.toggle('active',a.hash==='#'+id);
}
addEventListener('scroll',highlight);
addEventListener('hashchange',highlight);
highlight();
// A field of fine, undulating strands behind the portrait.
function draw(){
  const c=$('canvas'), w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio,2);
  c.width=w*d;c.height=h*d;
  const ctx=c.getContext('2d');
  ctx.scale(d,d);
  for(let i=0;i<47;i++){
    const f=i/46;
    ctx.beginPath();
    for(let x=0;x<=w+3;x+=3){
      const u=(x-w*.74)/510;
      const y=h*(.58+.26*Math.sin(u*4+f*2.8+2.7)+.31*(f-.5)+.06*Math.cos(u*7+f));
      ctx.lineTo(x,y);
    }
    ctx.strokeStyle='rgba(61,134,226,'+(.14+.12*Math.cos(6*f))+')';
    ctx.lineWidth=.85;ctx.stroke();
  }
}
new ResizeObserver(draw).observe($('#about'));
