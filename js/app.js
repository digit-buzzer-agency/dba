
document.addEventListener('DOMContentLoaded',function(){
 var burger=document.getElementById('burger'),nav=document.getElementById('nav');
 if(burger){burger.addEventListener('click',function(){var open=nav.classList.toggle('open');burger.setAttribute('aria-expanded',open?'true':'false');});}
 document.querySelectorAll('.has-sub>button').forEach(function(b){
   b.addEventListener('click',function(){
     if(window.innerWidth<=1020){b.parentElement.classList.toggle('open');}
   });
 });
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.12});
 document.querySelectorAll('.rv').forEach(function(el){io.observe(el);});
 document.querySelectorAll('.fitem').forEach(function(item){
   var btn=item.querySelector('button'),body=item.querySelector('.fbody');
   function set(open){item.classList.toggle('open',open);body.style.maxHeight=open?body.scrollHeight+'px':'0';}
   if(item.classList.contains('open')){set(true);}
   btn.addEventListener('click',function(){set(!item.classList.contains('open'));});
 });
 document.querySelectorAll('.tab').forEach(function(tab){
   tab.addEventListener('click',function(){
     document.querySelectorAll('.tab').forEach(function(t){t.classList.remove('on');});
     document.querySelectorAll('.tabpanel').forEach(function(p){p.classList.remove('on');});
     tab.classList.add('on');
     var panel=document.getElementById(tab.dataset.target);
     if(panel)panel.classList.add('on');
   });
 });
 document.querySelectorAll('form.audit-form').forEach(function(form){
   form.addEventListener('submit',function(e){
     e.preventDefault();
     var d={};new FormData(form).forEach(function(v,k){d[k]=String(v).trim();});
     var lines=['Hello Digit Buzzer Agency, I need a free audit.',''];
     if(d.name)lines.push('Name: '+d.name);
     if(d.business)lines.push('Business: '+d.business);
     if(d.phone)lines.push('Phone/WhatsApp: '+d.phone);
     if(d.email)lines.push('Email: '+d.email);
     if(d.website)lines.push('Website/Page: '+d.website);
     if(d.need)lines.push('Need: '+d.need);
     if(d.message)lines.push('Message: '+d.message);
     var ok=form.querySelector('.okmsg');if(ok)ok.style.display='block';
     window.open('https://wa.me/923486588922?text='+encodeURIComponent(lines.join('\n')),'_blank');
   });
 });
 var wrap=document.getElementById('heroWrap');
 if(wrap){
   var panels=[].slice.call(wrap.querySelectorAll('.glass'));
   var dots=[].slice.call(wrap.querySelectorAll('.dots i'));
   var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   var ticking=false;
   function update(){
     ticking=false;
     if(reduced||window.innerWidth<=1020){return;}
     var total=wrap.offsetHeight-window.innerHeight;
     var p=Math.min(1,Math.max(0,window.scrollY/Math.max(1,total)));
     var idx=p*(panels.length-1);
     panels.forEach(function(panel,i){
       var d=Math.abs(idx-i);
       var o=Math.max(0,1-d*1.35);
       panel.style.opacity=o;
       panel.style.transform='translateY('+((i-idx)*46)+'px) scale('+(1-Math.min(.09,d*.05))+')';
       panel.style.pointerEvents=o>.6?'auto':'none';
       panel.style.zIndex=String(10-Math.round(d*3));
     });
     dots.forEach(function(dot,i){dot.classList.toggle('on',Math.round(idx)===i);});
   }
   window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(update);}},{passive:true});
   window.addEventListener('resize',update);
   update();
 }
});
