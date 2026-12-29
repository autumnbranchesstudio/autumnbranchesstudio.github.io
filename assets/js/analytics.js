/* Autumnbranches measurement v2.40. Optional analytics, never form values. */
(()=>{
 'use strict';
 if(window.abAnalytics)return;
 const config=window.AUTUMNBRANCHES_ANALYTICS||{}, key='ab:analytics-consent-v1', maxAge=180*86400000;
 const project='ykv9uyltu7', slugs=new Set(['cafe-lumiere','nura-wellness','verde-systems','mara-vale']);
 const services={brand:'Brand & Creative',social:'Social & Content',web:'Web & Digital',strategy:'Marketing Strategy'};
 let active=false, choice=null, ui, settings, started=false, introSent=false, visible=false;
 const seen=new Set();
 try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&Date.now()-saved.time<maxAge&&['allow','deny'].includes(saved.value))choice=saved.value}catch(e){}
 const allowed={view_service:['service_name'],select_service:['service_name','interaction_type'],view_case_study:['case_study'],portfolio_click:['case_study','link_location'],contact_click:['link_location'],form_start:['form_id'],generate_lead:['form_id','service_name'],email_click:['link_location'],intro_complete:[]};
 function event(name,params={}){
   if(!active||!Object.prototype.hasOwnProperty.call(allowed,name)||typeof window.gtag!=='function')return;
   const clean={};for(const k of allowed[name])if(typeof params[k]==='string'&&params[k].length<=100)clean[k]=params[k];
   window.gtag('event',name,clean);
 }
 window.abAnalytics={event,preferences:()=>show()};
 const safePage=()=>{const u=new URL(location.href);const p=new URL(u.origin==='null'?(document.querySelector('link[rel=canonical]')?.href||'https://autumnbranchesstudio.com/'):u.origin+u.pathname.replace(/index\.html$/,''));for(const k of ['utm_source','utm_medium','utm_campaign','utm_id','utm_content','utm_term']){const v=u.searchParams.get(k);if(v&&v.length<=100&&!v.includes('@'))p.searchParams.set(k,v)}return p.href};
 const ref=()=>{try{const u=new URL(document.referrer);return u.origin+u.pathname}catch(e){return ''}};
 function load(src){const s=document.createElement('script');s.async=true;s.src=src;document.head.appendChild(s)}
 function start(){
   if(active||config.provider!=='ga4'||!/^G-[A-Z0-9]+$/i.test(config.id||''))return;
   window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments)};
   window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
   window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
   window.gtag('js',new Date());
   window.gtag('config',config.id,{allow_google_signals:false,allow_ad_personalization_signals:false,page_location:safePage(),page_referrer:ref()});
   load('https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(config.id));
   window.clarity=window.clarity||function(){(window.clarity.q=window.clarity.q||[]).push(arguments)};
   window.clarity('consentv2',{ad_Storage:'denied',analytics_Storage:'granted'});
   load('https://www.clarity.ms/tag/'+project);
   active=true;
   const slug=location.pathname.match(/\/work\/([^/]+)\//)?.[1];
   if(slugs.has(slug))event('view_case_study',{case_study:slug});
   measureService();
 }
 function clearCookies(){
   try{for(const part of document.cookie.split(';')){const n=part.split('=')[0].trim();if(!/^(_ga($|_)|_gid$|_gat($|_)|_clck$|_clsk$)/.test(n))continue;for(const domain of ['',location.hostname,'.'+location.hostname,'.autumnbranchesstudio.com'])document.cookie=n+'=; Max-Age=0; path=/; SameSite=Lax'+(domain?'; domain='+domain:'')}}catch(e){}
 }
 function save(value){
   const was=active;choice=value;try{localStorage.setItem(key,JSON.stringify({value,time:Date.now()}))}catch(e){}
   if(value==='allow')start();
   else{active=false;if(was){window.gtag?.('consent','update',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});window.clarity?.('consentv2',{ad_Storage:'denied',analytics_Storage:'denied'})}clearCookies()}
   ui.hidden=true;settings.hidden=false;settings.focus({preventScroll:true});
   if(was&&value==='deny')location.reload();
 }
 function show(){if(!ui)return;ui.hidden=false;settings.hidden=true;ui.querySelector('button').focus({preventScroll:true})}
 function mount(){
   const css=document.createElement('style');css.textContent=`#ab-privacy[hidden],#ab-privacy-settings[hidden]{display:none!important}#ab-privacy,#ab-privacy-settings{position:fixed;z-index:2147483000;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));font:14px/1.45 Arial,sans-serif;color:#f5f4ef;background:#111;border:1px solid #626262;box-sizing:border-box;letter-spacing:normal;text-transform:none}#ab-privacy{width:min(390px,calc(100vw - 28px));padding:18px;box-shadow:0 10px 36px #0008}#ab-privacy strong{font-size:16px}#ab-privacy p{margin:8px 0 12px;color:#e2e2e2;font:inherit}#ab-privacy a{color:#aebfff;text-decoration:underline;font:inherit}#ab-privacy .ab-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}#ab-privacy button,#ab-privacy-settings{font:600 13px/1.3 Arial,sans-serif;letter-spacing:normal;text-transform:none;cursor:pointer;border-radius:0}#ab-privacy button{background:#f5f4ef;color:#111;border:1px solid #f5f4ef;padding:10px 14px;flex:1}#ab-privacy-settings{font-size:11px;padding:7px 10px;background:#111;color:#eee}#ab-privacy button:focus-visible,#ab-privacy-settings:focus-visible,#ab-privacy a:focus-visible{outline:2px solid #aebfff;outline-offset:3px}`;document.head.append(css);
   ui=document.createElement('aside');ui.id='ab-privacy';ui.setAttribute('aria-label','Analytics and privacy choices');ui.innerHTML='<strong>Privacy choices</strong><p>With your permission, Google Analytics and Microsoft Clarity help us understand visits, interactions and masked session recordings. No advertising tracking is enabled by this site. You can continue without optional analytics.</p><a href="/privacy.html">Privacy notice</a><div class="ab-actions"><button type="button" data-choice="deny">Decline</button><button type="button" data-choice="allow">Allow analytics</button></div>';
   ui.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>save(b.dataset.choice)));
   settings=document.createElement('button');settings.type='button';settings.id='ab-privacy-settings';settings.textContent='Privacy settings';settings.addEventListener('click',show);
   ui.hidden=!!choice;settings.hidden=!choice;document.body.append(ui,settings);
   if(choice==='allow')start();else if(choice==='deny')clearCookies();
 }
 const tabs=[...document.querySelectorAll('.offering-tab')],section=document.querySelector('#services');
 function serviceName(tab){return services[tab.id.replace('offering-tab-','')]}
 function measureService(){if(!active||!visible)return;const tab=tabs.find(t=>t.getAttribute('aria-selected')==='true');const name=tab&&serviceName(tab);if(name&&!seen.has(name)){seen.add(name);event('view_service',{service_name:name})}}
 if(section&&'IntersectionObserver'in window){new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;measureService()},{threshold:0,rootMargin:'-20% 0px -20% 0px'}).observe(section);const observer=new MutationObserver(measureService);tabs.forEach(t=>observer.observe(t,{attributes:true,attributeFilter:['aria-selected']}))}
 const at=(el)=>el.closest('.menu-plane')?'navigation':el.closest('.offerings')?'services':el.closest('.case-study')?'case_study':el.closest('.contact-section')?'contact':el.closest('.work-shell')?'portfolio':'page';
 document.addEventListener('click',e=>{
   const el=e.target.closest?.('.offering-tab,.service-strip,.project-card,a');if(!el)return;
   if(el.matches('.offering-tab')){const name=serviceName(el);if(name)event('select_service',{service_name:name,interaction_type:'click'});return}
   if(el.matches('.service-strip')){const name=el.querySelector('.service-title')?.textContent.trim();if(name)event('select_service',{service_name:name,interaction_type:'click'});return}
   if(el.matches('.project-card')){if(slugs.has(el.dataset.key))event('portfolio_click',{case_study:el.dataset.key,link_location:'portfolio'});return}
   const href=el.getAttribute('href')||'';if(href.startsWith('mailto:')){event('email_click',{link_location:at(el)});return}
   try{const u=new URL(href,location.href);if(u.origin!==location.origin)return;if(u.hash==='#contact')event('contact_click',{link_location:at(el)});if(/^\/work\/(index\.html)?$/.test(u.pathname))event('portfolio_click',{case_study:'all',link_location:at(el)});else{const slug=u.pathname.match(/\/work\/([^/]+)\//)?.[1];if(slugs.has(slug))event('portfolio_click',{case_study:slug,link_location:at(el)})}}catch(err){}
 },true);
 document.addEventListener('keydown',e=>{const t=e.target.closest?.('.offering-tab,.project-card');if(!t)return;if(t.matches('.offering-tab')&&['ArrowDown','ArrowRight','ArrowUp','ArrowLeft','Home','End'].includes(e.key))requestAnimationFrame(()=>{const tab=tabs.find(x=>x.getAttribute('aria-selected')==='true');if(tab)event('select_service',{service_name:serviceName(tab),interaction_type:'keyboard'})});if(t.matches('.project-card')&&(e.key==='Enter'||e.key===' ')&&slugs.has(t.dataset.key))event('portfolio_click',{case_study:t.dataset.key,link_location:'portfolio'})},true);
 const form=document.querySelector('#callForm');if(form){const startForm=()=>{if(active&&!started){started=true;event('form_start',{form_id:'callForm'})}};form.addEventListener('input',startForm);form.addEventListener('change',startForm)}
 const intro=document.querySelector('.intro-blue');const direct=!!(location.hash||new URLSearchParams(location.search).has('section'));
 if(intro&&!direct&&scrollY<10){const check=()=>{const r=intro.getBoundingClientRect(),entry=document.querySelector('.branch-entry');if(active&&!introSent&&r.top<innerHeight*.45&&r.bottom>innerHeight*.25&&(entry?.dataset.handoffDone==='true'||matchMedia('(prefers-reduced-motion: reduce)').matches)){introSent=true;event('intro_complete')}};addEventListener('scroll',check,{passive:true});if('MutationObserver'in window&&document.querySelector('.branch-entry'))new MutationObserver(check).observe(document.querySelector('.branch-entry'),{attributes:true,attributeFilter:['data-handoff-done']})}
 mount();
})();
