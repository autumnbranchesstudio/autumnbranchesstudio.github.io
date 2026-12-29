
(()=>{
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
 const header=document.querySelector('.site-header');
 const entrySection=document.querySelector('.entry-scroll');
 // No strip over the Frame entrance. After entry, the strip matches the exact section background beneath it.
 function usableBg(el){let node=el;while(node&&node!==document.documentElement){const c=getComputedStyle(node).backgroundColor;if(c&&c!=='transparent'){const m=c.match(/rgba?\(([^)]+)\)/);if(m){const parts=m[1].split(',').map(v=>v.trim());const alpha=parts.length>3?Number(parts[3]):1;if(alpha>.04)return c}}node=node.parentElement}return '#050505'}
 function tickHeader(){if(header){const headerH=header.offsetHeight||78,er=entrySection?.getBoundingClientRect();const handoff=entrySection?.classList.contains('is-handoff'),inEntry=handoff?entrySection.dataset.handoffDone!=='true':!!(er&&er.bottom>headerH&&er.top<innerHeight);header.classList.toggle('entry-overlay',inEntry);if(!inEntry){const probeY=Math.min(innerHeight-1,headerH+4);const under=document.elementFromPoint(Math.max(1,innerWidth/2),probeY);const bg=usableBg(under);header.style.setProperty('--header-bg',bg);const nums=(bg.match(/[\d.]+/g)||[]).map(Number);const blue=nums.length>=3&&Math.abs(nums[0]-1)<8&&Math.abs(nums[1]-59)<10&&Math.abs(nums[2]-254)<10;header.classList.toggle('on-blue',blue)}else{header.classList.toggle('on-blue',handoff&&entrySection.dataset.handoffBlue==='true')}}requestAnimationFrame(tickHeader)}requestAnimationFrame(tickHeader);
 // Full screen menu.
 const trig=document.querySelector('.menu-trigger'),plane=document.querySelector('.menu-plane'),links=[...document.querySelectorAll('.menu-link')],copy=document.querySelector('.menu-copy');
 const current=document.body.dataset.page||'home';
 const texts={home:['Home','Start at the threshold.'],studio:['Studio','Cinema / Literature / Architecture'],expertise:['Expertise','Brand / Social / Web / Marketing'],work:['Work','Selected concept studies'],thinking:['Thinking','Notes published on Substack'],contact:['Contact','Start a conversation.']};
 function setPreview(k){if(!copy)return;copy.classList.add('swap');setTimeout(()=>{const t=texts[k]||texts[current]||texts.home;copy.innerHTML=`<strong>${t[0]}</strong>${t[1]}`;copy.classList.remove('swap')},120)}
 if(trig&&plane){trig.addEventListener('click',()=>{const o=!plane.classList.contains('is-open');plane.classList.toggle('is-open',o);trig.setAttribute('aria-expanded',String(o));document.body.style.overflow=o?'hidden':'';setPreview(current)});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&plane.classList.contains('is-open'))trig.click()});links.forEach(l=>{l.addEventListener('mouseenter',()=>{links.forEach(x=>x.classList.remove('is-preview'));l.classList.add('is-preview');setPreview(l.dataset.page)});l.addEventListener('mouseleave',()=>{l.classList.remove('is-preview');setPreview(current)});l.addEventListener('focus',()=>{l.classList.add('is-preview');setPreview(l.dataset.page)});l.addEventListener('blur',()=>{l.classList.remove('is-preview');setPreview(current)})})}
 // Entry: wind carries a field of angular autumn leaves away, revealing the studio mark.
 const entry=document.querySelector('.branch-entry'),fill=entry?.querySelector('.entry-fill'),cap=entry?.querySelector('.entry-caption'),lockup=entry?.querySelector('.branch-lockup'),field=entry?.querySelector('.leaf-field'),intro=document.querySelector('.intro-blue');
 const entryReduce=matchMedia('(prefers-reduced-motion: reduce)');
 if(entry&&fill&&cap&&lockup&&field){
   let frame=0,settleTimer=0,lastY=scrollY;
   const stage=entry.querySelector('.entry-stage');
   function syncMode(){entry.classList.toggle('is-handoff',!entryReduce.matches);document.body.classList.toggle('home-handoff',!entryReduce.matches)}
   syncMode();
   const progress=()=>{const r=entry.getBoundingClientRect();return clamp(-r.top/Math.max(1,entry.offsetHeight-stage.offsetHeight),0,1)};
   const direct=!!(location.hash||new URLSearchParams(location.search).has('section'));
   if(!entryReduce.matches&&!direct&&scrollY<10){
     let seed=72;const rand=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
     const cols=innerWidth<650?4:7,rows=innerWidth<650?6:4;
     const shades=['#013BFE','#013BFE','#f5f4ef','#566eec','#182e86','#c2c5d5'];
     const ns='http://www.w3.org/2000/svg';
     for(let row=0;row<rows;row++)for(let col=0;col<cols;col++){
       const leaf=document.createElementNS(ns,'svg');leaf.setAttribute('viewBox','-74 -158 148 164');leaf.classList.add('wind-leaf');
       const path=document.createElementNS(ns,'path');path.setAttribute('d','M0 0 L-14 -22 -49 -28 -38 -45 -68 -76 -42 -81 -48 -108 -21 -91 -25 -122 -11 -115 0 -152 11 -115 25 -122 21 -91 48 -108 42 -81 68 -76 38 -45 49 -28 14 -22 Z');path.setAttribute('fill',shades[Math.floor(rand()*shades.length)]);leaf.append(path);const vein=document.createElementNS(ns,'path');vein.setAttribute('d','M0 9V-126 M0 -45L-42 -72 M0 -63L37 -89');vein.setAttribute('stroke','#050505');vein.setAttribute('stroke-width','4.5');vein.setAttribute('fill','none');leaf.append(vein);
       const x=(col+.25+rand()*.5)*100/cols,y=(row+.2+rand()*.6)*100/rows;
       const rot=Math.floor(rand()*250-125),size=(innerWidth<650?37:51)+rand()*(innerWidth<650?60:100);
       leaf.style.cssText=`--x:${x}%;--y:${y}%;--size:${size}px;--rot:${rot}deg;--endrot:${rot+90+rand()*170}deg;--dy:${-24+rand()*48}vh;--delay:${Math.round(rand()*280)}ms;--dur:${Math.round(1240+rand()*510)}ms;--alpha:${.45+rand()*.52}`;
       field.append(leaf);
     }
     entry.classList.add('branch-opening');
     setTimeout(()=>{entry.classList.remove('branch-opening');field.replaceChildren()},2200);
   }
   const ease=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};
   function paint(){
     frame=0;
     const p=entryReduce.matches?0:progress();
     const radius=ease((p-.035)/.58)*150;
     fill.style.clipPath=`circle(${radius}% at 50% 50%)`;
     fill.style.opacity=String(p>.035?1:0);
     lockup.style.transform=`translate(-50%,-50%) scale(${1+p*.10})`;
     lockup.style.opacity=String(1-ease((p-.12)/.37));
     cap.style.opacity=String(1-ease(p/.30));
     cap.style.pointerEvents=p>.25?'none':'';
     cap.tabIndex=p>.25?-1:0;
     // Crossfade the entire entry layer onto the real intro, not an empty blue screen.
     stage.style.opacity=String(1-ease((p-.23)/.56));
     stage.style.visibility=p>=.79?'hidden':'';
     entry.dataset.handoffDone=String(p>=.79);
     entry.dataset.handoffBlue=String(p>.48);
     if(intro)intro.style.pointerEvents=!entryReduce.matches&&p<.79?'none':'';
   }
   function queue(){if(!frame)frame=requestAnimationFrame(paint)}
   addEventListener('scroll',()=>{
     const y=scrollY,down=y>lastY;lastY=y;
     queue();clearTimeout(settleTimer);
     const p=progress();
     // A normal downward wheel/swipe can complete the short handoff; upward scrolling is never snapped.
     if(down&&!entryReduce.matches&&!direct&&p>.32&&p<.985){
       settleTimer=setTimeout(()=>{
         const q=progress();if(q>.32&&q<.985&&intro)window.scrollTo({top:intro.getBoundingClientRect().top+scrollY,behavior:'smooth'});
       },120);
     }
   },{passive:true});
   intro?.addEventListener('focusin',()=>{if(!entryReduce.matches&&progress()<.79)window.scrollTo({top:intro.getBoundingClientRect().top+scrollY,behavior:'auto'})});
   addEventListener('resize',queue,{passive:true});
   entryReduce.addEventListener?.('change',()=>{clearTimeout(settleTimer);syncMode();queue()});queue();
 }

 // Four offerings: stable service index, click/touch/keyboard and desktop hover.
 const offeringTabs=[...document.querySelectorAll('.offering-tab')],offeringPanels=[...document.querySelectorAll('.offering-panel')];
 if(offeringTabs.length&&offeringTabs.length===offeringPanels.length){
   const section=document.querySelector('.offerings'),tabList=section.querySelector('.offering-tabs'),finePointer=matchMedia('(hover:hover) and (pointer:fine)');
   tabList.setAttribute('role','tablist');section.classList.add('is-enhanced');
   function selectOffering(index,focus=false){offeringTabs.forEach((tab,i)=>{const on=i===index;tab.setAttribute('aria-selected',String(on));tab.tabIndex=on?0:-1;offeringPanels[i].hidden=!on;offeringPanels[i].inert=!on;offeringPanels[i].setAttribute('aria-hidden',String(!on))});if(focus)offeringTabs[index].focus()}
   offeringTabs.forEach((tab,i)=>{tab.setAttribute('role','tab');offeringPanels[i].setAttribute('role','tabpanel');offeringPanels[i].tabIndex=0;tab.addEventListener('click',()=>selectOffering(i));tab.addEventListener('pointerenter',()=>{if(finePointer.matches&&!tabList.contains(document.activeElement))selectOffering(i)});tab.addEventListener('keydown',e=>{let next=null;if(['ArrowDown','ArrowRight'].includes(e.key))next=(i+1)%offeringTabs.length;else if(['ArrowUp','ArrowLeft'].includes(e.key))next=(i+offeringTabs.length-1)%offeringTabs.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=offeringTabs.length-1;if(next!==null){e.preventDefault();selectOffering(next,true)}})});
   selectOffering(0);
 }
 // Expertise strips: desktop uses hover/focus; mobile reveals automatically as each row crosses the reading zone.
 const serviceRows=[...document.querySelectorAll('.service-strip')];
 const mobileServices=matchMedia('(max-width:760px)');
 const setService=index=>serviceRows.forEach((r,j)=>r.classList.toggle('active',j===index));
 serviceRows.forEach((row,i)=>{row.addEventListener('mouseenter',()=>{if(!mobileServices.matches)setService(i)});row.addEventListener('mouseleave',()=>{if(!mobileServices.matches)setService(-1)});row.addEventListener('focus',()=>{if(!mobileServices.matches)setService(i)});row.addEventListener('blur',()=>{if(!mobileServices.matches)setService(-1)});row.addEventListener('click',()=>{if(mobileServices.matches)setService(i)})});
 let serviceRevealRaf=0;
 function updateMobileServices(){serviceRevealRaf=0;if(!mobileServices.matches||!serviceRows.length)return;const targetY=innerHeight*.56;let best=-1,bestDistance=Infinity;serviceRows.forEach((row,i)=>{const rr=row.getBoundingClientRect();const inReadingZone=rr.bottom>innerHeight*.18&&rr.top<innerHeight*.84;if(!inReadingZone)return;const center=(rr.top+rr.bottom)/2,d=Math.abs(center-targetY);if(d<bestDistance){bestDistance=d;best=i}});setService(best)}
 function queueMobileServices(){if(serviceRevealRaf)return;serviceRevealRaf=requestAnimationFrame(updateMobileServices)}
 addEventListener('scroll',queueMobileServices,{passive:true});addEventListener('resize',queueMobileServices,{passive:true});addEventListener('pageshow',queueMobileServices);
 if(mobileServices.addEventListener)mobileServices.addEventListener('change',()=>{setService(-1);queueMobileServices()});else if(mobileServices.addListener)mobileServices.addListener(()=>{setService(-1);queueMobileServices()});
 queueMobileServices();
 // Contact form -> Formspree inbox delivery with an in-page success state.
 const form=document.getElementById('callForm');
 if(form)form.addEventListener('submit',async e=>{
   e.preventDefault();
   if(form.dataset.sending==='true')return;
   form.dataset.sending='true';
   const button=form.querySelector('.call-submit'),status=document.getElementById('formStatus'),original=button?.innerHTML||'Request a call <span>→</span>';
   if(button){button.disabled=true;button.setAttribute('aria-busy','true');button.innerHTML='Sending <span>…</span>'}
   if(status){status.classList.remove('is-success','is-error');status.textContent='Sending your note…'}
   try{
     const response=await fetch(form.action,{method:'POST',body:new FormData(form),headers:{Accept:'application/json'}});
     if(!response.ok)throw new Error('Form submission failed');
     const selected=form.querySelector('select[name=service]')?.selectedOptions[0]?.textContent.trim();
     window.abAnalytics?.event('generate_lead',{form_id:'callForm',service_name:selected||'Unspecified'});
     form.reset();
     if(status){status.classList.add('is-success');status.textContent='Message received. We’ll be in touch.'}
     if(button)button.innerHTML='Sent <span>✓</span>';
   }catch(err){
     if(status){status.classList.add('is-error');status.textContent='Couldn’t send that just now. Email us at reachautumnbranches@gmail.com.'}
     if(button)button.innerHTML=original;
   }finally{
     delete form.dataset.sending;
     if(button){button.disabled=false;button.removeAttribute('aria-busy')}
   }
 });
})();

/* v25 Stage 2.1 — contextual navigation, route motion, v24 Studio lens, section reveals */
(()=>{
 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 // Route curtain makes page-to-page movement feel continuous. Same-page section links close the menu and scroll directly.
 const curtain=document.createElement('div');curtain.className='route-curtain entering';document.body.appendChild(curtain);if(reduce)curtain.remove();
 // Browser back/forward can restore a page from the BFCache with the departure curtain still covering it.
 // Always park the curtain off-screen before a page is cached and whenever history restores the page.
 const resetRouteCurtain=()=>{
   if(!curtain?.isConnected)return;
   curtain.classList.remove('entering','leaving');
   curtain.style.animation='none';
   curtain.style.transform='translateY(100%)';
   document.body.style.overflow='';
   requestAnimationFrame(()=>{if(!curtain?.isConnected)return;curtain.style.animation='';curtain.style.transform=''});
 };
 curtain?.addEventListener('animationend',e=>{if(e.animationName==='routeReveal')curtain.classList.remove('entering')});
 addEventListener('pagehide',resetRouteCurtain);
 addEventListener('pageshow',e=>{const nav=performance.getEntriesByType?.('navigation')?.[0];if(e.persisted||nav?.type==='back_forward')resetRouteCurtain()});
 addEventListener('popstate',resetRouteCurtain);
 const closeMenu=()=>{const p=document.querySelector('.menu-plane'),t=document.querySelector('.menu-trigger');if(p?.classList.contains('is-open')){p.classList.remove('is-open');t?.setAttribute('aria-expanded','false');document.body.style.overflow=''}};
 const homeIds=new Set(['intro','studio','expertise','services','thinking','contact']);
 const sectionFromUrl=u=>{try{const x=u instanceof URL?u:new URL(u,location.href);const q=x.searchParams.get('section');const h=x.hash.slice(1);return homeIds.has(q)?q:(homeIds.has(h)?h:null)}catch{return null}};
 const sectionFromReturn=u=>{try{const x=u instanceof URL?u:new URL(u,location.href);const raw=x.searchParams.get('return');return raw?sectionFromUrl(new URL(raw,x)):null}catch{return null}};
 const rememberHomeTarget=u=>{const id=sectionFromUrl(u)||sectionFromReturn(u);if(id)sessionStorage.setItem('ab:home-target',id);return id};
 const absoluteReturn=raw=>{const u=new URL(raw,location.href),id=sectionFromUrl(u);if(id){u.searchParams.set('section',id);u.hash=id;sessionStorage.setItem('ab:home-target',id)}return u.href};
 const currentHomeSection=()=>{if(document.body.dataset.page!=='home')return null;const headerH=document.querySelector('.site-header')?.offsetHeight||78,probe=headerH+Math.min(110,innerHeight*.18);let best=null,bestDist=Infinity;homeIds.forEach(id=>{const el=document.getElementById(id);if(!el)return;const r=el.getBoundingClientRect();if(r.top<=probe&&r.bottom>=probe){best=id;bestDist=0;return}const d=Math.min(Math.abs(r.top-probe),Math.abs(r.bottom-probe));if(d<bestDist){best=id;bestDist=d}});return best};
 const homeTargetForLink=(a,u)=>sectionFromReturn(u)||sectionFromUrl(u)||(homeIds.has(a.dataset.page)?a.dataset.page:null)||(a.dataset.page==='work'?'intro':null)||(a.closest('section[id]')&&homeIds.has(a.closest('section[id]').id)?a.closest('section[id]').id:null)||currentHomeSection();
 const primeHomeHistory=id=>{if(document.body.dataset.page!=='home'||!homeIds.has(id))return;const here=new URL(location.href);here.searchParams.set('section',id);here.hash=id;sessionStorage.setItem('ab:home-target',id);const state={...(history.state||{}),abHomeTarget:id};history.replaceState(state,'',here.pathname+here.search+here.hash)};
 document.querySelectorAll('a[href]').forEach(a=>{
   const raw=a.getAttribute('href')||'';
   if(a.classList.contains('js-smart-back')||a.closest('.project-card')||raw.startsWith('mailto:')||raw.startsWith('http'))return;
   a.addEventListener('click',e=>{
     if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank')return;
     const u=new URL(a.href,location.href);if(u.origin!==location.origin)return;
     rememberHomeTarget(u);
     if(u.pathname===location.pathname&&u.hash){const target=document.querySelector(u.hash);if(target){e.preventDefault();closeMenu();const id=sectionFromUrl(u);if(id){const here=new URL(location.href);here.searchParams.set('section',id);here.hash=id;history.replaceState({...(history.state||{}),abHomeTarget:id},'',here.pathname+here.search+here.hash)}else history.replaceState(history.state,'',u.hash);const hh=document.querySelector('.site-header')?.offsetHeight||78;const y=target.getBoundingClientRect().top+scrollY-(target.id==='intro'&&document.body.classList.contains('home-handoff')?0:hh);window.scrollTo({top:Math.max(0,y),behavior:reduce?'auto':'smooth'})}return}
     if(document.body.dataset.page==='home'){const backTo=homeTargetForLink(a,u);if(backTo)primeHomeHistory(backTo)}
     if(reduce)return;
     e.preventDefault();curtain.classList.remove('entering');curtain.classList.add('leaving');setTimeout(()=>location.href=u.href,410);
   });
 });
 // Smart back always resolves an explicit destination and remembers the exact Home chapter when applicable.
 document.querySelectorAll('.js-smart-back').forEach(a=>a.addEventListener('click',e=>{
   e.preventDefault();
   const param=new URLSearchParams(location.search).get('return');
   const fallback=param||a.dataset.fallback||a.getAttribute('href');
   const destination=absoluteReturn(fallback);
   const go=()=>{location.href=destination};
   if(reduce){go();return}curtain.classList.remove('entering');curtain.classList.add('leaving');setTimeout(go,390);
 }));
 // On Home, land deterministically on the requested chapter. Recompute on every history restore so iOS/Safari BFCache never falls back to the entry avatar.
 if(document.body.dataset.page==='home'){
   if('scrollRestoration' in history)history.scrollRestoration='manual';
   const requestedHomeTarget=()=>{const params=new URLSearchParams(location.search),hash=location.hash.slice(1),state=history.state?.abHomeTarget,stored=sessionStorage.getItem('ab:home-target');return homeIds.has(params.get('section'))?params.get('section'):(homeIds.has(hash)?hash:(homeIds.has(state)?state:(homeIds.has(stored)?stored:null)))};
   const placeHomeTarget=()=>{const requested=requestedHomeTarget();if(!requested)return false;const target=document.getElementById(requested);if(!target)return false;const hh=document.querySelector('.site-header')?.offsetHeight||78;const y=target.getBoundingClientRect().top+scrollY-(target.id==='intro'&&document.body.classList.contains('home-handoff')?0:hh);window.scrollTo({top:Math.max(0,y),behavior:'auto'});sessionStorage.removeItem('ab:home-target');return true};
   const settleHomeTarget=()=>{if(!requestedHomeTarget())return;placeHomeTarget();requestAnimationFrame(()=>requestAnimationFrame(placeHomeTarget));[60,160,360,700].forEach(ms=>setTimeout(placeHomeTarget,ms))};
   settleHomeTarget();
   addEventListener('pageshow',()=>{resetRouteCurtain();settleHomeTarget()});
   addEventListener('popstate',settleHomeTarget);
 }
 // Section reveal rhythm for project pages.
 const reveals=[...document.querySelectorAll('.reveal')];if('IntersectionObserver'in window&&!reduce){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');io.unobserve(e.target)}}),{threshold:.12,rootMargin:'0px 0px -8%'});reveals.forEach(el=>io.observe(el))}else reveals.forEach(el=>el.classList.add('in-view'));

 // Restore the approved v24 interactive Studio lens.
 const tabs=[...document.querySelectorAll('.lens-tab')],panels=[...document.querySelectorAll('.lens-panel')];
 function scrollLensIntoPlace(behavior='smooth'){const lens=document.querySelector('.legacy-lens');if(!lens)return;const headerH=document.querySelector('.site-header')?.offsetHeight||78;const y=lens.getBoundingClientRect().top+window.scrollY-headerH-12;window.scrollTo({top:Math.max(0,y),behavior:reduce?'auto':behavior})}
 function activateLens(name,scroll=false){if(!tabs.length)return;tabs.forEach(t=>{const on=t.dataset.lens===name;t.classList.toggle('active',on);t.setAttribute('aria-selected',on?'true':'false')});panels.forEach(p=>p.classList.toggle('active',p.dataset.panel===name));if(scroll)scrollLensIntoPlace('smooth')}
 tabs.forEach(t=>{t.addEventListener('mouseenter',()=>activateLens(t.dataset.lens));t.addEventListener('focus',()=>activateLens(t.dataset.lens));t.addEventListener('click',()=>activateLens(t.dataset.lens))});
 if(tabs.length){
   if('scrollRestoration' in history)history.scrollRestoration='manual';
   const params=new URLSearchParams(location.search),q=params.get('lens'),h=location.hash.slice(1);
   const requested=['cinema','literature','architecture'].includes(q)?q:(['cinema','literature','architecture'].includes(h)?h:null);
   if(requested){activateLens(requested,false);const place=()=>scrollLensIntoPlace('auto');requestAnimationFrame(()=>requestAnimationFrame(place));setTimeout(place,120);setTimeout(place,360)}
 }
 const cinema=document.querySelector('.cinema'),cropMeaning=document.getElementById('cropMeaning'),cropBtns=[...document.querySelectorAll('.crop-btn')];const cropCopy={wide:'The frame begins with place. Architecture, distance and context shape how the moment is read.',medium:'Move closer and the environment recedes. The conversation becomes the story.',detail:'Closer still, the story collapses into a gesture: a hand, a bite, a reaction.'};
 function crop(btn){cropBtns.forEach(b=>{const on=b===btn;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on?'true':'false')});if(cinema)cinema.dataset.crop=btn.dataset.crop;if(cropMeaning)cropMeaning.textContent=cropCopy[btn.dataset.crop]}
 cropBtns.forEach(b=>{b.setAttribute('aria-pressed',b.classList.contains('active')?'true':'false');b.addEventListener('mouseenter',()=>crop(b));b.addEventListener('focus',()=>crop(b));b.addEventListener('click',()=>crop(b))});
 const literature=document.querySelector('.literature'),litBtns=[...document.querySelectorAll('.lit-btn')];function lit(btn){litBtns.forEach(b=>{const on=b===btn;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on?'true':'false')});if(literature)literature.dataset.focus=btn.dataset.focus}litBtns.forEach(b=>{b.setAttribute('aria-pressed',b.classList.contains('active')?'true':'false');b.addEventListener('mouseenter',()=>lit(b));b.addEventListener('focus',()=>lit(b));b.addEventListener('click',()=>lit(b))});
 const arch=document.getElementById('archCanvas'),archBtns=[...document.querySelectorAll('.arch-mode')],archLabel=document.getElementById('archStateLabel'),archText=document.getElementById('archStateCopy');const archCopy={structure:['structure / 01','Before an idea can communicate, its parts need a relationship.','The same ten modules arranged to demonstrate structure.'],hierarchy:['hierarchy / 02','Not everything should speak at the same volume.','The same ten modules arranged to demonstrate hierarchy, with one dominant module.'],rhythm:['rhythm / 03','Repetition gives a system consistency without making it repetitive.','The same ten modules arranged in a repeating visual rhythm.'],space:['space / 04','What you leave open can be as important as what you fill.','The same ten modules arranged around a large area of negative space.']};
 function archMode(btn){const k=btn.dataset.archState;archBtns.forEach(b=>{const on=b===btn;b.classList.toggle('active',on);b.setAttribute('aria-pressed',on?'true':'false')});if(arch){arch.dataset.state=k;arch.setAttribute('aria-label',archCopy[k][2])}if(archLabel)archLabel.textContent=archCopy[k][0];if(archText)archText.textContent=archCopy[k][1]}
 const hover=matchMedia('(hover:hover) and (pointer:fine)').matches;archBtns.forEach(b=>{if(hover)b.addEventListener('mouseenter',()=>archMode(b));b.addEventListener('focus',()=>archMode(b));b.addEventListener('click',()=>archMode(b))});
})();
