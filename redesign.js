/* Final interaction fixes, loaded after data and game modules. */
(()=>{
const ko={'KT':'케이티 위즈','삼성':'삼성 라이온즈','KIA':'기아 타이거즈','LG':'엘지 트윈스','두산':'두산 베어스','SSG':'에스에스지 랜더스','롯데':'롯데 자이언츠','NC':'엔씨 다이노스','한화':'한화 이글스','키움':'키움 히어로즈'};
const oldTeam=teamDetail;teamDetail=function(t){oldTeam(t);let hero=document.querySelector('.v5-team-hero');if(hero){hero.querySelector('h3').textContent=ko[t]||t;hero.querySelector('h2').textContent=V5names[t];}fixClose();};
const closeButton=$('detail').querySelector('.v5-close');document.body.append(closeButton);closeButton.hidden=true;
const oldOpen=openDetail,oldClose=closeDetail;openDetail=function(...args){oldOpen(...args);closeButton.hidden=false;};closeDetail=function(...args){oldClose(...args);closeButton.hidden=true;};
function fixClose(){closeButton.hidden=$('detail').hidden;}

const oldPlayer=playerDetail;playerDetail=function(id,r){oldPlayer(id,r);fixClose()};
const oldRec=recordMode;recordMode=function(m){oldRec(m);if(m!=='day')return;let host=$('teamRecord'),sel=host.querySelector('select[data-v6-date]'),range=$('v5day');if(!sel||!range)return;let rows=DATA.daily.filter(r=>r.team_id===detailTeam).sort((a,b)=>a.date.localeCompare(b.date));let input=document.createElement('input');input.type='date';input.min=rows[0].date;input.max=rows.at(-1).date;input.value=rows[+range.value].date;input.setAttribute('aria-label','날짜 선택');sel.replaceWith(input);input.onchange=()=>{let i=rows.findIndex(r=>r.date===input.value);if(i<0){input.value=rows[+range.value].date;return;}range.value=i;range.dispatchEvent(new Event('input'));};host.querySelector('svg').addEventListener('click',()=>input.value=rows[+range.value].date);};
const oldCompare=renderCompare;renderCompare=function(){oldCompare();let pool=document.querySelector('.v5-token-pool');if(pool){let parent=pool.parentElement;parent.style.display='block';parent.style.width='100%';}document.querySelectorAll('.v5-drop').forEach((b,i)=>{let t=v5Compare[i];if(t){b.querySelector('b').textContent=V5names[t];let sm=document.createElement('small');sm.textContent=ko[t];b.append(sm)}});};
function ip(v){let a=String(v||'0').match(/^(\d+)(?:\s+(\d+)\/(\d+))?/);return a?+a[1]+(+a[2]||0)/(+a[3]||1):0;}
function eligible(s,r,k){if(!['AVG','OPS','OBP','SLG','ERA','WHIP'].includes(k))return true;if(r==='타자')return +s.G>=50&&+s.PA>=150;return (+s.GS>=10&&ip(s.IP)>=50)||(+s.G>=30&&ip(s.IP)>=20);}
const oldFeatured=featured;featured=function(m){oldFeatured(m);let r=featureRole||'타자',k=statKey[feature]||'G';$('featured').innerHTML=P.filter(p=>p.stats[r]&&Number.isFinite(value(p,r,k))&&eligible(p.stats[r],r,k)).sort((a,b)=>['ERA','WHIP'].includes(k)?value(a,r,k)-value(b,r,k):value(b,r,k)-value(a,r,k)).slice(0,3).map(p=>card(p,r,k)).join('');};
const oldBook=chooseLevel;chooseLevel=function(l){oldBook(l);$('bookContent').scrollTop=0;$('bookContent').animate([{opacity:.45,transform:'translateX(10px)'},{opacity:1,transform:'none'}],{duration:220});};
renderCompare();fixClose();featured('');
})();
