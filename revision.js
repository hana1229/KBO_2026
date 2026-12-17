(()=>{
// Keep the source data authoritative even if a legacy layer has overwritten the game list.
DATA.games=YSEASON.games;
const rank=document.querySelector('.y-rank-heading');if(rank){const label=rank.textContent.trim();rank.innerHTML=`<svg class="rank-curved" viewBox="0 0 495 133" aria-label="${label}"><defs><path id="rank-arc" d="M55 80 Q247 23 440 80"/></defs><text fill="#233e65" font-size="28" font-weight="800" text-anchor="middle"><textPath href="#rank-arc" startOffset="50%">${label}</textPath></text></svg>`;}
const panel=document.getElementById('fieldPanel'),button=document.createElement('button');button.type='button';button.className='y-cheer-button';button.textContent='외치기';panel.append(button);button.addEventListener('click',()=>{const field=document.getElementById('gameField');field.querySelectorAll('.cheer').forEach(x=>x.remove());clearTimeout(cheerTimer);const el=document.createElement('div');el.className='cheer';el.style.left='4%';el.textContent=fanLines[Math.floor(Math.random()*fanLines.length)];field.append(el);cheerTimer=setTimeout(()=>el.remove(),2200);});
const modal=document.getElementById('detailBody');const mark=()=>modal.querySelectorAll('.y-homer-ball').forEach(b=>{b.style.setProperty('--hr-y',parseFloat(b.style.top)||5)});new MutationObserver(mark).observe(modal,{childList:true,subtree:true});
// Keep the actual original button art and align transparent edges consistently.
const originalFavorite=renderFavorite;renderFavorite=function(){originalFavorite();document.querySelectorAll('#favoriteMenu .team-choice img').forEach(i=>i.style.objectFit='contain')};renderFavorite();
})();
