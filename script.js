(function(){
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  /* ===== idioma ===== */
  let lang = 'pt';
  const langBtn = document.getElementById('langBtn');
  function applyLang(){
    document.querySelectorAll('[data-pt]').forEach(el=>{
      const v = el.dataset[lang];
      if(v !== undefined){
        if(v.includes('<')) el.innerHTML = v; else el.textContent = v;
      }
    });
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    langBtn.textContent = lang === 'pt' ? 'EN' : 'PT';
    buildTicker();
  }
  langBtn.addEventListener('click', ()=>{ lang = lang === 'pt' ? 'en' : 'pt'; applyLang(); });

  /* ===== hero: letras que reagem ao mouse ===== */
  const heroName = document.getElementById('heroName');
  heroName.querySelectorAll('.ln').forEach(ln=>{
    const txt = ln.textContent;
    ln.textContent = '';
    [...txt].forEach(c=>{
      const s = document.createElement('span');
      s.className = 'ch';
      s.textContent = c;
      ln.appendChild(s);
    });
  });
  const chars = heroName.querySelectorAll('.ch');
  if(!reduced && !isTouch){
    document.addEventListener('mousemove', e=>{
      chars.forEach(ch=>{
        const r = ch.getBoundingClientRect();
        const cx = r.left + r.width/2, cy = r.top + r.height/2;
        const dx = e.clientX - cx, dy = e.clientY - cy;
        const d = Math.hypot(dx,dy);
        const R = 190;
        if(d < R){
          const f = (1 - d/R) * 28;
          ch.style.transform = `translate(${-dx/d*f}px, ${-dy/d*f}px) rotate(${(-dx/d*f)/3}deg)`;
        } else {
          ch.style.transform = '';
        }
      });
      /* spotlight */
      spot.style.left = e.clientX + 'px';
      spot.style.top  = e.clientY + 'px';
    });
  }
  const spot = document.getElementById('spot');
  if(isTouch) spot.style.display = 'none';

  /* ===== ticker ===== */
  const tickerData = {
    pt: ['Software de verdade','★','Pedidos online','★','Comanda digital','★','IA aplicada','★','React','★','Node.js','★','Impressão térmica','★','Engenharia de Software','★'],
    en: ['Real software','★','Online ordering','★','Digital order pad','★','Applied AI','★','React','★','Node.js','★','Thermal printing','★','Software Engineering','★']
  };
  function buildTicker(){
    const t = document.getElementById('tickerTrack');
    const items = tickerData[lang];
    const half = items.map(i=>`<span>${i}</span>`).join('');
    t.innerHTML = half + half; /* duplicado para loop contínuo */
  }
  buildTicker();

  /* ===== tilt 3D nos cards ===== */
  if(!reduced && !isTouch){
    document.querySelectorAll('.tilt').forEach(card=>{
      card.addEventListener('mousemove', e=>{
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left)/r.width - .5;
        const y = (e.clientY - r.top)/r.height - .5;
        card.style.transform = `translate(${x*-8}px, ${y*-8}px) rotate(${x*0.8}deg)`;
        card.style.boxShadow = `${9 + x*8}px ${9 + y*8}px 0 var(--ink)`;
      });
      card.addEventListener('mouseleave', ()=>{
        card.style.transform = '';
        card.style.boxShadow = '';
      });
    });
  }

  /* ===== reveal ao rolar ===== */
  const io = new IntersectionObserver(entries=>{
    entries.forEach(en=>{
      if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); }
    });
  },{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

  /* ===== formulário → WhatsApp ===== */
  document.getElementById('contactForm').addEventListener('submit', e=>{
    e.preventDefault();
    const nome = document.getElementById('fname').value.trim();
    const msg  = document.getElementById('fmsg').value.trim();
    const texto = lang === 'pt'
      ? `Olá Kléber! Meu nome é ${nome}. ${msg}`
      : `Hi Kléber! My name is ${nome}. ${msg}`;
    window.open('https://wa.me/5547996690933?text=' + encodeURIComponent(texto), '_blank');
  });
})();