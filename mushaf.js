(()=>{
let pages=null,surahs,basmala,data;
const num=n=>n.toLocaleString('ar-EG');
const css=document.createElement('style');
css.textContent=`.mus{background:#fffbef;color:#1c2b22;border:3px double #a8741a;border-radius:14px;padding:12px;font:24px/2.4 'Amiri Quran',serif;text-align:justify;min-height:60vh}
main:has(.mus) h1{display:none}main:has(.mus){padding-top:36px}.sname{display:block;text-align:center;border:2px solid #a8741a;border-radius:40px;background:#0f5c45;color:#f8e3a8;margin:10px 0;font-size:22px}
.bsm{display:block;text-align:center}.mk{color:#a8741a;margin:0 4px;white-space:nowrap}.pn{text-align:center;font-weight:700}
.dark .mus,.night .mus{background:#10201b;color:#f1e3bb}`;
document.head.append(css);
async function loadAll(){if(pages)return;data=(await (await fetch('quran.json')).json()).data.surahs;
 basmala=data[0].ayahs[0].text.replace('\uFEFF','').trim();pages=Array.from({length:605},()=>[]);surahs=data;
 data.forEach(s=>s.ayahs.forEach(x=>pages[x.page].push([s,x])))}
function page(p){p=Math.min(604,Math.max(1,p));const box=start('المصحف');save('mpage',p);
 loadAll().then(()=>{const body=el('div','mus');body.style.fontSize=Math.max(22,size-2)+'px';
  pages[p].forEach(([s,x])=>{let t=x.text.replace('\uFEFF','').trim();
   if(x.numberInSurah===1){body.append(el('span','sname',s.name));if(s.number!==1&&s.number!==9&&t.startsWith(basmala)){body.append(el('span','bsm',basmala));t=t.slice(basmala.length).trim()}}
   const mk=el('span','mk ay','﴿'+num(x.numberInSurah)+'﴾');mk.onclick=()=>tafsir(s.number,x.numberInSurah);body.append(t+' ',mk,' ')});
  const first=pages[p][0][0].number,go_=d=>page(p+d),input=el('input');input.type='number';input.placeholder='رقم الصفحة';
  let x0,y0;body.ontouchstart=e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY};
  body.ontouchend=e=>{const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*2)go_(dx>0?1:-1)};
  box.replaceChildren(btn('الفهرس',index),btn('استماع للسورة',()=>track(first),'btn on'),body,el('p','pn','صفحة '+num(p)+' — الجزء '+num(pages[p][0][1].juz)),btn('السابقة',()=>go_(-1)),btn('التالية',()=>go_(1),'btn on'),input,btn('اذهب',()=>{if(+input.value)page(+input.value)}));
 }).catch(()=>{box.textContent='تعذّر فتح المصحف'})}
function index(){const box=start('الفهرس');loadAll().then(()=>{const last=+load('mpage');
  box.replaceChildren(...(last?[btn('متابعة من صفحة '+num(last),()=>page(last),'cta')]:[]),...surahs.map(s=>row(num(s.number)+'. '+s.name,'صفحة '+num(s.ayahs[0].page),()=>page(s.ayahs[0].page))))
 }).catch(()=>{box.textContent='تعذّر فتح المصحف'})}
surah=n=>loadAll().then(()=>page(surahs[n-1].ayahs[0].page));
tabs.quran=index;
})();
