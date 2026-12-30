(function(){
 var $=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))},calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function img(n){var m=new Image();m.src='img/'+n+'.webp';m.alt='';return m}
 var f=document.getElementById('flor'),G=[[-15,1.02],[15,1.02],[-44,.98],[44,.98],[-73,.86],[73,.86],[-99,.62],[99,.62]],M=[0,-30,30,-59,59,-87,87];
 function p(a,s,n,d,k){var i=document.createElement('i');i.style.cssText='--a:'+a+'deg;--s:'+s+';--n:'+k+(d?';--d:'+d:'');i.appendChild(img(n));f.appendChild(i)}
 M.forEach(function(a,k){p(a,.33,'petala-amarela',1.92-Math.abs(a)*.0032,8+k)});G.forEach(function(g,k){p(g[0],g[1],'petala',0,k)});
 var mf=document.querySelector('.mflor');[-76,-38,0,38,76].forEach(function(a,k){var i=document.createElement('i');i.style.cssText='--a:'+a+'deg;--n:'+k;i.appendChild(img('petala'));var s=document.createElement('span');s.textContent=k+1;i.appendChild(s);mf.appendChild(i)});
 [-57,-19,19,57].forEach(function(a,k){var i=document.createElement('i');i.className='pq';i.style.cssText='--a:'+a+'deg;--n:'+(k+5);i.appendChild(img('petala-amarela'));mf.appendChild(i)});
 var ff=document.getElementById('faqflor');for(var k=0;k<11;k++){var i=document.createElement('i');i.style.setProperty('--a',k*360/11+'deg');i.appendChild(img('petala'));ff.appendChild(i)}
 $('.faq details').forEach(function(d,n){d.addEventListener('toggle',function(){if(d.open)ff.style.setProperty('--g',n*360/11+'deg')})});
 $('#bilhetes button').forEach(function(b){b.addEventListener('click',function(){var a=b.getAttribute('aria-expanded')==='true';b.parentNode.classList.add('tocado');b.setAttribute('aria-expanded',String(!a));b.parentNode.classList.toggle('fechado',a)})});
 var ps=$('#passos li'),ca=document.querySelector('.cartaz');function et(n){ca.setAttribute('data-et',n);ps.forEach(function(l,k){l.classList.toggle('on',k+1===n)})}
 ps.forEach(function(l,k){l.addEventListener('mouseenter',function(){et(k+1)})});
 et(0);if(calmo)return;
 rola('.fita b',{passo:.03,em:.42});rola('.mflor i',{passo:.03,de:1.1,em:.4});rola('.bi',{passo:.04,de:.9,em:.4});
 var c=document.getElementById('cena'),pm=document.querySelector('.portas__moeda'),pc=document.querySelector('.portas__cena'),t=0,na=0;
 function q(){t=0;var h=innerHeight,r=c.getBoundingClientRect(),v=Math.min(1,Math.max(0,(h-r.bottom+r.height*.42)/(r.height*.42+h*.32)));
  c.style.setProperty('--p',(v*1.04-.2).toFixed(4));f.style.setProperty('--gira',(scrollY*.018).toFixed(2)+'deg');
  r=pc.getBoundingClientRect();v=Math.min(1,Math.max(0,(h-r.top-r.height*.55)/(h*.5)));pm.style.setProperty('--p',v.toFixed(4));
  v=(h*.62-ca.getBoundingClientRect().top)/(h*.6);var n=v<=0||v>=1?0:1+Math.floor(v*3);if(n!==na){na=n;et(n)}}
 addEventListener('scroll',function(){t=t||requestAnimationFrame(q)},{passive:true});addEventListener('resize',q);q();
})();
