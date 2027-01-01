(function(){
const API='https://exwyxsfhfzwaxeionvkf.supabase.co/rest/v1/rpc/',KEY='sb_publishable_VHOrneKUZOTYORQ-t1WIeA_kEnjNJMf';
const MSG={invalid:'Zkontrolujte prosím vyplněné údaje.',limit:'Dosáhli jste limitu. Zkuste to později.',taken:'Tento čas už je obsazený. Vyberte prosím jiný.',notfound:'Nenalezeno.',net:'Nepodařilo se spojit se serverem. Zkuste to znovu.'};
async function rpc(fn,args){let r;try{r=await fetch(API+fn,{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY},body:JSON.stringify(args)})}catch(e){return{error:'net'}}
  if(!r.ok)return{error:r.status===400?'invalid':'net'};const j=await r.json();return j===null?{error:'notfound'}:j}
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0'),iso=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const pd=s=>{const[y,m,d]=s.slice(0,10).split('-').map(Number);return new Date(y,m-1,d)};
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const fDay=s=>pd(s).toLocaleDateString('cs-CZ',{weekday:'long',day:'numeric',month:'long'});
const DOW=['','Pondělí','Úterý','Středa','Čtvrtek','Pátek','Sobota','Neděle'];
const app=$('#app'),page=document.body.dataset.page,base=location.href.replace(/[^/]*([?#].*)?$/,'');
const price=p=>p==null?'':' · '+Number(p).toLocaleString('cs-CZ')+' Kč';

function svcRow(s){const d=document.createElement('div');d.className='row s';d.dataset.id=s.id||'';
  d.innerHTML='<input aria-label="Název služby" placeholder="Např. Střih" maxlength="60" value="'+esc(s.name||'')+'"><input aria-label="Minuty" type="number" min="5" max="480" step="5" value="'+esc(s.minutes||30)+'"><input aria-label="Cena v Kč" type="number" min="0" placeholder="Kč" value="'+esc(s.price==null?'':s.price)+'"><button type="button" class="x" aria-label="Odebrat službu">×</button>';
  $('.x',d).onclick=()=>{if($$('#svc .row').length>1)d.remove()};return d}
function cfgForm(services,hours){const sv=$('#svc'),hr=$('#hrs');sv.innerHTML='';hr.innerHTML='';
  services.forEach(s=>sv.appendChild(svcRow(s)));$('#addsvc').onclick=()=>{if($$('#svc .row').length<20)sv.appendChild(svcRow({}))};
  for(let i=1;i<=7;i++){const h=hours.find(x=>x.dow===i),d=document.createElement('div');d.className='row h';
    const T=v=>{let o='';for(let m=300;m<=1410;m+=30){const t=pad(Math.floor(m/60))+':'+pad(m%60);o+='<option'+(t===v?' selected':'')+'>'+t+'</option>'}return o};
    d.innerHTML='<input type="checkbox" id="d'+i+'"'+(h?' checked':'')+'><label for="d'+i+'" style="margin:0">'+DOW[i]+'</label><select aria-label="'+DOW[i]+' od">'+T(h?h.opens:'09:00')+'</select><select aria-label="'+DOW[i]+' do">'+T(h?h.closes:'17:00')+'</select>';hr.appendChild(d)}}
function cfgRead(){const services=$$('#svc .row').map(r=>{const i=$$('input',r);return{id:r.dataset.id||null,name:i[0].value.trim(),minutes:Number(i[1].value),price:i[2].value===''?null:Number(i[2].value)}}).filter(s=>s.name);
  const hours=$$('#hrs .row').map((r,k)=>{const i=$$('select',r);return $('input',r).checked?{dow:k+1,opens:i[0].value,closes:i[1].value}:null}).filter(Boolean);
  if(!services.length)return{error:'Přidejte aspoň jednu službu.'};
  if(services.some(s=>!(s.minutes>=5&&s.minutes<=480)))return{error:'Délka služby musí být 5 až 480 minut.'};
  if(!hours.length)return{error:'Zaškrtněte aspoň jeden den, kdy máte otevřeno.'};
  if(hours.some(h=>!h.opens||!h.closes||h.closes<=h.opens))return{error:'Konec otevírací doby musí být po začátku.'};
  return{services,hours}}

if(page==='home'){
  cfgForm([{name:'',minutes:45},{name:'',minutes:60}],[1,2,3,4,5].map(d=>({dow:d,opens:'09:00',closes:'17:00'})));
  $('#signup').onsubmit=async e=>{e.preventDefault();const f=e.target,err=$('#err'),c=cfgRead();err.textContent='';
    if(f.name.value.trim().length<2){err.textContent='Vyplňte název studia.';f.name.focus();return}
    if(!/^\S+@\S+\.\S+$/.test(f.email.value.trim())){err.textContent='Vyplňte platný e-mail.';f.email.focus();return}
    if(c.error){err.textContent=c.error;return}
    $('#go').disabled=true;const r=await rpc('volno_signup',{p_name:f.name.value,p_email:f.email.value,p_services:c.services,p_hours:c.hours,p_hp:f.website.value});
    if(r.error){err.textContent=MSG[r.error]||MSG.net;$('#go').disabled=false;return}
    location.href='admin.html#'+r.admin_token+'.new'}
}

if(page==='book'){(async()=>{
  const slug=new URLSearchParams(location.search).get('s')||'',b=await rpc('volno_public',{p_slug:slug});
  if(b.error){app.innerHTML='<div class="card"><h2>Stránka nenalezena</h2><p class="mut">Zkontrolujte prosím odkaz, který jste dostali.</p></div>';return}
  document.title='Rezervace — '+b.name;let svc=null,day=null,time=null;const today=new Date();
  app.innerHTML='<h1 style="font-size:2.4rem;margin-top:24px">'+esc(b.name)+'</h1><p class="mut" style="margin-top:8px">'+esc([b.address,b.phone].filter(Boolean).join(' · '))+'</p>'+(b.note?'<p style="margin-top:10px">'+esc(b.note)+'</p>':'')+
  '<div class="card"><h3>1. Vyberte službu</h3><div class="opts" id="svcs"></div></div>'+
  '<div class="card" id="c2" hidden><h3>2. Vyberte den a čas</h3><div class="days" id="days"></div><div class="slots" id="slots"></div><p class="hint" id="sh"></p></div>'+
  '<form class="card" id="c3" hidden novalidate><h3>3. Vaše údaje</h3><p class="mut" id="sum"></p><label for="n">Jméno a příjmení</label><input id="n" name="name" maxlength="80" autocomplete="name" required><div class="two"><div><label for="e">E-mail</label><input id="e" name="email" type="email" maxlength="120" autocomplete="email" required></div><div><label for="p">Telefon (nepovinný)</label><input id="p" name="phone" type="tel" maxlength="30" autocomplete="tel"></div></div><label for="t">Poznámka (nepovinná)</label><textarea id="t" name="note" maxlength="500"></textarea><input class="hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="err" id="err" role="alert"></p><button class="b" id="go">Rezervovat →</button><p class="hint">Údaje uvidí '+esc(b.name)+' a provozovatel služby Volno. <a href="podminky.html" style="text-decoration:underline">Více o soukromí</a></p></form>';
  if(!b.services.length){$('#svcs').innerHTML='<p class="mut">Studio zatím nemá žádné služby.</p>';return}
  b.services.forEach(s=>{const o=document.createElement('button');o.type='button';o.className='opt';o.innerHTML='<span><b>'+esc(s.name)+'</b><small>'+s.minutes+' min'+price(s.price)+'</small></span><span aria-hidden="true">→</span>';
    o.onclick=()=>{svc=s;$$('.opt').forEach(x=>x.classList.toggle('on',x===o));$('#c2').hidden=false;pick(day||iso(today))};$('#svcs').appendChild(o)});
  for(let i=0;i<28;i++){const d=addD(today,i),k=document.createElement('button');k.type='button';k.className='day';k.dataset.d=iso(d);
    k.innerHTML='<small>'+d.toLocaleDateString('cs-CZ',{weekday:'short'})+'</small><b>'+d.getDate()+'.</b><small>'+d.toLocaleDateString('cs-CZ',{month:'short'})+'</small>';k.onclick=()=>pick(k.dataset.d);$('#days').appendChild(k)}
  async function pick(d){day=d;time=null;$('#c3').hidden=true;$$('.day').forEach(x=>x.classList.toggle('on',x.dataset.d===d));const box=$('#slots');box.innerHTML='';$('#sh').textContent='Načítám volné časy…';
    const sl=await rpc('volno_slots',{p_slug:slug,p_service:svc.id,p_day:d});if(day!==d)return;
    if(sl.error||!sl.length){$('#sh').textContent=sl.error==='net'?MSG.net:'Tento den není volný žádný čas. Zkuste jiný den.';return}
    $('#sh').textContent='';sl.forEach(t=>{const s=document.createElement('button');s.type='button';s.className='slot';s.textContent=t;
      s.onclick=()=>{time=t;$$('.slot').forEach(x=>x.classList.toggle('on',x===s));$('#c3').hidden=false;$('#sum').textContent=svc.name+' · '+fDay(day)+' v '+t;$('#c3').scrollIntoView({behavior:'smooth',block:'nearest'})};box.appendChild(s)})}
  $('#c3').onsubmit=async e=>{e.preventDefault();const f=e.target,err=$('#err');err.textContent='';
    if(f.name.value.trim().length<2){err.textContent='Vyplňte jméno.';f.name.focus();return}
    if(!/^\S+@\S+\.\S+$/.test(f.email.value.trim())){err.textContent='Vyplňte platný e-mail.';f.email.focus();return}
    $('#go').disabled=true;const r=await rpc('volno_book',{p_slug:slug,p_service:svc.id,p_start:day+'T'+time+':00',p_name:f.name.value,p_email:f.email.value,p_phone:f.phone.value,p_note:f.note.value,p_hp:f.website.value});
    if(r.error){err.textContent=MSG[r.error]||MSG.net;$('#go').disabled=false;if(r.error==='taken')pick(day);return}
    location.href='b.html#'+r.cancel_token}
})()}

if(page==='booking'){(async function load(){
  const tok=location.hash.slice(1),k=await rpc('volno_booking',{p_token:tok});
  if(k.error){app.innerHTML='<div class="card"><h2>Rezervace nenalezena</h2><p class="mut">Zkontrolujte prosím odkaz.</p></div>';return}
  const on=k.status==='booked';
  app.innerHTML='<div class="card" style="margin-top:32px">'+(on?'<span class="ok">✓</span><h2>Rezervace potvrzena</h2>':'<h2>Rezervace zrušena</h2>')+
  '<div class="kv"><span>Kde</span><span>'+esc(k.business)+(k.address?'<br>'+esc(k.address):'')+(k.phone?'<br>'+esc(k.phone):'')+'</span><span>Služba</span><span>'+esc(k.service)+'</span><span>Kdy</span><span>'+esc(fDay(k.starts_at))+', '+esc(k.starts_at.slice(11))+'–'+esc(k.ends_at)+'</span><span>Jméno</span><span>'+esc(k.name)+'</span></div>'+
  (on&&!k.past?'<div class="warn">Uložte si tuto stránku do záložek. E-mail s potvrzením neposíláme a tento odkaz je jediná cesta, jak rezervaci zobrazit nebo zrušit.</div><p class="err" id="err" role="alert"></p><button class="b o" id="cx">Zrušit rezervaci</button> ':'')+
  '<a class="lnk" href="r.html?s='+encodeURIComponent(k.slug)+'">Nová rezervace →</a></div>';
  const cx=$('#cx');if(cx)cx.onclick=async()=>{if(!confirm('Opravdu zrušit rezervaci?'))return;cx.disabled=true;const r=await rpc('volno_cancel',{p_token:tok});if(r.error){$('#err').textContent=MSG[r.error]||MSG.net;cx.disabled=false;return}load()}
})()}

if(page==='admin'){
  const parts=location.hash.slice(1).split('.'),tok=parts[0];let fresh=parts[1]==='new',tab='week',data=null;
  const mon=d=>addD(d,-((d.getDay()+6)%7));let from=mon(new Date());
  async function load(){data=await rpc('volno_admin',{p_token:tok,p_from:iso(from)});
    if(data.error){app.innerHTML='<div class="card"><h2>Přehled nenalezen</h2><p class="mut">Zkontrolujte prosím soukromý odkaz.</p></div>';return}
    document.title='Přehled — '+data.name;render()}
  function render(){const pub=base+'r.html?s='+encodeURIComponent(data.slug);
    app.innerHTML='<h1 style="font-size:2.2rem;margin-top:24px">'+esc(data.name)+'</h1><p class="mut" style="margin-top:6px">Nadcházejících rezervací: '+data.upcoming+'</p>'+
    (fresh?'<div class="warn"><b>Stránka je založená.</b> Uložte si adresu této stránky do záložek: je to váš soukromý přehled a funguje místo hesla. Nikomu ji neposílejte.</div>':'')+
    '<div class="card"><h3>Odkaz pro klienty</h3><div class="copy"><input readonly id="pub" value="'+esc(pub)+'"><button class="b" id="cp" type="button">Kopírovat</button></div><p class="hint">Dejte ho na web, Instagram nebo do podpisu e-mailu. <a href="'+esc(pub)+'" target="_blank" rel="noopener" style="text-decoration:underline">Otevřít</a></p></div>'+
    '<div class="tabs"><button class="tab" data-t="week">Rezervace</button><button class="tab" data-t="add">Zapsat rezervaci</button><button class="tab" data-t="set">Nastavení</button></div><div id="tab"></div>';
    $('#cp').onclick=async()=>{try{await navigator.clipboard.writeText(pub)}catch(e){$('#pub').select();document.execCommand('copy')}$('#cp').textContent='Zkopírováno'};
    $$('.tab').forEach(t=>{t.classList.toggle('on',t.dataset.t===tab);t.onclick=()=>{tab=t.dataset.t;fresh=false;render()}});
    ({week,add,set})[tab]($('#tab'))}
  function week(el){const days={};data.bookings.forEach(k=>(days[k.starts_at.slice(0,10)]=days[k.starts_at.slice(0,10)]||[]).push(k));
    let h='<div class="card"><div class="wk"><h3 style="margin:0">'+from.toLocaleDateString('cs-CZ',{day:'numeric',month:'numeric'})+' – '+addD(from,6).toLocaleDateString('cs-CZ',{day:'numeric',month:'numeric',year:'numeric'})+'</h3><div><button class="tab" id="pv" type="button">← Předchozí</button><button class="tab" id="nx" type="button">Další →</button></div></div>';
    if(!data.bookings.length)h+='<p class="mut" style="margin-top:18px">Tento týden nejsou žádné rezervace.</p>';
    Object.keys(days).sort().forEach(d=>{h+='<p class="dh">'+esc(fDay(d))+'</p>';days[d].forEach(k=>{h+='<div class="bk"><b>'+esc(k.starts_at.slice(11))+'</b><span>'+esc(k.name)+' · '+esc(k.service)+'<small>'+esc([k.phone,k.email,k.note].filter(Boolean).join(' · '))+'</small></span><button class="tab" type="button" data-c="'+esc(k.id)+'">Zrušit</button></div>'})});
    el.innerHTML=h+'</div>';$('#pv').onclick=()=>{from=addD(from,-7);load()};$('#nx').onclick=()=>{from=addD(from,7);load()};
    $$('[data-c]',el).forEach(b=>b.onclick=async()=>{if(!confirm('Zrušit tuto rezervaci? Klientovi se zpráva nepošle, dejte mu vědět sami.'))return;b.disabled=true;await rpc('volno_admin_cancel',{p_token:tok,p_booking:b.dataset.c});load()})}
  function add(el){el.innerHTML='<form class="card" id="af" novalidate><h3>Zapsat rezervaci ručně</h3><div class="two"><div><label for="as">Služba</label><select id="as">'+data.services.map(s=>'<option value="'+esc(s.id)+'">'+esc(s.name)+' ('+s.minutes+' min)</option>').join('')+'</select></div><div><label for="ad">Den</label><input id="ad" type="date" min="'+iso(new Date())+'" value="'+iso(new Date())+'"></div></div><label for="at">Čas</label><select id="at"></select><div class="two"><div><label for="an">Jméno klienta</label><input id="an" maxlength="80"></div><div><label for="ap">Telefon (nepovinný)</label><input id="ap" type="tel" maxlength="30"></div></div><p class="err" id="err" role="alert"></p><button class="b" id="go">Zapsat</button></form>';
    const sl=async()=>{const t=$('#at');t.innerHTML='<option value="">Načítám…</option>';const r=await rpc('volno_slots',{p_slug:data.slug,p_service:$('#as').value,p_day:$('#ad').value});t.innerHTML=(r.error||!r.length)?'<option value="">Žádný volný čas</option>':r.map(x=>'<option>'+esc(x)+'</option>').join('')};
    $('#as').onchange=sl;$('#ad').onchange=sl;sl();
    $('#af').onsubmit=async e=>{e.preventDefault();const err=$('#err');err.textContent='';if(!$('#at').value){err.textContent='Vyberte volný čas.';return}if($('#an').value.trim().length<2){err.textContent='Vyplňte jméno klienta.';return}
      $('#go').disabled=true;const r=await rpc('volno_admin_book',{p_token:tok,p_service:$('#as').value,p_start:$('#ad').value+'T'+$('#at').value+':00',p_name:$('#an').value,p_phone:$('#ap').value});
      if(r.error){err.textContent=MSG[r.error]||MSG.net;$('#go').disabled=false;sl();return}from=mon(pd($('#ad').value));tab='week';load()}}
  function set(el){el.innerHTML='<form class="card" id="sf" novalidate><h3>Nastavení</h3><label for="sn">Název studia</label><input id="sn" maxlength="80" value="'+esc(data.name)+'"><div class="two"><div><label for="sa">Adresa</label><input id="sa" maxlength="160" value="'+esc(data.address)+'"></div><div><label for="sp">Telefon pro klienty</label><input id="sp" type="tel" maxlength="30" value="'+esc(data.phone)+'"></div></div><label for="so">Poznámka pro klienty</label><textarea id="so" maxlength="400">'+esc(data.note)+'</textarea><label for="ss">Nabízet časy po</label><select id="ss">'+[15,30,60].map(n=>'<option value="'+n+'"'+(n===data.slot_step?' selected':'')+'>'+n+' minutách</option>').join('')+'</select><label>Služby</label><div id="svc"></div><button type="button" class="lnk" id="addsvc">+ Přidat službu</button><label>Otevírací doba</label><div id="hrs"></div><p class="err" id="err" role="alert"></p><button class="b" id="go">Uložit</button></form>';
    cfgForm(data.services,data.hours);
    $('#sf').onsubmit=async e=>{e.preventDefault();const err=$('#err'),c=cfgRead();err.textContent='';if(c.error){err.textContent=c.error;return}
      $('#go').disabled=true;const r=await rpc('volno_admin_save',{p_token:tok,p_data:{name:$('#sn').value,address:$('#sa').value,phone:$('#sp').value,note:$('#so').value,slot_step:Number($('#ss').value),services:c.services,hours:c.hours}});
      if(r.error){err.textContent=MSG[r.error]||MSG.net;$('#go').disabled=false;return}await load();$('#go').textContent='Uloženo ✓'}}
  load()}
})();
