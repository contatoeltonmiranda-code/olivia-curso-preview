(function(){
 var itens=[],t=0,calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function topo(e){var y=0;while(e){y+=e.offsetTop;e=e.offsetParent}return y}
 function pinta(){t=0;var h=innerHeight,y=scrollY;itens.forEach(function(i){var v=Math.min(1,Math.max(0,(h*(i.de-i.n*i.passo)-i.y+y)/(h*i.em))),k=Math.round((1-(1-v)*(1-v))*1000)/1000;if(k!==i.k){i.k=k;i.e.style.setProperty('--k',k)}})}
 function mede(){itens.forEach(function(i){i.y=topo(i.e)});pinta()}
 window.rola=function(s,o){if(calmo)return;o=o||{};document.querySelectorAll(s).forEach(function(e){itens.push({e:e,n:o.passo?Array.prototype.indexOf.call(e.parentNode.children,e):0,de:o.de||.95,em:o.em||.38,passo:o.passo||0})});mede()};
 if(calmo)return;
 addEventListener('scroll',function(){t=t||requestAnimationFrame(pinta)},{passive:true});
 addEventListener('resize',mede);addEventListener('load',mede);
 if('ResizeObserver'in window)new ResizeObserver(mede).observe(document.body);
})();
