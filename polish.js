(()=>{
const old=playerDetail;
playerDetail=function(...a){old(...a);requestAnimationFrame(()=>{const balls=[...document.querySelectorAll('#detail .ix-ball')];let gap=Math.min(100,1800/Math.max(1,balls.length));balls.forEach((b,i)=>{b.getAnimations().forEach(x=>x.cancel());b.animate([{transform:'translate(-50%, -170%) scale(1.9)',opacity:0},{transform:'translate(-50%,-50%) scale(.78)',opacity:1,offset:.62},{transform:'translate(-50%,-50%) scale(1.12)',opacity:1,offset:.82},{transform:'translate(-50%,-50%) scale(1)',opacity:1}],{duration:420,delay:Math.round(i*gap)+100,fill:'both',easing:'cubic-bezier(.2,.75,.3,1)'});});});};
renderPlayers();featured(feature||'');
})();
