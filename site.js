const $ = selector => document.querySelector(selector);
const labels = [...document.querySelectorAll('[data-zh]')].map(node=>[node,node.textContent,node.dataset.zh]);
function translate(zh){
  document.documentElement.lang = zh ? 'zh-CN':'en';
  for(const [node,en,cn] of labels) node.textContent = zh ? cn:en;
  $(".portrait").alt = $("h1").textContent;
}
translate(location.search.includes('lang=zh'));
$('#language').onclick = () => {
  const zh = document.documentElement.lang==='en';
  translate(zh);
  highlight();
  history.replaceState(null,'',location.pathname+(zh?'?lang=zh':'')+location.hash);
};
$('#zoom').onclick = e => {e.preventDefault(); $('dialog').showModal()};
$('dialog').onclick = e => {if(e.target===$('dialog')) e.target.close()};
const sections = [...document.querySelectorAll('section')];
const links = [...document.querySelectorAll('nav a')];
function highlight(){
  const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop);
  const bottom = document.documentElement.scrollHeight - innerHeight;
  let current = sections[0];
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= offset + 2) current = section;
  }
  // Several short sections can share the last available scroll position.
  if (bottom > 1 && scrollY >= bottom - 2) {
    current = sections.find(section => '#' + section.id === location.hash &&
      section.getBoundingClientRect().top >= offset - 2) || sections.at(-1);
  }
  for (const link of links) {
    if (link.hash === '#' + current.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
for (const event of ['scroll','hashchange','resize','load']) addEventListener(event,highlight);
highlight();
