(() => {
const L = window.LECTURES.sort((a,b)=>a.n-b.n);
const MODS = ['Аналитика и UX-проектирование в рекламе','UI-дизайн и визуальная концепция','Основы Frontend-разработки для дизайнеров','No-Code, оптимизация и запуск'];
const app = document.getElementById('app'), toc = document.getElementById('toc'), tocBtn = document.getElementById('toc-btn');
let done = new Set();
try { done = new Set(JSON.parse(localStorage.getItem('done') || '[]')); } catch {}
const save = () => { try { localStorage.setItem('done', JSON.stringify([...done])); } catch {} };
const next = () => L.find(l => !done.has(l.n));

const pad = n => String(n).padStart(2,'0');
const row = (l, cur, small) => `<a class="item${done.has(l.n)?' done':''}${cur?' cur':''}" href="#l${l.n}"${cur?' aria-current="true"':''}><span class="num">${pad(l.n)}</span><span><h3>${l.t}</h3>${small?'':`<span class="meta">≈ ${l.min} мин${done.has(l.n)?' · пройдена':''}</span>`}</span>${small?'':'<span class="state">'+(done.has(l.n)?'✓':'›')+'</span>'}</a>`;
function progress(){
  document.getElementById('fill').style.width = done.size / L.length * 100 + '%';
  document.getElementById('count').textContent = done.size + ' / ' + L.length;
  toc.innerHTML = L.map(l => row(l)).join('');
}

function home(){
  const n = next(), cur = n || L[0];
  let name = ''; try { name = localStorage.getItem('name') || ''; } catch {}
  app.innerHTML = `<div class="view">
  <div class="bento"><div class="col">
    <section class="start glass">
      <div class="row"><span class="meta">3 курс · Реклама и дизайн</span><button class="pill" id="all">Программа</button></div>
      <h1>Веб-дизайн и Frontend</h1>
      <label class="field"><b aria-hidden="true">✎</b><input id="name" maxlength="30" autocomplete="off" placeholder="Как тебя зовут?" aria-label="Как тебя зовут?"></label>
      <div class="field"><b aria-hidden="true">${pad(cur.n)}</b><span>${n ? cur.t : 'Все лекции пройдены 🎉'}</span></div>
      <div class="row"><p class="meta" id="hello" style="flex:1 1 180px"></p><a class="go" href="#l${cur.n}"><span>${done.size ? 'Продолжить' : 'Начать'}</span></a></div>
      ${done.size?'<button class="pill" id="reset">Сбросить прогресс</button>':''}
    </section>
    <section class="refs card dark"><h2>16 лекций</h2><p>4 модуля по порядку</p><a href="#home" id="discover">Смотреть ↓</a></section>
  </div>
  <section class="poster card"><div class="orb" aria-hidden="true"></div>
    <div class="strip"><div class="big">Лек<small>${pad(cur.n)}</small></div><p class="meta">Модуль ${cur.m}<br>${MODS[cur.m-1]}<br>≈ ${cur.min} минут</p><p class="uni">МТУСИ</p></div>
    <div class="side"><p>Теория простым языком<br>Задания и тесты</p><a class="go" href="#l${cur.n}" aria-label="Открыть лекцию ${cur.n}"><span>Открыть</span></a></div>
  </section></div>
  <div class="section-title" id="program"><h2 class="glass">Программа курса</h2></div>
  <div class="modules">${MODS.map((t,i)=>`<section class="module card"><header><b>${i+1}</b><h2>${t}</h2></header><div class="list">${L.filter(l=>l.m===i+1).map(l=>row(l, n===l)).join('')}</div></section>`).join('')}</div></div>`;
  const inp = app.querySelector('#name'), hello = app.querySelector('#hello');
  inp.value = name;
  const greet = () => { const v = inp.value.trim(); hello.textContent = v ? `Привет, ${v}! Пройдено ${done.size} из ${L.length}.` : `Проходи лекции по порядку. Пройдено ${done.size} из ${L.length}.`; };
  inp.oninput = () => { greet(); try { localStorage.setItem('name', inp.value.trim()); } catch {} }; greet();
  
  const jump = e => { e.preventDefault(); const p = app.querySelector('#program'); scrollTo({top: p.getBoundingClientRect().top + scrollY - 90, behavior:'smooth'}); };
  app.querySelector('#all').onclick = jump; app.querySelector('#discover').onclick = jump;
  const r = app.querySelector('#reset');
  if (r) r.onclick = () => { if (r.dataset.sure) { done.clear(); save(); progress(); home(); } else { r.dataset.sure = 1; r.textContent = 'Точно сбросить?'; } };
}

const shuffle = a => a.map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).map(p=>p[1]);

function lecture(l){
  const same = L.filter(x => x.m === l.m);
  app.innerHTML = `<article class="view layout">
  <aside class="aside"><nav class="glass" aria-label="Лекции модуля"><p class="meta">Модуль ${l.m} · ${MODS[l.m-1]}</p>${same.map(x=>row(x, x===l, true)).join('')}</nav></aside>
  <div class="lesson">
  <header class="head card"><div class="orb" aria-hidden="true"></div><div class="strip"><div class="big">${pad(l.n)}</div><h1>${l.t}</h1><p class="meta">Модуль ${l.m} · лекция ${l.n} из ${L.length} · ≈ ${l.min} мин</p></div></header>
  <div class="tldr card dark"><b>Коротко</b>${l.tldr}</div>
  <div class="text card">${l.body}</div>
  <section class="task glass"><h2>Практическое задание</h2><p>${l.task}</p></section>
  <section class="quiz card"><h2>Проверь себя</h2>${l.quiz.map((q,i)=>`<div class="q" data-i="${i}"><p>${q[0]}</p><div class="opts">${shuffle([q[1],q[2],q[3]]).map(o=>`<button data-ok="${o===q[1]?1:0}">${o}</button>`).join('')}</div><p class="why" aria-live="polite"></p></div>`).join('')}</section>
  <div class="foot glass">${l.n>1?`<a class="go back" href="#l${l.n-1}"><span>Назад</span></a>`:'<a class="go back" href="#home"><span>На главную</span></a>'}
  <button class="go" id="finish"><span>${l.n<L.length?'Изучено, дальше':'Завершить курс'}</span></button></div></div></article>`;

  app.querySelectorAll('.q').forEach(el => el.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const ok = b.dataset.ok === '1';
    el.querySelectorAll('button').forEach(x => { x.disabled = true; if (x.dataset.ok === '1') x.classList.add('ok'); });
    if (!ok) b.classList.add('no');
    el.querySelector('.why').textContent = (ok ? 'Верно. ' : 'Не совсем. ') + l.quiz[el.dataset.i][4];
  }));
  app.querySelectorAll('pre').forEach(p => {
    const b = document.createElement('button'); b.className = 'copy'; b.textContent = 'копировать';
    b.onclick = () => { const code = p.querySelector('code'); const sel = () => { getSelection().selectAllChildren(code); b.textContent = 'выделено'; };
      navigator.clipboard ? navigator.clipboard.writeText(code.textContent).then(()=>b.textContent='готово ✓', sel) : sel(); };
    p.appendChild(b);
  });
  app.querySelectorAll('[data-demo]').forEach(d => demos[d.dataset.demo](d));
  document.getElementById('finish').onclick = e => {
    done.add(l.n); save(); progress(); confetti(e.currentTarget);
    setTimeout(() => location.hash = l.n < L.length ? 'l' + (l.n+1) : 'home', 450);
  };
}

function confetti(el){
  const r = el.getBoundingClientRect(), colors = ['#1e1e1e','#f58d9d','#ffffff','#ad3b62','#ffc2ca'];
  for (let i=0;i<34;i++){ const s=document.createElement('i'); s.className='spark';
    s.style.cssText=`left:${r.left+r.width/2}px;top:${r.top}px;background:${colors[i%5]};--dx:${(Math.random()-.5)*340}px;--dy:${-Math.random()*260+40}px`;
    document.body.appendChild(s); setTimeout(()=>s.remove(),950); }
}

const range = (name,min,max,val) => `<label>${name} <input type="range" min="${min}" max="${max}" value="${val}" aria-label="${name}"><output></output></label>`;
const pick = (name,opts) => `<label>${name} <select>${opts.map(o=>`<option>${o}</option>`).join('')}</select></label>`;
const live = (d,fn) => { d.addEventListener('input',fn); fn(); };
const demos = {
  like(d){ d.innerHTML='<button class="like" aria-pressed="false" aria-label="Нравится">♥</button><p class="meta" style="text-align:center">нажми на сердце</p>';
    const b=d.querySelector('button'); b.onclick=()=>b.setAttribute('aria-pressed', b.classList.toggle('on')); },
  contrast(d){ d.innerHTML='<label>Текст <input type="color" value="#b98a95"> Фон <input type="color" value="#ffffff"></label><div class="stage" style="align-items:center;justify-content:center;font-size:1.3rem">Скидка 20% только сегодня</div><output class="meta"></output>';
    const [t,b]=d.querySelectorAll('input'), s=d.querySelector('.stage');
    const lum=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((a,v,i)=>a+v*[.2126,.7152,.0722][i],0);
    live(d,()=>{ s.style.color=t.value; s.style.background=b.value; const [x,y]=[lum(t.value),lum(b.value)].sort((p,q)=>q-p), k=(x+.05)/(y+.05);
      d.querySelector('output').textContent=`Контраст ${k.toFixed(2)}:1 — ${k>=4.5?'✓ подходит для любого текста':k>=3?'только для крупного текста':'✗ читается плохо'}`; }); },
  auto(d){ d.innerHTML='<label>Текст кнопки <input type="text" value="Купить" maxlength="40"></label>'+range('padding',4,40,16)+'<div class="stage" style="align-items:center;justify-content:center"><i></i></div>';
    const [t,r]=d.querySelectorAll('input'), b=d.querySelector('.stage i');
    live(d,()=>{ b.textContent=t.value; b.style.padding=`${r.value/2}px ${r.value}px`; d.querySelector('output').textContent=r.value+'px'; }); },
  box(d){ d.innerHTML=range('margin',0,40,16)+range('padding',0,40,20)+range('border',0,12,4)+'<div style="background:#ffe0c2;border-radius:8px;overflow:hidden"><div class="bx" style="border:solid var(--m2);background:#c9efdc"><div style="background:#1e1e1e;color:#fff;text-align:center;padding:6px">content</div></div></div><p class="meta">оранжевый — margin, розовый — border, зелёный — padding</p>';
    const r=d.querySelectorAll('input'), o=d.querySelectorAll('output'), b=d.querySelector('.bx');
    live(d,()=>{ b.style.margin=r[0].value+'px'; b.style.padding=r[1].value+'px'; b.style.borderWidth=r[2].value+'px'; r.forEach((x,i)=>o[i].textContent=x.value+'px'); }); },
  flex(d){ d.innerHTML=pick('flex-direction',['row','column'])+pick('justify-content',['flex-start','center','flex-end','space-between','space-evenly'])+pick('align-items',['stretch','flex-start','center','flex-end'])+'<div class="stage" style="min-height:220px"><i>1</i><i>2</i><i>3</i></div>';
    const s=d.querySelectorAll('select'), st=d.querySelector('.stage');
    live(d,()=>{ st.style.flexDirection=s[0].value; st.style.justifyContent=s[1].value; st.style.alignItems=s[2].value; }); },
  resp(d){ d.innerHTML=range('ширина',320,1440,390)+'<div class="stage" style="display:grid;margin-inline:auto"><i>1</i><i>2</i><i>3</i><i>4</i></div>';
    const r=d.querySelector('input'), s=d.querySelector('.stage');
    live(d,()=>{ const w=+r.value, n=w>=1200?4:w>=768?2:1; s.style.width=(w/1440*100)+'%'; s.style.minWidth='90px'; s.style.gridTemplateColumns=`repeat(${n},1fr)`; d.querySelector('output').textContent=`${w}px → колонок: ${n}`; }); },
  js(d){ d.innerHTML='<button class="go"><span>В корзину</span></button><p>Товаров в корзине: <b>0</b></p>'; let n=0;
    d.querySelector('button').onclick=()=>d.querySelector('b').textContent=++n; }
};

function route(){
  toc.hidden = true; tocBtn.setAttribute('aria-expanded','false');
  const m = location.hash.match(/^#l(\d+)$/), l = m && L.find(x => x.n === +m[1]);
  l ? lecture(l) : home();
  scrollTo(0,0);
}
tocBtn.onclick = () => { toc.hidden = !toc.hidden; tocBtn.setAttribute('aria-expanded', !toc.hidden); };
addEventListener('keydown', e => { if (e.key === 'Escape') toc.hidden = true; });
document.addEventListener('click', e => { if (!toc.hidden && !toc.contains(e.target) && e.target !== tocBtn) toc.hidden = true; });
addEventListener('pointermove', e => { const g = e.target.closest?.('.glass'); if (!g) return; const r = g.getBoundingClientRect(); g.style.setProperty('--x', e.clientX-r.left+'px'); g.style.setProperty('--y', e.clientY-r.top+'px'); });
addEventListener('hashchange', route);
progress(); route();
})();
