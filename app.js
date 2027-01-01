/* PhysiKa – navigation et affichage */
(function(){
  const app = document.getElementById('app');
  const crumbs = document.getElementById('crumbs');
  const backBtn = document.getElementById('backBtn');

  /* ----- Thème ----- */
  const store = {
    get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } },
    set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
  };
  const savedTheme = store.get('theme');
  if(savedTheme) document.documentElement.dataset.theme = savedTheme;
  document.getElementById('themeBtn').onclick = () => {
    const cur = document.documentElement.dataset.theme ||
      (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next; store.set('theme', next);
  };
  document.getElementById('brandHome').onclick = () => go('#/');
  backBtn.onclick = () => history.length > 1 ? history.back() : go('#/');

  function go(h){ location.hash = h; }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const arrow = '<svg class="arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M9 5l7 7-7 7"/></svg>';

  /* ----- Aides données ----- */
  const level = id => LEVELS.find(l => l.id === id);
  function coursesOf(lv, fil){
    const out = {};
    for(const subj of ['physique','chimie']){
      let n = 0;
      out[subj] = lv.program[subj].map(d => ({domain:d.domain,
        items:d.items.filter(c => !c.sm || fil.sm).map(c => ({...c, num:++n, subject:subj}))
      })).filter(d => d.items.length);
    }
    return out;
  }
  function findCourse(lv, fil, cid){
    const all = coursesOf(lv, fil);
    for(const s of ['physique','chimie']) for(const d of all[s]) for(const c of d.items) if(c.id === cid) return c;
    return null;
  }
  const FULL = ['cours','resume','application','travail','entrainement'];
  const isFilled = (lid, fid, cid) => { const o = CONTENT[`${lid}/${fid}/${cid}`]; return !!o && (o.court ? ['cours','resume','application'] : FULL).every(k => Array.isArray(o[k]) && o[k].length); };
  // QCM : S_m, U_Rm… affichés avec un vrai indice
  if(typeof QCM !== 'undefined'){ const sb = x => { x = x.replace(/\{\{([^{}|]+)\|\|([^{}|]+)\}\}/g, '<span class="nuc"><span>$1</span><span>$2</span></span>');
    const fr = /\{\{((?:[^{}|]|\{[^{}]*\})+)\|((?:[^{}|]|\{[^{}]*\})+)\}\}/g;
    for(let i = 0; i < 3; i++) x = x.replace(fr, '<span class="fr"><span>$1</span><span>$2</span></span>');
    return x.replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>').replace(/_\{([^}]*)\}/g, '<sub>$1</sub>').replace(/([A-Za-zτλαβΔσρθεμωνφ])_([A-Za-z0-9éèÉℓ]+)/g, '$1<sub>$2</sub>'); };
    Object.values(QCM).forEach(l => (l || []).forEach(q => { q.q = sb(q.q); q.c = q.c.map(sb); q.e = sb(q.e || ''); })); }
  const contentOf = (lid, fid, cid) => { const k = `${lid}/${fid}/${cid}`, o = {...(CONTENT[k] || {})}; if(typeof QCM !== 'undefined' && QCM[k]) o.qcm = QCM[k]; return o; };
  function countOf(content, sec){
    const v = content[sec.id];
    if(sec.kind === 'qcm') return v && v.length ? v.length : 0;
    if(!v) return 0;
    return Array.isArray(v) ? v.length : 1;
  }

  function setCrumbs(list){
    crumbs.innerHTML = list.map((c,i) => i < list.length-1
      ? `<a href="${c[1]}">${esc(c[0])}</a><span class="sep">›</span>` : `<span>${esc(c[0])}</span>`).join('');
    crumbs.hidden = list.length <= 1;
  }
  function emptyState(msg){
    return `<div class="empty fade">${ART.livre}<b>Bientôt disponible</b>${esc(msg || 'Ce contenu sera ajouté prochainement par Prof. Kamal.')}</div>`;
  }
  const pdfOf = v => !v ? null : (typeof v === 'string' && /\.pdf$/i.test(v)) ? v : v.pdf || null;
  function renderBody(v){
    if(!v) return emptyState();
    const pdf = pdfOf(v);
    if(pdf) return `<div class="pdfview" data-pdf="${esc(pdf)}">
      <div class="pdf-tools"><button class="btn alt" data-zoom="-1" aria-label="Réduire">−</button>
      <span class="pdf-info">Chargement…</span><button class="btn alt" data-zoom="1" aria-label="Agrandir">+</button></div>
      <div class="pdf-pages"></div>
      <div class="pdf-actions">
        <button class="btn alt" data-act="open"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg> Ouvrir dans une autre application</button>
        <button class="btn green" data-act="save"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 11l5 5 5-5M5 20h14"/></svg> Télécharger le PDF</button>
      </div>
      <button class="fs-btn" aria-label="Plein écran" title="Plein écran"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path class="i-on" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/><path class="i-off" d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg></button></div>`;
    if(typeof v === 'string') return v;
    return v.html || emptyState();
  }

  /* ----- Lecteur PDF intégré (lecture, ouverture ailleurs, téléchargement) ----- */
  let pdfLib = null;
  function loadPdfLib(){
    if(pdfLib) return pdfLib;
    pdfLib = new Promise((ok, ko) => {
      const s = document.createElement('script'); s.src = 'lib/pdf.min.js';
      s.onload = () => { window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'lib/pdf.worker.min.js'; ok(window.pdfjsLib); };
      s.onerror = ko; document.head.appendChild(s);
    });
    return pdfLib;
  }
  async function mountPdf(){
    const box = app.querySelector('.pdfview'); if(!box) return;
    const pages = box.querySelector('.pdf-pages'), info = box.querySelector('.pdf-info');
    const ZOOMS = [1, 1.2, 1.4, 1.6, 1.8, 2];   // 100 % → 200 %, par pas de 20
    let zi = 0, zoom = 1, doc;
    const file = box.dataset.pdf;
    const niceName = () => {
      const h = document.querySelector('.doc h1'), sub = document.querySelector('.doc-sub');
      const t = ((h ? h.textContent : 'Document') + ' - ' + (sub ? sub.textContent.split('·')[0] : ''))
        .normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/°/g,'').replace(/[^A-Za-z0-9 .\-]+/g,' ').replace(/\s+/g,' ').trim();
      return 'PhysiKa - ' + t + '.pdf';
    };
    box.querySelectorAll('[data-act]').forEach(b => b.onclick = () => {
      const name = niceName(), N = window.PhysiKaNative;
      try{
        if(b.dataset.act === 'open'){
          if(N && N.openPdf) N.openPdf(file, name);
          else window.open(file, '_blank');
        } else {
          if(N && N.savePdf) N.savePdf(file, name);
          else { const l = document.createElement('a'); l.href = file; l.download = name; document.body.appendChild(l); l.click(); l.remove(); }
        }
      }catch(e){}
    });
    try{
      const lib = await loadPdfLib();
      doc = await lib.getDocument({url: box.dataset.pdf}).promise;
    }catch(e){ info.textContent = 'Document introuvable'; return; }
    async function draw(){
      const token = {}; box._t = token; pages.innerHTML = '';
      info.textContent = `${doc.numPages} page${doc.numPages>1?'s':''} · ${Math.round(zoom*100)} %`;
      const width = pages.clientWidth * zoom, dpr = Math.min(window.devicePixelRatio || 1, 3);
      for(let i = 1; i <= doc.numPages; i++){
        if(box._t !== token) return;
        const page = await doc.getPage(i);
        const vp = page.getViewport({scale: width / page.getViewport({scale:1}).width});
        const c = document.createElement('canvas');
        c.width = Math.floor(vp.width * dpr); c.height = Math.floor(vp.height * dpr);
        c.style.width = vp.width + 'px'; c.style.height = vp.height + 'px';
        pages.appendChild(c);
        await page.render({canvasContext: c.getContext('2d'), viewport: vp, transform: dpr !== 1 ? [dpr,0,0,dpr,0,0] : null}).promise;
      }
    }
    box.querySelectorAll('[data-zoom]').forEach(b => b.onclick = () => {
      zi = Math.min(ZOOMS.length - 1, Math.max(0, zi + (+b.dataset.zoom))); zoom = ZOOMS[zi]; draw();
    });
    /* Plein écran : le document occupe tout l'écran */
    const setFs = on => {
      box.classList.toggle('fs', on); document.body.classList.toggle('reading', on);
      try{ window.PhysiKaNative && PhysiKaNative.fullscreen(on); }catch(e){}
      try{
        if(on && !window.PhysiKaNative && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(()=>{});
        if(!on && document.fullscreenElement) document.exitFullscreen().catch(()=>{});
      }catch(e){}
      requestAnimationFrame(draw);
    };
    box.querySelector('.fs-btn').onclick = () => {
      if(box.classList.contains('fs')) history.back();
      else { history.pushState({fs:1}, ''); setFs(true); }
    };
    box._exitFs = () => { if(box.classList.contains('fs')) setFs(false); };
    draw();
  }
  window.addEventListener('popstate', () => { const b = app.querySelector('.pdfview'); if(b && b._exitFs) b._exitFs(); });
  document.addEventListener('fullscreenchange', () => {
    const b = app.querySelector('.pdfview.fs');
    if(b && !document.fullscreenElement && !window.PhysiKaNative) history.back();
  });


  /* ----- QCM en mode jeu ----- */
  const shuffle = arr => { const a = arr.slice(); for(let i = a.length-1; i > 0; i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };
  function mention(s, n){
    const r = s / n;
    return r === 1 ? ['Parfait !','🏆'] : r >= .8 ? ['Excellent','🌟'] : r >= .6 ? ['Bien','👍'] : r >= .5 ? ['Passable','🙂'] : ['À revoir','📚'];
  }
  function startQcm(root, bank, key){
    let qs, ans, k;
    const best = () => +(store.get(key) || 0);
    function intro(){
      const b = best();
      root.innerHTML = `<div class="qz qz-intro fade">
        <div class="qz-badge">🎯</div><h2>Teste tes connaissances</h2>
        <p>${bank.length} questions · 3 propositions chacune.<br>Choisis une réponse puis glisse ou touche <b>Suivant</b>.<br>Ton score et la correction s'affichent à la fin.</p>
        ${b ? `<div class="qz-best">Meilleur score : <b>${b}/${bank.length}</b></div>` : ''}
        <button class="btn qz-go">Commencer</button></div>`;
      root.querySelector('.qz-go').onclick = play;
    }
    function play(){
      qs = shuffle(bank).map(q => { const idx = q.c.map((_, i) => i), order = q.vf ? idx : shuffle(idx); return {...q, c: order.map(i => q.c[i]), r: order.indexOf(q.r)}; });
      ans = new Array(qs.length).fill(-1); k = 0; show(1);
    }
    function show(dir){
      const q = qs[k], last = k === qs.length - 1;
      root.innerHTML = `<div class="qz">
        <div class="qz-top"><span>Question <b>${k+1}</b>/${qs.length}</span><span class="qz-type">${q.vf ? 'Vrai ou faux' : 'Coche la bonne réponse'}</span></div>
        <div class="qz-bar"><i style="width:${(k)/qs.length*100}%"></i></div>
        <div class="qz-card ${dir>0?'in-r':'in-l'}">
          <div class="qz-q">${q.q}</div>
          <div class="qz-c">${q.c.map((t,i) => `<button class="qz-opt ${ans[k]===i?'on':''}" data-i="${i}"><span class="l">${'ABC'[i]}</span><span>${t}</span></button>`).join('')}</div>
        </div>
        <div class="qz-nav"><button class="btn alt qz-prev" ${k?'':'disabled'}>‹ Précédent</button>
          <button class="btn qz-next" ${ans[k]<0?'disabled':''}>${last ? 'Terminer ✓' : 'Suivant ›'}</button></div>
        <div class="qz-hint">Astuce : glisse vers la gauche pour passer à la question suivante</div></div>`;
      root.querySelectorAll('.qz-opt').forEach(b => b.onclick = () => {
        ans[k] = +b.dataset.i;
        root.querySelectorAll('.qz-opt').forEach(o => o.classList.toggle('on', o === b));
        root.querySelector('.qz-next').disabled = false;
        if(navigator.vibrate) try{ navigator.vibrate(15); }catch(e){}
      });
      root.querySelector('.qz-prev').onclick = prev;
      root.querySelector('.qz-next').onclick = next;
      const card = root.querySelector('.qz-card'); let x0 = null, y0 = 0;
      card.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, {passive:true});
      card.addEventListener('touchend', e => {
        if(x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
        if(Math.abs(dx) < 60 || Math.abs(dy) > Math.abs(dx)) return;
        dx < 0 ? next() : prev();
      });
    }
    function next(){ if(ans[k] < 0) return; if(k < qs.length-1){ k++; show(1); } else score(); window.scrollTo(0, root.offsetTop - 80); }
    function prev(){ if(k > 0){ k--; show(-1); } }
    function score(){
      const s = ans.reduce((a,v,i) => a + (v === qs[i].r ? 1 : 0), 0), n = qs.length, [m, ico] = mention(s, n);
      if(s > best()) store.set(key, s);
      const pct = Math.round(s / n * 100);
      root.innerHTML = `<div class="qz qz-score fade">
        <div class="qz-ring" style="--p:${pct}"><div><b>${s}</b><span>/${n}</span></div></div>
        <h2>${ico} ${m}</h2>
        <p>${s} bonne${s>1?'s':''} réponse${s>1?'s':''} · ${n-s} erreur${n-s>1?'s':''}</p>
        <div class="qz-nav"><button class="btn green qz-rev">Voir la correction</button><button class="btn alt qz-again">Rejouer</button></div></div>`;
      root.querySelector('.qz-rev').onclick = review;
      root.querySelector('.qz-again').onclick = play;
    }
    function review(){
      const s = ans.reduce((a,v,i) => a + (v === qs[i].r ? 1 : 0), 0);
      root.innerHTML = `<div class="qz-rev-head"><h2>Fiche de correction</h2><span class="qz-pill">${s}/${qs.length}</span></div>` +
        qs.map((q,i) => { const ok = ans[i] === q.r; return `<div class="qz-item ${ok?'ok':'ko'} fade">
          <div class="qz-item-h"><span class="qz-mark">${ok?'✓':'✗'}</span>Question ${i+1}</div>
          <div class="qz-q">${q.q}</div>
          ${q.c.map((t,j) => `<div class="qz-line ${j===q.r?'good':''} ${j===ans[i]&&!ok?'bad':''}"><span class="l">${'ABC'[j]}</span>${t}${j===q.r?' <b>✓</b>':''}${j===ans[i]&&!ok?' <b>✗ ta réponse</b>':''}</div>`).join('')}
          ${q.e ? `<div class="qz-exp">💡 ${q.e}</div>` : ''}</div>`; }).join('') +
        `<div class="qz-nav" style="margin-top:16px"><button class="btn qz-again">Rejouer</button></div>`;
      root.querySelector('.qz-again').onclick = play;
      window.scrollTo(0, 0);
    }
    intro();
  }

  /* ===== Outils pour comprendre et réviser (rien n'est enregistré ni envoyé) ===== */
  const getX = (o, k) => { try{ return o && o[k]; }catch(e){ return undefined; } };
  const FL = k => typeof FLASH !== 'undefined' ? getX(FLASH, k) : undefined;
  const MT = k => typeof METHODES !== 'undefined' ? getX(METHODES, k) : undefined;
  const AD = k => typeof AIDES !== 'undefined' ? getX(AIDES, k) : undefined;
  const ES = k => typeof ESSENTIEL !== 'undefined' ? getX(ESSENTIEL, k) : undefined;
  const SM = k => typeof SIMS !== 'undefined' ? getX(SIMS, k) : undefined;
  /* mini-notation -> HTML : {{a|b}} fraction empilée, x^{n} exposant, u_C indice */
  function fmt(s){
    let h = esc(s);
    const part = '((?:[^{}|]|\\{[^{}]*\\})+)';
    const fr = new RegExp('\\{\\{' + part + '\\|' + part + '\\}\\}', 'g');
    h = h.replace(/\{\{([^{}|]+)\|\|([^{}|]+)\}\}/g, '<span class="nuc"><span>$1</span><span>$2</span></span>'); // {{A||Z}}X : symbole d'un noyau
    for(let i = 0; i < 3; i++) h = h.replace(fr, (m, a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`);
    h = h.replace(/\^\{([^}]*)\}/g, '<sup>$1</sup>').replace(/_\{([^}]*)\}/g, '<sub>$1</sub>')
         .replace(/([A-Za-zτλαβΔσρθεμωνφΛ])_([A-Za-z0-9éèÉℓ]+)/g, '$1<sub>$2</sub>');
    return h;
  }
  const TOOLS = [
    {id:'revision', title:'Révision express', sub:"10 minutes : l'essentiel, 5 cartes, 5 questions", color:'#0ea5e9', has:k => FL(k) && ES(k),
     ico:'<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>'},
    {id:'flash', title:'Flashcards', sub:'Retourne la carte, vérifie ta mémoire', color:'#d946ef', has:k => FL(k),
     ico:'<svg viewBox="0 0 24 24"><rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 2h12a2 2 0 0 1 2 2v12"/></svg>'},
    {id:'sim', title:'Simulation', sub:'Change R, C et E et observe la courbe', subOf:k => ({fcs:"Règle le courant, la concentration et le rendement : dépôt, gaz, épaisseur et pH, avant et après l’épuisement des ions", pls:"Choisis les métaux, les concentrations et les volumes : pôles, date d’arrêt et pile de concentration", evs:"Trois réactions, un ajout ou une dilution à 30 min : observe log Qr revenir vers log K", frc:"Choisis une électrolyse : règle I et Δt, puis lis la masse et les volumes de gaz", pil:"Choisis deux métaux : trouve les pôles, regarde les électrons et use la pile", evo:"Choisis K et le mélange de départ : observe Qr qui se rapproche toujours de K", newt:'Change la pente, la masse, la force et le frottement : observe les forces, l’accélération et la courbe de vitesse', electron:'Lame et dépôt, demi-équations à équilibrer, permanganate et ions fer', proton:'Cède ou capte H⁺, choisis deux couples, mélange un acide et une base', dissol:'Dissous, dilue, mélange : regarde les ions, la lampe et les concentrations', etat:'Seringue, récipient rigide, gaz parfait : change V, T et n et observe la pression', accel:'Accélère un électron, lis le potentiel, freine un proton : suis le travail et les énergies', champe:'Force de Coulomb, champ de deux charges, pendule, goutte : change les charges et observe les vecteurs', laplace:'Rails, tige suspendue, angle, moteur : règle le courant et le champ, observe la force', courant:'Fil, deux fils, solénoïde, bobine et boussole : change le courant et observe le champ', aimant:'Deux aimants, boussole, champ terrestre : change les champs et observe le résultat', deu:'Pars des réactifs ou des produits : observe les vitesses v₁ et v₂ et le taux d’avancement final', cin:'Choisis la grandeur mesurée et la température : observe la courbe, la tangente et t½', cond:'Change la solution, C et la cellule ; observe σ et G', epp:'Chute, plan incliné, pendule : suis les énergies cinétique, potentielle et mécanique', pouillet:'Générateur, moteur, association : suis l’intensité, la puissance et le rendement', joule:'Loi de Joule, maison, ligne électrique : observe la puissance et l’énergie', trav:'Change la force, l’angle ou la pente : observe les travaux et la puissance', rot:'Fais tourner le disque : observe θ, ω et la vitesse v = r·ω', ab:'Choisis un couple et C : observe pH, τ et le diagramme de distribution', rl:'Change R, L, r et E : observe i(t), la tension de la bobine et τ', am:'Change U₀, S_m, les fréquences et τ : observe la tension modulée, le trapèze et la détection', rlc:'Change R, L, C et k : observe les régimes, la tension et les énergies', rlcf:'Change la fréquence du GBF : observe la résonance, la phase et la bande passante', dec:'Choisis le nucléide et la durée : observe N(t), l\'activité, τ et la demi-vie', lum:'Change λ, a et D : observe la diffraction, puis le prisme', per:'Change N, v et la position de M : observe λ, la phase, puis la diffraction', onde:'Change la tension, la masse de la corde et la position de M : observe la corde, v et le retard τ', nuc:'Énergie de liaison d\'un noyau ou bilan d\'une réaction : observe Δm, énergie de liaison et ΔE', eqx:'Choisis K et les concentrations : observe Q_r, le sens d\'évolution, x_f et τ', suivi:'Change les quantités initiales : observe x_max, le réactif limitant et les courbes n = f(x)', ec:'Change F, f, α, m et d : compare les travaux, ΔEc et la vitesse finale', dosage:'Choisis le dosage, C, V et l\'indicateur : observe la courbe pH = f(V) et la composition', gaz:'Choisis la transformation (isotherme, isobare, isochore, adiabatique) : observe le diagramme de Clapeyron, W, Q et ΔU', calo:'Mélange dans un calorimètre ou chauffage de la glace : observe la température finale, les chaleurs et les paliers'})[SM(k)] || 'Change R, C et E et observe la courbe', color:'#14b8a6', has:k => SM(k),
     ico:'<svg viewBox="0 0 24 24"><path d="M3 20h18M4 18c3-12 6-12 8-6s5 6 8-6"/></svg>'},
    {id:'methodes', title:'Fiches méthode', sub:'Comment résoudre chaque type de question', color:'#f97316', has:k => MT(k),
     ico:'<svg viewBox="0 0 24 24"><path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/></svg>'}
  ];
  const toolsOf = k => TOOLS.filter(t => t.has(k));
  let examTimer = null;
  function stopExam(){ if(examTimer){ clearInterval(examTimer.id); examTimer = null; } const b = document.getElementById('examBar'); if(b) b.remove(); document.body.classList.remove('exam-on'); }

  function pageTool(lid, fid, cid, tid){
    const lv = level(lid), fil = lv && lv.filieres.find(f => f.id === fid), c = fil && findCourse(lv, fil, cid);
    const k = `${lid}/${fid}/${cid}`, t = TOOLS.find(x => x.id === tid);
    if(!c || !t || !t.has(k)) return go('#/');
    const base = `#/l/${lid}/${fid}/c/${cid}`;
    setCrumbs([['Accueil','#/'],[fil.tag,`#/l/${lid}/${fid}`],[`Leçon ${c.num}`,base],[t.title,'']]);
    app.innerHTML = courseHead(lv, fil, c) + `<h2 class="sec"><span class="dot" style="background:${t.color}"></span>${esc(t.title)}</h2><div id="tool"></div>`;
    const root = app.querySelector('#tool');
    if(tid === 'flash') flashDeck(root, FL(k));
    else if(tid === 'revision') revision(root, k, base);
    else if(tid === 'methodes') methodes(root, MT(k));
    else if(tid === 'sim') ({cond:simCond, epp:simEpp, rot:simRot, ab:simAB, dec:simDec, nuc:simNuc, onde:simOnde, per:simPer, lum:simLum, eqx:simEq, fcs:simFcs, pls:simPls, evs:simEvs, frc:simElyse, pil:simPile, evo:simEvo, newt:simNewt, deu:simDeux, cin:simCin, rl:simRL, rlc:simRLC, rlcf:simRLCF, am:simAM, suivi:simSuivi, ec:simEc, dosage:simDosage, gaz:simGaz, calo:simCalo, trav:simTrav, joule:simJoule, pouillet:simPouillet, aimant:simAimant, courant:simCourant, laplace:simLaplace, champe:simChampE, accel:simAccel, etat:simEtat, dissol:simDissol, proton:simProton, electron:simElectron}[SM(k)] || simRC)(root);
  }

  /* ----- Flashcards ----- */
  function flashDeck(root, cards, done){
    let queue, known, flipped;
    function start(){ queue = shuffle(cards.map((_, i) => i)); known = 0; show(); }
    function show(){
      if(!queue.length){
        root.innerHTML = `<div class="qz qz-score fade"><div class="qz-badge">🎉</div><h2>Bravo !</h2><p>Tu as revu les ${cards.length} cartes.</p>
          <div class="qz-nav">${done ? '<button class="btn fc-next">Continuer ›</button>' : ''}<button class="btn alt fc-again">Recommencer</button></div></div>`;
        root.querySelector('.fc-again').onclick = start;
        if(done) root.querySelector('.fc-next').onclick = done;
        return;
      }
      const cd = cards[queue[0]]; flipped = false;
      root.innerHTML = `<div class="fc-wrap">
        <div class="qz-top"><span>Cartes maîtrisées : <b>${known}</b>/${cards.length}</span><span class="qz-type">Touche la carte</span></div>
        <div class="qz-bar"><i style="width:${known/cards.length*100}%"></i></div>
        <div class="fc" tabindex="0"><div class="fc-in">
          <div class="fc-face fc-front"><span class="fc-tag">Question</span><div>${fmt(cd.r)}</div><span class="fc-tip">Touche pour voir la réponse</span></div>
          <div class="fc-face fc-back"><span class="fc-tag">Réponse</span><div>${fmt(cd.v)}</div></div></div></div>
        <div class="qz-nav fc-btns" hidden><button class="btn alt fc-ko">↻ À revoir</button><button class="btn green fc-ok">✓ Je savais</button></div></div>`;
      const fc = root.querySelector('.fc');
      fc.onclick = () => { flipped = !flipped; fc.classList.toggle('on', flipped); root.querySelector('.fc-btns').hidden = false; };
      root.querySelector('.fc-ok').onclick = () => { queue.shift(); known++; show(); };
      root.querySelector('.fc-ko').onclick = () => { queue.push(queue.shift()); show(); };
    }
    start();
  }

  /* ----- Révision express : essentiel -> 5 cartes -> 5 questions ----- */
  function revision(root, k, base){
    const steps = ["L'essentiel", '5 cartes', '5 questions'];
    const head = i => `<div class="rx-steps">${steps.map((s, j) => `<span class="${j < i ? 'ok' : j === i ? 'on' : ''}">${j < i ? '✓' : j+1}. ${s}</span>`).join('')}</div>`;
    function step1(){
      root.innerHTML = head(0) + `<div class="rx-card fade"><p class="rx-lead">Lis calmement ces 6 points (2 minutes).</p>
        <ol class="rx-list">${ES(k).map(x => `<li>${fmt(x)}</li>`).join('')}</ol>
        <div class="qz-nav"><button class="btn alt" data-go="${base}/s/resume">Ouvrir le résumé</button><button class="btn rx-go">J'ai lu ›</button></div></div>`;
      root.querySelector('.rx-go').onclick = step2;
    }
    function step2(){
      const box = document.createElement('div');
      root.innerHTML = head(1); root.appendChild(box);
      flashDeck(box, shuffle(FL(k)).slice(0, 5), step3);
      window.scrollTo(0, 0);
    }
    function step3(){
      const bank = (typeof QCM !== 'undefined' && QCM[k]) || [];
      if(!bank.length) return end(0, 0);
      const qs = shuffle(bank).slice(0, 5).map(q => { const idx = q.c.map((_, i) => i), order = q.vf ? idx : shuffle(idx); return {...q, c: order.map(i => q.c[i]), r: order.indexOf(q.r)}; });
      let i = 0, s = 0;
      function q1(){
        const q = qs[i];
        root.innerHTML = head(2) + `<div class="qz"><div class="qz-top"><span>Question <b>${i+1}</b>/${qs.length}</span></div>
          <div class="qz-card in-r"><div class="qz-q">${q.q}</div>
          <div class="qz-c">${q.c.map((t, j) => `<button class="qz-opt" data-i="${j}"><span class="l">${'ABC'[j]}</span><span>${t}</span></button>`).join('')}</div>
          <div class="rx-fb"></div></div></div>`;
        root.querySelectorAll('.qz-opt').forEach(b => b.onclick = () => {
          const a = +b.dataset.i, ok = a === q.r; if(ok) s++;
          root.querySelectorAll('.qz-opt').forEach((o, j) => { o.disabled = true; o.classList.toggle('good', j === q.r); o.classList.toggle('bad', j === a && !ok); });
          root.querySelector('.rx-fb').innerHTML = `<div class="qz-exp">${ok ? '✓ Juste. ' : '✗ La bonne réponse est ' + 'ABC'[q.r] + '. '}${q.e || ''}</div>
            <div class="qz-nav"><button class="btn rx-n">${i < qs.length-1 ? 'Suivante ›' : 'Terminer ✓'}</button></div>`;
          root.querySelector('.rx-n').onclick = () => { i++; i < qs.length ? q1() : end(s, qs.length); };
        });
      }
      q1();
    }
    function end(s, n){
      root.innerHTML = head(3) + `<div class="qz qz-score fade"><div class="qz-badge">${!n || s/n >= .8 ? '🌟' : s/n >= .6 ? '👍' : '📚'}</div>
        <h2>Révision terminée</h2><p>${n ? `${s}/${n} bonnes réponses. ` : ''}${n && s < n ? 'Relis la fiche méthode des questions ratées, puis recommence demain.' : 'Très bien ! Passe à une série pour t\'entraîner.'}</p>
        <div class="qz-nav"><button class="btn alt rx-again">Refaire</button><button class="btn" data-go="${base}/x/methodes">Fiches méthode</button></div></div>`;
      root.querySelector('.rx-again').onclick = step1;
      window.scrollTo(0, 0);
    }
    step1();
  }

  /* ----- Fiches méthode ----- */
  function methodes(root, list, open){
    root.innerHTML = `<p class="rx-lead">Pour chaque type de question : quand l'utiliser, les étapes, un exemple et le piège à éviter.</p>` +
      list.map(m => `<details class="mt fade" id="m-${m.id}" ${open === m.id ? 'open' : ''}><summary><span>${fmt(m.titre)}</span></summary>
        <div class="mt-b"><div class="mt-q"><b>Quand ?</b> ${fmt(m.quand)}</div>
        <ol>${m.etapes.map(e => `<li>${fmt(e)}</li>`).join('')}</ol>
        <div class="mt-ex"><b>Exemple :</b> ${fmt(m.exemple)}</div>
        <div class="mt-p"><b>⚠ Piège :</b> ${fmt(m.piege)}</div>
        ${m.ex ? `<div class="mt-s"><b>S'entraîner :</b> ${esc(m.ex)}</div>` : ''}</div></details>`).join('');
    if(open){ const d = root.querySelector('#m-' + open); if(d) setTimeout(() => d.scrollIntoView({block:'start'}), 50); }
  }

  /* ----- Simulation du dipôle RC ----- */
  function simRC(root){
    const RS = [], CS = [1,2.2,4.7,10,22,47,100,220,470,1000].map(v => v*1e-6);
    for(const d of [100,1000,10000]) for(const m of [1,1.5,2.2,3.3,4.7,6.8]) RS.push(m*d);
    RS.push(100000);
    const near = (L, v) => L.findIndex(x => Math.abs(x - v) < v*1e-6);
    const st = {mode:'charge', r:near(RS, 1000), c:near(CS, 10e-6), E:6, T:0, t:0, tan:true, ref:null};
    const R = () => RS[st.r], C = () => CS[st.c], tau = () => R()*C();
    const nice = x => { const p = Math.pow(10, Math.floor(Math.log10(x))), m = x/p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; };
    const si = (v, u) => { const a = Math.abs(v); if(a === 0) return '0 ' + u;
      const P = [[1e6,'M'],[1e3,'k'],[1,''],[1e-3,'m'],[1e-6,'µ'],[1e-9,'n']]; let [f, p] = P.find(x => a >= x[0]*0.9995) || P[P.length-1];
      const n = v/f, s = Math.abs(n) >= 100 ? n.toFixed(0) : Math.abs(n) >= 10 ? n.toFixed(1) : n.toFixed(2);
      return s.replace('.', ',') + ' ' + p + u; };
    st.T = nice(6*tau());
    const uc = (t, E = st.E, ta = tau()) => st.mode === 'charge' ? E*(1 - Math.exp(-t/ta)) : E*Math.exp(-t/ta);
    const ii = (t, E = st.E, r = R(), ta = tau()) => (st.mode === 'charge' ? 1 : -1) * E/r*Math.exp(-t/ta);
    const DEF = [
      {q:'Règle R et C pour obtenir τ = 10 ms.', ok:() => Math.abs(tau() - 0.010) < 0.0005},
      {q:'Mode charge : place le curseur à la date où u_C = 0,63·E.', ok:() => st.mode === 'charge' && Math.abs(st.t - tau()) <= 0.03*tau()},
      {q:"Obtiens une énergie finale E_e = 5,0 mJ (mode charge).", ok:() => st.mode === 'charge' && Math.abs(0.5*C()*st.E*st.E - 5e-3) < 2.5e-4},
      {q:'Mode décharge : place le curseur là où il reste 37 % de E.', ok:() => st.mode === 'decharge' && Math.abs(st.t - tau()) <= 0.03*tau()}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="seg sim-mode"><button data-m="charge" class="on">Charge</button><button data-m="decharge">Décharge</button></div>
      <div class="sim-ctl">
        <label>R = <b id="vR"></b><input type="range" id="sR" min="0" max="${RS.length-1}" step="1" value="${st.r}"></label>
        <label>C = <b id="vC"></b><input type="range" id="sC" min="0" max="${CS.length-1}" step="1" value="${st.c}"></label>
        <label>E = <b id="vE"></b><input type="range" id="sE" min="1" max="12" step="0.5" value="${st.E}"></label>
      </div>
      <div class="sim-out"><div>τ = RC<br><b id="oT"></b></div><div>I<sub>0</sub> = E/R<br><b id="oI"></b></div><div>E<sub>e</sub> finale<br><b id="oE"></b></div></div>
      <div class="sim-g"><div class="sim-gt">u<sub>C</sub>(t) <span class="lg-r">— référence</span></div><svg id="gU" viewBox="0 0 600 250"></svg></div>
      <div class="sim-g"><div class="sim-gt">i(t)</div><svg id="gI" viewBox="0 0 600 190"></svg></div>
      <label class="sim-cur">Curseur : t = <b id="vt"></b><input type="range" id="st" min="0" max="1000" step="1" value="0"></label>
      <div class="sim-read" id="rd"></div>
      <div class="sim-btns"><button class="btn alt" id="bFit">Ajuster l'échelle</button><button class="btn alt" id="bRef">Garder comme référence</button><button class="btn alt" id="bTan">Tangente : oui</button></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Observe : R ou C plus grand → charge plus lente (τ augmente) ; E plus grand → même τ mais tension finale et énergie plus grandes.</p></div>`;
    const $ = id => root.querySelector('#' + id);
    function plot(svg, H, ymin, ymax, fn, refFn, ylab, marks){
      const W = 600, L = 46, B = H - 26, Tp = 10, Rr = 590, sx = t => L + t/st.T*(Rr - L), sy = y => B - (y - ymin)/(ymax - ymin)*(B - Tp);
      let g = '';
      for(let i = 0; i <= 10; i++){ const x = L + i*(Rr-L)/10; g += `<line x1="${x}" y1="${Tp}" x2="${x}" y2="${B}" class="gl${i%5?'':' gm'}"/>`; }
      for(let i = 0; i <= 8; i++){ const y = Tp + i*(B-Tp)/8; g += `<line x1="${L}" y1="${y}" x2="${Rr}" y2="${y}" class="gl${i%4?'':' gm'}"/>`; }
      if(ymin < 0) g += `<line x1="${L}" y1="${sy(0)}" x2="${Rr}" y2="${sy(0)}" class="ax"/>`;
      g += `<line x1="${L}" y1="${B}" x2="${Rr}" y2="${B}" class="ax"/><line x1="${L}" y1="${Tp}" x2="${L}" y2="${B}" class="ax"/>`;
      for(let i = 0; i <= 10; i += 2) g += `<text x="${L + i*(Rr-L)/10}" y="${H-8}" class="tk" text-anchor="${i === 10 ? 'end' : i ? 'middle' : 'start'}">${si(st.T*i/10, 's').replace(' ', ' ')}</text>`;
      g += `<text x="${L-6}" y="${sy(ymax)+4}" class="tk" text-anchor="end">${si(ymax, ylab)}</text><text x="${L-6}" y="${sy(ymin)+4}" class="tk" text-anchor="end">${si(ymin, ylab)}</text>`;
      const path = f => { let d = ''; for(let k = 0; k <= 300; k++){ const t = st.T*k/300, y = Math.max(ymin, Math.min(ymax, f(t))); d += (k ? 'L' : 'M') + sx(t).toFixed(1) + ' ' + sy(y).toFixed(1); } return d; };
      if(refFn) g += `<path d="${path(refFn)}" class="cv-ref"/>`;
      g += marks(sx, sy, L, Rr, Tp, B);
      g += `<path d="${path(fn)}" class="cv"/>`;
      const xc = sx(st.t); g += `<line x1="${xc}" y1="${Tp}" x2="${xc}" y2="${B}" class="cur"/><circle cx="${xc}" cy="${sy(Math.max(ymin, Math.min(ymax, fn(st.t))))}" r="5" class="dot"/>`;
      svg.innerHTML = g;
    }
    function draw(){
      const E = st.E, ta = tau(), I0 = E/R();
      $('vR').textContent = si(R(), 'Ω'); $('vC').textContent = si(C(), 'F'); $('vE').textContent = String(E).replace('.', ',') + ' V';
      $('oT').textContent = si(ta, 's'); $('oI').textContent = si(I0, 'A'); $('oE').textContent = si(0.5*C()*E*E, 'J');
      $('vt').textContent = si(st.t, 's');
      const ref = st.ref, refU = ref && ref.mode === st.mode ? (t => uc(t, ref.E, ref.tau)) : null, refI = ref && ref.mode === st.mode ? (t => ii(t, ref.E, ref.R, ref.tau)) : null;
      root.querySelector('.lg-r').style.visibility = refU ? 'visible' : 'hidden';
      plot($('gU'), 250, 0, 12, t => uc(t), refU, 'V', (sx, sy, L, Rr, Tp, B) => {
        let m = ''; const lvl = st.mode === 'charge' ? 0.63*E : 0.37*E;
        if(ta <= st.T){
          m += `<line x1="${L}" y1="${sy(lvl)}" x2="${sx(ta)}" y2="${sy(lvl)}" class="mk"/><line x1="${sx(ta)}" y1="${sy(lvl)}" x2="${sx(ta)}" y2="${B}" class="mk"/>`;
          m += `<text x="${sx(ta)+4}" y="${B-6}" class="mkt">τ</text><text x="${L+4}" y="${sy(lvl)-4}" class="mkt">${st.mode === 'charge' ? '63 %' : '37 %'}</text>`;
        }
        m += `<line x1="${L}" y1="${sy(E)}" x2="${Rr}" y2="${sy(E)}" class="mk2"/><text x="${Rr-4}" y="${sy(E)-4}" class="mkt" text-anchor="end">E</text>`;
        if(st.tan){ const y0 = st.mode === 'charge' ? 0 : E, y1 = st.mode === 'charge' ? E : 0, tt = Math.min(ta, st.T), yy = y0 + (y1 - y0)*tt/ta;
          m += `<line x1="${sx(0)}" y1="${sy(y0)}" x2="${sx(tt)}" y2="${sy(yy)}" class="tan"/>`; }
        return m;
      });
      const imax = Math.max(I0, ref ? ref.E/ref.R : 0) * 1.1;
      plot($('gI'), 190, st.mode === 'charge' ? 0 : -imax, st.mode === 'charge' ? imax : 0, t => ii(t), refI, 'A', () => '');
      const u = uc(st.t), i = ii(st.t);
      $('rd').innerHTML = `<span>u<sub>C</sub> = <b>${si(u, 'V')}</b></span><span>u<sub>R</sub> = <b>${si(R()*i, 'V')}</b></span><span>i = <b>${si(i, 'A')}</b></span><span>E<sub>e</sub> = <b>${si(0.5*C()*u*u, 'J')}</b></span><span>t/τ = <b>${(st.t/ta).toFixed(2).replace('.', ',')}</b></span>`;
      DEF.forEach((d, k) => root.querySelector('#d' + k).classList.toggle('ok', d.ok()));
    }
    const setT = () => { st.t = +$('st').value/1000*st.T; };
    $('sR').oninput = e => { st.r = +e.target.value; draw(); };
    $('sC').oninput = e => { st.c = +e.target.value; draw(); };
    $('sE').oninput = e => { st.E = +e.target.value; draw(); };
    $('st').oninput = () => { setT(); draw(); };
    $('bFit').onclick = () => { st.T = nice(6*tau()); setT(); draw(); };
    $('bRef').onclick = () => { st.ref = {mode:st.mode, E:st.E, R:R(), tau:tau()}; draw(); };
    $('bTan').onclick = e => { st.tan = !st.tan; e.target.textContent = 'Tangente : ' + (st.tan ? 'oui' : 'non'); draw(); };
    root.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { st.mode = b.dataset.m; root.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
    draw();
  }

  /* ----- Simulation : dipôle RL (établissement et rupture du courant) ----- */
  function simRL(root){
    const RS = [10,15,22,33,47,68,100,150,220,330,470,680,1000], LS = [0.01,0.02,0.05,0.1,0.2,0.3,0.5,0.8,1];
    const near = (A, v) => A.findIndex(x => Math.abs(x - v) < v*1e-6);
    const st = {mode:'etab', r:near(RS, 47), l:near(LS, 0.5), rb:10, E:6, T:0, t:0, tan:true, ref:null};
    const R = () => RS[st.r], Lh = () => LS[st.l], RT = () => R() + st.rb, tau = () => Lh()/RT(), I0 = () => st.E/RT();
    const nice = x => { const p = Math.pow(10, Math.floor(Math.log10(x))), m = x/p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; };
    const si = (v, u) => { const a = Math.abs(v); if(a === 0) return '0 ' + u;
      const P = [[1e6,'M'],[1e3,'k'],[1,''],[1e-3,'m'],[1e-6,'µ'],[1e-9,'n']]; let [f, p] = P.find(x => a >= x[0]*0.9995) || P[P.length-1];
      const n = v/f, s = Math.abs(n) >= 100 ? n.toFixed(0) : Math.abs(n) >= 10 ? n.toFixed(1) : n.toFixed(2);
      return s.replace('.', ',') + ' ' + p + u; };
    st.T = nice(6*tau());
    const ii = (t, I = I0(), ta = tau()) => st.mode === 'etab' ? I*(1 - Math.exp(-t/ta)) : I*Math.exp(-t/ta);
    const ul = (t, I = I0(), ta = tau(), r = R(), rb = st.rb) => st.mode === 'etab' ? rb*I + r*I*Math.exp(-t/ta) : -r*I*Math.exp(-t/ta);
    const DEF = [
      {q:'Règle R, L et r pour obtenir τ = 5 ms.', ok:() => Math.abs(tau() - 0.005) < 0.00025},
      {q:'Établissement : place le curseur à la date où i = 0,63·I_0.', ok:() => st.mode === 'etab' && Math.abs(st.t - tau()) <= 0.03*tau()},
      {q:'Obtiens une énergie E_m = 10 mJ en régime permanent.', ok:() => Math.abs(0.5*Lh()*I0()*I0() - 0.010) < 0.0005},
      {q:'Rupture : place le curseur là où il reste 37 % de I_0.', ok:() => st.mode === 'rupt' && Math.abs(st.t - tau()) <= 0.03*tau()}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="seg sim-mode"><button data-m="etab" class="on">Établissement</button><button data-m="rupt">Rupture</button></div>
      <div class="sim-ctl">
        <label>R = <b id="vR"></b><input type="range" id="sR" min="0" max="${RS.length-1}" step="1" value="${st.r}"></label>
        <label>L = <b id="vL"></b><input type="range" id="sL" min="0" max="${LS.length-1}" step="1" value="${st.l}"></label>
        <label>r = <b id="vr"></b><input type="range" id="sr" min="0" max="50" step="1" value="${st.rb}"></label>
        <label>E = <b id="vE"></b><input type="range" id="sE" min="1" max="12" step="0.5" value="${st.E}"></label>
      </div>
      <div class="sim-out"><div>τ = L/(R + r)<br><b id="oT"></b></div><div>I<sub>0</sub> = E/(R + r)<br><b id="oI"></b></div><div>E<sub>m</sub> = ½LI<sub>0</sub>²<br><b id="oE"></b></div></div>
      <div class="sim-g"><div class="sim-gt">i(t) <span class="lg-r">— référence</span></div><svg id="gU" viewBox="0 0 600 250"></svg></div>
      <div class="sim-g"><div class="sim-gt">u<sub>L</sub>(t)</div><svg id="gI" viewBox="0 0 600 190"></svg></div>
      <label class="sim-cur">Curseur : t = <b id="vt"></b><input type="range" id="st" min="0" max="1000" step="1" value="0"></label>
      <div class="sim-read" id="rd"></div>
      <div class="sim-btns"><button class="btn alt" id="bFit">Ajuster l'échelle</button><button class="btn alt" id="bRef">Garder comme référence</button><button class="btn alt" id="bTan">Tangente : oui</button></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Observe : L plus grande → établissement plus lent, même I<sub>0</sub> ; R plus grande → τ et I<sub>0</sub> plus petits. À la rupture, u<sub>L</sub> change brusquement de signe alors que i reste continue.</p></div>`;
    const $ = id => root.querySelector('#' + id);
    function plot(svg, H, ymin, ymax, fn, refFn, ylab, marks){
      const W = 600, L = 46, B = H - 26, Tp = 10, Rr = 590, sx = t => L + t/st.T*(Rr - L), sy = y => B - (y - ymin)/(ymax - ymin)*(B - Tp);
      let g = '';
      for(let i = 0; i <= 10; i++){ const x = L + i*(Rr-L)/10; g += `<line x1="${x}" y1="${Tp}" x2="${x}" y2="${B}" class="gl${i%5?'':' gm'}"/>`; }
      for(let i = 0; i <= 8; i++){ const y = Tp + i*(B-Tp)/8; g += `<line x1="${L}" y1="${y}" x2="${Rr}" y2="${y}" class="gl${i%4?'':' gm'}"/>`; }
      if(ymin < 0) g += `<line x1="${L}" y1="${sy(0)}" x2="${Rr}" y2="${sy(0)}" class="ax"/>`;
      g += `<line x1="${L}" y1="${B}" x2="${Rr}" y2="${B}" class="ax"/><line x1="${L}" y1="${Tp}" x2="${L}" y2="${B}" class="ax"/>`;
      for(let i = 0; i <= 10; i += 2) g += `<text x="${L + i*(Rr-L)/10}" y="${H-8}" class="tk" text-anchor="${i === 10 ? 'end' : i ? 'middle' : 'start'}">${si(st.T*i/10, 's').replace(' ', ' ')}</text>`;
      g += `<text x="${L-6}" y="${sy(ymax)+4}" class="tk" text-anchor="end">${si(ymax, ylab)}</text><text x="${L-6}" y="${sy(ymin)+4}" class="tk" text-anchor="end">${si(ymin, ylab)}</text>`;
      const path = f => { let d = ''; for(let k = 0; k <= 300; k++){ const t = st.T*k/300, y = Math.max(ymin, Math.min(ymax, f(t))); d += (k ? 'L' : 'M') + sx(t).toFixed(1) + ' ' + sy(y).toFixed(1); } return d; };
      if(refFn) g += `<path d="${path(refFn)}" class="cv-ref"/>`;
      g += marks(sx, sy, L, Rr, Tp, B);
      g += `<path d="${path(fn)}" class="cv"/>`;
      const xc = sx(st.t); g += `<line x1="${xc}" y1="${Tp}" x2="${xc}" y2="${B}" class="cur"/><circle cx="${xc}" cy="${sy(Math.max(ymin, Math.min(ymax, fn(st.t))))}" r="5" class="dot"/>`;
      svg.innerHTML = g;
    }
    function draw(){
      const E = st.E, ta = tau(), I = I0();
      $('vR').textContent = si(R(), 'Ω'); $('vL').textContent = si(Lh(), 'H'); $('vr').textContent = st.rb + ' Ω'; $('vE').textContent = String(E).replace('.', ',') + ' V';
      $('oT').textContent = si(ta, 's'); $('oI').textContent = si(I, 'A'); $('oE').textContent = si(0.5*Lh()*I*I, 'J');
      $('vt').textContent = si(st.t, 's');
      const ref = st.ref && st.ref.mode === st.mode ? st.ref : null;
      root.querySelector('.lg-r').style.visibility = ref ? 'visible' : 'hidden';
      const imax = Math.max(I, ref ? ref.I : 0)*1.15;
      plot($('gU'), 250, 0, imax, t => ii(t), ref ? (t => ii(t, ref.I, ref.tau)) : null, 'A', (sx, sy, L, Rr, Tp, B) => {
        let m = ''; const lvl = st.mode === 'etab' ? 0.63*I : 0.37*I;
        if(ta <= st.T){
          m += `<line x1="${L}" y1="${sy(lvl)}" x2="${sx(ta)}" y2="${sy(lvl)}" class="mk"/><line x1="${sx(ta)}" y1="${sy(lvl)}" x2="${sx(ta)}" y2="${B}" class="mk"/>`;
          m += `<text x="${sx(ta)+4}" y="${B-6}" class="mkt">τ</text><text x="${L+4}" y="${sy(lvl)-4}" class="mkt">${st.mode === 'etab' ? '63 %' : '37 %'}</text>`;
        }
        m += `<line x1="${L}" y1="${sy(I)}" x2="${Rr}" y2="${sy(I)}" class="mk2"/><text x="${Rr-4}" y="${sy(I)-4}" class="mkt" text-anchor="end">I₀</text>`;
        if(st.tan){ const y0 = st.mode === 'etab' ? 0 : I, y1 = st.mode === 'etab' ? I : 0, tt = Math.min(ta, st.T), yy = y0 + (y1 - y0)*tt/ta;
          m += `<line x1="${sx(0)}" y1="${sy(y0)}" x2="${sx(tt)}" y2="${sy(yy)}" class="tan"/>`; }
        return m;
      });
      const umin = st.mode === 'etab' ? 0 : -R()*I*1.1, umax = st.mode === 'etab' ? E*1.1 : 0;
      plot($('gI'), 190, umin, umax, t => ul(t), null, 'V', (sx, sy, L, Rr) => st.mode === 'etab' ? `<line x1="${L}" y1="${sy(st.rb*I)}" x2="${Rr}" y2="${sy(st.rb*I)}" class="mk2"/><text x="${Rr-4}" y="${sy(st.rb*I)-4}" class="mkt" text-anchor="end">r·I₀</text>` : '');
      const i = ii(st.t), u = ul(st.t);
      $('rd').innerHTML = `<span>i = <b>${si(i, 'A')}</b></span><span>u<sub>R</sub> = <b>${si(R()*i, 'V')}</b></span><span>u<sub>L</sub> = <b>${si(u, 'V')}</b></span><span>E<sub>m</sub> = <b>${si(0.5*Lh()*i*i, 'J')}</b></span><span>t/τ = <b>${(st.t/ta).toFixed(2).replace('.', ',')}</b></span>`;
      DEF.forEach((d, k) => root.querySelector('#d' + k).classList.toggle('ok', d.ok()));
    }
    const setT = () => { st.t = +$('st').value/1000*st.T; };
    $('sR').oninput = e => { st.r = +e.target.value; draw(); };
    $('sL').oninput = e => { st.l = +e.target.value; draw(); };
    $('sr').oninput = e => { st.rb = +e.target.value; draw(); };
    $('sE').oninput = e => { st.E = +e.target.value; draw(); };
    $('st').oninput = () => { setT(); draw(); };
    $('bFit').onclick = () => { st.T = nice(6*tau()); setT(); draw(); };
    $('bRef').onclick = () => { st.ref = {mode:st.mode, I:I0(), tau:tau()}; draw(); };
    $('bTan').onclick = e => { st.tan = !st.tan; e.target.textContent = 'Tangente : ' + (st.tan ? 'oui' : 'non'); draw(); };
    root.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { st.mode = b.dataset.m; root.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); draw(); });
    draw();
  }

  /* ----- Simulation : circuit RLC série (oscillations libres, régimes, énergies, entretien) ----- */
  function simRLC(root){
    const RS = [0,5,10,20,30,50,80,120,200,300,500,800,1200,2000,3000], LS = [0.02,0.05,0.1,0.2,0.4,0.5,0.8,1], CS = [0.2,0.5,1,2,4,5,10].map(x => x*1e-6);
    const st = {r:3, l:3, c:4, E:6, k:0, T:0.016, t:0};
    const R = () => RS[st.r], Lh = () => LS[st.l], C = () => CS[st.c], T0 = () => 2*Math.PI*Math.sqrt(Lh()*C()), Rc = () => 2*Math.sqrt(Lh()/C());
    const Ref = () => R()*(1 - st.k/100);   // résistance non compensée par le générateur d'entretien
    const nice = x => { const p = Math.pow(10, Math.floor(Math.log10(x))), m = x/p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; };
    const si = (v, u) => { const a = Math.abs(v); if(a < 1e-12) return '0 ' + u;
      const P = [[1e3,'k'],[1,''],[1e-3,'m'],[1e-6,'µ'],[1e-9,'n']]; const [f, p] = P.find(x => a >= x[0]*0.9995) || P[P.length-1];
      const n = v/f, s = Math.abs(n) >= 100 ? n.toFixed(0) : Math.abs(n) >= 10 ? n.toFixed(1) : n.toFixed(2);
      return s.replace('.', ',').replace('-', '−') + ' ' + p + u; };
    // solution exacte : u(0) = E, i(0) = 0
    function sol(t){
      const a = Ref()/(2*Lh()), w0 = 1/Math.sqrt(Lh()*C()), D = w0*w0 - a*a, E = st.E; let u, du;
      if(D > w0*w0*1e-6){ const w = Math.sqrt(D), e = Math.exp(-a*t); u = E*e*(Math.cos(w*t) + a/w*Math.sin(w*t)); du = -E*e*(w + a*a/w)*Math.sin(w*t); }
      else if(D < -w0*w0*1e-6){ const s = Math.sqrt(-D), p = -a + s, q = -a - s; u = E*(p*Math.exp(q*t) - q*Math.exp(p*t))/(p - q); du = E*p*q*(Math.exp(q*t) - Math.exp(p*t))/(p - q); }
      else { const e = Math.exp(-a*t); u = E*(1 + a*t)*e; du = -E*a*a*t*e; }
      const i = C()*du; return {u, i, ee:0.5*C()*u*u, em:0.5*Lh()*i*i};
    }
    const regime = () => { const x = Ref()/Rc(); return x < 1e-9 ? 'périodique' : x < 0.97 ? 'pseudo-périodique' : x <= 1.03 ? 'critique' : 'apériodique'; };
    const DEF = [
      {q:'Obtiens une période propre T_0 = 4 ms (à 2 % près).', ok:() => Math.abs(T0() - 0.004) < 0.00008},
      {q:'Obtiens un régime apériodique.', ok:() => regime() === 'apériodique'},
      {q:'Avec R > 0, entretiens les oscillations : régime périodique.', ok:() => R() > 0 && regime() === 'périodique'},
      {q:'Place le curseur là où l\'énergie est presque toute dans la bobine (plus de 95 %).', ok:() => { const s = sol(st.t), e = s.ee + s.em; return e > 0.02*0.5*C()*st.E*st.E && s.em/e > 0.95; }}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>R totale = <b id="vR"></b><input type="range" id="sR" min="0" max="${RS.length-1}" step="1" value="${st.r}"></label>
        <label>L = <b id="vL"></b><input type="range" id="sL" min="0" max="${LS.length-1}" step="1" value="${st.l}"></label>
        <label>C = <b id="vC"></b><input type="range" id="sC" min="0" max="${CS.length-1}" step="1" value="${st.c}"></label>
        <label>E = <b id="vE"></b><input type="range" id="sE" min="1" max="12" step="0.5" value="${st.E}"></label>
        <label>Entretien (tension k·i) : k = <b id="vk"></b><input type="range" id="sk" min="0" max="100" step="5" value="0"></label>
      </div>
      <div class="sim-out"><div>T<sub>0</sub> = 2π√(LC)<br><b id="oT"></b></div><div>Régime<br><b id="oR"></b></div><div>Résistance critique<br><b id="oC"></b></div></div>
      <div class="sim-g"><div class="sim-gt">u<sub>C</sub>(t)</div><svg id="gU" viewBox="0 0 600 230"></svg></div>
      <div class="sim-g"><div class="sim-gt"><span style="color:#2563eb">E<sub>e</sub></span> · <span style="color:#dc2626">E<sub>m</sub></span> · <span style="color:#16a34a">E<sub>T</sub></span></div><svg id="gE" viewBox="0 0 600 190"></svg></div>
      <label class="sim-cur">Curseur : t = <b id="vt"></b><input type="range" id="st" min="0" max="1000" step="1" value="0"></label>
      <div class="sim-read" id="rd"></div>
      <div class="sim-btns"><button class="btn alt" id="bFit">Ajuster l'échelle</button></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Observe : si R<sub>T</sub> augmente, l'amortissement augmente. La période dépend de L et de C, pas de E. Avec k = R<sub>T</sub>, le générateur compense les pertes : l'énergie totale reste constante.</p></div>`;
    const $ = id => root.querySelector('#' + id);
    function plot(svg, H, ymin, ymax, curves, ylab, fc){
      const W = 600, L = 56, B = H - 26, Tp = 10, Rr = 590, sx = t => L + t/st.T*(Rr - L), sy = y => B - (y - ymin)/(ymax - ymin)*(B - Tp);
      let g = '';
      for(let i = 0; i <= 10; i++){ const x = L + i*(Rr-L)/10; g += `<line x1="${x}" y1="${Tp}" x2="${x}" y2="${B}" class="gl${i%5?'':' gm'}"/>`; }
      for(let i = 0; i <= 8; i++){ const y = Tp + i*(B-Tp)/8; g += `<line x1="${L}" y1="${y}" x2="${Rr}" y2="${y}" class="gl${i%4?'':' gm'}"/>`; }
      g += `<line x1="${L}" y1="${sy(0)}" x2="${Rr}" y2="${sy(0)}" class="ax"/><line x1="${L}" y1="${Tp}" x2="${L}" y2="${B}" class="ax"/>`;
      for(let i = 0; i <= 10; i += 2) g += `<text x="${L + i*(Rr-L)/10}" y="${H-8}" class="tk" text-anchor="${i === 10 ? 'end' : i ? 'middle' : 'start'}">${si(st.T*i/10, 's')}</text>`;
      g += `<text x="${L-6}" y="${Tp+8}" class="tk" text-anchor="end">${si(ymax, ylab)}</text><text x="${L-6}" y="${sy(ymin)+4}" class="tk" text-anchor="end">${si(ymin, ylab)}</text>`;
      curves.forEach(([f, col]) => { let d = ''; for(let k = 0; k <= 900; k++){ const t = st.T*k/900; d += (k ? 'L' : 'M') + sx(t).toFixed(1) + ' ' + sy(f(t)).toFixed(1); }
        g += `<path d="${d}" class="cv"${col ? ` style="stroke:${col}"` : ''}/>`; });
      const xc = sx(st.t); g += `<line x1="${xc}" y1="${Tp}" x2="${xc}" y2="${B}" class="cur"/><circle cx="${xc}" cy="${sy(fc(st.t))}" r="5" class="dot"/>`;
      svg.innerHTML = g;
    }
    function draw(){
      const e0 = 0.5*C()*st.E*st.E, s = sol(st.t), k = R()*st.k/100;
      $('vR').textContent = R() + ' Ω'; $('vL').textContent = si(Lh(), 'H'); $('vC').textContent = si(C(), 'F'); $('vE').textContent = String(st.E).replace('.', ',') + ' V'; $('vk').textContent = String(+k.toFixed(1)).replace('.', ',') + ' Ω';
      $('oT').textContent = si(T0(), 's'); $('oR').textContent = regime(); $('oC').textContent = si(Rc(), 'Ω'); $('vt').textContent = si(st.t, 's');
      plot($('gU'), 230, -st.E*1.1, st.E*1.1, [[t => sol(t).u]], 'V', t => sol(t).u);
      plot($('gE'), 190, 0, e0*1.1, [[t => sol(t).ee, '#2563eb'], [t => sol(t).em, '#dc2626'], [t => { const x = sol(t); return x.ee + x.em; }, '#16a34a']], 'J', t => { const x = sol(t); return x.ee + x.em; });
      $('rd').innerHTML = `<span>u<sub>C</sub> = <b>${si(s.u, 'V')}</b></span><span>i = <b>${si(s.i, 'A')}</b></span><span>E<sub>e</sub> = <b>${si(s.ee, 'J')}</b></span><span>E<sub>m</sub> = <b>${si(s.em, 'J')}</b></span><span>E<sub>T</sub> = <b>${si(s.ee + s.em, 'J')}</b></span>`;
      DEF.forEach((d, j) => root.querySelector('#d' + j).classList.toggle('ok', d.ok()));
    }
    const setT = () => { st.t = +$('st').value/1000*st.T; }, fit = () => { st.T = nice(3.2*T0()); setT(); };
    [['sR','r'],['sL','l'],['sC','c'],['sE','E'],['sk','k']].forEach(([id, p]) => $(id).oninput = e => { st[p] = +e.target.value; draw(); });
    $('st').oninput = () => { setT(); draw(); };
    $('bFit').onclick = () => { fit(); draw(); };
    fit(); draw();
  }

  /* ----- Simulation : circuit RLC série en régime sinusoïdal forcé (résonance, phase, bande passante, puissance) ----- */
  function simRLCF(root){
    const RS = [20,30,40,50,60,80,100,150,200], LS = [0.05,0.1,0.2,0.4], CS = [0.5,1,2,4].map(x => x*1e-6), R0 = 20;
    const st = {r:3, l:1, c:1, U:5, N:400};
    const R = () => RS[st.r], Lh = () => LS[st.l], C = () => CS[st.c], N0 = () => 1/(2*Math.PI*Math.sqrt(Lh()*C()));
    const X = N => 2*Math.PI*N*Lh() - 1/(2*Math.PI*N*C()), Z = N => Math.hypot(R(), X(N)), I = N => st.U/Z(N), phi = N => Math.atan2(X(N), R());
    const lim = () => { const a = R()/(4*Math.PI*Lh()), b = Math.hypot(a, N0()); return [b - a, b + a]; };
    const NMAX = 1200, Q = () => { const [a, b] = lim(); return N0()/(b - a); };
    const nice = x => { const p = Math.pow(10, Math.floor(Math.log10(x))), m = x/p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p; };
    const fr = (v, d) => v.toFixed(d).replace('.', ',').replace('-', '−'), f3 = v => fr(v, v >= 100 ? 0 : v >= 10 ? 1 : 2);
    const DEF = [
      {q:'Règle N pour obtenir la résonance (à 1 % près).', ok:() => Math.abs(st.N/N0() - 1) < 0.01},
      {q:'Place N sur la limite supérieure de la bande passante.', ok:() => Math.abs(st.N/lim()[1] - 1) < 0.01},
      {q:'Mets u en retard sur i de plus de 60°.', ok:() => phi(st.N) < -Math.PI/3},
      {q:'Obtiens une résonance aiguë : Q supérieur à 10.', ok:() => Q() > 10}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Résistance totale R + r = <b id="vR"></b><input type="range" id="sR" min="0" max="${RS.length-1}" step="1" value="${st.r}"></label>
        <label>L = <b id="vL"></b><input type="range" id="sL" min="0" max="${LS.length-1}" step="1" value="${st.l}"></label>
        <label>C = <b id="vC"></b><input type="range" id="sC" min="0" max="${CS.length-1}" step="1" value="${st.c}"></label>
        <label>Tension efficace U = <b id="vU"></b><input type="range" id="sU" min="1" max="10" step="0.5" value="${st.U}"></label>
        <label>Fréquence du GBF N = <b id="vN"></b><input type="range" id="sN" min="60" max="${NMAX}" step="1" value="${st.N}"></label>
      </div>
      <div class="sim-out"><div>Z = {{U|I}}<br><b id="oZ"></b></div><div>I<br><b id="oI"></b></div><div>φ<br><b id="oP"></b></div></div>
      <div class="sim-g"><div class="sim-gt">I = f(N) · bande passante en vert</div><svg id="gI" viewBox="0 0 600 230"></svg></div>
      <div class="sim-g"><div class="sim-gt">Oscilloscope : <span style="color:#2563eb">u(t)</span> · <span style="color:#dc2626">u<sub>R</sub>(t)</span> avec R = ${R0} Ω</div><svg id="gO" viewBox="0 0 600 230"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Observe : N<sub>0</sub> ne dépend pas de la résistance. Si R + r augmente, I<sub>0</sub> diminue et la bande passante s'élargit. Avant N<sub>0</sub>, u est en retard ; après N<sub>0</sub>, u est en avance.</p></div>`.replace('{{U|I}}', 'U / I');
    const $ = id => root.querySelector('#' + id);
    const L = 56, Rr = 590, Tp = 10, B = 204;
    const grid = (nx, ny) => { let g = '';
      for(let i = 0; i <= nx; i++){ const x = L + i*(Rr-L)/nx; g += `<line x1="${x}" y1="${Tp}" x2="${x}" y2="${B}" class="gl${i%2?'':' gm'}"/>`; }
      for(let i = 0; i <= ny; i++){ const y = Tp + i*(B-Tp)/ny; g += `<line x1="${L}" y1="${y}" x2="${Rr}" y2="${y}" class="gl${i%2?'':' gm'}"/>`; }
      return g; };
    const path = (f, a, b, sx, sy, col) => { let d = ''; for(let k = 0; k <= 700; k++){ const x = a + (b-a)*k/700; d += (k ? 'L' : 'M') + sx(x).toFixed(1) + ' ' + sy(f(x)).toFixed(1); } return `<path d="${d}" class="cv" style="stroke:${col}"/>`; };
    function gI(){
      const i0 = 1000*st.U/R(), ym = nice(i0*1.05), sx = n => L + n/NMAX*(Rr-L), sy = i => B - i/ym*(B-Tp), [a, b] = lim();
      let g = `<rect x="${sx(a)}" y="${Tp}" width="${sx(Math.min(b, NMAX)) - sx(a)}" height="${B-Tp}" fill="#16a34a" opacity=".16"/>` + grid(12, 10);
      g += `<line x1="${L}" y1="${B}" x2="${Rr}" y2="${B}" class="ax"/><line x1="${L}" y1="${Tp}" x2="${L}" y2="${B}" class="ax"/>`;
      for(let i = 0; i <= 12; i += 2) g += `<text x="${L + i*(Rr-L)/12}" y="222" class="tk" text-anchor="${i === 12 ? 'end' : i ? 'middle' : 'start'}">${i*NMAX/12}${i === 12 ? ' Hz' : ''}</text>`;
      g += `<text x="${L-6}" y="${Tp+8}" class="tk" text-anchor="end">${fr(ym, 0)}</text><text x="${L-6}" y="${Tp+22}" class="tk" text-anchor="end">mA</text><text x="${L-6}" y="${sy(ym/2)+4}" class="tk" text-anchor="end">${fr(ym/2, ym < 10 ? 1 : 0)}</text>`;
      g += `<line x1="${L}" y1="${sy(i0/Math.SQRT2)}" x2="${Rr}" y2="${sy(i0/Math.SQRT2)}" stroke="#16a34a" stroke-width="1.6" stroke-dasharray="6 4"/>`;
      g += path(n => 1000*I(Math.max(n, 1)), 0, NMAX, sx, sy, '#dc2626');
      const xc = sx(st.N); g += `<line x1="${xc}" y1="${Tp}" x2="${xc}" y2="${B}" class="cur"/><circle cx="${xc}" cy="${sy(1000*I(st.N))}" r="5" class="dot"/>`;
      $('gI').innerHTML = g;
    }
    function gO(){
      // l'écran montre toujours deux périodes ; chaque voie a sa propre sensibilité
      const Um = st.U*Math.SQRT2, Urm = R0*I(st.N)*Math.SQRT2, su = nice(Um/3.9), sr = nice(Urm/3.9), sx = x => L + x*(Rr-L), sy = y => (Tp+B)/2 - y*(B-Tp)/8, p = phi(st.N);
      let g = grid(16, 8) + `<line x1="${L}" y1="${sy(0)}" x2="${Rr}" y2="${sy(0)}" class="ax"/>`;
      g += path(x => Um/su*Math.cos(4*Math.PI*x + p), 0, 1, sx, sy, '#2563eb') + path(x => Urm/sr*Math.cos(4*Math.PI*x), 0, 1, sx, sy, '#dc2626');
      g += `<text x="${L}" y="222" class="tk">T = 8 div = ${f3(1000/st.N)} ms</text><text x="${Rr}" y="222" class="tk" text-anchor="end">u : ${fr(su, su < 1 ? 1 : 0)} V/div ; u_R : ${sr < 1 ? fr(1000*sr, 0) + ' mV' : fr(sr, 0) + ' V'}/div</text>`;
      $('gO').innerHTML = g;
    }
    function draw(){
      const [a, b] = lim(), i = I(st.N), p = phi(st.N), deg = Math.round(p*180/Math.PI);
      $('vR').textContent = R() + ' Ω'; $('vL').textContent = fr(Lh(), 2) + ' H'; $('vC').textContent = fr(C()*1e6, 1) + ' µF'; $('vU').textContent = fr(st.U, 1) + ' V'; $('vN').textContent = st.N + ' Hz';
      $('oZ').textContent = f3(Z(st.N)) + ' Ω'; $('oI').textContent = f3(1000*i) + ' mA'; $('oP').textContent = deg === 0 ? '0° (en phase)' : (deg > 0 ? '+' : '−') + Math.abs(deg) + '°' + (deg > 0 ? ' (avance)' : ' (retard)');
      gI(); gO();
      $('rd').innerHTML = `<span>N<sub>0</sub> = <b>${f3(N0())} Hz</b></span><span>I<sub>0</sub> = <b>${f3(1000*st.U/R())} mA</b></span><span>N<sub>1</sub> = <b>${f3(a)} Hz</b></span><span>N<sub>2</sub> = <b>${f3(b)} Hz</b></span><span>Q = <b>${fr(Q(), 1)}</b></span><span>cos φ = <b>${fr(Math.cos(p), 2)}</b></span><span>P = <b>${fr(R()*i*i, 3)} W</b></span>`;
      DEF.forEach((d, j) => $('d' + j).classList.toggle('ok', d.ok()));
    }
    [['sR','r'],['sL','l'],['sC','c'],['sU','U'],['sN','N']].forEach(([id, k]) => $(id).oninput = e => { st[k] = +e.target.value; draw(); });
    draw();
  }

  /* ----- Simulation : modulation d'amplitude, mode XY et détection d'enveloppe ----- */
  function simAM(root){
    const FS = [0.5,1,2], FP = [4,8,10,15,20,30,40], TAU = [5,10,20,50,100,150,200,300,500,1000,2000,5000];   // kHz, kHz, µs
    const st = {U:3, S:1, k:1, f:1, F:4, tau:3, t:0};
    const n = (v, d) => (+v.toFixed(d === undefined ? 2 : d)).toString().replace('.', ',').replace('-', '−');
    const m = () => st.S/st.U, Ts = () => 1/FS[st.f], Tp = () => 1/FP[st.F], T = () => 2*Ts(), tau = () => TAU[st.tau]/1000;   // ms
    const amp = t => st.k*(st.U + st.S*Math.cos(2*Math.PI*t/Ts())), us = t => amp(t)*Math.cos(2*Math.PI*t/Tp());
    const okM = () => m() < 1, okF = () => FP[st.F] >= 10*FS[st.f], okD = () => tau() >= 2.99*Tp() && tau() <= 0.4*Ts();
    const DEF = [
      {q:'Obtiens m = 0,5 avec une modulation de bonne qualité.', ok:() => Math.abs(m() - 0.5) < 0.011 && okF()},
      {q:'Provoque une surmodulation.', ok:() => m() > 1.001},
      {q:'Obtiens un triangle en mode XY (m = 1).', ok:() => Math.abs(m() - 1) < 1e-6},
      {q:'Règle τ pour une bonne détection, avec une bonne modulation.', ok:() => okM() && okF() && okD()}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label><span>Décalage U<sub>0</sub> = <b id="vU"></b></span><input type="range" id="sU" min="0.5" max="5" step="0.5" value="${st.U}"></label>
        <label><span>Amplitude S<sub>m</sub> = <b id="vS"></b></span><input type="range" id="sS" min="0" max="5" step="0.5" value="${st.S}"></label>
        <label><span>Signal f<sub>s</sub> = <b id="vf"></b></span><input type="range" id="sf" min="0" max="${FS.length-1}" step="1" value="${st.f}"></label>
        <label><span>Porteuse F<sub>p</sub> = <b id="vF"></b></span><input type="range" id="sF" min="0" max="${FP.length-1}" step="1" value="${st.F}"></label>
        <label><span>Détecteur τ = RC = <b id="vt"></b></span><input type="range" id="sT" min="0" max="${TAU.length-1}" step="1" value="${st.tau}"></label>
      </div>
      <div class="sim-out"><div>m = S<sub>m</sub>/U<sub>0</sub><br><b id="oM"></b></div><div>F<sub>p</sub>/f<sub>s</sub><br><b id="oF"></b></div><div>Modulation<br><b id="oQ"></b></div></div>
      <div class="sim-g"><div class="sim-gt"><span style="color:#7c3aed">u<sub>S</sub>(t)</span> · <span style="color:#dc2626">enveloppe</span></div><svg id="gA" viewBox="0 0 600 230"></svg></div>
      <div class="sim-g"><div class="sim-gt">Mode XY : u<sub>S</sub> en fonction de s</div><svg id="gX" viewBox="0 0 600 210"></svg></div>
      <div class="sim-g"><div class="sim-gt"><span style="color:#16a34a">Tension détectée</span> (u<sub>S</sub> en gris)</div><svg id="gD" viewBox="0 0 600 230"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">On prend k·P<sub>m</sub> = 1. Observe : si U<sub>0</sub> diminue, m augmente et l'enveloppe se déforme pour m > 1. Si τ est trop petite, la tension détectée ondule ; si τ est trop grande, elle ne suit plus l'enveloppe.</p></div>`;
    const $ = id => root.querySelector('#' + id), W = 600, L = 46, Rr = 590, Tp0 = 10;
    function base(H, Y, xl){
      const B = H - 26, sy = y => (Tp0 + B)/2 - y/Y*(B - Tp0)/2; let g = '';
      for(let i = 0; i <= 10; i++){ const x = L + i*(Rr-L)/10; g += `<line x1="${x}" y1="${Tp0}" x2="${x}" y2="${B}" class="gl${i%5?'':' gm'}"/>`; }
      for(let i = 0; i <= 8; i++){ const y = Tp0 + i*(B-Tp0)/8; g += `<line x1="${L}" y1="${y}" x2="${Rr}" y2="${y}" class="gl${i%4?'':' gm'}"/>`; }
      g += `<line x1="${L}" y1="${sy(0)}" x2="${Rr}" y2="${sy(0)}" class="ax"/>`;
      xl.forEach((s, i) => { const x = L + i*(Rr-L)/(xl.length-1); g += `<text x="${x}" y="${H-8}" class="tk" text-anchor="${i === xl.length-1 ? 'end' : i ? 'middle' : 'start'}">${s}</text>`; });
      g += `<text x="${L-6}" y="${Tp0+8}" class="tk" text-anchor="end">${n(Y)} V</text><text x="${L-6}" y="${B}" class="tk" text-anchor="end">−${n(Y)} V</text>`;
      return {g, sy};
    }
    const path = (N, fx, fy, col, w, op) => { let d = ''; for(let i = 0; i <= N; i++) d += (i ? 'L' : 'M') + fx(i).toFixed(1) + ' ' + fy(i).toFixed(1); return `<path d="${d}" class="cv" style="stroke:${col};stroke-width:${w}${op ? ';opacity:' + op : ''}"/>`; };
    function draw(){
      const Y = Math.max(1, Math.ceil(st.U + st.S)), N = 4000, X = i => L + i/N*(Rr - L), t = i => i/N*T(), xl = [0,1,2,3,4].map(i => n(T()*i/4) + ' ms');
      $('vU').textContent = n(st.U) + ' V'; $('vS').textContent = n(st.S) + ' V'; $('vf').textContent = n(FS[st.f]) + ' kHz'; $('vF').textContent = FP[st.F] + ' kHz';
      $('vt').textContent = TAU[st.tau] >= 1000 ? n(TAU[st.tau]/1000) + ' ms' : TAU[st.tau] + ' µs';
      $('oM').textContent = n(m()); $('oF').textContent = n(FP[st.F]/FS[st.f], 1);
      $('oQ').textContent = m() > 1.001 ? 'surmodulation' : Math.abs(m() - 1) < 1e-6 ? 'critique' : !okF() ? 'Fp trop faible' : 'bonne';
      let b = base(230, Y, xl);
      $('gA').innerHTML = b.g + path(N, X, i => b.sy(us(t(i))), '#7c3aed', 1.3) + path(400, i => L + i/400*(Rr-L), i => b.sy(amp(i/400*T())), '#dc2626', 2) + path(400, i => L + i/400*(Rr-L), i => b.sy(-amp(i/400*T())), '#dc2626', 2);
      const M = 5, sx = v => L + (v + M)/(2*M)*(Rr - L); b = base(210, Y, ['−5 V','0','5 V']);
      const q = [[-st.S,1],[st.S,1],[st.S,-1],[-st.S,-1]].map(([s, e]) => sx(s).toFixed(1) + ' ' + b.sy(e*(s + st.U)).toFixed(1)).join('L');
      $('gX').innerHTML = b.g + `<path d="M${q}Z" fill="#7c3aed" fill-opacity=".18" stroke="#7c3aed" stroke-width="2"/>` + path(2000, i => sx(st.S*Math.cos(i/2000*2*Math.PI)), i => b.sy((st.U + st.S*Math.cos(i/2000*2*Math.PI))*Math.cos(i/2000*2*Math.PI*37 + 0.7)), '#7c3aed', 0.8, 0.8);
      b = base(230, Y, xl); const h = T()/N, e = Math.exp(-h/tau()), D = []; let u = 0;
      for(let i = 0; i <= N; i++){ u = Math.max(u*e, us(t(i))); D.push(u); }
      $('gD').innerHTML = b.g + path(N, X, i => b.sy(us(t(i))), '#94a3b8', 1, 0.7) + path(N, X, i => b.sy(D[i]), '#16a34a', 2.4);
      const f = v => v >= 1 ? n(v) + ' ms' : n(v*1000, 1) + ' µs';
      $('rd').innerHTML = `<span>U<sub>max</sub> = <b>${n(st.U + st.S)} V</b></span><span>U<sub>min</sub> = <b>${n(Math.abs(st.U - st.S))} V</b></span><span>T<sub>p</sub> = <b>${f(Tp())}</b></span><span>T<sub>s</sub> = <b>${f(Ts())}</b></span><span>Détection : <b>${okD() ? 'bonne' : tau() < 2.99*Tp() ? 'τ trop petite' : 'τ trop grande'}</b></span>`;
      DEF.forEach((d, j) => root.querySelector('#d' + j).classList.toggle('ok', d.ok()));
    }
    [['sU','U'],['sS','S'],['sf','f'],['sF','F'],['sT','tau']].forEach(([id, p]) => $(id).oninput = e => { st[p] = +e.target.value; draw(); });
    draw();
  }

  /* ----- Simulation : cellule conductimétrique (conductance, conductivité, loi de Kohlrausch) ----- */
  function simCond(root){
    const LAM = {'H₃O⁺':35.0, 'HO⁻':19.9, 'Na⁺':5.01, 'K⁺':7.35, 'Ca²⁺':11.9, 'Mg²⁺':10.6, 'Cl⁻':7.63, 'NO₃⁻':7.14, 'SO₄²⁻':16.0};
    const SOL = [
      {n:'Chlorure de sodium NaCl', ions:[['Na⁺',1],['Cl⁻',1]]},
      {n:'Chlorure de potassium KCl', ions:[['K⁺',1],['Cl⁻',1]]},
      {n:'Acide chlorhydrique (H₃O⁺ + Cl⁻)', ions:[['H₃O⁺',1],['Cl⁻',1]]},
      {n:'Hydroxyde de sodium (Na⁺ + HO⁻)', ions:[['Na⁺',1],['HO⁻',1]]},
      {n:'Nitrate de potassium KNO₃', ions:[['K⁺',1],['NO₃⁻',1]]},
      {n:'Chlorure de calcium CaCl₂', ions:[['Ca²⁺',1],['Cl⁻',2]]},
      {n:'Chlorure de magnésium MgCl₂', ions:[['Mg²⁺',1],['Cl⁻',2]]},
      {n:'Sulfate de sodium Na₂SO₄', ions:[['Na⁺',2],['SO₄²⁻',1]]}
    ];
    const CS = [0.5,1,1.5,2,2.5,3,4,5,6,8,10];           // mmol·L⁻¹ (= mol·m⁻³)
    const SS = [0.5,1,1.5,2,2.5,3,4];                    // cm²
    const LS = [0.5,0.8,1,1.2,1.5,2,2.5,3];              // cm
    const st = {s:0, c:3, S:1, L:2, U:1.0};
    const num = (v, d) => v.toFixed(d).replace('.', ',');
    const sig3 = v => { const a = Math.abs(v); return a >= 100 ? num(v, 0) : a >= 10 ? num(v, 1) : a >= 1 ? num(v, 2) : num(v, 3); };
    const sciS = v => { if(!v) return '0'; const e = Math.floor(Math.log10(Math.abs(v))), m = v/Math.pow(10, e);
      return e >= -1 && e <= 1 ? sig3(v) : `${num(m, 2)}×10<sup>${String(e).replace('-', '−')}</sup>`; };
    const DEF = [
      {q:'Règle la cellule pour obtenir k = {{S|L}} = 1,0 cm.', ok:() => Math.abs(SS[st.S]/LS[st.L] - 1) < 0.01},
      {q:'Avec une solution de KCl, obtiens G = 1,0 mS (à 2 % près).', ok:() => st.s === 1 && Math.abs(calc().G*1e3 - 1.0) <= 0.02},
      {q:'À C = 2,0 mmol·L^{−1}, choisis la solution la plus conductrice.', ok:() => CS[st.c] === 2 && st.s === 2},
      {q:'Obtiens σ = 0,100 S·m^{−1} (à 2 % près) avec une solution de ton choix.', ok:() => Math.abs(calc().sigma - 0.100) <= 0.002}
    ];
    function calc(s = st.s, cmm = CS[st.c]){
      const parts = SOL[s].ions.map(([ion, nu]) => ({ion, nu, conc: nu*cmm, lam: LAM[ion], contrib: LAM[ion]*1e-3*nu*cmm}));
      const sigma = parts.reduce((a, p) => a + p.contrib, 0);           // S·m⁻¹
      const k = SS[st.S]*1e-4/(LS[st.L]*1e-2);                          // m
      const G = sigma*k;                                                // S
      return {parts, sigma, k, G, I: G*st.U};
    }
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Solution<select id="sS">${SOL.map((x, i) => `<option value="${i}">${x.n}</option>`).join('')}</select></label>
        <label>C = <b id="vC"></b><input type="range" id="sC" min="0" max="${CS.length-1}" step="1" value="${st.c}"></label>
        <label>S = <b id="vS"></b><input type="range" id="sSs" min="0" max="${SS.length-1}" step="1" value="${st.S}"></label>
        <label>L = <b id="vL"></b><input type="range" id="sL" min="0" max="${LS.length-1}" step="1" value="${st.L}"></label>
      </div>
      <div class="cell-wrap"><svg id="cell" viewBox="0 0 300 170"></svg></div>
      <div class="sim-out"><div>k = S/L<br><b id="oK"></b></div><div>σ<br><b id="oS"></b></div><div>G = σ·k<br><b id="oG"></b></div></div>
      <div class="sim-g"><div class="sim-gt">σ = Σ λ<sub>i</sub>·[X<sub>i</sub>] : contribution de chaque ion</div><div id="bars" class="bars"></div></div>
      <div class="sim-g"><div class="sim-gt">Courbe d'étalonnage G = f(C) (même cellule, 25 °C)</div><svg id="gG" viewBox="0 0 600 230"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Observe : σ ne dépend que de la solution (nature et concentration des ions, température) ; G dépend aussi de la cellule (G = σ·{{S|L}}). Attention aux unités : [X] en mol·m<sup>−3</sup> et λ en S·m<sup>2</sup>·mol<sup>−1</sup>.</p></div>`.replace('{{S|L}}', '<span class="fr"><span>S</span><span>L</span></span>');
    const $ = id => root.querySelector('#' + id);
    function drawCell(r){
      const S = SS[st.S], L = LS[st.L], hI = 14 + S*19, gap = 24 + L*34, cx = 150, x1 = cx - gap/2, x2 = cx + gap/2, surf = 64, bot = surf + hI, top = bot - 96;
      const nI = Math.min(40, Math.round(r.sigma*90) + 3);
      let dots = '';
      for(let i = 0; i < nI; i++){ const x = 40 + ((i*73) % 220), y = 72 + ((i*37) % 78); dots += `<circle cx="${x}" cy="${y}" r="2.6" class="${i % 2 ? 'an' : 'ca'}"/>`; }
      $('cell').innerHTML = `<path d="M30 52 V150 a8 8 0 0 0 8 8 H262 a8 8 0 0 0 8 -8 V52" class="bk"/><rect x="31" y="${surf}" width="238" height="93" rx="6" class="liq"/>${dots}
        <rect x="${x1-5}" y="${top}" width="5" height="${surf-top}" class="pl"/><rect x="${x2}" y="${top}" width="5" height="${surf-top}" class="pl"/>
        <rect x="${x1-5}" y="${surf}" width="5" height="${hI}" class="pli"/><rect x="${x2}" y="${surf}" width="5" height="${hI}" class="pli"/>
        <path d="M${x1-2.5} ${top} V20 H${cx-16} M${x2+2.5} ${top} V20 H${cx+16}" class="wr"/>
        <circle cx="${cx}" cy="20" r="14" class="gbf"/><path d="M${cx-8} 20 q4 -8 8 0 t8 0" class="wr"/>
        <text x="${cx+20}" y="9" class="tk">GBF : U = 1,00 V</text>
        <path d="M${x1} ${bot+6} H${x2}" class="dim"/><text x="${cx}" y="${Math.min(bot+18, 154)}" class="tk" text-anchor="middle">L = ${num(L, 1)} cm</text>
        <text x="${x1-10}" y="${surf + hI/2}" class="tk" text-anchor="end">S = ${num(S, 1)} cm²</text>`;
    }
    function draw(){
      const r = calc(), sol = SOL[st.s];
      $('vC').innerHTML = `${num(CS[st.c], 1)} mmol·L<sup>−1</sup> = ${num(CS[st.c], 1)} mol·m<sup>−3</sup>`;
      $('vS').innerHTML = `${num(SS[st.S], 1)} cm²`; $('vL').innerHTML = `${num(LS[st.L], 1)} cm`;
      $('oK').innerHTML = `${sciS(r.k)} m`; $('oS').innerHTML = `${sciS(r.sigma)} S·m<sup>−1</sup>`; $('oG').innerHTML = `${sig3(r.G*1e3)} mS`;
      const max = Math.max(...r.parts.map(p => p.contrib));
      $('bars').innerHTML = r.parts.map(p => `<div class="bar"><span class="bl">${p.ion}</span><span class="bt"><i style="width:${p.contrib/r.sigma*100}%"></i></span>
        <span class="bv">λ = ${num(p.lam, 2)} mS·m<sup>2</sup>·mol<sup>−1</sup> ; [${p.ion}] = ${num(p.conc, 1)} mol·m<sup>−3</sup> → λ·[${p.ion}] = ${sciS(p.contrib)} S·m<sup>−1</sup> (${Math.round(p.contrib/r.sigma*100)} %)</span></div>`).join('');
      drawCell(r);
      // étalonnage
      const H = 230, L0 = 52, B = H - 28, T = 12, R0 = 590, Cmax = 10, gTop = calc(st.s, Cmax).G*1e3, stp = (v => { const p = Math.pow(10, Math.floor(Math.log10(v))), m = v/p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10)*p; })(gTop/5), Gmax = stp*5;
      const sx = c => L0 + c/Cmax*(R0 - L0), sy = g => B - g/Gmax*(B - T);
      let g = '';
      for(let i = 0; i <= 10; i++){ const x = sx(i); g += `<line x1="${x}" y1="${T}" x2="${x}" y2="${B}" class="gl${i%5?'':' gm'}"/><text x="${x}" y="${H-12}" class="tk" text-anchor="middle">${i}</text>`; }
      for(let j = 0; j <= 5; j++){ const v = Gmax*j/5, y = sy(v); g += `<line x1="${L0}" y1="${y}" x2="${R0}" y2="${y}" class="gl gm"/><text x="${L0-6}" y="${y+4}" class="tk" text-anchor="end">${String(+v.toFixed(Math.max(0, -Math.floor(Math.log10(stp)) + (stp/Math.pow(10, Math.floor(Math.log10(stp))) === 2.5 ? 1 : 0)))).replace('.', ',')}</text>`; }
      g += `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${T}" x2="${L0}" y2="${B}" class="ax"/>`;
      g += `<text x="${R0}" y="${B-6}" class="tk" text-anchor="end">C (mmol·L⁻¹)</text><text x="${L0+6}" y="${T+10}" class="tk">G (mS)</text>`;
      g += `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(Cmax)}" y2="${sy(calc(st.s, Cmax).G*1e3)}" class="cv"/>`;
      const xp = sx(CS[st.c]), yp = sy(r.G*1e3);
      g += `<line x1="${xp}" y1="${yp}" x2="${xp}" y2="${B}" class="mk"/><line x1="${L0}" y1="${yp}" x2="${xp}" y2="${yp}" class="mk"/><circle cx="${xp}" cy="${yp}" r="5" class="dot"/>`;
      $('gG').innerHTML = g;
      $('rd').innerHTML = `<span>I = G·U = <b>${sig3(r.I*1e3)} mA</b></span><span>R = 1/G = <b>${sig3(1/r.G)} Ω</b></span><span>pente a = {{G|C}} = <b>${sciS(r.G/CS[st.c])} S·m<sup>3</sup>·mol<sup>−1</sup></b></span>`.replace('{{G|C}}', '<span class="fr"><span>G</span><span>C</span></span>');
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('sS').onchange = e => { st.s = +e.target.value; draw(); };
    $('sC').oninput = e => { st.c = +e.target.value; draw(); };
    $('sSs').oninput = e => { st.S = +e.target.value; draw(); };
    $('sL').oninput = e => { st.L = +e.target.value; draw(); };
    draw();
  }

  /* ----- Simulation : suivi d'une transformation chimique (tableau d'avancement, réactif limitant) ----- */
  function simEc(root){
    const st = {m:20, F:120, f:20, a:20, d:8, v0:0};
    const g = 10, num = (v, d = 1) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',');
    function calc(){
      const al = st.a*Math.PI/180, Wp = -st.m*g*Math.sin(al)*st.d, WF = st.F*st.d, Wf = -st.f*st.d;
      const Ec0 = 0.5*st.m*st.v0*st.v0, tot = Wp + WF + Wf, Ec = Ec0 + tot;
      const k = st.F - st.f - st.m*g*Math.sin(al);
      const xs = k < 0 ? Ec0/(-k) : Infinity;
      return {Wp, WF, Wf, tot, Ec0, Ec, k, xs, v:Ec > 0 ? Math.sqrt(2*Ec/st.m) : 0, stop:Ec <= 0};
    }
    const DEF = [
      {q:'Obtiens une vitesse finale d\'au moins 10 m/s (sans vitesse initiale).', ok:() => st.v0 === 0 && calc().v >= 10},
      {q:'Choisis F et f pour que la vitesse reste constante (ΔEc = 0 avec v₀ > 0).', ok:() => st.v0 > 0 && Math.abs(calc().tot) < 1},
      {q:'Fais en sorte que le solide s\'arrête avant d\'avoir parcouru d.', ok:() => st.v0 > 0 && calc().stop},
      {q:'Obtiens un travail total de 1000 J ± 20.', ok:() => Math.abs(calc().tot - 1000) <= 20}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Masse m = <b id="vm"></b><input type="range" id="sm" min="1" max="50" step="1" value="${st.m}"></label>
        <label>Force F (parallèle au plan) = <b id="vF"></b><input type="range" id="sF" min="0" max="300" step="5" value="${st.F}"></label>
        <label>Frottement f = <b id="vf"></b><input type="range" id="sf" min="0" max="100" step="1" value="${st.f}"></label>
        <label>Inclinaison α = <b id="va"></b><input type="range" id="sa" min="0" max="40" step="1" value="${st.a}"></label>
        <label>Distance parcourue d = <b id="vd"></b><input type="range" id="sd" min="0" max="20" step="0.5" value="${st.d}"></label>
        <label>Vitesse initiale v₀ = <b id="v0"></b><input type="range" id="s0" min="0" max="12" step="0.5" value="${st.v0}"></label>
      </div>
      <div class="sim-out"><div>ΣW<br><b id="oT"></b></div><div>Ec finale<br><b id="oE"></b></div><div>Vitesse finale<br><b id="oV"></b></div></div>
      <div class="sim-g"><div class="sim-gt">Travail de chaque force sur d</div><div id="bars" class="bars"></div></div>
      <div class="sim-g"><div class="sim-gt">Ec en fonction de la distance parcourue x</div><svg id="gE" viewBox="0 0 600 230"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Théorème de l'énergie cinétique : ΔEc = ΣW. Le poids travaille négativement en montée (W = −m·g·d·sin α), la réaction normale ne travaille pas, le frottement travaille toujours négativement. La pente de la courbe Ec(x) est la somme des forces motrices et résistantes le long du plan.</p>
    </div>`;
    const $ = id => root.querySelector('#' + id);
    function draw(){
      const c = calc();
      $('vm').textContent = st.m + ' kg'; $('vF').textContent = st.F + ' N'; $('vf').textContent = st.f + ' N';
      $('va').textContent = st.a + '°'; $('vd').textContent = num(st.d) + ' m'; $('v0').textContent = num(st.v0) + ' m/s';
      $('oT').textContent = num(c.tot, 0) + ' J'; $('oE').textContent = num(Math.max(c.Ec, 0), 0) + ' J';
      $('oV').textContent = c.stop ? 'arrêt avant d' : num(c.v, 1) + ' m/s';
      const items = [['W(F)', c.WF, '#2563eb'], ['W(poids)', c.Wp, '#e5484d'], ['W(f)', c.Wf, '#f59e0b'], ['W(R)', 0, '#64748b'], ['ΣW', c.tot, '#0d9488']];
      const mx = Math.max(1, ...items.map(i => Math.abs(i[1])));
      $('bars').innerHTML = items.map(i => `<div class="bar"><span class="bl">${i[0]}</span><span class="bt"><i style="width:${Math.abs(i[1])/mx*100}%;background:${i[2]}"></i></span><span class="bv">${num(i[1], 0)} J</span></div>`).join('');
      const H = 230, L0 = 52, B = H - 28, T = 14, R0 = 570;
      const xm = Math.max(st.d, 1), pts = [];
      for(let i = 0; i <= 40; i++){ const x = xm*i/40; pts.push([x, Math.max(0, c.Ec0 + c.k*x)]); }
      const ym = Math.max(10, ...pts.map(p => p[1]));
      const sx = v => L0 + v/xm*(R0 - L0), sy = v => B - v/ym*(B - T);
      let gg = '';
      for(let i = 0; i <= 5; i++){ const xv = xm*i/5, yv = ym*i/5;
        gg += `<line x1="${sx(xv)}" y1="${T}" x2="${sx(xv)}" y2="${B}" class="gl gm"/><text x="${sx(xv)}" y="${H - 12}" class="tk" text-anchor="middle">${num(xv, 1)}</text>`;
        gg += `<line x1="${L0}" y1="${sy(yv)}" x2="${R0}" y2="${sy(yv)}" class="gl gm"/><text x="${L0 - 6}" y="${sy(yv) + 4}" class="tk" text-anchor="end">${num(yv, 0)}</text>`; }
      gg += `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${T}" x2="${L0}" y2="${B}" class="ax"/><text x="${R0}" y="${B - 6}" class="tk" text-anchor="end">x (m)</text><text x="${L0 + 6}" y="${T + 10}" class="tk">Ec (J)</text>`;
      gg += `<polyline fill="none" stroke="#2563eb" stroke-width="2.8" points="${pts.map(p => sx(p[0]) + ',' + sy(p[1])).join(' ')}"/>`;
      const xe = c.stop ? Math.min(c.xs, xm) : xm;
      gg += `<circle cx="${sx(xe)}" cy="${sy(Math.max(0, c.Ec0 + c.k*xe))}" r="5" fill="#e5484d"/>`;
      $('gE').innerHTML = gg;
      $('rd').innerHTML = `<span>Pente de Ec(x) : <b>${num(c.k, 1)} N</b> (F − f − m·g·sin α)</span>` + (c.k < 0 && st.v0 > 0 ? `<span>Arrêt au bout de <b>${num(c.xs, 2)} m</b></span>` : '');
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    [['sm','m'],['sF','F'],['sf','f'],['sa','a'],['sd','d'],['s0','v0']].forEach(([id, k]) => { $(id).oninput = e => { st[k] = +e.target.value; draw(); }; });
    draw();
  }
  /* ----- Simulation : gaz parfait sous piston (isochore, isobare, isotherme, adiabatique) ----- */
  function simGaz(root){
    const R = 8.31;
    const st = {mode:'iso', n:0.20, T1:300, V1:6, Vf:2, Tf:450, W:200};
    const num = (v, d = 1) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',');
    const MODES = [['iso', 'Isotherme'], ['isb', 'Isobare'], ['isc', 'Isochore'], ['adi', 'Adiabatique']];
    function calc(){
      const C = 1.5*st.n*R, P1 = st.n*R*st.T1/(st.V1*1e-3);   // P en Pa, C donnée (gaz monoatomique)
      let Vf = st.Vf, Tf = st.T1, W = 0, Q = 0, dU = 0, path = [];
      if(st.mode === 'iso'){ Tf = st.T1; dU = 0; const k = P1*st.V1;
        for(let i = 0; i <= 40; i++){ const v = st.V1 + (Vf - st.V1)*i/40; path.push([v, k/v]); }
        let a = 0; for(let i = 0; i < 400; i++){ const v0 = st.V1 + (Vf - st.V1)*i/400, v1 = st.V1 + (Vf - st.V1)*(i + 1)/400; a += (k/((v0 + v1)/2))*(v1 - v0)*1e-3; }
        W = -a; Q = -W; }
      else if(st.mode === 'isb'){ Tf = st.T1*Vf/st.V1; path = [[st.V1, P1], [Vf, P1]]; W = -P1*(Vf - st.V1)*1e-3; dU = C*(Tf - st.T1); Q = dU - W; }
      else if(st.mode === 'isc'){ Vf = st.V1; Tf = st.Tf; path = [[st.V1, P1], [st.V1, P1*Tf/st.T1]]; W = 0; dU = C*(Tf - st.T1); Q = dU; }
      else { W = st.W; dU = W; Q = 0; Tf = st.T1 + dU/C; path = [[st.V1, P1], [Vf, st.n*R*Tf/(Vf*1e-3)]]; }
      const Pf = st.n*R*Tf/(Vf*1e-3);
      return {C, P1, Vf, Tf, Pf, W, Q, dU, path};
    }
    const DEF = [
      {q:'En isotherme, comprime le gaz pour que la pression finale dépasse 3×10⁵ Pa.', ok:() => st.mode === 'iso' && calc().Pf > 3e5},
      {q:'En isobare, obtiens ΔU > 0 avec un travail W négatif (détente).', ok:() => { const c = calc(); return st.mode === 'isb' && c.dU > 0 && c.W < 0; }},
      {q:'En isochore, trouve la température finale qui donne Q = −300 J (±15 J).', ok:() => st.mode === 'isc' && Math.abs(calc().Q + 300) <= 15},
      {q:'En adiabatique, obtiens une élévation de température d\'au moins 100 K.', ok:() => st.mode === 'adi' && calc().Tf - st.T1 >= 100}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Transformation<select id="sMode" style="margin-left:6px;padding:4px 8px;border-radius:8px">${MODES.map(m => `<option value="${m[0]}">${m[1]}</option>`).join('')}</select></label>
        <label>Quantité de matière n = <b id="vn"></b><input type="range" id="sn" min="0.05" max="0.5" step="0.01" value="${st.n}"></label>
        <label>Température initiale T₁ = <b id="vT"></b><input type="range" id="sT" min="250" max="400" step="5" value="${st.T1}"></label>
        <label>Volume initial V₁ = <b id="vV"></b><input type="range" id="sV" min="2" max="10" step="0.5" value="${st.V1}"></label>
        <label id="lVf">Volume final V_f = <b id="vVf"></b><input type="range" id="sVf" min="1" max="12" step="0.5" value="${st.Vf}"></label>
        <label id="lTf">Température finale T_f = <b id="vTf"></b><input type="range" id="sTf" min="200" max="600" step="5" value="${st.Tf}"></label>
        <label id="lW">Travail reçu W = <b id="vW"></b><input type="range" id="sW" min="-300" max="400" step="10" value="${st.W}"></label>
      </div>
      <div class="sim-out"><div>W<br><b id="oW"></b></div><div>Q<br><b id="oQ"></b></div><div>ΔU<br><b id="oU"></b></div></div>
      <div class="sim-g"><div class="sim-gt">Diagramme de Clapeyron P = f(V) (aire sous la courbe = |W|)</div><svg id="gP" viewBox="0 0 600 240"></svg></div>
      <div class="sim-g"><div class="sim-gt">Bilan : W, Q et ΔU</div><div id="bars" class="bars"></div></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Premier principe : ΔU = W + Q (reçu = positif, cédé = négatif). Isotherme d'un gaz parfait : ΔU = 0 donc Q = −W. Isochore : W = 0 donc ΔU = Q. Isobare : W = −P·ΔV. Adiabatique : Q = 0 donc ΔU = W. Ici le gaz a la capacité thermique C = 3nR/2 (donnée).</p>
    </div>`;
    const $ = id => root.querySelector('#' + id);
    function draw(){
      const c = calc();
      $('vn').textContent = num(st.n, 2) + ' mol'; $('vT').textContent = st.T1 + ' K'; $('vV').textContent = num(st.V1) + ' L';
      $('vVf').textContent = num(st.Vf) + ' L'; $('vTf').textContent = st.Tf + ' K'; $('vW').textContent = st.W + ' J';
      $('lVf').style.display = st.mode === 'isc' ? 'none' : ''; $('lTf').style.display = st.mode === 'isc' ? '' : 'none'; $('lW').style.display = st.mode === 'adi' ? '' : 'none';
      $('oW').textContent = num(c.W, 0) + ' J'; $('oQ').textContent = num(c.Q, 0) + ' J'; $('oU').textContent = num(c.dU, 0) + ' J';
      const items = [['W', c.W, '#e5484d'], ['Q', c.Q, '#2563eb'], ['ΔU', c.dU, '#0d9488']];
      const mx = Math.max(1, ...items.map(i => Math.abs(i[1])));
      $('bars').innerHTML = items.map(i => `<div class="bar"><span class="bl">${i[0]}</span><span class="bt"><i style="width:${Math.abs(i[1])/mx*100}%;background:${i[2]}"></i></span><span class="bv">${num(i[1], 0)} J</span></div>`).join('');
      const H = 240, L0 = 60, B = H - 30, T = 14, R0 = 570;
      const vs = c.path.map(p => p[0]), ps = c.path.map(p => p[1]/1e5);
      const vm = Math.max(12, ...vs) * 1.02, pm = Math.max(1, ...ps) * 1.15;
      const sx = v => L0 + v/vm*(R0 - L0), sy = p => B - p/pm*(B - T);
      let g = '';
      for(let i = 0; i <= 6; i++){ const xv = vm*i/6, yv = pm*i/6;
        g += `<line x1="${sx(xv)}" y1="${T}" x2="${sx(xv)}" y2="${B}" class="gl gm"/><text x="${sx(xv)}" y="${H - 14}" class="tk" text-anchor="middle">${num(xv, 0)}</text>`;
        g += `<line x1="${L0}" y1="${sy(yv)}" x2="${R0}" y2="${sy(yv)}" class="gl gm"/><text x="${L0 - 6}" y="${sy(yv) + 4}" class="tk" text-anchor="end">${num(yv, 1)}</text>`; }
      g += `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${T}" x2="${L0}" y2="${B}" class="ax"/><text x="${R0}" y="${B - 6}" class="tk" text-anchor="end">V (L)</text><text x="${L0 + 6}" y="${T + 10}" class="tk">P (bar)</text>`;
      const poly = c.path.map(p => sx(p[0]) + ',' + sy(p[1]/1e5));
      if(st.mode === 'iso' || st.mode === 'isb') g += `<polygon fill="rgba(37,99,235,.18)" stroke="none" points="${sx(c.path[0][0])},${B} ${poly.join(' ')} ${sx(c.path[c.path.length - 1][0])},${B}"/>`;
      g += `<polyline fill="none" stroke="#2563eb" stroke-width="2.8" ${st.mode === 'adi' ? 'stroke-dasharray="6 4"' : ''} points="${poly.join(' ')}"/>`;
      g += `<circle cx="${sx(c.path[0][0])}" cy="${sy(c.path[0][1]/1e5)}" r="5" fill="#16a34a"/><text x="${sx(c.path[0][0]) + 8}" y="${sy(c.path[0][1]/1e5) - 6}" class="tk">1</text>`;
      const L = c.path[c.path.length - 1];
      g += `<circle cx="${sx(L[0])}" cy="${sy(L[1]/1e5)}" r="5" fill="#e5484d"/><text x="${sx(L[0]) + 8}" y="${sy(L[1]/1e5) - 6}" class="tk">2</text>`;
      $('gP').innerHTML = g;
      $('rd').innerHTML = `<span>État 1 : <b>${num(c.P1/1e5, 2)} bar</b>, ${num(st.V1)} L, ${st.T1} K</span><span>État 2 : <b>${num(c.Pf/1e5, 2)} bar</b>, ${num(c.Vf)} L, ${num(c.Tf, 0)} K</span>` + (st.mode === 'adi' ? '<span>Adiabatique : le chemin entre 1 et 2 est en pointillés (non précisé) ; W et ΔU sont donnés par ton choix de W.</span>' : '');
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('sMode').onchange = e => { st.mode = e.target.value; draw(); };
    [['sn','n'],['sT','T1'],['sV','V1'],['sVf','Vf'],['sTf','Tf'],['sW','W']].forEach(([id, k]) => { $(id).oninput = e => { st[k] = +e.target.value; draw(); }; });
    draw();
  }
  /* ----- Simulation : transfert d'énergie dans un circuit (loi de Joule, maison, ligne) ----- */
  function simJoule(root){
    const AP = [['Radiateur', 1500, 4], ['Four', 2000, 1], ['Bouilloire', 2200, 0.2], ['Lave-linge', 1000, 1], ['Réfrigérateur', 150, 10], ['Téléviseur', 100, 4], ['Lampes', 60, 5]];
    const st = {mode:'ohm', U:12, R:24, t:10, cal:16, on:[4, 6], P:20, V:20, r:4}, UM = 230, PX = 1.2;
    const num = (v, d = 1) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',');
    const E = v => v >= 1e6 ? num(v/1e6, 2) + ' MJ' : v >= 1000 ? num(v/1000, 2) + ' kJ' : num(v, 0) + ' J';
    const ohm = () => { const I = st.U/st.R, P = st.U*I; return {I, P, W:P*st.t*60}; };
    const mai = () => { const P = st.on.reduce((s, i) => s + AP[i][1], 0), I = P/UM; return {P, I, off:I > st.cal, W:st.on.reduce((s, i) => s + AP[i][1]*AP[i][2]/1000, 0)}; };
    const lig = () => { const I = st.P*1000/st.V, pj = st.r*I*I/1e6, k = pj/st.P; return {I, pj, k}; };
    const DEF = [
      {q:'Conducteur ohmique : obtiens une puissance comprise entre 9,8 et 10,2 W.', ok:() => st.mode === 'ohm' && Math.abs(ohm().P - 10) <= 0.2},
      {q:'Maison : allume au moins quatre appareils sans dépasser le calibre de 16 A.', ok:() => st.mode === 'mai' && st.cal === 16 && st.on.length >= 4 && !mai().off},
      {q:'Maison : provoque la coupure du disjoncteur.', ok:() => st.mode === 'mai' && mai().off},
      {q:'Ligne : transporte au moins 50 MW avec moins de 1 % de pertes.', ok:() => st.mode === 'lig' && st.P >= 50 && lig().k < 0.01}
    ];
    const sl = (id, lab, a, b, s) => `<label id="l${id}">${lab} = <b id="v${id}"></b><input type="range" data-k="${id}" min="${a}" max="${b}" step="${s}" value="${st[id]}"></label>`;
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Situation<select id="sM"><option value="ohm">Conducteur ohmique et loi de Joule</option><option value="mai">Appareils d'une maison (230 V)</option><option value="lig">Ligne de transport</option></select></label>
        ${sl('U', 'Tension U', 1, 24, 0.5)}${sl('R', 'Résistance R', 5, 100, 1)}${sl('t', 'Durée', 1, 60, 1)}
        <label id="lcal">Calibre du disjoncteur<select id="sC"><option value="10">10 A</option><option value="16" selected>16 A</option><option value="25">25 A</option></select></label>
        <div id="lon">${AP.map((a, i) => `<label style="display:flex;align-items:center;gap:8px;margin:7px 0"><input type="checkbox" data-a="${i}" style="width:18px;height:18px;flex:none"${st.on.includes(i) ? ' checked' : ''}><span>${a[0]} : ${a[1]} W, ${num(a[2], a[2] % 1 ? 1 : 0)} h par jour</span></label>`).join('')}</div>
        ${sl('P', 'Puissance fournie', 5, 100, 5)}${sl('V', 'Tension de la ligne', 10, 400, 5)}${sl('r', 'Résistance de la ligne', 1, 20, 1)}
      </div>
      <div class="sim-out"><div><span id="n1"></span><br><b id="o1"></b></div><div><span id="n2"></span><br><b id="o2"></b></div><div><span id="n3"></span><br><b id="o3"></b></div></div>
      <div class="sim-g"><div class="sim-gt" id="g1"></div><svg id="sv" viewBox="0 0 600 250"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">${fmt('Conducteur ohmique : P = R·I^{2} = {{U^{2}|R}} et W = P·Δt. Maison : les appareils sont en dérivation ; I = {{P|U}}. Prix supposé : 1,20 DH le kWh. Ligne : pertes r·I^{2}, avec I = {{P|U}}. Modèle simple en courant continu.')}</p>
    </div>`;
    const $ = id => root.querySelector('#' + id), out = a => a.forEach(([n, o], i) => { $('n' + (i + 1)).textContent = n; $('o' + (i + 1)).textContent = o; });
    const axes = (xm, ym, nx, ny, xl, yl, d) => { let s = ''; for(let i = 0; i <= nx; i++){ const x = 60 + i/nx*500; s += `<line x1="${x}" x2="${x}" y1="30" y2="212" class="gl gm"/><text x="${x}" y="230" class="tk" text-anchor="middle">${num(xm*i/nx, xm/nx % 1 ? 1 : 0)}</text>`; } for(let i = 0; i <= ny; i++){ const y = 212 - i/ny*182; s += `<line x1="60" x2="560" y1="${y}" y2="${y}" class="gl gm"/><text x="54" y="${y + 4}" class="tk" text-anchor="end">${num(ym*i/ny, d)}</text>`; } return s + `<line x1="60" x2="560" y1="212" y2="212" class="ax"/><line x1="60" x2="60" y1="30" y2="212" class="ax"/><text x="66" y="22" class="tk">${yl}</text><text x="560" y="247" class="tk" text-anchor="end">${xl}</text>`; };
    const nice = v => { const p = Math.pow(10, Math.floor(Math.log10(v))), m = v/p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10)*p; };
    function draw(){
      const M = st.mode;
      Object.entries({U:'ohm', R:'ohm', t:'ohm', cal:'mai', on:'mai', P:'lig', V:'lig', r:'lig'}).forEach(([k, m]) => { $('l' + k).style.display = m === M ? '' : 'none'; });
      Object.entries({U:' V', R:' Ω', t:' min', P:' MW', V:' kV', r:' Ω'}).forEach(([k, u]) => { $('v' + k).textContent = String(st[k]).replace('.', ',') + u; });
      if(M === 'ohm'){
        const c = ohm(), ym = nice(st.U*st.U/st.R*1.05), X = u => 60 + u/24*500, Y = p => 212 - p/ym*182, f = u => u*u/st.R, um = Math.min(24, Math.sqrt(ym*st.R));
        out([['Intensité I', num(c.I, 3) + ' A'], ['Puissance P', num(c.P, 2) + ' W'], ['Énergie thermique', E(c.W)]]);
        $('g1').textContent = 'Puissance en fonction de la tension, pour la résistance choisie';
        let s = axes(24, ym, 6, 5, 'U (V)', 'P (W)', ym/5 >= 1 ? 0 : ym/5 >= 0.1 ? 1 : 2), d = ''; for(let i = 0; i <= 60; i++) d += (i ? 'L' : 'M') + X(um*i/60).toFixed(1) + ',' + Y(f(um*i/60)).toFixed(1);
        s += `<path d="${d}" fill="none" stroke="#e5484d" stroke-width="3"/><line x1="${X(st.U)}" x2="${X(st.U)}" y1="${Y(c.P)}" y2="212" stroke="#f59e0b" stroke-dasharray="5 4"/><line x1="60" x2="${X(st.U)}" y1="${Y(c.P)}" y2="${Y(c.P)}" stroke="#f59e0b" stroke-dasharray="5 4"/><circle cx="${X(st.U)}" cy="${Y(c.P)}" r="7" fill="#f59e0b" stroke="#fff" stroke-width="2"/>`;
        $('sv').innerHTML = s;
        $('rd').innerHTML = `<span>U·I = <b>${num(c.P, 2)} W</b></span><span>R·I² = <b>${num(st.R*c.I*c.I, 2)} W</b></span><span>Si U double, P est multipliée par 4.</span>`;
      } else if(M === 'mai'){
        const c = mai();
        out([['Puissance totale', num(c.P/1000, 2) + ' kW'], ['Intensité', num(c.I, 1) + ' A'], ['Énergie par jour', num(c.W, 2) + ' kWh']]);
        $('g1').textContent = c.off ? 'Disjoncteur ouvert : intensité trop grande' : 'Intensité dans chaque appareil';
        const sc = 420/45, x0 = 130, L = x0 + st.cal*sc; let s = '';
        AP.forEach((a, i) => { const y = 14 + i*23, o = st.on.includes(i); s += `<text x="${x0 - 8}" y="${y + 13}" class="tk" text-anchor="end">${a[0]}</text>${o ? `<rect x="${x0}" y="${y}" width="${Math.max(2, a[1]/UM*sc)}" height="17" rx="3" fill="${c.off ? '#94a3b8' : '#2563eb'}"/>` : ''}<text x="${x0 + (o ? a[1]/UM*sc : 0) + 7}" y="${y + 13}" class="tk">${o ? num(a[1]/UM, 2) + ' A' : 'éteint'}</text>`; });
        s += `<text x="${x0 - 8}" y="201" class="tk" text-anchor="end" style="font-weight:700">Total</text><rect x="${x0}" y="184" width="${Math.max(1, c.I*sc)}" height="24" rx="3" fill="${c.off ? '#e5484d' : '#16a34a'}"/><line x1="${L}" x2="${L}" y1="176" y2="216" stroke="#f59e0b" stroke-width="3"/><text x="${L}" y="234" class="tk" text-anchor="middle">calibre ${st.cal} A</text><line x1="${x0}" x2="${x0}" y1="8" y2="216" class="ax"/>`;
        $('sv').innerHTML = s;
        $('rd').innerHTML = `<span>${c.off ? '<b>Le disjoncteur coupe le circuit.</b>' : 'Il reste <b>' + num(st.cal - c.I, 1) + ' A</b> disponibles.'}</span><span>30 jours : <b>${num(c.W*30, 0)} kWh</b>, environ <b>${num(c.W*30*PX, 0)} DH</b></span>`;
      } else {
        const c = lig(), no = c.k >= 1, X = v => 60 + v/400*500, Y = k => 212 - Math.min(k, 0.5)/0.5*182;
        out([['Intensité', num(c.I, 0) + ' A'], ['Puissance perdue', no ? '—' : num(c.pj, 2) + ' MW'], ['Pertes', no ? 'impossible' : num(c.k*100, c.k < 0.1 ? 2 : 1) + ' %']]);
        $('g1').textContent = 'Pourcentage de puissance perdue en fonction de la tension';
        let s = axes(400, 50, 8, 5, 'U (kV)', 'pertes (%)', 0), d = ''; const v0 = Math.sqrt(st.r*st.P/0.5); for(let i = 0; i <= 90; i++){ const v = v0 + (400 - v0)*i/90; d += (i ? 'L' : 'M') + X(v).toFixed(1) + ',' + Y(st.r*st.P/(v*v)).toFixed(1); }
        s += `<path d="${d}" fill="none" stroke="#e5484d" stroke-width="3"/><circle cx="${X(st.V)}" cy="${Y(c.k)}" r="7" fill="#f59e0b" stroke="#fff" stroke-width="2"/>`;
        $('sv').innerHTML = s;
        $('rd').innerHTML = no ? '<span><b>Tension trop faible</b> : la ligne ne peut pas transporter cette puissance.</span>' : `<span>Puissance à l'arrivée : <b>${num(st.P - c.pj, 2)} MW</b></span><span>Si U est multipliée par 10, les pertes sont divisées par 100.</span>`;
      }
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('sM').onchange = e => { st.mode = e.target.value; draw(); };
    $('sC').onchange = e => { st.cal = +e.target.value; draw(); };
    root.querySelectorAll('input[data-k]').forEach(i => { i.oninput = () => { st[i.dataset.k] = +i.value; draw(); }; });
    root.querySelectorAll('input[data-a]').forEach(i => { i.onchange = () => { st.on = [...root.querySelectorAll('input[data-a]:checked')].map(x => +x.dataset.a); draw(); }; });
    draw();
  }

  // Comportement global d'un circuit : générateur (E, r), récepteur (E', r') et associations
  function simAimant(root){
    const st = {mode:'so', a:5, b:3, t:60, h:25, x:15, l:30}, D = Math.PI/180;
    const num = (v, d = 1) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',');
    const som = () => { const x = st.a + st.b*Math.cos(st.t*D), y = st.b*Math.sin(st.t*D), B = Math.hypot(x, y); return {x, y, B, k:B < 1e-6 ? null : Math.atan2(y, x)/D}; };
    const bou = () => ({k:Math.atan2(st.x, st.h)/D, B:Math.hypot(st.x, st.h)});
    const ter = () => { const h = 31*Math.cos(st.l*D), v = 62*Math.sin(st.l*D); return {h, v, B:Math.hypot(h, v), I:Math.atan2(v, h)/D}; };
    const DEF = [
      {q:'Deux aimants : annule le champ au point M.', ok:() => st.mode === 'so' && st.a > 0 && st.b > 0 && som().B < 1e-6},
      {q:'Deux aimants : obtiens B = B_{1} = B_{2}, sans annuler les champs.', ok:() => st.mode === 'so' && st.a > 0 && st.a === st.b && Math.abs(som().B - st.a) < 1e-6},
      {q:'Boussole : fais dévier l\'aiguille de 45°.', ok:() => st.mode === 'bo' && st.x === st.h},
      {q:'Champ terrestre : trouve la latitude magnétique où l\'inclinaison vaut 60°, à 0,5° près.', ok:() => st.mode === 'te' && Math.abs(ter().I - 60) <= 0.5}
    ];
    const sl = (id, lab, a, b, s) => `<label id="l${id}">${lab} = <b id="v${id}"></b><input type="range" data-k="${id}" min="${a}" max="${b}" step="${s}" value="${st[id]}"></label>`;
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Situation<select id="sM"><option value="so">Champs de deux aimants</option><option value="bo">Boussole et aimant</option><option value="te">Champ magnétique terrestre</option></select></label>
        ${sl('a', 'Champ B₁', 0, 10, 0.5)}${sl('b', 'Champ B₂', 0, 10, 0.5)}${sl('t', 'Angle entre les deux champs', 0, 180, 5)}
        ${sl('h', 'Composante horizontale terrestre', 5, 40, 1)}${sl('x', "Champ de l'aimant", 0, 80, 1)}${sl('l', 'Latitude magnétique nord', 0, 90, 0.5)}
      </div>
      <div class="sim-out"><div><span id="n1"></span><br><b id="o1"></b></div><div><span id="n2"></span><br><b id="o2"></b></div><div><span id="n3"></span><br><b id="o3"></b></div></div>
      <div class="sim-g"><div class="sim-gt" id="g1"></div><svg id="sv" viewBox="0 0 600 270"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">${fmt("Le champ résultant est la somme vectorielle des champs. Boussole : tan α = {{B_{a}|B_{H}}}. Champ terrestre : modèle simple où la Terre se comporte comme un aimant droit ; les valeurs réelles sont un peu différentes.")}</p>
    </div>`;
    const $ = id => root.querySelector('#' + id), out = a => a.forEach(([n, o], i) => { $('n' + (i + 1)).textContent = n; $('o' + (i + 1)).textContent = o; });
    const ar = (x, y, k, L, c, t, w = 4) => { if(L < 2) return ''; const h = Math.min(14, L*0.6), u = Math.cos(k*D), v = -Math.sin(k*D), X = x + u*L, Y = y + v*L, a = X - u*h, b = Y - v*h; return `<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${c}" stroke-width="${w}"/><path d="M${X},${Y}L${a - v*h*0.45},${b + u*h*0.45}L${a + v*h*0.45},${b - u*h*0.45}Z" fill="${c}"/>` + (t ? `<text x="${X + u*16}" y="${Y + v*16 + 5}" class="tk" text-anchor="middle" style="fill:${c};font-weight:800;font-size:15px">${t}</text>` : ''); };
    const ndl = (x, y, k, s) => `<g transform="translate(${x} ${y}) rotate(${-k})"><path d="M0,-${s*0.22}L${s},0L0,${s*0.22}Z" fill="#dc2626"/><path d="M0,-${s*0.22}L-${s},0L0,${s*0.22}Z" fill="#cbd5e1" stroke="#64748b"/><circle r="4" fill="#fff" stroke="#475569" stroke-width="2"/></g>`;
    const mag = (x, y, k) => `<g transform="translate(${x} ${y}) rotate(${-k})"><rect x="-40" y="-13" width="40" height="26" fill="#93c5fd" stroke="#334155"/><rect y="-13" width="40" height="26" fill="#fca5a5" stroke="#334155"/></g><text x="${x + 20*Math.cos(k*D)}" y="${y - 20*Math.sin(k*D) + 5}" text-anchor="middle" style="font-weight:800;font-size:14px;fill:#1f2937">N</text><text x="${x - 20*Math.cos(k*D)}" y="${y + 20*Math.sin(k*D) + 5}" text-anchor="middle" style="font-weight:800;font-size:14px;fill:#1f2937">S</text>`;
    const arc = (x, y, r, a, b, c) => Math.abs(b - a) < 2 ? '' : `<path d="M${x + r*Math.cos(a*D)},${y - r*Math.sin(a*D)}A${r},${r} 0 ${Math.abs(b - a) > 180 ? 1 : 0} ${b > a ? 0 : 1} ${x + r*Math.cos(b*D)},${y - r*Math.sin(b*D)}" fill="none" stroke="${c}" stroke-width="2"/>`;
    const ln = (x, y, X, Y) => `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="#94a3b8" stroke-dasharray="5 4" stroke-width="1.5"/>`;
    const tx = (x, y, s, a = 'middle') => `<text x="${x}" y="${y}" class="tk" text-anchor="${a}">${s}</text>`;
    function draw(){
      const M = st.mode;
      Object.entries({a:'so', b:'so', t:'so', h:'bo', x:'bo', l:'te'}).forEach(([k, m]) => { $('l' + k).style.display = m === M ? '' : 'none'; });
      Object.entries({a:' mT', b:' mT', t:'°', h:' µT', x:' µT', l:'°'}).forEach(([k, u]) => { $('v' + k).textContent = num(st[k], 'abl'.includes(k) ? 1 : 0) + u; });
      if(M === 'so'){
        const c = som(), x = 250, y = 232, e = 14.5, p = x + c.x*e, q = y - c.y*e;
        out([['Champ résultant B', num(c.B, 2) + ' mT'], ['Angle avec B₁', c.k === null ? '—' : num(c.k, 1) + '°'], ['B₁ + B₂ (valeurs)', num(st.a + st.b, 1) + ' mT']]);
        $('g1').textContent = c.k === null ? 'Champ nul en M : les deux champs se compensent' : "L'aiguille en M prend la direction du champ résultant";
        $('sv').innerHTML = ln(40, y, 560, y) + mag(70, y, 0) + ln(x + st.a*e, y, p, q) + ln(x + st.b*e*Math.cos(st.t*D), y - st.b*e*Math.sin(st.t*D), p, q) + (c.k === null ? '' : ndl(x, y, c.k, 26)) + ar(x, y, 0, st.a*e, '#2563eb', 'B₁') + ar(x, y, st.t, st.b*e, '#16a34a', 'B₂') + ar(x, y, c.k || 0, c.B*e, '#e5484d', 'B', 5) + arc(x, y, 40, 0, st.t, '#7c3aed') + `<circle cx="${x}" cy="${y}" r="4" fill="#1f2937"/>` + tx(x, y + 24, 'M');
        $('rd').innerHTML = `<span>Composante suivant B₁ : <b>${num(c.x, 2)} mT</b></span><span>Composante perpendiculaire : <b>${num(c.y, 2)} mT</b></span><span>Angle : <b>${st.t}°</b>${st.t === 0 ? ', même sens' : st.t === 180 ? ', sens contraires' : st.t === 90 ? ', perpendiculaires' : ''}</span>`;
      } else if(M === 'bo'){
        const c = bou(), x = 330, y = 150, e = 100/Math.max(st.h, st.x, 25);
        out([['Déviation α', num(c.k, 1) + '°'], ['Champ horizontal total', num(c.B, 1) + ' µT'], ['tan α', num(st.x/st.h, 2)]]);
        $('g1').textContent = 'Boussole vue de dessus : le champ de l’aimant est dirigé vers l’est';
        $('sv').innerHTML = `<circle cx="${x}" cy="${y}" r="108" class="gl" style="fill:#f59e0b1c;stroke:#b45309;stroke-width:4"/>` + tx(x + 62, 36, 'nord magnétique', 'start') + tx(x + 128, y + 30, 'E') + tx(x - 122, y + 5, 'O') + (st.x ? mag(174 - 110*(1 - st.x/80), y, 0) : '') + ndl(x, y, 90 - c.k, 88) + ln(x, y - st.h*e, x + st.x*e, y - st.h*e) + ln(x + st.x*e, y, x + st.x*e, y - st.h*e) + ar(x, y, 90, st.h*e, '#16a34a', 'B<tspan font-size="11" dy="4">H</tspan>') + ar(x, y, 0, st.x*e, '#2563eb', 'B<tspan font-size="11" dy="4">a</tspan>') + arc(x, y, 34, 90, 90 - c.k, '#7c3aed');
        $('rd').innerHTML = `<span>Terre : <b>${st.h} µT</b> vers le nord magnétique</span><span>Aimant : <b>${st.x} µT</b> vers l’est</span>${st.x > 5*st.h ? '<span>L’angle se rapproche de 90° sans l’atteindre.</span>' : ''}`;
      } else {
        const c = ter(), x = 150, y = 140, r = 92, k = st.l, X = x + r*Math.cos(k*D), Y = y - r*Math.sin(k*D), u = 390, v = 60, e = 2.6;
        out([['Inclinaison I', num(c.I, 1) + '°'], ['Champ terrestre', num(c.B, 1) + ' µT'], ['Composante horizontale', num(c.h, 1) + ' µT']]);
        $('g1').textContent = 'À gauche : le lieu choisi ; à droite : le champ dans le plan vertical du lieu';
        $('sv').innerHTML = `<circle cx="${x}" cy="${y}" r="${r}" fill="#3b82f622" stroke="#2563eb" stroke-width="2.5"/>` + mag(x, y, -90) + ln(x - 110, y, x + 110, y) + tx(x - 60, y - 6, 'équateur') + tx(x, 30, 'pôle sud magnétique') + ar(X, Y, k + 90 + c.I, c.B*0.95, '#e5484d', '') + `<circle cx="${X}" cy="${Y}" r="6" fill="#f59e0b" stroke="#fff" stroke-width="2"/>`
          + ln(u - 60, v, u + 170, v) + tx(u + 170, v - 10, 'horizontale, vers le nord', 'end') + ln(u + c.h*e, v, u + c.h*e, v + c.v*e) + ln(u, v + c.v*e, u + c.h*e, v + c.v*e) + ar(u, v, 0, c.h*e, '#16a34a', 'B<tspan font-size="11" dy="4">H</tspan>') + ar(u, v, -90, c.v*e, '#2563eb', c.h < 6 ? '' : 'B<tspan font-size="11" dy="4">V</tspan>') + ar(u, v, -c.I, c.B*e, '#e5484d', 'B', 5) + arc(u, v, 30, 0, -c.I, '#7c3aed');
        $('rd').innerHTML = `<span>Composante verticale : <b>${num(c.v, 1)} µT</b></span><span>${c.h < 6 ? 'La boussole est <b>presque inutilisable</b> ici.' : st.l === 0 ? 'Équateur magnétique : le champ est <b>horizontal</b>.' : 'La boussole suit seulement la composante horizontale.'}</span>`;
      }
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('sM').onchange = e => { st.mode = e.target.value; draw(); };
    root.querySelectorAll('input[data-k]').forEach(i => { i.oninput = () => { st[i.dataset.k] = +i.value; draw(); }; });
    draw();
  }
  function simCourant(root){
    const st = {mode:'fi', i:5, d:4, a:6, b:6, x:6, n:400, l:40, s:2, N:20, R:10, c:0.1}, mu = 4e-7*Math.PI, D = Math.PI/180, W = 12;
    const num = (v, d = 1) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',').replace('-', '−');
    const fil = () => 20*st.i/st.d;                                  // µT
    const duo = () => { const p = 20*st.a/st.x, q = -20*st.b/(W - st.x); return {p, q, B:p + q}; }; // µT, > 0 vers le haut
    const sol = () => mu*st.n/(st.l/100)*st.s*1e3;                    // mT
    const bob = () => { const B = mu*st.N*st.c/(2*st.R/100)*1e6; return {B, k:Math.atan(B/20)/D}; };
    const DEF = [
      {q:'Fil : obtiens exactement 40 µT à 5,0 cm du fil.', ok:() => st.mode === 'fi' && Math.abs(st.d - 5) < 1e-6 && Math.abs(Math.abs(fil()) - 40) < 0.01},
      {q:'Deux fils : avec I₁ = 6,0 A et I₂ = 2,0 A, place M où le champ est nul.', ok:() => st.mode === 'de' && st.a === 6 && st.b === 2 && Math.abs(duo().B) < 0.01},
      {q:'Solénoïde : obtiens 5,0 mT (à 0,05 mT près) avec une intensité de 2,0 A au maximum.', ok:() => st.mode === 'so' && Math.abs(st.s) <= 2 && Math.abs(Math.abs(sol()) - 5) <= 0.05},
      {q:'Bobine et boussole : fais dévier l\'aiguille de 45° vers l\'ouest, à 1° près.', ok:() => st.mode === 'bo' && Math.abs(bob().k + 45) <= 1}
    ];
    const sl = (id, lab, a, b, s) => `<label id="l${id}">${lab} = <b id="v${id}"></b><input type="range" data-k="${id}" min="${a}" max="${b}" step="${s}" value="${st[id]}"></label>`;
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Circuit<select id="sM"><option value="fi">Fil rectiligne</option><option value="de">Deux fils parallèles</option><option value="so">Solénoïde</option><option value="bo">Bobine plate et boussole</option></select></label>
        ${sl('i', 'Intensité I', -10, 10, 0.5)}${sl('d', 'Distance d', 1, 12, 0.5)}
        ${sl('a', 'Intensité I₁', -10, 10, 0.5)}${sl('b', 'Intensité I₂', -10, 10, 0.5)}${sl('x', 'Distance de M au fil 1', 1, 11, 0.25)}
        ${sl('n', 'Nombre de spires N', 50, 1000, 10)}${sl('l', 'Longueur L', 20, 60, 1)}${sl('s', 'Intensité I', -5, 5, 0.1)}
        ${sl('N', 'Nombre de spires N', 1, 50, 1)}${sl('R', 'Rayon R', 5, 20, 0.5)}${sl('c', 'Intensité I', -0.5, 0.5, 0.01)}
      </div>
      <div class="sim-out"><div><span id="n1"></span><br><b id="o1"></b></div><div><span id="n2"></span><br><b id="o2"></b></div><div><span id="n3"></span><br><b id="o3"></b></div></div>
      <div class="sim-g"><div class="sim-gt" id="g1"></div><svg id="sv" viewBox="0 0 600 270"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">${fmt("Fil : B = {{µ_{0}·I|2π·d}}. Bobine plate : B = {{µ_{0}·N·I|2R}}. Solénoïde long : B = µ_{0}·{{N|L}}·I. Le champ terrestre est négligé, sauf avec la boussole (B_{H} = 20 µT).")}</p>
    </div>`;
    const $ = id => root.querySelector('#' + id), out = a => a.forEach(([n, o], i) => { $('n' + (i + 1)).textContent = n; $('o' + (i + 1)).textContent = o; });
    const hd = (x, y, k, c = '#1d4ed8', s = 1) => `<path transform="translate(${x} ${y}) rotate(${-k})" d="M${-6*s},${-5*s}L${7*s},0L${-6*s},${5*s}Z" fill="${c}"/>`;
    const ar = (x, y, k, L, c, t, w = 4) => { if(L < 2) return ''; const h = Math.min(14, L*0.6), u = Math.cos(k*D), v = -Math.sin(k*D), X = x + u*L, Y = y + v*L, a = X - u*h, b = Y - v*h; return `<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${c}" stroke-width="${w}"/><path d="M${X},${Y}L${a - v*h*0.45},${b + u*h*0.45}L${a + v*h*0.45},${b - u*h*0.45}Z" fill="${c}"/>` + (t ? `<text x="${X + u*16}" y="${Y + v*16 + 5}" text-anchor="middle" style="fill:${c};font-weight:800;font-size:15px">${t}</text>` : ''); };
    const ndl = (x, y, k, s) => `<g transform="translate(${x} ${y}) rotate(${-k})"><path d="M0,-${s*0.24}L${s},0L0,${s*0.24}Z" fill="#dc2626"/><path d="M0,-${s*0.24}L-${s},0L0,${s*0.24}Z" fill="#cbd5e1" stroke="#64748b"/><circle r="3" fill="#fff" stroke="#475569" stroke-width="1.5"/></g>`;
    const sec = (x, y, i, r = 13, c = '#c2570c') => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${c}" stroke-width="3"/>` + (i > 0 ? `<circle cx="${x}" cy="${y}" r="${r*0.3}" fill="${c}"/>` : i < 0 ? `<path d="M${x - r*0.6},${y - r*0.6}L${x + r*0.6},${y + r*0.6}M${x - r*0.6},${y + r*0.6}L${x + r*0.6},${y - r*0.6}" stroke="${c}" stroke-width="3"/>` : '');
    const tx = (x, y, s, a = 'middle', c = '') => `<text x="${x}" y="${y}" class="tk" text-anchor="${a}" style="font-size:13px;${c}">${s}</text>`;
    const ln = (x, y, X, Y) => `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="#94a3b8" stroke-dasharray="5 4" stroke-width="1.5"/>`;
    const VU = {fi:'id', de:'abx', so:'nls', bo:'NRc'};
    function draw(){
      const M = st.mode;
      'idabxnlsNRc'.split('').forEach(k => { $('l' + k).style.display = VU[M].includes(k) ? '' : 'none'; $('v' + k).textContent = num(st[k], {n:0, N:0, l:0, x:2, c:2}[k] ?? 1) + ({i:' A', a:' A', b:' A', s:' A', c:' A', d:' cm', x:' cm', l:' cm', R:' cm'}[k] || ''); });
      const sg = v => v > 0 ? 1 : v < 0 ? -1 : 0;
      if(M === 'fi'){
        const B = fil(), x = 200, y = 135, e = 26, s = sg(st.i), X = x + st.d*e;
        out([['Champ en M', num(Math.abs(B), 1) + ' µT'], ['Sens en M', s ? (s > 0 ? 'vers le haut' : 'vers le bas') : '—'], ['Produit B·d', num(Math.abs(B)*st.d/100, 1) + ' µT·m']]);
        $('g1').textContent = s ? (s > 0 ? 'Fil vu en coupe : le courant vient vers nous' : "Fil vu en coupe : le courant va vers l'arrière") : 'Pas de courant : pas de champ';
        $('sv').innerHTML = (s ? [35, 65, 95, 125].map((r, k) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#3b82f6" stroke-width="1.6"/>` + hd(x + r*Math.cos((110 + 45*k)*D), y - r*Math.sin((110 + 45*k)*D), 110 + 45*k + 90*s)).join('') : '') + ln(x, y, X, y) + (s ? [[180, 95], [270, 95]].map(([a, r]) => ndl(x + r*Math.cos(a*D), y - r*Math.sin(a*D), a + 90*s, 20)).join('') : '') + ar(X, y, 90*s, Math.min(118, Math.abs(B)*1.1), '#e5484d', 'B', 5) + sec(x, y, s) + `<circle cx="${X}" cy="${y}" r="5" fill="#1f2937"/>` + tx(X + 16, y + (s > 0 ? 18 : -8), 'M');
        $('rd').innerHTML = `<span>Terre : environ <b>47 µT</b></span><span>${Math.abs(B) > 47 ? 'Ici, le champ du fil est <b>plus grand</b> que celui de la Terre.' : 'Ici, le champ du fil est <b>plus petit</b> que celui de la Terre.'}</span>`;
      } else if(M === 'de'){
        const c = duo(), x = 120, y = 140, e = 30, X = x + st.x*e, k = 100/Math.max(60, Math.abs(c.p), Math.abs(c.q), Math.abs(c.B));
        out([['Champ total en M', num(Math.abs(c.B), 1) + ' µT'], ['B₁ (fil 1)', num(Math.abs(c.p), 1) + ' µT'], ['B₂ (fil 2)', num(Math.abs(c.q), 1) + ' µT']]);
        $('g1').textContent = Math.abs(c.B) < 0.01 ? 'Champ nul en M' : 'Deux fils distants de 12 cm, vus en coupe';
        $('sv').innerHTML = ln(60, y, 540, y) + sec(x, y, sg(st.a)) + sec(x + W*e, y, sg(st.b)) + tx(x, y + 34, 'fil 1') + tx(x + W*e, y + 34, 'fil 2') + ar(X - 9, y, 90*sg(c.p), Math.abs(c.p)*k, '#2563eb', 'B₁') + ar(X + 9, y, 90*sg(c.q), Math.abs(c.q)*k, '#16a34a', 'B₂') + ar(X, y, 90*sg(c.B), Math.abs(c.B) < 0.01 ? 0 : Math.abs(c.B)*k, '#e5484d', '', 5) + `<circle cx="${X}" cy="${y}" r="5" fill="#1f2937"/>` + tx(X, y + (c.B < 0 ? -12 : 22), 'M');
        $('rd').innerHTML = `<span>${sg(st.a)*sg(st.b) > 0 ? 'Courants de même sens : les champs sont <b>opposés</b> entre les fils.' : sg(st.a)*sg(st.b) < 0 ? 'Courants de sens contraires : les champs <b>s’ajoutent</b> entre les fils.' : 'Un seul fil crée un champ.'}</span><span>Flèche rouge : champ total.</span>`;
      } else if(M === 'so'){
        const B = sol(), s = sg(st.s), w = st.l*7, x = 300, y = 125, h = 52, m = Math.max(5, Math.round(st.n/40)), p = k => x - w/2 + k*w/(m - 1);
        out([['Champ à l’intérieur', num(Math.abs(B), 2) + ' mT'], ['n = N ÷ L', num(st.n/st.l*100, 0) + ' m⁻¹'], ['Face nord', s ? (s > 0 ? 'à droite' : 'à gauche') : '—']]);
        $('g1').textContent = s ? 'Le champ est uniforme à l’intérieur, loin des extrémités' : 'Pas de courant : pas de champ';
        const tl = Array.from({length:m}, (_, k) => k);
        $('sv').innerHTML = tl.map(k => `<path d="M${p(k)},${y - h}A11,${h} 0 0 0 ${p(k)},${y + h}" fill="none" stroke="#d6a77a" stroke-width="2"/>`).join('') + (s ? [-26, 0, 26].map(j => `<line x1="${x - w/2 - 22}" y1="${y + j}" x2="${x + w/2 + 22}" y2="${y + j}" stroke="#3b82f6" stroke-width="${1 + Math.min(3, Math.abs(B)/4)}"/>` + [-0.25, 0.25].map(z => hd(x + z*w, y + j, s > 0 ? 0 : 180)).join('')).join('') + ndl(x + s*(w/2 + 48), y, s > 0 ? 0 : 180, 22) : '') + tl.map(k => `<path d="M${p(k)},${y - h}A11,${h} 0 0 1 ${p(k)},${y + h}" fill="none" stroke="#b45309" stroke-width="3"/>`).join('') + (s ? [1, m >> 1, m - 2].map(k => hd(p(k) + 11, y + 13, s > 0 ? -90 : 90, '#dc2626')).join('') + tx(x - w/2 - 14, y - h - 8, s > 0 ? 'S' : 'N', 'middle', 'font-weight:800;font-size:18px') + tx(x + w/2 + 18, y - h - 8, s > 0 ? 'N' : 'S', 'middle', 'font-weight:800;font-size:18px') : '') + `<line x1="${x - w/2}" y1="222" x2="${x + w/2}" y2="222" stroke="#64748b" stroke-width="1.5"/>` + tx(x, 242, 'L = ' + st.l + ' cm');
        $('rd').innerHTML = `<span>Flèches rouges : courant sur la partie visible.</span><span>${m < st.n ? 'Le dessin ne montre que ' + m + ' spires sur ' + st.n + '.' : ''}</span>`;
      } else {
        const c = bob(), x = 300, y = 140, e = 78/Math.max(20, Math.abs(c.B), 20);
        out([['Déviation α', num(Math.abs(c.k), 1) + '°'], ['Champ de la bobine', num(Math.abs(c.B), 1) + ' µT'], ['Sens de la déviation', c.B > 0 ? 'vers l’est' : c.B < 0 ? 'vers l’ouest' : '—']]);
        $('g1').textContent = 'Vue de dessus : le plan de la bobine contient la direction nord-sud';
        $('sv').innerHTML = `<rect x="${x - 7}" y="24" width="14" height="232" rx="6" fill="#fdba74" stroke="#b45309" stroke-width="2"/>` + `<circle cx="${x}" cy="${y}" r="88" fill="#fffbebd9" stroke="#92400e" stroke-width="3"/>` + tx(x, y - 94, 'N', 'middle', 'font-weight:800') + tx(x + 100, y + 5, 'E') + tx(x - 100, y + 5, 'O') + ndl(x, y, 90 - c.k, 74) + ar(x, y, 90, 20*e, '#16a34a', '') + ar(x, y, c.B > 0 ? 0 : 180, Math.abs(c.B)*e, '#2563eb', '') + tx(440, 50, 'vert : champ terrestre 20 µT', 'start', 'fill:#16a34a;font-size:12px') + tx(440, 70, 'bleu : champ de la bobine', 'start', 'fill:#2563eb;font-size:12px');
        $('rd').innerHTML = `<span>tan α = <b>${num(Math.abs(c.B)/20, 2)}</b></span><span>${Math.abs(c.B) > 60 ? 'α se rapproche de 90° sans l’atteindre.' : ''}</span>`;
      }
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('sM').onchange = e => { st.mode = e.target.value; draw(); };
    root.querySelectorAll('input[data-k]').forEach(i => { i.oninput = () => { st[i.dataset.k] = +i.value; draw(); }; });
    draw();
  }
  function simLaplace(root){
    const st = {mode:'ra', i:4, l:10, b:-0.2, j:3, c:-0.2, m:20, k:5, a:60, u:0.8, f:20}, D = Math.PI/180;
    const num = (v, d = 1) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',').replace('-', '−');
    const ra = () => -st.i*st.b*st.l*10;                              // mN, > 0 vers la droite
    const su = () => { const F = -st.j*st.c*50; return {F, t:Math.atan(F/(st.m*10))/D}; };   // L = 5 cm, F en mN, > 0 vers la droite
    const an = () => st.k*Math.sin(st.a*D)*20;                        // L = 10 cm, B = 0,20 T ; > 0 vers l'arrière
    const mo = () => { const F = 100*st.u*0.04*0.25; return {F, M:F*0.03*Math.cos(st.f*D)*1e3}; };  // N = 100 ; moment en mN·m
    const DEF = [
      {q:'Rails : obtiens exactement 60 mN vers la gauche.', ok:() => st.mode === 'ra' && Math.abs(ra() + 60) < 0.01},
      {q:'Tige suspendue : obtiens une déviation de 45° (à 0,5° près) avec une masse de 20 g ou plus.', ok:() => st.mode === 'su' && st.m >= 20 && Math.abs(Math.abs(su().t) - 45) <= 0.5},
      {q:'Angle : avec I = 5,0 A, divise la force maximale par 2.', ok:() => st.mode === 'an' && Math.abs(st.k) === 5 && Math.abs(Math.abs(an()) - 50) < 0.5},
      {q:'Moteur : trouve la position où le moment est nul alors que le courant passe.', ok:() => st.mode === 'mo' && st.u !== 0 && Math.abs(mo().M) < 0.01}
    ];
    const sl = (id, lab, a, b, s) => `<label id="l${id}">${lab} = <b id="v${id}"></b><input type="range" data-k="${id}" min="${a}" max="${b}" step="${s}" value="${st[id]}"></label>`;
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Montage<select id="sM"><option value="ra">Rails de Laplace</option><option value="su">Tige suspendue</option><option value="an">Angle entre le fil et B</option><option value="mo">Moteur</option></select></label>
        ${sl('i', 'Intensité I (de M vers N si I > 0)', -10, 10, 0.5)}${sl('l', 'Distance entre les rails', 5, 20, 1)}${sl('b', 'Champ B (⊙ si B > 0)', -0.5, 0.5, 0.05)}
        ${sl('j', 'Intensité I (⊙ si I > 0)', -10, 10, 0.5)}${sl('c', 'Champ B (vers le haut si B > 0)', -0.5, 0.5, 0.05)}${sl('m', 'Masse de la tige', 5, 40, 1)}
        ${sl('k', 'Intensité I', -5, 5, 0.5)}${sl('a', 'Angle α', 0, 180, 5)}
        ${sl('u', 'Intensité I', -1, 1, 0.1)}${sl('f', 'Angle du plan de la bobine avec B', 0, 180, 5)}
      </div>
      <div class="sim-out"><div><span id="n1"></span><br><b id="o1"></b></div><div><span id="n2"></span><br><b id="o2"></b></div><div><span id="n3"></span><br><b id="o3"></b></div></div>
      <div class="sim-g"><div class="sim-gt" id="g1"></div><svg id="sv" viewBox="0 0 600 270"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">${fmt("F = I·L·B·sin α. Rails : tige de 50 g, sans frottement, courant constant. Tige suspendue : 5,0 cm dans le champ, g = 10 N·kg^{−1}. Angle : L = 10 cm, B = 0,20 T. Moteur : 100 spires, côtés de 4,0 cm distants de 3,0 cm, B = 0,25 T, collecteur non représenté.")}</p>
    </div>`;
    const $ = id => root.querySelector('#' + id), out = a => a.forEach(([n, o], i) => { $('n' + (i + 1)).textContent = n; $('o' + (i + 1)).textContent = o; });
    const hd = (x, y, k, c = '#7c2d12', s = 1.6) => `<path transform="translate(${x} ${y}) rotate(${-k})" d="M${-6*s},${-5*s}L${7*s},0L${-6*s},${5*s}Z" fill="${c}"/>`;
    const ar = (x, y, k, L, c, t, w = 5) => { if(L < 2) return ''; const h = Math.min(15, L*0.6), u = Math.cos(k*D), v = -Math.sin(k*D), X = x + u*L, Y = y + v*L, a = X - u*h, b = Y - v*h; return `<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${c}" stroke-width="${w}"/><path d="M${X},${Y}L${a - v*h*0.5},${b + u*h*0.5}L${a + v*h*0.5},${b - u*h*0.5}Z" fill="${c}"/>` + (t ? `<text x="${X + u*17}" y="${Y + v*17 + 5}" text-anchor="middle" style="fill:${c};font-weight:800;font-size:16px">${t}</text>` : ''); };
    const sec = (x, y, i, r = 13, c = '#c2570c', f = '#fff') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${c}" stroke-width="${r > 8 ? 3 : 1.6}"/>` + (i > 0 ? `<circle cx="${x}" cy="${y}" r="${r*0.3}" fill="${c}"/>` : i < 0 ? `<path d="M${x - r*0.6},${y - r*0.6}L${x + r*0.6},${y + r*0.6}M${x - r*0.6},${y + r*0.6}L${x + r*0.6},${y - r*0.6}" stroke="${c}" stroke-width="${r > 8 ? 3 : 1.6}"/>` : '');
    const tx = (x, y, s, c = '', a = 'middle') => `<text x="${x}" y="${y}" class="tk" text-anchor="${a}" style="font-size:14px;${c}">${s}</text>`;
    const ln = (x, y, X, Y, c = '#475569', w = 4, d = '') => `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${d}"/>`;
    const VU = {ra:'ilb', su:'jcm', an:'ka', mo:'uf'}, sg = v => v > 1e-9 ? 1 : v < -1e-9 ? -1 : 0;
    function draw(){
      const M = st.mode;
      'ilbjcmkauf'.split('').forEach(k => { $('l' + k).style.display = VU[M].includes(k) ? '' : 'none'; $('v' + k).textContent = num(st[k], {b:2, c:2, l:0, m:0, a:0, f:0}[k] ?? 1) + {i:' A', j:' A', k:' A', u:' A', l:' cm', b:' T', c:' T', m:' g', a:'°', f:'°'}[k]; });
      if(M === 'ra'){
        const F = ra(), s = sg(F), h = st.l*8, y = 135 - h/2, Y = 135 + h/2, x = 300, v = Math.sqrt(2*Math.abs(F)/1e3*0.4/0.05), i = sg(st.i);
        out([['Force de Laplace', num(Math.abs(F), 0) + ' mN'], ['Sens', s ? (s > 0 ? 'vers la droite' : 'vers la gauche') : '—'], ['Vitesse après 40 cm', num(v, 2) + ' m·s⁻¹']]);
        $('g1').textContent = s ? 'Rails vus de dessus : la tige est poussée ' + (s > 0 ? 'vers la droite' : 'vers la gauche') : 'Pas de force : la tige reste immobile';
        let g = `<rect x="150" y="18" width="380" height="234" rx="8" fill="#eff6ff" stroke="#93c5fd"/>`; if(st.b) for(let a = 175; a < 520; a += 47) for(let b = 40; b < 245; b += 38) if(!(Math.abs(a - x - 18) < 14 && (Math.abs(b - y + 11) < 15 || Math.abs(b - Y - 13) < 15))) g += sec(a, b, sg(st.b), 6.5, '#60a5fa', 'none');
        $('sv').innerHTML = g + ln(70, y, 560, y) + ln(70, Y, 560, Y) + ln(70, y, 70, Y, '#1f2937', 2) + `<circle cx="70" cy="135" r="17" fill="#fff" stroke="#1f2937" stroke-width="2"/>` + tx(70, 140, 'G', 'font-weight:800') + ln(x, y - 9, x, Y + 9, '#b45309', 9) + tx(x + 18, y - 6, 'M', 'font-weight:800') + tx(x + 18, Y + 18, 'N', 'font-weight:800') + (i ? hd(x, y + 14, -90*i) + hd(112, y, i > 0 ? 0 : 180) + hd(112, Y, i > 0 ? 180 : 0) : '') + ar(x, 135, s > 0 ? 0 : 180, s ? 34 + Math.min(150, Math.abs(F)*0.3) : 0, '#e5484d', 'F');
        $('rd').innerHTML = `<span>Travail sur 40 cm : <b>${num(Math.abs(F)*0.4, 1)} mJ</b></span><span>Inverse I, puis B : que fait la force ?</span>`;
      } else if(M === 'su'){
        const c = su(), x = 300, l = 150, X = x + l*Math.sin(c.t*D), Y = 24 + l*Math.cos(c.t*D), s = sg(c.F), k = 0.17, up = st.c > 0;
        out([['Force de Laplace', num(Math.abs(c.F), 1) + ' mN'], ['Poids', num(st.m*10, 0) + ' mN'], ['Déviation θ', num(Math.abs(c.t), 1) + '°']]);
        $('g1').textContent = s ? 'Tige vue en bout : elle s’écarte ' + (s > 0 ? 'vers la droite' : 'vers la gauche') : 'Pas de force : les fils restent verticaux';
        $('sv').innerHTML = (st.c ? [60, 120, 480, 540].map(a => ar(a, up ? 235 : 95, up ? 90 : -90, 140, '#93c5fd', '', 3)).join('') + tx(35, 120, 'B', 'fill:#2563eb;font-weight:800;font-size:16px') : '') + ln(230, 24, 370, 24, '#1f2937', 4) + ln(x, 24, x, 215, '#94a3b8', 1.5, '6 5') + ln(x, 24, X, Y, '#1f2937', 2) + ar(X, Y, -90, st.m*10*k + 12, '#16a34a', 'P') + ar(X, Y, s > 0 ? 0 : 180, s ? Math.min(230, Math.abs(c.F)*k + 12) : 0, '#e5484d', 'F') + sec(X, Y, sg(st.j));
        $('rd').innerHTML = `<span>tan θ = <b>${num(Math.abs(c.F)/(st.m*10), 2)}</b></span><span>${Math.abs(c.t) > 60 ? 'θ se rapproche de 90° sans l’atteindre.' : ''}</span>`;
      } else if(M === 'an'){
        const F = an(), s = sg(F), x = 210, y = 135, l = 92, u = Math.cos(st.a*D), v = -Math.sin(st.a*D), X = t => 400 + t, P = [];
        for(let t = 0; t <= 180; t += 4) P.push(`${X(t)},${230 - Math.abs(st.k)*20*Math.sin(t*D)*1.7}`);
        out([['Force de Laplace', num(Math.abs(F), 1) + ' mN'], ['Sens', s ? (s > 0 ? 'vers l’arrière ⊗' : 'vers nous ⊙') : '—'], ['sin α', num(Math.sin(st.a*D), 2)]]);
        $('g1').textContent = s ? 'La force est perpendiculaire à la feuille' : 'Force nulle' + (st.k ? ' : le fil est parallèle à B' : ' : pas de courant');
        $('sv').innerHTML = [60, 110, 160, 210].map(b => ar(60, b, 0, 300, '#93c5fd', '', 3)).join('') + tx(48, 54, 'B', 'fill:#2563eb;font-weight:800;font-size:16px') + ln(x - l*u, y - l*v, x + l*u, y + l*v, '#b45309', 9) + (st.k ? hd(x + 55*u*sg(st.k), y + 55*v*sg(st.k), st.a + (st.k > 0 ? 0 : 180)) : '') + (s ? sec(x, y, -s, 14, '#e5484d') + tx(x + 26, y + 26, 'F', 'fill:#e5484d;font-weight:800;font-size:16px') : '') + ln(400, 230, 584, 230, '#64748b', 1.5) + ln(400, 230, 400, 45, '#64748b', 1.5) + tx(490, 252, 'α de 0° à 180°') + tx(408, 40, 'F', 'fill:#e5484d;font-weight:800', 'start') + `<polyline points="${P.join(' ')}" fill="none" stroke="#e5484d" stroke-width="2.5"/>` + `<circle cx="${X(st.a)}" cy="${230 - Math.abs(F)*1.7}" r="6" fill="#1f2937"/>`;
        $('rd').innerHTML = `<span>Force maximale pour cette intensité : <b>${num(Math.abs(st.k)*20, 0)} mN</b></span><span>Deux angles donnent la même valeur : α et 180° − α.</span>`;
      } else {
        const c = mo(), x = 300, y = 135, r = 72, a = st.f*D, p = [x + r*Math.cos(a), y - r*Math.sin(a)], z = [x - r*Math.cos(a), y + r*Math.sin(a)], i = sg(st.u), t = sg(Math.abs(c.M) < 0.01 ? 0 : c.M), pol = (k, f, n) => `<path d="M${x + k*260},25H${x + k*110}A110,110 0 0 ${k > 0 ? 1 : 0} ${x + k*110},245H${x + k*260}Z" fill="${f}" stroke="#1f2937" stroke-width="2"/>` + tx(x + k*238, 142, n, 'font-weight:800;font-size:22px');
        out([['Force sur chaque côté', num(Math.abs(c.F), 2) + ' N'], ['Moment du couple', num(Math.abs(c.M), 1) + ' mN·m'], ['Rotation', t ? (t > 0 ? '↺ sens inverse des aiguilles' : '↻ sens des aiguilles') : '—']]);
        $('g1').textContent = i ? (t ? 'Les deux forces forment un couple' : 'Forces sur la même droite : moment nul') : 'Pas de courant : pas de force';
        $('sv').innerHTML = pol(-1, '#fca5a5', 'N') + pol(1, '#93c5fd', 'S') + [85, 135, 185].map(b => ar(x - 88, b, 0, 176, '#bfdbfe', '', 3)).join('') + ln(p[0], p[1], z[0], z[1], '#64748b', 4) + `<circle cx="${x}" cy="${y}" r="6" fill="#1f2937"/>` + (i ? ar(p[0], p[1], 90*i, 44, '#e5484d', '') + ar(z[0], z[1], -90*i, 44, '#e5484d', '') : '') + sec(p[0], p[1], i) + sec(z[0], z[1], -i);
        $('rd').innerHTML = `<span>${st.f > 90 && i ? 'Après 90°, le couple a changé de sens : le collecteur doit inverser le courant.' : 'Augmente l’angle au-delà de 90° et regarde le sens de rotation.'}</span>`;
      }
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('sM').onchange = e => { st.mode = e.target.value; draw(); };
    root.querySelectorAll('input[data-k]').forEach(i => { i.oninput = () => { st[i.dataset.k] = +i.value; draw(); }; });
    draw();
  }
  function simChampE(root){
    const st = {mode:'co', a:4, b:-4, d:4, x:0, y:3, c:40, e:1, m:2, n:3, g:2}, D = Math.PI/180;
    const num = (v, d = 1) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',').replace('-', '−');
    const co = () => 90*st.a*st.b/(st.d*st.d);                         // µN ; charges en nC, d en cm ; > 0 : répulsion
    const ch = () => [[-5, 0, st.a], [5, 0, st.b]];
    const fE = (x, y, q) => { let u = 0, v = 0; for(const [X, Y, Q] of q){ const p = x - X, w = y - Y, r = Math.hypot(p, w)**3; if(r < 1e-6) return [0, 0]; u += Q*p/r; v += Q*w/r; } return [u*9e4, v*9e4]; };   // N/C
    const pe = () => { const F = st.c*st.e*0.1; return {F, t:Math.atan(F/(st.m*10))/D}; };   // mN ; E en 10⁵ N/C
    const go = () => ({F:st.n*1.6*st.g, P:32});                        // 10⁻¹⁵ N ; masse 3,2·10⁻¹⁵ kg ; E en 10⁴ N/C, > 0 vers le bas ; charge négative
    const DEF = [
      {q:'Coulomb : obtiens une attraction de 90 µN, avec d ≥ 3 cm.', ok:() => st.mode === 'co' && st.d >= 3 && Math.abs(co() + 90) < 0.01},
      {q:'Deux charges positives différentes : place M au point où le champ est nul.', ok:() => st.mode === 'de' && st.a > 0 && st.b > 0 && st.a !== st.b && Math.hypot(...fE(st.x, st.y, ch())) < 1},
      {q:'Pendule : obtiens une déviation de 45° (à 0,5° près) vers la gauche.', ok:() => st.mode === 'pe' && Math.abs(pe().t + 45) <= 0.5},
      {q:'Goutte : maintiens immobile une goutte qui porte 5 électrons en excès.', ok:() => st.mode === 'go' && st.n === 5 && Math.abs(go().F - 32) < 0.01}
    ];
    const sl = (id, lab, a, b, s) => `<label id="l${id}">${lab} = <b id="v${id}"></b><input type="range" data-k="${id}" min="${a}" max="${b}" step="${s}" value="${st[id]}"></label>`;
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Situation<select id="sM"><option value="co">Force entre deux charges</option><option value="de">Champ de deux charges</option><option value="pe">Pendule dans un champ uniforme</option><option value="go">Goutte entre deux plaques</option></select></label>
        ${sl('a', 'Charge q<sub>A</sub>', -10, 10, 1)}${sl('b', 'Charge q<sub>B</sub>', -10, 10, 1)}${sl('d', 'Distance d', 2, 10, 0.5)}
        ${sl('x', 'Abscisse de M', -9, 9, 0.5)}${sl('y', 'Ordonnée de M', -4, 4, 0.5)}
        ${sl('c', 'Charge de la boule', -80, 80, 5)}${sl('e', 'Champ E (vers la droite si E > 0)', -4, 4, 0.5)}${sl('m', 'Masse de la boule', 1, 5, 0.5)}
        ${sl('n', 'Électrons en excès', 0, 10, 1)}${sl('g', 'Champ E (vers le bas si E > 0)', -10, 20, 0.5)}
      </div>
      <div class="sim-out"><div><span id="n1"></span><br><b id="o1"></b></div><div><span id="n2"></span><br><b id="o2"></b></div><div><span id="n3"></span><br><b id="o3"></b></div></div>
      <div class="sim-g"><div class="sim-gt" id="g1"></div><svg id="sv" viewBox="0 0 600 270"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">${fmt("Charges ponctuelles, k = 9,0·10^{9} SI. Deux charges : AB = 10 cm, O est le milieu. Pendule : g = 10 N·kg^{−1}, champ horizontal. Goutte : masse 3,2·10^{−15} kg, frottements non étudiés. Les vecteurs ne sont pas tous à la même échelle.")}</p>
    </div>`;
    const $ = id => root.querySelector('#' + id), out = a => a.forEach(([n, o], i) => { $('n' + (i + 1)).textContent = n; $('o' + (i + 1)).textContent = o; });
    const sg = v => v > 1e-9 ? 1 : v < -1e-9 ? -1 : 0, col = q => q > 0 ? '#dc2626' : q < 0 ? '#2563eb' : '#94a3b8';
    const ln = (x, y, X, Y, c = '#475569', w = 4, d = '') => `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${d}"/>`;
    const tx = (x, y, s, c = '', a = 'middle') => `<text x="${x}" y="${y}" class="tk" text-anchor="${a}" style="font-size:14px;${c}">${s}</text>`;
    const ar = (x, y, k, L, c, t, w = 5) => { if(L < 2) return ''; const h = Math.min(14, L*0.6), u = Math.cos(k*D), v = -Math.sin(k*D), X = x + u*L, Y = y + v*L, a = X - u*h, b = Y - v*h; return `<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${c}" stroke-width="${w}"/><path d="M${X},${Y}L${a - v*h*0.5},${b + u*h*0.5}L${a + v*h*0.5},${b - u*h*0.5}Z" fill="${c}"/>` + (t ? `<text x="${X + u*15}" y="${Y + v*15 + 5}" text-anchor="middle" style="fill:${c};font-weight:800;font-size:16px">${t}</text>` : ''); };
    const ca = (x, y, q, l, r = 15) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col(q)}" stroke="#0f172a" stroke-width="1.5"/>` + (q ? ln(x - r*0.5, y, x + r*0.5, y, '#fff', 3) + (q > 0 ? ln(x, y - r*0.5, x, y + r*0.5, '#fff', 3) : '') : '') + (l ? tx(x, y + r + 17, l, `font-weight:800;fill:${col(q)}`) : '');
    const sci = v => { if(v < 1) return '0'; const e = Math.floor(Math.log10(+v.toPrecision(2))); return num(v/10**e, 1) + '·10' + String(e).replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]); };
    function lines(q){                                                 // lignes de champ ; unité : cm, 1 cm = 26 px
      const mx = Math.max(Math.abs(q[0][2]), Math.abs(q[1][2])); if(!mx) return '';
      const op = q[0][2]*q[1][2] < 0, src = q.filter(k => k[2] && (!op || k === (Math.abs(q[0][2]) >= Math.abs(q[1][2]) ? q[0] : q[1]))); let s = '', h = '';
      for(const [X, Y, Q] of src){ const N = Math.max(3, Math.round(16*Math.abs(Q)/mx)), z = Q > 0 ? 1 : -1;
        for(let k = 0; k < N; k++){ const a = (k + 0.5)*2*Math.PI/N; let x = X + 0.3*Math.cos(a), y = Y + 0.3*Math.sin(a); const p = [];
          for(let i = 0; i < 420; i++){ p.push([300 + x*26, 135 - y*26]); let [u, v] = fE(x, y, q), n = Math.hypot(u, v) || 1; const b = x + z*u/n*0.05, c = y + z*v/n*0.05; [u, v] = fE(b, c, q); n = Math.hypot(u, v) || 1; x += z*u/n*0.1; y += z*v/n*0.1; if(Math.abs(x) > 16 || Math.abs(y) > 9 || q.some(k => k[2]*Q < 0 && Math.hypot(k[0] - x, k[1] - y) < 0.3)) break; }
          s += `<polyline points="${p.map(k => k[0].toFixed(1) + ',' + k[1].toFixed(1)).join(' ')}" fill="none" stroke="#60a5fa" stroke-width="1.6"/>`;
          const j = Math.min(p.length - 1, 22), A = p[Math.max(0, j - 1)], B = p[j]; if(j > 4) h += `<path transform="translate(${B[0]} ${B[1]}) rotate(${Math.atan2(B[1] - A[1], B[0] - A[0])/D + (z < 0 ? 180 : 0)})" d="M-5,-4.500L6,0L-5,4.500Z" fill="#2563eb"/>`; } }
      return s + h;
    }
    const VU = {co:'abd', de:'abxy', pe:'cem', go:'ng'};
    function draw(){
      const M = st.mode;
      'abdxycemng'.split('').forEach(k => { $('l' + k).style.display = VU[M].includes(k) ? '' : 'none'; $('v' + k).textContent = ('abc'.includes(k) && st[k] > 0 ? '+' : '') + num(st[k], {a:0, b:0, c:0, n:0}[k] ?? 1) + {a:' nC', b:' nC', d:' cm', x:' cm', y:' cm', c:' nC', e:'·10⁵ N·C⁻¹', m:' g', n:'', g:'·10⁴ N·C⁻¹'}[k]; });
      if(M === 'co'){
        const F = co(), s = sg(F), p = st.d*22, x = 300 - p/2, X = 300 + p/2, L = s ? Math.min(s > 0 ? 125 : p/2 - 20, 16 + 9*Math.sqrt(Math.abs(F))/2) : 0;
        out([['Valeur de chaque force', num(Math.abs(F), 1) + ' µN'], ['Interaction', s ? (s > 0 ? 'répulsion' : 'attraction') : '—'], ['Champ de A en B', sci(Math.abs(st.a)*9e4/(st.d*st.d)) + ' N·C⁻¹']]);
        $('g1').textContent = s ? 'Deux forces opposées et de même valeur' : 'Une charge est nulle : pas de force';
        $('sv').innerHTML = ln(20, 125, 580, 125, '#cbd5e1', 1.5, '6 5') + ln(x, 190, X, 190, '#64748b', 1.5) + ln(x, 183, x, 197, '#64748b', 1.5) + ln(X, 183, X, 197, '#64748b', 1.5) + tx(300, 212, 'd = ' + num(st.d) + ' cm') + ca(x, 125, st.a, 'A') + ca(X, 125, st.b, 'B') + (L > 2 ? ar(x - s*15, 125, s > 0 ? 180 : 0, L, '#16a34a', s > 0 ? 'F' : '') + ar(X + s*15, 125, s > 0 ? 0 : 180, L, '#16a34a', s > 0 ? 'F' : '') : '');
        $('rd').innerHTML = `<span>À la distance 2d, la force vaudrait <b>${num(Math.abs(F)/4, 1)} µN</b> (4 fois moins).</span>`;
      } else if(M === 'de'){
        const q = ch(), [u, v] = fE(st.x, st.y, q), E = Math.hypot(u, v), on = q.some(k => Math.hypot(k[0] - st.x, k[1] - st.y) < 0.1), X = 300 + st.x*26, Y = 135 - st.y*26, L = e => e < 1 ? 0 : 24 + 14*Math.log10(1 + e/500), one = (k, t) => { const [a, b] = fE(st.x, st.y, [k]); return ar(X, Y, Math.atan2(b, a)/D, L(Math.hypot(a, b)), '#f59e0b', t, 3); };
        const mg = k => { const [a, b] = fE(st.x, st.y, [k]); return Math.hypot(a, b); };
        out(on ? [['Champ E en M', '—'], ['Champ de A', '—'], ['Champ de B', '—']] : [['Champ E en M', sci(E) + ' N·C⁻¹'], ['Champ de A', sci(mg(q[0])) + ' N·C⁻¹'], ['Champ de B', sci(mg(q[1])) + ' N·C⁻¹']]);
        $('g1').textContent = on ? 'M est sur une charge : le champ n’y est pas défini' : E < 1 ? 'Champ nul en M : les deux champs se compensent' : 'Vecteur E (vert) = somme des champs de A et de B (orange)';
        $('sv').innerHTML = lines(q) + ca(170, 135, st.a, 'A', 12) + ca(430, 135, st.b, 'B', 12) + (on ? '' : one(q[0], '') + one(q[1], '') + ar(X, Y, Math.atan2(v, u)/D, L(E), '#16a34a', 'E', 5)) + `<circle cx="${X}" cy="${Y}" r="5" fill="#0f172a"/>` + tx(X - 13, Y - 9, 'M', 'font-weight:800');
        $('rd').innerHTML = `<span>MA = <b>${num(Math.hypot(st.x + 5, st.y))} cm</b></span><span>MB = <b>${num(Math.hypot(st.x - 5, st.y))} cm</b></span>`;
      } else if(M === 'pe'){
        const c = pe(), s = sg(c.F), x = 300, l = 120, X = x + l*Math.sin(c.t*D), Y = 26 + l*Math.cos(c.t*D), z = sg(st.e), k = 2;
        out([['Force électrostatique', num(Math.abs(c.F), 1) + ' mN'], ['Poids', num(st.m*10, 0) + ' mN'], ['Déviation θ', num(Math.abs(c.t), 1) + '°']]);
        $('g1').textContent = s ? 'La boule s’écarte ' + (s > 0 ? 'vers la droite' : 'vers la gauche') + (st.c < 0 ? ' : F est contraire à E' : ' : F a le sens de E') : 'Pas de force électrostatique : le fil reste vertical';
        $('sv').innerHTML = (z ? [55, 105, 155, 205].map(b => ar(z > 0 ? 70 : 530, b, z > 0 ? 0 : 180, 460, '#dbeafe', '', 3)).join('') + tx(92, 46, 'E', 'fill:#2563eb;font-weight:800;font-size:16px') : '') + `<rect x="40" y="20" width="14" height="220" rx="3" fill="${z > 0 ? '#fca5a5' : z < 0 ? '#93c5fd' : '#cbd5e1'}" stroke="#1f2937"/><rect x="546" y="20" width="14" height="220" rx="3" fill="${z > 0 ? '#93c5fd' : z < 0 ? '#fca5a5' : '#cbd5e1'}" stroke="#1f2937"/>` + (z ? [60, 130, 200].map(b => tx(26, b + 5, z > 0 ? '+' : '−', 'font-weight:800;font-size:20px') + tx(574, b + 5, z > 0 ? '−' : '+', 'font-weight:800;font-size:20px')).join('') : '') + ln(262, 26, 338, 26, '#1f2937', 4) + ln(x, 26, x, 205, '#94a3b8', 1.5, '6 5') + ln(x, 26, X, Y, '#1f2937', 2) + ar(X, Y, -90, st.m*10*k, '#16a34a', 'P') + ar(X, Y, s > 0 ? 0 : 180, Math.min(150, Math.abs(c.F)*k + (s ? 8 : 0)), '#e5484d', 'F') + ca(X, Y, st.c, '', 12);
        $('rd').innerHTML = `<span>tan θ = <b>${num(Math.abs(c.F)/(st.m*10), 2)}</b></span><span>Si on double E, c’est tan θ qui double, pas θ.</span>`;
      } else {
        const c = go(), r = c.F - c.P, s = Math.abs(r) < 0.01 ? 0 : sg(r), z = sg(st.g), k = 1.8, y = 135 - s*16;
        out([['Force électrostatique', num(Math.abs(c.F), 1) + '·10⁻¹⁵ N'], ['Poids', num(c.P, 0) + '·10⁻¹⁵ N'], ['La goutte', s ? (s > 0 ? 'monte' : 'descend') : 'est immobile']]);
        $('g1').textContent = s ? (s > 0 ? 'La force vers le haut dépasse le poids' : 'Le poids l’emporte') : 'Équilibre : la force compense le poids';
        $('sv').innerHTML = `<rect x="110" y="18" width="380" height="12" rx="3" fill="${z > 0 ? '#fca5a5' : z < 0 ? '#93c5fd' : '#cbd5e1'}" stroke="#1f2937"/><rect x="110" y="240" width="380" height="12" rx="3" fill="${z > 0 ? '#93c5fd' : z < 0 ? '#fca5a5' : '#cbd5e1'}" stroke="#1f2937"/>` + (z ? tx(90, 30, z > 0 ? '+' : '−', 'font-weight:800;font-size:22px') + tx(90, 253, z > 0 ? '−' : '+', 'font-weight:800;font-size:22px') + [140, 200, 400, 460].map(a => ar(a, z > 0 ? 38 : 232, z > 0 ? -90 : 90, 192, '#bfdbfe', '', 3)).join('') + tx(158, 60, 'E', 'fill:#2563eb;font-weight:800;font-size:16px') : '') + ar(300, y, -90, 32*k, '#16a34a', 'P') + ar(300, y, c.F >= 0 ? 90 : -90, Math.min(c.F > 0 ? 100 : 105, Math.abs(c.F)*k), '#e5484d', 'F') + ca(300, y, st.n ? -1 : 0, '', 11);
        $('rd').innerHTML = `<span>q = <b>−${num(st.n*1.6, 1)}·10⁻¹⁹ C</b></span>` + (st.n ? `<span>Compare les deux flèches, puis règle E.</span>` : `<span>Goutte neutre : le champ n’a aucun effet.</span>`);
      }
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('sM').onchange = e => { st.mode = e.target.value; draw(); };
    root.querySelectorAll('input[data-k]').forEach(i => { i.oninput = () => { st[i.dataset.k] = +i.value; draw(); }; });
    draw();
  }
  function simAccel(root){
    const st = {mode:'ac', p:'e', U:500, u:400, d:4, x:2, y:1, k:600, B:1000, f:3, q:2, E:2, l:10, a:60}, D = Math.PI/180, e = 1.6e-19;
    const num = (v, d = 1) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',').replace('-', '−');
    const PA = {e:['électron', -1, 9.1e-31], p:['proton', 1, 1.67e-27], h:['noyau d’hélium', 2, 6.64e-27]};
    const sci = v => { if(!v) return '0'; const n = Math.floor(Math.log10(+v.toPrecision(2))); return num(v/10**n, 1) + '·10' + String(n).replace(/\d/g, c => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c]).replace('-', '⁻'); };
    const ac = () => { const [, z, m] = PA[st.p], E = Math.abs(z)*st.U; return {z, E, v:Math.sqrt(2*E*e/m)}; };       // eV, m/s
    const po = () => ({E:st.u/(st.d/100), V:st.u*Math.min(st.x, st.d)/st.d});                                       // V/m, V ; x compté depuis la plaque négative
    const fr = () => { const xs = Math.min(5, 5*st.k/st.B), x = Math.min(st.f, xs), Ep = st.B*x/5; return {xs, x, Ep, Ec:st.k - Ep, stop:st.k < st.B - 1e-9}; }; // proton, d = 5 cm
    const tr = () => st.q*st.E*st.l*Math.cos(st.a*D)*0.1;                                                            // µJ ; q en nC, E en 10⁴ V/m, AB en cm : 1e-9·1e4·1e-2 = 1e-7 J
    const DEF = [
      {q:'Accélérer : donne une énergie de 1,2 keV à un noyau d’hélium.', ok:() => st.mode === 'ac' && st.p === 'h' && Math.abs(ac().E - 1200) < 0.5},
      {q:'Potentiel : obtiens E = 1,0·10^{4} V·m^{−1} et V = 200 V en M.', ok:() => st.mode === 'po' && Math.abs(po().E - 1e4) < 1 && Math.abs(po().V - 200) < 0.5},
      {q:'Freiner : le proton doit s’arrêter exactement à 2,5 cm de A.', ok:() => st.mode === 'fr' && Math.abs(fr().xs - 2.5) < 0.001},
      {q:'Travail : trouve un travail nul avec une charge non nulle.', ok:() => st.mode === 'tr' && st.q !== 0 && Math.abs(tr()) < 1e-6}
    ];
    const sl = (id, lab, a, b, s) => `<label id="l${id}">${lab} = <b id="v${id}"></b><input type="range" data-k="${id}" min="${a}" max="${b}" step="${s}" value="${st[id]}"></label>`;
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Situation<select id="sM"><option value="ac">Accélérer une particule</option><option value="po">Potentiel et équipotentielles</option><option value="fr">Proton freiné : bilan d’énergie</option><option value="tr">Travail et direction du déplacement</option></select></label>
        <label id="lp">Particule<select id="sP">${Object.keys(PA).map(k => `<option value="${k}">${PA[k][0]}</option>`).join('')}</select></label>
        ${sl('U', 'Tension accélératrice U', 0, 2000, 50)}
        ${sl('u', 'Tension U', 0, 1000, 50)}${sl('d', 'Distance d entre les plaques', 2, 8, 0.5)}${sl('x', 'Distance de M à la plaque −', 0, 8, 0.25)}${sl('y', 'Hauteur de M', -3, 3, 0.5)}
        ${sl('k', 'Énergie cinétique en A', 100, 1500, 50)}${sl('B', 'Tension de freinage', 200, 2000, 50)}${sl('f', 'Distance parcourue', 0, 5, 0.1)}
        ${sl('q', 'Charge q', -5, 5, 1)}${sl('E', 'Champ E', 0.5, 5, 0.5)}${sl('l', 'Distance AB', 2, 14, 1)}${sl('a', 'Angle entre E et AB', 0, 180, 5)}
      </div>
      <div class="sim-out"><div><span id="n1"></span><br><b id="o1"></b></div><div><span id="n2"></span><br><b id="o2"></b></div><div><span id="n3"></span><br><b id="o3"></b></div></div>
      <div class="sim-g"><div class="sim-gt" id="g1"></div><svg id="sv" viewBox="0 0 600 270"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">${fmt("Champ uniforme entre les plaques, poids et frottements négligés. Particule accélérée : départ sans vitesse. V = 0 sur la plaque négative. e = 1,6·10^{−19} C ; masses : électron 9,1·10^{−31} kg, proton 1,67·10^{−27} kg, noyau d’hélium 6,64·10^{−27} kg.")}</p>
    </div>`;
    const $ = id => root.querySelector('#' + id), out = a => a.forEach(([n, o], i) => { $('n' + (i + 1)).textContent = n; $('o' + (i + 1)).textContent = o; });
    const RD = '#dc2626', BL = '#2563eb', GR = '#16a34a';
    const ln = (x, y, X, Y, c = '#475569', w = 4, d = '') => `<line x1="${x}" y1="${y}" x2="${X}" y2="${Y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-dasharray="${d}"/>`;
    const tx = (x, y, s, c = '', a = 'middle') => `<text x="${x}" y="${y}" class="tk" text-anchor="${a}" style="font-size:14px;${c}">${s}</text>`;
    const ar = (x, y, k, L, c, t, w = 5) => { if(L < 2) return ''; const h = Math.min(14, L*0.6), u = Math.cos(k*D), v = -Math.sin(k*D), X = x + u*L, Y = y + v*L, a = X - u*h, b = Y - v*h; return `<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="${c}" stroke-width="${w}"/><path d="M${X},${Y}L${a - v*h*0.5},${b + u*h*0.5}L${a + v*h*0.5},${b - u*h*0.5}Z" fill="${c}"/>` + (t ? `<text x="${X + u*15}" y="${Y + v*15 + 5}" text-anchor="middle" style="fill:${c};font-weight:800;font-size:16px">${t}</text>` : ''); };
    const ca = (x, y, q, r = 13) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${q > 0 ? RD : q < 0 ? BL : '#94a3b8'}" stroke="#0f172a" stroke-width="1.5"/>` + (q ? ln(x - r*0.5, y, x + r*0.5, y, '#fff', 3) + (q > 0 ? ln(x, y - r*0.5, x, y + r*0.5, '#fff', 3) : '') : '');
    const pl = (x, s, a = 30, h = 180, hole = 0) => { const c = s > 0 ? '#fca5a5' : s < 0 ? '#93c5fd' : '#cbd5e1', r = (y, k) => `<rect x="${x}" y="${y}" width="12" height="${k}" rx="3" fill="${c}" stroke="#1f2937"/>`; return hole ? r(a, h/2 - 17) + r(a + h/2 + 17, h/2 - 17) : r(a, h); };
    const sg = (x, s, a = 30, h = 180) => s ? [0.16, 0.84].map(k => tx(x, a + h*k + 6, s > 0 ? '+' : '−', `font-weight:800;font-size:20px;fill:${s > 0 ? RD : BL}`)).join('') : '';
    const VU = {ac:'pU', po:'udxy', fr:'kBf', tr:'qEla'};
    function draw(){
      const M = st.mode;
      'pUudxykBfqEla'.split('').forEach(k => { $('l' + k).style.display = VU[M].includes(k) ? '' : 'none'; if(k !== 'p') $('v' + k).textContent = (k === 'q' && st[k] > 0 ? '+' : '') + (k === 'x' ? num(Math.min(st.x, st.d), 2) : num(st[k], 'UukBqla'.includes(k) ? 0 : 1)) + {U:' V', u:' V', d:' cm', x:' cm', y:' cm', k:' eV', B:' V', f:' cm', q:' nC', E:'·10⁴ V·m⁻¹', l:' cm', a:'°'}[k]; });
      if(M === 'ac'){
        const c = ac(), z = c.z > 0 ? 1 : -1, L = c.v ? 20 + Math.min(70, 11*Math.log10(1 + c.v/1e4)) : 0, on = st.U > 0;
        out([['Énergie cinétique finale', c.E >= 1000 ? num(c.E/1000, 2) + ' keV' : num(c.E, 0) + ' eV'], ['En joules', sci(c.E*e) + ' J'], ['Vitesse finale', sci(c.v) + ' m·s⁻¹']]);
        $('g1').textContent = on ? 'La particule part de la plaque ' + (z > 0 ? '+' : '−') + ' : la force est ' + (z > 0 ? 'dans le sens de E' : 'contraire à E') : 'Pas de tension : pas de champ, la particule reste immobile';
        $('sv').innerHTML = (on ? [55, 90, 150, 185].map(y => ar(z > 0 ? 118 : 392, y, z > 0 ? 0 : 180, 274, '#bfdbfe', '', 3)).join('') + tx(255, 48, 'E', `fill:${BL};font-weight:800;font-size:16px`) + sg(84, z) + sg(424, -z) : '') + pl(98, on ? z : 0) + pl(398, on ? -z : 0, 30, 180, 1) + ln(125, 120, 580, 120, '#cbd5e1', 1.5, '6 5') + (on ? ar(130, 120, 0, 62, RD, 'F') + ar(470, 120, 0, L, GR, 'v') : '') + ca(130, 120, z) + (on ? ca(470, 120, z) : '') + tx(255, 240, 'U = ' + num(st.U, 0) + ' V');
        $('rd').innerHTML = `<span>Charge : <b>${c.z > 0 ? '+' : '−'}${Math.abs(c.z) > 1 ? Math.abs(c.z) : ''}e</b></span><span>Si on multiplie U par 4, la vitesse double.</span>`;
      } else if(M === 'po'){
        const c = po(), w = st.d*50, x0 = 300 - w/2, X1 = x0 + w, X = X1 - Math.min(st.x, st.d)*50, Y = 125 - st.y*24, on = st.u > 0, N = 4;
        out([['Champ E', sci(c.E) + ' V·m⁻¹'], ['Potentiel en M', num(c.V, 0) + ' V'], ['Énergie potentielle d’un proton', num(c.V, 0) + ' eV']]);
        $('g1').textContent = on ? 'Équipotentielles (pointillés) : perpendiculaires à E' : 'Tension nulle : même potentiel partout';
        $('sv').innerHTML = (on ? [52, 88, 162, 198].map(y => ar(x0 + 5, y, 0, w - 10, '#bfdbfe', '', 3)).join('') + sg(x0 - 27, 1, 35) + sg(X1 + 27, -1, 35) + [1, 2, 3].map(k => ln(x0 + w*k/N, 38, x0 + w*k/N, 214, '#b45309', 2, '6 5') + (w < 160 && k !== 2 ? '' : tx(x0 + w*k/N, 28, num(st.u*(N - k)/N, 0) + ' V', 'fill:#b45309;font-size:13px'))).join('') : '') + pl(x0 - 12, on ? 1 : 0, 35) + pl(X1, on ? -1 : 0, 35) + ln(X, 38, X, 214, GR, 2.5) + `<circle cx="${X}" cy="${Y}" r="6" fill="#0f172a"/>` + tx(X - 14, Y - 9, 'M', 'font-weight:800') + tx(x0 - 6, 236, num(st.u, 0) + ' V') + tx(X1 + 6, 236, '0 V') + tx(300, 260, 'd = ' + num(st.d) + ' cm');
        $('rd').innerHTML = `<span>Quand M monte ou descend, son potentiel <b>ne change pas</b>.</span>`;
      } else if(M === 'fr'){
        const c = fr(), x0 = 70, w = 280, X = x0 + 16 + c.x/5*(w - 32), end = c.x >= c.xs - 1e-9, H = v => v/1500*150, bar = (x, v, k, t) => `<rect x="${x}" y="${225 - H(v)}" width="42" height="${H(v)}" fill="${k}"/>` + tx(x + 21, 244, t, `font-weight:800;fill:${k}`) + tx(x + 21, 219 - H(v), num(v, 0), 'font-size:12px');
        out([['Énergie cinétique', num(c.Ec, 0) + ' eV'], ['Énergie potentielle', num(c.Ep, 0) + ' eV'], ['Énergie mécanique', num(st.k, 0) + ' eV']]);
        $('g1').textContent = c.stop ? (end ? 'Le proton s’arrête, puis il repart vers A' : 'Le proton n’atteindra pas B') : end ? 'Le proton atteint la plaque B' : 'Le proton a assez d’énergie pour atteindre B';
        $('sv').innerHTML = [55, 88, 152, 185].map(y => ar(x0 + w - 4, y, 180, w - 8, '#bfdbfe', '', 3)).join('') + sg(x0 - 27, -1) + sg(x0 + w + 27, 1) + pl(x0 - 12, -1, 30, 180, 1) + pl(x0 + w, 1) + tx(x0 - 6, 234, 'A', 'font-weight:800') + tx(x0 + w + 6, 234, 'B', 'font-weight:800') + (c.stop ? ln(x0 + 16 + c.xs/5*(w - 32), 38, x0 + 16 + c.xs/5*(w - 32), 202, '#b45309', 2, '6 5') + tx(x0 + 16 + c.xs/5*(w - 32), 256, 'arrêt : ' + num(c.xs, 2) + ' cm', 'fill:#b45309') : '') + ar(X, 120, 180, 46, RD, 'F') + (c.Ec > 1 ? ar(X, 120, 0, 18 + 40*Math.sqrt(c.Ec/1500), GR, 'v') : '') + ca(X, 120, 1, 12) + ln(405, 225, 590, 225, '#64748b', 2) + bar(412, c.Ec, RD, 'Ec') + bar(474, c.Ep, BL, 'Ep') + bar(536, st.k, GR, 'Em');
        $('rd').innerHTML = `<span>Distance parcourue : <b>${num(c.x, 1)} cm</b></span><span>Ec + Ep = Em reste constante.</span>`;
      } else {
        const W = tr(), s = Math.abs(W) < 1e-6 ? 0 : W > 0 ? 1 : -1, L = st.l*16, x = 300 - L*Math.cos(st.a*D)/2, y = 160 + 0*L, X = x + L*Math.cos(st.a*D), Y = 235 - L*Math.sin(st.a*D);
        out([['Travail de A à B', num(W, 2) + ' µJ'], ['Variation de Ep', num(-W, 2) + ' µJ'], ['Tension entre A et B', num(st.E*st.l*Math.cos(st.a*D)*100, 0) + ' V']]);
        $('g1').textContent = !st.q ? 'Charge nulle : pas de force' : s ? (s > 0 ? 'Travail moteur : l’énergie potentielle diminue' : 'Travail résistant : l’énergie potentielle augmente') : 'Déplacement perpendiculaire à E : travail nul';
        $('sv').innerHTML = [40, 90, 140, 190].map(b => ar(30, b, 0, 540, '#dbeafe', '', 3)).join('') + tx(560, 32, 'E', `fill:${BL};font-weight:800;font-size:16px`) + ln(x, 235, X, 235, '#94a3b8', 2, '6 5') + ln(X, 235, X, Y, '#94a3b8', 2, '6 5') + ln(x, 235, X, Y, '#7e22ce', 3) + (st.q ? ar(x, 235, st.q > 0 ? 0 : 180, 26 + Math.abs(st.q)*st.E*2.4, RD, 'F') : '') + ca(x, 235, st.q, 12) + `<circle cx="${X}" cy="${Y}" r="5" fill="#0f172a"/>` + tx(x, 263, 'A', 'font-weight:800') + tx(X + (st.a > 90 ? -14 : 14), Y - 6, 'B', 'font-weight:800');
        $('rd').innerHTML = `<span>Déplacement utile suivant E : <b>${num(st.l*Math.cos(st.a*D), 1)} cm</b></span>`;
      }
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('sM').onchange = v => { st.mode = v.target.value; draw(); };
    $('sP').onchange = v => { st.p = v.target.value; draw(); };
    root.querySelectorAll('input[data-k]').forEach(i => { i.oninput = () => { st[i.dataset.k] = +i.value; draw(); }; });
    draw();
  }
  function simEtat(root){
    const st = {mode:'bo', V:60, t:20, u:20, n:80, a:1, W:25, k:20, g:0}, R = 8.314;
    const num = (v, d = 1) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d)(,|$))/g, ' ');
    const GAZ = [['Hélium He', 4], ['Méthane CH₄', 16], ['Diazote N₂', 28], ['Dioxygène O₂', 32], ['Dioxyde de carbone CO₂', 44], ['Butane C₄H₁₀', 58]];
    const pBo = (V, t) => 60000/V*(t + 273)/293;
    const pVo = t => st.n*1e-3*R*(t + 273)/2e-3/100;
    const pGp = () => st.a*R*(st.k + 273)/(st.W*1e-3)/1e5;
    const SMF = location.hash.includes('/1bac/sm/');
    const DEF = SMF ? [
      {q:'Seringue : chauffe l\'air à 100 °C, puis change le volume pour retrouver 1000 hPa, à 10 hPa près.', ok:() => st.mode === 'bo' && st.t === 100 && Math.abs(pBo(st.V, 100) - 1000) <= 10},
      {q:'Récipient rigide de 2,0 L : avec 100 mmol de gaz, trouve la température où P = 1500 hPa, à 5 hPa près.', ok:() => st.mode === 'vo' && st.n === 100 && Math.abs(pVo(st.u) - 1500) <= 5},
      {q:'Gaz parfait : obtiens un volume molaire de 22,4 L·mol^{−1} à 0 °C. Lis la pression.', ok:() => st.mode === 'gp' && st.k === 0 && Math.abs(st.W/st.a - 22.4) < 1e-6},
      {q:'Gaz parfait : donne au dioxyde de carbone une masse volumique de 2,0 g·L^{−1}.', ok:() => st.mode === 'gp' && GAZ[st.g][1] === 44 && Math.abs(44*st.a/st.W - 2) < 1e-6}
    ] : [
      {q:'Seringue à 20 °C : double la pression de départ (1000 hPa).', ok:() => st.mode === 'bo' && st.t === 20 && st.V === 30},
      {q:'Récipient rigide : trouve la température, à 1 °C près, où la pression est la moitié de celle à 0 °C.', ok:() => st.mode === 'vo' && Math.abs(st.u + 136.5) <= 1},
      {q:'Gaz parfait à 20 °C : obtiens un volume molaire de 24 L·mol^{−1}.', ok:() => st.mode === 'gp' && st.k === 20 && Math.abs(st.W/st.a - 24) < 1e-6},
      {q:'Gaz parfait : choisis un gaz plus léger que l\'air et obtiens une pression de 5,0 bar, à 0,1 bar près.', ok:() => st.mode === 'gp' && GAZ[st.g][1] < 28.5 && Math.abs(pGp() - 5) <= 0.1 + 1e-9}
    ];
    const sl = (id, lab, a, b, s) => `<label id="l${id}">${lab} = <b id="v${id}"></b><input type="range" data-k="${id}" min="${a}" max="${b}" step="${s}" value="${st[id]}"></label>`;
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Situation<select id="sM"><option value="bo">Seringue : loi de Boyle-Mariotte</option><option value="vo">Récipient rigide : zéro absolu</option><option value="gp">Gaz parfait : PV = nRT</option></select></label>
        ${sl('V', "Volume d'air", 20, 100, 1)}${sl('t', 'Température', 0, 100, 5)}${sl('u', 'Température', -250, 200, 1)}${sl('n', 'Quantité de gaz', 20, 120, 5)}
        <label id="lg">Gaz<select id="sG">${GAZ.map((g, i) => `<option value="${i}">${g[0]}</option>`).join('')}</select></label>
        ${sl('a', 'Quantité de gaz', 0.5, 4, 0.5)}${sl('W', 'Volume', 5, 60, 1)}${sl('k', 'Température', -50, 200, 5)}
      </div>
      <div class="sim-out"><div><span id="n1"></span><br><b id="o1"></b></div><div><span id="n2"></span><br><b id="o2"></b></div><div><span id="n3"></span><br><b id="o3"></b></div></div>
      <div class="sim-g"><div class="sim-gt" id="g1"></div><svg id="sv" viewBox="0 0 600 270"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">${fmt("Modèle du gaz parfait : PV = nRT, avec T = θ + 273 et R = 8,314 SI. Un gaz réel s'en écarte quand la pression est forte ou quand la température est très basse (il peut devenir liquide).")}</p>
    </div>`;
    const $ = id => root.querySelector('#' + id), out = a => a.forEach(([n, o], i) => { $('n' + (i + 1)).textContent = n; $('o' + (i + 1)).textContent = o; });
    const tx = (x, y, s, a = 'middle', c = '') => `<text x="${x}" y="${y}" class="tk" text-anchor="${a}" ${c ? `style="fill:${c};font-weight:800"` : ''}>${s}</text>`;
    // cylindre à piston : f = fraction remplie, nb = nombre de molécules dessinées
    const cyl = (f, nb, fixe, col) => {
      const x = 40, y = 235, w = 130, H = 185, h = 24 + (H - 34)*f, q = [];
      for(let i = 0; i < nb; i++){ const a = (i*0.7548777 + 0.31) % 1, b = (i*0.5698403 + 0.17) % 1; q.push(`<circle cx="${x + 9 + a*(w - 18)}" cy="${y - 8 - b*(h - 16)}" r="4" fill="${col}"/>`); }
      return `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" fill="${col}22"/>` + q.join('') + `<path d="M${x},${y - H}V${y}H${x + w}V${y - H}" fill="none" stroke="#64748b" stroke-width="4"/>`
        + (fixe ? `<path d="M${x},${y - h}H${x + w}" stroke="#64748b" stroke-width="4"/>` : `<rect x="${x + 2}" y="${y - h - 10}" width="${w - 4}" height="10" fill="#94a3b8" stroke="#475569"/><path d="M${x + w/2},${y - h - 10}V${y - H - 18}M${x + w/2 - 20},${y - H - 18}h40" stroke="#94a3b8" stroke-width="6" fill="none"/>`);
    };
    // repère : fonction f, bornes, point courant
    const rep = (x0, x1, dx, y1, dy, xl, yl, fs, pt) => {
      const X = v => 270 + (v - x0)/(x1 - x0)*300, Y = v => 228 - v/y1*190; let s = '';
      for(let v = x0; v <= x1 + 1e-9; v += dx) s += `<line x1="${X(v)}" y1="38" x2="${X(v)}" y2="228" class="gl"/>` + tx(X(v), 244, num(v, 0));
      for(let v = 0; v <= y1 + 1e-9; v += dy) s += `<line x1="270" y1="${Y(v)}" x2="570" y2="${Y(v)}" class="gl"/>` + tx(264, Y(v) + 4, num(v, dy < 1 ? 1 : 0), 'end');
      s += `<path d="M270,30V228H578" fill="none" stroke="#64748b" stroke-width="2"/>` + tx(570, 262, xl, 'end') + tx(262, 22, yl, 'start');
      fs.forEach(([f, a, b, c, d]) => { let p = ''; for(let i = 0; i <= 80; i++){ const v = a + (b - a)*i/80, z = f(v); if(z <= y1*1.0001) p += (p ? 'L' : 'M') + X(v).toFixed(1) + ',' + Y(z).toFixed(1); } s += `<path d="${p}" fill="none" stroke="${c}" stroke-width="3" ${d ? 'stroke-dasharray="6 5"' : ''}/>`; });
      if(pt[1] <= y1) s += `<path d="M${X(pt[0])},228V${Y(pt[1])}H270" fill="none" stroke="#94a3b8" stroke-dasharray="4 4"/><circle cx="${X(pt[0])}" cy="${Y(pt[1])}" r="6.5" fill="#e5484d" stroke="#fff" stroke-width="2"/>`;
      return s;
    };
    function draw(){
      const M = st.mode;
      Object.entries({V:'bo', t:'bo', u:'vo', n:'vo', a:'gp', W:'gp', k:'gp', g:'gp'}).forEach(([k, m]) => { $('l' + k).style.display = m === M ? '' : 'none'; });
      Object.entries({V:' mL', t:' °C', u:' °C', n:' mmol', a:' mol', W:' L', k:' °C'}).forEach(([k, u]) => { $('v' + k).textContent = num(st[k], k === 'a' ? 1 : 0).replace('-', '−') + u; });
      if(M === 'bo'){
        const P = pBo(st.V, st.t);
        out([['Pression P', num(P, 0) + ' hPa'], ['Produit P·V', num(P*st.V, 0) + ' hPa·mL'], ['Température T', num(st.t + 273, 0) + ' K']]);
        $('g1').textContent = st.t === 20 ? 'À température constante, la courbe est toujours la même' : 'En pointillés : la courbe à 20 °C';
        $('sv').innerHTML = cyl(st.V/100, 22, 0, '#2563eb') + rep(0, 100, 20, 4000, 1000, 'V (mL)', 'P (hPa)', [...(st.t === 20 ? [] : [[v => pBo(v, 20), 12, 100, '#94a3b8', 1]]), [v => pBo(v, st.t), 12, 100, '#2563eb']], [st.V, P]);
        $('rd').innerHTML = `<span>Départ : <b>1000 hPa et 60 mL</b> à 20 °C</span><span>${st.t === 20 ? 'Le produit P·V garde la valeur <b>60 000 hPa·mL</b>.' : 'La température a changé : le produit P·V n’a <b>plus la même valeur</b>.'}</span>`;
      } else if(M === 'vo'){
        const P = pVo(st.u), T = st.u + 273;
        out([['Pression P', num(P, 0) + ' hPa'], ['Température T', num(T, 0) + ' K'], ['Rapport P sur T', num(P/T, 2) + ' hPa·K⁻¹']]);
        $('g1').textContent = 'Récipient de volume constant 2,0 L : la droite prolongée passe par −273 °C';
        $('sv').innerHTML = cyl(0.78, Math.round(st.n/4), 1, '#0d9488') + rep(-300, 200, 100, 2500, 500, 'θ (°C)', 'P (hPa)', [[pVo, -273, -200, '#0d9488', 1], [pVo, -200, 200, '#0d9488']], [st.u, P]).replace(/>-/g, '>−');
        $('rd').innerHTML = `<span>Pression à 0 °C : <b>${num(pVo(0), 0)} hPa</b></span><span>Pression à 100 °C : <b>${num(pVo(100), 0)} hPa</b></span><span>Change la quantité de gaz : la pente change, pas le point <b>−273 °C</b>.</span>`;
      } else {
        const P = pGp(), m = GAZ[st.g][1], d = m/29, y1 = P > 20 ? 80 : P > 8 ? 20 : 8;
        out([['Pression P', num(P, 2) + ' bar'], ['Volume molaire', num(st.W/st.a, 1) + ' L·mol⁻¹'], ['Masse de gaz', num(st.a*m, 0) + ' g']]);
        $('g1').textContent = 'Le point rouge se déplace quand tu changes V ; la courbe change avec n et T';
        $('sv').innerHTML = cyl(st.W/60, Math.round(st.a*8), 0, '#7c3aed') + rep(0, 60, 10, y1, y1/4, 'V (L)', 'P (bar)', [[v => st.a*R*(st.k + 273)/(v*100), 1, 60, '#7c3aed']], [st.W, P]);
        $('rd').innerHTML = `<span>T = <b>${st.k + 273} K</b></span><span>Densité par rapport à l’air : <b>${num(d, 2)}</b>, ${d < 0.98 ? 'gaz plus léger que l’air' : 'gaz plus lourd que l’air'}</span><span>La nature du gaz change la masse, <b>pas la pression</b>.</span>`;
      }
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('sM').onchange = e => { st.mode = e.target.value; draw(); };
    $('sG').onchange = e => { st.g = +e.target.value; draw(); };
    root.querySelectorAll('input[data-k]').forEach(i => { i.oninput = () => { st[i.dataset.k] = +i.value; draw(); }; });
    draw();
  }
  function simProton(root){
    const st = {mode:'es', e:7, a:0, b:2, A:20, B:10};
    const num = (v, d = 2) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',');
    // chaînes de couples : chaque espèce a un proton de plus que la suivante
    const CH = [['H₃O⁺', 'H₂O', 'HO⁻'], ['CO₂,H₂O', 'HCO₃⁻', 'CO₃²⁻'], ['NH₄⁺', 'NH₃'], ['CH₃COOH', 'CH₃COO⁻'], ['HSO₄⁻', 'SO₄²⁻'], ['H₂S', 'HS⁻', 'S²⁻']];
    const ES = CH.flatMap((c, i) => c.map((n, j) => ({n, i, j, ac:c[j + 1], ba:c[j - 1]})));
    st.e = ES.findIndex(e => e.n === 'NH₃'); st.r = 'ce';
    const AC = ['H₃O⁺', 'CH₃COOH', 'NH₄⁺', 'HSO₄⁻', 'H₂S'], BA = ['HO⁻', 'NH₃', 'HCO₃⁻', 'CO₃²⁻', 'CH₃COO⁻'];
    const gz = () => [0, 1, 3].includes(st.a); // acides assez forts pour libérer le gaz
    const f = n => ES.find(e => e.n === n), txt = n => n.replace('CO₂,H₂O', 'CO₂ + H₂O');
    const mel = () => { const h = 0.1*st.A, o = 0.1*st.B, V = st.A + st.B; return {h, o, V, d:h - o, x:Math.min(h, o)}; };
    const SMF = location.hash.includes('/1bac/sm/');
    const DEF = SMF ? [
      {q:'Une espèce : fais céder un proton à un ampholyte chargé négativement.', ok:() => { const e = ES[st.e]; return st.mode === 'es' && st.r === 'ce' && !!e.ac && !!e.ba && e.n.endsWith('⁻'); }},
      {q:'Une réaction : fais réagir deux ions négatifs qui donnent un dégagement de CO_{2}.', ok:() => st.mode === 're' && AC[st.a] === 'HSO₄⁻' && BA[st.b] === 'HCO₃⁻'},
      {q:'Un mélange : obtiens [H_{3}O^{+}] = 0,025 mol·L^{−1} dans 40 mL exactement.', ok:() => { const m = mel(); return st.mode === 'me' && m.V === 40 && Math.abs(m.d/m.V - 0.025) < 1e-6; }},
      {q:'Un mélange de 50 mL au moins : obtiens [Na^{+}] = 2 [H_{3}O^{+}].', ok:() => { const m = mel(); return st.mode === 'me' && m.V >= 50 && m.d > 0 && Math.abs(m.o - 2*m.d) < 1e-6; }}
    ] : [
      {q:'Une espèce : fais jouer à l\'ion HCO_{3}^{−} le rôle d\'une base.', ok:() => st.mode === 'es' && ES[st.e].n === 'HCO₃⁻' && st.r === 'ca'},
      {q:'Une réaction : choisis un acide et une base qui donnent un dégagement de CO_{2}.', ok:() => st.mode === 're' && BA[st.b] === 'HCO₃⁻' && gz()},
      {q:'Un mélange : obtiens un BBT vert avec au moins 60 mL de mélange.', ok:() => st.mode === 'me' && st.A === st.B && st.A + st.B >= 60},
      {q:'Un mélange : obtiens [HO^{−}] = 0,020 mol·L^{−1}, à 0,001 près.', ok:() => { const m = mel(); return st.mode === 'me' && Math.abs(-m.d/m.V - 0.02) <= 0.001; }}
    ];
    const sl = (id, lab, a, b, s) => `<label id="l${id}">${lab} = <b id="v${id}"></b><input type="range" data-k="${id}" min="${a}" max="${b}" step="${s}" value="${st[id]}"></label>`;
    const op = (l, k) => l.map((x, i) => `<option value="${i}" ${i === k ? 'selected' : ''}>${x}</option>`).join('');
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Situation<select id="sM"><option value="es">Une espèce : céder ou capter H⁺</option><option value="re">Une réaction entre deux couples</option><option value="me">Mélanger un acide et une base</option></select></label>
        <label id="le">Espèce<select id="sE">${op(ES.map(e => e.n), st.e)}</select></label>
        <label id="lr">Action<select id="sR"><option value="ce">cède un proton H⁺</option><option value="ca">capte un proton H⁺</option></select></label>
        <label id="la">Acide<select id="sA">${op(AC, st.a)}</select></label>
        <label id="lb">Base<select id="sB">${op(BA, st.b)}</select></label>
        ${sl('A', "Volume d'acide chlorhydrique à 0,10 mol·L⁻¹", 5, 50, 1)}${sl('B', 'Volume de soude à 0,10 mol·L⁻¹', 0, 50, 1)}
      </div>
      <div class="sim-out"><div><span id="n1"></span><br><b id="o1"></b></div><div><span id="n2"></span><br><b id="o2"></b></div><div><span id="n3"></span><br><b id="o3"></b></div></div>
      <div class="sim-g"><div class="sim-gt" id="g1"></div><svg id="sv" viewBox="0 0 600 270"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">${fmt("Un acide cède un proton H^{+}, une base capte un proton H^{+}. Modèle : dans les mélanges, la réaction continue jusqu'à la disparition du réactif limitant et les volumes s'ajoutent.")}</p>
    </div>`;
    const $ = id => root.querySelector('#' + id), out = a => a.forEach(([n, o], i) => { $('n' + (i + 1)).textContent = n; $('o' + (i + 1)).textContent = o; });
    const tx = (x, y, s, a = 'middle', c = '', z = '') => `<text x="${x}" y="${y}" class="tk" text-anchor="${a}" style="${c ? `fill:${c};font-weight:800;` : ''}${z ? `font-size:${z}px` : ''}">${s}</text>`;
    const RO = '#e5484d', BL = '#2563eb', VI = '#7c3aed';
    const box = (x, y, n, c, w = 130) => `<rect x="${x - w/2}" y="${y - 26}" width="${w}" height="52" rx="14" fill="${c}26" stroke="${c}" stroke-width="2.5"/>` + tx(x, y + 7, n, 'middle', c, 19);
    const ar = (x1, y1, x2, y2, c) => { const k = Math.atan2(y2 - y1, x2 - x1), h = 11, p = d => `${x2 - h*Math.cos(k + d)},${y2 - h*Math.sin(k + d)}`; return `<line x1="${x1}" y1="${y1}" x2="${x2 - 6*Math.cos(k)}" y2="${y2 - 6*Math.sin(k)}" stroke="${c}" stroke-width="3"/><path d="M${x2},${y2}L${p(0.42)}L${p(-0.42)}Z" fill="${c}"/>`; };
    const pro = (x, y) => `<circle cx="${x}" cy="${y}" r="17" fill="#fde047" stroke="#a16207" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="14" font-weight="800" fill="#1f2937">H⁺</text>`;
    function draw(){
      const M = st.mode;
      Object.entries({e:'es', r:'es', a:'re', b:'re', A:'me', B:'me'}).forEach(([k, m]) => { $('l' + k).style.display = m === M ? '' : 'none'; });
      ['A', 'B'].forEach(k => { $('v' + k).textContent = st[k] + ' mL'; });
      if(M === 'es'){
        const e = ES[st.e], ce = st.r === 'ce', p = ce ? e.ac : e.ba, amp = e.ac && e.ba;
        out([['Rôle joué', p ? (ce ? 'acide' : 'base') : 'impossible'], ['Couple acide-base', p ? (ce ? e.n + ' et ' + p : p + ' et ' + e.n) : '—'], ['Ampholyte ?', amp ? 'oui' : 'non']]);
        $('g1').textContent = p ? 'Demi-équation : ' + (ce ? `${txt(e.n)} ⇌ ${txt(p)} + H⁺` : `${txt(e.n)} + H⁺ ⇌ ${txt(p)}`) : `${e.n} ne peut pas ${ce ? 'céder' : 'capter'} de proton ici`;
        let s = box(130, 95, e.n, amp ? VI : e.ac ? RO : BL);
        s += p ? ar(205, 95, 385, 95, ce ? RO : BL) + pro(295, ce ? 48 : 48) + (ce ? ar(295, 70, 330, 28, RO) : ar(262, 24, 292, 80, BL)) + box(462, 95, p, ES.find(q => q.n === p).ac && ES.find(q => q.n === p).ba ? VI : ce ? BL : RO) : tx(385, 102, 'pas d’espèce conjuguée de ce côté', 'middle', '#64748b', 16);
        const c = CH[e.i], x0 = 300 - 85*(c.length - 1);
        s += tx(300, 172, 'Chaîne des espèces : un proton de moins à chaque pas', 'middle');
        c.forEach((n, i) => { s += box(x0 + 170*i, 218, n, i === 0 ? RO : i === c.length - 1 ? BL : VI, 108); if(i) s += ar(x0 + 170*i - 112, 218, x0 + 170*i - 58, 218, '#94a3b8'); });
        $('sv').innerHTML = s;
        $('rd').innerHTML = `<span><b style="color:${RO}">Rouge</b> : seulement acide</span><span><b style="color:${BL}">Bleu</b> : seulement base</span><span><b style="color:${VI}">Violet</b> : ampholyte</span>`;
      } else if(M === 're'){
        const a = f(AC[st.a]), b = f(BA[st.b]), same = a.ac === b.n, eq = `${txt(a.n)} + ${txt(b.n)} → ${txt(a.ac)} + ${txt(b.ba)}`, gaz = b.ba === 'CO₂,H₂O' ? 'CO₂' : b.ba === 'H₂S' ? 'H₂S' : '';
        out([['Acide 1 et base 1', a.n + ' et ' + a.ac], ['Acide 2 et base 2', b.ba + ' et ' + b.n], ['Observation', same ? 'aucun changement' : gaz && gz() ? 'bulles de ' + gaz : 'pas de gaz']]);
        $('g1').textContent = same ? 'Les deux espèces sont du même couple : le mélange ne change pas' : 'Équation : ' + (a.ac === b.ba ? `${txt(a.n)} + ${txt(b.n)} → 2 ${a.ac}` : eq);
        $('sv').innerHTML = box(160, 100, a.n, RO, 150) + box(440, 100, b.n, BL, 150) + `<path d="M185,68Q300,-6 410,58" fill="none" stroke="${RO}" stroke-width="3"/><path d="M418,70L401,62L413,51Z" fill="${RO}"/>` + pro(300, 31) + ar(160, 132, 160, 176, '#94a3b8') + ar(440, 132, 440, 176, '#94a3b8') + box(160, 208, a.ac, BL, 150) + box(440, 208, b.ba, RO, 150) + tx(174, 160, 'a cédé H⁺', 'start') + tx(454, 160, 'a capté H⁺', 'start') + tx(300, 106, '+', 'middle', '#64748b', 24) + tx(300, 214, '+', 'middle', '#64748b', 24) + tx(160, 256, 'base 1') + tx(440, 256, 'acide 2');
        $('rd').innerHTML = `<span>${a.n} ⇌ ${txt(a.ac)} + <b>H⁺</b></span><span>${b.n} + <b>H⁺</b> ⇌ ${txt(b.ba)}</span>`;
      } else {
        const m = mel(), k = m.d > 1e-9 ? 0 : m.d < -1e-9 ? 2 : 1, col = ['#facc15', '#4ade80', '#3b82f6'][k], h = 40 + 1.2*m.V;
        out([['Couleur du BBT', ['jaune', 'vert', 'bleu'][k]], ['Ion en excès', ['H₃O⁺', 'aucun', 'HO⁻'][k]], ['Sa concentration', k === 1 ? '—' : num(Math.abs(m.d)/m.V, 3) + ' mol·L⁻¹']]);
        $('g1').textContent = 'H₃O⁺ + HO⁻ → 2 H₂O : quantités dans le mélange final';
        const es = [['H₃O⁺', Math.max(m.d, 0), RO], ['HO⁻', Math.max(-m.d, 0), BL], ['Cl⁻', m.h, '#22c55e'], ['Na⁺', m.o, '#a78bfa']], Y = v => 220 - v*34;
        let s = `<rect x="42" y="${245 - h}" width="156" height="${h}" fill="${col}" opacity=".75"/><path d="M40,60V245H200V60" fill="none" stroke="#64748b" stroke-width="4"/>` + tx(120, 44, m.V + ' mL avec du BBT');
        for(let i = 0; i <= 5; i++) s += `<line x1="300" y1="${Y(i)}" x2="570" y2="${Y(i)}" class="gl"/>` + tx(293, Y(i) + 4, num(i, 1), 'end');
        es.forEach((e, i) => { const x = 334 + 67*i; s += `<rect x="${x - 22}" y="${Y(e[1])}" width="44" height="${220 - Y(e[1])}" rx="4" fill="${e[2]}"/>` + tx(x, Y(e[1]) - 7, num(e[1], 1)) + tx(x, 240, e[0]); });
        $('sv').innerHTML = s + `<path d="M300,40V220H575" fill="none" stroke="#64748b" stroke-width="2"/>` + tx(262, 22, 'Quantité de matière (mmol)', 'start');
        $('rd').innerHTML = `<span>n(H₃O⁺) apportée : <b>${num(m.h, 1)} mmol</b></span><span>n(HO⁻) apportée : <b>${num(m.o, 1)} mmol</b></span><span>Avancement maximal : <b>${num(m.x, 1)} mmol</b></span>`;
      }
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('sM').onchange = e => { st.mode = e.target.value; draw(); };
    $('sR').onchange = e => { st.r = e.target.value; draw(); };
    [['sE', 'e'], ['sA', 'a'], ['sB', 'b']].forEach(([i, k]) => { $(i).onchange = e => { st[k] = +e.target.value; draw(); }; });
    root.querySelectorAll('input[data-k]').forEach(i => { i.oninput = () => { st[i.dataset.k] = +i.value; draw(); }; });
    draw();
  }
  function simElectron(root){
    const st = {mode:'la', m:1, i:0, c:'0', p:0, F:10, P:2};
    const num = (v, d = 2) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',');
    // métaux classés du plus réducteur au moins réducteur : [métal, ion, nombre d'électrons, couleur du métal, couleur de la solution]
    const ME = [['Zn', 'Zn²⁺', 2, '#a8b3c4', '#e2e8f0'], ['Fe', 'Fe²⁺', 2, '#94a3b8', '#bbf7d0'], ['Cu', 'Cu²⁺', 2, '#c2410c', '#93c5fd'], ['Ag', 'Ag⁺', 1, '#e5e7eb', '#f1f5f9']];
    const NM = ['zinc', 'fer', 'cuivre', 'argent'], IO = [2, 3, 1, 0];
    st.i = 1;
    // demi-équations en milieu acide : [ox, red, coefficient de red, H₂O, H⁺, e⁻, charge de ox, charge de red]
    const DE = [['MnO₄⁻', 'Mn²⁺', 1, 4, 8, 5, -1, 2], ['Cr₂O₇²⁻', 'Cr³⁺', 2, 7, 14, 6, -2, 3], ['NO₃⁻', 'NO', 1, 2, 4, 3, -1, 0], ['SO₄²⁻', 'SO₂', 1, 2, 4, 2, -2, 0]];
    Object.assign(st, {w:0, h:0, n:0});
    const lame = () => { const a = st.m, b = IO[st.i]; return {a, b, ok:a < b}; };
    const pg = (a, b) => b ? pg(b, a % b) : a, cf = v => v === 1 ? '' : v + ' ';
    const demi = () => { const d = DE[st.p], g = d[6] + st.h - st.n, r = d[2]*d[7], O = st.w === d[3], H = st.h === 2*st.w, C = g === r; return {d, g, r, O, H, C, ok:O && H && C}; };
    const mel = () => { const f = 0.1*st.F, m = 0.02*st.P, x = Math.min(m, f/5); return {f, m, x, rf:f - 5*x, rm:m - x, V:st.F + st.P}; };
    const SMF = location.hash.includes('/1bac/sm/');
    const DEF = SMF ? [
      {q:'Une lame : trouve un métal et un ion de deux couples différents qui ne réagissent pas.', ok:() => { const l = lame(); return st.mode === 'la' && l.a !== l.b && !l.ok; }},
      {q:'Une demi-équation : établis celle du couple formé par NO_{3}^{−} et NO.', ok:() => st.mode === 'de' && st.p === 2 && demi().ok},
      {q:'Le permanganate : avec 20 mL d\'ions Fe^{2+} ou plus, fais réagir exactement la moitié de ces ions.', ok:() => { const m = mel(); return st.mode === 'pe' && st.F >= 20 && Math.abs(m.rf - m.f/2) < 1e-6; }},
      {q:'Le permanganate : à la fin, obtiens autant d\'ions MnO_{4}^{−} que d\'ions Mn^{2+}.', ok:() => { const m = mel(); return st.mode === 'pe' && m.x > 1e-6 && Math.abs(m.rm - m.x) < 1e-6; }}
    ] : [
      {q:'Une lame : obtiens un dépôt d\'argent avec une lame de cuivre.', ok:() => { const l = lame(); return st.mode === 'la' && l.a === 2 && l.b === 3; }},
      {q:'Une demi-équation : équilibre le couple du dichromate Cr_{2}O_{7}^{2−}.', ok:() => st.mode === 'de' && st.p === 1 && demi().ok},
      {q:'Le permanganate : avec 10 mL d\'ions Fe^{2+}, fais réagir exactement les deux réactifs.', ok:() => { const m = mel(); return st.mode === 'pe' && st.F === 10 && m.rf < 1e-6 && m.rm < 1e-6; }},
      {q:'Le permanganate : obtiens un mélange violet de 35 mL ou plus.', ok:() => { const m = mel(); return st.mode === 'pe' && m.rm > 1e-6 && m.V >= 35; }}
    ];
    const sl = (id, lab, a, b, s) => `<label id="l${id}">${lab} = <b id="v${id}"></b><input type="range" data-k="${id}" min="${a}" max="${b}" step="${s}" value="${st[id]}"></label>`;
    const op = (l, k) => l.map((x, i) => `<option value="${i}" ${i === k ? 'selected' : ''}>${x}</option>`).join('');
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Situation<select id="sM"><option value="la">Une lame dans une solution</option><option value="de">Équilibrer une demi-équation</option><option value="pe">Permanganate et ions fer (II)</option></select></label>
        <label id="lm">Lame<select id="sL">${op(NM.map((n, i) => n + ' ' + ME[i][0]), st.m)}</select></label>
        <label id="li">Ion de la solution<select id="sI">${op(IO.map(i => ME[i][1]), st.i)}</select></label>
        <label id="lp">Couple<select id="sP">${op(DE.map(d => d[0] + ' et ' + d[1]), st.p)}</select></label>
        ${sl('w', 'Molécules H₂O à droite', 0, 8, 1)}${sl('h', 'Ions H⁺ à gauche', 0, 16, 1)}${sl('n', 'Électrons à gauche', 0, 8, 1)}
        ${sl('F', 'Volume d’ions Fe²⁺ à 0,10 mol·L⁻¹', 5, 25, 1)}${sl('P', 'Volume de MnO₄⁻ à 0,020 mol·L⁻¹', 0, 30, 1)}
      </div>
      <div class="sim-out"><div><span id="n1"></span><br><b id="o1"></b></div><div><span id="n2"></span><br><b id="o2"></b></div><div><span id="n3"></span><br><b id="o3"></b></div></div>
      <div class="sim-g"><div class="sim-gt" id="g1"></div><svg id="sv" viewBox="0 0 600 270"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">${fmt("Un réducteur cède des électrons, un oxydant en capte. Modèle : la réaction continue jusqu'à la disparition du réactif limitant et les volumes s'ajoutent.")}</p>
    </div>`;
    const $ = id => root.querySelector('#' + id), out = a => a.forEach(([n, o], i) => { $('n' + (i + 1)).textContent = n; $('o' + (i + 1)).textContent = o; });
    const tx = (x, y, s, a = 'middle', c = '', z = '') => `<text x="${x}" y="${y}" class="tk" text-anchor="${a}" style="${c ? `fill:${c};font-weight:800;` : ''}${z ? `font-size:${z}px` : ''}">${s}</text>`;
    const RO = '#e5484d', BL = '#2563eb', VE = '#15a34a';
    const bec = (x, y, w, h, lv, c) => `<rect x="${x + 2}" y="${y + h*(1 - lv)}" width="${w - 4}" height="${h*lv - 2}" fill="${c}" opacity=".85"/><path d="M${x},${y}V${y + h}H${x + w}V${y}" fill="none" stroke="#64748b" stroke-width="4"/>`;
    const el = (x, y, t = 'e⁻') => `<circle cx="${x}" cy="${y}" r="15" fill="#fde047" stroke="#a16207" stroke-width="2"/><text x="${x}" y="${y + 5}" text-anchor="middle" font-size="13" font-weight="800" fill="#1f2937">${t}</text>`;
    function draw(){
      const M = st.mode;
      Object.entries({m:'la', i:'la', p:'de', w:'de', h:'de', n:'de', F:'pe', P:'pe'}).forEach(([k, m]) => { $('l' + k).style.display = m === M ? '' : 'none'; });
      ['w', 'h', 'n'].forEach(k => { $('v' + k).textContent = st[k]; });
      ['F', 'P'].forEach(k => { $('v' + k).textContent = st[k] + ' mL'; });
      if(M === 'la'){
        const l = lame(), A = ME[l.a], B = ME[l.b], g = A[2]*B[2]/pg(A[2], B[2]), ca = g/A[2], cb = g/B[2], ok = l.ok;
        out([['Réaction ?', ok ? 'oui' : 'non'], ['Réducteur', ok ? A[0] : '—'], ['Oxydant', ok ? B[1] : '—']]);
        $('g1').textContent = ok ? `Équation : ${cf(ca)}${A[0]} + ${cf(cb)}${B[1]} → ${cf(ca)}${A[1]} + ${cf(cb)}${B[0]}` : l.a === l.b ? 'Le métal et l’ion sont du même couple : rien ne change' : `Aucune réaction entre ${A[0]} et ${B[1]}`;
        const lam = x => `<rect x="${x}" y="52" width="26" height="150" rx="3" fill="${A[3]}" stroke="#475569" stroke-width="2"/>`;
        let s = bec(40, 90, 130, 140, .72, B[4]) + lam(92) + bec(420, 90, 130, 140, .72, ok ? A[4] : B[4]) + lam(472);
        if(ok) s += [[-3, 140], [4, 152], [22, 146], [28, 160], [-2, 168], [12, 160], [24, 176], [6, 182], [16, 192], [-3, 194], [28, 194], [14, 144]].map(([a, b]) => `<circle cx="${472 + a}" cy="${b}" r="7" fill="${B[3]}" stroke="#475569" stroke-width="1"/>`).join('');
        s += tx(105, 252, 'au début : ' + B[1]) + tx(485, 252, ok ? `dépôt ${B[0]} et ions ${A[1]}` : 'aucun changement') + `<line x1="200" y1="160" x2="380" y2="160" stroke="#94a3b8" stroke-width="3"/><path d="M392,160L378,153V167Z" fill="#94a3b8"/>`;
        s += ok ? tx(222, 74, A[0], 'middle', VE, 20) + tx(370, 74, B[1], 'middle', RO, 20) + `<path d="M232,50Q296,2 354,44" fill="none" stroke="#a16207" stroke-width="3"/><path d="M362,51L346,47L356,36Z" fill="#a16207"/>` + el(296, 26, g + 'e⁻') + tx(296, 118, `${g} électrons échangés`) : tx(296, 100, 'aucun électron échangé');
        $('sv').innerHTML = s;
        $('rd').innerHTML = ok ? `<span><b>Oxydation</b> : ${A[0]} ⇌ ${A[1]} + ${A[2]} e⁻</span><span><b>Réduction</b> : ${B[1]} + ${cf(B[2])}e⁻ ⇌ ${B[0]}</span>` : `<span>Un dépôt apparaît seulement si le métal de la lame cède ses électrons à l'ion.</span>`;
      } else if(M === 'de'){
        const z = demi(), d = z.d, sg = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
        out([['Élément O', z.O ? 'équilibré' : 'à corriger'], ['Élément H', z.H ? 'équilibré' : 'à corriger'], ['Charge', z.C ? 'équilibrée' : 'à corriger']]);
        $('g1').textContent = z.ok ? 'Bravo : la demi-équation est équilibrée' : 'Règle H₂O, puis H⁺, puis e⁻';
        const ro = (y, t, a, b, k) => tx(60, y, t, 'start') + tx(300, y, a, 'middle', k ? VE : RO, 20) + tx(480, y, b, 'middle', k ? VE : RO, 20) + tx(390, y, k ? '=' : '≠', 'middle', k ? VE : RO, 22);
        const oG = d[3], hG = st.h, hD = 2*st.w, oD = st.w;
        $('sv').innerHTML = `<rect x="14" y="16" width="572" height="58" rx="12" fill="${z.ok ? VE : '#94a3b8'}" opacity=".16"/>` + tx(300, 53, `${d[0]}${st.h ? ` + ${cf(st.h)}H⁺` : ''}${st.n ? ` + ${cf(st.n)}e⁻` : ''} ⇌ ${cf(d[2])}${d[1]}${st.w ? ` + ${cf(st.w)}H₂O` : ''}`, 'middle', z.ok ? VE : '#64748b', 21) + tx(300, 110, 'à gauche') + tx(480, 110, 'à droite') + ro(146, 'Atomes O à placer', oG, oD, z.O) + ro(190, 'Atomes H', hG, hD, z.H) + ro(234, 'Charge totale', sg(z.g), sg(z.r), z.C);
        $('rd').innerHTML = `<span>L'élément principal est déjà équilibré : <b>${cf(d[2])}${d[1]}</b></span>`;
      } else {
        const m = mel(), vi = m.rm > 1e-6, ex = !vi && m.rf < 1e-6;
        out([['Couleur', vi ? 'violet' : 'presque incolore'], ['Réactif restant', ex ? 'aucun' : vi ? 'MnO₄⁻' : 'Fe²⁺'], ['Avancement maximal', num(m.x) + ' mmol']]);
        $('g1').textContent = 'MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O : mélange final';
        const es = [['Fe²⁺', m.rf, '#22c55e'], ['MnO₄⁻', m.rm, '#a855f7'], ['Fe³⁺', 5*m.x, '#f59e0b'], ['Mn²⁺', m.x, '#94a3b8']], Y = v => 220 - v*68;
        let s = bec(42, 62, 156, 180, .2 + m.V*.0125, vi ? '#a855f7' : '#fef3c7') + tx(120, 48, m.V + ' mL de mélange');
        for(let i = 0; i <= 5; i++) s += `<line x1="300" y1="${Y(i/2)}" x2="570" y2="${Y(i/2)}" class="gl"/>` + tx(293, Y(i/2) + 4, num(i/2, 1), 'end');
        es.forEach((e, i) => { const x = 334 + 67*i; s += `<rect x="${x - 22}" y="${Y(e[1])}" width="44" height="${220 - Y(e[1])}" rx="4" fill="${e[2]}"/>` + tx(x, Y(e[1]) - 7, num(e[1])) + tx(x, 240, e[0]); });
        $('sv').innerHTML = s + `<path d="M300,36V220H575" fill="none" stroke="#64748b" stroke-width="2"/>` + tx(262, 20, 'Quantité de matière (mmol)', 'start');
        $('rd').innerHTML = `<span>n(Fe²⁺) apportée : <b>${num(m.f)} mmol</b></span><span>n(MnO₄⁻) apportée : <b>${num(m.m)} mmol</b></span>`;
      }
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('sM').onchange = e => { st.mode = e.target.value; draw(); };
    [['sL', 'm'], ['sI', 'i'], ['sP', 'p']].forEach(([i, k]) => { $(i).onchange = e => { st[k] = +e.target.value; draw(); }; });
    root.querySelectorAll('input[data-k]').forEach(i => { i.oninput = () => { st[i.dataset.k] = +i.value; draw(); }; });
    draw();
  }
  function simDissol(root){
    const st = {mode:'dis', s:0, m:12, V:500, a:20, b:200, A:100, B:50};
    const num = (v, d = 2) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',');
    // nom, M, ions : [écriture, nombre par formule, charge, couleur]
    const Na = n => ['Na⁺', n, 1, '#a78bfa'], Cl = n => ['Cl⁻', n, -1, '#22c55e'], Su = n => ['SO₄²⁻', n, -2, '#f59e0b'], Al = n => ['Al³⁺', n, 3, '#e5484d'];
    const SEL = [['Chlorure de sodium NaCl', 58.5, [Na(1), Cl(1)]], ['Chlorure de calcium CaCl₂', 111, [['Ca²⁺', 1, 2, '#0ea5e9'], Cl(2)]], ["Chlorure d'aluminium AlCl₃", 133.5, [Al(1), Cl(3)]], ['Sulfate de sodium Na₂SO₄', 142, [Na(2), Su(1)]], ["Sulfate d'aluminium Al₂(SO₄)₃", 342, [Al(2), Su(3)]], ['Saccharose C₁₂H₂₂O₁₁', 342, [['sucre', 1, 0, '#cbd5e1']]]];
    const cDis = () => st.m/SEL[st.s][1]/(st.V/1000);
    const SMF = location.hash.includes('/1bac/sm/');
    const DEF = SMF ? [
      {q:'Dissolution : avec le sulfate d\'aluminium, obtiens [SO_{4}^{2−}] = 0,30 mol·L^{−1}, à 0,005 près.', ok:() => st.mode === 'dis' && st.s === 4 && Math.abs(3*cDis() - 0.3) <= 0.005},
      {q:'Dissolution : avec le sulfate de sodium, obtiens 0,60 mol d\'ions au total par litre, à 0,01 près.', ok:() => st.mode === 'dis' && st.s === 3 && Math.abs(3*cDis() - 0.6) <= 0.01},
      {q:'Dilution : choisis un prélèvement et une fiole pour un facteur de dilution égal à 12,5.', ok:() => st.mode === 'dil' && Math.abs(st.b/st.a - 12.5) < 1e-9},
      {q:'Mélange : obtiens [Na^{+}] cinq fois plus grande que [SO_{4}^{2−}].', ok:() => st.mode === 'mel' && 2*st.B === 3*st.A}
    ] : [
      {q:'Dissolution : avec le chlorure de calcium, obtiens [Cl^{−}] = 0,40 mol·L^{−1}, à 0,01 près.', ok:() => st.mode === 'dis' && st.s === 1 && Math.abs(2*cDis() - 0.4) <= 0.01},
      {q:'Dissolution : dissous au moins 20 g d\'un corps en laissant la lampe éteinte.', ok:() => st.mode === 'dis' && st.s === 5 && st.m >= 20},
      {q:'Dilution : prépare une solution fille exactement 10 fois moins concentrée.', ok:() => st.mode === 'dil' && Math.abs(st.b/st.a - 10) < 1e-9},
      {q:'Mélange : obtiens la même concentration effective en ions sulfate et en ions chlorure.', ok:() => st.mode === 'mel' && st.A === 2*st.B}
    ];
    const sl = (id, lab, a, b, s) => `<label id="l${id}">${lab} = <b id="v${id}"></b><input type="range" data-k="${id}" min="${a}" max="${b}" step="${s}" value="${st[id]}"></label>`;
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Situation<select id="sM"><option value="dis">Dissoudre un solide</option><option value="dil">Diluer une solution</option><option value="mel">Mélanger deux solutions</option></select></label>
        <label id="ls">Soluté<select id="sS">${SEL.map((g, i) => `<option value="${i}">${g[0]}</option>`).join('')}</select></label>
        ${sl('m', 'Masse dissoute', 1, 30, 0.1)}${sl('V', 'Volume de la solution', 200, 1000, 50)}
        ${sl('a', 'Volume prélevé', 5, 100, 5)}${sl('b', 'Volume de la fiole', 100, 1000, 50)}
        ${sl('A', 'Volume de Na₂SO₄ à 0,10 mol·L⁻¹', 10, 200, 10)}${sl('B', 'Volume de NaCl à 0,20 mol·L⁻¹', 10, 200, 10)}
      </div>
      <div class="sim-out"><div><span id="n1"></span><br><b id="o1"></b></div><div><span id="n2"></span><br><b id="o2"></b></div><div><span id="n3"></span><br><b id="o3"></b></div></div>
      <div class="sim-g"><div class="sim-gt" id="g1"></div><svg id="sv" viewBox="0 0 600 270"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">${fmt("Modèle : la dissolution est complète, le volume indiqué est celui de la solution et les ions ne réagissent pas entre eux. Le dessin montre les proportions, pas le nombre réel d'ions.")}</p>
    </div>`;
    const $ = id => root.querySelector('#' + id), out = a => a.forEach(([n, o], i) => { $('n' + (i + 1)).textContent = n; $('o' + (i + 1)).textContent = o; });
    const tx = (x, y, s, a = 'middle', c = '') => `<text x="${x}" y="${y}" class="tk" text-anchor="${a}" ${c ? `style="fill:${c};font-weight:800"` : ''}>${s}</text>`;
    // bécher avec lampe : es = [[nom, concentration, charge, couleur]], f = hauteur relative du liquide, eau = couleur
    const bec = (es, f, eau) => {
      const tot = es.reduce((s, e) => s + e[1]*Math.abs(e[2]), 0), on = Math.min(1, tot/0.5), y1 = 245, h = 60 + 70*f; let s = '', k = 0;
      s += `<rect x="42" y="${y1 - h}" width="156" height="${h}" fill="${eau}"/>`;
      const U = es.reduce((u, e) => Math.max(u, e[1]), 0)/(es.length > 2 ? 9 : 10);
      es.forEach(e => { for(let i = 0; i < Math.round(e[1]/U); i++){ const a = (k*0.7548777 + 0.21) % 1, b = (k*0.5698403 + 0.13) % 1; k++; s += `<circle cx="${54 + a*132}" cy="${y1 - 11 - b*(h - 24)}" r="6.5" fill="${e[3]}" stroke="#fff"/>`; const c = e[2]; if(c) s += `<text x="${54 + a*132}" y="${y1 - 8 - b*(h - 24)}" text-anchor="middle" style="font:800 9px sans-serif;fill:#fff">${c > 0 ? '+' : '−'}</text>`; } });
      s += `<path d="M40,95V${y1}H200V95" fill="none" stroke="#64748b" stroke-width="4"/><g fill="#475569"><rect x="78" y="86" width="9" height="${y1 - 116}" rx="2"/><rect x="153" y="86" width="9" height="${y1 - 116}" rx="2"/></g>`;
      s += `<path d="M82,86V44H104M136,44H158V86" fill="none" stroke="#64748b" stroke-width="3"/>`;
      if(tot > 1e-6) s += `<circle cx="120" cy="44" r="${20 + 10*on}" fill="#fde047" opacity="${0.2 + 0.5*on}"/>`;
      return s + `<circle cx="120" cy="44" r="16" fill="${tot > 1e-6 ? '#fde047' : '#e2e8f0'}" stroke="#475569" stroke-width="2.5"/><path d="M109,33L131,55M131,33L109,55" stroke="#475569" stroke-width="2"/>` + tx(120, 16, tot > 1e-6 ? 'lampe allumée' : 'lampe éteinte');
    };
    const bar = es => {
      const mx = Math.max(...es.map(e => e[1])), pas = [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1].find(p => mx <= 4*p) || 2, Y = v => 220 - v/(4*pas)*170; let s = '';
      for(let i = 0; i <= 4; i++) s += `<line x1="300" y1="${Y(i*pas)}" x2="570" y2="${Y(i*pas)}" class="gl"/>` + tx(293, Y(i*pas) + 4, num(i*pas, 2), 'end');
      es.forEach((e, i) => { const x = 300 + 270*(i + 0.5)/es.length; s += `<rect x="${x - 24}" y="${Y(e[1])}" width="48" height="${220 - Y(e[1])}" rx="4" fill="${e[3]}"/>` + tx(x, Y(e[1]) - 7, num(e[1], 3)) + tx(x, 240, e[0]); });
      return s + `<path d="M300,40V220H575" fill="none" stroke="#64748b" stroke-width="2"/>` + tx(262, 22, 'Concentration (mol·L⁻¹)', 'start');
    };
    function draw(){
      const M = st.mode;
      Object.entries({s:'dis', m:'dis', V:'dis', a:'dil', b:'dil', A:'mel', B:'mel'}).forEach(([k, m]) => { $('l' + k).style.display = m === M ? '' : 'none'; });
      Object.entries({m:' g', V:' mL', a:' mL', b:' mL', A:' mL', B:' mL'}).forEach(([k, u]) => { $('v' + k).textContent = num(st[k], k === 'm' ? 1 : 0) + u; });
      if(M === 'dis'){
        const [nom, mm, io] = SEL[st.s], C = cDis(), es = io.map(e => [e[0], e[1]*C, e[2], e[3]]);
        out([['Quantité de soluté', num(st.m/mm, 3) + ' mol'], ['Concentration apportée C', num(C, 3) + ' mol·L⁻¹'], ['Concentration massique', num(st.m/st.V*1000, 1) + ' g·L⁻¹']]);
        $('g1').textContent = st.s === 5 ? 'Le sucre se dissout en molécules : pas d’ions, pas de courant' : 'Concentrations effectives des ions dans la solution';
        $('sv').innerHTML = bec(es, st.V/1000, '#2563eb22') + bar(es);
        $('rd').innerHTML = st.s === 5 ? `<span>Une mole de saccharose donne <b>une mole de molécules</b> dissoutes.</span>` : es.map((e, i) => `<span>[${e[0]}] = ${io[i][1] > 1 ? io[i][1] + ' × ' : ''}C = <b>${num(e[1], 3)} mol·L⁻¹</b></span>`).join('') + `<span>Charges + : <b>${num(es[0][1]*es[0][2], 3)}</b> ; charges − : <b>${num(-es[1][1]*es[1][2], 3)}</b> mol par litre</span>`;
      } else if(M === 'dil'){
        const C1 = 0.2*st.a/st.b, F = st.b/st.a, es = [['K⁺', C1, 1, '#64748b'], ['MnO₄⁻', C1, -1, '#7e22ce']];
        out([['Solution mère C₀', '0,20 mol·L⁻¹'], ['Solution fille C₁', num(C1, 4) + ' mol·L⁻¹'], ['Facteur de dilution', num(F, 1)]]);
        $('g1').textContent = 'Permanganate de potassium : plus on dilue, plus la couleur est claire';
        $('sv').innerHTML = bec(es, st.b/1000, `rgba(147,51,234,${(0.08 + 0.75*Math.sqrt(Math.min(1, C1/0.2))).toFixed(3)})`) + bar(es);
        $('rd').innerHTML = `<span>Quantité de soluté : <b>${num(0.2*st.a, 1)} mmol</b>, avant et après la dilution</span><span>Eau ajoutée : <b>environ ${num(st.b - st.a, 0)} mL</b></span>`;
      } else {
        const V = st.A + st.B, n = [0.2*st.A + 0.2*st.B, 0.1*st.A, 0.2*st.B], es = [['Na⁺', n[0]/V, 1, '#a78bfa'], ['SO₄²⁻', n[1]/V, -2, '#f59e0b'], ['Cl⁻', n[2]/V, -1, '#22c55e']];
        out([['Volume total', num(V, 0) + ' mL'], ['[SO₄²⁻]', num(es[1][1], 3) + ' mol·L⁻¹'], ['[Cl⁻]', num(es[2][1], 3) + ' mol·L⁻¹']]);
        $('g1').textContent = 'On ajoute les quantités d’ions, puis on divise par le volume total';
        $('sv').innerHTML = bec(es, V/400, '#2563eb22') + bar(es);
        $('rd').innerHTML = `<span>n(Na⁺) = <b>${num(n[0], 1)} mmol</b> ; n(SO₄²⁻) = <b>${num(n[1], 1)} mmol</b> ; n(Cl⁻) = <b>${num(n[2], 1)} mmol</b></span><span>Les ions Na⁺ viennent des deux solutions : [Na⁺] reste égale à <b>0,200 mol·L⁻¹</b>.</span>`;
      }
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('sM').onchange = e => { st.mode = e.target.value; draw(); };
    $('sS').onchange = e => { st.s = +e.target.value; draw(); };
    root.querySelectorAll('input[data-k]').forEach(i => { i.oninput = () => { st[i.dataset.k] = +i.value; draw(); }; });
    draw();
  }
  function simPouillet(root){
    const st = {mode:'gr', E:12, r:4, R:10, F:6, q:2, S:2, A:6, B:12};
    const num = (v, d = 1) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',');
    const res = R => { const I = st.E/(R + st.r); return {I, U:R*I, P:R*I*I, k:R/(R + st.r)}; };
    const mot = () => { const on = st.E > st.F, I = on ? (st.E - st.F)/(st.r + st.S + st.q) : 0; return {on, I, U:on ? st.F + st.q*I : st.E, k:on ? st.F/st.E : 0}; };
    const aso = () => ({s:res(st.A + st.B), d:res(st.A*st.B/(st.A + st.B))});
    const DEF = [
      {q:'Générateur et conducteur ohmique : obtiens la puissance fournie maximale.', ok:() => st.mode === 'gr' && st.R === st.r},
      {q:'Générateur et conducteur ohmique : obtiens un rendement d\'au moins 90 %.', ok:() => st.mode === 'gr' && res(st.R).k >= 0.9 - 1e-9},
      {q:'Moteur : obtiens un rendement global d\'au moins 75 % avec une intensité d\'au moins 1 A.', ok:() => st.mode === 'mo' && mot().k >= 0.75 - 1e-9 && mot().I >= 1 - 1e-9},
      {q:'Association : trouve un cas où le montage en série fournit plus de puissance que la dérivation.', ok:() => st.mode === 'as' && aso().s.P > aso().d.P + 1e-9}
    ];
    const sl = (id, lab, a, b, s) => `<label id="l${id}">${lab} = <b id="v${id}"></b><input type="range" data-k="${id}" min="${a}" max="${b}" step="${s}" value="${st[id]}"></label>`;
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Situation<select id="sM"><option value="gr">Générateur et conducteur ohmique</option><option value="mo">Générateur et moteur</option><option value="as">Série ou dérivation</option></select></label>
        ${sl('E', 'f.é.m. E', 2, 24, 0.5)}${sl('r', 'Résistance interne r', 0.5, 10, 0.5)}${sl('R', 'Résistance R', 0.5, 40, 0.5)}
        ${sl('F', 'f.c.é.m. du moteur', 0, 24, 0.5)}${sl('q', 'Résistance interne du moteur', 0.5, 10, 0.5)}${sl('S', 'Résistance ajoutée en série', 0, 20, 0.5)}
        ${sl('A', 'Résistance R₁', 1, 40, 0.5)}${sl('B', 'Résistance R₂', 1, 40, 0.5)}
      </div>
      <div class="sim-out"><div><span id="n1"></span><br><b id="o1"></b></div><div><span id="n2"></span><br><b id="o2"></b></div><div><span id="n3"></span><br><b id="o3"></b></div></div>
      <div class="sim-g"><div class="sim-gt" id="g1"></div><svg id="sv" viewBox="0 0 600 250"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">${fmt("Loi de Pouillet : I = {{E − E'|R + r + r'}}. Rendement du générateur : {{U|E}} ; rendement global : {{E'|E}}. Modèle simple : E, r, E' et r' ne dépendent pas de l'intensité.")}</p>
    </div>`;
    const $ = id => root.querySelector('#' + id), out = a => a.forEach(([n, o], i) => { $('n' + (i + 1)).textContent = n; $('o' + (i + 1)).textContent = o; });
    const nice = v => { const p = Math.pow(10, Math.floor(Math.log10(v))), m = v/p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10)*p; };
    const dec = s => s >= 1 && Math.abs(s - Math.round(s)) < 1e-9 ? 0 : s >= 0.1 ? 1 : 2;
    const axes = (xm, ym, nx, ny, xl, yl) => { let s = ''; for(let i = 0; i <= nx; i++){ const x = 60 + i/nx*500; s += `<line x1="${x}" x2="${x}" y1="30" y2="212" class="gl gm"/><text x="${x}" y="230" class="tk" text-anchor="middle">${num(xm*i/nx, dec(xm/nx))}</text>`; } for(let i = 0; i <= ny; i++){ const y = 212 - i/ny*182; s += `<line x1="60" x2="560" y1="${y}" y2="${y}" class="gl gm"/><text x="54" y="${y + 4}" class="tk" text-anchor="end">${num(ym*i/ny, dec(ym/ny))}</text>`; } return s + `<line x1="60" x2="560" y1="212" y2="212" class="ax"/><line x1="60" x2="60" y1="30" y2="212" class="ax"/><text x="66" y="22" class="tk">${yl}</text><text x="560" y="247" class="tk" text-anchor="end">${xl}</text>`; };
    const dot = (x, y) => `<line x1="${x}" x2="${x}" y1="${y}" y2="212" stroke="#f59e0b" stroke-dasharray="5 4"/><line x1="60" x2="${x}" y1="${y}" y2="${y}" stroke="#f59e0b" stroke-dasharray="5 4"/><circle cx="${x}" cy="${y}" r="7" fill="#f59e0b" stroke="#fff" stroke-width="2"/>`;
    function draw(){
      const M = st.mode;
      Object.entries({R:'gr', F:'mo', q:'mo', S:'mo', A:'as', B:'as'}).forEach(([k, m]) => { $('l' + k).style.display = m === M ? '' : 'none'; });
      Object.entries({E:' V', r:' Ω', R:' Ω', F:' V', q:' Ω', S:' Ω', A:' Ω', B:' Ω'}).forEach(([k, u]) => { $('v' + k).textContent = num(st[k], 1) + u; });
      if(M === 'gr'){
        const c = res(st.R), pm = st.E*st.E/4/st.r, ym = nice(pm*1.02), X = R => 60 + R/40*500, Y = p => 212 - p/ym*182;
        out([['Intensité I', num(c.I, 2) + ' A'], ['Puissance fournie', num(c.P, 2) + ' W'], ['Rendement', num(c.k*100, 1) + ' %']]);
        $('g1').textContent = 'Puissance fournie en fonction de la résistance R';
        let d = ''; for(let i = 0; i <= 160; i++){ const R = 40*Math.pow(i/160, 2); d += (i ? 'L' : 'M') + X(R).toFixed(1) + ',' + Y(res(R).P).toFixed(1); }
        $('sv').innerHTML = axes(40, ym, 8, 5, 'R (Ω)', 'P (W)') + `<path d="${d}" fill="none" stroke="#e5484d" stroke-width="3"/><line x1="${X(st.r)}" x2="${X(st.r)}" y1="${Y(pm)}" y2="212" stroke="#16a34a" stroke-width="2"/><text x="${X(st.r) + 6}" y="205" class="tk">R = r</text>` + dot(X(st.R), Y(c.P));
        $('rd').innerHTML = `<span>U = <b>${num(c.U, 2)} V</b></span><span>Dissipée dans le générateur : <b>${num(st.r*c.I*c.I, 2)} W</b></span><span>Puissance maximale : <b>${num(pm, 2)} W</b></span>`;
      } else if(M === 'mo'){
        const c = mot(), g = st.r + st.S, xm = nice(Math.max(c.I*1.5, 0.5)), ym = 5*Math.ceil(Math.max(st.E, st.F, 5)/5), X = i => 60 + i/xm*500, Y = u => 212 - u/ym*182;
        out([['Intensité I', num(c.I, 2) + ' A'], ['Puissance utile', num(st.F*c.I, 2) + ' W'], ['Rendement global', c.on ? num(c.k*100, 1) + ' %' : '—']]);
        $('g1').textContent = c.on ? "L'intersection des deux droites donne l'intensité et la tension du moteur" : 'Pas de courant : la f.é.m. doit être plus grande que la f.c.é.m.';
        const ig = Math.min(xm, st.E/g), ir = Math.min(xm, (ym - st.F)/st.q);
        $('sv').innerHTML = axes(xm, ym, 5, 5, 'I (A)', 'U (V)') + `<line x1="60" x2="${X(ig)}" y1="${Y(st.E)}" y2="${Y(st.E - g*ig)}" stroke="#2563eb" stroke-width="3"/><line x1="60" x2="${X(ir)}" y1="${Y(st.F)}" y2="${Y(st.F + st.q*ir)}" stroke="#e5484d" stroke-width="3"/>` + (c.on ? dot(X(c.I), Y(c.U)) : '') + '<text x="552" y="22" class="tk" text-anchor="end"><tspan fill="#2563eb">■</tspan> alimentation   <tspan fill="#e5484d">■</tspan> moteur</text>';
        $('rd').innerHTML = c.on ? `<span>Totale : <b>${num(st.E*c.I, 2)} W</b></span><span>Effet Joule : <b>${num((g + st.q)*c.I*c.I, 2)} W</b></span><span>Tension du moteur : <b>${num(c.U, 2)} V</b></span>${st.F === 0 ? '<span><b>Moteur bloqué</b> : toute l’énergie chauffe le circuit.</span>' : ''}` : '<span>Augmente E ou diminue la f.c.é.m. du moteur.</span>';
      } else {
        const c = aso(), m = Math.max(c.s.P, c.d.P), w = p => Math.max(2, p/m*330), row = (y, t, o, col) => `<text x="122" y="${y + 24}" class="tk" text-anchor="end" style="font-weight:700">${t}</text><rect x="132" y="${y}" width="${w(o.P)}" height="38" rx="5" fill="${col}"/><text x="${140 + w(o.P)}" y="${y + 24}" class="tk">${num(o.P, 2)} W</text><text x="132" y="${y + 56}" class="tk">Req = ${num(o.U/o.I, 2)} Ω ; I = ${num(o.I, 2)} A ; rendement ${num(o.k*100, 1)} %</text>`;
        out([['Série', num(c.s.P, 2) + ' W'], ['Dérivation', num(c.d.P, 2) + ' W'], ['Maximum possible', num(st.E*st.E/4/st.r, 2) + ' W']]);
        $('g1').textContent = 'Puissance fournie dans chaque montage';
        $('sv').innerHTML = row(36, 'Série', c.s, '#2563eb') + row(142, 'Dérivation', c.d, '#e5484d');
        $('rd').innerHTML = `<span>R₁·R₂ = <b>${num(st.A*st.B, 2)}</b> et r² = <b>${num(st.r*st.r, 2)}</b></span><span>Le montage en série a toujours le meilleur rendement.</span>`;
      }
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('sM').onchange = e => { st.mode = e.target.value; draw(); };
    root.querySelectorAll('input[data-k]').forEach(i => { i.oninput = () => { st[i.dataset.k] = +i.value; draw(); }; });
    draw();
  }

  /* ----- Lois de Newton : solide sur un plan (horizontal ou incliné), force F parallèle au plan, frottement constant ----- */
  function simNewt(root){
    const st = {al:0, m:10, F:50, f:20, v0:0, t:0, g:0}, G0 = 10, TM = 5, DT = .01;
    const num = (v, d = 1) => (Math.abs(v) < 5e-4 ? 0 : v).toFixed(d).replace('.', ',').replace('-', '−');
    let X = [], V = [], A = [];
    const mot = () => st.F - st.m*G0*Math.sin(st.al*Math.PI/180);          // force motrice sur l'axe, sans le frottement
    const fr = v => { const a = mot(); return v > 1e-9 ? -st.f : v < -1e-9 ? st.f : Math.abs(a) <= st.f + 1e-9 ? -a : a > 0 ? -st.f : st.f; };
    function calc(){
      X = [0]; V = [st.v0]; A = [(mot() + fr(st.v0))/st.m]; let x = 0, v = st.v0;
      for(let i = 1; i <= TM/DT; i++){
        let reste = DT;
        for(let k = 0; k < 3 && reste > 1e-12; k++){ const a = (mot() + fr(v))/st.m, tz = v*a < 0 ? -v/a : 1e9, h = Math.min(reste, tz); x += v*h + a*h*h/2; v = h === tz ? 0 : v + a*h; reste -= h; }
        X.push(x); V.push(v); A.push((mot() + fr(v))/st.m);
      }
    }
    const i0 = () => Math.round(st.t/DT);
    const DEF = [
      {q:'Plan horizontal : obtiens une accélération de 2,0 m·s⁻² au départ, avec un frottement non nul.', ok:() => st.al === 0 && st.f > 0 && Math.abs(A[0] - 2) < .005},
      {q:'Première loi : le solide glisse à vitesse constante sur une pente.', ok:() => st.al > 0 && st.v0 !== 0 && Math.abs(mot() + fr(st.v0)) < .5},
      {q:'Le solide monte la pente, s’arrête, puis redescend en moins de 5 s.', ok:() => st.al > 0 && st.v0 > 0 && V[V.length - 1] < -.01},
      {q:'Descente sans frottement et sans force F : trouve l’angle qui donne a = −5,0 m·s⁻².', ok:() => st.F === 0 && st.f === 0 && Math.abs(A[0] + 5) < .005}
    ];
    const sl = (k, lab, a, b, s) => `<label>${lab} = <b id="v${k}"></b><input type="range" data-k="${k}" min="${a}" max="${b}" step="${s}" value="${st[k]}"></label>`;
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        ${sl('al', 'Pente α', 0, 40, 1)}${sl('m', 'Masse m', 2, 20, 1)}${sl('F', 'Force F', 0, 200, 1)}${sl('f', 'Frottement f', 0, 60, 1)}${sl('v0', 'Vitesse initiale v₀', -6, 10, 1)}${sl('t', 'Date t', 0, TM, .05)}
        <label>Courbe<select id="nG"><option value="0">vitesse v(t)</option><option value="1">position x(t)</option></select></label>
      </div>
      <div class="sim-out"><div>Accélération a(t)<br><b id="oA"></b></div><div>Vitesse v(t)<br><b id="oV"></b></div><div>Position x(t)<br><b id="oX"></b></div><div>Mouvement<br><b id="oM"></b></div></div>
      <div class="sim-g"><div class="sim-gt">Le solide et les forces à la date t</div><svg id="nS" viewBox="0 0 600 300"></svg></div>
      <div class="sim-g"><div class="sim-gt" id="nT"></div><svg id="nC" viewBox="0 0 600 250"></svg></div>
      <div class="sim-read" id="nR"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Axe parallèle au plan, dirigé vers le haut de la pente (vers la droite si α = 0). g = 10 m·s⁻². Le frottement est opposé au mouvement. Si le solide est au repos, il reste immobile tant que le frottement peut équilibrer les autres forces (valeur maximale supposée égale à f). Les flèches des forces ont la même échelle entre elles.</p>
    </div>`;
    const $ = id => root.querySelector('#' + id), RD = Math.PI/180;
    const nice = v => { const e = Math.pow(10, Math.floor(Math.log10(v))); return [1, 2, 2.5, 5, 10].map(k => k*e).find(k => k >= v*.999); };
    const ar = (x, y, dir, l, c, t) => { if(l < 3) return ''; const u = Math.cos(dir*RD), v = -Math.sin(dir*RD), X = x + l*u, Y = y + l*v, h = Math.min(12, l); return `<line x1="${x}" y1="${y}" x2="${X - .7*h*u}" y2="${Y - .7*h*v}" stroke="${c}" stroke-width="3.6"/><path d="M${X},${Y} L${X - h*u - .45*h*v},${Y - h*v + .45*h*u} L${X - h*u + .45*h*v},${Y - h*v - .45*h*u} Z" fill="${c}"/><text x="${X + 15*u}" y="${Y + 15*v + 5}" text-anchor="middle" style="fill:${c};font:700 16px Inter,sans-serif">${t}</text>`; };
    function draw(){
      calc(); const i = i0(), a = A[i], v = V[i], x = X[i], f = fr(v), al = st.al*RD, RN = st.m*G0*Math.cos(al);
      Object.entries({al:'°', m:' kg', F:' N', f:' N', v0:' m·s⁻¹'}).forEach(([k, u]) => { $('v' + k).textContent = String(st[k]).replace('-', '−') + u; }); $('vt').textContent = num(st.t, 2) + ' s';
      $('oA').textContent = num(a, 2) + ' m·s⁻²'; $('oV').textContent = num(v, 2) + ' m·s⁻¹'; $('oX').textContent = num(x, 2) + ' m';
      const nul = Math.abs(v) < 1e-6, a0 = Math.abs(a) < 1e-6; $('oM').textContent = nul ? (a0 ? 'repos' : 'vitesse nulle, a ≠ 0') : a0 ? 'uniforme' : a*v > 0 ? 'accéléré' : 'ralenti';
      // plan et solide : la position est ramenée à la longueur du dessin
      const LL = Math.min(520, 205/Math.max(Math.sin(al), .01)), xa = 300 - LL*Math.cos(al)/2, ya = st.al ? 282 : 200, mn = Math.min(0, ...X), sp = Math.max(...X, 0) - mn || 1, q = .2 + .5*(x - mn)/Math.max(sp, 1), px = xa + q*LL*Math.cos(al), py = ya - q*LL*Math.sin(al);
      const ex = xa + LL*Math.cos(al), ey = ya - LL*Math.sin(al), cx = px - 17*Math.sin(al), cy = py - 17*Math.cos(al), ech = 78/Math.max(st.m*G0, st.F);
      let s = st.al ? `<path d="M${xa},${ya} L${ex},${ya} L${ex},${ey} Z" fill="#94a3b8" opacity=".22"/><line x1="${xa}" y1="${ya}" x2="${ex}" y2="${ya}" class="ax"/><text x="${xa + 50}" y="${ya - 7}" class="tk">${st.al}°</text>` : '';
      s += `<line x1="${xa}" y1="${ya}" x2="${ex}" y2="${ey}" class="ax" stroke-width="3"/><rect x="${px - 27}" y="${py - 34}" width="54" height="34" rx="4" fill="#fbbf24" stroke="#1f2937" stroke-width="1.6" transform="rotate(${-st.al} ${px} ${py})"/>`;
      s += ar(cx, cy, -90, st.m*G0*ech, '#e5484d', 'P') + ar(cx, cy, 90 + st.al, RN*ech, '#2563eb', 'Rₙ') + ar(cx + 27*Math.cos(al), cy - 27*Math.sin(al), st.al, st.F*ech, '#16a34a', 'F') + (Math.abs(f) > 1e-6 ? ar(px + (f > 0 ? 27 : -27)*Math.cos(al) - 5*Math.sin(al), py - (f > 0 ? 27 : -27)*Math.sin(al) - 5*Math.cos(al), f > 0 ? st.al : 180 + st.al, Math.abs(f)*ech, '#7c3aed', 'f') : '');
      $('nS').innerHTML = s;
      const Y = st.g ? X : V, lo = Math.min(0, ...Y), hi = Math.max(0, ...Y), stp = nice(Math.max(hi - lo, .5)/5), j0 = Math.floor(lo/stp + 1e-9), j1 = Math.max(Math.ceil(hi/stp - 1e-9), j0 + 1), L0 = 58, R0 = 560, T = 14, B = 216, sx = t => L0 + t/TM*(R0 - L0), sy = w => B - (w - j0*stp)/((j1 - j0)*stp)*(B - T), dg = Math.abs(stp - Math.round(stp)) < 1e-9 ? 0 : Math.abs(stp*10 - Math.round(stp*10)) < 1e-9 ? 1 : 2;
      $('nT').textContent = st.g ? 'Position x (m) en fonction du temps (s)' : 'Vitesse v (m·s⁻¹) en fonction du temps (s)';
      let h = ''; for(let k = j0; k <= j1; k++) h += `<line x1="${L0}" y1="${sy(k*stp)}" x2="${R0}" y2="${sy(k*stp)}" class="${k ? 'gl gm' : 'ax'}"/><text x="${L0 - 6}" y="${sy(k*stp) + 4}" class="tk" text-anchor="end">${num(k*stp, dg)}</text>`;
      for(let k = 0; k <= TM; k++) h += `<line x1="${sx(k)}" y1="${T}" x2="${sx(k)}" y2="${B}" class="${k ? 'gl gm' : 'ax'}"/><text x="${sx(k)}" y="${B + 18}" class="tk" text-anchor="middle">${k}</text>`;
      h += `<path d="${Y.map((w, k) => (k ? 'L' : 'M') + sx(k*DT).toFixed(1) + ' ' + sy(w).toFixed(1)).join('')}" fill="none" stroke="#dc2626" stroke-width="2.8"/><line x1="${sx(st.t)}" y1="${T}" x2="${sx(st.t)}" y2="${B}" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="6 5"/><circle cx="${sx(st.t)}" cy="${sy(Y[i])}" r="5" fill="#dc2626"/>`;
      $('nC').innerHTML = h;
      $('nR').innerHTML = `<span>P = <b>${num(st.m*G0, 0)} N</b></span><span>Composante de P sur l’axe : <b>${num(-st.m*G0*Math.sin(al))} N</b></span><span>Rₙ = <b>${num(RN)} N</b></span><span>Somme des forces sur l’axe = <b>${num(mot() + f)} N</b> = m·a</span>`;
      DEF.forEach((d, k) => root.querySelector('#d' + k).classList.toggle('ok', d.ok()));
    }
    $('nG').onchange = e => { st.g = +e.target.value; draw(); };
    root.querySelectorAll('input[data-k]').forEach(e => { e.oninput = () => { st[e.dataset.k] = +e.value; draw(); }; });
    draw();
  }

  /* ----- Simulation : travail et puissance (sol horizontal, plan incliné, rotation) ----- */
  function simTrav(root){
    const st = {mode:'hor', F:100, a:30, f:40, d:10, dt:10, m:40, al:20, L:6, M:10, N:300, tr:20}, G0 = 10, RD = Math.PI/180;
    const num = (v, d = 1) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',').replace('-', '−');
    const J = v => Math.abs(v) >= 1000 ? num(v/1000, 2) + ' kJ' : num(v, 0) + ' J', Wt = v => Math.abs(v) >= 1000 ? num(v/1000, 2) + ' kW' : num(v, 0) + ' W';
    function calc(){
      if(st.mode === 'hor'){ const W = [['Traction F', st.F*st.d*Math.cos(st.a*RD), '#16a34a'], ['Poids P', 0, '#e5484d'], ['Réaction R', 0, '#2563eb'], ['Frottements f', -st.f*st.d, '#7c3aed']]; return {W, P:W[0][1]/st.dt}; }
      if(st.mode === 'inc'){ const W = [['Traction F', st.F*st.L, '#16a34a'], ['Poids P', -st.m*G0*st.L*Math.sin(st.al*RD), '#e5484d'], ['Réaction R', 0, '#2563eb'], ['Frottements f', -st.f*st.L, '#7c3aed']]; return {W, P:W[0][1]/st.dt, h:st.L*Math.sin(st.al*RD), Fe:st.m*G0*Math.sin(st.al*RD) + st.f}; }
      const om = st.N*Math.PI/30, th = 2*Math.PI*st.tr; return {W:[['Couple moteur', st.M*th, '#16a34a']], P:st.M*om, om, th, dt:th/om};
    }
    const sum = c => c.W.reduce((s, w) => s + w[1], 0);
    const DEF = [
      {q:'Sol horizontal : trouve un angle pour lequel la force F ne travaille pas.', ok:() => st.mode === 'hor' && st.a === 90},
      {q:'Sol horizontal : obtiens un travail de F négatif.', ok:() => st.mode === 'hor' && st.a > 90},
      {q:'Plan incliné : règle F pour une montée à vitesse constante (somme des travaux nulle, à 2 % près).', ok:() => { const c = calc(); return st.mode === 'inc' && Math.abs(sum(c)) <= 0.02*c.W[0][1]; }},
      {q:'Rotation : obtiens une puissance comprise entre 990 et 1010 W.', ok:() => st.mode === 'rot' && Math.abs(calc().P - 1000) <= 10}
    ];
    const sl = (id, lab, a, b, s) => `<label id="l${id}">${lab} = <b id="v${id}"></b><input type="range" data-k="${id}" min="${a}" max="${b}" step="${s}" value="${st[id]}"></label>`;
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Situation<select id="sM"><option value="hor">Force sur un sol horizontal</option><option value="inc">Montée sur un plan incliné</option><option value="rot">Couple moteur en rotation</option></select></label>
        ${sl('F', 'Force F', 0, 400, 5)}${sl('a', 'Angle entre F et le déplacement', 0, 180, 5)}${sl('d', 'Distance', 1, 20, 1)}${sl('m', 'Masse', 10, 80, 5)}${sl('al', 'Pente α', 0, 40, 1)}${sl('L', 'Longueur parcourue', 1, 10, 1)}${sl('f', 'Frottements f', 0, 100, 5)}${sl('dt', 'Durée', 1, 60, 1)}
        ${sl('M', 'Moment du couple', 1, 50, 1)}${sl('N', 'Vitesse de rotation', 60, 1500, 10)}${sl('tr', 'Nombre de tours', 1, 100, 1)}
      </div>
      <div class="sim-out"><div><span id="n1"></span><br><b id="o1"></b></div><div><span id="n2"></span><br><b id="o2"></b></div><div><span id="n3"></span><br><b id="o3"></b></div></div>
      <div class="sim-g"><div class="sim-gt" id="g1"></div><svg id="sv" viewBox="0 0 600 250"></svg></div>
      <div class="sim-g" id="gB"><div class="sim-gt">Travail de chaque force (moteur vers le haut, résistant vers le bas)</div><svg id="gT" viewBox="0 0 600 250"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">${fmt('W = F·d·cos α ; travail du poids en montée : −m·g·h ; frottements : −f·d. On prend g = 10 N·kg^{−1}. Si la somme des travaux est nulle, le mouvement peut être rectiligne uniforme. Rotation : W = M·Δθ et P = M·ω. La force de frottement est réglée librement ; elle ne dépend pas ici de l\'angle de traction.')}</p>
    </div>`;
    const $ = id => root.querySelector('#' + id);
    // flèche : départ, direction (degrés), longueur
    const ar = (x, y, dir, l, c, t) => { if(l < 6) return ''; const u = Math.cos(dir*RD), v = -Math.sin(dir*RD), X = x + l*u, Y = y + l*v; return `<line x1="${x}" y1="${y}" x2="${X - 8*u}" y2="${Y - 8*v}" stroke="${c}" stroke-width="4"/><path d="M${X},${Y} L${X - 13*u - 6*v},${Y - 13*v + 6*u} L${X - 13*u + 6*v},${Y - 13*v - 6*u} Z" fill="${c}"/><text x="${X + 15*u}" y="${Y + 15*v + 5}" text-anchor="middle" style="fill:${c};font:700 17px Inter,sans-serif">${t}</text>`; };
    const len = v => Math.min(120, 26 + v*0.24);
    function draw(){
      const M = st.mode, c = calc(), show = {F:M !== 'rot', a:M === 'hor', d:M === 'hor', m:M === 'inc', al:M === 'inc', L:M === 'inc', f:M !== 'rot', dt:M !== 'rot', M:M === 'rot', N:M === 'rot', tr:M === 'rot'};
      Object.entries(show).forEach(([k, v]) => { $('l' + k).style.display = v ? '' : 'none'; });
      Object.entries({F:' N', a:'°', d:' m', m:' kg', al:'°', L:' m', f:' N', dt:' s', M:' N·m', N:' tr·min⁻¹', tr:' tours'}).forEach(([k, u]) => { $('v' + k).textContent = st[k] + u; });
      $('gB').style.display = M === 'rot' ? 'none' : '';
      if(M === 'rot'){
        $('n1').textContent = 'Travail W'; $('o1').textContent = J(c.W[0][1]); $('n2').textContent = 'Puissance'; $('o2').textContent = Wt(c.P); $('n3').textContent = 'Durée'; $('o3').textContent = num(c.dt, 2) + ' s';
        $('g1').textContent = 'Travail du couple en fonction de l\'angle : W = M·Δθ';
        const xm = 700, ym = 35000, sx = v => 60 + v/xm*500, sy = v => 215 - v/ym*185; let s = '';
        for(let i = 0; i <= 7; i++) s += `<line x1="${sx(i*100)}" x2="${sx(i*100)}" y1="30" y2="215" class="gl gm"/><text x="${sx(i*100)}" y="233" class="tk" text-anchor="middle">${i*100}</text><line x1="60" x2="560" y1="${sy(i*5000)}" y2="${sy(i*5000)}" class="gl gm"/><text x="54" y="${sy(i*5000) + 4}" class="tk" text-anchor="end">${i*5}</text>`;
        s += `<line x1="60" x2="560" y1="215" y2="215" class="ax"/><line x1="60" x2="60" y1="30" y2="215" class="ax"/><text x="66" y="24" class="tk">W (kJ)</text><text x="560" y="247" class="tk" text-anchor="end">Δθ (rad)</text><line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(xm)}" y2="${sy(st.M*xm)}" stroke="#16a34a" stroke-width="3"/><circle cx="${sx(c.th)}" cy="${sy(c.W[0][1])}" r="7" fill="#f59e0b" stroke="#fff" stroke-width="2"/>`;
        $('sv').innerHTML = s;
        $('rd').innerHTML = `<span>ω = <b>${num(c.om)} rad·s⁻¹</b></span><span>Δθ = <b>${num(c.th)} rad</b></span><span>La pente de la droite est le moment : ${st.M} N·m</span>`;
      } else {
        const S = sum(c), eq = Math.abs(S) <= 0.02*Math.max(1, Math.abs(c.W[0][1]));
        $('n1').textContent = 'Travail de F'; $('o1').textContent = J(c.W[0][1]); $('n2').textContent = 'Somme des travaux'; $('o2').textContent = J(S); $('n3').textContent = 'Puissance moyenne de F'; $('o3').textContent = Wt(c.P);
        $('g1').textContent = M === 'hor' ? 'Les forces et le déplacement' : 'Montée sur le plan incliné';
        const al = M === 'inc' ? st.al : 0, r = al*RD, x0 = 70, y0 = M === 'inc' ? 226 : 178, LL = 440, x1 = x0 + LL*Math.cos(r), y1 = y0 - Math.min(LL*Math.sin(r), 1e9), k = al > 22 ? (y0 - 60)/(LL*Math.sin(r)) : 1, X1 = x0 + (x1 - x0)*k, Y1 = y0 - (y0 - y1)*k, bx = x0 + (X1 - x0)*0.42, by = y0 - (y0 - Y1)*0.42, cx = bx - 18*Math.sin(r), cy = by - 18*Math.cos(r);
        let s = M === 'inc' ? `<path d="M${x0},${y0} L${X1},${y0} L${X1},${Y1} Z" fill="#94a3b8" opacity=".25"/><line x1="${x0}" y1="${y0}" x2="${X1}" y2="${y0}" class="ax"/><line x1="${X1}" y1="${y0}" x2="${X1}" y2="${Y1}" class="ax"/><text x="${X1 + 8}" y="${(y0 + Y1)/2 + 5}" class="tk">h = ${num(c.h, 2)} m</text><text x="${x0 + 62}" y="${y0 - 5}" class="tk">${al}°</text>` : `<line x1="190" x2="480" y1="222" y2="222" stroke="#f59e0b" stroke-width="3"/><path d="M490,222 l-13,-6 v12 z" fill="#f59e0b"/><text x="335" y="243" class="tk" text-anchor="middle">déplacement : ${st.d} m</text>`;
        s += `<line x1="${x0}" y1="${y0}" x2="${X1}" y2="${Y1}" class="ax" stroke-width="3"/><rect x="${bx - 28}" y="${by - 36}" width="56" height="36" rx="4" fill="#fbbf24" stroke="#1f2937" stroke-width="1.6" transform="rotate(${-al} ${bx} ${by})"/>`;
        s += ar(cx, cy, -90, 52, '#e5484d', 'P') + ar(cx, cy, 90 + al, 62, '#2563eb', 'R') + (st.f ? ar(cx, cy, 180 + al, len(st.f), '#7c3aed', 'f') : '') + (st.F ? ar(cx, cy, M === 'hor' ? st.a : al, len(st.F), '#16a34a', 'F') : '');
        $('sv').innerHTML = s;
        const all = [...c.W, ['Somme', S, '#f59e0b']], mx = Math.max(100, ...all.map(w => Math.abs(w[1]))), Y = v => 118 - v/mx*78; let g = `<line x1="30" x2="580" y1="118" y2="118" class="ax"/>`;
        all.forEach((w, i) => { const x = 50 + i*108, y = Y(w[1]), h = Math.abs(y - 118); g += `<rect x="${x}" y="${Math.min(y, 118)}" width="66" height="${Math.max(h, 1.5)}" rx="3" fill="${w[2]}"/><text x="${x + 33}" y="${w[1] >= 0 ? y - 7 : y + 18}" class="tk" text-anchor="middle">${J(w[1])}</text><text x="${x + 33}" y="240" class="tk" text-anchor="middle">${w[0]}</text>`; });
        $('gT').innerHTML = g;
        const na = Math.abs(c.W[0][1]) < 1e-6 ? 'nul' : c.W[0][1] > 0 ? 'moteur' : 'résistant';
        $('rd').innerHTML = `<span>Travail de F : <b>${na}</b></span><span>${eq ? '<b>Les travaux se compensent</b> : la vitesse peut rester constante.' : 'La somme des travaux n\'est pas nulle : la vitesse varie.'}</span>${M === 'inc' ? `<span>Vitesse constante pour F = ${num(c.Fe, 0)} N</span>` : ''}`;
      }
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('sM').onchange = e => { st.mode = e.target.value; draw(); };
    root.querySelectorAll('input[data-k]').forEach(i => { i.oninput = () => { st[i.dataset.k] = +i.value; draw(); }; });
    draw();
  }

  /* ----- Simulation : calorimétrie (mélange dans un calorimètre) et courbe de chauffage de l'eau ----- */
  function simCalo(root){
    const CE = 4180, CG = 2100, LF = 3.35e5, LV = 2.26e6;
    const BODY = [{n:'Cuivre', c:390, f:'#c2773a'}, {n:'Fer', c:460, f:'#64748b'}, {n:'Aluminium', c:900, f:'#a8b4c4'}, {n:'Plomb', c:130, f:'#475569'}, {n:'Eau chaude', c:4180, f:'#38bdf8'}, {n:'Glace', c:2100, f:'#e0f2fe', ice:true}];
    const st = {mode:'mix', b:0, me:250, te:20, m:200, tb:90, ti:-10, C:60, P:500, mg:200, t0:-20, t:120};
    const num = (v, d = 1) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',');
    const col = t => { const k = Math.max(0, Math.min(1, t/100)); return `rgb(${Math.round(80 + 160*k)},${Math.round(165 - 70*k)},${Math.round(235 - 165*k)})`; };
    function mix(){
      const B = BODY[st.b], me = st.me/1000, m = st.m/1000, Ce = me*CE + st.C;
      if(!B.ice){ const Cb = m*B.c, tf = (Ce*st.te + Cb*st.tb)/(Ce + Cb); return {tf, Qe:Ce*(tf - st.te), Qb:Cb*(tf - st.tb), tb:st.tb, fond:0, txt:'Pas de changement d\'état : température finale entre les deux températures initiales.'}; }
      const Qd = Ce*st.te, Q1 = m*CG*-st.ti, Q2 = m*LF;
      if(Qd >= Q1 + Q2){ const tf = (Qd - Q1 - Q2)/(Ce + m*CE); return {tf, Qe:Ce*(tf - st.te), Qb:-Ce*(tf - st.te), tb:st.ti, fond:st.m, txt:'Toute la glace fond, puis l\'eau de fusion se réchauffe.'}; }
      if(Qd >= Q1){ const f = (Qd - Q1)/LF*1000; return {tf:0, Qe:-Qd, Qb:Qd, tb:st.ti, fond:f, txt:`Fusion partielle : il reste ${num(st.m - f, 0)} g de glace.`}; }
      const g = (Q1 - Qd)/LF*1000; return {tf:0, Qe:-Q1, Qb:Q1, tb:st.ti, fond:-g, txt:`La glace est très froide : ${num(g)} g d'eau se solidifient.`};
    }
    function heat(){
      const m = st.mg/1000, d1 = m*CG*-st.t0/st.P, d2 = m*LF/st.P, d3 = m*CE*100/st.P, d4 = m*LV/st.P, T = [0, d1, d1 + d2, d1 + d2 + d3, d1 + d2 + d3 + d4];
      const tm = Math.min(T[4], T[3]*1.35), t = tm*st.t/300; let th, et;
      if(t < T[1]){ th = st.t0 + (0 - st.t0)*t/d1; et = 'glace'; } else if(t < T[2]){ th = 0; et = `glace + eau (${num((t - T[1])/d2*st.mg, 0)} g fondus)`; }
      else if(t < T[3]){ th = (t - T[2])/d3*100; et = 'eau liquide'; } else { th = 100; et = `eau + vapeur (${num((t - T[3])/d4*st.mg, 0)} g vaporisés)`; }
      return {T, tm, t, th, et};
    }
    const DEF = [
      {q:'Mélange : avec un métal, obtiens une température finale supérieure à 35 °C.', ok:() => st.mode === 'mix' && st.b < 4 && mix().tf > 35},
      {q:'Mélange : ajoute de la glace qui ne fond que partiellement (θ_{f} = 0 °C).', ok:() => { const c = mix(); return st.mode === 'mix' && !!BODY[st.b].ice && c.tf === 0 && c.fond > 0 && c.fond < st.m; }},
      {q:'Mélange : avec de la glace, obtiens une température finale entre 9 et 11 °C.', ok:() => { const c = mix(); return st.mode === 'mix' && !!BODY[st.b].ice && c.tf >= 9 && c.tf <= 11; }},
      {q:'Chauffage : place le curseur au moment où la moitié de la glace est fondue (à 5 % près).', ok:() => { const h = heat(); return st.mode === 'heat' && h.t > h.T[1] && h.t < h.T[2] && Math.abs((h.t - h.T[1])/(h.T[2] - h.T[1]) - 0.5) < 0.05; }}
    ];
    const sl = (id, lab, k, a, b, s) => `<label id="l${id}">${lab} = <b id="v${id}"></b><input type="range" id="s${id}" data-k="${k}" min="${a}" max="${b}" step="${s}" value="${st[k]}"></label>`;
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Expérience<select id="sM"><option value="mix">Mélange dans un calorimètre</option><option value="heat">Chauffage de la glace à puissance constante</option></select></label>
        <label id="lB">Corps ajouté<select id="sB">${BODY.map((b, i) => `<option value="${i}">${b.n}</option>`).join('')}</select></label>
        ${sl('me', 'Masse d\'eau', 'me', 100, 500, 10)}${sl('te', 'Température de l\'eau', 'te', 5, 60, 1)}${sl('m', 'Masse du corps ajouté', 'm', 20, 400, 10)}${sl('tb', 'Température du corps', 'tb', 60, 100, 1)}${sl('ti', 'Température de la glace', 'ti', -20, 0, 1)}${sl('C', 'Capacité du calorimètre', 'C', 0, 200, 10)}
        ${sl('P', 'Puissance de chauffage', 'P', 100, 1000, 50)}${sl('mg', 'Masse de glace', 'mg', 50, 500, 10)}${sl('t0', 'Température initiale', 't0', -30, -5, 1)}${sl('t', 'Temps', 't', 0, 300, 1)}
      </div>
      <div class="sim-out"><div><span id="n1"></span><br><b id="o1"></b></div><div><span id="n2"></span><br><b id="o2"></b></div><div><span id="n3"></span><br><b id="o3"></b></div></div>
      <div class="sim-g" id="gC"><div class="sim-gt">Le calorimètre à l'équilibre</div><svg id="sv" viewBox="0 0 600 210"></svg></div>
      <div class="sim-g"><div class="sim-gt" id="gt"></div><svg id="gT" viewBox="0 0 600 250"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">${fmt('Système isolé : la somme des chaleurs échangées est nulle. Sans changement d\'état : Q = m·c·Δθ ; pendant un palier : Q = ±m·L. Données : c_{eau} = 4180, c_{glace} = 2100 J·kg^{−1}·K^{−1}, L_{f} = 3,35×10^{5} et L_{v} = 2,26×10^{6} J·kg^{−1}. L\'allure des courbes de mélange en fonction du temps est schématique ; seules les températures initiales et finale sont calculées.')}</p>
    </div>`;
    const $ = id => root.querySelector('#' + id);
    function axes(xm, y0, y1, xs, xl, yl, ys){
      const H = 250, L0 = 52, B = H - 30, T = 18, R0 = 570, sx = v => L0 + v/xm*(R0 - L0), sy = v => B - (v - y0)/(y1 - y0)*(B - T); let g = '';
      for(let v = Math.ceil(y0/ys)*ys; v <= y1 + 1e-9; v += ys) g += `<line x1="${L0}" y1="${sy(v)}" x2="${R0}" y2="${sy(v)}" class="gl gm"/><text x="${L0 - 6}" y="${sy(v) + 4}" class="tk" text-anchor="end">${String(v).replace('-', '−')}</text>`;
      if(xs) for(let i = 0; i <= 5; i++) g += `<line x1="${sx(xm*i/5)}" y1="${T}" x2="${sx(xm*i/5)}" y2="${B}" class="gl gm"/><text x="${sx(xm*i/5)}" y="${H - 14}" class="tk" text-anchor="middle">${num(xm*i/5, 0)}</text>`;
      return {sx, sy, g:g + `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${T}" x2="${L0}" y2="${B}" class="ax"/><text x="${R0}" y="${B - 6}" class="tk" text-anchor="end">${xl}</text><text x="${L0 + 6}" y="${T + 8}" class="tk">${yl}</text>`};
    }
    const line = (p, c, d = '') => `<polyline fill="none" stroke="${c}" stroke-width="3" stroke-linejoin="round" ${d} points="${p.map(q => q.map(v => v.toFixed(1)).join(',')).join(' ')}"/>`;
    function draw(){
      const X = st.mode === 'mix', ice = !!BODY[st.b].ice, show = {B:X, me:X, te:X, m:X, tb:X && !ice, ti:X && ice, C:X, P:!X, mg:!X, t0:!X, t:!X};
      Object.entries(show).forEach(([k, v]) => { $('l' + k).style.display = v ? '' : 'none'; }); $('gC').style.display = X ? '' : 'none';
      const u = {me:' g', te:' °C', m:' g', tb:' °C', ti:' °C', C:' J/K', P:' W', mg:' g', t0:' °C'}; Object.entries(u).forEach(([k, s]) => { $('v' + k).textContent = String(st[k]).replace('-', '−') + (k === 'C' ? ' J·K⁻¹' : s); });
      if(X){
        const c = mix(), b = BODY[st.b];
        $('n1').textContent = 'θ finale'; $('o1').textContent = num(c.tf) + ' °C'; $('n2').textContent = 'Q eau + calorimètre'; $('o2').textContent = num(c.Qe, 0).replace('-', '−') + ' J'; $('n3').textContent = 'Q corps ajouté'; $('o3').textContent = num(c.Qb, 0).replace('-', '−') + ' J';
        const h = 40 + st.me/500*70, y = 180 - h, reste = ice ? Math.max(0, st.m - Math.max(0, c.fond)) : st.m, w = 18 + Math.sqrt(reste)*2; let s = `<rect x="170" y="34" width="260" height="160" rx="16" fill="#94a3b8" opacity=".45"/><rect x="186" y="42" width="228" height="142" rx="10" fill="#fde68a" opacity=".5"/><rect x="202" y="44" width="196" height="136" rx="8" fill="var(--surface)" stroke="#64748b" stroke-width="2"/><rect x="204" y="${y}" width="192" height="${h - 2}" rx="6" fill="${col(c.tf)}" opacity=".62"/><rect x="160" y="26" width="280" height="14" rx="5" fill="#64748b"/>`;
        if(ice){ for(let i = 0, k = Math.ceil(reste/40); i < k; i++) s += `<rect x="${262 + (i % 5)*25}" y="${y - 5 + Math.floor(i/5)*23}" width="20" height="20" rx="4" fill="#f0f9ff" stroke="#38bdf8" stroke-width="1.5" transform="rotate(${(i*23) % 40 - 18} ${272 + (i % 5)*25} ${y + 5 + Math.floor(i/5)*23})"/>`; }
        else if(st.b < 4) s += `<rect x="${320 - w/2}" y="${178 - w*0.7}" width="${w}" height="${w*0.7}" rx="3" fill="${b.f}" stroke="#1f2937" stroke-width="1.5"/>`;
        const lv = Math.max(4, Math.min(100, c.tf + 4)); s += `<rect x="228" y="6" width="12" height="132" rx="6" fill="#fff" stroke="#475569" stroke-width="1.6"/><rect x="231.500" y="${136 - lv*1.2}" width="5" height="${lv*1.2 + 6}" fill="#e5484d"/><circle cx="234" cy="146" r="10" fill="#e5484d" stroke="#475569" stroke-width="1.6"/><text x="452" y="90" class="tk">θ = ${num(c.tf)} °C</text><text x="452" y="112" class="tk">${ice ? (reste > 0.5 ? num(reste, 0) + ' g de glace' : 'plus de glace') : b.n}</text>`;
        $('sv').innerHTML = s;
        const lo = Math.min(0, c.tb), hi = Math.max(st.te, c.tb, c.tf) > 60 ? 100 : 60, a = axes(10, lo < 0 ? -20 : 0, hi, false, 'temps', 'θ (°C)', 20), P = (t0) => Array.from({length:61}, (_, i) => [a.sx(i/6), a.sy(c.tf + (t0 - c.tf)*Math.exp(-i/11))]);
        $('gt').textContent = 'Évolution des températures : eau (bleu) et corps ajouté (rouge)';
        $('gT').innerHTML = a.g + `<line x1="52" x2="570" y1="${a.sy(c.tf)}" y2="${a.sy(c.tf)}" stroke="#16a34a" stroke-width="1.6" stroke-dasharray="6 5"/><text x="${c.tf > 12 ? 560 : 500}" y="${a.sy(c.tf) + (c.tf > 12 ? 16 : -8)}" class="tk" text-anchor="end">θ finale = ${num(c.tf)} °C</text>` + line(P(st.te), '#2563eb') + line(P(c.tb), '#e5484d');
        $('rd').innerHTML = `<span>${c.txt}</span><span>Bilan : <b>Q₁ + Q₂ = 0</b></span>`;
      } else {
        const h = heat(), a = axes(h.tm, -40, 120, true, 't (s)', 'θ (°C)', 20), th = i => [st.t0, 0, 0, 100, 100][i], C = ['#2563eb', '#7c3aed', '#0891b2', '#e5484d'];
        $('vt').textContent = num(h.t, 0) + ' s'; $('n1').textContent = 'θ'; $('o1').textContent = num(h.th).replace('-', '−') + ' °C'; $('n2').textContent = 'Énergie reçue'; $('o2').textContent = num(st.P*h.t/1000) + ' kJ'; $('n3').textContent = 'État'; $('o3').textContent = h.et.split(' (')[0];
        $('gt').textContent = 'Courbe de chauffage θ(t) : glace, fusion, eau liquide, vaporisation'; let g = a.g;
        for(let i = 0; i < 4; i++){ const e = Math.min(h.T[i + 1], h.tm); g += line([[a.sx(h.T[i]), a.sy(th(i))], [a.sx(e), a.sy(th(i + 1))]], C[i]); }
        $('gT').innerHTML = g + `<line x1="${a.sx(h.t)}" x2="${a.sx(h.t)}" y1="18" y2="220" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="5 4"/><circle cx="${a.sx(h.t)}" cy="${a.sy(h.th)}" r="6.500" fill="#f59e0b" stroke="#fff" stroke-width="2"/>`;
        $('rd').innerHTML = `<span>À t = ${num(h.t, 0)} s : <b>${h.et}</b></span><span>Fusion : de ${num(h.T[1], 0)} à ${num(h.T[2], 0)} s</span><span>Ébullition à partir de ${num(h.T[3], 0)} s</span>`;
      }
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('sM').onchange = e => { st.mode = e.target.value; draw(); };
    $('sB').onchange = e => { st.b = +e.target.value; draw(); };
    root.querySelectorAll('input[data-k]').forEach(i => { i.oninput = () => { st[i.dataset.k] = +i.value; draw(); }; });
    draw();
  }
  /* ----- Simulation : dosage acido-basique pH-métrique (courbe pH = f(V), dérivée, indicateurs) ----- */
  function simDosage(root){
    const KW = 1e-14;
    const AC = [{n:'HF / F⁻', pka:3.2, a:'HF', b:'F⁻'}, {n:'HCOOH / HCOO⁻', pka:3.8, a:'HCOOH', b:'HCOO⁻'}, {n:'C₆H₅COOH / C₆H₅COO⁻', pka:4.2, a:'C₆H₅COOH', b:'C₆H₅COO⁻'}, {n:'CH₃COOH / CH₃COO⁻', pka:4.8, a:'CH₃COOH', b:'CH₃COO⁻'}, {n:'C₂H₅COOH / C₂H₅COO⁻', pka:4.9, a:'C₂H₅COOH', b:'C₂H₅COO⁻'}];
    const BA = [{n:'NH₄⁺ / NH₃', pka:9.2, a:'NH₄⁺', b:'NH₃'}, {n:'(CH₃)₃NH⁺ / (CH₃)₃N', pka:9.9, a:'(CH₃)₃NH⁺', b:'(CH₃)₃N'}, {n:'CH₃NH₃⁺ / CH₃NH₂', pka:10.7, a:'CH₃NH₃⁺', b:'CH₃NH₂'}];
    const IND = [{n:'hélianthine', lo:3.1, hi:4.4}, {n:'rouge de méthyle', lo:4.2, hi:6.2}, {n:'B.B.T', lo:6.0, hi:7.6}, {n:'rouge de crésol', lo:7.2, hi:8.8}, {n:'phénolphtaléine', lo:8.2, hi:10}];
    const CA = [0.01, 0.02, 0.05, 0.1], VAS = [10, 20, 25], CBS = [0.05, 0.1];
    const st = {t:'AHBF', k:3, c:2, va:1, cb:1, v:0.5, ind:-1};
    const num = (v, d) => v.toFixed(d).replace('.', ',');
    const sci = v => { if(!v) return '0'; const e = Math.floor(Math.log10(Math.abs(v))), m = v/Math.pow(10, e); return `${num(m, 2)}×10<sup>${String(e).replace('-', '−')}</sup>`; };
    const list = () => st.t === 'BHAF' ? BA : AC;
    function pHof(V){            // V en mL ; équilibre : bilan de charge résolu par dichotomie sur log10(h)
      const Va = VAS[st.va]/1000, Ca = CA[st.c], Cb = CBS[st.cb], v = V/1000, Vt = Va + v;
      const Ct = Ca*Va/Vt, Tt = Cb*v/Vt, Ka = Math.pow(10, -list()[st.k].pka);
      const G = h => st.t === 'AHBF' ? Tt + h - KW/h - Ct*Ka/(Ka + h) : st.t === 'BHAF' ? h + Ct*h/(Ka + h) - KW/h - Tt : Tt + h - KW/h - Ct;
      let lo = -15, hi = 1;
      for(let i = 0; i < 70; i++){ const m = (lo + hi)/2; if(G(Math.pow(10, m)) > 0) hi = m; else lo = m; }
      return -(lo + hi)/2;
    }
    const VE = () => CA[st.c]*VAS[st.va]/CBS[st.cb];
    const DEF = [
      {q:'Dose un acide faible (pK_A = 4,8) : obtiens un pH_E supérieur à 8 à l\'équivalence.', ok:() => st.t === 'AHBF' && pHof(VE()) > 8},
      {q:'Place le curseur à la demi-équivalence d\'un acide faible : le pH doit être égal au pK_A (à 0,1 près).', ok:() => st.t === 'AHBF' && Math.abs(st.v - 0.5) < 0.012 && Math.abs(pHof(st.v*VE()) - list()[st.k].pka) < 0.1},
      {q:'Dose une base faible par l\'acide chlorhydrique et choisis l\'indicateur adéquat (zone de virage contenant le pH_E).', ok:() => st.t === 'BHAF' && st.ind >= 0 && IND[st.ind].lo <= pHof(VE()) && pHof(VE()) <= IND[st.ind].hi},
      {q:'Dosage acide fort / base forte : retrouve pH_E = 7 puis choisis le B.B.T.', ok:() => st.t === 'AFBF' && st.ind === 2}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Dosage<select id="dT"><option value="AHBF">acide faible par la soude (HO⁻)</option><option value="BHAF">base faible par HCl (H₃O⁺)</option><option value="AFBF">acide fort par la soude (HO⁻)</option></select></label>
        <label id="dKl">Couple<select id="dK"></select></label>
        <label>C du dosé = <b id="dCo"></b><input type="range" id="dC" min="0" max="${CA.length-1}" step="1" value="${st.c}"></label>
        <label>Volume dosé<select id="dVa">${VAS.map((x, i) => `<option value="${i}">${x} mL</option>`).join('')}</select></label>
        <label>C du titrant<select id="dCb">${CBS.map((x, i) => `<option value="${i}">${num(x, 3)} mol·L⁻¹</option>`).join('')}</select></label>
        <label>V versé = <b id="dVo"></b><input type="range" id="dV" min="0" max="2" step="0.01" value="${st.v}"></label>
        <label>Indicateur<select id="dI"><option value="-1">— aucun —</option>${IND.map((x, i) => `<option value="${i}">${x.n} (${num(x.lo, 1)} – ${num(x.hi, 1)})</option>`).join('')}</select></label>
      </div>
      <div class="sim-out"><div>pH<br><b id="oP"></b></div><div>V<sub>E</sub><br><b id="oV"></b></div><div>pH<sub>E</sub><br><b id="oE"></b></div></div>
      <div class="sim-g"><div class="sim-gt">Courbe pH = f(V) (bleu), dérivée dpH/dV (orange pointillé, échelle arbitraire) et zone de virage de l'indicateur</div><svg id="dG" viewBox="0 0 600 260"></svg></div>
      <div class="sim-read" id="dR"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Observe : l'équivalence se situe au maximum de la dérivée ; pour un acide faible pH<sub>E</sub> &gt; 7, pour une base faible pH<sub>E</sub> &lt; 7, pour fort/fort pH<sub>E</sub> = 7. À la demi-équivalence, pH = pK<sub>A</sub>.</p></div>`;
    const $ = id => root.querySelector('#' + id);
    function fillK(){ $('dK').innerHTML = list().map((x, i) => `<option value="${i}">${x.n} (pK<sub>A</sub> = ${num(x.pka, 1)})</option>`).join(''); st.k = Math.min(st.k, list().length - 1); $('dK').value = st.k; $('dKl').style.display = st.t === 'AFBF' ? 'none' : ''; }
    function draw(){
      const ve = VE(), vmax = 2*ve;   // st.v ∈ [0, 2] : multiple de V_E
      const Vv = st.v*ve;
      const ph = pHof(Vv), pE = pHof(ve);
      $('dCo').innerHTML = `${sci(CA[st.c])} mol·L<sup>−1</sup>`; $('dVo').innerHTML = `${num(Vv, 1)} mL`;
      $('oP').innerHTML = num(ph, 2); $('oV').innerHTML = `${num(ve, 1)} mL`; $('oE').innerHTML = num(pE, 2);
      const H = 260, L0 = 44, B = H - 30, T = 14, R0 = 590, sx = v => L0 + v/vmax*(R0 - L0), sy = p => B - p/14*(B - T);
      let g = '';
      const nx = vmax <= 30 ? 5 : 10;
      for(let v = 0; v <= vmax + 1e-9; v += nx){ const x = sx(v); g += `<line x1="${x}" y1="${T}" x2="${x}" y2="${B}" class="gl gm"/><text x="${x}" y="${H-14}" class="tk" text-anchor="middle">${v}</text>`; }
      for(let p = 0; p <= 14; p += 2){ const y = sy(p); g += `<line x1="${L0}" y1="${y}" x2="${R0}" y2="${y}" class="gl${p % 4 ? '' : ' gm'}"/><text x="${L0-6}" y="${y+4}" class="tk" text-anchor="end">${p}</text>`; }
      g += `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${T}" x2="${L0}" y2="${B}" class="ax"/><text x="${R0}" y="${B-6}" class="tk" text-anchor="end">V (mL)</text><text x="${L0+6}" y="${T+10}" class="tk">pH</text>`;
      if(st.ind >= 0){ const I = IND[st.ind]; g += `<rect x="${L0}" y="${sy(I.hi)}" width="${R0-L0}" height="${sy(I.lo)-sy(I.hi)}" fill="#f59e0b" opacity=".22"/>`; }
      let pc = '', dc = '', dm = 0; const N = 300, ds = [];
      for(let i = 0; i <= N; i++){ const v = vmax*i/N, p = pHof(v); pc += `${i ? 'L' : 'M'}${sx(v).toFixed(1)} ${sy(p).toFixed(1)}`; if(i && i < N){ const d = Math.abs(pHof(v + vmax/N/4) - pHof(v - vmax/N/4)); ds.push([v, d]); dm = Math.max(dm, d); } }
      ds.forEach(([v, d], i) => { dc += `${i ? 'L' : 'M'}${sx(v).toFixed(1)} ${(B - d/dm*(B - T)*0.9).toFixed(1)}`; });
      g += `<path d="${dc}" fill="none" stroke="#f97316" stroke-width="1.6" stroke-dasharray="4 3"/><path d="${pc}" fill="none" stroke="#2563eb" stroke-width="2.6"/>`;
      g += `<line x1="${sx(ve)}" y1="${T}" x2="${sx(ve)}" y2="${B}" stroke="#e11d48" stroke-dasharray="4 4"/><text x="${sx(ve)+4}" y="${B-6}" class="tk" fill="#e11d48">V<tspan font-size="8" dy="2">E</tspan></text>`;
      if(st.t !== 'AFBF'){ const pk = list()[st.k].pka; g += `<line x1="${L0}" y1="${sy(pk)}" x2="${sx(ve/2)}" y2="${sy(pk)}" stroke="#16a34a" stroke-dasharray="3 3"/><line x1="${sx(ve/2)}" y1="${sy(pk)}" x2="${sx(ve/2)}" y2="${B}" stroke="#16a34a" stroke-dasharray="3 3"/><text x="${sx(ve/2)+4}" y="${B-6}" class="tk" fill="#16a34a">V<tspan font-size="8" dy="2">E</tspan><tspan dy="-2">/2</tspan></text>`; }
      const xp = sx(Vv);
      g += `<line x1="${xp}" y1="${T}" x2="${xp}" y2="${B}" class="mk"/><circle cx="${xp}" cy="${sy(ph)}" r="5" class="dot"/>`;
      $('dG').innerHTML = g;
      /* composition (mmol) */
      const n0 = CA[st.c]*VAS[st.va], nt = CBS[st.cb]*Vv, cp = list()[st.k];
      const lab = st.t === 'AHBF' ? [cp.a, cp.b, 'HO⁻'] : st.t === 'BHAF' ? [cp.b, cp.a, 'H₃O⁺'] : ['H₃O⁺', '(ions spectateurs)', 'HO⁻'];
      const xf = Math.min(n0, nt), rest = Math.max(n0 - nt, 0), exc = Math.max(nt - n0, 0);
      let comp;
      if(st.t === 'AFBF') comp = `<span>n(H₃O⁺) = <b>${num(rest, 3)}</b> mmol</span><span>n(HO⁻ en excès) = <b>${num(exc, 3)}</b> mmol</span>`;
      else comp = `<span>n(${lab[0]}) = <b>${num(rest, 3)}</b> mmol</span><span>n(${lab[1]}) = <b>${num(xf, 3)}</b> mmol</span><span>n(${lab[2]}) en excès = <b>${num(exc, 3)}</b> mmol</span>`;
      const K = st.t === 'AHBF' ? `K = 10<sup>${num(14 - cp.pka, 1)}</sup>` : st.t === 'BHAF' ? `K = 10<sup>${num(cp.pka, 1)}</sup>` : 'K = 10<sup>14</sup>';
      let ic = '';
      if(st.ind >= 0){ const I = IND[st.ind], okI = I.lo <= pE && pE <= I.hi; ic = `<span>${I.n} : ${okI ? '✔ la zone contient pH<sub>E</sub> → adéquat' : '✘ la zone ne contient pas pH<sub>E</sub>'}</span>`; }
      $('dR').innerHTML = `${comp}<span>${K} (totale)</span>${ic}<span>${Vv < ve - 1e-6 ? 'avant l\'équivalence' : Vv > ve + 1e-6 ? 'après l\'équivalence' : 'à l\'équivalence'}</span>`;
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('dT').onchange = e => { st.t = e.target.value; fillK(); draw(); };
    $('dK').onchange = e => { st.k = +e.target.value; draw(); };
    $('dC').oninput = e => { st.c = +e.target.value; draw(); };
    $('dVa').onchange = e => { st.va = +e.target.value; draw(); };
    $('dCb').onchange = e => { st.cb = +e.target.value; draw(); };
    $('dV').oninput = e => { st.v = +e.target.value; draw(); };
    $('dI').onchange = e => { st.ind = +e.target.value; draw(); };
    $('dVa').value = st.va; $('dCb').value = st.cb;
    fillK(); draw();
  }

  function simSuivi(root){
    const RX = [
      {n:'Zn + 2 H₃O⁺ → Zn²⁺ + H₂ (+ 2 H₂O)', re:[['Zn',1],['H₃O⁺',2]], pr:[['Zn²⁺',1],['H₂',1]], v0:[6,10]},
      {n:'Cu²⁺ + 2 HO⁻ → Cu(OH)₂', re:[['Cu²⁺',1],['HO⁻',2]], pr:[['Cu(OH)₂',1]], v0:[5,8]},
      {n:'2 Al + 3 Cu²⁺ → 2 Al³⁺ + 3 Cu', re:[['Al',2],['Cu²⁺',3]], pr:[['Al³⁺',2],['Cu',3]], v0:[8,9]},
      {n:'N₂ + 3 H₂ → 2 NH₃', re:[['N₂',1],['H₂',3]], pr:[['NH₃',2]], v0:[4,9]},
      {n:'C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O', re:[['C₃H₈',1],['O₂',5]], pr:[['CO₂',3],['H₂O',4]], v0:[2,8]},
      {n:'4 Fe + 3 O₂ → 2 Fe₂O₃', re:[['Fe',4],['O₂',3]], pr:[['Fe₂O₃',2]], v0:[8,5]}
    ];
    const COL = ['#2563eb','#e5484d','#0d9488','#f59e0b'];
    const st = {r:0, a:RX[0].v0[0], b:RX[0].v0[1], f:100};
    const num = (v, d = 1) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',');
    function calc(){
      const R = RX[st.r], n0 = [st.a, st.b];
      const xs = R.re.map(([, nu], i) => n0[i]/nu), xmax = Math.min(...xs);
      const lim = R.re.filter((_, i) => Math.abs(xs[i] - xmax) < 1e-9).map(r => r[0]);
      const x = xmax*st.f/100;
      const sp = R.re.map(([nm, nu], i) => ({nm, nu, n0:n0[i], sg:-1, n:n0[i] - nu*x, nf:n0[i] - nu*xmax}))
        .concat(R.pr.map(([nm, nu]) => ({nm, nu, n0:0, sg:1, n:nu*x, nf:nu*xmax})));
      return {R, n0, xs, xmax, lim, x, sp};
    }
    const DEF = [
      {q:'Obtiens un mélange stœchiométrique (les deux réactifs disparaissent en même temps).', ok:() => { const c = calc(); return c.n0[0] > 0 && Math.abs(c.xs[0] - c.xs[1]) < 1e-9; }},
      {q:'Choisis les quantités pour que le deuxième réactif soit le réactif limitant.', ok:() => { const c = calc(); return c.xs[1] < c.xs[0] - 1e-9; }},
      {q:'Obtiens x_max = 5,0 mmol.', ok:() => Math.abs(calc().xmax - 5) < 1e-9},
      {q:'Obtiens au moins 10 mmol du premier produit à l\'état final.', ok:() => { const c = calc(); return c.R.pr[0][1]*c.xmax >= 10 - 1e-9; }}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Réaction<select id="rS">${RX.map((x, i) => `<option value="${i}">${x.n}</option>`).join('')}</select></label>
        <label><span id="lA"></span> : n₀ = <b id="vA"></b><input type="range" id="sA" min="0" max="20" step="0.5" value="${st.a}"></label>
        <label><span id="lB"></span> : n₀ = <b id="vB"></b><input type="range" id="sB" min="0" max="20" step="0.5" value="${st.b}"></label>
        <label>Avancement x = <b id="vX"></b> (de 0 à x_max)<input type="range" id="sX" min="0" max="100" step="1" value="${st.f}"></label>
      </div>
      <div class="sim-out"><div>x_max<br><b id="oM"></b></div><div>Réactif limitant<br><b id="oL"></b></div><div>x courant<br><b id="oX"></b></div></div>
      <div class="sim-g"><div class="sim-gt">Quantités de matière à l'avancement x</div><div id="bars" class="bars"></div></div>
      <div class="sim-g"><div class="sim-gt">n = f(x) pour chaque espèce</div><svg id="gN" viewBox="0 0 600 230"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Pour trouver x_max, calcule pour chaque réactif la valeur n₀ / coefficient : la plus petite donne x_max et désigne le réactif limitant. Si les deux valeurs sont égales, le mélange est stœchiométrique. Les quantités sont en mmol.</p>
    </div>`;
    const $ = id => root.querySelector('#' + id);
    function draw(){
      const c = calc(), R = c.R;
      $('lA').textContent = R.re[0][0]; $('lB').textContent = R.re[1][0];
      $('vA').textContent = num(st.a) + ' mmol'; $('vB').textContent = num(st.b) + ' mmol';
      $('vX').textContent = num(c.x, 2) + ' mmol';
      $('oM').textContent = num(c.xmax, 2) + ' mmol';
      $('oL').textContent = c.lim.length > 1 ? 'aucun (stœchiométrique)' : c.lim[0];
      $('oX').textContent = num(c.x, 2) + ' mmol';
      const mx = Math.max(1, ...c.sp.map(s => Math.max(s.n0, s.nf, s.n)));
      $('bars').innerHTML = c.sp.map(s => `<div class="bar"><span class="bl">${s.nm}</span><span class="bt"><i style="width:${Math.max(0, s.n)/mx*100}%"></i></span><span class="bv">n = ${num(s.n, 2)} mmol (état initial : ${num(s.n0, 1)} mmol ; état final : ${num(s.nf, 2)} mmol)</span></div>`).join('');
      const H = 230, L0 = 52, B = H - 28, T = 14, R0 = 560;
      const xm = Math.max(c.xmax, 0.5), sx = v => L0 + v/xm*(R0 - L0), sy = v => B - v/mx*(B - T);
      let g = '';
      for(let i = 0; i <= 5; i++){ const xv = xm*i/5, yv = mx*i/5;
        g += `<line x1="${sx(xv)}" y1="${T}" x2="${sx(xv)}" y2="${B}" class="gl gm"/><text x="${sx(xv)}" y="${H - 12}" class="tk" text-anchor="middle">${num(xv, 1)}</text>`;
        g += `<line x1="${L0}" y1="${sy(yv)}" x2="${R0}" y2="${sy(yv)}" class="gl gm"/><text x="${L0 - 6}" y="${sy(yv) + 4}" class="tk" text-anchor="end">${num(yv, 1)}</text>`; }
      g += `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${T}" x2="${L0}" y2="${B}" class="ax"/><text x="${R0}" y="${B - 6}" class="tk" text-anchor="end">x (mmol)</text><text x="${L0 + 6}" y="${T + 10}" class="tk">n (mmol)</text>`;
      c.sp.forEach((s, i) => {
        g += `<line x1="${sx(0)}" y1="${sy(s.n0)}" x2="${sx(xm)}" y2="${sy(s.n0 + s.sg*s.nu*xm)}" stroke="${COL[i % 4]}" stroke-width="2.6" stroke-linecap="round"/>`;
        g += `<text x="${R0 + 4}" y="${sy(s.n0 + s.sg*s.nu*xm) + 4}" class="tk" fill="${COL[i % 4]}">${s.nm}</text>`; });
      const xp = sx(c.x);
      g += `<line x1="${xp}" y1="${T}" x2="${xp}" y2="${B}" class="mk"/>`;
      c.sp.forEach((s, i) => { g += `<circle cx="${xp}" cy="${sy(s.n)}" r="4.5" fill="${COL[i % 4]}"/>`; });
      $('gN').innerHTML = g;
      $('rd').innerHTML = R.re.map((r, i) => `<span>${r[0]} : n₀/${r[1]} = <b>${num(c.xs[i], 2)} mmol</b></span>`).join('');
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('rS').onchange = e => { st.r = +e.target.value; st.a = RX[st.r].v0[0]; st.b = RX[st.r].v0[1]; $('sA').value = st.a; $('sB').value = st.b; draw(); };
    $('sA').oninput = e => { st.a = +e.target.value; draw(); };
    $('sB').oninput = e => { st.b = +e.target.value; draw(); };
    $('sX').oninput = e => { st.f = +e.target.value; draw(); };
    draw();
  }

  /* ----- Simulation : décroissance radioactive N(t), activité, demi-vie ----- */
  function simDec(root){
    const NU = [
      {n:'Iode 131', th:8.02*86400, u:'j', k:86400},
      {n:'Technétium 99m', th:6.0*3600, u:'h', k:3600},
      {n:'Radon 222', th:3.82*86400, u:'j', k:86400},
      {n:'Polonium 210', th:138.4*86400, u:'j', k:86400},
      {n:'Cobalt 60', th:5.27*365.25*86400, u:'ans', k:365.25*86400},
      {n:'Carbone 14', th:5730*365.25*86400, u:'ans', k:365.25*86400}
    ];
    const st = {i:0, e:12, t:1.0};
    const num = (v, d = 2) => (Math.abs(v) < 1e-12 ? 0 : v).toFixed(d).replace('.', ',');
    const sci = v => { if(!isFinite(v) || v === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(v))), m = v/Math.pow(10, e); return num(m, 2) + '×10<sup>' + e + '</sup>'; };
    const DEF = [
      {q:'Place le curseur sur t = 1 demi-vie : il doit rester la moitié des noyaux.', ok:() => Math.abs(st.t - 1) < 0.03},
      {q:'Trouve t = 3 demi-vies : il reste {{1|8}} des noyaux.', ok:() => Math.abs(st.t - 3) < 0.03},
      {q:'Choisis une durée pour laquelle il reste environ 37 % des noyaux (t = τ).', ok:() => Math.abs(st.t - 1/Math.LN2) < 0.04},
      {q:'Choisis le carbone 14 et vérifie que τ est supérieur à 8 000 ans.', ok:() => st.i === 5}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Nucléide<select id="nS">${NU.map((x, i) => `<option value="${i}">${x.n}</option>`).join('')}</select></label>
        <label>Nombre de noyaux initial : N₀ = <b id="vN"></b><input type="range" id="sN" min="6" max="20" step="1" value="${st.e}"></label>
        <label>Durée écoulée : t = <b id="vT"></b><input type="range" id="sT" min="0" max="6" step="0.05" value="${st.t}"></label>
      </div>
      <div class="sim-out"><div>λ<br><b id="oL"></b></div><div>τ = 1/λ<br><b id="oTa"></b></div><div>N(t)<br><b id="oN"></b></div><div>a(t) = λ·N<br><b id="oA"></b></div></div>
      <div class="sim-g"><div class="sim-gt">N(t)/N₀ en fonction de t / t<sub>1/2</sub> (trait pointillé : tangente à l'origine)</div><svg id="gD" viewBox="0 0 600 230"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Après n demi-vies, il reste N₀/2<sup>n</sup> noyaux. La tangente à l'origine coupe l'axe des temps en τ = t<sub>1/2</sub>/ln 2 ≈ 1,44 t<sub>1/2</sub>. L'activité est proportionnelle au nombre de noyaux restants.</p>
    </div>`;
    const $ = id => root.querySelector('#' + id);
    function draw(){
      const X = NU[st.i], lam = Math.LN2/X.th, N0 = Math.pow(10, st.e), t = st.t*X.th;
      const N = N0*Math.exp(-lam*t), a = lam*N;
      $('vN').innerHTML = '10<sup>' + st.e + '</sup>'; $('vT').innerHTML = num(st.t, 2) + ' t<sub>1/2</sub> = ' + num(t/X.k, 2) + ' ' + X.u;
      $('oL').innerHTML = sci(lam) + ' s<sup>−1</sup>'; $('oTa').textContent = num(1/lam/X.k, 2) + ' ' + X.u;
      $('oN').innerHTML = sci(N) + ' (' + num(100*N/N0, 1) + ' %)'; $('oA').innerHTML = sci(a) + ' Bq';
      const H = 230, L0 = 52, B = H - 28, T = 14, R0 = 570, sx = v => L0 + v/6*(R0 - L0), sy = v => B - v*(B - T);
      let g = '';
      for(let i = 0; i <= 6; i++) g += `<line x1="${sx(i)}" y1="${T}" x2="${sx(i)}" y2="${B}" class="gl gm"/><text x="${sx(i)}" y="${H - 12}" class="tk" text-anchor="middle">${i}</text>`;
      for(let i = 0; i <= 4; i++) g += `<line x1="${L0}" y1="${sy(i/4)}" x2="${R0}" y2="${sy(i/4)}" class="gl gm"/><text x="${L0 - 6}" y="${sy(i/4) + 4}" class="tk" text-anchor="end">${num(i/4, 2)}</text>`;
      g += `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${T}" x2="${L0}" y2="${B}" class="ax"/><text x="${R0}" y="${B - 6}" class="tk" text-anchor="end">t / t½</text><text x="${L0 + 6}" y="${T + 10}" class="tk">N / N₀</text>`;
      let d = ''; for(let i = 0; i <= 120; i++){ const v = 6*i/120; d += (i ? 'L' : 'M') + sx(v) + ' ' + sy(Math.pow(2, -v)); }
      g += `<path d="${d}" fill="none" stroke="#2563eb" stroke-width="2.6"/>`;
      g += `<line x1="${sx(0)}" y1="${sy(1)}" x2="${sx(1/Math.LN2)}" y2="${sy(0)}" stroke="#e5484d" stroke-width="1.8" stroke-dasharray="5 4"/>`;
      g += `<circle cx="${sx(1)}" cy="${sy(0.5)}" r="4" fill="#0d9488"/><text x="${sx(1) + 6}" y="${sy(0.5) - 6}" class="tk" fill="#0d9488">½</text>`;
      g += `<line x1="${sx(st.t)}" y1="${T}" x2="${sx(st.t)}" y2="${B}" class="mk"/><circle cx="${sx(st.t)}" cy="${sy(Math.pow(2, -st.t))}" r="5" fill="#e5484d"/>`;
      $('gD').innerHTML = g;
      $('rd').innerHTML = `<span>n = t/t½ = <b>${num(st.t, 2)}</b></span><span>N/N₀ = 2<sup>−n</sup> = <b>${num(Math.pow(2, -st.t), 4)}</b></span><span>t½ = <b>${num(X.th/X.k, 2)} ${X.u}</b></span>`;
      DEF.forEach((dd, i) => root.querySelector('#d' + i).classList.toggle('ok', dd.ok()));
    }
    $('nS').onchange = e => { st.i = +e.target.value; draw(); };
    $('sN').oninput = e => { st.e = +e.target.value; draw(); };
    $('sT').oninput = e => { st.t = +e.target.value; draw(); };
    draw();
  }

  /* ----- Simulation : énergie de liaison et bilans de réactions nucléaires ----- */
  function simNuc(root){
    const mp = 1.00728, mn = 1.00866, U = 931.494, NA = 6.022e23, MEV = 1.6022e-13;
    const NO = [
      {n:'Deutérium', s:'²H', A:2, Z:1, m:2.01355}, {n:'Hélium 4', s:'⁴He', A:4, Z:2, m:4.00151},
      {n:'Lithium 7', s:'⁷Li', A:7, Z:3, m:7.01435}, {n:'Carbone 12', s:'¹²C', A:12, Z:6, m:11.99671},
      {n:'Oxygène 16', s:'¹⁶O', A:16, Z:8, m:15.99052}, {n:'Fer 56', s:'⁵⁶Fe', A:56, Z:26, m:55.92067},
      {n:'Uranium 235', s:'²³⁵U', A:235, Z:92, m:234.99342}
    ];
    const RX = [
      {n:'Fusion D + T → ⁴He + n', re:[2.01355, 3.01550], pr:[4.00151, 1.00866], M:5.029},
      {n:'Fusion D + D → ³He + n', re:[2.01355, 2.01355], pr:[3.01493, 1.00866], M:4.027},
      {n:'Désintégration α : ²²²Rn → ²¹⁸Po + ⁴He', re:[221.97037], pr:[217.96285, 4.00151], M:222}
    ];
    const st = {mode:0, i:1, r:0, g:1};
    const num = (v, d = 2) => (Math.abs(v) < 1e-12 ? 0 : v).toFixed(d).replace('.', ',');
    const sci = v => { if(!isFinite(v) || v === 0) return '0'; const e = Math.floor(Math.log10(Math.abs(v))), m = v/Math.pow(10, e); return num(m, 2) + '×10<sup>' + e + '</sup>'; };
    const DEF = [
      {q:'Sélectionne le noyau le plus stable de la liste (plus grande énergie de liaison par nucléon).', ok:() => st.mode === 0 && st.i === 5},
      {q:'Affiche une réaction libérant plus de 15 MeV.', ok:() => { const r = RX[st.r]; return st.mode === 1 && (r.re.reduce((a, b) => a + b, 0) - r.pr.reduce((a, b) => a + b, 0))*U > 15; }},
      {q:'Choisis la fusion D + D et compare son |ΔE| avec celui de D + T.', ok:() => st.mode === 1 && st.r === 1}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Étude<select id="mS"><option value="0">Énergie de liaison d'un noyau</option><option value="1">Bilan d'une réaction</option></select></label>
        <label id="lN">Noyau<select id="nS">${NO.map((x, i) => `<option value="${i}">${x.n} (${x.s})</option>`).join('')}</select></label>
        <label id="lR">Réaction<select id="rS">${RX.map((x, i) => `<option value="${i}">${x.n}</option>`).join('')}</select></label>
        <label id="lG">Masse de combustible : <b id="vG"></b><input type="range" id="sG" min="0" max="3" step="1" value="${st.g}"></label>
      </div>
      <div class="sim-out" id="out"></div>
      <div class="sim-g"><div class="sim-gt" id="gt"></div><svg id="gN" viewBox="0 0 600 230"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Δm = Z·m<sub>p</sub> + (A − Z)·m<sub>n</sub> − m(noyau) ; E<sub>ℓ</sub> = Δm·931,494 MeV. Pour une réaction : ΔE = (Σm<sub>produits</sub> − Σm<sub>réactifs</sub>)·931,494 MeV ; elle libère de l'énergie si ΔE &lt; 0. Masses des noyaux en u.</p>
    </div>`;
    const $ = id => root.querySelector('#' + id);
    const GM = [0.001, 1, 1000, 1e6];
    function draw(){
      $('lN').style.display = st.mode === 0 ? '' : 'none'; $('lR').style.display = $('lG').style.display = st.mode === 1 ? '' : 'none';
      if(st.mode === 0){
        const X = NO[st.i], dm = X.Z*mp + (X.A - X.Z)*mn - X.m, El = dm*U;
        $('out').innerHTML = `<div>Δm<br><b>${num(dm, 5)} u</b></div><div>E<sub>ℓ</sub><br><b>${num(El, 1)} MeV</b></div><div>E<sub>ℓ</sub>/A<br><b>${num(El/X.A, 2)} MeV</b></div>`;
        $('gt').textContent = 'Énergie de liaison par nucléon (MeV) : le noyau choisi est en rouge';
        const H = 230, L0 = 52, B = H - 28, T = 14, R0 = 580, w = (R0 - L0)/NO.length; let g = '';
        for(let i = 0; i <= 4; i++){ const yv = 2*i, y = B - yv/10*(B - T); g += `<line x1="${L0}" y1="${y}" x2="${R0}" y2="${y}" class="gl gm"/><text x="${L0 - 6}" y="${y + 4}" class="tk" text-anchor="end">${yv}</text>`; }
        g += `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/>`;
        NO.forEach((o, i) => { const e = (o.Z*mp + (o.A - o.Z)*mn - o.m)*U/o.A, h = e/10*(B - T);
          g += `<rect x="${L0 + i*w + 8}" y="${B - h}" width="${w - 16}" height="${h}" fill="${i === st.i ? '#e5484d' : '#2563eb'}" rx="3"/><text x="${L0 + i*w + w/2}" y="${B - h - 5}" class="tk" text-anchor="middle">${num(e, 2)}</text><text x="${L0 + i*w + w/2}" y="${H - 12}" class="tk" text-anchor="middle">${o.s}</text>`; });
        $('gN').innerHTML = g;
        $('rd').innerHTML = `<span>Z·m<sub>p</sub> + N·m<sub>n</sub> = <b>${num(X.Z*mp + (X.A - X.Z)*mn, 5)} u</b></span><span>m(noyau) = <b>${num(X.m, 5)} u</b></span>`;
      } else {
        const R = RX[st.r], mr = R.re.reduce((a, b) => a + b, 0), mpd = R.pr.reduce((a, b) => a + b, 0), dm = mpd - mr, dE = dm*U;
        const m = GM[st.g], N = m/R.M*NA, E = N*Math.abs(dE)*MEV;
        $('vG').textContent = m >= 1000 ? num(m/1000, 0) + ' kg' : (m < 1 ? num(m*1000, 0) + ' mg' : num(m, 0) + ' g');
        $('out').innerHTML = `<div>Δm<br><b>${num(dm, 5)} u</b></div><div>ΔE<br><b>${num(dE, 2)} MeV</b></div><div>${dE < 0 ? 'libérée' : 'à fournir'}<br><b>${sci(Math.abs(dE)*MEV)} J</b></div><div>E pour la masse choisie<br><b>${sci(E)} J</b></div>`;
        $('gt').textContent = 'Masses avant et après la réaction (u)';
        const H = 230, L0 = 52, B = H - 28, T = 14, R0 = 580, lo = Math.min(mr, mpd) - 0.02, hi = Math.max(mr, mpd) + 0.02, sy = v => B - (v - lo)/(hi - lo)*(B - T);
        let g = `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/>`;
        [[mr, 'Σm réactifs', '#2563eb', 120], [mpd, 'Σm produits', '#e5484d', 360]].forEach(([v, l, c, x]) => {
          g += `<rect x="${x}" y="${sy(v)}" width="120" height="${B - sy(v)}" fill="${c}" rx="3"/><text x="${x + 60}" y="${sy(v) - 6}" class="tk" text-anchor="middle">${num(v, 5)}</text><text x="${x + 60}" y="${H - 12}" class="tk" text-anchor="middle">${l}</text>`; });
        $('gN').innerHTML = g;
        $('rd').innerHTML = `<span>${R.n}</span><span>|ΔE| = |Δm|·931,494 = <b>${num(Math.abs(dE), 2)} MeV</b></span>`;
      }
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('mS').onchange = e => { st.mode = +e.target.value; draw(); };
    $('nS').onchange = e => { st.i = +e.target.value; draw(); };
    $('rS').onchange = e => { st.r = +e.target.value; draw(); };
    $('sG').oninput = e => { st.g = +e.target.value; draw(); };
    $('nS').value = st.i; draw();
  }

  /* ----- Simulation : lumière, diffraction par une fente et dispersion par un prisme ----- */
  function simLum(root){
    const st = {l:630, a:60, D:2, blanc:false, l2:630}, C = 3e8;
    const num = (v, d = 2) => v.toFixed(d).replace('.', ',');
    const theta = () => st.l*1e-9/(st.a*1e-6), Lc = () => 200*st.D*theta(); // cm
    const ind = l => 1.6 + 1.2e4/(l*l); // verre fictif très dispersif, λ en nm
    function rgb(l){ // couleur approchée d'une radiation visible
      let r = 0, g = 0, b = 0;
      if(l < 440) { r = (440 - l)/60; b = 1; } else if(l < 490) { g = Math.pow((l - 440)/50, 2); b = 1; } else if(l < 510) { g = 1; b = (510 - l)/20; }
      else if(l < 580) { r = (l - 510)/70; g = 1; } else if(l < 632) { r = 1; g = (632 - l)/52; } else r = 1;
      const f = l < 420 ? 0.55 + 0.45*(l - 400)/20 : l > 700 ? 1 - 0.5*(l - 700)/100 : 1;
      return [r, g, b].map(x => Math.round(255*Math.pow(Math.max(0, x)*f, 0.8)));
    }
    const css = l => `rgb(${rgb(l).join(',')})`;
    const nom = l => l < 440 ? 'violet' : l < 490 ? 'bleu' : l < 570 ? 'vert' : l < 590 ? 'jaune' : l < 625 ? 'orange' : 'rouge';
    const DEF = [
      {q:'Obtiens une tache centrale de 6,0 cm.', ok:() => Math.abs(Lc() - 6) < 0.05},
      {q:'Avec une lumière bleue, obtiens une tache de plus de 5 cm.', ok:() => nom(st.l) === 'bleu' && Lc() > 5},
      {q:'Trouve la radiation de fréquence 5,0×10¹⁴ Hz (première partie).', ok:() => st.l === 600},
      {q:'Décompose la lumière blanche avec le prisme.', ok:() => st.blanc}
    ];
    root.innerHTML = `<div class="sim fade">
      <h3 style="margin:0 0 6px">Laser et fente : la diffraction</h3>
      <div class="sim-ctl">
        <label>Longueur d'onde λ : <b id="vL"></b><input type="range" id="sL" min="400" max="750" step="10" value="${st.l}"></label>
        <label>Largeur de la fente a : <b id="vA"></b><input type="range" id="sA" min="30" max="200" step="5" value="${st.a}"></label>
        <label>Distance D : <b id="vD"></b><input type="range" id="sD" min="0.5" max="3" step="0.1" value="${st.D}"></label>
      </div>
      <div class="sim-out" id="out"></div>
      <div class="sim-g"><div class="sim-gt">Montage vu de côté (angles agrandis)</div><svg id="g1" viewBox="0 0 600 150"></svg></div>
      <div class="sim-g"><div class="sim-gt">Figure observée sur l'écran, avec une règle en cm</div><canvas id="cv" width="600" height="60" style="width:100%;display:block;border-radius:6px" role="img" aria-label="Figure de diffraction"></canvas><svg id="g2" viewBox="0 0 600 40"></svg></div>
      <div class="sim-read" id="rd"></div>
      <h3 style="margin:18px 0 6px">Prisme en verre : la dispersion</h3>
      <div class="sim-btns"><button class="btn" id="bl"></button></div>
      <div class="sim-ctl"><label>Longueur d'onde dans le vide λ₀ : <b id="vM"></b><input type="range" id="sM" min="400" max="750" step="10" value="${st.l2}"></label></div>
      <div class="sim-g"><div class="sim-gt">Trajet de la lumière dans le prisme</div><svg id="g3" viewBox="0 0 600 300"></svg></div>
      <div class="sim-read" id="rd2"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Relations utilisées : θ = λ/a, L = 2λD/a, n = c/v et λ = λ₀/n. Le verre du prisme est imaginaire et très dispersif : n = 1,60 + 1,2×10⁻¹⁴/λ₀² (λ₀ en m). Les couleurs de l'écran sont approchées. Ne regarde jamais directement un vrai laser.</p>
    </div>`;
    const $ = id => root.querySelector('#' + id);
    const defis = () => DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    const X0 = 300, PC = 27; // 27 pixels par cm sur l'écran
    function fente(){
      const th = theta(), L = Lc(), col = css(st.l), c = $('cv').getContext('2d'), im = c.createImageData(600, 60), k = rgb(st.l);
      $('vL').textContent = st.l + ' nm'; $('vA').textContent = st.a + ' µm'; $('vD').textContent = num(st.D, 1) + ' m';
      $('out').innerHTML = `<div>Écart angulaire θ<br><b>${num(1000*th, 1)} mrad</b></div><div>Tache centrale L<br><b>${num(L)} cm</b></div><div>Fréquence ν<br><b>${num(C/(st.l*1e-9)/1e14)}×10¹⁴ Hz</b></div>`;
      for(let x = 0; x < 600; x++){
        const u = Math.PI*(x + 0.5 - X0)/PC/(L/2), I = Math.abs(u) < 1e-6 ? 1 : Math.pow(Math.sin(u)/u, 2), s = Math.pow(I, 0.45);
        for(let y = 0; y < 60; y++){ const v = s*Math.exp(-Math.pow((y - 29.5)/17, 4)), p = 4*(600*y + x); for(let i = 0; i < 3; i++) im.data[p + i] = Math.round(8 + (k[i] - 8)*v); im.data[p + 3] = 255; }
      }
      c.putImageData(im, 0, 0);
      let g = '<rect x="3" y="1" width="594" height="26" fill="#fde68a" stroke="#b45309"/>';
      for(let i = -110; i <= 110; i++){ const x = X0 + i*PC/10; g += `<line x1="${x}" y1="1" x2="${x}" y2="${i % 10 ? i % 5 ? 6 : 9 : 13}" stroke="#1e293b" stroke-width="${i % 10 ? .7 : 1.4}"/>`; if(i % 20 === 0) g += `<text x="${x}" y="24" font-size="11" fill="#1e293b" text-anchor="middle">${i < 0 ? '−' + -i/10 : i/10}</text>`; }
      $('g2').innerHTML = g;
      const xe = 170 + 125*st.D, h = Math.min(62, 9*L/2), ye = 68;
      $('g1').innerHTML = `<rect x="14" y="56" width="66" height="24" rx="4" fill="#334155"/><text x="47" y="72" font-size="12" fill="#fff" text-anchor="middle">laser</text><line x1="80" y1="${ye}" x2="170" y2="${ye}" stroke="${col}" stroke-width="3"/>`
        + `<path d="M170 ${ye}L${xe} ${ye - h}L${xe} ${ye + h}Z" fill="${col}" fill-opacity=".28" stroke="${col}"/><line x1="170" y1="${ye}" x2="${xe}" y2="${ye}" class="cur"/>`
        + `<rect x="167" y="8" width="6" height="${ye - 8 - st.a/25}" fill="#64748b"/><rect x="167" y="${ye + st.a/25}" width="6" height="${ye - 8 - st.a/25}" fill="#64748b"/><rect x="${xe}" y="4" width="7" height="128" fill="#94a3b8"/>`
        + `<text x="170" y="146" class="tk" text-anchor="middle">fente</text><text x="${xe}" y="146" class="tk" text-anchor="middle">écran</text><text x="${(170 + xe)/2}" y="146" class="tk" text-anchor="middle">D = ${num(st.D, 1)} m</text><text x="${xe + 12}" y="${ye + 4}" class="tk">L</text>`;
      $('rd').innerHTML = `<span>Couleur : <b>${nom(st.l)}</b></span><span>a / λ = <b>${Math.round(1/th)}</b></span><span>Première extinction à <b>${num(L/2)} cm</b> du centre</span>`;
      defis();
    }
    function rayon(l){ // prisme équilatéral, angle d'incidence 55° ; vraies lois de la réfraction
      const n = ind(l), rad = Math.PI/180, A = {x:270, y:30}, H = 190, dem = H*Math.tan(30*rad);
      const I = {x:A.x - dem*0.52, y:A.y + H*0.52};
      // normale entrante de la face gauche : 30° vers le bas (repère de l'écran)
      const nx = Math.cos(30*rad), ny = Math.sin(30*rad), i1 = 55*rad, r1 = Math.asin(Math.sin(i1)/n);
      const dir = a => ({x:Math.cos(a), y:Math.sin(a)}), a0 = 30*rad - i1, a1 = 30*rad - r1;
      const d1 = dir(a1), t = (() => { const k = Math.tan(30*rad); return (A.x - I.x + k*(I.y - A.y))/(d1.x - k*d1.y); })();
      const J = {x:I.x + t*d1.x, y:I.y + t*d1.y}, r2 = a1 + 30*rad, i2 = Math.asin(n*Math.sin(r2)), a2 = i2 - 30*rad, d2 = dir(a2), d0 = dir(a0), u = (530 - J.x)/d2.x;
      return {S:{x:I.x - 130*d0.x, y:I.y - 130*d0.y}, I, J, E:{x:530, y:J.y + u*d2.y}};
    }
    function prisme(){
      const b = st.blanc, H = 190, dem = H*Math.tan(Math.PI/6), p = q => q.x.toFixed(1) + ' ' + q.y.toFixed(1);
      $('bl').textContent = b ? 'Revenir au laser' : 'Passer à la lumière blanche'; $('sM').disabled = b; $('vM').textContent = b ? 'toutes' : st.l2 + ' nm';
      const liste = b ? Array.from({length:71}, (_, i) => 400 + 5*i) : [st.l2], R = liste.map(l => ({l, r:rayon(l)})), r0 = R[0].r;
      let g = `<path d="M270 30L${270 - dem} ${30 + H}L${270 + dem} ${30 + H}Z" fill="#bae6fd" fill-opacity=".55" stroke="#0369a1" stroke-width="2"/><text x="270" y="${22 + H}" font-size="13" fill="#0369a1" text-anchor="middle">verre</text>`;
      g += `<path d="M${p(r0.S)}L${p(r0.I)}" stroke="${b ? '#94a3b8' : css(st.l2)}" stroke-width="${b ? 6 : 3}"/>` + (b ? `<path d="M${p(r0.S)}L${p(r0.I)}" stroke="#fff" stroke-width="4"/>` : '');
      R.forEach(({l, r}) => { g += `<path d="M${p(r.I)}L${p(r.J)}L${p(r.E)}" fill="none" stroke="${css(l)}" stroke-width="${b ? 1.6 : 3}"/>`; });
      g += `<rect x="530" y="20" width="8" height="270" fill="#94a3b8"/><text x="534" y="14" class="tk" text-anchor="middle">écran</text><text x="${r0.S.x}" y="${r0.S.y + 20}" class="tk" text-anchor="middle">${b ? 'lumière blanche' : 'laser'}</text>`;
      if(b) g += `<text x="544" y="${R[70].r.E.y + 2}" class="tk">rouge</text><text x="544" y="${R[0].r.E.y + 6}" class="tk">violet</text>`;
      $('g3').innerHTML = g;
      const f = l => num(C/ind(l)/1e8, 3) + '×10⁸ m/s';
      $('rd2').innerHTML = b ? `<span>Violet 400 nm : n = <b>${num(ind(400), 3)}</b>, v = <b>${f(400)}</b></span><span>Rouge 750 nm : n = <b>${num(ind(750), 3)}</b>, v = <b>${f(750)}</b></span><span>Verre : <b>milieu dispersif</b></span>`
        : `<span>n = <b>${num(ind(st.l2), 3)}</b></span><span>v = <b>${f(st.l2)}</b></span><span>λ dans le verre : <b>${Math.round(st.l2/ind(st.l2))} nm</b></span><span>Couleur : <b>${nom(st.l2)}</b>, une seule tache</span>`;
      defis();
    }
    [['sL', 'l'], ['sA', 'a'], ['sD', 'D']].forEach(([i, k]) => { $(i).oninput = e => { st[k] = +e.target.value; fente(); }; });
    $('sM').oninput = e => { st.l2 = +e.target.value; prisme(); };
    $('bl').onclick = () => { st.blanc = !st.blanc; prisme(); };
    fente(); prisme();
  }

  /* ----- Simulation : onde sinusoïdale, longueur d'onde, phase et diffraction ----- */
  function simPer(root){
    const XM = 2, TM = 0.3, A0 = 2;
    const st = {N:20, v:10, x:0.7, t:0.12, a:6, l:2}; let run = null;
    const num = (v, d = 2) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',');
    const yS = t => t <= 0 ? 0 : A0*Math.sin(2*Math.PI*st.N*t);
    const lam = () => st.v/st.N, near = (a, b) => Math.abs(a - b) < 0.012;
    const etat = () => { const r = st.x/lam(), k = Math.round(r), h = Math.floor(r); return k >= 1 && near(r, k) ? 'phase' : near(r, h + 0.5) ? 'opp' : ''; };
    const DEF = [
      {q:'Obtiens une longueur d\'onde de 0,40 m.', ok:() => Math.abs(lam() - 0.4) < 0.002},
      {q:'Place M en opposition de phase avec S.', ok:() => etat() === 'opp'},
      {q:'Place M en phase avec S, à 3λ ou plus.', ok:() => etat() === 'phase' && st.x/lam() > 2.9},
      {q:'Règle l\'ouverture pour une diffraction nette (a ≤ λ).', ok:() => st.a <= st.l}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Fréquence N : <b id="vN"></b><input type="range" id="sN" min="10" max="50" step="1" value="${st.N}"></label>
        <label>Célérité v : <b id="vV"></b><input type="range" id="sV" min="4" max="20" step="1" value="${st.v}"></label>
        <label>Distance SM : <b id="vX"></b><input type="range" id="sX" min="0.1" max="1.9" step="0.05" value="${st.x}"></label>
      </div>
      <div class="sim-out" id="out"></div>
      <div class="sim-cur"><span>Instant t : <b id="vT"></b></span><input type="range" id="sT" min="0" max="${TM}" step="0.001" value="${st.t}"></div>
      <div class="sim-btns"><button class="btn" id="go">▶ Lancer l'onde (ralenti)</button></div>
      <div class="sim-g"><div class="sim-gt">Aspect de la corde à l'instant t : y (cm) en fonction de x (m)</div><svg id="g1" viewBox="0 0 600 190"></svg></div>
      <div class="sim-g"><div class="sim-gt">Élongations de S (orange) et de M (vert) : y (cm) en fonction de t (s)</div><svg id="g2" viewBox="0 0 600 190"></svg></div>
      <div class="sim-read" id="rd"></div>
      <h3 style="margin:18px 0 6px">Cuve à ondes : la diffraction</h3>
      <div class="sim-ctl">
        <label>Largeur de l'ouverture a : <b id="vA"></b><input type="range" id="sA" min="1" max="12" step="0.5" value="${st.a}"></label>
        <label>Longueur d'onde λ : <b id="vL"></b><input type="range" id="sL" min="1" max="4" step="0.5" value="${st.l}"></label>
      </div>
      <div class="sim-g"><div class="sim-gt">Surface de l'eau vue de dessus : crêtes claires, creux foncés</div><canvas id="cv" width="300" height="160" style="width:100%;display:block;border-radius:8px" role="img" aria-label="Onde rectiligne qui traverse une ouverture"></canvas></div>
      <div class="sim-read" id="rd2"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Relations utilisées : λ = v/N et y<sub>M</sub>(t) = y<sub>S</sub>(t − SM/v). L'amortissement et la réflexion sont négligés. Dans la cuve, l'onde après l'ouverture est la somme des ondes circulaires créées par chaque point de l'ouverture.</p>
    </div>`;
    const $ = id => root.querySelector('#' + id);
    const L0 = 36, R0 = 585, T = 12, B = 164, Y = y => (T + B)/2 - y/3*(B - T)/2;
    function grille(xm, pas, dec){
      let g = '';
      for(let i = -3; i <= 3; i++) g += `<line x1="${L0}" y1="${Y(i)}" x2="${R0}" y2="${Y(i)}" class="gl gm"/><text x="${L0 - 6}" y="${Y(i) + 4}" class="tk" text-anchor="end">${i < 0 ? '−' + -i : i}</text>`;
      for(let i = 0; i*pas <= xm + 1e-9; i++){ const x = L0 + i*pas/xm*(R0 - L0); g += `<line x1="${x}" y1="${T}" x2="${x}" y2="${B}" class="gl gm"/><text x="${x}" y="${B + 16}" class="tk" text-anchor="middle">${num(i*pas, dec)}</text>`; }
      return g + `<line x1="${L0}" y1="${Y(0)}" x2="${R0}" y2="${Y(0)}" class="ax"/>`;
    }
    const trace = (f, xm, c) => { let d = ''; for(let i = 0; i <= 800; i++) d += (i ? 'L' : 'M') + (L0 + i/800*(R0 - L0)).toFixed(1) + ' ' + Y(f(i/800*xm)).toFixed(1); return `<path d="${d}" class="cv" style="stroke:${c}"/>`; };
    function draw(){
      const v = st.v, l = lam(), tau = st.x/v, X = x => L0 + x/XM*(R0 - L0), X2 = t => L0 + t/TM*(R0 - L0), yM = yS(st.t - tau), xf = v*st.t, e = etat();
      $('vN').textContent = st.N + ' Hz'; $('vV').textContent = st.v + ' m/s'; $('vX').textContent = num(st.x) + ' m'; $('vT').textContent = num(st.t, 3) + ' s'; $('sT').value = st.t;
      $('out').innerHTML = `<div>Période T<br><b>${num(1000/st.N, 1)} ms</b></div><div>Longueur d'onde λ<br><b>${num(l)} m</b></div><div>SM / λ<br><b>${num(st.x/l)}</b></div>`;
      const c1 = xf - 0.25*l, c0 = c1 - l; // deux crêtes voisines derrière le front
      let k = 0; while(c1 - k*l > XM) k++;
      const h1 = c1 - k*l, h0 = c0 - k*l;
      $('g1').innerHTML = grille(XM, 0.2, 1) + trace(x => yS(st.t - x/v), XM, '#2563eb')
        + (h0 >= 0 ? `<line x1="${X(h0)}" y1="${Y(2.5)}" x2="${X(h1)}" y2="${Y(2.5)}" class="mk"/><text x="${X((h0 + h1)/2)}" y="${Y(2.5) - 3}" class="mkt" text-anchor="middle">λ</text>` : '')
        + `<line x1="${X(st.x)}" y1="${T}" x2="${X(st.x)}" y2="${B}" class="mk2"/><circle cx="${X(st.x)}" cy="${Y(yM)}" r="6" fill="#16a34a" stroke="#fff" stroke-width="1.5"/><text x="${X(st.x) + 9}" y="${B - 5}" class="tk" style="fill:#16a34a;font-weight:700">M</text>`
        + `<circle cx="${X(0)}" cy="${Y(yS(st.t))}" r="6" fill="#f97316" stroke="#fff" stroke-width="1.5"/>`;
      $('g2').innerHTML = grille(TM, 0.05, 2) + trace(yS, TM, '#f97316') + trace(t => yS(t - tau), TM, '#16a34a') + `<line x1="${X2(st.t)}" y1="${T}" x2="${X2(st.t)}" y2="${B}" class="cur"/>`;
      $('rd').innerHTML = `<span>Front : <b>${xf <= XM ? num(xf) + ' m' : 'sorti de la corde'}</b></span><span>Retard de M : <b>${num(1000*tau, 1)} ms</b></span><span>M et S : <b>${e === 'phase' ? 'en phase' : e === 'opp' ? 'en opposition de phase' : 'ni en phase, ni en opposition'}</b></span>`;
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    function cuve(){ // 1 cm = 10 pixels ; mur en x = 100
      const c = $('cv').getContext('2d'), W = 300, H = 160, im = c.createImageData(W, H), k = 2*Math.PI/(10*st.l), a = 10*st.a, n = Math.ceil(a/2.5), ds = a/n, src = [];
      for(let i = 0; i < n; i++) src.push(H/2 - a/2 + (i + 0.5)*ds);
      for(let y = 0; y < H; y++) for(let x = 0; x < W; x++){
        let u, m = false;
        if(x < 97) u = Math.cos(k*(x - 100));
        else if(x < 103) { m = Math.abs(y - H/2) > a/2; u = Math.cos(k*(x - 100)); }
        else { let re = 0; for(const s of src){ const r = Math.hypot(x - 100, y - s); re += Math.cos(k*r - Math.PI/4)*(x - 100)/r/Math.sqrt(r); } u = re*ds/Math.sqrt(10*st.l); }
        u = Math.max(-1, Math.min(1, u)); const p = 4*(y*W + x), g = (u + 1)/2;
        im.data[p] = m ? 51 : 20 + 190*g; im.data[p + 1] = m ? 65 : 90 + 150*g; im.data[p + 2] = m ? 85 : 170 + 85*g; im.data[p + 3] = 255;
      }
      c.putImageData(im, 0, 0);
      $('vA').textContent = num(st.a, 1) + ' cm'; $('vL').textContent = num(st.l, 1) + ' cm'; const q = st.a/st.l;
      $('rd2').innerHTML = `<span>a / λ = <b>${num(q)}</b></span><span>Diffraction : <b>${q <= 1 ? 'nette, onde circulaire' : q <= 3 ? 'visible, onde étalée' : 'peu visible, onde presque rectiligne au centre'}</b></span>`;
    }
    const stop = () => { if(run){ cancelAnimationFrame(run); run = null; } $('go').textContent = "▶ Lancer l'onde (ralenti)"; };
    [['sN', 'N'], ['sV', 'v'], ['sX', 'x']].forEach(([i, k]) => { $(i).oninput = e => { st[k] = +e.target.value; draw(); }; });
    [['sA', 'a'], ['sL', 'l']].forEach(([i, k]) => { $(i).oninput = e => { st[k] = +e.target.value; cuve(); draw(); }; });
    $('sT').oninput = e => { stop(); st.t = +e.target.value; draw(); };
    $('go').onclick = () => {
      if(run) return stop();
      st.t = 0; $('go').textContent = '⏸ Arrêter'; let last = performance.now();
      const pas = n => { if(!root.isConnected || !$('go')) { run = null; return; } st.t = Math.min(TM, st.t + (n - last)/40000); last = n; draw(); if(st.t >= TM) return stop(); run = requestAnimationFrame(pas); };
      run = requestAnimationFrame(pas);
    };
    draw(); cuve();
  }

  /* ----- Simulation : ébranlement le long d'une corde, retard temporel ----- */
  function simOnde(root){
    const XM = 10, TM = 3, A0 = 3, T1 = 0.05, TH = 0.2;
    const st = {F:4, mu:40, x:5, t:0.3}; let run = null;
    const num = (v, d = 2) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',');
    const yS = t => t <= 0 || t >= TH ? 0 : (t <= T1 ? A0*t/T1 : A0*(TH - t)/(TH - T1));
    const V = () => Math.sqrt(st.F/(st.mu/1000));
    const DEF = [
      {q:'Règle la corde pour obtenir une célérité de 20 m/s.', ok:() => Math.abs(V() - 20) < 0.05},
      {q:'Obtiens un retard τ = 0,50 s au point M.', ok:() => Math.abs(st.x/V() - 0.5) < 0.004},
      {q:'Choisis t pour que M soit à son élongation maximale.', ok:() => yS(st.t - st.x/V()) > 0.92*A0}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Tension F : <b id="vF"></b><input type="range" id="sF" min="1" max="16" step="1" value="${st.F}"></label>
        <label>Masse par mètre μ : <b id="vU"></b><input type="range" id="sU" min="20" max="100" step="5" value="${st.mu}"></label>
        <label>Distance SM : <b id="vX"></b><input type="range" id="sX" min="1" max="9" step="0.5" value="${st.x}"></label>
      </div>
      <div class="sim-out" id="out"></div>
      <div class="sim-cur"><span>Instant t : <b id="vT"></b></span><input type="range" id="sT" min="0" max="${TM}" step="0.01" value="${st.t}"></div>
      <div class="sim-btns"><button class="btn" id="go">▶ Lancer l'onde</button></div>
      <div class="sim-g"><div class="sim-gt">Aspect de la corde à l'instant t : y (cm) en fonction de x (m)</div><svg id="g1" viewBox="0 0 600 170"></svg></div>
      <div class="sim-g"><div class="sim-gt">Élongations de S (orange) et de M (vert) : y (cm) en fonction de t (s)</div><svg id="g2" viewBox="0 0 600 170"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Relation utilisée : v² = F/μ, avec μ en kg/m. Le point M répète le mouvement de S avec le retard τ : y<sub>M</sub>(t) = y<sub>S</sub>(t − τ). L'amortissement et la réflexion au bout de la corde sont négligés.</p>
    </div>`;
    const $ = id => root.querySelector('#' + id);
    const L0 = 36, R0 = 585, T = 12, B = 144, Y = y => B - y/4*(B - T);
    function grille(xm, pas, dec){
      let g = '';
      for(let i = 0; i <= 4; i++) g += `<line x1="${L0}" y1="${Y(i)}" x2="${R0}" y2="${Y(i)}" class="gl gm"/><text x="${L0 - 6}" y="${Y(i) + 4}" class="tk" text-anchor="end">${i}</text>`;
      for(let i = 0; i*pas <= xm + 1e-9; i++){ const x = L0 + i*pas/xm*(R0 - L0); g += `<line x1="${x}" y1="${T}" x2="${x}" y2="${B}" class="gl gm"/><text x="${x}" y="${B + 16}" class="tk" text-anchor="middle">${num(i*pas, dec)}</text>`; }
      return g + `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/>`;
    }
    const trace = (f, xm, c) => { let d = ''; for(let i = 0; i <= 600; i++){ const x = i/600*xm; d += (i ? 'L' : 'M') + (L0 + i/600*(R0 - L0)).toFixed(1) + ' ' + Y(f(x)).toFixed(1); } return `<path d="${d}" class="cv" style="stroke:${c}"/>`; };
    function draw(){
      const v = V(), tau = st.x/v, X = x => L0 + x/XM*(R0 - L0), X2 = t => L0 + t/TM*(R0 - L0), yM = yS(st.t - tau), xf = v*st.t;
      $('vF').textContent = st.F + ' N'; $('vU').textContent = st.mu + ' g/m'; $('vX').textContent = num(st.x, 1) + ' m'; $('vT').textContent = num(st.t) + ' s'; $('sT').value = st.t;
      $('out').innerHTML = `<div>Célérité v<br><b>${num(v, 1)} m/s</b></div><div>Retard τ<br><b>${num(tau)} s</b></div><div>Longueur de l'ébranlement<br><b>${num(v*TH, 1)} m</b></div>`;
      $('g1').innerHTML = grille(XM, 1, 0) + trace(x => yS(st.t - x/v), XM, '#2563eb')
        + `<line x1="${X(st.x)}" y1="${T}" x2="${X(st.x)}" y2="${B}" class="mk2"/><circle cx="${X(st.x)}" cy="${Y(yM)}" r="6" fill="#16a34a" stroke="#fff" stroke-width="1.5"/><text x="${X(st.x) + 9}" y="${T + 12}" class="tk" style="fill:#16a34a;font-weight:700">M</text>`
        + `<circle cx="${X(0)}" cy="${Y(yS(st.t))}" r="6" fill="#f97316" stroke="#fff" stroke-width="1.5"/>` + (xf <= XM ? `<line x1="${X(xf)}" y1="${Y(1)}" x2="${X(xf)}" y2="${B}" class="mk"/><text x="${X(xf) + (xf > 9 ? -5 : 5)}" y="${Y(1) + 2}" class="mkt" text-anchor="${xf > 9 ? 'end' : 'start'}">front</text>` : '');
      $('g2').innerHTML = grille(TM, 0.5, 1) + trace(yS, TM, '#f97316') + trace(t => yS(t - tau), TM, '#16a34a')
        + `<line x1="${X2(st.t)}" y1="${T}" x2="${X2(st.t)}" y2="${B}" class="cur"/>` + (tau <= TM ? `<line x1="${X2(0)}" y1="${Y(3.5)}" x2="${X2(tau)}" y2="${Y(3.5)}" class="mk"/><text x="${X2(tau/2)}" y="${Y(3.5) - 4}" class="mkt" text-anchor="middle">τ</text>` : '');
      $('rd').innerHTML = `<span>Front : <b>${xf <= XM ? num(xf, 1) + ' m' : 'sorti de la corde'}</b></span><span>y<sub>S</sub> = <b>${num(yS(st.t), 1)} cm</b></span><span>y<sub>M</sub> = <b>${num(yM, 1)} cm</b></span>`;
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    const stop = () => { if(run){ cancelAnimationFrame(run); run = null; } $('go').textContent = "▶ Lancer l'onde"; };
    [['sF', 'F'], ['sU', 'mu'], ['sX', 'x']].forEach(([i, k]) => { $(i).oninput = e => { st[k] = +e.target.value; draw(); }; });
    $('sT').oninput = e => { stop(); st.t = +e.target.value; draw(); };
    $('go').onclick = () => {
      if(run) return stop();
      st.t = 0; $('go').textContent = '⏸ Arrêter'; let last = performance.now();
      const pas = n => { if(!root.isConnected || !$('go')) { run = null; return; } st.t = Math.min(TM, st.t + (n - last)/4000); last = n; draw(); if(st.t >= TM || V()*(st.t - TH) > XM) return stop(); run = requestAnimationFrame(pas); };
      run = requestAnimationFrame(pas);
    };
    draw();
  }

  /* ----- Suivi temporel : CaCO₃ + 2H₃O⁺ → Ca²⁺ + CO₂ + 3H₂O, avancement exponentiel (modèle simplifié) ----- */
  function simCin(root){
    const st = {g:0, T:20, C:10, V:100, t:40};
    const num = (v, d = 2) => (Math.abs(v) < 1e-12 ? 0 : v).toFixed(d).replace('.', ',');
    const RT = 8.31*293, VG = 1e-3;
    const calc = () => { const C = st.C/100, xm = C*st.V/2, tau = 60*Math.pow(2, -(st.T - 20)/10), x = t => xm*(1 - Math.exp(-t/tau)); return {C, xm, tau, x, th:tau*Math.LN2, p:xm/tau*Math.exp(-st.t/tau)}; }; // x en mmol, t en s
    const G = [
      {n:'Avancement x', u:'mmol', d:2, y:(x, s) => x},
      {n:'Concentration [H₃O⁺]', u:'mmol/L', d:1, y:(x, s) => 1000*(s.C - 2*x/st.V)},
      {n:'Concentration [Ca²⁺]', u:'mmol/L', d:1, y:(x, s) => 1000*x/st.V},
      {n:'Volume de CO₂', u:'mL', d:0, y:(x, s) => x*24},
      {n:'Variation de pression ΔP', u:'hPa', d:0, y:(x, s) => x*1e-3*RT/VG/100},
      {n:'Masse sur la balance', u:'g', d:2, y:(x, s) => 250 - x*0.044},
      {n:'Conductivité σ', u:'S/m', d:2, y:(x, s) => 42.6*s.C - 58.1*x/st.V}
    ];
    const DEF = [
      {q:'Choisis une grandeur qui diminue au cours du temps.', ok:() => [1, 5, 6].includes(st.g)},
      {q:'Obtiens t½ < 12 s en chauffant le mélange.', ok:() => calc().th < 12},
      {q:'Place le curseur de la date sur t½ (à 1 s près).', ok:() => Math.abs(st.t - calc().th) <= 1},
      {q:'Multiplie par 2 la vitesse initiale de départ (0,83 mmol·L⁻¹·s⁻¹) sans changer la température.', ok:() => st.T === 20 && st.C === 20}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Grandeur mesurée<select id="cG">${G.map((g, i) => `<option value="${i}">${g.n}</option>`).join('')}</select></label>
        <label>Température = <b id="vT"></b><input type="range" id="sT" min="10" max="50" step="5" value="${st.T}"></label>
        <label>[H₃O⁺]₀ = <b id="vC"></b><input type="range" id="sC" min="5" max="20" step="1" value="${st.C}"></label>
        <label>Volume du mélange = <b id="vV"></b><input type="range" id="sV" min="50" max="200" step="10" value="${st.V}"></label>
        <label>Date t = <b id="vt"></b><input type="range" id="st" min="0" max="300" step="1" value="${st.t}"></label>
      </div>
      <div class="sim-out"><div>x<sub>max</sub><br><b id="oX"></b></div><div>t½<br><b id="oH"></b></div><div>v(t)<br><b id="oV"></b></div><div>v(0)<br><b id="o0"></b></div></div>
      <div class="sim-g"><div class="sim-gt" id="gt"></div><svg id="gC" viewBox="0 0 600 270"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Réaction : CaCO₃ + 2H₃O⁺ → Ca²⁺ + CO₂ + 3H₂O, avec le calcaire en excès. Orange : tangente à la date t. Rouge : t½. Le gaz est mesuré à 20 °C ; pour la pression, il occupe 1,0 L ; pour la masse, le récipient est ouvert. Modèle simplifié : la vitesse double quand la température augmente de 10 °C.</p>
    </div>`;
    const $ = id => root.querySelector('#' + id);
    function draw(){
      const s = calc(), g0 = G[st.g], f = t => g0.y(s.x(t), s);
      $('vT').textContent = st.T + ' °C'; $('vC').textContent = num(s.C) + ' mol/L'; $('vV').textContent = st.V + ' mL'; $('vt').textContent = st.t + ' s';
      $('oX').textContent = num(s.xm) + ' mmol'; $('oH').textContent = num(s.th, 0) + ' s';
      $('oV').textContent = num(s.p/st.V*1000) + ' mmol·L⁻¹·s⁻¹'; $('o0').textContent = num(s.xm/s.tau/st.V*1000) + ' mmol·L⁻¹·s⁻¹';
      $('gt').textContent = g0.n + ' (' + g0.u + ') en fonction du temps (s)';
      const L0 = 62, R0 = 580, T = 14, B = 226, tm = 300, y0 = f(0), yf = g0.y(s.xm, s), big = st.g === 5;
      const nice = v => { const e = Math.pow(10, Math.floor(Math.log10(v))); return [1, 2, 2.5, 5, 10].map(k => k*e).find(k => k >= v*0.999); };
      const stp = nice((big ? y0 - yf : Math.max(y0, yf))*1.1/5), hi = big ? 250 : 5*stp, lo = big ? 250 - 5*stp : 0;
      const sx = t => L0 + t/tm*(R0 - L0), sy = v => B - (v - lo)/(hi - lo)*(B - T), dg = Math.max(0, Math.min(3, Math.ceil(-Math.log10(stp) - 1e-9) + (/[25]5/.test(String(stp).replace('.', '').replace(/0+$/, '')) ? 1 : 0)));
      let h = '';
      for(let i = 0; i <= 5; i++){ const v = lo + i*stp; h += `<line x1="${L0}" y1="${sy(v)}" x2="${R0}" y2="${sy(v)}" class="gl gm"/><text x="${L0 - 6}" y="${sy(v) + 4}" class="tk" text-anchor="end">${num(v, dg)}</text>`; }
      for(let i = 0; i <= 6; i++) h += `<line x1="${sx(50*i)}" y1="${T}" x2="${sx(50*i)}" y2="${B}" class="gl gm"/><text x="${sx(50*i)}" y="${B + 18}" class="tk" text-anchor="middle">${50*i}</text>`;
      h += `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${T}" x2="${L0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${sy(yf)}" x2="${R0}" y2="${sy(yf)}" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="6 5"/>`;
      let d = ''; for(let i = 0; i <= 300; i++) d += (i ? 'L' : 'M') + sx(i).toFixed(1) + ' ' + sy(f(i)).toFixed(1);
      const k = (yf - y0)/s.tau*Math.exp(-st.t/s.tau), a = Math.max(0, st.t - s.tau), b = Math.min(tm, st.t + s.tau), y = f(st.t), ym = (y0 + yf)/2;
      h += `<line x1="${sx(a)}" y1="${sy(y + k*(a - st.t))}" x2="${sx(b)}" y2="${sy(y + k*(b - st.t))}" stroke="#ea580c" stroke-width="2.4"/><path d="${d}" fill="none" stroke="#2563eb" stroke-width="2.8"/>`;
      h += `<path d="M${L0} ${sy(ym)}H${sx(s.th)}V${B}" fill="none" stroke="#e5484d" stroke-width="1.8" stroke-dasharray="5 4"/><text x="${sx(s.th) + 5}" y="${B - 6}" class="tk" style="fill:#e5484d">t½</text><circle cx="${sx(st.t)}" cy="${sy(y)}" r="5" fill="#ea580c"/>`;
      $('gC').innerHTML = h;
      $('rd').innerHTML = `<span>À t = ${st.t} s : <b>${num(y, g0.d)} ${g0.u}</b></span><span>x = <b>${num(s.x(st.t))} mmol</b></span><span>À t½ : <b>${num(ym, g0.d)} ${g0.u}</b></span>`;
      DEF.forEach((dd, i) => root.querySelector('#d' + i).classList.toggle('ok', dd.ok()));
    }
    $('cG').onchange = e => { st.g = +e.target.value; draw(); };
    ['T', 'C', 'V', 't'].forEach(L => { $('s' + L).oninput = e => { st[L] = +e.target.value; draw(); }; });
    draw();
  }

  /* ----- Transformations dans les deux sens : A + B ⇌ C + D, v₁ = k₁[A][B] et v₂ = k₂[C][D], V = 1 L (modèle simplifié) ----- */
  function simDeux(root){
    const st = {r:1, a:10, b:10, c:0, t:0, g:0};
    const num = (v, d = 1) => (Math.abs(v) < 5e-4 ? 0 : v).toFixed(d).replace('.', ',');
    const R = [['peu avancée', .05], ['moyennement avancée', 4], ['très avancée', 400]], TM = 120, PAS = .05;
    const COL = {A:'#1d4ed8', B:'#ea580c', C:'#15803d', D:'#7c3aed'};
    let X = [], xeq = 0, k1 = 0, k2 = 0;
    const v1 = x => k1*(st.a - x)*(st.b - x), v2 = x => k2*(st.c + x)*(st.c + x);
    function calc(){
      const q = R[st.r][1]; k1 = .025/(1 + 1/q); k2 = k1/q; X = [0];
      const f = x => v1(x) - v2(x); let x = 0;
      for(let i = 1; i <= TM/PAS; i++){ const p = f(x), m = f(x + PAS*p/2); x += PAS*m; X.push(x); }
      let lo = -st.c, hi = Math.min(st.a, st.b);
      for(let i = 0; i < 60; i++){ const m = (lo + hi)/2; if(f(m) > 0) lo = m; else hi = m; } xeq = (lo + hi)/2;
    }
    const at = t => X[Math.round(t/PAS)];
    const sens = () => { const d = v1(0) - v2(0); return Math.abs(d) < 1e-9 ? 0 : d > 0 ? 1 : -1; };
    const tau = () => { const s = sens(), m = s > 0 ? Math.min(st.a, st.b) : st.c; return s && m ? Math.abs(xeq)/m : 0; };
    const DEF = [
      {q:'Fais évoluer le système dans le sens inverse.', ok:() => sens() < 0},
      {q:'Réaction « moyennement avancée » : obtiens τ > 80 % en partant des réactifs seuls.', ok:() => st.r === 1 && st.c === 0 && sens() > 0 && tau() > .8},
      {q:'Avance la date jusqu’à l’équilibre : v₁ et v₂ presque égales, mais pas nulles.', ok:() => { const x = at(st.t), a = v1(x), b = v2(x); return st.t > 0 && sens() !== 0 && a > 1e-3 && Math.abs(a - b) < .02*a; }},
      {q:'Trouve un mélange des 4 espèces déjà à l’équilibre à t = 0.', ok:() => st.c > 0 && st.a > 0 && st.b > 0 && sens() === 0}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Réaction<select id="dR">${R.map((r, i) => `<option value="${i}"${i === st.r ? ' selected' : ''}>${r[0]}</option>`).join('')}</select></label>
        <label>Courbes<select id="dG"><option value="0">quantités de matière</option><option value="1">vitesses v₁ et v₂</option></select></label>
        <label>n₀(A) = <b id="va"></b><input type="range" id="sa" min="0" max="20" step="1" value="${st.a}"></label>
        <label>n₀(B) = <b id="vb"></b><input type="range" id="sb" min="0" max="20" step="1" value="${st.b}"></label>
        <label>n₀(C) = n₀(D) = <b id="vc"></b><input type="range" id="sc" min="0" max="20" step="1" value="${st.c}"></label>
        <label>Date t = <b id="vt"></b><input type="range" id="st" min="0" max="${TM}" step="1" value="${st.t}"></label>
      </div>
      <div class="sim-out"><div>Sens d’évolution<br><b id="oS"></b></div><div>τ<br><b id="oT"></b></div><div>v₁(t)<br><b id="o1"></b></div><div>v₂(t)<br><b id="o2"></b></div></div>
      <div class="sim-g"><div class="sim-gt" id="gt"></div><svg id="gC" viewBox="0 0 600 270"></svg></div>
      <div class="sim-g"><div class="sim-gt">Le mélange à la date t (1 particule = 1 mmol)</div><svg id="gP" viewBox="0 0 600 170"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Réaction : A + B ⇌ C + D, dans 1,0 L de solution. Vitesses en mmol·L⁻¹·min⁻¹. Les nombres de particules sont arrondis. τ est calculé pour la réaction qui se produit (sens direct ou sens inverse). Modèle simplifié : chaque vitesse est proportionnelle au produit des concentrations des espèces qui réagissent.</p>
    </div>`;
    const $ = id => root.querySelector('#' + id);
    const nice = v => { const e = Math.pow(10, Math.floor(Math.log10(v))); return [1, 2, 2.5, 5, 10].map(k => k*e).find(k => k >= v*0.999); };
    function draw(){
      calc(); const x = at(st.t), n = {A:st.a - x, B:st.b - x, C:st.c + x, D:st.c + x}, s = sens();
      $('va').textContent = st.a + ' mmol'; $('vb').textContent = st.b + ' mmol'; $('vc').textContent = st.c + ' mmol'; $('vt').textContent = st.t + ' min';
      $('oS').textContent = s > 0 ? 'direct →' : s < 0 ? 'inverse ←' : 'aucun'; $('oT').textContent = s ? num(100*tau()) + ' %' : '–'; $('o1').textContent = num(v1(x), 2); $('o2').textContent = num(v2(x), 2);
      const L0 = 56, R0 = 540, T = 14, B = 226, CV = st.g ? [['v₁', v1, '#2563eb'], ['v₂', v2, '#dc2626']] : [['A', x => st.a - x, COL.A], ['B', x => st.b - x, COL.B], ['C, D', x => st.c + x, COL.C]];
      const mx = Math.max(...CV.flatMap(c => [c[1](0), c[1](xeq)]), st.g ? .05 : 1), stp = nice(mx*1.02/5), hi = 5*stp, sx = t => L0 + t/TM*(R0 - L0), sy = v => B - v/hi*(B - T), dg = stp >= 1 && stp % 1 === 0 ? 0 : stp >= .1 && Math.abs(stp*10 - Math.round(stp*10)) < 1e-9 ? 1 : stp >= .01 && Math.abs(stp*100 - Math.round(stp*100)) < 1e-9 ? 2 : 3;
      $('gt').textContent = st.g ? 'Vitesses v₁ et v₂ (mmol·L⁻¹·min⁻¹) en fonction du temps (min)' : 'Quantités de matière (mmol) en fonction du temps (min)';
      let h = '';
      for(let i = 0; i <= 5; i++) h += `<line x1="${L0}" y1="${sy(i*stp)}" x2="${R0}" y2="${sy(i*stp)}" class="gl gm"/><text x="${L0 - 6}" y="${sy(i*stp) + 4}" class="tk" text-anchor="end">${num(i*stp, dg)}</text>`;
      for(let i = 0; i <= 6; i++) h += `<line x1="${sx(20*i)}" y1="${T}" x2="${sx(20*i)}" y2="${B}" class="gl gm"/><text x="${sx(20*i)}" y="${B + 18}" class="tk" text-anchor="middle">${20*i}</text>`;
      h += `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${T}" x2="${L0}" y2="${B}" class="ax"/><line x1="${sx(st.t)}" y1="${T}" x2="${sx(st.t)}" y2="${B}" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="6 5"/>`;
      const fin = [];
      CV.forEach(([nm, f, c], j) => {
        let d = ''; for(let t = 0; t <= TM; t += .5) d += (t ? 'L' : 'M') + sx(t).toFixed(1) + ' ' + sy(f(at(t))).toFixed(1);
        const same = !st.g && nm === 'B' && st.a === st.b;
        h += `<path d="${d}" fill="none" stroke="${c}" stroke-width="2.8"${same ? ' stroke-dasharray="9 9"' : ''}/><circle cx="${sx(st.t)}" cy="${sy(f(x))}" r="4.5" fill="${c}"/>`;
        fin.push({nm, c, y:sy(f(at(TM))) + 4});
      });
      fin.sort((a, b) => a.y - b.y); for(let i = 1; i < fin.length; i++) fin[i].y = Math.max(fin[i].y, fin[i - 1].y + 15);
      const dep = Math.max(0, fin[fin.length - 1].y - B - 2); fin.forEach(e => { h += `<text x="${R0 + 7}" y="${e.y - dep}" class="tk" style="fill:${e.c};font-weight:700">${e.nm}</text>`; });
      $('gC').innerHTML = h;
      // particules : cases d'une grille mélangées, avec un petit déplacement qui dépend de t
      const N = 80, ord = Array.from({length:N}, (_, i) => (i*33 + 7*st.t) % N), P = [];
      ['A', 'B', 'C', 'D'].forEach(e => { for(let i = 0; i < Math.round(n[e]); i++) P.push(e); });
      let g = '<rect x="6" y="4" width="588" height="162" rx="12" fill="none" stroke="#94a3b8" stroke-width="2"/>';
      P.forEach((e, i) => { const q = ord[i], cx = 31 + (q % 16)*35.9 + 6*Math.sin(i*2.1 + st.t), cy = 22 + Math.floor(q/16)*31.5 + 4*Math.cos(i*1.7 + st.t); g += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="11" fill="${COL[e]}"/><text x="${cx.toFixed(1)}" y="${(cy + 4.5).toFixed(1)}" text-anchor="middle" style="fill:#fff;font-size:12px;font-weight:700">${e}</text>`; });
      $('gP').innerHTML = g;
      $('rd').innerHTML = ['A', 'B', 'C', 'D'].map(e => `<span>n(${e}) = <b>${num(n[e])} mmol</b></span>`).join('');
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('dR').onchange = e => { st.r = +e.target.value; draw(); };
    $('dG').onchange = e => { st.g = +e.target.value; draw(); };
    ['a', 'b', 'c', 't'].forEach(L => { $('s' + L).oninput = e => { st[L] = +e.target.value; draw(); }; });
    draw();
  }

  /* ----- Évolution spontanée : A + B ⇌ C + D, Qr comparé à K (modèle simplifié : V = 1 L, vitesse proportionnelle aux concentrations) ----- */
  function simEvo(root){
    const KS = [0.1, 1, 4, 10, 100], st = {k:3, a:10, b:10, c:0, d:0, t:0, aj:0}, TM = 60, PAS = .05, T1 = 30, COL = {A:'#1d4ed8', B:'#ea580c', C:'#15803d', D:'#7c3aed'};
    const num = (v, d = 1) => (Math.abs(v) < 5e-4 ? 0 : v).toFixed(d).replace('.', ',');
    const AJ = [['rien', -1], ['5 mmol de A', 0], ['5 mmol de C', 2]];
    let H = [];
    const qr = n => n[0]*n[1] < 1e-9 ? (n[2]*n[3] < 1e-9 ? NaN : Infinity) : n[2]*n[3]/(n[0]*n[1]);
    const fq = v => Number.isNaN(v) ? 'indéterminé' : v === Infinity || v > 9999 ? 'très grand' : v >= 100 ? num(v, 0) : v >= 10 ? num(v, 1) : num(v, 2);
    function calc(){
      const K = KS[st.k], k1 = .05*K/(1 + K), k2 = k1/K, n = [st.a, st.b, st.c, st.d]; H = [n.slice()];
      const f = m => k1*m[0]*m[1] - k2*m[2]*m[3], dep = (m, x) => [m[0] - x, m[1] - x, m[2] + x, m[3] + x].map(v => Math.max(0, v));
      let m = n.slice();
      for(let i = 1; i <= TM/PAS; i++){
        if(i === T1/PAS + 1 && AJ[st.aj][1] >= 0){ m[AJ[st.aj][1]] += 5; }
        const p = f(m); m = dep(m, PAS*f(dep(m, PAS*p/2))); H.push(m.slice());
      }
    }
    const at = t => H[Math.min(H.length - 1, Math.round(t/PAS))];
    const sens = (q, K) => Number.isNaN(q) ? 0 : Math.abs(q/K - 1) < .01 ? 0 : q < K ? 1 : -1;
    const DEF = [
      {q:'Fais partir le système dans le sens inverse.', ok:() => sens(qr(at(0)), KS[st.k]) < 0},
      {q:'Trouve un mélange des 4 espèces déjà à l’équilibre à t = 0, avec K = 4.', ok:() => KS[st.k] === 4 && st.a*st.b*st.c*st.d > 0 && Math.abs(st.c*st.d/(st.a*st.b) - 4) < 1e-9},
      {q:'Obtiens Qr,i = 1,0 et une évolution dans le sens direct.', ok:() => Math.abs(qr(at(0)) - 1) < 1e-9 && KS[st.k] > 1},
      {q:'À t = 30 min, ajoute une espèce qui fait évoluer le système dans le sens inverse, puis avance la date.', ok:() => st.aj === 2 && st.t > 40}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Constante d’équilibre K<select id="eK">${KS.map((k, i) => `<option value="${i}"${i === st.k ? ' selected' : ''}>${String(k).replace('.', ',')}</option>`).join('')}</select></label>
        <label>Ajout à t = 30 min<select id="eA">${AJ.map((r, i) => `<option value="${i}">${r[0]}</option>`).join('')}</select></label>
        ${['a', 'b', 'c', 'd'].map(l => `<label>n₀(${l.toUpperCase()}) = <b id="v${l}"></b><input type="range" data-k="${l}" min="0" max="20" step="1" value="${st[l]}"></label>`).join('')}
        <label>Date t = <b id="vt"></b><input type="range" data-k="t" min="0" max="${TM}" step="1" value="0"></label>
      </div>
      <div class="sim-out"><div>Qr,i<br><b id="o0"></b></div><div>Qr(t)<br><b id="o1"></b></div><div>K<br><b id="o2"></b></div><div>Sens d’évolution<br><b id="o3"></b></div></div>
      <div class="sim-g"><div class="sim-gt">Où est Qr par rapport à K ?</div><svg id="gA" viewBox="0 0 600 96"></svg></div>
      <div class="sim-g"><div class="sim-gt">Qr en fonction du temps (min)</div><svg id="gQ" viewBox="0 0 600 240"></svg></div>
      <div class="sim-g"><div class="sim-gt">Quantités de matière à la date t (mmol)</div><svg id="gB" viewBox="0 0 600 180"></svg></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Réaction : A + B ⇌ C + D, dans 1,0 L de solution, à température constante : K ne change pas pendant la transformation. La vitesse de la réaction est donnée par un modèle simplifié.</p>
    </div>`;
    const $ = id => root.querySelector('#' + id);
    const nice = v => { const e = Math.pow(10, Math.floor(Math.log10(v))); return [1, 2, 2.5, 5, 10].map(k => k*e).find(k => k >= v*0.999); };
    function draw(){
      calc(); const K = KS[st.k], n = at(st.t), q = qr(n), q0 = qr(at(0)), s = sens(q, K), ks = String(K).replace('.', ',');
      ['a', 'b', 'c', 'd'].forEach(l => $('v' + l).textContent = st[l] + ' mmol'); $('vt').textContent = st.t + ' min';
      $('o0').textContent = fq(q0); $('o1').textContent = fq(q); $('o2').textContent = ks; $('o3').textContent = s > 0 ? 'direct →' : s < 0 ? 'inverse ←' : Number.isNaN(q) ? 'aucun' : 'équilibre';
      // axe logarithmique centré sur K
      const X = v => v === Infinity ? 560 : v <= 0 ? 40 : Math.max(40, Math.min(560, 300 + 130*Math.log10(v/K)));
      let h = `<line x1="24" y1="52" x2="580" y2="52" class="ax"/><path d="M590 52l-12-6v12z" fill="currentColor"/><circle cx="300" cy="52" r="7" fill="#15803d"/><text x="300" y="82" class="tk" text-anchor="middle" style="fill:#15803d;font-weight:700">K = ${ks}</text><text x="150" y="82" class="tk" text-anchor="middle">Qr &lt; K</text><text x="450" y="82" class="tk" text-anchor="middle">Qr &gt; K</text>`;
      if(!Number.isNaN(q)){ const x = X(q), c = s > 0 ? '#2563eb' : s < 0 ? '#dc2626' : '#15803d'; h += `<path d="M${x} 44l-8-15h16z" fill="${c}"/><text x="${Math.max(50, Math.min(540, x))}" y="22" class="tk" text-anchor="middle" style="fill:${c};font-weight:700">Qr = ${fq(q)}</text>`; if(s && Math.abs(x - 300) > 40) h += `<line x1="${x + 14*s}" y1="38" x2="${x + 34*s}" y2="38" stroke="${c}" stroke-width="3"/><path d="M${x + 42*s} 38l${-10*s}-6v12z" fill="${c}"/>`; }
      $('gA').innerHTML = h;
      const L0 = 56, R0 = 560, T = 14, B = 206, top = Math.max(K*2, Math.min(K*4, ...[q0, qr(at(T1 + .1))].filter(v => v === v && v > K).concat(K*2).sort((a, b) => b - a).slice(0, 1))), stp = nice(top/5), hi = 5*stp, sx = t => L0 + t/TM*(R0 - L0), sy = v => B - Math.min(v, hi)/hi*(B - T), dg = stp >= 1 && stp % 1 === 0 ? 0 : stp >= .1 && Math.abs(stp*10 - Math.round(stp*10)) < 1e-9 ? 1 : stp >= .01 && Math.abs(stp*100 - Math.round(stp*100)) < 1e-9 ? 2 : 3;
      h = ''; for(let i = 0; i <= 5; i++) h += `<line x1="${L0}" y1="${sy(i*stp)}" x2="${R0}" y2="${sy(i*stp)}" class="gl gm"/><text x="${L0 - 6}" y="${sy(i*stp) + 4}" class="tk" text-anchor="end">${num(i*stp, dg)}</text>`;
      for(let i = 0; i <= 6; i++) h += `<line x1="${sx(10*i)}" y1="${T}" x2="${sx(10*i)}" y2="${B}" class="gl gm"/><text x="${sx(10*i)}" y="${B + 18}" class="tk" text-anchor="middle">${10*i}</text>`;
      h += `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${T}" x2="${L0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${sy(K)}" x2="${R0}" y2="${sy(K)}" stroke="#15803d" stroke-width="2" stroke-dasharray="8 6"/><text x="${R0 + 6}" y="${sy(K) + 4}" class="tk" style="fill:#15803d;font-weight:700">K</text>`;
      let d = '', on = false; for(let i = 0; i < H.length; i += 2){ const v = qr(H[i]); if(v !== v || v > hi){ on = false; continue; } d += (on ? 'L' : 'M') + sx(i*PAS).toFixed(1) + ' ' + sy(v).toFixed(1); on = true; }
      h += `<path d="${d}" fill="none" stroke="#2563eb" stroke-width="2.8"/>`; if(q === q && q <= hi) h += `<circle cx="${sx(st.t)}" cy="${sy(q)}" r="5.5" fill="#dc2626"/>`; $('gQ').innerHTML = h;
      h = ''; const mx = Math.max(10, ...n, st.a, st.b, st.c, st.d), by = v => 150 - v/mx*122;
      ['A', 'B', 'C', 'D'].forEach((e, i) => { const x = 70 + i*125, y = by(n[i]); h += `<rect x="${x}" y="${y}" width="70" height="${150 - y}" rx="4" fill="${COL[e]}"/><text x="${x + 35}" y="${y - 7}" class="tk" text-anchor="middle" style="font-weight:700">${num(n[i])}</text><text x="${x + 35}" y="170" class="tk" text-anchor="middle" style="fill:${COL[e]};font-weight:700">${e}</text>`; });
      $('gB').innerHTML = h + '<line x1="40" y1="150" x2="560" y2="150" class="ax"/>';
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('eK').onchange = e => { st.k = +e.target.value; draw(); };
    $('eA').onchange = e => { st.aj = +e.target.value; draw(); };
    root.querySelectorAll('input[data-k]').forEach(i => i.oninput = e => { st[i.dataset.k] = +e.target.value; draw(); });
    draw();
  }

  /* ----- Pile à deux métaux : pôles, électrons, masses et concentrations (V = 100 mL par bécher, courant constant, réaction totale) ----- */
  function simPile(root){
    const ME = [['zinc', 'Zn', -.76, 2, 65.4, '#94a3b8', '#eaf3fb'], ['fer', 'Fe', -.44, 2, 55.8, '#6b7280', '#dcefd0'], ['nickel', 'Ni', -.25, 2, 58.7, '#b9b596', '#bfe6c5'], ['cuivre', 'Cu', .34, 2, 63.5, '#c2703d', '#a9d6f7'], ['argent', 'Ag', .80, 1, 107.9, '#dfe5ee', '#f1f5f9']];
    const F0 = 96500, V = .1, TM = 60, st = {g:0, d:3, cg:5, cd:5, m:5, i:100, t:0};
    const num = (v, d = 1) => (Math.abs(v) < 5e-7 ? 0 : v).toFixed(d).replace('.', ','), ion = e => e[1] + (e[3] === 2 ? '²⁺' : '⁺');
    const mo = () => {
      const G = ME[st.g], D = ME[st.d]; if(st.g === st.d) return null;
      const an = G[2] < D[2] ? 0 : 1, A = an ? D : G, C = an ? G : D, cA = (an ? st.cd : st.cg)/10, cC = (an ? st.cg : st.cd)/10;
      const e1 = A[3]*st.m/A[4], e2 = C[3]*cC*V, em = Math.min(e1, e2), I = st.i/1000, tm = em*F0/I/3600, t = Math.min(st.t, tm), e = I*t*3600/F0;
      return {an, A, C, cA, cC, e1, e2, em, tm, t, e, I, use:st.t >= tm, Q:I*t*3600, dA:-e/A[3]*A[4], dC:e/C[3]*C[4], fA:cA + e/A[3]/V, fC:Math.max(0, cC - e/C[3]/V)};
    };
    const DEF = [
      {q:'Fais une pile où le cuivre est le pôle négatif.', ok:() => { const r = mo(); return r && r.A[1] === 'Cu'; }},
      {q:'Use complètement la pile zinc-cuivre.', ok:() => { const r = mo(); return r && r.A[1] === 'Zn' && r.C[1] === 'Cu' && r.use; }},
      {q:'Trouve un réglage où le métal de l’anode est le réactif limitant.', ok:() => { const r = mo(); return r && r.e1 < r.e2; }},
      {q:'Obtiens une durée de vie de plus de 48 h avec I = 100 mA.', ok:() => { const r = mo(); return r && st.i === 100 && r.tm > 48; }}
    ];
    const opt = s => ME.map((m, i) => `<option value="${i}"${i === s ? ' selected' : ''}>${m[0]}</option>`).join('');
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Métal à gauche<select id="pG">${opt(st.g)}</select></label>
        <label>Métal à droite<select id="pD">${opt(st.d)}</select></label>
        <label>Ions à gauche : <b id="vcg"></b><input type="range" data-k="cg" min="1" max="10" step="1" value="${st.cg}"></label>
        <label>Ions à droite : <b id="vcd"></b><input type="range" data-k="cd" min="1" max="10" step="1" value="${st.cd}"></label>
        <label>Masse de chaque lame : <b id="vm"></b><input type="range" data-k="m" min="1" max="10" step="1" value="${st.m}"></label>
        <label>Intensité I = <b id="vi"></b><input type="range" data-k="i" min="20" max="400" step="20" value="${st.i}"></label>
        <label>Durée Δt = <b id="vt"></b><input type="range" data-k="t" min="0" max="${TM}" step="1" value="0"></label>
      </div>
      <div class="sim-out"><div>Q débitée<br><b id="o0"></b></div><div>n(e⁻)<br><b id="o1"></b></div><div>Durée de vie<br><b id="o2"></b></div><div>État<br><b id="o3"></b></div></div>
      <div class="sim-g"><div class="sim-gt" id="tP"></div><svg id="gP" viewBox="0 0 600 300"></svg></div>
      <div class="sim-g"><div class="sim-gt">Concentration des ions (mol/L) en fonction du temps (h)</div><svg id="gC" viewBox="0 0 600 236"></svg></div>
      <div class="sim-g"><div class="sim-gt">Bilan</div><div id="bl" style="padding:4px 10px 8px;line-height:1.75"></div></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Chaque bécher contient 100 mL de solution. On suppose que le courant reste constant et que la réaction est totale : la pile s’arrête quand le réactif limitant est épuisé.</p>
    </div>`;
    const $ = id => root.querySelector('#' + id);
    function draw(){
      const r = mo(), G = ME[st.g], D = ME[st.d], on = r && !r.use;
      $('vcg').textContent = num(st.cg/10) + ' mol/L'; $('vcd').textContent = num(st.cd/10) + ' mol/L'; $('vm').textContent = st.m + ' g'; $('vi').textContent = st.i + ' mA'; $('vt').textContent = st.t + ' h';
      $('o0').textContent = r ? num(r.Q, 0) + ' C' : '0 C'; $('o1').textContent = r ? num(r.e*1000) + ' mmol' : '0 mmol'; $('o2').textContent = r ? num(r.tm) + ' h' : '—'; $('o3').textContent = !r ? 'pas de pile' : r.use ? 'usée, I = 0' : 'elle débite';
      const el = (x, e, c, neg, w) => `<path d="M${x - 62} 150h-6l8 10v96q0 10 10 10h100q10 0 10-10v-96l8-10h-6" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="${x - 58}" y="186" width="116" height="79" rx="6" fill="${e[6]}" opacity=".9"/><rect x="${x - w/2}" y="104" width="${w}" height="140" rx="2" fill="${e[5]}" stroke="#334155" stroke-width="1.5"/><text x="${x}" y="290" class="tk" text-anchor="middle" style="font-size:17px;font-weight:700">${ion(e)} : ${num(c, 2)} mol/L</text>`;
      const cG = !r ? st.cg/10 : r.an ? r.fC : r.fA, cD = !r ? st.cd/10 : r.an ? r.fA : r.fC, kA = r ? Math.max(3, 20*(1 + r.dA/st.m)) : 20, kC = r ? Math.min(40, 20*(1 + r.dC/st.m)) : 20;
      let h = el(140, G, cG, 0, r ? (r.an ? kC : kA) : 20) + el(460, D, cD, 0, r ? (r.an ? kA : kC) : 20);
      h += `<path d="M186 250V166q0-22 22-22H392q22 0 22 22V250" fill="none" stroke="#a16207" stroke-width="18"/><path d="M186 249V166q0-22 22-22H392q22 0 22 22V249" fill="none" stroke="#fdf0c4" stroke-width="13"/><text x="300" y="180" class="tk" text-anchor="middle" style="font-size:17px">pont salin</text>`;
      h += `<path d="M140 104V46H460V104" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="300" cy="46" r="18" fill="#fff7df" stroke="#a16207" stroke-width="2.4"/><text x="300" y="52" text-anchor="middle" style="font-weight:800;font-size:15px;fill:#7a4b00">R</text>`;
      const ar = (x, y, s, c, t) => `<line x1="${x - 22*s}" y1="${y}" x2="${x + 12*s}" y2="${y}" stroke="${c}" stroke-width="3.2"/><path d="M${x + 24*s} ${y}l${-14*s}-7v14z" fill="${c}"/><text x="${x}" y="${y - 12}" class="tk" text-anchor="middle" style="font-size:17px;fill:${c};font-weight:800">${t}</text>`;
      if(on){ const s = r.an ? -1 : 1; h += ar(215, 46, s, '#7c3aed', 'e⁻') + ar(385, 46, -s, '#dc2626', 'I'); }
      const sg = (x, t) => `<text x="${x}" y="112" text-anchor="middle" style="font-size:26px;font-weight:800;fill:${t === '+' ? '#dc2626' : '#2563eb'}">${t}</text>`;
      if(r) h += sg(104, r.an ? '+' : '−') + sg(496, r.an ? '−' : '+');
      h += `<text x="92" y="84" class="tk" text-anchor="middle" style="font-size:17px;font-weight:700">${G[0]}</text><text x="508" y="84" class="tk" text-anchor="middle" style="font-size:17px;font-weight:700">${D[0]}</text>`;
      $('gP').innerHTML = h; $('tP').textContent = r ? `⊖ ${r.A[1]} / ${ion(r.A)} // ${ion(r.C)} / ${r.C[1]} ⊕` : 'Choisis deux métaux différents';
      const L0 = 50, R0 = 575, T = 14, B = 200, hi = !r ? 1 : Math.max(.5, Math.ceil(2*Math.max(r.cA + r.em/r.A[3]/V, r.cC))/2), sx = t => L0 + t/TM*(R0 - L0), sy = v => B - v/hi*(B - T);
      h = ''; for(let i = 0; i <= 5; i++) h += `<line x1="${L0}" y1="${sy(hi*i/5)}" x2="${R0}" y2="${sy(hi*i/5)}" class="gl gm"/><text x="${L0 - 6}" y="${sy(hi*i/5) + 4}" class="tk" text-anchor="end" style="font-size:14px">${num(hi*i/5)}</text>`;
      for(let i = 0; i <= 6; i++) h += `<line x1="${sx(10*i)}" y1="${T}" x2="${sx(10*i)}" y2="${B}" class="gl gm"/><text x="${sx(10*i)}" y="${B + 18}" class="tk" text-anchor="middle" style="font-size:14px">${10*i}</text>`;
      h += `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${T}" x2="${L0}" y2="${B}" class="ax"/>`;
      if(r){ const te = Math.min(TM, r.tm), k = te/r.tm*r.em, a1 = r.cA + k/r.A[3]/V, c1 = Math.max(0, r.cC - k/r.C[3]/V);
        const ln = (y0, y1, c, n, y) => `<path d="M${sx(0)} ${sy(y0)}L${sx(te)} ${sy(y1)}L${sx(TM)} ${sy(y1)}" fill="none" stroke="${c}" stroke-width="2.8"/><circle cx="${sx(st.t)}" cy="${sy(y)}" r="5.5" fill="${c}"/><text x="${R0 - 6}" y="${Math.max(T + 12, sy(y1) - 8)}" class="tk" text-anchor="end" style="font-size:16px;fill:${c};font-weight:700">${n}</text>`;
        h += ln(r.cA, a1, '#dc2626', '[' + ion(r.A) + ']', r.fA) + ln(r.cC, c1, '#2563eb', '[' + ion(r.C) + ']', r.fC); }
      $('gC').innerHTML = h;
      const z = e => e[3] === 2 ? '2e⁻' : 'e⁻';
      $('bl').innerHTML = !r ? 'Avec deux métaux identiques, il n’y a pas de réaction entre les deux couples.' : `<b>Anode (−)</b> : ${r.A[1]} → ${ion(r.A)} + ${z(r.A)} &nbsp; Δm = ${num(r.dA, 2)} g<br><b>Cathode (+)</b> : ${ion(r.C)} + ${z(r.C)} → ${r.C[1]} &nbsp; Δm = +${num(r.dC, 2)} g<br><b>Réactif limitant</b> : ${r.e1 < r.e2 ? 'le métal ' + r.A[1] : 'les ions ' + ion(r.C)}`;
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', !!d.ok()));
    }
    $('pG').onchange = e => { st.g = +e.target.value; draw(); };
    $('pD').onchange = e => { st.d = +e.target.value; draw(); };
    root.querySelectorAll('input[data-k]').forEach(i => i.oninput = e => { st[i.dataset.k] = +e.target.value; draw(); });
    draw();
  }

  /* ----- Électrolyse : choix de la solution, I, Δt ; quantités, masse déposée, volumes de gaz (500 mL, courant constant, rendement 100 %) ----- */
  function simElyse(root){
    // [nom, solution, couleur, cathode:[produit, z, M ou 0 (gaz), demi-équation], anode:[produit, z, M, demi-équation, type], ion suivi, coefficient e⁻ -> ion (signe), bilan]
    const SY = [
      ['Chlorure de cuivre (II), graphite', 'Cu²⁺ + 2Cl⁻', '#a9d6f7', ['Cu', 2, 63.5, 'Cu²⁺ + 2e⁻ → Cu', '#b45309'], ['Cl₂', 2, 0, '2Cl⁻ → Cl₂ + 2e⁻', 'gaz'], ['Cu²⁺', -.5], 'Cu²⁺ + 2Cl⁻ → Cu + Cl₂'],
      ['Bromure de zinc, graphite', 'Zn²⁺ + 2Br⁻', '#fbd9b0', ['Zn', 2, 65.4, 'Zn²⁺ + 2e⁻ → Zn', '#94a3b8'], ['Br₂', 2, 0, '2Br⁻ → Br₂ + 2e⁻', 'dissous'], ['Zn²⁺', -.5], 'Zn²⁺ + 2Br⁻ → Zn + Br₂'],
      ['Nitrate d’argent, graphite', 'Ag⁺ + NO₃⁻', '#eef2f7', ['Ag', 1, 107.9, 'Ag⁺ + e⁻ → Ag', '#cbd5e1'], ['O₂', 4, 0, '2H₂O → O₂ + 4H⁺ + 4e⁻', 'gaz'], ['Ag⁺', -1], '4Ag⁺ + 2H₂O → 4Ag + O₂ + 4H⁺'],
      ['Sulfate de cuivre (II), anode en cuivre', 'Cu²⁺ + SO₄²⁻', '#a9d6f7', ['Cu', 2, 63.5, 'Cu²⁺ + 2e⁻ → Cu', '#b45309'], ['Cu²⁺', 2, 63.5, 'Cu → Cu²⁺ + 2e⁻', 'soluble'], ['Cu²⁺', 0], 'Cu (anode) → Cu (cathode)'],
      ['Eau salée, graphite', 'Na⁺ + Cl⁻', '#e6f3fb', ['H₂', 2, 0, '2H₂O + 2e⁻ → H₂ + 2HO⁻', ''], ['Cl₂', 2, 0, '2Cl⁻ → Cl₂ + 2e⁻', 'gaz'], ['Cl⁻', -1], '2Cl⁻ + 2H₂O → Cl₂ + H₂ + 2HO⁻'],
      ['Eau acidifiée, graphite', '2H⁺ + SO₄²⁻', '#e3f1fb', ['H₂', 2, 0, '2H⁺ + 2e⁻ → H₂', ''], ['O₂', 4, 0, '2H₂O → O₂ + 4H⁺ + 4e⁻', 'gaz'], ['H⁺', 0], '2H₂O → 2H₂ + O₂']
    ];
    const F0 = 96500, V = .5, VM = 24, TM = 120, st = {s:0, c:4, i:10, t:0};
    const num = (v, d = 1) => (Math.abs(v) < 5e-7 ? 0 : v).toFixed(d).replace('.', ',');
    const mo = () => {
      const S = SY[st.s], I = st.i/10, c0 = st.c/10*(S[5][0] === 'H⁺' ? 2 : 1), k = S[5][1];
      const em = k < 0 ? c0*V/-k : Infinity, tm = em*F0/I/60, t = Math.min(st.t, tm), e = I*t*60/F0;
      return {S, I, c0, em, tm, e, t, fin:st.t >= tm, Q:I*t*60, nC:e/S[3][1], nA:e/S[4][1], c:Math.max(0, c0 + k*e/V)};
    };
    const DEF = [
      {q:'Dépose au moins 3,0 g d’argent.', ok:() => { const r = mo(); return r.S[3][0] === 'Ag' && r.nC*107.9 >= 3; }},
      {q:'Produis entre 0,45 et 0,50 L de dihydrogène.', ok:() => { const r = mo(), v = r.nC*VM; return r.S[3][0] === 'H₂' && v >= .45 && v <= .5; }},
      {q:'Trouve un dépôt de métal où la concentration des ions ne change pas.', ok:() => { const r = mo(); return r.S[4][4] === 'soluble' && r.e > 0; }},
      {q:'Consomme tous les ions Cu²⁺ du chlorure de cuivre.', ok:() => { const r = mo(); return st.s === 0 && r.fin; }}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Électrolyse<select id="eS">${SY.map((s, i) => `<option value="${i}">${s[0]}</option>`).join('')}</select></label>
        <label>Concentration C = <b id="vc"></b><input type="range" data-k="c" min="1" max="10" step="1" value="${st.c}"></label>
        <label>Intensité I = <b id="vi"></b><input type="range" data-k="i" min="1" max="50" step="1" value="${st.i}"></label>
        <label>Durée Δt = <b id="vt"></b><input type="range" data-k="t" min="0" max="${TM}" step="1" value="0"></label>
      </div>
      <div class="sim-out"><div>Q<br><b id="o0"></b></div><div>n(e⁻)<br><b id="o1"></b></div><div>Cathode<br><b id="o2"></b></div><div>Anode<br><b id="o3"></b></div></div>
      <div class="sim-g"><div class="sim-gt" id="tP"></div><svg id="gP" viewBox="0 0 600 300"></svg></div>
      <div class="sim-g"><div class="sim-gt">Quantités formées (mmol) en fonction du temps (min)</div><svg id="gC" viewBox="0 0 600 236"></svg></div>
      <div class="sim-g"><div class="sim-gt">Bilan</div><div id="bl" style="padding:4px 10px 8px;line-height:1.75"></div></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">La cuve contient 500 mL de solution et V_m = 24 L/mol. On suppose que tous les électrons servent aux réactions écrites et que l’intensité reste constante. L’électrolyse s’arrête quand l’ion qui réagit est épuisé.</p>
    </div>`;
    const $ = id => root.querySelector('#' + id);
    function draw(){
      const r = mo(), S = r.S, K = S[3], A = S[4], on = !r.fin, gz = n => num(n*VM*1000, 0) + ' mL', ms = (n, M) => num(n*M, 2) + ' g';
      $('vc').textContent = num(st.c/10) + ' mol/L'; $('vi').textContent = num(r.I) + ' A'; $('vt').textContent = st.t + ' min';
      $('o0').textContent = num(r.Q, 0) + ' C'; $('o1').textContent = num(r.e*1000) + ' mmol';
      const tC = K[2] ? ms(r.nC, K[2]) : gz(r.nC), tA = A[4] === 'soluble' ? '−' + ms(r.nA, A[2]) : A[4] === 'gaz' ? gz(r.nA) : num(r.nA*1000) + ' mmol';
      $('o2').textContent = tC; $('o3').textContent = tA;
      $('tP').textContent = 'Solution : ' + S[1] + (on ? '' : ' — ' + S[5][0] + ' épuisé, arrêt');
      const wA = A[4] === 'soluble' ? Math.max(8, 26 - r.nA*A[2]*.22) : 20, dep = K[2] ? Math.min(20, r.nC*K[2]*.7) : 0, cu = A[4] === 'soluble';
      let h = `<path d="M124 130h-6l8 10v134q0 10 10 10H464q10 0 10-10V140l8-10h-6" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="128" y="160" width="344" height="122" rx="7" fill="${S[2]}" opacity="${st.s === 0 ? num(.25 + .67*r.c/r.c0, 2).replace(',', '.') : .92}"/>`;
      h += `<path d="M200 112V46H400V112" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="300" cy="46" r="22" fill="#fff" stroke="#0f172a" stroke-width="2.4"/><text x="300" y="53" text-anchor="middle" style="font-weight:800;font-size:20px;fill:#0f172a">G</text>`;
      h += `<text x="262" y="36" text-anchor="middle" style="font-size:26px;font-weight:800;fill:#dc2626">+</text><text x="338" y="36" text-anchor="middle" style="font-size:26px;font-weight:800;fill:#2563eb">−</text>`;
      h += `<rect x="${200 - wA/2}" y="112" width="${wA}" height="146" rx="2" fill="${cu ? '#c2703d' : '#333a47'}" stroke="#0f172a" stroke-width="1.5"/><rect x="390" y="112" width="20" height="146" rx="2" fill="${cu ? '#c2703d' : '#333a47'}" stroke="#0f172a" stroke-width="1.5"/>`;
      if(dep > .15) h += `<rect x="${390 - dep}" y="168" width="${20 + 2*dep}" height="94" rx="5" fill="${K[4]}" stroke="#334155" stroke-width="1.4"/>`;
      const bu = (x, n, nb) => { let o = ''; for(let i = 0; i < nb; i++) o += `<circle cx="${x + (i%2 ? 1 : -1)*(20 + (i*7)%13)}" cy="${252 - (i*19)%84}" r="${3.5 + i%3}" fill="#fff" stroke="#0369a1" stroke-width="1.4"/>`; return o; };
      const nb = f => on && st.t > 0 ? Math.min(14, 2 + Math.round(r.I*f)) : 0;
      if(A[4] === 'gaz') h += bu(200, 0, nb(4/A[1]*1.5)); if(!K[2]) h += bu(400, 0, nb(3));
      const dn = (x, c, t, d) => `<line x1="${x}" y1="60" x2="${x}" y2="88" stroke="${c}" stroke-width="3.2"/><path d="M${x} 100l-7-14h14z" fill="${c}"/><text x="${x + d}" y="88" class="tk" text-anchor="middle" style="font-size:18px;fill:${c};font-weight:800">${t}</text>`;
      if(on) h += dn(200, '#dc2626', 'I', -18) + dn(414, '#7c3aed', 'e⁻', 20);
      const lb = (x, a, t1, t2, c) => `<text x="${x}" y="178" class="tk" text-anchor="${a}" style="font-size:18px;font-weight:800;fill:${c}">${t1}</text><text x="${x}" y="200" class="tk" text-anchor="${a}" style="font-size:16px">${t2}</text>`;
      h += lb(112, 'end', 'anode', 'oxydation', '#2563eb') + lb(488, 'start', 'cathode', 'réduction', '#dc2626');
      h += `<text x="300" y="234" text-anchor="middle" style="font-size:16px;font-weight:700;fill:#0f172a">[${S[5][0]}]</text><text x="300" y="255" text-anchor="middle" style="font-size:16px;font-weight:700;fill:#0f172a">${num(r.c, 2)} mol/L</text>`;
      $('gP').innerHTML = h;
      const te = Math.min(TM, r.tm), eT = r.I*te*60/F0*1000, mx = Math.max(eT/K[1], eT/A[1]), p = Math.pow(10, Math.floor(Math.log10(mx))), hi = [1, 2, 3, 5, 10].map(x => x*p).find(x => x >= mx*.999);
      const L0 = 56, R0 = 575, T = 14, B = 200, sx = t => L0 + t/TM*(R0 - L0), sy = v => B - v/hi*(B - T), dg = hi/5 < 1 ? 1 : 0;
      h = ''; for(let i = 0; i <= 5; i++) h += `<line x1="${L0}" y1="${sy(hi*i/5)}" x2="${R0}" y2="${sy(hi*i/5)}" class="gl gm"/><text x="${L0 - 6}" y="${sy(hi*i/5) + 5}" class="tk" text-anchor="end" style="font-size:14px">${num(hi*i/5, dg)}</text>`;
      for(let i = 0; i <= 6; i++) h += `<line x1="${sx(20*i)}" y1="${T}" x2="${sx(20*i)}" y2="${B}" class="gl gm"/><text x="${sx(20*i)}" y="${B + 18}" class="tk" text-anchor="middle" style="font-size:14px">${20*i}</text>`;
      h += `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${T}" x2="${L0}" y2="${B}" class="ax"/>`;
      const ln = (z, c, n, dy, ds) => { const y = eT/z, v = r.e*1000/z, yb = sy(Math.min(y, y*TM*.62/te)), yl = ds || yb - 10 < T + 12 ? yb + 24 : yb - 10; return `<path d="M${sx(0)} ${sy(0)}L${sx(te)} ${sy(y)}L${sx(TM)} ${sy(y)}" fill="none" stroke="${c}" stroke-width="2.8"${ds ? ' stroke-dasharray="9 7"' : ''}/><circle cx="${sx(st.t)}" cy="${sy(v)}" r="5.5" fill="${c}"/><text x="${sx(TM*.62) + dy}" y="${yl}" class="tk" text-anchor="middle" style="font-size:17px;fill:${c};font-weight:700">${n}</text>`; };
      const nA = A[4] === 'soluble' ? 'Cu oxydé' : A[0]; 
      h += ln(K[1], '#dc2626', K[0], K[1] <= A[1] ? -24 : 24, 0) + ln(A[1], '#2563eb', nA, K[1] <= A[1] ? 24 : -24, K[1] === A[1]);
      $('gC').innerHTML = h;
      $('bl').innerHTML = `<b>Anode (+)</b> : ${A[3]}<br><b>Cathode (−)</b> : ${K[3]}<br><b>Bilan</b> : ${S[6]}<br><b>Quantités</b> : n(${K[0]}) = ${num(r.nC*1000)} mmol ; n(${nA}) = ${num(r.nA*1000)} mmol`;
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', !!d.ok()));
    }
    $('eS').onchange = e => { st.s = +e.target.value; draw(); };
    root.querySelectorAll('input[data-k]').forEach(i => i.oninput = e => { st[i.dataset.k] = +e.target.value; draw(); });
    draw();
  }

  /* ----- Évolution spontanée (SM) : trois types de réactions, ajout ou dilution à t = 30 min (modèle simplifié : lois de vitesse d'ordre 1 par espèce) ----- */
  function simEvs(root){
    const KS = [0.1, 1, 4, 10, 100], TY = [['A + B ⇌ C + D', [1, 1, 1, 1]], ['A + B ⇌ C', [1, 1, 1, 0]], ['A ⇌ C + D', [1, 0, 1, 1]]], ES = 'ABCD', COL = ['#1d4ed8', '#ea580c', '#15803d', '#7c3aed'];
    const AC = [['rien', n => n], ['ajout de A (0,5 mol/L)', n => [n[0] + .5, n[1], n[2], n[3]]], ['ajout de C (0,5 mol/L)', n => [n[0], n[1], n[2] + .5, n[3]]], ['dilution 2 fois', n => n.map(v => v/2)], ['dilution 5 fois', n => n.map(v => v/5)]];
    const st = {ty:0, k:2, ac:0, c0:10, c1:10, c2:0, c3:0, t:0}, TM = 60, PAS = .05, T1 = 30;
    const num = (v, d = 2) => (Math.abs(v) < 5e-4 ? 0 : v).toFixed(d).replace('.', ',').replace('-', '−');
    let H = [];
    const on = i => TY[st.ty][1][i], ini = () => [0, 1, 2, 3].map(i => on(i) ? st['c' + i]/10 : 0);
    const haut = n => (on(2) ? n[2] : 1)*(on(3) ? n[3] : 1), bas = n => (on(0) ? n[0] : 1)*(on(1) ? n[1] : 1);
    const qr = n => bas(n) < 1e-9 ? (haut(n) < 1e-9 ? NaN : Infinity) : haut(n)/bas(n);
    const fq = v => Number.isNaN(v) ? 'indéterminé' : v === Infinity || v > 9999 ? 'très grand' : v >= 100 ? num(v, 0) : v >= 10 ? num(v, 1) : num(v, 2);
    function calc(){
      const K = KS[st.k], k1 = .3*K/(1 + K), k2 = .3/(1 + K), v = m => k1*bas(m) - k2*haut(m), dep = (m, x) => m.map((c, i) => on(i) ? Math.max(0, c + (i < 2 ? -x : x)) : 0);
      let m = ini(); H = [m.slice()];
      for(let i = 1; i <= TM/PAS; i++){ if(i === T1/PAS + 1) m = AC[st.ac][1](m); m = dep(m, PAS*v(dep(m, PAS*v(m)/2))); H.push(m.slice()); }
    }
    const at = t => H[Math.min(H.length - 1, Math.round(t/PAS))], ap = () => AC[st.ac][1](at(T1));
    const sens = (q, K) => Number.isNaN(q) ? 0 : Math.abs(q/K - 1) < .02 ? 0 : q < K ? 1 : -1;
    const tau = () => { const a = ini(), r = on(1) ? Math.min(a[0], a[1]) : a[0]; return a[2] + a[3] > 0 || r <= 0 ? NaN : (a[0] - at(T1)[0])/r; };
    const DEF = [
      {q:'Fais évoluer A + B ⇌ C + D dans le sens inverse avec les quatre espèces présentes au départ.', ok:() => st.ty === 0 && ini().every(c => c > 0) && sens(qr(ini()), KS[st.k]) < 0},
      {q:'Obtiens un taux d’avancement d’au moins 95 % avec K = 10 seulement (A + B ⇌ C + D).', ok:() => st.ty === 0 && KS[st.k] === 10 && tau() >= .95},
      {q:'Trouve une réaction où la dilution augmente la transformation de A, puis va à t = 60 min.', ok:() => st.ty === 2 && st.ac >= 3 && st.t === 60 && st.c0 > 0},
      {q:'Trouve une réaction à l’équilibre qui ne réagit pas à une dilution, puis va à t = 60 min.', ok:() => st.ty === 0 && st.ac >= 3 && st.t === 60 && sens(qr(at(T1)), KS[st.k]) === 0}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Réaction (en solution)<select id="sT">${TY.map((r, i) => `<option value="${i}">${r[0]}</option>`).join('')}</select></label>
        <label>Constante d’équilibre K<select id="sK">${KS.map((k, i) => `<option value="${i}"${i === st.k ? ' selected' : ''}>${String(k).replace('.', ',')}</option>`).join('')}</select></label>
        <label>Action à t = 30 min<select id="sA">${AC.map((r, i) => `<option value="${i}">${r[0]}</option>`).join('')}</select></label>
        ${[0, 1, 2, 3].map(i => `<label id="l${i}">[${ES[i]}] au départ = <b id="v${i}"></b><input type="range" data-k="c${i}" min="0" max="20" step="1" value="${st['c' + i]}"></label>`).join('')}
        <label>Date t = <b id="vt"></b><input type="range" data-k="t" min="0" max="${TM}" step="1" value="0"></label>
      </div>
      <div class="sim-out"><div>Qr,i<br><b id="o0"></b></div><div>Qr(t)<br><b id="o1"></b></div><div>Sens à la date t<br><b id="o2"></b></div><div>Qr juste après l’action<br><b id="o3"></b></div><div>τ avant l’action<br><b id="o4"></b></div></div>
      <div class="sim-g"><div class="sim-gt">log Qr en fonction du temps (min)</div><svg id="gQ" viewBox="0 0 600 250"></svg></div>
      <div class="sim-g"><div class="sim-gt">Concentrations en fonction du temps (mol/L)</div><svg id="gC" viewBox="0 0 600 270"></svg></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">La température est constante : K ne change pas. τ est calculé quand il n’y a pas de produit au départ. La vitesse de la réaction est donnée par un modèle simplifié.</p>
    </div>`;
    const $ = id => root.querySelector('#' + id), L0 = 56, R0 = 560, T = 16, sx = t => L0 + t/TM*(R0 - L0);
    const grille = (B, ys, lab) => { let h = ''; ys.forEach(([y, l]) => h += `<line x1="${L0}" y1="${y}" x2="${R0}" y2="${y}" class="gl gm"/><text x="${L0 - 6}" y="${y + 5}" class="tk" text-anchor="end">${l}</text>`); for(let i = 0; i <= 6; i++) h += `<line x1="${sx(10*i)}" y1="${T}" x2="${sx(10*i)}" y2="${B}" class="gl gm"/><text x="${sx(10*i)}" y="${B + 20}" class="tk" text-anchor="middle">${10*i}</text>`; return h + `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${T}" x2="${L0}" y2="${B}" class="ax"/>`; };
    function draw(){
      calc(); const K = KS[st.k], n = at(st.t), q = qr(n), s = sens(q, K), q1 = qr(ap()), ta = tau();
      [0, 1, 2, 3].forEach(i => { $('v' + i).textContent = num(st['c' + i]/10, 1) + ' mol/L'; $('l' + i).style.display = on(i) ? '' : 'none'; }); $('vt').textContent = st.t + ' min';
      $('o0').textContent = fq(qr(ini())); $('o1').textContent = fq(q); $('o2').textContent = s > 0 ? 'direct →' : s < 0 ? 'inverse ←' : Number.isNaN(q) ? 'aucun' : 'équilibre';
      $('o3').textContent = st.ac ? fq(q1) : '–'; $('o4').textContent = Number.isNaN(ta) ? '–' : num(100*ta, 0) + ' %';
      let B = 214; const lo = -2, hi = 3, sy = v => B - (Math.max(lo, Math.min(hi, v)) - lo)/(hi - lo)*(B - T), lK = Math.log10(K);
      let h = grille(B, [-2, -1, 0, 1, 2, 3].map(v => [sy(v), String(v).replace('-', '−')]));
      h += `<line x1="${L0}" y1="${sy(lK)}" x2="${R0}" y2="${sy(lK)}" stroke="#15803d" stroke-width="2" stroke-dasharray="8 6"/><text x="${R0 - 4}" y="${sy(lK) - 7}" class="tk" text-anchor="end" style="fill:#15803d;font-weight:700">log K</text>`;
      let d = '', p = false; for(let i = 0; i < H.length; i += 2){ const v = Math.log10(qr(H[i])); if(!Number.isFinite(v) || v < lo || v > hi){ p = false; continue; } d += (p ? 'L' : 'M') + sx(i*PAS).toFixed(1) + ' ' + sy(v).toFixed(1); p = true; }
      h += `<path d="${d}" fill="none" stroke="#2563eb" stroke-width="2.8"/>`; const lq = Math.log10(q); if(Number.isFinite(lq) && lq >= lo && lq <= hi) h += `<circle cx="${sx(st.t)}" cy="${sy(lq)}" r="5.5" fill="#dc2626"/>`; $('gQ').innerHTML = h;
      B = 222; const top = Math.max(1, Math.ceil(Math.max(...H.map(m => Math.max(...m)))*2)/2), yc = v => B - v/top*(B - T), e = [0, 1, 2, 3, 4, 5].map(i => [yc(top*i/5), num(top*i/5, 1)]);
      h = grille(B, e); [0, 1, 2, 3].filter(on).forEach((i, r) => { let c = ''; for(let j = 0; j < H.length; j += 4) c += (j ? 'L' : 'M') + sx(j*PAS).toFixed(1) + ' ' + yc(H[j][i]).toFixed(1); h += `<path d="${c}" fill="none" stroke="${COL[i]}" stroke-width="2.6"${i % 2 ? ' stroke-dasharray="9 6"' : ''}/><circle cx="${sx(st.t)}" cy="${yc(n[i])}" r="4.5" fill="${COL[i]}"/><text x="${90 + r*130}" y="258" class="tk" style="fill:${COL[i]};font-weight:700">[${ES[i]}] = ${num(n[i])}</text>`; });
      $('gC').innerHTML = h;
      DEF.forEach((x, i) => root.querySelector('#d' + i).classList.toggle('ok', x.ok()));
    }
    [['sT', 'ty'], ['sK', 'k'], ['sA', 'ac']].forEach(([i, k]) => $(i).onchange = e => { st[k] = +e.target.value; draw(); });
    root.querySelectorAll('input[data-k]').forEach(i => i.oninput = e => { st[i.dataset.k] = +e.target.value; draw(); });
    draw();
  }

  /* ----- Piles (SM) : M + N²⁺ ⇌ M²⁺ + N, volumes et concentrations réglables, courant constant ----- */
  function simPls(root){
    const P = [['Zn', 'Cu', 1e37], ['Zn', 'Fe', 5e10], ['Fe', 'Cd', 20], ['Sn', 'Pb', 2.3], ['Cu', 'Cu', 1]], MM = {Zn:65.4, Cu:63.5, Fe:55.8, Cd:112.4, Sn:118.7, Pb:207};
    const COL = {Zn:'#9aa8bd', Cu:'#c2703d', Fe:'#7d8592', Cd:'#b6bccb', Sn:'#c9ccd3', Pb:'#6b7280'}, F = 96500;
    const st = {p:3, c1:10, c2:10, v1:100, v2:100, i:100, t:0};
    const num = (v, d = 2) => (Math.abs(v) < 5e-7 ? 0 : v).toFixed(d).replace('.', ',').replace('-', '−');
    const lim = () => { const k = P[st.p][2], c1 = st.c1/100, c2 = st.c2/100, v1 = st.v1/1000, v2 = st.v2/1000; return Math.max(-c2*v2, Math.min(c1*v1, (c1 - c2/k)/(1/v1 + 1/(k*v2)))); };
    const S = () => {
      const k = P[st.p][2], c1 = st.c1/100, c2 = st.c2/100, v1 = st.v1/1000, v2 = st.v2/1000, xe = lim(), dir = Math.abs(xe) < 1e-7 ? 0 : Math.sign(xe), te = 2*F*Math.abs(xe)/(st.i/1000)/3600;
      const at = t => { const x = dir*Math.min(Math.abs(xe), st.i/1000*t*3600/2/F), n = Math.max(0, c1 - x/v1), m = Math.max(0, c2 + x/v2); return {x, n, m, q:n < 1e-9 ? Infinity : m/n}; };
      const tx = xe > 0 ? xe/(c1*v1) : xe < 0 ? -xe/(c2*v2) : 0;
      return {k, xe, dir, te, at, tx, q0:c2/c1};
    };
    const fq = v => v === Infinity ? '→ K' : v >= 1000 ? 'très grand' : v >= 10 ? num(v, 1) : num(v, 2);
    const DEF = [
      {q:'Trouve une composition où les pôles de la pile étain-plomb sont inversés (Pb pôle −).', ok:s => st.p === 3 && s.dir < 0},
      {q:'Obtiens une pile fer-cadmium qui ne débite aucun courant.', ok:s => st.p === 2 && s.dir === 0},
      {q:'Avec les deux lames de cuivre, obtiens une concentration finale de 0,08 mol/L (à 0,002 près), pile usée.', ok:s => { const a = s.at(st.t); return st.p === 4 && s.dir !== 0 && st.t >= s.te && Math.abs(a.n - .08) <= .002; }},
      {q:'Obtiens une pile qui fonctionne plus de 20 h en consommant moins de 60 % du réactif limitant.', ok:s => s.te > 20 && s.tx < .6}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Pile M + N²⁺ ⇌ M²⁺ + N<select id="sP">${P.map((r, i) => `<option value="${i}"${i === st.p ? ' selected' : ''}>${r[0]} / ${r[1]}   (K = ${['10³⁷', '5·10¹⁰', '20', '2,3', '1 : pile de concentration'][i]})</option>`).join('')}</select></label>
        <label>[N²⁺] au départ = <b id="vc1"></b><input type="range" data-k="c1" min="1" max="50" step="1" value="10"></label>
        <label>[M²⁺] au départ = <b id="vc2"></b><input type="range" data-k="c2" min="1" max="50" step="1" value="10"></label>
        <label>Volume côté N = <b id="vv1"></b><input type="range" data-k="v1" min="50" max="300" step="10" value="100"></label>
        <label>Volume côté M = <b id="vv2"></b><input type="range" data-k="v2" min="50" max="300" step="10" value="100"></label>
        <label>Intensité I = <b id="vi"></b><input type="range" data-k="i" min="10" max="300" step="10" value="100"></label>
        <label>Date t = <b id="vt"></b><input type="range" data-k="t" min="0" max="60" step="0.5" value="0"></label>
      </div>
      <div class="sim-g"><svg id="gP" viewBox="0 0 600 236"></svg></div>
      <div class="sim-out"><div>Qr,i<br><b id="o0"></b></div><div>Sens<br><b id="o1"></b></div><div>Qr(t)<br><b id="o2"></b></div><div>Date d’arrêt<br><b id="o3"></b></div><div>Réactif limitant consommé à la fin<br><b id="o4"></b></div><div>Δm (M) ; Δm (N)<br><b id="o5"></b></div></div>
      <div class="sim-g"><div class="sim-gt">Concentrations (mol/L) en fonction du temps (h)</div><svg id="gC" viewBox="0 0 600 262"></svg></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Le courant est supposé constant jusqu’à l’arrêt. Les lames sont en excès. Si K est très grande, la pile s’arrête quand un ion est presque épuisé.</p>
    </div>`;
    const $ = id => root.querySelector('#' + id);
    function draw(){
      const s = S(), [M, N] = P[st.p], a = s.at(st.t), me = st.p === 4 ? ['Cu (1)', 'Cu (2)'] : [M, N], on = s.dir !== 0 && st.t < s.te;
      $('vc1').textContent = num(st.c1/100) + ' mol/L'; $('vc2').textContent = num(st.c2/100) + ' mol/L'; $('vv1').textContent = st.v1 + ' mL'; $('vv2').textContent = st.v2 + ' mL'; $('vi').textContent = st.i + ' mA'; $('vt').textContent = num(st.t, 1) + ' h';
      $('o0').textContent = fq(s.q0); $('o1').textContent = s.dir > 0 ? 'direct →' : s.dir < 0 ? 'inverse ←' : 'équilibre'; $('o2').textContent = fq(a.q); $('o3').textContent = s.dir ? num(s.te, 1) + ' h' : '–'; $('o4').textContent = s.dir ? num(100*s.tx, 0) + ' %' : '–';
      const sg = v => (v > 0 ? '+' : '') + num(v) + ' g'; $('o5').textContent = sg(-a.x*MM[M]) + ' ; ' + sg(a.x*MM[N]);
      const bec = (x, met, c, lab, v, pole) => { const h = 40 + 50*v/300; return `<rect x="${x + 2}" y="${196 - h}" width="116" height="${h}" fill="#bfe0fb" opacity="${.35 + c}"/><path d="M${x} 90V196H${x + 120}V90" fill="none" class="ax" stroke-width="3"/><rect x="${x + 18}" y="62" width="20" height="120" fill="${COL[met]}" stroke="#475569"/><text x="${x + 60}" y="218" class="tk" text-anchor="middle" style="font-weight:700">${lab}</text><text x="${x + 2}" y="76" class="tk" text-anchor="middle" style="font-size:24px;font-weight:800;fill:${pole === '+' ? '#dc2626' : '#2563eb'}">${pole}</text>`; };
      const p1 = s.dir > 0 ? '−' : s.dir < 0 ? '+' : '', p2 = s.dir > 0 ? '+' : s.dir < 0 ? '−' : '', g = s.dir > 0;
      let h = bec(110, M, a.m, me[0] + ' : ' + num(a.m, 3) + ' mol/L', st.v2, p1) + bec(370, N, a.n, me[1] + ' : ' + num(a.n, 3) + ' mol/L', st.v1, p2);
      h += `<path d="M206 176V112q0-18 18-18H418q18 0 18 18V176" fill="none" stroke="#eab308" stroke-width="13" opacity=".55"/><path d="M138 62V28H398V62" fill="none" class="ax" stroke-width="2.4"/><circle cx="268" cy="28" r="17" fill="#eafaf1" stroke="#0f5132" stroke-width="2"/><text x="268" y="34" text-anchor="middle" style="font-weight:800;fill:#0f5132;font-size:16px">A</text>`;
      if(on) h += `<path d="${g ? 'M330 28l16 -7v14z' : 'M362 28l-16 -7v14z'}" fill="#dc2626"/><text x="346" y="17" text-anchor="middle" style="font-weight:700;fill:#dc2626;font-size:15px">I</text><path d="${g ? 'M206 28l-16 -7v14z' : 'M174 28l16 -7v14z'}" fill="#7c3aed"/><text x="190" y="17" text-anchor="middle" style="font-weight:700;fill:#7c3aed;font-size:15px">e⁻</text>`;
      else h += `<text x="268" y="76" text-anchor="middle" style="font-weight:700;fill:#dc2626;font-size:15px">${s.dir ? 'pile usée' : 'I = 0'}</text>`;
      $('gP').innerHTML = h;
      const L0 = 56, R0 = 566, T = 16, B = 206, TM = 60, top = Math.max(.1, Math.ceil(Math.max(s.at(0).n, s.at(0).m, s.at(99999).n, s.at(99999).m)*10)/10), sx = t => L0 + t/TM*(R0 - L0), sy = v => B - v/top*(B - T);
      h = ''; for(let i = 0; i <= 5; i++) h += `<line x1="${L0}" y1="${sy(top*i/5)}" x2="${R0}" y2="${sy(top*i/5)}" class="gl gm"/><text x="${L0 - 6}" y="${sy(top*i/5) + 5}" class="tk" text-anchor="end">${num(top*i/5)}</text>`;
      for(let i = 0; i <= 6; i++) h += `<line x1="${sx(10*i)}" y1="${T}" x2="${sx(10*i)}" y2="${B}" class="gl gm"/><text x="${sx(10*i)}" y="${B + 20}" class="tk" text-anchor="middle">${10*i}</text>`;
      h += `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${T}" x2="${L0}" y2="${B}" class="ax"/>`;
      const te = Math.min(TM, s.dir ? s.te : 0), ln = (k, c, l, x0) => `<path d="M${sx(0)} ${sy(s.at(0)[k])}L${sx(te).toFixed(1)} ${sy(s.at(te)[k]).toFixed(1)}L${sx(TM)} ${sy(s.at(TM)[k]).toFixed(1)}" fill="none" stroke="${c}" stroke-width="2.8"/><circle cx="${sx(st.t)}" cy="${sy(a[k])}" r="5.5" fill="${c}"/><text x="${x0}" y="252" class="tk" style="fill:${c};font-weight:700">${l} = ${num(a[k], 3)}</text>`;
      h += ln('m', '#2563eb', st.p === 4 ? '[Cu²⁺] bécher 1' : `[${M}²⁺]`, 90) + ln('n', '#ea580c', st.p === 4 ? '[Cu²⁺] bécher 2' : `[${N}²⁺]`, 340);
      if(s.dir && s.te < TM) h += `<line x1="${sx(s.te)}" y1="${T}" x2="${sx(s.te)}" y2="${B}" stroke="#15803d" stroke-width="2" stroke-dasharray="7 5"/>`;
      $('gC').innerHTML = h;
      DEF.forEach((x, i) => root.querySelector('#d' + i).classList.toggle('ok', x.ok(s)));
    }
    $('sP').onchange = e => { st.p = +e.target.value; draw(); };
    root.querySelectorAll('input[data-k]').forEach(i => i.oninput = e => { st[i.dataset.k] = +e.target.value; draw(); });
    draw();
  }

  /* ----- Électrolyse (SM) : M^z+ + eau, électrodes inertes, rendement, deux phases, pH ----- */
  function simFcs(root){
    const ML = [['Ag', 1, 107.9, 10.5, '#dfe5ee'], ['Cu', 2, 63.5, 8.96, '#c2703d'], ['Ni', 2, 58.7, 8.9, '#b9b596'], ['Cr', 3, 52, 7.2, '#aab9d2'], ['Au', 3, 197, 19.3, '#efc24a']], F = 96500, VM = 24000;
    const SUP = ['', '⁺', '²⁺', '³⁺'], st = {m:1, c:50, v:200, i:50, r:100, s:50, t:30};
    const num = (v, d = 2) => (Math.abs(v) < 1e-9 ? 0 : v).toFixed(d).replace('.', ',').replace('-', '−');
    const at = t => {
      const [, z, MM, rho] = ML[st.m], I = st.i/100, n0 = st.c/1000*st.v/1000, eta = st.r/100, t1 = z*n0*F/(eta*I)/60, ta = Math.min(t, t1);
      const ne = I*t*60/F, nm = eta*I*ta*60/(z*F), eh = ne - z*nm, m = nm*MM;
      return {z, t1, ne, nm, m, vh:eh/2*VM, vo:ne/4*VM, h:1e-7 + z*nm/(st.v/1000), c:Math.max(0, (n0 - nm)/(st.v/1000)), e:m/(rho*st.s)*1e4};
    };
    const DEF = [
      {q:'Dépose exactement 20 µm de nickel (à 1 µm près).', ok:a => st.m === 2 && Math.abs(a.e - 20) <= 1},
      {q:'Épuise tous les ions argent en moins de 20 min.', ok:a => st.m === 0 && a.t1 < 20 && st.t >= a.t1},
      {q:'Obtiens un pH inférieur à 1,0 à la fin de l’électrolyse.', ok:a => -Math.log10(a.h) < 1},
      {q:'Avec un rendement de 80 % ou moins, dépose plus de 1,5 g de cuivre avant l’épuisement.', ok:a => st.m === 1 && st.r <= 80 && a.m > 1.5 && st.t < a.t1}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Ion métallique<select id="sF">${ML.map((r, i) => `<option value="${i}"${i === st.m ? ' selected' : ''}>${r[0]}${SUP[r[1]]}   (z = ${r[1]})</option>`).join('')}</select></label>
        <label>Concentration initiale = <b id="vc"></b><input type="range" data-k="c" min="10" max="200" step="5" value="50"></label>
        <label>Volume de la solution = <b id="vv"></b><input type="range" data-k="v" min="100" max="500" step="20" value="200"></label>
        <label>Intensité I = <b id="vi"></b><input type="range" data-k="i" min="10" max="300" step="10" value="50"></label>
        <label>Rendement du dépôt = <b id="vr"></b><input type="range" data-k="r" min="50" max="100" step="5" value="100"></label>
        <label>Surface de la cathode = <b id="vs"></b><input type="range" data-k="s" min="10" max="200" step="10" value="50"></label>
        <label>Durée t = <b id="vt"></b><input type="range" data-k="t" min="0" max="120" step="1" value="30"></label>
      </div>
      <div class="sim-g"><svg id="gE" viewBox="0 0 600 246"></svg></div>
      <div class="sim-out"><div>n(e⁻)<br><b id="o0"></b></div><div>Masse déposée<br><b id="o1"></b></div><div>Épaisseur<br><b id="o2"></b></div><div>V(H₂) ; V(O₂)<br><b id="o3"></b></div><div>pH<br><b id="o4"></b></div><div>Ions épuisés à<br><b id="o5"></b></div></div>
      <div class="sim-g"><div class="sim-gt">Masse du dépôt (g) et volume de H₂ (mL) en fonction du temps (min)</div><svg id="gM" viewBox="0 0 600 262"></svg></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Électrodes inertes : l’eau est oxydée à l’anode. Les électrons qui ne déposent pas de métal réduisent H⁺ en H₂. La solution est neutre au départ et le volume est constant.</p>
    </div>`;
    const $ = id => root.querySelector('#' + id);
    function draw(){
      const a = at(st.t), [N, z, , , col] = ML[st.m], fin = st.t >= a.t1;
      $('vc').textContent = num(st.c/1000, 3) + ' mol/L'; $('vv').textContent = st.v + ' mL'; $('vi').textContent = num(st.i/100) + ' A'; $('vr').textContent = st.r + ' %'; $('vs').textContent = st.s + ' cm²'; $('vt').textContent = st.t + ' min';
      $('o0').textContent = num(a.ne*1000, 1) + ' mmol'; $('o1').textContent = num(a.m) + ' g'; $('o2').textContent = num(a.e, 1) + ' µm'; $('o3').textContent = num(a.vh, 0) + ' ; ' + num(a.vo, 0) + ' mL'; $('o4').textContent = num(-Math.log10(a.h), 1); $('o5').textContent = num(a.t1, 0) + ' min';
      const w = Math.min(20, a.e/6), bub = (x, n, k) => Array.from({length:Math.min(12, n)}, (_, i) => `<circle cx="${x + (i*7)%15*k}" cy="${184 - i*9}" r="${3 + i%2}" fill="#fff" stroke="#0369a1" stroke-width="1.4"/>`).join('');
      let h = `<path d="M150 92V212H450V92" fill="none" class="ax" stroke-width="3"/><rect x="152" y="112" width="296" height="99" fill="#bfe0fb" opacity="${.3 + Math.min(.6, a.c*3)}"/>`;
      h += `<rect x="208" y="72" width="18" height="118" fill="#333a47"/>` + (w > .3 ? `<rect x="${374 - w}" y="118" width="${18 + 2*w}" height="${74 + w/2}" rx="5" fill="${col}" stroke="#475569"/>` : '') + `<rect x="374" y="72" width="18" height="118" fill="#333a47" ${w > .3 ? 'opacity=".35"' : ''}/>`;
      h += `<path d="M217 72V30H383V72" fill="none" class="ax" stroke-width="2.4"/><circle cx="300" cy="30" r="18" fill="#fff7df" stroke="#a16207" stroke-width="2"/><text x="300" y="36" text-anchor="middle" style="font-weight:800;fill:#a16207;font-size:16px">G</text><text x="270" y="22" text-anchor="middle" style="font-weight:800;fill:#dc2626;font-size:22px">+</text><text x="330" y="22" text-anchor="middle" style="font-weight:800;fill:#2563eb;font-size:22px">−</text>`;
      h += `<path d="M217 58l-7 -13h14z" fill="#dc2626"/><text x="198" y="56" text-anchor="middle" style="font-weight:700;fill:#dc2626;font-size:15px">I</text><path d="M383 58l-7 -13h14z" fill="#7c3aed"/><text x="405" y="56" text-anchor="middle" style="font-weight:700;fill:#7c3aed;font-size:15px">e⁻</text>`;
      if(st.t > 0) h += bub(190, 8, -1) + (fin || st.r < 100 ? bub(396 + w, fin ? 10 : Math.ceil((100 - st.r)/8), 1) : '');
      h += `<text x="140" y="130" class="tk" text-anchor="end" style="font-weight:700">anode : O₂</text><text x="460" y="130" class="tk" style="font-weight:700">${fin ? 'cathode : H₂' : 'cathode : ' + N}</text><text x="300" y="238" class="tk" text-anchor="middle" style="font-weight:700">[${N}${SUP[z]}] = ${num(a.c, 3)} mol/L</text>`;
      $('gE').innerHTML = h;
      const L0 = 56, R0 = 540, T = 16, B = 206, TM = 120, z1 = at(TM), up = v => { const p = Math.pow(10, Math.floor(Math.log10(v))); return [1, 2, 5, 10].find(k => k*p >= v)*p; }, mt = up(Math.max(.05, z1.m)), vt = up(Math.max(20, z1.vh)), sx = t => L0 + t/TM*(R0 - L0), y1 = v => B - v/mt*(B - T), y2 = v => B - v/vt*(B - T);
      h = ''; for(let i = 0; i <= 5; i++) h += `<line x1="${L0}" y1="${y1(mt*i/5)}" x2="${R0}" y2="${y1(mt*i/5)}" class="gl gm"/><text x="${L0 - 6}" y="${y1(mt*i/5) + 5}" class="tk" text-anchor="end" style="fill:#dc2626">${num(mt*i/5, mt < 1 ? 2 : 1)}</text><text x="${R0 + 6}" y="${y1(mt*i/5) + 5}" class="tk" style="fill:#2563eb">${num(vt*i/5, 0)}</text>`;
      for(let i = 0; i <= 6; i++) h += `<line x1="${sx(20*i)}" y1="${T}" x2="${sx(20*i)}" y2="${B}" class="gl gm"/><text x="${sx(20*i)}" y="${B + 20}" class="tk" text-anchor="middle">${20*i}</text>`;
      h += `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${T}" x2="${L0}" y2="${B}" class="ax"/>`;
      const tt = Math.min(a.t1, TM), b = at(tt), ln = (f, v, c) => `<path d="M${sx(0)} ${f(0)}L${sx(tt).toFixed(1)} ${f(b[v]).toFixed(1)}L${sx(TM)} ${f(z1[v]).toFixed(1)}" fill="none" stroke="${c}" stroke-width="2.8"/><circle cx="${sx(st.t)}" cy="${f(a[v])}" r="5.5" fill="${c}"/>`;
      if(a.t1 < TM) h += `<line x1="${sx(a.t1)}" y1="${T}" x2="${sx(a.t1)}" y2="${B}" stroke="#15803d" stroke-width="2" stroke-dasharray="7 5"/>`;
      h += ln(y1, 'm', '#dc2626') + ln(y2, 'vh', '#2563eb') + `<text x="110" y="252" class="tk" style="fill:#dc2626;font-weight:700">m = ${num(a.m)} g</text><text x="330" y="252" class="tk" style="fill:#2563eb;font-weight:700">V(H₂) = ${num(a.vh, 0)} mL</text>`;
      $('gM').innerHTML = h;
      DEF.forEach((x, i) => root.querySelector('#d' + i).classList.toggle('ok', x.ok(a)));
    }
    $('sF').onchange = e => { st.m = +e.target.value; draw(); };
    root.querySelectorAll('input[data-k]').forEach(i => i.oninput = e => { st[i.dataset.k] = +e.target.value; draw(); });
    draw();
  }

  /* ----- Simulation : équilibre A + B ⇌ C + D, Q_r, sens d'évolution et taux d'avancement ----- */
  function simEq(root){
    const KS = [0.25, 1, 4, 10, 40];
    const st = {k:2, a:10, b:10, c:0, d:0};
    const num = (v, d = 3) => (Math.abs(v) < 1e-12 ? 0 : v).toFixed(d).replace('.', ',');
    function calc(){
      const K = KS[st.k], a = st.a/100, b = st.b/100, c = st.c/100, d = st.d/100;
      const qi = (a*b === 0) ? Infinity : c*d/(a*b);
      const A = K - 1, B = -(K*(a + b) + c + d), C = K*a*b - c*d;
      let roots = [];
      if(Math.abs(A) < 1e-12) { if(B !== 0) roots = [-C/B]; }
      else { const D = B*B - 4*A*C; if(D >= 0) roots = [(-B - Math.sqrt(D))/(2*A), (-B + Math.sqrt(D))/(2*A)]; }
      const lo = -Math.min(c, d), hi = Math.min(a, b);
      const x = roots.find(r => r >= lo - 1e-9 && r <= hi + 1e-9);
      return {K, a, b, c, d, qi, x, lo, hi};
    }
    const DEF = [
      {q:'Choisis des concentrations pour que le système soit déjà à l\'équilibre (Q_r,i = K).', ok:() => { const s = calc(); return isFinite(s.qi) && Math.abs(s.qi - s.K)/s.K < 0.04 && s.a > 0; }},
      {q:'Place des produits au départ pour que le système évolue dans le sens inverse.', ok:() => { const s = calc(); return s.a > 0 && s.b > 0 && s.qi > s.K*1.04; }},
      {q:'Avec K = 4 et A = B = 0,10 sans produit, retrouve τ = 67 %.', ok:() => { const s = calc(); return s.K === 4 && s.c === 0 && s.d === 0 && s.a === 0.1 && s.b === 0.1; }},
      {q:'Augmente [B] sans changer le reste : le taux d\'avancement (par rapport à A) augmente.', ok:() => { const s = calc(); return s.b > s.a && s.c === 0 && s.d === 0 && s.a > 0; }}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Constante K<select id="kS">${KS.map((k, i) => `<option value="${i}">K = ${String(k).replace('.', ',')}</option>`).join('')}</select></label>
        <label>[A]₀ = <b id="vA"></b><input type="range" id="sA" min="0" max="20" step="1" value="${st.a}"></label>
        <label>[B]₀ = <b id="vB"></b><input type="range" id="sB" min="0" max="20" step="1" value="${st.b}"></label>
        <label>[C]₀ = <b id="vC"></b><input type="range" id="sC" min="0" max="20" step="1" value="${st.c}"></label>
        <label>[D]₀ = <b id="vD"></b><input type="range" id="sD" min="0" max="20" step="1" value="${st.d}"></label>
      </div>
      <div class="sim-out"><div>Q<sub>r,i</sub><br><b id="oQ"></b></div><div>Sens d'évolution<br><b id="oS"></b></div><div>x<sub>f</sub><br><b id="oX"></b></div><div>τ<br><b id="oT"></b></div></div>
      <div class="sim-g"><div class="sim-gt">Q<sub>r</sub> en fonction de l'avancement x (trait rouge : K)</div><svg id="gQ" viewBox="0 0 600 230"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Concentrations en mol·L⁻¹. Si Q<sub>r,i</sub> &lt; K le système évolue dans le sens direct, si Q<sub>r,i</sub> &gt; K dans le sens inverse. À l'équilibre Q<sub>r,éq</sub> = K : la courbe Q<sub>r</sub>(x) coupe la droite Q<sub>r</sub> = K en x<sub>f</sub>.</p>
    </div>`;
    const $ = id => root.querySelector('#' + id);
    function draw(){
      const s = calc();
      $('vA').textContent = num(s.a, 2); $('vB').textContent = num(s.b, 2); $('vC').textContent = num(s.c, 2); $('vD').textContent = num(s.d, 2);
      const sens = !isFinite(s.qi) ? 'aucun réactif' : (Math.abs(s.qi - s.K)/s.K < 1e-3 ? 'équilibre' : (s.qi < s.K ? 'sens direct' : 'sens inverse'));
      $('oQ').textContent = isFinite(s.qi) ? num(s.qi, 2) : '∞'; $('oS').textContent = sens;
      $('oX').textContent = s.x === undefined ? '—' : num(s.x, 4) + ' mol·L⁻¹';
      const xm = s.x >= 0 ? s.hi : s.lo;
      $('oT').textContent = (s.x === undefined || !xm) ? '—' : num(100*s.x/xm, 1) + ' %';
      const H = 230, L0 = 52, B = H - 28, T = 14, R0 = 570, lo = Math.min(s.lo, 0) - 0.01, hi = Math.max(s.hi, 0.02) + 0.01, QM = Math.max(2*s.K, 2);
      const sx = v => L0 + (v - lo)/(hi - lo)*(R0 - L0), sy = v => B - Math.min(v, QM)/QM*(B - T);
      let g = `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${T}" x2="${L0}" y2="${B}" class="ax"/><text x="${R0}" y="${B - 6}" class="tk" text-anchor="end">x (mol·L⁻¹)</text><text x="${L0 + 6}" y="${T + 10}" class="tk">Q_r</text>`;
      for(let i = 0; i <= 4; i++){ const v = QM*i/4; g += `<line x1="${L0}" y1="${sy(v)}" x2="${R0}" y2="${sy(v)}" class="gl gm"/><text x="${L0 - 6}" y="${sy(v) + 4}" class="tk" text-anchor="end">${num(v, 1)}</text>`; }
      for(let i = 0; i <= 5; i++){ const v = lo + (hi - lo)*i/5; g += `<line x1="${sx(v)}" y1="${T}" x2="${sx(v)}" y2="${B}" class="gl gm"/><text x="${sx(v)}" y="${H - 12}" class="tk" text-anchor="middle">${num(v, 2)}</text>`; }
      g += `<line x1="${L0}" y1="${sy(s.K)}" x2="${R0}" y2="${sy(s.K)}" stroke="#e5484d" stroke-width="2" stroke-dasharray="6 4"/><text x="${R0 - 4}" y="${sy(s.K) - 6}" class="tk" fill="#e5484d" text-anchor="end">K</text>`;
      let d = '', first = true;
      for(let i = 0; i <= 200; i++){ const x = s.lo + (s.hi - s.lo)*i/200, den = (s.a - x)*(s.b - x); if(!(den > 1e-12)) continue;
        d += (first ? 'M' : 'L') + sx(x) + ' ' + sy((s.c + x)*(s.d + x)/den); first = false; }
      if(d) g += `<path d="${d}" fill="none" stroke="#2563eb" stroke-width="2.6"/>`;
      if(s.x !== undefined) g += `<line x1="${sx(s.x)}" y1="${T}" x2="${sx(s.x)}" y2="${B}" class="mk"/><circle cx="${sx(s.x)}" cy="${sy(s.K)}" r="5" fill="#e5484d"/>`;
      $('gQ').innerHTML = g;
      $('rd').innerHTML = s.x === undefined ? '<span>Choisis des concentrations non nulles pour A et B (ou pour C et D).</span>'
        : `<span>[A] = <b>${num(s.a - s.x, 4)}</b></span><span>[B] = <b>${num(s.b - s.x, 4)}</b></span><span>[C] = <b>${num(s.c + s.x, 4)}</b></span><span>[D] = <b>${num(s.d + s.x, 4)}</b></span><span>Q<sub>r,éq</sub> = <b>${num((s.c + s.x)*(s.d + s.x)/((s.a - s.x)*(s.b - s.x)), 2)}</b></span>`;
      DEF.forEach((dd, i) => root.querySelector('#d' + i).classList.toggle('ok', dd.ok()));
    }
    $('kS').onchange = e => { st.k = +e.target.value; draw(); };
    ['A', 'B', 'C', 'D'].forEach(L => { $('s' + L).oninput = e => { st[L.toLowerCase()] = +e.target.value; draw(); }; });
    $('kS').value = st.k; draw();
  }

  /* ----- Simulation : acide ou base faible en solution, pH, taux d'avancement et diagramme de distribution ----- */
  function simAB(root){
    const KW = 1e-14;
    const CP = [
      {n:'HF / F⁻', pka:3.2, z:0, a:'HF', b:'F⁻'},
      {n:'HCOOH / HCOO⁻', pka:3.8, z:0, a:'HCOOH', b:'HCOO⁻'},
      {n:'C₆H₅COOH / C₆H₅COO⁻', pka:4.2, z:0, a:'C₆H₅COOH', b:'C₆H₅COO⁻'},
      {n:'CH₃COOH / CH₃COO⁻', pka:4.8, z:0, a:'CH₃COOH', b:'CH₃COO⁻'},
      {n:'HClO / ClO⁻', pka:7.5, z:0, a:'HClO', b:'ClO⁻'},
      {n:'NH₄⁺ / NH₃', pka:9.2, z:1, a:'NH₄⁺', b:'NH₃'},
      {n:'CH₃NH₃⁺ / CH₃NH₂', pka:10.7, z:1, a:'CH₃NH₃⁺', b:'CH₃NH₂'}
    ];
    const CS = [1e-3, 2e-3, 5e-3, 1e-2, 2e-2, 5e-2, 1e-1];
    const st = {k:3, mode:'acide', c:3};
    const num = (v, d) => v.toFixed(d).replace('.', ',');
    const sci = v => { if(!v) return '0'; const e = Math.floor(Math.log10(Math.abs(v))), m = v/Math.pow(10, e); return `${num(m, 2)}×10<sup>${String(e).replace('-', '−')}</sup>`; };
    function calc(k = st.k, mode = st.mode, C = CS[st.c]){
      const p = CP[k], Ka = Math.pow(10, -p.pka), z = p.z;
      const qs = mode === 'acide' ? -C*z : C*(1 - z);
      const F = h => h - KW/h + z*C*h/(Ka + h) + (z - 1)*C*Ka/(Ka + h) + qs;
      let lo = -14, hi = 0;                                   // dichotomie sur log10(h)
      for(let i = 0; i < 80; i++){ const m = (lo + hi)/2; if(F(Math.pow(10, m)) > 0) hi = m; else lo = m; }
      const h = Math.pow(10, (lo + hi)/2), AH = C*h/(Ka + h), A = C*Ka/(Ka + h);
      const tau = mode === 'acide' ? A/C : AH/C;
      return {p, Ka, C, h, oh:KW/h, pH:-Math.log10(h), AH, A, tau};
    }
    const DEF = [
      {q:'Avec CH₃COOH en solution acide de concentration 1,0×10^{−2} mol·L^{−1}, obtiens τ ≈ 4 % (à 0,5 % près).', ok:() => st.mode === 'acide' && st.k === 3 && Math.abs(calc().tau*100 - 4) <= 0.5},
      {q:'À C = 1,0×10^{−2} mol·L^{−1}, quel acide donne le pH le plus bas parmi les couples de la liste ?', ok:() => st.mode === 'acide' && CS[st.c] === 1e-2 && st.k === 0},
      {q:'Obtiens une solution basique de pH supérieur à 11,5.', ok:() => st.mode === 'base' && calc().pH > 11.5},
      {q:'Obtiens un acide dont le taux d\'avancement dépasse 30 % : que dois-tu changer ?', ok:() => st.mode === 'acide' && calc().tau > 0.3}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label>Couple<select id="aK">${CP.map((x, i) => `<option value="${i}">${x.n} (pK<sub>A</sub> = ${num(x.pka, 1)})</option>`).join('')}</select></label>
        <label>Solution de<select id="aM"><option value="acide">l'acide du couple (AH)</option><option value="base">la base du couple (A⁻ ou B)</option></select></label>
        <label>C = <b id="aC"></b><input type="range" id="aS" min="0" max="${CS.length-1}" step="1" value="${st.c}"></label>
      </div>
      <div class="sim-out"><div>pH<br><b id="oP"></b></div><div>τ<br><b id="oT"></b></div><div>pK<sub>A</sub><br><b id="oA"></b></div></div>
      <div class="sim-g"><div class="sim-gt">Espèces à l'équilibre (mol·L<sup>−1</sup>)</div><div id="aB" class="bars"></div></div>
      <div class="sim-g"><div class="sim-gt">Diagramme de distribution : pourcentage de AH (bleu) et de A⁻ ou B (orange) en fonction du pH</div><svg id="aG" viewBox="0 0 600 230"></svg></div>
      <div class="sim-read" id="aR"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Observe : un acide faible n'est que partiellement dissocié (τ &lt; 1) ; τ augmente quand la solution est diluée. Pour un couple donné, K<sub>A</sub> ne change pas avec C ; les courbes se croisent en pH = pK<sub>A</sub>.</p></div>`;
    const $ = id => root.querySelector('#' + id);
    function draw(){
      const r = calc(), p = r.p;
      $('aC').innerHTML = `${sci(CS[st.c])} mol·L<sup>−1</sup>`;
      $('oP').innerHTML = num(r.pH, 2); $('oT').innerHTML = `${num(r.tau*100, r.tau < 0.1 ? 1 : 0)} %`; $('oA').innerHTML = num(p.pka, 1);
      const items = [['H₃O⁺', r.h], ['HO⁻', r.oh], [p.a, r.AH], [p.b, r.A]];
      const mx = Math.max(...items.map(x => x[1]));
      $('aB').innerHTML = items.map(([n, v]) => `<div class="bar"><span class="bl">${n}</span><span class="bt"><i style="width:${Math.max(1, v/mx*100)}%"></i></span><span class="bv">${sci(v)} mol·L<sup>−1</sup></span></div>`).join('');
      const H = 230, L0 = 44, B = H - 28, T = 14, R0 = 590, sx = v => L0 + v/14*(R0 - L0), sy = v => B - v/100*(B - T);
      let g = '';
      for(let i = 0; i <= 14; i++){ const x = sx(i); g += `<line x1="${x}" y1="${T}" x2="${x}" y2="${B}" class="gl${i % 2 ? '' : ' gm'}"/><text x="${x}" y="${H-12}" class="tk" text-anchor="middle">${i}</text>`; }
      for(let j = 0; j <= 5; j++){ const y = sy(j*20); g += `<line x1="${L0}" y1="${y}" x2="${R0}" y2="${y}" class="gl gm"/><text x="${L0-6}" y="${y+4}" class="tk" text-anchor="end">${j*20}</text>`; }
      g += `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${T}" x2="${L0}" y2="${B}" class="ax"/><text x="${R0}" y="${B-6}" class="tk" text-anchor="end">pH</text><text x="${L0+6}" y="${T+10}" class="tk">%</text>`;
      let pa = '', pb = '';
      for(let i = 0; i <= 140; i++){ const ph = i/10, f = 100/(1 + Math.pow(10, ph - p.pka)); pa += `${i ? 'L' : 'M'}${sx(ph).toFixed(1)} ${sy(f).toFixed(1)}`; pb += `${i ? 'L' : 'M'}${sx(ph).toFixed(1)} ${sy(100 - f).toFixed(1)}`; }
      g += `<line x1="${sx(p.pka)}" y1="${T}" x2="${sx(p.pka)}" y2="${B}" stroke="#94a3b8" stroke-dasharray="4 4"/><text x="${sx(p.pka)+4}" y="${T+10}" class="tk">pK<tspan font-size="8" dy="2">A</tspan><tspan dy="-2"> = ${num(p.pka, 1)}</tspan></text>`;
      g += `<path d="${pa}" fill="none" stroke="#2563eb" stroke-width="2.6"/><path d="${pb}" fill="none" stroke="#f97316" stroke-width="2.6"/>`;
      const xp = sx(Math.min(14, Math.max(0, r.pH)));
      g += `<line x1="${xp}" y1="${T}" x2="${xp}" y2="${B}" class="mk"/><circle cx="${xp}" cy="${sy(100/(1 + Math.pow(10, r.pH - p.pka)))}" r="5" class="dot"/><text x="${Math.min(xp+6, 520)}" y="${B-10}" class="tk">pH = ${num(r.pH, 2)}</text>`;
      $('aG').innerHTML = g;
      const dom = r.pH < p.pka ? `${p.a} prédomine (pH &lt; pK<sub>A</sub>)` : r.pH > p.pka ? `${p.b} prédomine (pH &gt; pK<sub>A</sub>)` : 'égalité des concentrations';
      $('aR').innerHTML = `<span>[H₃O⁺] = <b>${sci(r.h)}</b> mol·L<sup>−1</sup></span><span>[HO⁻] = K<sub>e</sub>/[H₃O⁺] = <b>${sci(r.oh)}</b></span><span>${dom}</span><span>K<sub>A</sub> = <b>${sci(r.Ka)}</b></span>`;
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', d.ok()));
    }
    $('aK').onchange = e => { st.k = +e.target.value; draw(); };
    $('aM').onchange = e => { st.mode = e.target.value; draw(); };
    $('aS').oninput = e => { st.c = +e.target.value; draw(); };
    $('aK').value = st.k;
    draw();
  }

  /* ----- Simulation : énergie potentielle de pesanteur et énergie mécanique (chute, plan incliné, pendule) ----- */
  function simEpp(root){
    const g = 10;
    const MS = [0.2,0.5,1,2,3,5], HS = [1,2,3,4,5,8,10,15,20], AS = [15,20,30,45,60], LS = [0.5,1,1.5,2];
    const VS = [0,1,2,3,4,5,6,8,10], FS = [0,0.5,1,2,3,4,5,6,8,10], TH = [10,15,20,25,30,35,40,45,50,55,60,65,70,75,80,85,90];
    const st = {mode:'chute', m:2, h:4, a:2, l:1, th:6, v:0, up:false, f:0, ref:0, i:0, play:false};
    const REFS = ['le point le plus bas', 'le point de départ', 'la mi-hauteur du départ'];
    const num = (v, d) => (Math.abs(v) < 0.5*Math.pow(10, -d) ? 0 : v).toFixed(d).replace('.', ',');
    const sig3 = v => { const a = Math.abs(v); return a >= 100 ? num(v, 0) : a >= 10 ? num(v, 1) : a >= 1 ? num(v, 2) : num(v, 3); };
    const rad = d => d*Math.PI/180;
    let tr = null, note = '', raf = 0, last = 0;
    function geo(){
      const m = MS[st.m];
      if(st.mode === 'chute'){ const h = HS[st.h]; return {m, s0:0, z:s => h - s, dz:() => -1, end:s => s >= h, sEnd:h, zs:h}; }
      if(st.mode === 'plan'){ const h = HS[st.h], a = rad(AS[st.a]), L = h/Math.sin(a); return {m, s0:0, z:s => (L - s)*Math.sin(a), dz:() => -Math.sin(a), end:s => s >= L, sEnd:L, zs:h, L, a}; }
      const l = LS[st.l], t0 = rad(TH[st.th]);
      return {m, s0:-l*t0, z:s => l*(1 - Math.cos(s/l)), dz:s => Math.sin(s/l), end:() => false, zs:l*(1 - Math.cos(t0)), l};
    }
    function v0(G){
      let v = VS[st.v]; note = '';
      if(st.mode === 'pendule'){ const vm = Math.sqrt(2*g*(G.l - G.zs)); if(v > vm){ v = vm; note = `v<sub>0</sub> limitée à ${num(vm, 2)} m·s<sup>−1</sup> pour que la bille ne dépasse pas l'horizontale du point d'attache.`; } }
      return st.mode === 'chute' && st.up ? -v : v;
    }
    function run(){
      const G = geo(), m = G.m, f = FS[st.f], dt = 0.0005, every = 40, Tmax = st.mode === 'pendule' ? (FS[st.f] ? 20 : 3*2*Math.PI*Math.sqrt(LS[st.l]/g)) : 12;
      let s = G.s0, v = v0(G), Q = 0, d = 0, t = 0, k = 0, rest = false;
      const E0 = 0.5*m*v*v + m*g*G.zs, out = [];
      const rec = () => { const z = G.z(s), Ec = Math.max(0, E0 - Q - m*g*z); out.push({t, s, z, Ec, v:Math.sqrt(2*Ec/m), Q, d}); };
      rec();
      if(Math.abs(v) < 1e-9 && g*Math.abs(G.dz(s)) <= f/m){ note = note || 'Le solide reste immobile : la force de frottement compense la composante du poids.'; return {out, E0, G, f, rest:true}; }
      while(t < Tmax){
        const acc = v => -g*G.dz(s) - (Math.abs(v) > 1e-9 ? Math.sign(v)*f/m : 0);
        const a1 = acc(v); let vn = v + a1*dt;
        if(f > 0 && v !== 0 && Math.sign(vn) !== Math.sign(v)){ vn = 0; }
        const ds = (v + vn)/2*dt; s += ds; Q += f*Math.abs(ds); d += Math.abs(ds); v = vn; t += dt; k++;
        if(G.end(s)){ s = G.sEnd; rec(); break; }
        if(Math.abs(v) < 1e-9 && g*Math.abs(G.dz(s)) <= f/m){ rec(); rest = true; break; }
        if(k % every === 0) rec();
      }
      return {out, E0, G, f, rest};
    }
    const zref = G => st.ref === 0 ? 0 : st.ref === 1 ? G.zs : G.zs/2;
    const DEF = [
      {q:'Chute sans vitesse initiale ni frottement : fais arriver la bille au sol à v = 10 m·s^{−1}.', ok:() => st.mode === 'chute' && !FS[st.f] && !VS[st.v] && Math.abs(tr.out[tr.out.length-1].v - 10) <= 0.2},
      {q:'Lance la bille vers le haut, sans frottement, pour qu\'elle monte de 5,0 m au-dessus du point de lancer.', ok:() => st.mode === 'chute' && st.up && !FS[st.f] && Math.abs(Math.max(...tr.out.map(p => p.z)) - HS[st.h] - 5) <= 0.1},
      {q:'Plan incliné : dissipe exactement la moitié de l\'énergie mécanique initiale avant d\'arriver en bas.', ok:() => { const p = tr.out[tr.out.length-1]; return st.mode === 'plan' && p.z < 1e-6 && Math.abs(p.Q/tr.E0 - 0.5) <= 0.01; }},
      {q:'Pendule sans frottement : obtiens v = 2,0 m·s^{−1} au point le plus bas.', ok:() => st.mode === 'pendule' && !FS[st.f] && Math.abs(Math.sqrt(2*tr.E0/MS[st.m]) - 2) <= 0.04},
      {q:'Place l\'état de référence au point de départ : observe une E_pp négative, alors que v et ΔE_pp ne changent pas.', ok:() => st.ref === 1 && tr.out[st.i].z < tr.G.zs - 1e-6}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="seg sim-mode"><button data-m="chute" class="on">Chute verticale</button><button data-m="plan">Plan incliné</button><button data-m="pendule">Pendule</button></div>
      <div class="sim-ctl">
        <label>m = <b id="vM"></b><input type="range" id="sM" min="0" max="${MS.length-1}" step="1" value="${st.m}"></label>
        <label class="o-h">h = <b id="vH"></b><input type="range" id="sH" min="0" max="${HS.length-1}" step="1" value="${st.h}"></label>
        <label class="o-a">α = <b id="vA"></b><input type="range" id="sA" min="0" max="${AS.length-1}" step="1" value="${st.a}"></label>
        <label class="o-l">ℓ = <b id="vL"></b><input type="range" id="sL" min="0" max="${LS.length-1}" step="1" value="${st.l}"></label>
        <label class="o-t"><span>θ<sub>0</sub> = <b id="vT"></b></span><input type="range" id="sT" min="0" max="${TH.length-1}" step="1" value="${st.th}"></label>
        <label><span>v<sub>0</sub> = <b id="vV"></b></span><input type="range" id="sV" min="0" max="${VS.length-1}" step="1" value="${st.v}"></label>
        <label class="o-u">Sens du lancer<select id="sU"><option value="0">vers le bas</option><option value="1">vers le haut</option></select></label>
        <label>f = <b id="vF"></b><input type="range" id="sF" min="0" max="${FS.length-1}" step="1" value="${st.f}"></label>
        <label><span>État de référence (E<sub>pp</sub> = 0)</span><select id="sR">${REFS.map((r, i) => `<option value="${i}">${r}</option>`).join('')}</select></label>
      </div>
      <div class="cell-wrap"><svg id="scn" viewBox="0 0 300 200"></svg></div>
      <div class="sim-btns"><button class="btn" id="bP">▶ Lancer</button><button class="btn alt" id="b0">↺ Recommencer</button></div>
      <label class="sim-cur">Curseur : t = <b id="vt"></b><input type="range" id="st" min="0" max="1000" step="1" value="0"></label>
      <div class="sim-out"><div>E<sub>c</sub><br><b id="oC"></b></div><div>E<sub>pp</sub><br><b id="oP"></b></div><div>E<sub>m</sub><br><b id="oM"></b></div></div>
      <div class="sim-g"><div class="sim-gt">Énergies (J) <span class="lg"><i class="l-c"></i>E<sub>c</sub> <i class="l-p"></i>E<sub>pp</sub> <i class="l-m"></i>E<sub>m</sub> <i class="l-q"></i>Q (chaleur)</span></div><svg id="gB" viewBox="0 0 600 210"></svg></div>
      <div class="sim-g"><div class="sim-gt">Énergies en fonction de la distance parcourue d</div><svg id="gE" viewBox="0 0 600 240"></svg></div>
      <div class="sim-read" id="rd"></div>
      <p class="sim-note" id="nt"></p>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Observe : sans frottement E<sub>m</sub> reste constante (la vitesse ne dépend ni de m ni du chemin, seulement de la dénivellation) ; avec frottement E<sub>m</sub> diminue de f·d : cette énergie est transférée sous forme de chaleur Q = |ΔE<sub>m</sub>|. Changer la référence décale E<sub>pp</sub> et E<sub>m</sub> sans changer leurs variations.</p></div>`;
    const $ = id => root.querySelector('#' + id);
    const nice = x => { const p = Math.pow(10, Math.floor(Math.log10(x))), r = x/p; return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 2.5 ? 2.5 : r <= 5 ? 5 : 10)*p; };
    const tk = v => String(+v.toFixed(3)).replace('.', ',');
    const SUB = s => s.replace(/E_pp/g, 'E<tspan dy="3" font-size="8">pp</tspan><tspan dy="-3"></tspan>');
    function scene(p){
      const G = tr.G, zr = zref(G);
      let h = '', yOf, X, Y;
      if(st.mode === 'chute'){
        const zmax = Math.max(...tr.out.map(q => q.z)), sc = 160/Math.max(zmax, 1);
        yOf = z => 180 - z*sc; X = 170; Y = yOf(p.z);
        h += `<rect x="40" y="${yOf(G.zs)}" width="${X - 52}" height="${180 - yOf(G.zs)}" class="bld"/>`;
        h += `<line x1="${X}" y1="${yOf(G.zs)}" x2="${X}" y2="180" class="tr"/>`;
        h += `<circle cx="${X}" cy="${Y}" r="7" class="ball"/>`;
      } else if(st.mode === 'plan'){
        const w = G.L*Math.cos(G.a), sc = Math.min(230/w, 150/G.zs), x0 = 40, xb = x0 + w*sc;
        yOf = z => 180 - z*sc;
        h += `<path d="M${x0} ${yOf(G.zs)} L${xb} 180 L${x0} 180 Z" class="bld"/>`;
        const xs = x0 + p.s*Math.cos(G.a)*sc, ys = yOf(p.z), ang = AS[st.a];
        X = xs; Y = ys;
        h += `<g transform="translate(${xs} ${ys}) rotate(${ang})"><rect x="-9" y="-16" width="18" height="16" rx="2" class="blk"/></g>`;
        h += `<text x="${x0 + 26}" y="176" class="tk">α</text>`;
      } else {
        const sc = 140/G.l, px = 150, py = 25, phi = p.s/G.l;
        yOf = z => py + 140 - z*sc;
        const t0 = rad(TH[st.th]);
        h += `<path d="M${px - 140*Math.sin(Math.min(1.5708, t0 + 0.25))} ${py + 140*Math.cos(Math.min(1.5708, t0 + 0.25))} A140 140 0 0 0 ${px + 140*Math.sin(Math.min(1.5708, t0 + 0.25))} ${py + 140*Math.cos(Math.min(1.5708, t0 + 0.25))}" class="tr"/>`;
        h += `<line x1="${px}" y1="${py + 140}" x2="${px}" y2="${py}" class="mk2"/>`;
        X = px + 140*Math.sin(phi); Y = py + 140*Math.cos(phi);
        h += `<line x1="${px - 30}" y1="${py}" x2="${px + 30}" y2="${py}" class="wr"/><line x1="${px}" y1="${py}" x2="${X}" y2="${Y}" class="wr"/><circle cx="${X}" cy="${Y}" r="8" class="ball"/>`;
      }
      if(st.mode !== 'pendule') h += `<line x1="20" y1="180" x2="290" y2="180" class="ax"/>`;
      const yr = yOf(zr);
      h += `<line x1="14" y1="${yr}" x2="292" y2="${yr}" class="refl"/><text x="292" y="${yr - 4}" class="tk" text-anchor="end">${SUB('E_pp = 0')}</text>`;
      const yz = yOf(p.z);
      h += `<line x1="24" y1="${yr}" x2="24" y2="${yz}" class="dim"/><text x="28" y="${(yr + yz)/2 + 4}" class="tk">${Math.abs(yz - yr) > 12 ? 'z = ' + num(p.z - zr, 2) + ' m' : ''}</text>`;
      if(p.v > 0.05 && !(st.i === tr.out.length - 1)){
        const q = tr.out[Math.min(tr.out.length - 1, st.i + 1)], dx = (st.mode === 'pendule' ? Math.sin(q.s/G.l) - Math.sin(p.s/G.l) : st.mode === 'plan' ? (q.s - p.s)*Math.cos(G.a) : 0), dyy = (q.z - p.z), n = Math.hypot(dx, dyy) || 1, L = 10 + p.v*3;
        h += `<line x1="${X}" y1="${Y}" x2="${X + dx/n*L}" y2="${Y - dyy/n*L}" class="vec" marker-end="url(#ah)"/>`;
      }
      $('scn').innerHTML = `<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" class="vech"/></marker></defs>` + h;
    }
    function bars(p){
      const G = tr.G, m = G.m, zr = zref(G), all = tr.out.map(q => m*g*(q.z - zr));
      const Ep = m*g*(p.z - zr), Em = p.Ec + Ep, vals = [p.Ec, Ep, Em, p.Q];
      const hi = Math.max(...tr.out.map(q => Math.max(q.Ec, q.Ec + m*g*(q.z - zr), q.Q)), ...all, 1e-9), lo = Math.min(0, ...all, ...tr.out.map(q => q.Ec + m*g*(q.z - zr)));
      const T = 24, B = 176, y = v => T + (hi - v)/(hi - lo)*(B - T), cls = ['c', 'p', 'm', 'q'], lab = ['E<tspan dy="3" font-size="12">c</tspan>', 'E<tspan dy="3" font-size="12">pp</tspan>', 'E<tspan dy="3" font-size="12">m</tspan>', 'Q'];
      let h = `<line x1="40" y1="${y(0)}" x2="590" y2="${y(0)}" class="ax"/>`;
      vals.forEach((v, i) => { const x = 70 + i*130, y0 = y(0), y1 = y(v);
        h += `<rect x="${x}" y="${Math.min(y0, y1)}" width="90" height="${Math.max(0.5, Math.abs(y1 - y0))}" rx="4" class="b-${cls[i]}"/>`;
        h += `<text x="${x + 45}" y="${v >= 0 ? Math.min(y0, y1) - 3 : Math.max(y0, y1) + 18}" class="tk" text-anchor="middle">${sig3(v)} J</text>`;
        h += `<text x="${x + 45}" y="204" class="tk bl" text-anchor="middle">${lab[i]}</text>`; });
      $('gB').innerHTML = h;
    }
    function graph(){
      const G = tr.G, m = G.m, zr = zref(G), P = tr.out, dmax = Math.max(P[P.length-1].d, 0.01);
      const ep = P.map(q => m*g*(q.z - zr)), em = P.map((q, k) => q.Ec + ep[k]);
      let hi = Math.max(...em, ...ep, ...P.map(q => q.Ec), 1e-9), lo = Math.min(0, ...ep, ...em);
      const stp = nice((hi - lo)/5); hi = Math.ceil(hi/stp - 1e-9)*stp; lo = Math.floor(lo/stp + 1e-9)*stp;
      const dstp = nice(dmax/5), dm = Math.ceil(dmax/dstp - 1e-9)*dstp;
      const H = 240, L0 = 52, B = H - 26, T = 12, R0 = 590, sx = d => L0 + d/dm*(R0 - L0), sy = e => B - (e - lo)/(hi - lo)*(B - T);
      let h = '';
      for(let v = 0; v <= dm + 1e-9; v += dstp){ const x = sx(v); h += `<line x1="${x}" y1="${T}" x2="${x}" y2="${B}" class="gl gm"/><text x="${x}" y="${H-10}" class="tk" text-anchor="middle">${tk(v)}</text>`; }
      for(let v = lo; v <= hi + 1e-9; v += stp){ const y = sy(v); h += `<line x1="${L0}" y1="${y}" x2="${R0}" y2="${y}" class="gl gm"/><text x="${L0-6}" y="${y+4}" class="tk" text-anchor="end">${tk(v)}</text>`; }
      h += `<line x1="${L0}" y1="${sy(0)}" x2="${R0}" y2="${sy(0)}" class="ax"/><line x1="${L0}" y1="${T}" x2="${L0}" y2="${B}" class="ax"/>`;
      h += `<text x="${R0}" y="${sy(0) - 6}" class="tk" text-anchor="end">d (m)</text><text x="${L0+6}" y="${T+10}" class="tk">E (J)</text>`;
      const path = arr => arr.map((e, k) => (k ? 'L' : 'M') + sx(P[k].d).toFixed(1) + ' ' + sy(e).toFixed(1)).join('');
      h += `<path d="${path(P.map(q => q.Ec))}" class="c-c"/><path d="${path(ep)}" class="c-p"/><path d="${path(em)}" class="c-m"/>`;
      const p = P[st.i], xc = sx(p.d);
      h += `<line x1="${xc}" y1="${T}" x2="${xc}" y2="${B}" class="cur"/><circle cx="${xc}" cy="${sy(em[st.i])}" r="4.5" class="dot"/>`;
      $('gE').innerHTML = h;
    }
    function draw(){
      const G = tr.G, m = G.m, p = tr.out[st.i], zr = zref(G), Ep = m*g*(p.z - zr);
      $('vM').textContent = num(MS[st.m], MS[st.m] < 1 ? 1 : 0) + ' kg'; $('vH').textContent = HS[st.h] + ' m'; $('vA').textContent = AS[st.a] + '°';
      $('vL').textContent = num(LS[st.l], 1) + ' m'; $('vT').textContent = TH[st.th] + '°'; $('vV').innerHTML = VS[st.v] + ' m·s<sup>−1</sup>'; $('vF').textContent = num(FS[st.f], 1) + ' N';
      $('vt').textContent = num(p.t, 2) + ' s';
      $('oC').textContent = sig3(p.Ec) + ' J'; $('oP').textContent = sig3(Ep) + ' J'; $('oM').textContent = sig3(p.Ec + Ep) + ' J';
      scene(p); bars(p); graph();
      $('rd').innerHTML = `<span>v = <b>${num(p.v, 2)} m·s<sup>−1</sup></b></span><span>d = <b>${num(p.d, 2)} m</b></span><span>W(P) = m·g·(z<sub>0</sub> − z) = <b>${sig3(m*g*(G.zs - p.z))} J</b></span><span>W(f) = −f·d = <b>${sig3(-p.Q)} J</b></span>`;
      $('nt').innerHTML = note;
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', !!d.ok()));
    }
    const show = () => { root.querySelectorAll('.o-h').forEach(e => e.style.display = st.mode === 'pendule' ? 'none' : ''); root.querySelector('.o-a').style.display = st.mode === 'plan' ? '' : 'none';
      root.querySelectorAll('.o-l,.o-t').forEach(e => e.style.display = st.mode === 'pendule' ? '' : 'none'); root.querySelector('.o-u').style.display = st.mode === 'chute' ? '' : 'none'; };
    const stop = () => { st.play = false; cancelAnimationFrame(raf); $('bP').textContent = '▶ Lancer'; };
    const reset = () => { stop(); tr = run(); st.i = 0; $('st').value = 0; draw(); };
    function tick(ts){
      if(!st.play || !root.isConnected) return;
      const dt = last ? (ts - last)/1000 : 0; last = ts;
      st.clk += dt; const t = st.clk; let k = st.i; while(k < tr.out.length - 1 && tr.out[k + 1].t <= t) k++;
      st.i = k; $('st').value = Math.round(k/(tr.out.length - 1 || 1)*1000); draw();
      if(k >= tr.out.length - 1) return stop();
      raf = requestAnimationFrame(tick);
    }
    $('bP').onclick = () => { if(st.play) return stop(); if(st.i >= tr.out.length - 1) st.i = 0; st.clk = tr.out[st.i].t; st.play = true; last = 0; $('bP').textContent = '⏸ Pause'; raf = requestAnimationFrame(tick); };
    $('b0').onclick = reset;
    $('st').oninput = e => { stop(); st.i = Math.round(+e.target.value/1000*(tr.out.length - 1)); draw(); };
    const bind = (id, key) => $(id).oninput = e => { st[key] = +e.target.value; reset(); };
    bind('sM', 'm'); bind('sH', 'h'); bind('sA', 'a'); bind('sL', 'l'); bind('sT', 'th'); bind('sV', 'v'); bind('sF', 'f');
    $('sU').onchange = e => { st.up = e.target.value === '1'; reset(); };
    $('sR').onchange = e => { st.ref = +e.target.value; draw(); };
    root.querySelectorAll('[data-m]').forEach(b => b.onclick = () => { st.mode = b.dataset.m; root.querySelectorAll('[data-m]').forEach(x => x.classList.toggle('on', x === b)); show(); reset(); });
    show(); reset();
  }

  /* ----- Simulation : rotation autour d'un axe fixe (θ, ω, v = r·ω, T, f) ----- */
  function simRot(root){
    const WS = [10,20,30,45,60,90,120,200], RA = [2,3,4,5,6,8,10], RB = [1,2,2.5,3,4,5,6,8], TH0 = [0,30,45,60,90,120,180], SP = [1,0.25,0.1];
    const st = {w:4, sg:1, a:5, b:3, t0:0, sp:1, t:0, play:false};
    const num = (v, d) => (Math.abs(v) < 0.5*Math.pow(10, -d) ? 0 : v).toFixed(d).replace('.', ',');
    const sig3 = v => { const a = Math.abs(v); return a >= 100 ? num(v, 0) : a >= 10 ? num(v, 1) : a >= 1 ? num(v, 2) : num(v, 3); };
    const W = () => st.sg*WS[st.w]*Math.PI/30, T = () => 2*Math.PI/Math.abs(W()), TM = () => 3*T();
    const th = (t, t0 = TH0[st.t0]*Math.PI/180) => W()*t + t0;
    const vA = () => Math.abs(W())*RA[st.a]/100, vB = () => Math.abs(W())*RB[st.b]/100;
    let raf = 0, last = 0;
    const DEF = [
      {q:'Règle la vitesse de rotation pour obtenir une période T = 1,0 s.', ok:() => Math.abs(T() - 1) < 0.005},
      {q:'Obtiens une vitesse linéaire v_A = 0,50 m·s^{−1} (à 3 % près) pour le point A.', ok:() => Math.abs(vA() - 0.5) <= 0.015},
      {q:'Règle r_A et r_B pour que le point B aille deux fois moins vite que A.', ok:() => Math.abs(RA[st.a]/RB[st.b] - 2) < 0.01},
      {q:'Place le curseur à la date où le disque a fait exactement 1 tour (à 3 % près).', ok:() => Math.abs(st.t - T()) <= 0.03*T()},
      {q:'Choisis le sens négatif et laisse tourner au moins un demi-tour : observe θ décroître.', ok:() => st.sg < 0 && st.t >= 0.485*T()}
    ];
    root.innerHTML = `<div class="sim fade">
      <div class="sim-ctl">
        <label><span>Vitesse de rotation = <b id="vW"></b></span><input type="range" id="sW" min="0" max="${WS.length-1}" step="1" value="${st.w}"></label>
        <label>Sens de rotation<select id="sG"><option value="1">sens positif (trigonométrique)</option><option value="-1">sens négatif</option></select></label>
        <label><span>r<sub>A</sub> = <b id="vA"></b></span><input type="range" id="sA" min="0" max="${RA.length-1}" step="1" value="${st.a}"></label>
        <label><span>r<sub>B</sub> = <b id="vB"></b></span><input type="range" id="sB" min="0" max="${RB.length-1}" step="1" value="${st.b}"></label>
        <label><span>θ<sub>0</sub> (point A à t = 0) = <b id="vT0"></b></span><input type="range" id="sT0" min="0" max="${TH0.length-1}" step="1" value="${st.t0}"></label>
        <label>Vitesse de l'animation<select id="sP"><option value="0">temps réel</option><option value="1" selected>ralenti × 0,25</option><option value="2">ralenti × 0,1</option></select></label>
      </div>
      <div class="cell-wrap"><svg id="dsk" viewBox="0 -16 300 232"></svg></div>
      <div class="sim-btns"><button class="btn" id="bP">▶ Lancer</button><button class="btn alt" id="b0">↺ Recommencer</button></div>
      <label class="sim-cur">Curseur : t = <b id="vt"></b><input type="range" id="st" min="0" max="1000" step="1" value="0"></label>
      <div class="sim-out"><div>ω<br><b id="oW"></b></div><div>T = {{2π|ω}}<br><b id="oT"></b></div><div>f = {{1|T}}<br><b id="oF"></b></div></div>
      <div class="sim-g"><div class="sim-gt">θ<sub>A</sub>(t) : droite de pente ω</div><svg id="gT" viewBox="0 0 600 230"></svg></div>
      <div class="sim-g"><div class="sim-gt">v = f(r) : droite de pente ω</div><svg id="gV" viewBox="0 0 600 210"></svg></div>
      <div class="sim-read" id="rd"></div>
      <div class="sim-def"><b>🎯 Défis</b>${DEF.map((d, i) => `<div class="def" id="d${i}"><span class="ck"></span><span>${fmt(d.q)}</span></div>`).join('')}</div>
      <p class="sim-note">Observe : tous les points tournent du même angle θ avec la même vitesse angulaire ω, mais la vitesse linéaire v = r·ω augmente avec la distance r à l'axe. La flèche de vitesse est tangente au cercle ; sa longueur est proportionnelle à v (échelle adaptée à ω).</p></div>`
      .replace('{{2π|ω}}', '<span class="fr"><span>2π</span><span>ω</span></span>').replace('{{1|T}}', '<span class="fr"><span>1</span><span>T</span></span>');
    const $ = id => root.querySelector('#' + id);
    const nice = x => { const p = Math.pow(10, Math.floor(Math.log10(x))), m = x/p; return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10)*p; };
    const tk = v => String(+v.toFixed(3)).replace('.', ',');
    const pt = (a, r) => [150 + r*Math.cos(a), 100 - r*Math.sin(a)];
    function disc(){
      const w = W(), a = th(st.t), k = 8.4, sg = Math.sign(w), ra = RA[st.a]*k, rb = RB[st.b]*k;
      let h = `<circle cx="150" cy="100" r="84" class="bld"/>`;
      for(let i = 0; i < 6; i++){ const [x, y] = pt(a - TH0[st.t0]*Math.PI/180 + i*Math.PI/3 + 0.3, 82); const [x2, y2] = pt(a - TH0[st.t0]*Math.PI/180 + i*Math.PI/3 + 0.3, 50); h += `<line x1="${x2}" y1="${y2}" x2="${x}" y2="${y}" class="spk"/>`; }
      h += `<line x1="150" y1="100" x2="238" y2="100" class="refl"/><text x="241" y="104" class="tk">M₀</text>`;
      const [ax, ay] = pt(a, ra), [bx, by] = pt(a, rb);
      const arcA = Math.abs(a) % (2*Math.PI), big = arcA > Math.PI ? 1 : 0, [ex, ey] = pt(a, 24);
      if(arcA > 0.02 && Math.abs(a) > 0.02){ const [sx, sy] = pt(0, 24); const ccw = a > 0 ? 0 : 1; h += `<path d="M${sx} ${sy} A24 24 0 ${Math.abs(a) >= 2*Math.PI - 0.001 ? 1 : big} ${ccw} ${ex.toFixed(1)} ${ey.toFixed(1)}" class="arcw"/>`; }
      h += `<line x1="150" y1="100" x2="${ax}" y2="${ay}" class="rad"/>`;
      h += `<text x="${pt(a/2, 38)[0]}" y="${pt(a/2, 38)[1] + 4}" class="mkt">θ</text>`;
      const mx = 60/(Math.abs(w)*0.10), tg = [-Math.sin(a)*sg, -Math.cos(a)*sg];   // tangente à l'écran (y vers le bas)
      const vec = (x, y, v, cls) => { const L = 52*v/(Math.abs(w)*0.10); return `<line x1="${x}" y1="${y}" x2="${x + tg[0]*L}" y2="${y + tg[1]*L}" class="${cls}" marker-end="url(#ahr)"/>`; };
      h += vec(ax, ay, vA(), 'vec') + vec(bx, by, vB(), 'vec vb');
      h += `<circle cx="150" cy="100" r="3" class="ctr"/><circle cx="${bx}" cy="${by}" r="5" class="pb"/><circle cx="${ax}" cy="${ay}" r="6" class="ball"/>`;
      h += `<text x="${ax + (ax >= 150 ? 8 : -8)}" y="${ay - 8}" class="bl" text-anchor="${ax >= 150 ? 'start' : 'end'}">A</text><text x="${bx + (bx >= 150 ? 7 : -7)}" y="${by + 14}" class="bl" text-anchor="${bx >= 150 ? 'start' : 'end'}">B</text>`;
      h += `<text x="6" y="-4" class="tk">sens positif : ↺</text>`;
      $('dsk').innerHTML = `<defs><marker id="ahr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" class="vech"/></marker></defs>` + h;
    }
    function gTheta(){
      const w = W(), tm = TM(), t0 = TH0[st.t0]*Math.PI/180, a0 = t0, a1 = w*tm + t0, lo0 = Math.min(0, a0, a1), hi0 = Math.max(0, a0, a1);
      const P2 = 2*Math.PI, k0 = Math.floor(lo0/P2 + 1e-9), k1 = Math.ceil(hi0/P2 - 1e-9), lo = Math.min(k0, 0)*P2, hi = Math.max(k1, 1)*P2;
      const H = 230, L0 = 52, B = H - 28, Tp = 12, R0 = 590, sx = t => L0 + t/tm*(R0 - L0), sy = a => B - (a - lo)/(hi - lo)*(B - Tp);
      let g = '';
      for(let i = 0; i <= 3; i++){ const x = sx(tm*i/3); g += `<line x1="${x}" y1="${Tp}" x2="${x}" y2="${B}" class="gl gm"/><text x="${x}" y="${H-12}" class="tk" text-anchor="${i === 3 ? 'end' : i ? 'middle' : 'start'}">${num(tm*i/3, 2)}</text>`; }
      for(let k = Math.min(k0, 0); k <= Math.max(k1, 1); k++){ const y = sy(k*P2); g += `<line x1="${L0}" y1="${y}" x2="${R0}" y2="${y}" class="gl gm"/><text x="${L0-6}" y="${y+4}" class="tk" text-anchor="end">${k === 0 ? '0' : (k < 0 ? '−' : '') + (2*Math.abs(k) === 2 ? '2' : 2*Math.abs(k)) + 'π'}</text>`; }
      g += `<line x1="${L0}" y1="${sy(0)}" x2="${R0}" y2="${sy(0)}" class="ax"/><line x1="${L0}" y1="${Tp}" x2="${L0}" y2="${B}" class="ax"/>`;
      g += `<text x="${R0}" y="${Math.min(B - 4, sy(0) + 14)}" class="tk" text-anchor="end">t (s)</text><text x="${L0+6}" y="${Tp+10}" class="tk">θ (rad)</text>`;
      g += `<line x1="${sx(T())}" y1="${Tp}" x2="${sx(T())}" y2="${B}" class="mk"/><text x="${sx(T())+4}" y="${Tp+22}" class="mkt">T</text>`;
      g += `<line x1="${sx(0)}" y1="${sy(a0)}" x2="${sx(tm)}" y2="${sy(a1)}" class="cv"/>`;
      const xc = sx(st.t), yc = sy(th(st.t));
      g += `<line x1="${xc}" y1="${Tp}" x2="${xc}" y2="${B}" class="cur"/><circle cx="${xc}" cy="${yc}" r="5" class="dot"/>`;
      $('gT').innerHTML = g;
    }
    function gV(){
      const w = Math.abs(W()), vmax = nice(w*0.10*1.0001), H = 210, L0 = 52, B = H - 28, Tp = 12, R0 = 590, sx = r => L0 + r/10*(R0 - L0), sy = v => B - v/vmax*(B - Tp);
      let g = '';
      for(let i = 0; i <= 10; i++){ const x = sx(i); g += `<line x1="${x}" y1="${Tp}" x2="${x}" y2="${B}" class="gl${i%5?'':' gm'}"/><text x="${x}" y="${H-12}" class="tk" text-anchor="middle">${i}</text>`; }
      for(let j = 0; j <= 5; j++){ const v = vmax*j/5, y = sy(v); g += `<line x1="${L0}" y1="${y}" x2="${R0}" y2="${y}" class="gl gm"/><text x="${L0-6}" y="${y+4}" class="tk" text-anchor="end">${tk(v)}</text>`; }
      g += `<line x1="${L0}" y1="${B}" x2="${R0}" y2="${B}" class="ax"/><line x1="${L0}" y1="${Tp}" x2="${L0}" y2="${B}" class="ax"/>`;
      g += `<text x="${R0}" y="${B-6}" class="tk" text-anchor="end">r (cm)</text><text x="${L0+6}" y="${Tp+10}" class="tk">v (m·s⁻¹)</text>`;
      g += `<line x1="${sx(0)}" y1="${sy(0)}" x2="${sx(10)}" y2="${sy(w*0.10)}" class="cv"/>`;
      for(const [r, v, n] of [[RB[st.b], vB(), 'B'], [RA[st.a], vA(), 'A']]) g += `<line x1="${sx(r)}" y1="${sy(v)}" x2="${sx(r)}" y2="${B}" class="mk"/><line x1="${L0}" y1="${sy(v)}" x2="${sx(r)}" y2="${sy(v)}" class="mk"/><circle cx="${sx(r)}" cy="${sy(v)}" r="5" class="dot"/><text x="${sx(r) + (r >= 9 ? -9 : 7)}" y="${sy(v)-6}" class="mkt" text-anchor="${r >= 9 ? 'end' : 'start'}">${n}</text>`;
      $('gV').innerHTML = g;
    }
    function draw(){
      const w = W(), a = th(st.t);
      $('vW').innerHTML = `${WS[st.w]} tr·min<sup>−1</sup>`; $('vA').textContent = RA[st.a] + ' cm'; $('vB').textContent = num(RB[st.b], RB[st.b] % 1 ? 1 : 0) + ' cm'; $('vT0').textContent = TH0[st.t0] + '°';
      $('vt').textContent = num(st.t, 2) + ' s';
      $('oW').innerHTML = `${sig3(w)} rad·s<sup>−1</sup>`; $('oT').textContent = num(T(), T() < 1 ? 3 : 2) + ' s'; $('oF').textContent = sig3(1/T()) + ' Hz';
      disc(); gTheta(); gV();
      $('rd').innerHTML = `<span>θ<sub>A</sub> = <b>${num(a, 2)} rad</b></span><span>tours : <b>${num(Math.abs(w*st.t)/(2*Math.PI), 2)}</b></span><span>v<sub>A</sub> = r<sub>A</sub>·ω = <b>${num(vA(), 3)} m·s<sup>−1</sup></b></span><span>v<sub>B</sub> = r<sub>B</sub>·ω = <b>${num(vB(), 3)} m·s<sup>−1</sup></b></span><span>s<sub>A</sub> = r<sub>A</sub>·θ = <b>${num(RA[st.a]/100*a, 3)} m</b></span>`;
      DEF.forEach((d, i) => root.querySelector('#d' + i).classList.toggle('ok', !!d.ok()));
    }
    const stop = () => { st.play = false; cancelAnimationFrame(raf); $('bP').textContent = '▶ Lancer'; };
    const setT = () => { st.t = +$('st').value/1000*TM(); };
    const sync = () => { $('st').value = Math.round(st.t/TM()*1000); };
    function tick(ts){
      if(!st.play || !root.isConnected) return;
      const dt = last ? (ts - last)/1000 : 0; last = ts; st.t += dt*SP[st.sp];
      if(st.t >= TM()){ st.t = TM(); stop(); } else raf = requestAnimationFrame(tick);
      sync(); draw();
    }
    $('bP').onclick = () => { if(st.play) return stop(); if(st.t >= TM()) st.t = 0; st.play = true; last = 0; $('bP').textContent = '⏸ Pause'; raf = requestAnimationFrame(tick); };
    $('b0').onclick = () => { stop(); st.t = 0; sync(); draw(); };
    $('st').oninput = () => { stop(); setT(); draw(); };
    const rel = key => e => { st[key] = +e.target.value; const r = st.t/TM(); st.t = Math.min(st.t, TM()); draw(); };
    $('sW').oninput = e => { const r = st.t/TM(); st.w = +e.target.value; st.t = r*TM(); sync(); draw(); };
    $('sA').oninput = e => { st.a = +e.target.value; draw(); };
    $('sB').oninput = e => { st.b = +e.target.value; draw(); };
    $('sT0').oninput = e => { st.t0 = +e.target.value; draw(); };
    $('sG').onchange = e => { st.sg = +e.target.value; draw(); };
    $('sP').onchange = e => { st.sp = +e.target.value; };
    draw();
  }

  /* ----- Coup de pouce + mode examen sous l'énoncé d'une série ----- */
  function seriesHelp(lid, fid, cid, sid, idx){
    const k = `${lid}/${fid}/${cid}`, list = (AD(k) || {})[`${sid}-${idx}`], base = `#/l/${lid}/${fid}/c/${cid}`;
    const sug = (typeof EXAM_MIN !== 'undefined' && EXAM_MIN[sid]) || 60;
    let h = `<div class="exam-box fade"><b>⏱ Mode examen</b><span>Travaille sans aide, avec un chronomètre, puis compare avec la correction.</span>
      <div class="exam-d">${[30,60,90,120].map(m => `<button class="btn ${m === sug ? '' : 'alt'}" data-exam="${m}">${m} min</button>`).join('')}</div></div>`;
    if(list && list.length) h += `<div class="help fade"><h3>💡 Coup de pouce</h3><p class="rx-lead">Bloqué ? Ouvre d'abord l'indice 1, puis l'indice 2, et seulement ensuite la correction.</p>
      ${list.map((e, i) => `<div class="hx" data-i="${i}"><div class="hx-h"><span class="hx-n">Ex ${i+1}</span><span>${fmt(e[0])}</span></div>
        <div class="hx-b"><button class="btn alt hx-1">Indice 1</button></div></div>`).join('')}</div>`;
    return h;
  }
  function mountHelp(lid, fid, cid, sid, idx){
    const k = `${lid}/${fid}/${cid}`, list = (AD(k) || {})[`${sid}-${idx}`] || [], base = `#/l/${lid}/${fid}/c/${cid}`, it = (contentOf(lid, fid, cid)[sid] || [])[idx-1];
    app.querySelectorAll('.hx').forEach(box => {
      const e = list[+box.dataset.i], b = box.querySelector('.hx-b');
      b.querySelector('.hx-1').onclick = () => {
        b.innerHTML = `<div class="hx-t"><b>Indice 1 :</b> ${fmt(e[1])}</div><button class="btn alt hx-2">Indice 2</button>`;
        b.querySelector('.hx-2').onclick = () => {
          b.innerHTML = `<div class="hx-t"><b>Indice 1 :</b> ${fmt(e[1])}</div><div class="hx-t"><b>Indice 2 :</b> ${fmt(e[2])}</div>
            <div class="hx-l">${e[3] && MT(k) ? `<button class="btn alt" data-go="${base}/x/methodes/${e[3]}">Fiche méthode</button>` : ''}
            ${it && it.correction ? `<button class="btn green" data-go="${base}/s/${sid}/${idx}/correction">Voir la correction</button>` : ''}</div>`;
        };
      };
    });
    app.querySelectorAll('[data-exam]').forEach(btn => btn.onclick = () => startExam(+btn.dataset.exam, it && it.correction ? `${base}/s/${sid}/${idx}/correction` : ''));
  }
  function startExam(min, corr){
    stopExam();
    const end = Date.now() + min*60000; let paused = 0, pauseAt = 0;
    const bar = document.createElement('div'); bar.id = 'examBar';
    bar.innerHTML = `<span class="ex-t"></span><button class="ex-p">Pause</button><button class="ex-s">Arrêter</button>`;
    document.body.appendChild(bar); document.body.classList.add('exam-on');
    const help = app.querySelector('.help'); if(help) help.hidden = true;
    const tick = () => {
      const left = Math.max(0, end + paused - (pauseAt || Date.now()));
      const m = Math.floor(left/60000), s = Math.floor(left/1000) % 60;
      bar.querySelector('.ex-t').textContent = `⏱ ${m}:${String(s).padStart(2, '0')}`;
      bar.classList.toggle('low', left < 5*60000);
      if(left <= 0){ stopExam(); try{ navigator.vibrate && navigator.vibrate([300, 150, 300]); }catch(e){}
        finish('Temps écoulé !'); }
    };
    function finish(msg){
      const d = document.createElement('div'); d.className = 'ex-modal';
      d.innerHTML = `<div class="ex-card"><div class="qz-badge">⏰</div><h2>${msg}</h2><p>Pose ton stylo, puis corrige-toi honnêtement avec la correction.</p>
        <div class="qz-nav">${corr ? `<button class="btn green ex-c">Voir la correction</button>` : ''}<button class="btn alt ex-x">Fermer</button></div></div>`;
      document.body.appendChild(d);
      const close = () => d.remove();
      d.querySelector('.ex-x').onclick = close;
      if(corr) d.querySelector('.ex-c').onclick = () => { close(); const f = app.querySelector('.pdfview.fs'); if(f && f._exitFs) f._exitFs(); go(corr); };
    }
    bar.querySelector('.ex-p').onclick = e => {
      if(pauseAt){ paused += Date.now() - pauseAt; pauseAt = 0; e.target.textContent = 'Pause'; }
      else { pauseAt = Date.now(); e.target.textContent = 'Reprendre'; }
      tick();
    };
    bar.querySelector('.ex-s').onclick = () => { stopExam(); finish('Examen terminé'); };
    examTimer = {id: setInterval(tick, 1000)}; tick();
  }

  /* ----- Accueil : question du jour + recherche ----- */
  function lessonIndex(){
    const out = [];
    for(const lv of LEVELS) if(lv.ready && lv.program) for(const f of lv.filieres){
      const all = coursesOf(lv, f);
      for(const s of ['physique','chimie']) for(const d of all[s]) for(const c of d.items)
        out.push({key:`${lv.id}/${f.id}/${c.id}`, lid:lv.id, fid:f.id, c, lv, f, where:`${lv.title} ${f.tag} · Leçon ${c.num}`});
    }
    return out;
  }
  function questionDuJour(){
    if(typeof QCM === 'undefined') return '';
    const keys = Object.keys(QCM).filter(k => QCM[k] && QCM[k].length).sort();
    if(!keys.length) return '';
    const now = new Date(), day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
    const key = keys[day % keys.length], bank = QCM[key], q = bank[(day*7 + 3) % bank.length];
    const L = lessonIndex().find(x => x.key === key);
    return `<section class="qdj fade" data-key="${esc(key)}" data-n="${bank.indexOf(q)}">
      <div class="qdj-h"><span>❓ Question du jour</span>${L ? `<a href="#/l/${L.lid}/${L.fid}/c/${L.c.id}">${esc(L.c.title)} · ${esc(L.lv.title)} ${L.f.tag}</a>` : ''}</div>
      <div class="qz-q">${q.q}</div>
      <div class="qz-c">${q.c.map((t, j) => `<button class="qz-opt" data-i="${j}"><span class="l">${'ABC'[j]}</span><span>${t}</span></button>`).join('')}</div>
      <div class="qdj-fb"></div></section>`;
  }
  function mountHome(){
    const s = app.querySelector('.qdj');
    if(s){
      const q = QCM[s.dataset.key][+s.dataset.n];
      s.querySelectorAll('.qz-opt').forEach(b => b.onclick = () => {
        const a = +b.dataset.i, ok = a === q.r;
        s.querySelectorAll('.qz-opt').forEach((o, j) => { o.disabled = true; o.classList.toggle('good', j === q.r); o.classList.toggle('bad', j === a && !ok); });
        s.querySelector('.qdj-fb').innerHTML = `<div class="qz-exp">${ok ? '✓ Bravo ! ' : '✗ Pas tout à fait. '}${q.e || ''}</div><div class="qdj-s">Une nouvelle question demain.</div>`;
      });
    }
    const inp = app.querySelector('#search'), res = app.querySelector('#searchRes');
    if(!inp) return;
    const norm = t => String(t).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    let idx = null;
    inp.oninput = () => {
      const q = norm(inp.value.trim());
      if(q.length < 2){ res.innerHTML = ''; return; }
      if(!idx){
        idx = [];
        for(const L of lessonIndex()){
          const base = `#/l/${L.lid}/${L.fid}/c/${L.c.id}`;
          idx.push({t:L.c.title, w:L.where, go:base, txt:norm(L.c.title + ' ' + L.where), filled:isFilled(L.lid, L.fid, L.c.id)});
          for(const m of MT(L.key) || []) idx.push({t:'Fiche méthode : ' + m.titre.replace(/\{\{([^|]*)\|([^}]*)\}\}/g, '$1/$2'), w:L.where + ' · ' + L.c.title, go:`${base}/x/methodes/${m.id}`, txt:norm(m.titre + ' ' + m.quand + ' ' + L.c.title)});
          for(const t of toolsOf(L.key)) if(t.id !== 'methodes') idx.push({t:t.title + ' – ' + L.c.title, w:L.where, go:`${base}/x/${t.id}`, txt:norm(t.title + ' ' + L.c.title + ' ' + L.where)});
        }
      }
      const words = q.split(/\s+/), hits = idx.filter(x => words.every(w => x.txt.includes(w))).slice(0, 25);
      res.innerHTML = hits.length ? hits.map(x => `<button class="sr" data-go="${x.go}"><b>${esc(x.t)}</b><span>${esc(x.w)}${x.filled ? ' · <i>complète</i>' : ''}</span></button>`).join('')
        : '<div class="sr-none">Aucun résultat.</div>';
    };
  }

  /* ----- Pages ----- */
  function pageHome(){
    setCrumbs([['Accueil','#/']]);
    app.innerHTML = `
      <section class="hero fade">
        <h1>Bienvenue sur PhysiKa</h1>
        <p>Cours, résumés, séries corrigées et contrôles de physique-chimie.</p>
        <div class="chips"><span class="chip">Cours</span><span class="chip">Résumés</span><span class="chip">Séries + corrections</span><span class="chip">Contrôles</span></div>
        <div class="hero-art">${ART.atome}</div>
      </section>
      <div class="search fade"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
        <input id="search" type="search" placeholder="Rechercher une leçon, une méthode…" autocomplete="off"></div>
      <div id="searchRes" class="search-res"></div>
      ${questionDuJour()}
      <h2 class="sec"><span class="dot"></span>Choisis ton niveau</h2>
      <div class="grid fade">
        ${LEVELS.map(l => `
          <button class="card level-card ${l.cls} ${l.ready?'':'disabled'}" data-go="${l.ready?'#/l/'+l.id:''}">
            ${l.ready?'':'<span class="badge">Bientôt</span>'}
            <div class="t">${esc(l.title)}</div><div class="s">${esc(l.sub)}</div>
            <div class="lv-art">${ART[l.art]}</div>
          </button>`).join('')}
      </div>`;
    mountHome();
  }

  function pageLevel(lid){
    const lv = level(lid); if(!lv || !lv.ready) return go('#/');
    setCrumbs([['Accueil','#/'],[lv.title,'']]);
    app.innerHTML = `
      <h2 class="sec"><span class="dot"></span>${esc(lv.title)} – Choisis ta filière</h2>
      <div class="grid fade">
        ${lv.filieres.map(f => {
          const all = coursesOf(lv,f);
          const nP = all.physique.reduce((a,d)=>a+d.items.length,0), nC = all.chimie.reduce((a,d)=>a+d.items.length,0);
          return `<button class="card fil-card ${f.id}" data-go="#/l/${lid}/${f.id}">
            <div class="tag">${f.tag}</div><div class="t">${esc(f.title)}</div>
            <div class="s">${nP} leçons de physique · ${nC} leçons de chimie</div></button>`;
        }).join('')}
      </div>`;
  }

  function pageFiliere(lid, fid){
    const lv = level(lid), fil = lv && lv.filieres.find(f => f.id === fid);
    if(!fil) return go('#/');
    const sv = store.get('subj');
    const nat = (typeof NATIONAUX !== 'undefined' && NATIONAUX[`${lid}/${fid}`]) || [];
    const hasTh = !!((typeof NATIONAUX_LECONS !== 'undefined' && NATIONAUX_LECONS[`${lid}/${fid}`]) || []).length;
    const subj = sv === 'chimie' ? 'chimie' : sv === 'controles' ? 'controles' : (sv === 'nationaux' && nat.length) ? 'nationaux' : (sv === 'lecons' && hasTh) ? 'lecons' : 'physique';
    const all = coursesOf(lv, fil);
    setCrumbs([['Accueil','#/'],[lv.title,`#/l/${lid}`],[fil.tag,'']]);
    app.innerHTML = `
      <h2 class="sec"><span class="dot"></span>${esc(fil.title)}</h2>
      <div class="seg">
        <button data-subj="physique" class="${subj==='physique'?'on':''}">Physique</button>
        <button data-subj="chimie" class="chi ${subj==='chimie'?'on':''}">Chimie</button>
        <button data-subj="controles" class="ctl ctr ${subj==='controles'?'on':''}">Contrôles</button>
        ${nat.length ? `<button data-subj="nationaux" class="ctl nat ${subj==='nationaux'?'on':''}">Nationaux</button>` : ''}
      </div>
      ${hasTh ? `<div class="seg-wide"><button data-subj="lecons" class="${subj==='lecons'?'on':''}">Nationaux par leçon · 2008 → 2026</button></div>` : ''}
      <div class="fade">
        ${subj==='lecons' ? themesHtml(lid,fid) : subj==='nationaux' ? `<div class="domain">Examens nationaux du baccalauréat, année par année</div><div class="grid">${nat.map((x,i) => `<button class="card course-card ctl filled natc" data-go="#/l/${lid}/${fid}/n/${i+1}"><span class="num">${String(x.annee).slice(2)}</span><div style="flex:1"><div class="t">Examen national ${x.annee}</div><div class="s">${esc(x.session)}</div></div>${arrow}</button>`).join('')}</div>` : subj==='controles' ? SEMESTRES.map(sm => `<div class="domain">${esc(sm.title)}</div>
          <div class="grid">${sm.controls.map(n => { const k = ctlKey(lid, fid, sm.id, n), c = (CONTROLES[k]||[]).length;
            return `<button class="card course-card ctl ${c?'filled':''}" data-go="#/l/${lid}/${fid}/k/s${sm.id}c${n}">
              <span class="num">${n}</span>
              <div style="flex:1"><div class="t">Contrôle n°${n}</div><div class="s">${c ? c+' modèle'+(c>1?'s':'') : 'Bientôt'}</div></div>${arrow}
            </button>`; }).join('')}</div>`).join('') : all[subj].map(d => `<div class="domain">${esc(d.domain)}</div>
          <div class="grid">${d.items.map(c => `
            <button class="card course-card ${subj==='chimie'?'chi':''} ${isFilled(lid, fid, c.id)?'done':''}" data-go="#/l/${lid}/${fid}/c/${c.id}">
              <span class="num">${c.num}</span>
              <div style="flex:1"><div class="t">${esc(c.title)}</div></div>${arrow}
            </button>`).join('')}</div>`).join('')}
      </div>`;
    app.querySelectorAll('[data-subj]').forEach(b => b.onclick = () => { store.set('subj', b.dataset.subj); pageFiliere(lid, fid); });
  }

  function themesHtml(lid, fid){
    const th = (typeof NATIONAUX_LECONS !== 'undefined' && NATIONAUX_LECONS[`${lid}/${fid}`]) || [];
    if(!th.length) return '';
    const doms = [...new Set(th.map(x => x.domaine))];
    return `<div class="domain">Par leçon · extraits de tous les nationaux 2008 → 2026</div>` + doms.map(dm => `<div class="s" style="margin:6px 2px 2px;font-weight:600">${esc(dm)}</div><div class="grid">${th.map((x,i) => x.domaine===dm ? `<button class="card course-card ctl filled natc parl" data-go="#/l/${lid}/${fid}/t/${i+1}${x.enonces ? '/e' : ''}"><span class="num">PDF</span><div style="flex:1"><div class="t">${esc(x.titre)}</div><div class="s">${x.enonces ? 'Énoncés &amp; Corrigé' : 'Corrigé'} · 2008 → 2026</div></div>${arrow}</button>` : '').join('')}</div>`).join('');
  }

  function pageLecon(lid, fid, idx, ens, ver){
    const lv = level(lid), fil = lv && lv.filieres.find(f => f.id === fid), it = fil && ((typeof NATIONAUX_LECONS !== 'undefined' && NATIONAUX_LECONS[`${lid}/${fid}`]) || [])[idx-1];
    if(!it) return go('#/');
    store.set('subj', 'lecons');
    setCrumbs([['Accueil','#/'],[lv.title,`#/l/${lid}`],[fil.tag,`#/l/${lid}/${fid}`],[it.titre,'']]);
    const top = [['Accueil','#/'],[lv.title,`#/l/${lid}`],[fil.tag,`#/l/${lid}/${fid}`]], menu = `#/l/${lid}/${fid}/t/${idx}/e`;
    if(ens && it.enonces && !ver){
      const choix = (it.enonces2
        ? [[menu+'/v1','v1','V1','Version 1','Énoncés · présentation classique'],[menu+'/v2','v2','V2','Version 2','Énoncés · nouveau design en couleurs']]
        : [[menu+'/v1','v1','É','Énoncés','Sujets nationaux']])
        .concat([[`#/l/${lid}/${fid}/t/${idx}`,'cor','C','Correction','Corrigés détaillés']]);
      app.innerHTML = `<article class="doc fade"><h1>${esc(it.titre)}</h1>
        <div class="doc-sub">Nationaux ${esc(lv.title)} ${fil.tag} · 2008 → 2026</div>
        <div class="grid">${choix.map(([go,k,n,t,d]) => `<button class="card course-card ctl filled natc pick-${k}" data-go="${go}"><span class="num">${n}</span><div style="flex:1"><div class="t">${t}</div><div class="s">${d}</div></div>${arrow}</button>`).join('')}</div></article>`;
      return;
    }
    const v2 = ens && ver === 'v2' && it.enonces2;
    const nom = !ens ? 'Correction' : it.enonces2 ? (v2 ? 'Version 2' : 'Version 1') : 'Énoncés';
    if(it.enonces) setCrumbs(top.concat([[it.titre, menu],[nom,'']]));
    app.innerHTML = `<article class="doc fade"><h1>${esc(it.titre)}</h1>
      <div class="doc-sub">Nationaux ${esc(lv.title)} ${fil.tag} · ${ens && it.enonces ? 'énoncés' : 'corrigés'} 2008 → 2026${ens && it.enonces2 ? (v2 ? '' : ' · version 1') : ''}</div>${renderBody(v2 ? it.enonces2 : ens && it.enonces ? it.enonces : it.pdf)}</article>`;
  }

  function pageNational(lid, fid, idx, part){
    const lv = level(lid), fil = lv && lv.filieres.find(f => f.id === fid), it = fil && ((typeof NATIONAUX !== 'undefined' && NATIONAUX[`${lid}/${fid}`]) || [])[idx-1];
    if(!it) return go('#/');
    store.set('subj', 'nationaux');
    const base = `#/l/${lid}/${fid}/n/${idx}`, name = `Examen national ${it.annee} – ${it.session}`;
    setCrumbs([['Accueil','#/'],[lv.title,`#/l/${lid}`],[fil.tag,`#/l/${lid}/${fid}`],[`${it.annee} · ${it.session}`, part ? base : '']].concat(part ? [[part==='correction'?'Correction':'Sujet','']] : []));
    if(!part){
      app.innerHTML = `<div class="course-head fade"><div class="ico ctl-ico" style="background:#0b1d3a">${SEC_ICON.controles}</div>
        <div><div class="meta">Nationaux · ${esc(lv.title)} ${fil.tag}</div><h1>${esc(name)}</h1></div></div>
        <div class="item fade"><div class="row"><div class="name">${it.annee} – ${esc(it.session)}</div>
          <button class="btn" data-go="${base}/enonce">Sujet</button>
          <button class="btn green" data-go="${base}/correction" ${it.correction?'':'disabled'}>Correction</button></div></div>`;
      return;
    }
    app.innerHTML = `<article class="doc fade"><h1>${part==='correction'?'Correction – ':''}${esc(name)}</h1>
      <div class="doc-sub">${esc(lv.title)} ${fil.tag}</div>${renderBody(it[part])}
      <div class="row" style="display:flex;gap:8px;margin-top:18px;flex-wrap:wrap">
        ${part==='enonce' && it.correction ? `<button class="btn green" data-go="${base}/correction">Voir la correction</button>` : ''}
        ${part==='correction' ? `<button class="btn alt" data-go="${base}/enonce">Revoir le sujet</button>` : ''}
      </div></article>`;
  }

  function ctlKey(lid, fid, s, n){ return `${lid}/${fid}/s${s}c${n}`; }
  function parseCtl(kid){ const m = /^s(\d)c(\d)$/.exec(kid || ''); return m && {s:+m[1], n:+m[2]}; }

  function pageControle(lid, fid, kid){
    const lv = level(lid), fil = lv && lv.filieres.find(f => f.id === fid), k = parseCtl(kid);
    if(!fil || !k) return go('#/');
    const list = CONTROLES[ctlKey(lid, fid, k.s, k.n)] || [], base = `#/l/${lid}/${fid}/k/${kid}`;
    store.set('subj', 'controles');
    setCrumbs([['Accueil','#/'],[lv.title,`#/l/${lid}`],[fil.tag,`#/l/${lid}/${fid}`],[`Semestre ${k.s} · Contrôle ${k.n}`,'']]);
    app.innerHTML = `<div class="course-head fade"><div class="ico ctl-ico" style="background:#0b1d3a">${SEC_ICON.controles}</div>
      <div><div class="meta">Contrôles · Semestre ${k.s} · ${esc(lv.title)} ${fil.tag}</div><h1>Contrôle n°${k.n}</h1></div></div>` +
      (list.length ? list.map((it,i) => `
        <div class="item fade"><div class="row">
          <div class="name">Modèle n°${i+1}${it.titre?` – ${esc(it.titre)}`:''}</div>
          <button class="btn" data-go="${base}/${i+1}/enonce">Énoncé</button>
          <button class="btn green" data-go="${base}/${i+1}/correction" ${it.correction?'':'disabled'}>Correction</button>
        </div></div>`).join('') : emptyState());
  }

  function pageControleItem(lid, fid, kid, idx, part){
    const lv = level(lid), fil = lv && lv.filieres.find(f => f.id === fid), k = parseCtl(kid);
    const it = fil && k && (CONTROLES[ctlKey(lid, fid, k.s, k.n)] || [])[idx-1];
    if(!it) return go('#/');
    const base = `#/l/${lid}/${fid}/k/${kid}`, name = `Contrôle n°${k.n} – Modèle n°${idx}`;
    setCrumbs([['Accueil','#/'],[fil.tag,`#/l/${lid}/${fid}`],[`S${k.s} · Contrôle ${k.n}`,base],[part==='correction'?'Correction':'Énoncé','']]);
    app.innerHTML = `<article class="doc fade">
      <h1>${part==='correction'?'Correction – ':''}${esc(name)}</h1>
      <div class="doc-sub">Semestre ${k.s} · ${esc(lv.title)} ${fil.tag} · Prof. Kamal Boukentar</div>
      ${renderBody(it[part])}
      <div class="row" style="display:flex;gap:8px;margin-top:18px;flex-wrap:wrap">
        ${part==='enonce' && it.correction ? `<button class="btn green" data-go="${base}/${idx}/correction">Voir la correction</button>` : ''}
        ${part==='correction' ? `<button class="btn alt" data-go="${base}/${idx}/enonce">Revoir l'énoncé</button>` : ''}
      </div></article>`;
  }

  function courseHead(lv, fil, c){
    return `<div class="course-head fade"><div class="ico">${ART[c.art] || ART.atome}</div>
      <div><div class="meta">${c.subject==='chimie'?'Chimie':'Physique'} · Leçon ${c.num} · ${esc(lv.title)} ${fil.tag}</div>
      <h1>${esc(c.title)}</h1></div></div>`;
  }

  function pageCourse(lid, fid, cid){
    const lv = level(lid), fil = lv && lv.filieres.find(f => f.id === fid), c = fil && findCourse(lv, fil, cid);
    if(!c) return go('#/');
    const content = contentOf(lid, fid, cid), tools = toolsOf(`${lid}/${fid}/${cid}`);
    setCrumbs([['Accueil','#/'],[lv.title,`#/l/${lid}`],[fil.tag,`#/l/${lid}/${fid}`],[`Leçon ${c.num}`,'']]);
    app.innerHTML = courseHead(lv, fil, c) + `
      <div class="grid fade">
        ${SECTIONS.filter(s => !content.court || countOf(content, s)).map(s => { const n = countOf(content, s);
          const badge = s.kind==='qcm' ? (n ? `${n} questions` : 'Bientôt') : s.kind==='series' ? (n ? `${n} disponible${n>1?'s':''}` : 'Bientôt') : (n > 1 ? `${n} versions` : n ? 'Disponible' : 'Bientôt');
          return `<button class="card sec-card" data-go="#/l/${lid}/${fid}/c/${cid}/s/${s.id}">
            <span class="badge">${badge}</span>
            <div class="ico" style="background:${s.color}">${SEC_ICON[s.id]}</div>
            <div><div class="t">${esc(s.title)}</div><div class="s">${esc(s.sub)}</div></div></button>`; }).join('')}
      </div>` + (tools.length ? `<h2 class="sec"><span class="dot" style="background:#0ea5e9"></span>Comprendre et réviser</h2>
      <div class="grid fade">${tools.map(t => `<button class="card sec-card tool-card" data-go="#/l/${lid}/${fid}/c/${cid}/x/${t.id}">
            <span class="badge new">Nouveau</span>
            <div class="ico" style="background:${t.color}">${t.ico}</div>
            <div><div class="t">${esc(t.title)}</div><div class="s">${esc(t.subOf ? t.subOf(`${lid}/${fid}/${cid}`) : t.sub)}</div></div></button>`).join('')}</div>` : '');
  }

  function pageSection(lid, fid, cid, sid){
    const lv = level(lid), fil = lv && lv.filieres.find(f => f.id === fid), c = fil && findCourse(lv, fil, cid);
    const sec = SECTIONS.find(s => s.id === sid);
    if(!c || !sec) return go('#/');
    const content = contentOf(lid, fid, cid), base = `#/l/${lid}/${fid}/c/${cid}`;
    setCrumbs([['Accueil','#/'],[lv.title,`#/l/${lid}`],[fil.tag,`#/l/${lid}/${fid}`],[`Leçon ${c.num}`,base],[sec.title,'']]);
    if(sec.kind === 'qcm'){
      const qs = content.qcm;
      app.innerHTML = courseHead(lv, fil, c) + (qs && qs.length ? '<div id="qcm"></div>' : emptyState());
      if(qs && qs.length) startQcm(app.querySelector('#qcm'), qs, `best:${lid}/${fid}/${cid}`);
      return;
    }
    if(sec.kind === 'doc' && !Array.isArray(content[sid])){
      const v = content[sid];
      app.innerHTML = v ? `<article class="doc fade"><h1>${esc(sec.title)} – ${esc(c.title)}</h1>
        <div class="doc-sub">${esc(lv.title)} ${fil.tag} · Prof. Kamal Boukentar</div>${renderBody(v)}</article>`
        : courseHead(lv, fil, c) + emptyState();
      return;
    }
    const list = content[sid] || [];
    app.innerHTML = courseHead(lv, fil, c) +
      `<h2 class="sec"><span class="dot" style="background:${sec.color}"></span>${esc(sec.title)}</h2>` +
      (list.length ? list.map((it,i) => `
        <div class="item fade"><div class="row">
          <div class="name">${esc(sec.label)} ${sec.kind==='doc'?'':'n°'}${i+1}${it.titre?` – ${esc(it.titre)}`:''}</div>
          <button class="btn" data-go="${base}/s/${sid}/${i+1}/enonce">${sec.kind==='doc'?'Lire':'Énoncé'}</button>
          ${sec.kind==='doc'?'':`<button class="btn green" data-go="${base}/s/${sid}/${i+1}/correction" ${it.correction?'':'disabled'}>Correction</button>`}
        </div></div>`).join('') : emptyState());
  }

  function pageItem(lid, fid, cid, sid, idx, part){
    const lv = level(lid), fil = lv && lv.filieres.find(f => f.id === fid), c = fil && findCourse(lv, fil, cid);
    const sec = SECTIONS.find(s => s.id === sid);
    const it = c && sec && (contentOf(lid, fid, cid)[sid] || [])[idx-1];
    if(!it) return go('#/');
    const base = `#/l/${lid}/${fid}/c/${cid}`;
    const name = sec.kind === 'doc' ? `${sec.label} ${idx}` : `${sec.label} n°${idx}`;
    setCrumbs([['Accueil','#/'],[fil.tag,`#/l/${lid}/${fid}`],[`Leçon ${c.num}`,base],[sec.title,`${base}/s/${sid}`],
      [part==='correction'?'Correction':(sec.kind==='doc'?name:'Énoncé'),'']]);
    app.innerHTML = `<article class="doc fade">
      <h1>${part==='correction'?'Correction – ':''}${esc(name)}</h1>
      <div class="doc-sub">${esc(c.title)} · ${esc(lv.title)} ${fil.tag} · Prof. Kamal Boukentar</div>
      ${renderBody(it[part])}
      <div class="row" style="display:flex;gap:8px;margin-top:18px;flex-wrap:wrap">
        ${part==='enonce' && it.correction ? `<button class="btn green" data-go="${base}/s/${sid}/${idx}/correction">Voir la correction</button>` : ''}
        ${part==='correction' ? `<button class="btn alt" data-go="${base}/s/${sid}/${idx}/enonce">Revoir l'énoncé</button>` : ''}
      </div>${part==='enonce' && sec.kind==='series' ? seriesHelp(lid, fid, cid, sid, idx) : ''}</article>`;
    if(part==='enonce' && sec.kind==='series') mountHelp(lid, fid, cid, sid, idx);
  }

  /* ----- Routeur ----- */
  function route(){ render(); mountPdf(); }
  function render(){
    const p = (location.hash.replace(/^#\/?/,'') || '').split('/').filter(Boolean);
    backBtn.hidden = p.length === 0;
    window.scrollTo(0,0);
    stopExam();
    if(p[0] !== 'l') return pageHome();
    if(p[3] === 't') return pageLecon(p[1], p[2], +p[4], p[5] === 'e', p[6]);
    if(p[3] === 'n') return pageNational(p[1], p[2], +p[4], p[5] === 'correction' ? 'correction' : p[5] ? 'enonce' : '');
    if(p[3] === 'k'){
      if(p[6]) return pageControleItem(p[1], p[2], p[4], +p[5], p[6] === 'correction' ? 'correction' : 'enonce');
      return pageControle(p[1], p[2], p[4]);
    }
    const [, lid, fid, , cid, , sid, idx, part] = p;
    if(p[5] === 'x'){
      if(sid === 'methodes' && idx){ pageTool(lid, fid, cid, 'methodes'); return methodes(app.querySelector('#tool'), MT(`${lid}/${fid}/${cid}`), idx); }
      return pageTool(lid, fid, cid, sid);
    }
    if(part) return pageItem(lid, fid, cid, sid, +idx, part === 'correction' ? 'correction' : 'enonce');
    if(sid)  return pageSection(lid, fid, cid, sid);
    if(cid)  return pageCourse(lid, fid, cid);
    if(fid)  return pageFiliere(lid, fid);
    return pageLevel(lid);
  }
  app.addEventListener('click', e => {
    const b = e.target.closest('[data-go]');
    if(b && b.dataset.go && !b.disabled) go(b.dataset.go);
  });
  window.addEventListener('hashchange', route);
  route();

  /* ----- Hors ligne (PWA) ----- */
  if('serviceWorker' in navigator && location.protocol.startsWith('http')){
    navigator.serviceWorker.register('sw.js').catch(()=>{});
    /* Mise à jour automatique du contenu (PDF) quand une connexion existe */
    let bar; const show = t => { if(!bar){ bar = document.createElement('div'); bar.style.cssText = 'position:fixed;left:50%;bottom:14px;transform:translateX(-50%);background:#0b1d3a;color:#fff;font:600 13px Inter,sans-serif;padding:8px 14px;border-radius:20px;z-index:99999;box-shadow:0 4px 14px rgba(0,0,0,.3);max-width:90vw;text-align:center'; document.body.appendChild(bar); } bar.textContent = t; bar.style.display = 'block'; };
    navigator.serviceWorker.addEventListener('message', ev => {
      const m = ev.data || {}; if(m.type !== 'sync') return;
      if(m.state === 'run') show(`Mise à jour du contenu… ${m.done}/${m.total}`);
      else if(m.state === 'done'){ show('Contenu à jour ✓'); setTimeout(() => bar && (bar.style.display = 'none'), 2500); }
      else if(bar) bar.style.display = 'none';
    });
    /* Nouvelle version de l'APK disponible (rare : seulement si le code natif change) */
    try{
      const N = window.PhysiKaNative;
      if(N && N.version && navigator.onLine) fetch('version.json', {cache:'no-store'}).then(r => r.json()).then(v => {
        const a = String(N.version()).split('.').map(Number), b = String(v.apk || '0').split('.').map(Number);
        const newer = b[0] > a[0] || (b[0] === a[0] && (b[1]||0) > (a[1]||0));
        if(newer){ const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:12px;right:12px;top:12px;background:#0b1d3a;color:#fff;font:600 14px Inter,sans-serif;padding:12px 14px;border-radius:12px;z-index:99999;box-shadow:0 4px 14px rgba(0,0,0,.35)'; d.innerHTML = `Une nouvelle version de l\u2019application est disponible. <a style="color:#7dd3fc" href="${v.apkUrl}" target="_blank">Télécharger</a> <span id="pkx" style="float:right;cursor:pointer">✕</span>`; document.body.appendChild(d); d.querySelector('#pkx').onclick = () => d.remove(); }
      }).catch(()=>{});
    }catch(e){}
    navigator.serviceWorker.ready.then(reg => { if(navigator.onLine && reg.active) reg.active.postMessage({type:'sync'}); }).catch(()=>{});
    window.addEventListener('online', () => navigator.serviceWorker.ready.then(reg => reg.active && reg.active.postMessage({type:'sync'})).catch(()=>{}));
  }
})();
