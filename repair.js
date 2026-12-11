(()=>{
function icons(){document.querySelectorAll('.v5-close,.v6-book-close').forEach(b=>{b.textContent='×';b.setAttribute('aria-label','닫기')});document.querySelectorAll('.scene-replay').forEach(b=>{b.textContent='↻';b.setAttribute('aria-label','다시보기')});}
icons();let pending=false;new MutationObserver(()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;document.querySelectorAll('.v5-close,.v6-book-close').forEach(b=>{if(b.textContent!=='×')b.textContent='×'});document.querySelectorAll('.scene-replay').forEach(b=>{if(b.textContent!=='↻')b.textContent='↻'});});}}).observe(document.body,{childList:true,subtree:true});
})();
