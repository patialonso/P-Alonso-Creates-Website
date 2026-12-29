/* Alonso Creates — optional, accessible motion enhancement.
   The original hash routing, focus handling and project previews remain in control. */
(()=>{
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const ns='http://www.w3.org/2000/svg';
  function ink(paths,cls,viewBox){
    const svg=document.createElementNS(ns,'svg');
    svg.setAttribute('class',cls);svg.setAttribute('viewBox',viewBox);
    svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');
    for(const d of paths){
      const path=document.createElementNS(ns,'path');path.setAttribute('d',d);
      path.setAttribute('pathLength','1');path.setAttribute('fill','none');
      path.setAttribute('stroke','currentColor');path.setAttribute('stroke-width','1.65');
      path.setAttribute('stroke-linecap','round');path.setAttribute('stroke-linejoin','round');
      svg.append(path);
    }return svg;
  }
  const heading=document.querySelector('#homeHeading em');
  if(heading){
    heading.append(ink(['M2 7 Q48 1 98 6 Q72 8 48 8'],'motion-signature-line','0 0 100 10'));
    document.querySelectorAll('#homeHero .float-photo').forEach((el,i)=>el.style.setProperty('--motion-delay',(i*43)+'ms'));
  }
  const doodles={
    look:['M5 5 L27 4 L28 26 L4 27 Z','M9 10 L23 9 L23 21 L9 22 Z','M10 19 L14 15 L17 18 L20 13 L23 19'],
    echo:['M2 16 L7 16 L10 8 L14 24 L18 5 L22 21 L25 13 L30 13'],
    tempo:['M12 5 L20 5 M16 5 L16 8','M23 9 L26 6','M16 8 A10 10 0 1 1 15.9 8','M16 12 L16 18 L21 16'],
    unifind:['M3 9 L16 4 L29 9 L16 15 Z','M8 12 L8 20 Q16 25 24 20 L24 12','M29 9 L29 19'],
    wildwithin:['M16 3 A13 13 0 1 1 15.9 3','M22 9 L18 18 L9 23 L14 14 Z'],
    timesup:['M8 4 L24 4 M8 28 L24 28','M10 4 C10 12 13 13 16 16 C19 19 22 21 22 28','M22 4 C22 12 19 13 16 16 C13 19 10 21 10 28','M12 25 L16 21 L20 25']
  };
  document.querySelectorAll('#work .project-caption h2').forEach(h=>{
    const a=h.querySelector('a[href^="#"]');const key=a?.getAttribute('href').slice(1);
    if(doodles[key])h.append(ink(doodles[key],'motion-doodle','0 0 32 32'));
  });
  const seen=new WeakSet();let observer=null, last=null, homePlayed=false;
  function refresh(){
    const view=document.querySelector('#homePage:not([hidden]),#aboutPage:not([hidden]),#cvPage:not([hidden]),#work:not([hidden]),.case:not([hidden])');
    if(!view||view===last)return;
    if(observer){observer.disconnect();observer=null}
    if(last)last.classList.remove('motion-enter','motion-welcome');
    last=view;
    if(reduced.matches)return;
    if(view.id==='homePage'){
      if(!homePlayed&&location.hash!=='#selected-work'){homePlayed=true;view.classList.add('motion-welcome')}
      return;
    }
    if(view.id==='cvPage')return;
    view.classList.add('motion-enter');
    if(!view.classList.contains('case')||!('IntersectionObserver' in window))return;
    observer=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue;
        if(!seen.has(entry.target)){seen.add(entry.target);entry.target.classList.add('motion-evidence-in')}
        observer?.unobserve(entry.target);
      }
    },{threshold:.18});
    view.querySelectorAll('figure').forEach(el=>{if(!seen.has(el))observer.observe(el)});
  }
  function routeChanged(){requestAnimationFrame(refresh)}
  window.addEventListener('hashchange',routeChanged);
  reduced.addEventListener('change',()=>{
    if(observer){observer.disconnect();observer=null}
    if(last)last.classList.remove('motion-enter','motion-welcome');
    document.querySelectorAll('.motion-evidence-in').forEach(el=>el.classList.remove('motion-evidence-in'));
    last=null;
    if(!reduced.matches)routeChanged();
  });
  routeChanged();
})();
