/* =========================================================
   PhysiKa – données de l'application
   Pour ajouter du contenu : remplir CONTENT (voir en bas).
   ========================================================= */

/* ---------- Illustrations (SVG) ---------- */
const ART = {
  rotation:`<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="20" fill="none" stroke="#1f5eff" stroke-width="3"/><circle cx="32" cy="32" r="3" fill="#1f5eff"/><line x1="32" y1="32" x2="46" y2="18" stroke="#ff8a3d" stroke-width="3"/><circle cx="46" cy="18" r="4" fill="#ff8a3d"/><path d="M50 40a20 20 0 0 1-12 10" fill="none" stroke="#00b3a4" stroke-width="3" stroke-linecap="round"/><path d="M36 47l3 3-4 2" fill="none" stroke="#00b3a4" stroke-width="3" stroke-linecap="round"/></svg>`,
  travail:`<svg viewBox="0 0 64 64"><rect x="10" y="30" width="20" height="16" rx="3" fill="#1f5eff"/><line x1="6" y1="48" x2="58" y2="48" stroke="#5b6b82" stroke-width="3"/><path d="M30 38h22" stroke="#ff8a3d" stroke-width="3.5" stroke-linecap="round"/><path d="M46 32l7 6-7 6" fill="none" stroke="#ff8a3d" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><text x="40" y="26" font-size="11" font-weight="700" fill="#ff8a3d" font-family="serif">F</text></svg>`,
  cinetique:`<svg viewBox="0 0 64 64"><path d="M8 44h36l6-10h6v10" fill="none" stroke="#1f5eff" stroke-width="3" stroke-linejoin="round"/><circle cx="18" cy="46" r="5" fill="#0b1d3a"/><circle cx="46" cy="46" r="5" fill="#0b1d3a"/><path d="M4 30h14M8 22h12M6 38h8" stroke="#00b3a4" stroke-width="3" stroke-linecap="round"/></svg>`,
  potentielle:`<svg viewBox="0 0 64 64"><path d="M6 52h52" stroke="#5b6b82" stroke-width="3"/><path d="M10 52V16" stroke="#5b6b82" stroke-width="2" stroke-dasharray="3 3"/><circle cx="22" cy="16" r="6" fill="#ff8a3d"/><path d="M22 24v20" stroke="#1f5eff" stroke-width="3"/><path d="M17 39l5 6 5-6" fill="none" stroke="#1f5eff" stroke-width="3" stroke-linejoin="round"/><text x="34" y="30" font-size="12" font-weight="700" fill="#00b3a4" font-family="serif">Ep</text></svg>`,
  thermique:`<svg viewBox="0 0 64 64"><rect x="27" y="8" width="10" height="36" rx="5" fill="none" stroke="#5b6b82" stroke-width="3"/><circle cx="32" cy="48" r="9" fill="#e5484d"/><rect x="30" y="22" width="4" height="24" fill="#e5484d"/><path d="M46 20q4 4 0 8t0 8M52 18q4 4 0 8t0 8" fill="none" stroke="#ff8a3d" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  electrostatique:`<svg viewBox="0 0 64 64"><circle cx="18" cy="32" r="9" fill="#e5484d"/><path d="M14 32h8M18 28v8" stroke="#fff" stroke-width="2.5"/><circle cx="46" cy="32" r="9" fill="#1f5eff"/><path d="M42 32h8" stroke="#fff" stroke-width="2.5"/><path d="M27 32h10M27 24q5-6 10 0M27 40q5 6 10 0" fill="none" stroke="#5b6b82" stroke-width="2"/></svg>`,
  circuit:`<svg viewBox="0 0 64 64"><rect x="10" y="14" width="44" height="36" rx="4" fill="none" stroke="#1f5eff" stroke-width="3"/><rect x="24" y="8" width="16" height="12" fill="#fff" stroke="#0b1d3a" stroke-width="2.5"/><path d="M26 50v-8M32 50v-12" stroke="#0b1d3a" stroke-width="3"/><circle cx="54" cy="32" r="7" fill="#ffd23f" stroke="#0b1d3a" stroke-width="2.5"/></svg>`,
  aimant:`<svg viewBox="0 0 64 64"><path d="M14 10v22a18 18 0 0 0 36 0V10H38v22a6 6 0 0 1-12 0V10z" fill="#e5484d"/><rect x="14" y="10" width="12" height="9" fill="#d9dee7"/><rect x="38" y="10" width="12" height="9" fill="#d9dee7"/><text x="16" y="17" font-size="7" font-weight="700" fill="#0b1d3a">N</text><text x="41" y="17" font-size="7" font-weight="700" fill="#0b1d3a">S</text></svg>`,
  solenoide:`<svg viewBox="0 0 64 64"><path d="M10 32h6" stroke="#ff8a3d" stroke-width="3"/><g fill="none" stroke="#1f5eff" stroke-width="3"><ellipse cx="20" cy="32" rx="4" ry="12"/><ellipse cx="28" cy="32" rx="4" ry="12"/><ellipse cx="36" cy="32" rx="4" ry="12"/><ellipse cx="44" cy="32" rx="4" ry="12"/></g><path d="M48 32h8" stroke="#ff8a3d" stroke-width="3"/><path d="M18 52h28M40 48l6 4-6 4" fill="none" stroke="#00b3a4" stroke-width="2.5" stroke-linecap="round"/></svg>`,
  laplace:`<svg viewBox="0 0 64 64"><path d="M8 20h48M8 44h48" stroke="#5b6b82" stroke-width="3"/><rect x="28" y="16" width="6" height="32" fill="#ff8a3d"/><g fill="#1f5eff"><circle cx="16" cy="32" r="2"/><circle cx="46" cy="32" r="2"/><circle cx="16" cy="12" r="0"/></g><path d="M36 32h16M46 27l6 5-6 5" fill="none" stroke="#e5484d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  oeil:`<svg viewBox="0 0 64 64"><path d="M6 32q26-24 52 0-26 24-52 0z" fill="none" stroke="#1f5eff" stroke-width="3"/><circle cx="32" cy="32" r="9" fill="#00b3a4"/><circle cx="32" cy="32" r="4" fill="#0b1d3a"/><circle cx="35" cy="29" r="1.6" fill="#fff"/></svg>`,
  miroir:`<svg viewBox="0 0 64 64"><rect x="30" y="8" width="5" height="48" fill="#9fb4d6"/><path d="M30 8v48" stroke="#5b6b82" stroke-width="2"/><path d="M8 14l22 18-22 18" fill="none" stroke="#ffb02e" stroke-width="3" stroke-linejoin="round"/><path d="M30 32H8" stroke="#5b6b82" stroke-width="1.5" stroke-dasharray="3 3"/></svg>`,
  lentille:`<svg viewBox="0 0 64 64"><path d="M32 8q10 24 0 48q-10-24 0-48z" fill="#bfe3ff" stroke="#1f5eff" stroke-width="2.5"/><path d="M4 22h28l24 14M4 42h28l24-6" fill="none" stroke="#ffb02e" stroke-width="2.5"/><path d="M4 32h56" stroke="#5b6b82" stroke-width="1.5" stroke-dasharray="3 3"/></svg>`,
  mesure:`<svg viewBox="0 0 64 64"><rect x="10" y="40" width="44" height="12" rx="3" fill="#1f5eff"/><rect x="18" y="44" width="16" height="5" rx="1" fill="#bfe3ff"/><path d="M24 40V28h16v12" fill="none" stroke="#5b6b82" stroke-width="3"/><path d="M20 28h24" stroke="#5b6b82" stroke-width="3"/><circle cx="32" cy="20" r="6" fill="#00b3a4"/></svg>`,
  gaz:`<svg viewBox="0 0 64 64"><rect x="20" y="16" width="24" height="40" rx="10" fill="#00b3a4"/><rect x="27" y="8" width="10" height="10" fill="#5b6b82"/><g fill="#fff"><circle cx="28" cy="32" r="2.5"/><circle cx="36" cy="38" r="2.5"/><circle cx="30" cy="46" r="2.5"/><circle cx="37" cy="27" r="2.5"/></g></svg>`,
  solution:`<svg viewBox="0 0 64 64"><path d="M24 8h16M27 8v16L12 52a4 4 0 0 0 4 6h32a4 4 0 0 0 4-6L37 24V8" fill="none" stroke="#5b6b82" stroke-width="3" stroke-linejoin="round"/><path d="M17 44h30l5 8a4 4 0 0 1-4 6H16a4 4 0 0 1-4-6z" fill="#00b3a4" opacity=".8"/><text x="22" y="54" font-size="8" font-weight="700" fill="#fff">Na⁺ Cl⁻</text></svg>`,
  suivi:`<svg viewBox="0 0 64 64"><path d="M8 54V8M8 54h50" stroke="#5b6b82" stroke-width="2.5"/><path d="M8 54q10-34 26-38t24-2" fill="none" stroke="#1f5eff" stroke-width="3"/><path d="M8 14h50" stroke="#ff8a3d" stroke-width="2" stroke-dasharray="4 3"/><text x="40" y="44" font-size="11" font-weight="700" fill="#0b1d3a" font-family="serif">x(t)</text></svg>`,
  conductimetrie:`<svg viewBox="0 0 64 64"><path d="M14 30v20a4 4 0 0 0 4 4h28a4 4 0 0 0 4-4V30" fill="none" stroke="#5b6b82" stroke-width="3"/><path d="M15 40h34v10a4 4 0 0 1-4 4H19a4 4 0 0 1-4-4z" fill="#bfe3ff"/><rect x="26" y="10" width="4" height="36" fill="#0b1d3a"/><rect x="34" y="10" width="4" height="36" fill="#0b1d3a"/><path d="M28 10V6h8v4" fill="none" stroke="#ff8a3d" stroke-width="2.5"/></svg>`,
  acide:`<svg viewBox="0 0 64 64"><rect x="10" y="18" width="12" height="36" rx="3" fill="#e5484d"/><rect x="26" y="18" width="12" height="36" rx="3" fill="#ffb02e"/><rect x="42" y="18" width="12" height="36" rx="3" fill="#1f5eff"/><text x="12" y="13" font-size="9" font-weight="700" fill="#e5484d">H⁺</text><text x="40" y="13" font-size="8" font-weight="700" fill="#1f5eff">HO⁻</text></svg>`,
  redox:`<svg viewBox="0 0 64 64"><circle cx="18" cy="32" r="11" fill="#ff8a3d"/><circle cx="46" cy="32" r="11" fill="#1f5eff"/><text x="12" y="36" font-size="10" font-weight="800" fill="#fff">Ox</text><text x="39" y="36" font-size="10" font-weight="800" fill="#fff">Red</text><path d="M24 18q8-8 16 0M37 15l3 3-4 2" fill="none" stroke="#00b3a4" stroke-width="2.5" stroke-linecap="round"/><text x="28" y="12" font-size="8" fill="#00b3a4" font-weight="700">e⁻</text></svg>`,
  dosage:`<svg viewBox="0 0 64 64"><rect x="28" y="4" width="8" height="32" fill="#bfe3ff" stroke="#5b6b82" stroke-width="2"/><path d="M30 36l2 6 2-6" fill="#5b6b82"/><circle cx="32" cy="46" r="1.8" fill="#1f5eff"/><path d="M18 46h28l-4 14H22z" fill="#f107a3" opacity=".7" stroke="#5b6b82" stroke-width="2"/></svg>`,
  organique:`<svg viewBox="0 0 64 64"><g stroke="#5b6b82" stroke-width="2.5"><line x1="16" y1="32" x2="32" y2="22"/><line x1="32" y1="22" x2="48" y2="32"/><line x1="48" y1="32" x2="48" y2="50"/><line x1="16" y1="32" x2="16" y2="50"/></g><circle cx="16" cy="32" r="6" fill="#0b1d3a"/><circle cx="32" cy="22" r="6" fill="#0b1d3a"/><circle cx="48" cy="32" r="6" fill="#0b1d3a"/><circle cx="48" cy="52" r="5" fill="#e5484d"/><circle cx="16" cy="52" r="4" fill="#d9dee7"/><circle cx="32" cy="10" r="4" fill="#d9dee7"/></svg>`,
  squelette:`<svg viewBox="0 0 64 64"><path d="M6 40l10-14 12 14 12-14 12 14 8-10" fill="none" stroke="#1f5eff" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M28 40v14" stroke="#00b3a4" stroke-width="3.5" stroke-linecap="round"/></svg>`,
  groupes:`<svg viewBox="0 0 64 64"><path d="M8 40l12-12 12 12" fill="none" stroke="#5b6b82" stroke-width="3" stroke-linejoin="round"/><path d="M32 40h8" stroke="#5b6b82" stroke-width="3"/><circle cx="46" cy="40" r="8" fill="#e5484d"/><text x="42" y="44" font-size="10" font-weight="800" fill="#fff">O</text><circle cx="56" cy="30" r="5" fill="#d9dee7"/></svg>`,
  onde:`<svg viewBox="0 0 64 64"><path d="M4 32q7-18 14 0t14 0t14 0t14 0" fill="none" stroke="#1f5eff" stroke-width="4" stroke-linecap="round"/><circle cx="18" cy="32" r="3" fill="#ff8a3d"/></svg>`,
  noyau:`<svg viewBox="0 0 64 64"><circle cx="27" cy="28" r="9" fill="#e5484d"/><circle cx="37" cy="28" r="9" fill="#1f5eff"/><circle cx="32" cy="37" r="9" fill="#e5484d"/><path d="M46 46l10 10M50 40l8 2M40 50l2 8" stroke="#ff8a3d" stroke-width="3" stroke-linecap="round"/></svg>`,
  pendule:`<svg viewBox="0 0 64 64"><path d="M14 8h36" stroke="#0b1d3a" stroke-width="4"/><path d="M32 8l12 34" stroke="#5b6b82" stroke-width="2.5"/><circle cx="44" cy="44" r="8" fill="#1f5eff"/><path d="M20 46q12 10 24 4" fill="none" stroke="#ff8a3d" stroke-width="2.5" stroke-dasharray="4 3"/></svg>`,
  planete:`<svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="11" fill="#1f5eff"/><ellipse cx="32" cy="32" rx="26" ry="10" fill="none" stroke="#5b6b82" stroke-width="2"/><circle cx="56" cy="30" r="4" fill="#ff8a3d"/></svg>`,
  pile:`<svg viewBox="0 0 64 64"><rect x="14" y="18" width="36" height="34" rx="5" fill="#00a37a"/><rect x="26" y="10" width="12" height="8" rx="2" fill="#0b1d3a"/><path d="M34 24l-8 14h8l-4 10" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/></svg>`,
  atome:`<svg viewBox="0 0 64 64"><g fill="none" stroke="#5b8cff" stroke-width="2.5"><ellipse cx="32" cy="32" rx="26" ry="10"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(60 32 32)"/><ellipse cx="32" cy="32" rx="26" ry="10" transform="rotate(-60 32 32)"/></g><circle cx="32" cy="32" r="5" fill="#ff8a3d"/></svg>`,
  livre:`<svg viewBox="0 0 64 64"><path d="M8 14q12-4 24 2v38q-12-6-24-2z" fill="#bfe3ff" stroke="#1f5eff" stroke-width="2.5"/><path d="M56 14q-12-4-24 2v38q12-6 24-2z" fill="#d6f5f1" stroke="#00b3a4" stroke-width="2.5"/></svg>`
};

/* Icônes des rubriques d'un cours */
const SEC_ICON = {
  cours:`<svg viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h6M8 11h6"/></svg>`,
  resume:`<svg viewBox="0 0 24 24"><path d="M9 4h6M9 4a2 2 0 0 0-2 2v0H5v15h14V6h-2a2 2 0 0 0-2-2"/><path d="M9 12l2 2 4-4"/></svg>`,
  qcm:`<svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7.5 12l3 3 6-6"/></svg>`,
  application:`<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>`,
  travail:`<svg viewBox="0 0 24 24"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></svg>`,
  entrainement:`<svg viewBox="0 0 24 24"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M6 3h12v7a6 6 0 0 1-12 0z"/><path d="M12 16v4M8 21h8"/></svg>`,
  controles:`<svg viewBox="0 0 24 24"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>`
};

/* Rubriques de chaque cours (ordre d'affichage) */
const SECTIONS = [
  {id:'cours',        title:'Cours',                 sub:'Le cours complet et détaillé',            color:'#1f5eff', kind:'doc', label:'Cours'},
  {id:'resume',       title:'Résumé',                sub:"L'essentiel à retenir",                    color:'#00a37a', kind:'doc', label:'Résumé'},
  {id:'qcm',          title:'QCM – Jeu',             sub:'Des questions pour tester tes acquis',      color:'#e0a100', kind:'qcm', label:'QCM'},
  {id:'application',  title:"Séries d'application",  sub:'Exercices directs + corrections',          color:'#ff8a3d', kind:'series', label:"Série d'application"},
  {id:'travail',      title:'Séries de travail',     sub:'Exercices de travail + corrections',       color:'#7b2ff7', kind:'series', label:'Série de travail'},
  {id:'entrainement', title:"Séries d'entraînement", sub:'Niveau approfondi + corrections',          color:'#e5484d', kind:'series', label:"Série d'entraînement"}
];

/* ---------- Programme ---------- */
// sm:true  => leçon propre à la filière Sciences Mathématiques
const PROGRAM_1BAC = {
  physique:[
    {domain:'Mécanique : travail et énergie', items:[
      {id:'rotation',     title:"Rotation d'un solide autour d'un axe fixe", art:'rotation'},
      {id:'travail',      title:"Travail et puissance d'une force", art:'travail'},
      {id:'ec',           title:'Travail et énergie cinétique', art:'cinetique'},
      {id:'epp',          title:'Travail et énergie potentielle de pesanteur – Énergie mécanique', art:'potentielle'},
      {id:'einterne',     title:'Travail et énergie interne', art:'thermique', sm:true},
      {id:'ethermique',   title:'Énergie thermique – Transfert thermique', art:'thermique', sm:true}
    ]},
    {domain:'Électricité', items:[
      {id:'champelec',    title:'Champ électrostatique', art:'electrostatique', sm:true},
      {id:'epelec',       title:"Énergie potentielle d'une charge électrique dans un champ électrostatique uniforme", art:'electrostatique', sm:true},
      {id:'transfert',    title:"Transfert d'énergie dans un circuit électrique", art:'circuit'},
      {id:'comportement', title:"Comportement global d'un circuit électrique", art:'circuit'}
    ]},
    {domain:'Magnétisme', items:[
      {id:'champmag',     title:'Champ magnétique', art:'aimant'},
      {id:'champcourant', title:'Champ magnétique créé par un courant électrique', art:'solenoide'},
      {id:'laplace',      title:'Forces électromagnétiques – Loi de Laplace', art:'laplace'}
    ]},
    {domain:'Optique', items:[
      {id:'visibilite',   title:"Conditions de visibilité d'un objet", art:'oeil'},
      {id:'miroir',       title:'Images formées par un miroir plan', art:'miroir'},
      {id:'lentille',     title:'Images formées par une lentille mince convergente', art:'lentille'}
    ]}
  ],
  chimie:[
    {domain:'Mesure en chimie', items:[
      {id:'importance',   title:'Importance de la mesure en chimie', art:'mesure'},
      {id:'grandeurs',    title:'Grandeurs physiques liées aux quantités de matière', art:'gaz'},
      {id:'solutions',    title:'Concentration et solutions électrolytiques', art:'solution'},
      {id:'suivi',        title:"Suivi d'une transformation chimique", art:'suivi'},
      {id:'conductimetrie',title:'Mesure des quantités de matière en solution par conductimétrie', art:'conductimetrie'},
      {id:'acidobase',    title:'Réactions acido-basiques', art:'acide'},
      {id:'redox',        title:"Réactions d'oxydo-réduction", art:'redox'},
      {id:'dosage',       title:'Dosages directs', art:'dosage'}
    ]},
    {domain:'Chimie organique', items:[
      {id:'expansion',    title:'Expansion de la chimie organique', art:'organique'},
      {id:'squelette',    title:'Les molécules organiques et les squelettes carbonés', art:'squelette'},
      {id:'modification', title:'Modification du squelette carboné', art:'squelette'},
      {id:'groupes',      title:'Groupes caractéristiques – Réactivité', art:'groupes'}
    ]}
  ]
};

// sm:true  => leçon propre à la filière Sciences Mathématiques (2ème Bac)
const PROGRAM_2BAC = {
  physique:[
    {domain:'Ondes', items:[
      {id:'ondes-meca',   title:'Ondes mécaniques progressives', art:'onde'},
      {id:'ondes-perio',  title:'Ondes mécaniques progressives périodiques', art:'onde'},
      {id:'onde-lum',     title:"Propagation d'une onde lumineuse", art:'lentille'}
    ]},
    {domain:'Transformations nucléaires', items:[
      {id:'radioactivite',title:'Décroissance radioactive', art:'noyau'},
      {id:'noyaux',       title:'Noyaux, masse et énergie', art:'noyau'}
    ]},
    {domain:'Électricité', items:[
      {id:'rc',           title:'Dipôle RC', art:'circuit'},
      {id:'rl',           title:'Dipôle RL', art:'solenoide'},
      {id:'rlc',          title:"Oscillations libres d'un circuit RLC série", art:'circuit'},
      {id:'rlc-force',    title:'Circuit RLC série en régime sinusoïdal forcé', art:'circuit', sm:true},
      {id:'modulation',   title:"Ondes électromagnétiques – Modulation d'amplitude", art:'onde'}
    ]},
    {domain:'Mécanique', items:[
      {id:'newton',       title:'Lois de Newton', art:'cinetique'},
      {id:'chute',        title:"Chute verticale d'un solide", art:'potentielle'},
      {id:'plan',         title:'Mouvements plans', art:'travail'},
      {id:'champ-magn',   title:"Mouvement d'une particule chargée dans un champ magnétique uniforme", art:'aimant', sm:true},
      {id:'satellites',   title:'Satellites et planètes', art:'planete'},
      {id:'rotation',     title:"Mouvement de rotation d'un solide autour d'un axe fixe", art:'rotation'},
      {id:'oscillants',   title:'Systèmes mécaniques oscillants', art:'pendule'},
      {id:'energie-osc',  title:'Aspects énergétiques des oscillations mécaniques', art:'pendule'},
      {id:'atome-newton', title:"L'atome et la mécanique de Newton", art:'atome', sm:true}
    ]}
  ],
  chimie:[
    {domain:"Transformations lentes et rapides d'un système chimique", items:[
      {id:'lentes',       title:'Transformations lentes et transformations rapides', art:'suivi'},
      {id:'suivi-temp',   title:"Suivi temporel d'une transformation chimique – Vitesse de réaction", art:'suivi'}
    ]},
    {domain:"Transformations non totales d'un système chimique", items:[
      {id:'deux-sens',    title:"Transformations chimiques s'effectuant dans les deux sens", art:'solution'},
      {id:'equilibre',    title:"État d'équilibre d'un système chimique", art:'conductimetrie'},
      {id:'acidobase',    title:'Transformations liées aux réactions acido-basiques en solution aqueuse', art:'acide'},
      {id:'dosage',       title:'Dosage acido-basique', art:'dosage'}
    ]},
    {domain:"Sens d'évolution d'un système chimique", items:[
      {id:'evolution',    title:"Évolution spontanée d'un système chimique", art:'redox'},
      {id:'piles',        title:"Transformations spontanées dans les piles et production d'énergie", art:'pile'},
      {id:'forcees',      title:'Transformations forcées – Électrolyse', art:'pile'}
    ]},
    {domain:"Méthodes de contrôle de l'évolution des systèmes chimiques", items:[
      {id:'esterification',title:"Réactions d'estérification et d'hydrolyse", art:'organique'},
      {id:'controle',     title:"Contrôle de l'évolution d'un système chimique", art:'groupes'}
    ]}
  ]
};

const LEVELS = [
  {id:'tc',   title:'Tronc Commun',  sub:'Bientôt disponible', cls:'lv-0', art:'atome', ready:false},
  {id:'1bac', title:'1ère Bac',      sub:'Sciences Expérimentales · Sciences Mathématiques', cls:'lv-1', art:'atome', ready:true,
   filieres:[
     {id:'se', tag:'SE', title:'1ère Bac Sciences Expérimentales', sub:'Toutes les leçons de l\'année', sm:false},
     {id:'sm', tag:'SM', title:'1ère Bac Sciences Mathématiques',  sub:'Toutes les leçons de l\'année', sm:true}
   ], program:PROGRAM_1BAC},
  {id:'2bac', title:'2ème Bac',      sub:'Sciences Physiques (PC) · Sciences Mathématiques', cls:'lv-2', art:'atome', ready:true,
   filieres:[
     {id:'pc', tag:'PC', title:'2ème Bac Sciences Physiques (PC)', sub:'Toutes les leçons de l\'année', sm:false},
     {id:'sm', tag:'SM', title:'2ème Bac Sciences Mathématiques', sub:'Toutes les leçons de l\'année', sm:true}
   ], program:PROGRAM_2BAC}
];

/* ---------- Contrôles (rubrique à part, au niveau de la filière) ----------
   Clé : "niveau/filiere/s{semestre}c{numéro}"  ex. '1bac/sm/s1c1'
   Valeur : [ { enonce:'docs/...pdf', correction:'docs/...pdf' }, ... ]  (Modèle n°1, n°2, ...)
   Tant qu'il n'y a pas de modèle, la carte affiche « Bientôt ». */
const SEMESTRES = [
  {id:1, title:'Semestre 1', controls:[1,2,3]},
  {id:2, title:'Semestre 2', controls:[1,2,3]}
];
const CONTROLES = {
 '1bac/se/s1c1': [
  {titre:'Le clou en fer (masse, atomes, volume) · la bouteille de butane · le manège : θ(t), vitesses, distances · les aiguilles d’une horloge', enonce:'docs/1bac/se/controles/s1c1-m1.pdf', correction:'docs/1bac/se/controles/s1c1-m1-corr.pdf'},
  {titre:'L’alcool du flacon (densité, volume, molécules) · trois ballons de fête (He, air, CO₂) · le vélo : pédalier, chaîne, pignon et roue (un seul problème)', enonce:'docs/1bac/se/controles/s1c1-m2.pdf', correction:'docs/1bac/se/controles/s1c1-m2-corr.pdf'},
  {titre:'Le comprimé d’aspirine · l’airbag (gaz parfait) · la platine vinyle : lecture de θ(t) · la Terre et ses satellites', enonce:'docs/1bac/se/controles/s1c1-m3.pdf', correction:'docs/1bac/se/controles/s1c1-m3-corr.pdf'},
  {titre:'Le sucre du thé (molécules, concentration) · la loi de Boyle-Mariotte : P = f(1/V) · le ventilateur filmé image par image · le treuil d’un puits', enonce:'docs/1bac/se/controles/s1c1-m4.pdf', correction:'docs/1bac/se/controles/s1c1-m4-corr.pdf'},
  {titre:'Reconnaître un métal (masse volumique, atomes) · la bouteille d’oxygène médical · le radar d’un port : θ(t) et dates de détection · les engrenages d’un robot', enonce:'docs/1bac/se/controles/s1c1-m5.pdf', correction:'docs/1bac/se/controles/s1c1-m5-corr.pdf'},
  {titre:'La bouteille d’eau (molécules, vapeur) · identifier un gaz (volume molaire, densité) · le lave-linge : lavage, essorage, courroie (un seul problème)', enonce:'docs/1bac/se/controles/s1c1-m6.pdf', correction:'docs/1bac/se/controles/s1c1-m6-corr.pdf'}
 ],
 '1bac/se/s1c2': [
  {titre:'Sérum physiologique · chlorure de fer(III) et mélange · caisse tirée sur trois pistes · treuil et moteur', enonce:'docs/1bac/se/controles/s1c2-m1.pdf', correction:'docs/1bac/se/controles/s1c2-m1-corr.pdf'},
  {titre:'Déboucheur à la soude (densité, dilution) · sulfate d’aluminium · au port : grue, tambour et camion en côte (un seul parcours)', enonce:'docs/1bac/se/controles/s1c2-m2.pdf', correction:'docs/1bac/se/controles/s1c2-m2-corr.pdf'},
  {titre:'Sachet de réhydratation · échelle de teintes (Cu²⁺) · luge : lecture de W = f(d) · la noria (couple et puissance)', enonce:'docs/1bac/se/controles/s1c2-m3.pdf', correction:'docs/1bac/se/controles/s1c2-m3-corr.pdf'},
  {titre:'Engrais (deux nitrates) · chlorure d’hydrogène : polarité et dissolution d’un gaz · le déménagement : chariot, monte-meuble, poulie (un seul parcours)', enonce:'docs/1bac/se/controles/s1c2-m4.pdf', correction:'docs/1bac/se/controles/s1c2-m4-corr.pdf'},
  {titre:'Concentrations des ions en fonction de C (graphe) · acide sulfurique de batterie · train à grande vitesse : f = f(v) · vélo d’appartement : P = f(ω)', enonce:'docs/1bac/se/controles/s1c2-m5.pdf', correction:'docs/1bac/se/controles/s1c2-m5-corr.pdf'},
  {titre:'Eau de mer pour aquarium (trois sels) · sulfate de fer hydraté : l’antimousse · du barrage au château d’eau : turbine, vanne, manivelle, pompe (un seul parcours)', enonce:'docs/1bac/se/controles/s1c2-m6.pdf', correction:'docs/1bac/se/controles/s1c2-m6-corr.pdf'}
 ],
 '1bac/se/s1c3': [
  {titre:'Combustion du butane · précipité de Cu(OH)₂ (graphe) · parcours à cinq pistes · volant et patin de frein', enonce:'docs/1bac/se/controles/s1c3-m1.pdf', correction:'docs/1bac/se/controles/s1c3-m1-corr.pdf'},
  {titre:'Moteur-fusée (gaz parfait) · magnésium et pression · station de ski : téléski, pistes, tremplin et réception', enonce:'docs/1bac/se/controles/s1c3-m2.pdf', correction:'docs/1bac/se/controles/s1c3-m2-corr.pdf'},
  {titre:'Phosphate de calcium (ions) · eau oxygénée et volume de O₂ · chariot : lecture de Ec = f(d) · le puits', enonce:'docs/1bac/se/controles/s1c3-m3.pdf', correction:'docs/1bac/se/controles/s1c3-m3-corr.pdf'},
  {titre:'Fer et dioxygène (pression) · zinc et acide : deux courbes · lanceur tournant, bosse et chute (un seul parcours)', enonce:'docs/1bac/se/controles/s1c3-m4.pdf', correction:'docs/1bac/se/controles/s1c3-m4-corr.pdf'},
  {titre:'Chlorure d’aluminium (bilan de masse) · suivi de la formation du diiode · freinage : v² = f(d) · plan incliné et poulie', enonce:'docs/1bac/se/controles/s1c3-m5.pdf', correction:'docs/1bac/se/controles/s1c3-m5-corr.pdf'},
  {titre:'Éthylotest (ions dichromate) · pureté d’une craie par pesée · bobsleigh : poussée, descente, virage, freinage et treuil', enonce:'docs/1bac/se/controles/s1c3-m6.pdf', correction:'docs/1bac/se/controles/s1c3-m6-corr.pdf'}
 ],
 '1bac/sm/s1c1': [
  {titre:'Ballon-sonde (gaz parfait, altitude) · vraie et fausse pièce (alliage, densité) · deux patineurs sur deux cercles : θ(t) et rencontres · traîneau : quel angle choisir ?', enonce:'docs/1bac/sm/controles/s1c1-m1.pdf', correction:'docs/1bac/sm/controles/s1c1-m1-corr.pdf'},
  {titre:'Loi de Boyle-Mariotte et volume du tuyau : 1/P = f(V) · la vapeur d’éther dans un flacon · le télésiège : poulie, engrenages, travail et puissance (un seul problème)', enonce:'docs/1bac/sm/controles/s1c1-m2.pdf', correction:'docs/1bac/sm/controles/s1c1-m2-corr.pdf'},
  {titre:'Plongée : autonomie d’une bouteille d’air · identifier un alcane par pesées · disque tournant et stroboscope · ascenseur à contrepoids', enonce:'docs/1bac/sm/controles/s1c1-m3.pdf', correction:'docs/1bac/sm/controles/s1c1-m3-corr.pdf'},
  {titre:'La montgolfière (gaz parfait, masse volumique) · mesurer la constante d’Avogadro avec une goutte d’huile · l’éolienne : rotation des pales, multiplicateur, puissance (un seul problème)', enonce:'docs/1bac/sm/controles/s1c1-m4.pdf', correction:'docs/1bac/sm/controles/s1c1-m4-corr.pdf'},
  {titre:'Le zéro absolu : P = f(θ) pour deux gaz · pression et fuite d’un pneu · deux poulies et une courroie : θ(t) et puissance · la balançoire : travail d’une force variable', enonce:'docs/1bac/sm/controles/s1c1-m5.pdf', correction:'docs/1bac/sm/controles/s1c1-m5-corr.pdf'},
  {titre:'Deux gaz et un piston mobile · la neige carbonique (sublimation, pression, danger) · la grande roue : équations horaires, altitude, travail du poids et couple moteur (un seul problème)', enonce:'docs/1bac/sm/controles/s1c1-m6.pdf', correction:'docs/1bac/sm/controles/s1c1-m6-corr.pdf'}
 ],
 '1bac/sm/s1c2': [
  {titre:'Sel de Glauber (hydrate, mélange) · gaz à l’eau dans l’eudiomètre · rampe circulaire rugueuse et aller-retour · poulie à deux gorges', enonce:'docs/1bac/sm/controles/s1c2-m1.pdf', correction:'docs/1bac/sm/controles/s1c2-m1-corr.pdf'},
  {titre:'Acide chlorhydrique commercial (densité, dilution, mélange) · procédé Claus : pression et avancement · chaîne de tri : tapis, tambour, toboggan et butée (un seul parcours)', enonce:'docs/1bac/sm/controles/s1c2-m2.pdf', correction:'docs/1bac/sm/controles/s1c2-m2-corr.pdf'},
  {titre:'Eau minérale (ion manquant, dureté) · ions fer(II) et permanganate : n(Fe³⁺) = f(V₂) · mesurer g sur un banc incliné (graphe) · monte-charge en trois phases', enonce:'docs/1bac/sm/controles/s1c2-m3.pdf', correction:'docs/1bac/sm/controles/s1c2-m3-corr.pdf'},
  {titre:'Sel de déneigement (mélange de deux chlorures) · cuivre et acide nitrique : trois réactifs · une étape à vélo électrique : puissance, côte, descente et freinage (un seul parcours)', enonce:'docs/1bac/sm/controles/s1c2-m4.pdf', correction:'docs/1bac/sm/controles/s1c2-m4-corr.pdf'},
  {titre:'Dilution progressive : 1/[Cu²⁺] = f(V) · la lampe à carbure (deux réactions liées) · demi-cylindre : v² = f(cos θ) · barrière automatique à contrepoids', enonce:'docs/1bac/sm/controles/s1c2-m5.pdf', correction:'docs/1bac/sm/controles/s1c2-m5-corr.pdf'},
  {titre:'L’alun de potassium (hydrate, mélange équivalent) · ammoniac et chlorure d’hydrogène : deux ballons reliés · parc aquatique : pompe, toboggan, freinage, saut et bassin (un seul parcours)', enonce:'docs/1bac/sm/controles/s1c2-m6.pdf', correction:'docs/1bac/sm/controles/s1c2-m6-corr.pdf'}
 ],
 '1bac/sm/s1c3': [
  {titre:'Ampoule de KCl (étalonnage) · aluminium et acide · parcours à cinq pistes · poulie et deux charges', enonce:'docs/1bac/sm/controles/s1c3-m1.pdf', correction:'docs/1bac/sm/controles/s1c3-m1-corr.pdf'},
  {titre:'Cellule à immersion variable · mélanges acide-soude à volume constant · treuil, boucle et va-et-vient (un seul parcours)', enonce:'docs/1bac/sm/controles/s1c3-m2.pdf', correction:'docs/1bac/sm/controles/s1c3-m2-corr.pdf'},
  {titre:'Additivité et hydrate de CaCl₂ · coquillage et σ(t) · parcours avec dôme · treuil et caisse', enonce:'docs/1bac/sm/controles/s1c3-m3.pdf', correction:'docs/1bac/sm/controles/s1c3-m3-corr.pdf'},
  {titre:'Sel d\'Epsom (I = f(U), hydrate) · précipitation de Mg(OH)₂ · machine infernale : pendule, pistes, vol et plateau tournant', enonce:'docs/1bac/sm/controles/s1c3-m4.pdf', correction:'docs/1bac/sm/controles/s1c3-m4-corr.pdf'},
  {titre:'Identifier un sel d\'alcalin (deux droites) · méthanoate d\'éthyle et soude · énergies le long d\'un parcours (graphe) · tige en rotation', enonce:'docs/1bac/sm/controles/s1c3-m5.pdf', correction:'docs/1bac/sm/controles/s1c3-m5-corr.pdf'},
  {titre:'Sel de régime (mélange NaCl–KCl) · acier et acide, σ = f(V(H₂)) · montagnes russes : treuil, bosse, freinage et volant', enonce:'docs/1bac/sm/controles/s1c3-m6.pdf', correction:'docs/1bac/sm/controles/s1c3-m6-corr.pdf'}
 ],
 '2bac/sm/s1c1': [
  {titre:'Hydrolyse et conductimétrie · Deux cordes en série · Laser dans l\'éthanol', enonce:'docs/2bac/sm/controles/s1c1-m1.pdf', correction:'docs/2bac/sm/controles/s1c1-m1-corr.pdf'},
  {titre:'Saponification d\'ordre 2 · Contrôle d\'une poutre · Lame de verre', enonce:'docs/2bac/sm/controles/s1c1-m2.pdf', correction:'docs/2bac/sm/controles/s1c1-m2-corr.pdf'},
  {titre:'Peroxodisulfate et iodure · Corde et ultrasons · Profil d\'intensité', enonce:'docs/2bac/sm/controles/s1c1-m3.pdf', correction:'docs/2bac/sm/controles/s1c1-m3-corr.pdf'},
  {titre:'Magnésium et acide · Gaz inconnu · Barreau transparent', enonce:'docs/2bac/sm/controles/s1c1-m4.pdf', correction:'docs/2bac/sm/controles/s1c1-m4-corr.pdf'},
  {titre:'Dibrome et acide · Sous la mer · Deux lasers et un verre', enonce:'docs/2bac/sm/controles/s1c1-m5.pdf', correction:'docs/2bac/sm/controles/s1c1-m5-corr.pdf'},
  {titre:'Ruban de magnésium · Son et vent · Prisme', enonce:'docs/2bac/sm/controles/s1c1-m6.pdf', correction:'docs/2bac/sm/controles/s1c1-m6-corr.pdf'}
 ],
 '2bac/sm/s1c2': [
  {titre:'Acide méthanoïque (conductimétrie, dilution) · I-131 · courbe d\'Aston et fission', enonce:'docs/2bac/sm/controles/s1c2-m1.pdf', correction:'docs/2bac/sm/controles/s1c2-m1-corr.pdf'},
  {titre:'Ag⁺/Fe²⁺ (Qr, évolution) · datation C-14 (ln(a₀/a)) · fusion D–T', enonce:'docs/2bac/sm/controles/s1c2-m2.pdf', correction:'docs/2bac/sm/controles/s1c2-m2-corr.pdf'},
  {titre:'Ammoniaque (τ(C), ion commun) · radon 222 (ln a) · générateur au plutonium 238', enonce:'docs/2bac/sm/controles/s1c2-m3.pdf', correction:'docs/2bac/sm/controles/s1c2-m3-corr.pdf'},
  {titre:'HF + F⁻ (ajout d\'un produit) · Co-60 et Cs-137 · diagramme énergétique Li + p', enonce:'docs/2bac/sm/controles/s1c2-m4.pdf', correction:'docs/2bac/sm/controles/s1c2-m4-corr.pdf'},
  {titre:'Deux couples acide-base · datation U–Pb · Soleil (fusion p–p)', enonce:'docs/2bac/sm/controles/s1c2-m5.pdf', correction:'docs/2bac/sm/controles/s1c2-m5-corr.pdf'},
  {titre:'Qr(x) et K · sodium 24 (volume sanguin) · centrale nucléaire U-235', enonce:'docs/2bac/sm/controles/s1c2-m6.pdf', correction:'docs/2bac/sm/controles/s1c2-m6-corr.pdf'}
 ],
 '2bac/sm/s1c3': [
  {titre:'Acide éthanoïque (diagramme de distribution) · parallèle RC · u_b RL', enonce:'docs/2bac/sm/controles/s1c3-m1.pdf', correction:'docs/2bac/sm/controles/s1c3-m1-corr.pdf'},
  {titre:'Ammoniac & acide chloroéthanoïque · séries/parallèle RC · rupture RL', enonce:'docs/2bac/sm/controles/s1c3-m2.pdf', correction:'docs/2bac/sm/controles/s1c3-m2-corr.pdf'},
  {titre:'Deux acides carboxyliques · décharge RC du/dt · ln(I_p − i) RL', enonce:'docs/2bac/sm/controles/s1c3-m3.pdf', correction:'docs/2bac/sm/controles/s1c3-m3-corr.pdf'},
  {titre:'Acide benzoïque & vitamine C · ln u_C RC · oscilloscope RL', enonce:'docs/2bac/sm/controles/s1c3-m4.pdf', correction:'docs/2bac/sm/controles/s1c3-m4-corr.pdf'},
  {titre:'Linéarisation 1/τ · partage de charge RC · RL à deux résistances (u_AB)', enonce:'docs/2bac/sm/controles/s1c3-m5.pdf', correction:'docs/2bac/sm/controles/s1c3-m5-corr.pdf'},
  {titre:'pH(−log C) & méthylamine · puissance RC · énergie RL', enonce:'docs/2bac/sm/controles/s1c3-m6.pdf', correction:'docs/2bac/sm/controles/s1c3-m6-corr.pdf'},
  {titre:'Deux couples (discriminant Δ) · lben · RC préchargé · RL en série', enonce:'docs/2bac/sm/controles/s1c3-m7.pdf', correction:'docs/2bac/sm/controles/s1c3-m7-corr.pdf'},
  {titre:'Loi d\'Ostwald · ammoniaque ménagère · RC courant · RL plan de phase', enonce:'docs/2bac/sm/controles/s1c3-m8.pdf', correction:'docs/2bac/sm/controles/s1c3-m8-corr.pdf'}
 ],
 '2bac/pc/s1c1': [
  {titre:'Fer et acide · Onde sur une corde · Laser et verre', enonce:'docs/2bac/pc/controles/s1c1-m1.pdf', correction:'docs/2bac/pc/controles/s1c1-m1-corr.pdf'},
  {titre:'Saponification · Couches du sous-sol · Diamètre d\'un fil', enonce:'docs/2bac/pc/controles/s1c1-m2.pdf', correction:'docs/2bac/pc/controles/s1c1-m2-corr.pdf'},
  {titre:'Levure chimique · Séisme et ultrasons · Verre flint', enonce:'docs/2bac/pc/controles/s1c1-m3.pdf', correction:'docs/2bac/pc/controles/s1c1-m3-corr.pdf'},
  {titre:'Éthanol et dichromate · Digue d\'un port · Fibre optique', enonce:'docs/2bac/pc/controles/s1c1-m4.pdf', correction:'docs/2bac/pc/controles/s1c1-m4-corr.pdf'},
  {titre:'Eau de Javel · Tir de carrière · Deux lasers', enonce:'docs/2bac/pc/controles/s1c1-m5.pdf', correction:'docs/2bac/pc/controles/s1c1-m5-corr.pdf'},
  {titre:'Facteurs cinétiques · Niveau d\'une cuve · Cuve à ondes', enonce:'docs/2bac/pc/controles/s1c1-m6.pdf', correction:'docs/2bac/pc/controles/s1c1-m6-corr.pdf'}
 ],
 '2bac/pc/s1c2': [
  {titre:'Acide méthanoïque (dilution, Qr) · iode 131 : ln(a₀/a) · fission de l\'uranium 235', enonce:'docs/2bac/pc/controles/s1c2-m1.pdf', correction:'docs/2bac/pc/controles/s1c2-m1-corr.pdf'},
  {titre:'Acide éthanoïque (conductimétrie) · carbone 14 : a(t) · fusion D–T', enonce:'docs/2bac/pc/controles/s1c2-m2.pdf', correction:'docs/2bac/pc/controles/s1c2-m2-corr.pdf'},
  {titre:'Fe³⁺/Ag (Qr(t)) · cobalt 60 : ln N · triple alpha (diagramme)', enonce:'docs/2bac/pc/controles/s1c2-m3.pdf', correction:'docs/2bac/pc/controles/s1c2-m3-corr.pdf'},
  {titre:'Isomérisation du butane (n(t)) · polonium 210 : N(t) · énergie de la désintégration α', enonce:'docs/2bac/pc/controles/s1c2-m4.pdf', correction:'docs/2bac/pc/controles/s1c2-m4-corr.pdf'},
  {titre:'Dissociation de N₂O₄ · datation U–Pb · courbe d\'Aston et fusion D–D', enonce:'docs/2bac/pc/controles/s1c2-m5.pdf', correction:'docs/2bac/pc/controles/s1c2-m5-corr.pdf'},
  {titre:'Acide propanoïque (pH = f(pC)) · radon 222 : a = f(N) · fluor 18 (β⁺, annihilation)', enonce:'docs/2bac/pc/controles/s1c2-m6.pdf', correction:'docs/2bac/pc/controles/s1c2-m6-corr.pdf'},
 ],
 '2bac/pc/s1c3': [
  {titre:'Vinaigre · charge RC · échelon RL', enonce:'docs/2bac/pc/controles/s1c3-m1.pdf', correction:'docs/2bac/pc/controles/s1c3-m1-corr.pdf'},
  {titre:'Ammoniac · décharge RC · rupture RL', enonce:'docs/2bac/pc/controles/s1c3-m2.pdf', correction:'docs/2bac/pc/controles/s1c3-m2-corr.pdf'},
  {titre:'Acide méthanoïque (conductimétrie) · courant RC · RL en créneaux', enonce:'docs/2bac/pc/controles/s1c3-m3.pdf', correction:'docs/2bac/pc/controles/s1c3-m3-corr.pdf'},
  {titre:'Acide lactique · du/dt RC · deux lampes RL', enonce:'docs/2bac/pc/controles/s1c3-m4.pdf', correction:'docs/2bac/pc/controles/s1c3-m4-corr.pdf'},
  {titre:'Acide propanoïque · RC : u_R · RL : di/dt', enonce:'docs/2bac/pc/controles/s1c3-m5.pdf', correction:'docs/2bac/pc/controles/s1c3-m5-corr.pdf'},
  {titre:'Éthylamine · RC charge-décharge · RL deux bobines', enonce:'docs/2bac/pc/controles/s1c3-m6.pdf', correction:'docs/2bac/pc/controles/s1c3-m6-corr.pdf'},
  {titre:'Deux couples (pH = ½(pK_A1+pK_A2)) · décharge RC (u_R) · RL : quatre tensions', enonce:'docs/2bac/pc/controles/s1c3-m7.pdf', correction:'docs/2bac/pc/controles/s1c3-m7-corr.pdf'},
  {titre:'Aspirine (prédominance, dosage) · RC : ln(E−u_C) · RL : u_b', enonce:'docs/2bac/pc/controles/s1c3-m8.pdf', correction:'docs/2bac/pc/controles/s1c3-m8-corr.pdf'}
 ]
};

/* ---------- Contenu ----------
   Clé : "niveau/filiere/coursId"
   - cours / resume : { html:'...' }
   - application / travail / entrainement / controles :
        [ { enonce:'html ou lien pdf', correction:'html ou lien pdf' }, ... ]
     (numérotation automatique : Série n°1, n°2, ...)
   Un champ peut aussi être { pdf:'docs/fichier.pdf' }.
-------------------------------- */
const RESUME_ROTATION = `
<h3>1. Repérage d'un point du solide</h3>
<p>Un point M du solide, situé à la distance R de l'axe (Δ), décrit un cercle de centre O et de rayon R.</p>
<div class="box">Abscisse angulaire : <span class="f">θ</span> (rad) &nbsp;·&nbsp; Abscisse curviligne : <span class="f">s = R·θ</span> (m)</div>
<h3>2. Vitesse angulaire et vitesse linéaire</h3>
<div class="box">Vitesse angulaire : <span class="f">ω = Δθ / Δt</span> (rad·s⁻¹)<br>Vitesse linéaire d'un point M : <span class="f">v = R·ω</span> (m·s⁻¹)</div>
<p>Tous les points du solide ont la même vitesse angulaire ω ; leur vitesse linéaire augmente avec la distance R à l'axe.</p>
<h3>3. Mouvement de rotation uniforme</h3>
<div class="box key">ω = constante &nbsp;⇒&nbsp; <span class="f">θ(t) = ω·t + θ₀</span><br>
Période : <span class="f">T = 2π / ω</span> (s) &nbsp;·&nbsp; Fréquence : <span class="f">f = 1 / T</span> (Hz)</div>
<ul><li>1 tour = 2π rad ; un tr/min = 2π/60 rad·s⁻¹.</li><li>θ₀ : abscisse angulaire à l'instant t = 0.</li></ul>`;

/* ---------- Nationaux 2ème Bac PC regroupés par leçon (corrigés 2008 → 2026) ---------- */
const NATIONAUX_LECONS = {
 '2bac/pc': [
  {domaine:'Chimie', titre:'Acide-base et dosage', pdf:'docs/2bac/pc/nationaux/pc-theme-chimie-acide-base-dosage-corriges.pdf', enonces:'docs/2bac/pc/nationaux/pc-theme-chimie-acide-base-dosage-enonces.pdf', enonces2:'docs/2bac/pc/nationaux/pc-theme-chimie-acide-base-dosage-enonces-v2.pdf'},
  {domaine:'Chimie', titre:'Suivi temporel d\'une transformation', pdf:'docs/2bac/pc/nationaux/pc-theme-chimie-suivi-temporel-corriges.pdf', enonces:'docs/2bac/pc/nationaux/pc-theme-chimie-suivi-temporel-enonces.pdf', enonces2:'docs/2bac/pc/nationaux/pc-theme-chimie-suivi-temporel-enonces-v2.pdf'},
  {domaine:'Chimie', titre:'Estérification et hydrolyse', pdf:'docs/2bac/pc/nationaux/pc-theme-chimie-esterification-hydrolyse-corriges.pdf', enonces:'docs/2bac/pc/nationaux/pc-theme-chimie-esterification-hydrolyse-enonces.pdf', enonces2:'docs/2bac/pc/nationaux/pc-theme-chimie-esterification-hydrolyse-enonces-v2.pdf'},
  {domaine:'Chimie', titre:'Piles et électrolyse', pdf:'docs/2bac/pc/nationaux/pc-theme-chimie-piles-electrolyse-corriges.pdf', enonces:'docs/2bac/pc/nationaux/pc-theme-chimie-piles-electrolyse-enonces.pdf', enonces2:'docs/2bac/pc/nationaux/pc-theme-chimie-piles-electrolyse-enonces-v2.pdf'},
  {domaine:'Ondes et nucléaire', titre:'Ondes mécaniques et lumineuses', pdf:'docs/2bac/pc/nationaux/pc-theme-physique-ondes-corriges.pdf', enonces:'docs/2bac/pc/nationaux/pc-theme-physique-ondes-enonces.pdf', enonces2:'docs/2bac/pc/nationaux/pc-theme-physique-ondes-enonces-v2.pdf'},
  {domaine:'Ondes et nucléaire', titre:'Transformations nucléaires', pdf:'docs/2bac/pc/nationaux/pc-theme-physique-nucleaire-corriges.pdf', enonces:'docs/2bac/pc/nationaux/pc-theme-physique-nucleaire-enonces.pdf', enonces2:'docs/2bac/pc/nationaux/pc-theme-physique-nucleaire-enonces-v2.pdf'},
  {domaine:'Électricité', titre:'Dipôles RC, RL et circuit RLC', pdf:'docs/2bac/pc/nationaux/pc-theme-electricite-rc-rl-rlc-corriges.pdf', enonces:'docs/2bac/pc/nationaux/pc-theme-electricite-rc-rl-rlc-enonces.pdf', enonces2:'docs/2bac/pc/nationaux/pc-theme-electricite-rc-rl-rlc-enonces-v2.pdf'},
  {domaine:'Électricité', titre:'Modulation d\'amplitude', pdf:'docs/2bac/pc/nationaux/pc-theme-electricite-modulation-amplitude-corriges.pdf', enonces:'docs/2bac/pc/nationaux/pc-theme-electricite-modulation-amplitude-enonces.pdf', enonces2:'docs/2bac/pc/nationaux/pc-theme-electricite-modulation-amplitude-enonces-v2.pdf'},
  {domaine:'Mécanique', titre:'Lois de Newton et applications', pdf:'docs/2bac/pc/nationaux/pc-theme-mecanique-newton-corriges.pdf', enonces:'docs/2bac/pc/nationaux/pc-theme-mecanique-newton-enonces.pdf', enonces2:'docs/2bac/pc/nationaux/pc-theme-mecanique-newton-enonces-v2.pdf'},
  {domaine:'Mécanique', titre:'Satellites et planètes', pdf:'docs/2bac/pc/nationaux/pc-theme-mecanique-satellites-planetes-corriges.pdf', enonces:'docs/2bac/pc/nationaux/pc-theme-mecanique-satellites-planetes-enonces.pdf', enonces2:'docs/2bac/pc/nationaux/pc-theme-mecanique-satellites-planetes-enonces-v2.pdf'},
  {domaine:'Mécanique', titre:'Systèmes mécaniques oscillants', pdf:'docs/2bac/pc/nationaux/pc-theme-mecanique-oscillateurs-corriges.pdf', enonces:'docs/2bac/pc/nationaux/pc-theme-mecanique-oscillateurs-enonces.pdf', enonces2:'docs/2bac/pc/nationaux/pc-theme-mecanique-oscillateurs-enonces-v2.pdf'}
 ],
  '2bac/sm': [
    { domaine: 'Chimie', titre: "Acide-base et dosage", pdf: 'docs/2bac/sm/nationaux/sm-theme-chimie-acide-base-dosage-corriges.pdf', enonces: 'docs/2bac/sm/nationaux/sm-theme-chimie-acide-base-dosage-enonces.pdf', enonces2: 'docs/2bac/sm/nationaux/sm-theme-chimie-acide-base-dosage-enonces-v2.pdf' },
    { domaine: 'Chimie', titre: "Suivi temporel d'une transformation", pdf: 'docs/2bac/sm/nationaux/sm-theme-chimie-suivi-temporel-corriges.pdf', enonces: 'docs/2bac/sm/nationaux/sm-theme-chimie-suivi-temporel-enonces.pdf', enonces2: 'docs/2bac/sm/nationaux/sm-theme-chimie-suivi-temporel-enonces-v2.pdf' },
    { domaine: 'Chimie', titre: "Estérification et hydrolyse", pdf: 'docs/2bac/sm/nationaux/sm-theme-chimie-esterification-hydrolyse-corriges.pdf', enonces: 'docs/2bac/sm/nationaux/sm-theme-chimie-esterification-hydrolyse-enonces.pdf', enonces2: 'docs/2bac/sm/nationaux/sm-theme-chimie-esterification-hydrolyse-enonces-v2.pdf' },
    { domaine: 'Chimie', titre: "Piles et électrolyse", pdf: 'docs/2bac/sm/nationaux/sm-theme-chimie-piles-electrolyse-corriges.pdf', enonces: 'docs/2bac/sm/nationaux/sm-theme-chimie-piles-electrolyse-enonces.pdf', enonces2: 'docs/2bac/sm/nationaux/sm-theme-chimie-piles-electrolyse-enonces-v2.pdf' },
    { domaine: 'Ondes et nucléaire', titre: 'Ondes mécaniques et lumineuses', pdf: 'docs/2bac/sm/nationaux/sm-theme-physique-ondes-corriges.pdf', enonces: 'docs/2bac/sm/nationaux/sm-theme-physique-ondes-enonces.pdf', enonces2: 'docs/2bac/sm/nationaux/sm-theme-physique-ondes-enonces-v2.pdf' },
    { domaine: 'Ondes et nucléaire', titre: 'Transformations nucléaires', pdf: 'docs/2bac/sm/nationaux/sm-theme-physique-nucleaire-corriges.pdf', enonces: 'docs/2bac/sm/nationaux/sm-theme-physique-nucleaire-enonces.pdf', enonces2: 'docs/2bac/sm/nationaux/sm-theme-physique-nucleaire-enonces-v2.pdf' },
    { domaine: 'Électricité', titre: 'Dipôles RC, RL et circuit RLC libre', pdf: 'docs/2bac/sm/nationaux/sm-theme-electricite-rc-rl-rlc-corriges.pdf', enonces: 'docs/2bac/sm/nationaux/sm-theme-electricite-rc-rl-rlc-enonces.pdf', enonces2: 'docs/2bac/sm/nationaux/sm-theme-electricite-rc-rl-rlc-enonces-v2.pdf' },
    { domaine: 'Électricité', titre: 'Oscillations forcées dans un circuit RLC série', pdf: 'docs/2bac/sm/nationaux/sm-theme-electricite-oscillations-forcees-corriges.pdf', enonces: 'docs/2bac/sm/nationaux/sm-theme-electricite-oscillations-forcees-enonces.pdf', enonces2: 'docs/2bac/sm/nationaux/sm-theme-electricite-oscillations-forcees-enonces-v2.pdf' },
    { domaine: 'Électricité', titre: "Modulation et démodulation d'amplitude", pdf: 'docs/2bac/sm/nationaux/sm-theme-electricite-modulation-amplitude-corriges.pdf', enonces: 'docs/2bac/sm/nationaux/sm-theme-electricite-modulation-amplitude-enonces.pdf', enonces2: 'docs/2bac/sm/nationaux/sm-theme-electricite-modulation-amplitude-enonces-v2.pdf' },
    { domaine: 'Mécanique', titre: 'Lois de Newton et applications', pdf: 'docs/2bac/sm/nationaux/sm-theme-mecanique-newton-corriges.pdf', enonces: 'docs/2bac/sm/nationaux/sm-theme-mecanique-newton-enonces.pdf', enonces2: 'docs/2bac/sm/nationaux/sm-theme-mecanique-newton-enonces-v2.pdf' },
    { domaine: 'Mécanique', titre: 'Mouvement de particules chargées', pdf: 'docs/2bac/sm/nationaux/sm-theme-mecanique-particules-chargees-corriges.pdf', enonces: 'docs/2bac/sm/nationaux/sm-theme-mecanique-particules-chargees-enonces.pdf', enonces2: 'docs/2bac/sm/nationaux/sm-theme-mecanique-particules-chargees-enonces-v2.pdf' },
    { domaine: 'Mécanique', titre: 'Satellites et planètes', pdf: 'docs/2bac/sm/nationaux/sm-theme-mecanique-satellites-planetes-corriges.pdf', enonces: 'docs/2bac/sm/nationaux/sm-theme-mecanique-satellites-planetes-enonces.pdf', enonces2: 'docs/2bac/sm/nationaux/sm-theme-mecanique-satellites-planetes-enonces-v2.pdf' },
    { domaine: 'Mécanique', titre: 'Oscillateurs mécaniques', pdf: 'docs/2bac/sm/nationaux/sm-theme-mecanique-oscillateurs-mecaniques-corriges.pdf', enonces: 'docs/2bac/sm/nationaux/sm-theme-mecanique-oscillateurs-mecaniques-enonces.pdf', enonces2: 'docs/2bac/sm/nationaux/sm-theme-mecanique-oscillateurs-mecaniques-enonces-v2.pdf' }
  ]
};

/* ---------- Examens nationaux (2ème Bac) ----------
   Clé : "niveau/filiere" ; valeur : liste d'examens (année, session, énoncé, correction). */
const NATIONAUX = {
 '2bac/pc': [
  {annee:2008, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2008-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2008-normale-corrige.pdf'},
  {annee:2008, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2008-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2008-rattrapage-corrige.pdf'},
  {annee:2009, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2009-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2009-normale-corrige.pdf'},
  {annee:2009, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2009-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2009-rattrapage-corrige.pdf'},
  {annee:2010, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2010-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2010-normale-corrige.pdf'},
  {annee:2010, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2010-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2010-rattrapage-corrige.pdf'},
  {annee:2011, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2011-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2011-normale-corrige.pdf'},
  {annee:2011, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2011-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2011-rattrapage-corrige.pdf'},
  {annee:2012, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2012-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2012-normale-corrige.pdf'},
  {annee:2012, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2012-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2012-rattrapage-corrige.pdf'},
  {annee:2013, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2013-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2013-normale-corrige.pdf'},
  {annee:2013, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2013-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2013-rattrapage-corrige.pdf'},
  {annee:2014, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2014-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2014-normale-corrige.pdf'},
  {annee:2014, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2014-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2014-rattrapage-corrige.pdf'},
  {annee:2015, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2015-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2015-normale-corrige.pdf'},
  {annee:2015, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2015-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2015-rattrapage-corrige.pdf'},
  {annee:2016, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2016-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2016-normale-corrige.pdf'},
  {annee:2016, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2016-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2016-rattrapage-corrige.pdf'},
  {annee:2017, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2017-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2017-normale-corrige.pdf'},
  {annee:2017, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2017-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2017-rattrapage-corrige.pdf'},
  {annee:2018, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2018-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2018-normale-corrige.pdf'},
  {annee:2018, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2018-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2018-rattrapage-corrige.pdf'},
  {annee:2019, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2019-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2019-normale-corrige.pdf'},
  {annee:2019, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2019-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2019-rattrapage-corrige.pdf'},
  {annee:2020, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2020-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2020-normale-corrige.pdf'},
  {annee:2020, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2020-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2020-rattrapage-corrige.pdf'},
  {annee:2021, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2021-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2021-normale-corrige.pdf'},
  {annee:2021, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2021-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2021-rattrapage-corrige.pdf'},
  {annee:2022, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2022-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2022-normale-corrige.pdf'},
  {annee:2022, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2022-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2022-rattrapage-corrige.pdf'},
  {annee:2023, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2023-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2023-normale-corrige.pdf'},
  {annee:2023, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2023-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2023-rattrapage-corrige.pdf'},
  {annee:2024, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2024-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2024-normale-corrige.pdf'},
  {annee:2024, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2024-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2024-rattrapage-corrige.pdf'},
  {annee:2025, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2025-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2025-normale-corrige.pdf'},
  {annee:2025, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2025-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2025-rattrapage-corrige.pdf'},
  {annee:2026, session:'Session normale', enonce:'docs/2bac/pc/nationaux/pc-2026-normale-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2026-normale-corrige.pdf'},
  {annee:2026, session:'Session de rattrapage', enonce:'docs/2bac/pc/nationaux/pc-2026-rattrapage-sujet.pdf', correction:'docs/2bac/pc/nationaux/pc-2026-rattrapage-corrige.pdf'}
 ],
 '2bac/sm': [
  {annee:2008, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2008-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2008-normale-corrige.pdf'},
  {annee:2008, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2008-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2008-rattrapage-corrige.pdf'},
  {annee:2009, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2009-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2009-normale-corrige.pdf'},
  {annee:2009, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2009-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2009-rattrapage-corrige.pdf'},
  {annee:2010, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2010-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2010-normale-corrige.pdf'},
  {annee:2010, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2010-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2010-rattrapage-corrige.pdf'},
  {annee:2011, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2011-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2011-normale-corrige.pdf'},
  {annee:2011, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2011-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2011-rattrapage-corrige.pdf'},
  {annee:2012, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2012-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2012-normale-corrige.pdf'},
  {annee:2012, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2012-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2012-rattrapage-corrige.pdf'},
  {annee:2013, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2013-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2013-normale-corrige.pdf'},
  {annee:2013, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2013-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2013-rattrapage-corrige.pdf'},
  {annee:2014, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2014-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2014-normale-corrige.pdf'},
  {annee:2014, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2014-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2014-rattrapage-corrige.pdf'},
  {annee:2015, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2015-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2015-normale-corrige.pdf'},
  {annee:2015, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2015-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2015-rattrapage-corrige.pdf'},
  {annee:2016, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2016-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2016-normale-corrige.pdf'},
  {annee:2016, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2016-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2016-rattrapage-corrige.pdf'},
  {annee:2017, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2017-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2017-normale-corrige.pdf'},
  {annee:2017, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2017-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2017-rattrapage-corrige.pdf'},
  {annee:2018, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2018-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2018-normale-corrige.pdf'},
  {annee:2018, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2018-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2018-rattrapage-corrige.pdf'},
  {annee:2019, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2019-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2019-normale-corrige.pdf'},
  {annee:2019, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2019-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2019-rattrapage-corrige.pdf'},
  {annee:2020, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2020-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2020-normale-corrige.pdf'},
  {annee:2020, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2020-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2020-rattrapage-corrige.pdf'},
  {annee:2021, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2021-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2021-normale-corrige.pdf'},
  {annee:2021, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2021-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2021-rattrapage-corrige.pdf'},
  {annee:2022, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2022-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2022-normale-corrige.pdf'},
  {annee:2022, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2022-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2022-rattrapage-corrige.pdf'},
  {annee:2023, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2023-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2023-normale-corrige.pdf'},
  {annee:2023, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2023-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2023-rattrapage-corrige.pdf'},
  {annee:2024, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2024-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2024-normale-corrige.pdf'},
  {annee:2024, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2024-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2024-rattrapage-corrige.pdf'},
  {annee:2025, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2025-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2025-normale-corrige.pdf'},
  {annee:2025, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2025-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2025-rattrapage-corrige.pdf'},
  {annee:2026, session:'Session normale', enonce:'docs/2bac/sm/nationaux/sm-2026-normale-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2026-normale-corrige.pdf'},
  {annee:2026, session:'Session de rattrapage', enonce:'docs/2bac/sm/nationaux/sm-2026-rattrapage-sujet.pdf', correction:'docs/2bac/sm/nationaux/sm-2026-rattrapage-corrige.pdf'}
 ]
};

const CONTENT = {
  '1bac/se/transfert': {
    cours:[ {enonce:'docs/1bac/se/transfert/cours-1.pdf', titre:'version illustrée'},
            {enonce:'docs/1bac/se/transfert/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/se/transfert/resume-1.pdf', titre:'manuscrit'},
             {enonce:'docs/1bac/se/transfert/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/se/transfert/application-1.pdf', correction:'docs/1bac/se/transfert/application-1-correction.pdf'}, {enonce:'docs/1bac/se/transfert/application-2.pdf', correction:'docs/1bac/se/transfert/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/se/transfert/travail-1.pdf', correction:'docs/1bac/se/transfert/travail-1-correction.pdf'}, {enonce:'docs/1bac/se/transfert/travail-2.pdf', correction:'docs/1bac/se/transfert/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/se/transfert/entrainement-1.pdf', correction:'docs/1bac/se/transfert/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/se/transfert/entrainement-2.pdf', correction:'docs/1bac/se/transfert/entrainement-2-correction.pdf'} ]
  },
  '1bac/se/comportement': {
    cours:[ {enonce:'docs/1bac/se/comportement/cours-1.pdf', titre:'version illustrée'},
            {enonce:'docs/1bac/se/comportement/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/se/comportement/resume-1.pdf', titre:'manuscrit'},
             {enonce:'docs/1bac/se/comportement/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/se/comportement/application-1.pdf', correction:'docs/1bac/se/comportement/application-1-correction.pdf'}, {enonce:'docs/1bac/se/comportement/application-2.pdf', correction:'docs/1bac/se/comportement/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/se/comportement/travail-1.pdf', correction:'docs/1bac/se/comportement/travail-1-correction.pdf'}, {enonce:'docs/1bac/se/comportement/travail-2.pdf', correction:'docs/1bac/se/comportement/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/se/comportement/entrainement-1.pdf', correction:'docs/1bac/se/comportement/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/se/comportement/entrainement-2.pdf', correction:'docs/1bac/se/comportement/entrainement-2-correction.pdf'} ]
  },
  '1bac/se/champcourant': {
    cours:[ {enonce:'docs/1bac/se/champcourant/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/se/champcourant/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/se/champcourant/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/se/champcourant/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/se/champcourant/application-1.pdf', correction:'docs/1bac/se/champcourant/application-1-correction.pdf'}, {enonce:'docs/1bac/se/champcourant/application-2.pdf', correction:'docs/1bac/se/champcourant/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/se/champcourant/travail-1.pdf', correction:'docs/1bac/se/champcourant/travail-1-correction.pdf'}, {enonce:'docs/1bac/se/champcourant/travail-2.pdf', correction:'docs/1bac/se/champcourant/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/se/champcourant/entrainement-1.pdf', correction:'docs/1bac/se/champcourant/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/se/champcourant/entrainement-2.pdf', correction:'docs/1bac/se/champcourant/entrainement-2-correction.pdf'} ]
  },
  '1bac/se/laplace': {
    cours:[ {enonce:'docs/1bac/se/laplace/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/se/laplace/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/se/laplace/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/se/laplace/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/se/laplace/application-1.pdf', correction:'docs/1bac/se/laplace/application-1-correction.pdf'}, {enonce:'docs/1bac/se/laplace/application-2.pdf', correction:'docs/1bac/se/laplace/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/se/laplace/travail-1.pdf', correction:'docs/1bac/se/laplace/travail-1-correction.pdf'}, {enonce:'docs/1bac/se/laplace/travail-2.pdf', correction:'docs/1bac/se/laplace/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/se/laplace/entrainement-1.pdf', correction:'docs/1bac/se/laplace/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/se/laplace/entrainement-2.pdf', correction:'docs/1bac/se/laplace/entrainement-2-correction.pdf'} ]
  },
  '1bac/se/champmag': {
    cours:[ {enonce:'docs/1bac/se/champmag/cours-1.pdf', titre:'version illustrée'},
            {enonce:'docs/1bac/se/champmag/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/se/champmag/resume-1.pdf', titre:'manuscrit'},
             {enonce:'docs/1bac/se/champmag/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/se/champmag/application-1.pdf', correction:'docs/1bac/se/champmag/application-1-correction.pdf'}, {enonce:'docs/1bac/se/champmag/application-2.pdf', correction:'docs/1bac/se/champmag/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/se/champmag/travail-1.pdf', correction:'docs/1bac/se/champmag/travail-1-correction.pdf'}, {enonce:'docs/1bac/se/champmag/travail-2.pdf', correction:'docs/1bac/se/champmag/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/se/champmag/entrainement-1.pdf', correction:'docs/1bac/se/champmag/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/se/champmag/entrainement-2.pdf', correction:'docs/1bac/se/champmag/entrainement-2-correction.pdf'} ]
  },
  '1bac/se/rotation': {
    cours:[ {enonce:'docs/1bac/se/rotation/cours-1.pdf', titre:'version illustrée'},
            {enonce:'docs/1bac/se/rotation/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/se/rotation/resume-1.pdf', titre:'manuscrit'},
             {enonce:'docs/1bac/se/rotation/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/se/rotation/application-1.pdf', correction:'docs/1bac/se/rotation/application-1-correction.pdf'}, {enonce:'docs/1bac/se/rotation/application-2.pdf', correction:'docs/1bac/se/rotation/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/se/rotation/travail-1.pdf', correction:'docs/1bac/se/rotation/travail-1-correction.pdf'}, {enonce:'docs/1bac/se/rotation/travail-2.pdf', correction:'docs/1bac/se/rotation/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/se/rotation/entrainement-1.pdf', correction:'docs/1bac/se/rotation/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/se/rotation/entrainement-2.pdf', correction:'docs/1bac/se/rotation/entrainement-2-correction.pdf'} ]
  },
  '1bac/se/travail': {
    cours:[ {enonce:'docs/1bac/se/travail/cours-1.pdf', titre:'version illustrée'},
            {enonce:'docs/1bac/se/travail/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/se/travail/resume-1.pdf', titre:'manuscrit'},
             {enonce:'docs/1bac/se/travail/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/se/travail/application-1.pdf', correction:'docs/1bac/se/travail/application-1-correction.pdf'}, {enonce:'docs/1bac/se/travail/application-2.pdf', correction:'docs/1bac/se/travail/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/se/travail/travail-1.pdf', correction:'docs/1bac/se/travail/travail-1-correction.pdf'}, {enonce:'docs/1bac/se/travail/travail-2.pdf', correction:'docs/1bac/se/travail/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/se/travail/entrainement-1.pdf', correction:'docs/1bac/se/travail/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/se/travail/entrainement-2.pdf', correction:'docs/1bac/se/travail/entrainement-2-correction.pdf'} ]
  },
  '1bac/se/ec': {
    cours:[ {enonce:'docs/1bac/se/ec/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/se/ec/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/se/ec/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/se/ec/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/se/ec/application-1.pdf', correction:'docs/1bac/se/ec/application-1-correction.pdf'}, {enonce:'docs/1bac/se/ec/application-2.pdf', correction:'docs/1bac/se/ec/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/se/ec/travail-1.pdf', correction:'docs/1bac/se/ec/travail-1-correction.pdf'}, {enonce:'docs/1bac/se/ec/travail-2.pdf', correction:'docs/1bac/se/ec/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/se/ec/entrainement-1.pdf', correction:'docs/1bac/se/ec/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/se/ec/entrainement-2.pdf', correction:'docs/1bac/se/ec/entrainement-2-correction.pdf'} ]
  },
  '1bac/se/epp': {
    cours:[ {enonce:'docs/1bac/se/epp/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/se/epp/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/se/epp/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/se/epp/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/se/epp/application-1.pdf', correction:'docs/1bac/se/epp/application-1-correction.pdf'}, {enonce:'docs/1bac/se/epp/application-2.pdf', correction:'docs/1bac/se/epp/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/se/epp/travail-1.pdf', correction:'docs/1bac/se/epp/travail-1-correction.pdf'}, {enonce:'docs/1bac/se/epp/travail-2.pdf', correction:'docs/1bac/se/epp/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/se/epp/entrainement-1.pdf', correction:'docs/1bac/se/epp/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/se/epp/entrainement-2.pdf', correction:'docs/1bac/se/epp/entrainement-2-correction.pdf'} ]
  },
  '1bac/se/importance': {
    cours:[ {enonce:'docs/1bac/se/importance/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/se/importance/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/se/importance/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/se/importance/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/se/importance/application-1.pdf', correction:'docs/1bac/se/importance/application-1-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/se/importance/travail-1.pdf', correction:'docs/1bac/se/importance/travail-1-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/se/importance/entrainement-1.pdf', correction:'docs/1bac/se/importance/entrainement-1-correction.pdf'} ]
  },
  '1bac/se/grandeurs': {
    cours:[ {enonce:'docs/1bac/se/grandeurs/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/se/grandeurs/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/se/grandeurs/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/se/grandeurs/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/se/grandeurs/application-1.pdf', correction:'docs/1bac/se/grandeurs/application-1-correction.pdf'}, {enonce:'docs/1bac/se/grandeurs/application-2.pdf', correction:'docs/1bac/se/grandeurs/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/se/grandeurs/travail-1.pdf', correction:'docs/1bac/se/grandeurs/travail-1-correction.pdf'}, {enonce:'docs/1bac/se/grandeurs/travail-2.pdf', correction:'docs/1bac/se/grandeurs/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/se/grandeurs/entrainement-1.pdf', correction:'docs/1bac/se/grandeurs/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/se/grandeurs/entrainement-2.pdf', correction:'docs/1bac/se/grandeurs/entrainement-2-correction.pdf'} ]
  },
  '1bac/se/solutions': {
    cours:[ {enonce:'docs/1bac/se/solutions/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/se/solutions/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/se/solutions/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/se/solutions/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/se/solutions/application-1.pdf', correction:'docs/1bac/se/solutions/application-1-correction.pdf'}, {enonce:'docs/1bac/se/solutions/application-2.pdf', correction:'docs/1bac/se/solutions/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/se/solutions/travail-1.pdf', correction:'docs/1bac/se/solutions/travail-1-correction.pdf'}, {enonce:'docs/1bac/se/solutions/travail-2.pdf', correction:'docs/1bac/se/solutions/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/se/solutions/entrainement-1.pdf', correction:'docs/1bac/se/solutions/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/se/solutions/entrainement-2.pdf', correction:'docs/1bac/se/solutions/entrainement-2-correction.pdf'} ]
  },
  '1bac/se/conductimetrie': {
    cours:[ {enonce:'docs/1bac/se/conductimetrie/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/se/conductimetrie/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/se/conductimetrie/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/se/conductimetrie/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/se/conductimetrie/application-1.pdf', correction:'docs/1bac/se/conductimetrie/application-1-correction.pdf'}, {enonce:'docs/1bac/se/conductimetrie/application-2.pdf', correction:'docs/1bac/se/conductimetrie/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/se/conductimetrie/travail-1.pdf', correction:'docs/1bac/se/conductimetrie/travail-1-correction.pdf'}, {enonce:'docs/1bac/se/conductimetrie/travail-2.pdf', correction:'docs/1bac/se/conductimetrie/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/se/conductimetrie/entrainement-1.pdf', correction:'docs/1bac/se/conductimetrie/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/se/conductimetrie/entrainement-2.pdf', correction:'docs/1bac/se/conductimetrie/entrainement-2-correction.pdf'} ]
  },
  '1bac/se/acidobase': {
    cours:[ {enonce:'docs/1bac/se/acidobase/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/se/acidobase/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/se/acidobase/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/se/acidobase/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/se/acidobase/application-1.pdf', correction:'docs/1bac/se/acidobase/application-1-correction.pdf'}, {enonce:'docs/1bac/se/acidobase/application-2.pdf', correction:'docs/1bac/se/acidobase/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/se/acidobase/travail-1.pdf', correction:'docs/1bac/se/acidobase/travail-1-correction.pdf'}, {enonce:'docs/1bac/se/acidobase/travail-2.pdf', correction:'docs/1bac/se/acidobase/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/se/acidobase/entrainement-1.pdf', correction:'docs/1bac/se/acidobase/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/se/acidobase/entrainement-2.pdf', correction:'docs/1bac/se/acidobase/entrainement-2-correction.pdf'} ]
  },
  '1bac/se/redox': {
    cours:[ {enonce:'docs/1bac/se/redox/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/se/redox/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/se/redox/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/se/redox/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/se/redox/application-1.pdf', correction:'docs/1bac/se/redox/application-1-correction.pdf'}, {enonce:'docs/1bac/se/redox/application-2.pdf', correction:'docs/1bac/se/redox/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/se/redox/travail-1.pdf', correction:'docs/1bac/se/redox/travail-1-correction.pdf'}, {enonce:'docs/1bac/se/redox/travail-2.pdf', correction:'docs/1bac/se/redox/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/se/redox/entrainement-1.pdf', correction:'docs/1bac/se/redox/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/se/redox/entrainement-2.pdf', correction:'docs/1bac/se/redox/entrainement-2-correction.pdf'} ]
  },
  '1bac/se/suivi': {
    cours:[ {enonce:'docs/1bac/se/suivi/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/se/suivi/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/se/suivi/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/se/suivi/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/se/suivi/application-1.pdf', correction:'docs/1bac/se/suivi/application-1-correction.pdf'}, {enonce:'docs/1bac/se/suivi/application-2.pdf', correction:'docs/1bac/se/suivi/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/se/suivi/travail-1.pdf', correction:'docs/1bac/se/suivi/travail-1-correction.pdf'}, {enonce:'docs/1bac/se/suivi/travail-2.pdf', correction:'docs/1bac/se/suivi/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/se/suivi/entrainement-1.pdf', correction:'docs/1bac/se/suivi/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/se/suivi/entrainement-2.pdf', correction:'docs/1bac/se/suivi/entrainement-2-correction.pdf'} ]
  },
  '1bac/sm/importance': {
    cours:[ {enonce:'docs/1bac/sm/importance/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/sm/importance/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/sm/importance/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/sm/importance/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/sm/importance/application-1.pdf', correction:'docs/1bac/sm/importance/application-1-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/sm/importance/travail-1.pdf', correction:'docs/1bac/sm/importance/travail-1-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/sm/importance/entrainement-1.pdf', correction:'docs/1bac/sm/importance/entrainement-1-correction.pdf'} ]
  },
  '1bac/sm/grandeurs': {
    cours:[ {enonce:'docs/1bac/sm/grandeurs/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/sm/grandeurs/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/sm/grandeurs/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/sm/grandeurs/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/sm/grandeurs/application-1.pdf', correction:'docs/1bac/sm/grandeurs/application-1-correction.pdf'}, {enonce:'docs/1bac/sm/grandeurs/application-2.pdf', correction:'docs/1bac/sm/grandeurs/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/sm/grandeurs/travail-1.pdf', correction:'docs/1bac/sm/grandeurs/travail-1-correction.pdf'}, {enonce:'docs/1bac/sm/grandeurs/travail-2.pdf', correction:'docs/1bac/sm/grandeurs/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/sm/grandeurs/entrainement-1.pdf', correction:'docs/1bac/sm/grandeurs/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/sm/grandeurs/entrainement-2.pdf', correction:'docs/1bac/sm/grandeurs/entrainement-2-correction.pdf'} ]
  },
  '1bac/sm/solutions': {
    cours:[ {enonce:'docs/1bac/sm/solutions/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/sm/solutions/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/sm/solutions/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/sm/solutions/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/sm/solutions/application-1.pdf', correction:'docs/1bac/sm/solutions/application-1-correction.pdf'}, {enonce:'docs/1bac/sm/solutions/application-2.pdf', correction:'docs/1bac/sm/solutions/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/sm/solutions/travail-1.pdf', correction:'docs/1bac/sm/solutions/travail-1-correction.pdf'}, {enonce:'docs/1bac/sm/solutions/travail-2.pdf', correction:'docs/1bac/sm/solutions/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/sm/solutions/entrainement-1.pdf', correction:'docs/1bac/sm/solutions/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/sm/solutions/entrainement-2.pdf', correction:'docs/1bac/sm/solutions/entrainement-2-correction.pdf'} ]
  },
  '1bac/sm/acidobase': {
    cours:[ {enonce:'docs/1bac/sm/acidobase/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/sm/acidobase/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/sm/acidobase/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/sm/acidobase/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/sm/acidobase/application-1.pdf', correction:'docs/1bac/sm/acidobase/application-1-correction.pdf'}, {enonce:'docs/1bac/sm/acidobase/application-2.pdf', correction:'docs/1bac/sm/acidobase/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/sm/acidobase/travail-1.pdf', correction:'docs/1bac/sm/acidobase/travail-1-correction.pdf'}, {enonce:'docs/1bac/sm/acidobase/travail-2.pdf', correction:'docs/1bac/sm/acidobase/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/sm/acidobase/entrainement-1.pdf', correction:'docs/1bac/sm/acidobase/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/sm/acidobase/entrainement-2.pdf', correction:'docs/1bac/sm/acidobase/entrainement-2-correction.pdf'} ]
  },
  '1bac/sm/redox': {
    cours:[ {enonce:'docs/1bac/sm/redox/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/sm/redox/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/sm/redox/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/sm/redox/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/sm/redox/application-1.pdf', correction:'docs/1bac/sm/redox/application-1-correction.pdf'}, {enonce:'docs/1bac/sm/redox/application-2.pdf', correction:'docs/1bac/sm/redox/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/sm/redox/travail-1.pdf', correction:'docs/1bac/sm/redox/travail-1-correction.pdf'}, {enonce:'docs/1bac/sm/redox/travail-2.pdf', correction:'docs/1bac/sm/redox/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/sm/redox/entrainement-1.pdf', correction:'docs/1bac/sm/redox/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/sm/redox/entrainement-2.pdf', correction:'docs/1bac/sm/redox/entrainement-2-correction.pdf'} ]
  },
  '1bac/sm/champelec': {
    cours:[ {enonce:'docs/1bac/sm/champelec/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/sm/champelec/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/sm/champelec/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/sm/champelec/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/sm/champelec/application-1.pdf', correction:'docs/1bac/sm/champelec/application-1-correction.pdf'}, {enonce:'docs/1bac/sm/champelec/application-2.pdf', correction:'docs/1bac/sm/champelec/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/sm/champelec/travail-1.pdf', correction:'docs/1bac/sm/champelec/travail-1-correction.pdf'}, {enonce:'docs/1bac/sm/champelec/travail-2.pdf', correction:'docs/1bac/sm/champelec/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/sm/champelec/entrainement-1.pdf', correction:'docs/1bac/sm/champelec/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/sm/champelec/entrainement-2.pdf', correction:'docs/1bac/sm/champelec/entrainement-2-correction.pdf'} ]
  },
  '1bac/sm/epelec': {
    cours:[ {enonce:'docs/1bac/sm/epelec/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/sm/epelec/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/sm/epelec/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/sm/epelec/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/sm/epelec/application-1.pdf', correction:'docs/1bac/sm/epelec/application-1-correction.pdf'}, {enonce:'docs/1bac/sm/epelec/application-2.pdf', correction:'docs/1bac/sm/epelec/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/sm/epelec/travail-1.pdf', correction:'docs/1bac/sm/epelec/travail-1-correction.pdf'}, {enonce:'docs/1bac/sm/epelec/travail-2.pdf', correction:'docs/1bac/sm/epelec/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/sm/epelec/entrainement-1.pdf', correction:'docs/1bac/sm/epelec/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/sm/epelec/entrainement-2.pdf', correction:'docs/1bac/sm/epelec/entrainement-2-correction.pdf'} ]
  },
  '1bac/sm/suivi': {
    cours:[ {enonce:'docs/1bac/sm/suivi/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/sm/suivi/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/sm/suivi/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/sm/suivi/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/sm/suivi/application-1.pdf', correction:'docs/1bac/sm/suivi/application-1-correction.pdf'}, {enonce:'docs/1bac/sm/suivi/application-2.pdf', correction:'docs/1bac/sm/suivi/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/sm/suivi/travail-1.pdf', correction:'docs/1bac/sm/suivi/travail-1-correction.pdf'}, {enonce:'docs/1bac/sm/suivi/travail-2.pdf', correction:'docs/1bac/sm/suivi/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/sm/suivi/entrainement-1.pdf', correction:'docs/1bac/sm/suivi/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/sm/suivi/entrainement-2.pdf', correction:'docs/1bac/sm/suivi/entrainement-2-correction.pdf'} ]
  },
  '1bac/sm/conductimetrie': {
    cours:[ {enonce:'docs/1bac/sm/conductimetrie/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/sm/conductimetrie/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/sm/conductimetrie/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/sm/conductimetrie/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/sm/conductimetrie/application-1.pdf', correction:'docs/1bac/sm/conductimetrie/application-1-correction.pdf'}, {enonce:'docs/1bac/sm/conductimetrie/application-2.pdf', correction:'docs/1bac/sm/conductimetrie/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/sm/conductimetrie/travail-1.pdf', correction:'docs/1bac/sm/conductimetrie/travail-1-correction.pdf'}, {enonce:'docs/1bac/sm/conductimetrie/travail-2.pdf', correction:'docs/1bac/sm/conductimetrie/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/sm/conductimetrie/entrainement-1.pdf', correction:'docs/1bac/sm/conductimetrie/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/sm/conductimetrie/entrainement-2.pdf', correction:'docs/1bac/sm/conductimetrie/entrainement-2-correction.pdf'} ]
  },
  '1bac/sm/ec': {
    cours:[ {enonce:'docs/1bac/sm/ec/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/sm/ec/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/sm/ec/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/sm/ec/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/sm/ec/application-1.pdf', correction:'docs/1bac/sm/ec/application-1-correction.pdf'}, {enonce:'docs/1bac/sm/ec/application-2.pdf', correction:'docs/1bac/sm/ec/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/sm/ec/travail-1.pdf', correction:'docs/1bac/sm/ec/travail-1-correction.pdf'}, {enonce:'docs/1bac/sm/ec/travail-2.pdf', correction:'docs/1bac/sm/ec/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/sm/ec/entrainement-1.pdf', correction:'docs/1bac/sm/ec/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/sm/ec/entrainement-2.pdf', correction:'docs/1bac/sm/ec/entrainement-2-correction.pdf'} ]
  },
  '1bac/sm/epp': {
    cours:[ {enonce:'docs/1bac/sm/epp/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/sm/epp/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/sm/epp/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/sm/epp/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/sm/epp/application-1.pdf', correction:'docs/1bac/sm/epp/application-1-correction.pdf'}, {enonce:'docs/1bac/sm/epp/application-2.pdf', correction:'docs/1bac/sm/epp/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/sm/epp/travail-1.pdf', correction:'docs/1bac/sm/epp/travail-1-correction.pdf'}, {enonce:'docs/1bac/sm/epp/travail-2.pdf', correction:'docs/1bac/sm/epp/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/sm/epp/entrainement-1.pdf', correction:'docs/1bac/sm/epp/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/sm/epp/entrainement-2.pdf', correction:'docs/1bac/sm/epp/entrainement-2-correction.pdf'} ]
  },
  '1bac/sm/einterne': {
    cours:[ {enonce:'docs/1bac/sm/einterne/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/sm/einterne/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/sm/einterne/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/sm/einterne/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/sm/einterne/application-1.pdf', correction:'docs/1bac/sm/einterne/application-1-correction.pdf'}, {enonce:'docs/1bac/sm/einterne/application-2.pdf', correction:'docs/1bac/sm/einterne/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/sm/einterne/travail-1.pdf', correction:'docs/1bac/sm/einterne/travail-1-correction.pdf'}, {enonce:'docs/1bac/sm/einterne/travail-2.pdf', correction:'docs/1bac/sm/einterne/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/sm/einterne/entrainement-1.pdf', correction:'docs/1bac/sm/einterne/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/sm/einterne/entrainement-2.pdf', correction:'docs/1bac/sm/einterne/entrainement-2-correction.pdf'} ]
  },
  '2bac/pc/evolution': {
    cours:[ {enonce:'docs/2bac/pc/evolution/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/pc/evolution/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/pc/evolution/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/pc/evolution/resume-2.pdf', titre:'formulaire illustré'} ],
    application:[ {enonce:'docs/2bac/pc/evolution/application-1.pdf', correction:'docs/2bac/pc/evolution/application-1-correction.pdf'}, {enonce:'docs/2bac/pc/evolution/application-2.pdf', correction:'docs/2bac/pc/evolution/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/evolution/travail-1.pdf', correction:'docs/2bac/pc/evolution/travail-1-correction.pdf'}, {enonce:'docs/2bac/pc/evolution/travail-2.pdf', correction:'docs/2bac/pc/evolution/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/pc/evolution/entrainement-1.pdf', correction:'docs/2bac/pc/evolution/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/pc/evolution/entrainement-2.pdf', correction:'docs/2bac/pc/evolution/entrainement-2-correction.pdf'} ]
  },
  '2bac/pc/piles': {
    cours:[ {enonce:'docs/2bac/pc/piles/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/pc/piles/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/pc/piles/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/pc/piles/resume-2.pdf', titre:'formulaire illustré'} ],
    application:[ {enonce:'docs/2bac/pc/piles/application-1.pdf', correction:'docs/2bac/pc/piles/application-1-correction.pdf'}, {enonce:'docs/2bac/pc/piles/application-2.pdf', correction:'docs/2bac/pc/piles/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/piles/travail-1.pdf', correction:'docs/2bac/pc/piles/travail-1-correction.pdf'}, {enonce:'docs/2bac/pc/piles/travail-2.pdf', correction:'docs/2bac/pc/piles/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/pc/piles/entrainement-1.pdf', correction:'docs/2bac/pc/piles/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/pc/piles/entrainement-2.pdf', correction:'docs/2bac/pc/piles/entrainement-2-correction.pdf'} ]
  },
  '2bac/pc/forcees': {
    cours:[ {enonce:'docs/2bac/pc/forcees/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/pc/forcees/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/pc/forcees/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/pc/forcees/resume-2.pdf', titre:'formulaire illustré'} ],
    application:[ {enonce:'docs/2bac/pc/forcees/application-1.pdf', correction:'docs/2bac/pc/forcees/application-1-correction.pdf'}, {enonce:'docs/2bac/pc/forcees/application-2.pdf', correction:'docs/2bac/pc/forcees/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/forcees/travail-1.pdf', correction:'docs/2bac/pc/forcees/travail-1-correction.pdf'}, {enonce:'docs/2bac/pc/forcees/travail-2.pdf', correction:'docs/2bac/pc/forcees/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/pc/forcees/entrainement-1.pdf', correction:'docs/2bac/pc/forcees/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/pc/forcees/entrainement-2.pdf', correction:'docs/2bac/pc/forcees/entrainement-2-correction.pdf'} ]
  },
  '2bac/pc/deux-sens': {
    cours:[ {enonce:'docs/2bac/pc/deux-sens/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/pc/deux-sens/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/pc/deux-sens/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/pc/deux-sens/resume-2.pdf', titre:'formulaire illustré'} ],
    application:[ {enonce:'docs/2bac/pc/deux-sens/application-1.pdf', correction:'docs/2bac/pc/deux-sens/application-1-correction.pdf'}, {enonce:'docs/2bac/pc/deux-sens/application-2.pdf', correction:'docs/2bac/pc/deux-sens/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/deux-sens/travail-1.pdf', correction:'docs/2bac/pc/deux-sens/travail-1-correction.pdf'}, {enonce:'docs/2bac/pc/deux-sens/travail-2.pdf', correction:'docs/2bac/pc/deux-sens/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/pc/deux-sens/entrainement-1.pdf', correction:'docs/2bac/pc/deux-sens/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/pc/deux-sens/entrainement-2.pdf', correction:'docs/2bac/pc/deux-sens/entrainement-2-correction.pdf'} ]
  },
  '2bac/pc/suivi-temp': {
    cours:[ {enonce:'docs/2bac/pc/suivi-temp/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/pc/suivi-temp/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/pc/suivi-temp/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/pc/suivi-temp/resume-2.pdf', titre:'formulaire illustré'} ],
    application:[ {enonce:'docs/2bac/pc/suivi-temp/application-1.pdf', correction:'docs/2bac/pc/suivi-temp/application-1-correction.pdf'}, {enonce:'docs/2bac/pc/suivi-temp/application-2.pdf', correction:'docs/2bac/pc/suivi-temp/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/suivi-temp/travail-1.pdf', correction:'docs/2bac/pc/suivi-temp/travail-1-correction.pdf'}, {enonce:'docs/2bac/pc/suivi-temp/travail-2.pdf', correction:'docs/2bac/pc/suivi-temp/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/pc/suivi-temp/entrainement-1.pdf', correction:'docs/2bac/pc/suivi-temp/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/pc/suivi-temp/entrainement-2.pdf', correction:'docs/2bac/pc/suivi-temp/entrainement-2-correction.pdf'} ]
  },
  '2bac/pc/lentes': {
    court:true, // leçon d'introduction : une série d'application, une série de travail
    cours:[ {enonce:'docs/2bac/pc/lentes/cours-1.pdf', titre:'version illustrée'} ],
    resume:[ {enonce:'docs/2bac/pc/lentes/resume-1.pdf', titre:'manuscrit'} ],
    application:[ {enonce:'docs/2bac/pc/lentes/application-1.pdf', correction:'docs/2bac/pc/lentes/application-1-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/lentes/travail-1.pdf', correction:'docs/2bac/pc/lentes/travail-1-correction.pdf'} ]
  },
  '2bac/pc/ondes-meca': {
    cours:[ {enonce:'docs/2bac/pc/ondes-meca/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/pc/ondes-meca/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/pc/ondes-meca/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/pc/ondes-meca/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/pc/ondes-meca/application-1.pdf', correction:'docs/2bac/pc/ondes-meca/application-1-correction.pdf'}, {enonce:'docs/2bac/pc/ondes-meca/application-2.pdf', correction:'docs/2bac/pc/ondes-meca/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/ondes-meca/travail-1.pdf', correction:'docs/2bac/pc/ondes-meca/travail-1-correction.pdf'}, {enonce:'docs/2bac/pc/ondes-meca/travail-2.pdf', correction:'docs/2bac/pc/ondes-meca/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/pc/ondes-meca/entrainement-1.pdf', correction:'docs/2bac/pc/ondes-meca/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/pc/ondes-meca/entrainement-2.pdf', correction:'docs/2bac/pc/ondes-meca/entrainement-2-correction.pdf'} ]
  },
  '2bac/pc/ondes-perio': {
    cours:[ {enonce:'docs/2bac/pc/ondes-perio/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/pc/ondes-perio/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/pc/ondes-perio/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/pc/ondes-perio/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/pc/ondes-perio/application-1.pdf', correction:'docs/2bac/pc/ondes-perio/application-1-correction.pdf'}, {enonce:'docs/2bac/pc/ondes-perio/application-2.pdf', correction:'docs/2bac/pc/ondes-perio/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/ondes-perio/travail-1.pdf', correction:'docs/2bac/pc/ondes-perio/travail-1-correction.pdf'}, {enonce:'docs/2bac/pc/ondes-perio/travail-2.pdf', correction:'docs/2bac/pc/ondes-perio/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/pc/ondes-perio/entrainement-1.pdf', correction:'docs/2bac/pc/ondes-perio/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/pc/ondes-perio/entrainement-2.pdf', correction:'docs/2bac/pc/ondes-perio/entrainement-2-correction.pdf'} ]
  },
  '2bac/pc/onde-lum': {
    cours:[ {enonce:'docs/2bac/pc/onde-lum/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/pc/onde-lum/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/pc/onde-lum/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/pc/onde-lum/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/pc/onde-lum/application-1.pdf', correction:'docs/2bac/pc/onde-lum/application-1-correction.pdf'}, {enonce:'docs/2bac/pc/onde-lum/application-2.pdf', correction:'docs/2bac/pc/onde-lum/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/onde-lum/travail-1.pdf', correction:'docs/2bac/pc/onde-lum/travail-1-correction.pdf'}, {enonce:'docs/2bac/pc/onde-lum/travail-2.pdf', correction:'docs/2bac/pc/onde-lum/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/pc/onde-lum/entrainement-1.pdf', correction:'docs/2bac/pc/onde-lum/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/pc/onde-lum/entrainement-2.pdf', correction:'docs/2bac/pc/onde-lum/entrainement-2-correction.pdf'} ]
  },
  '1bac/sm/ethermique': {
    cours:[ {enonce:'docs/1bac/sm/ethermique/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/1bac/sm/ethermique/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/sm/ethermique/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/1bac/sm/ethermique/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/sm/ethermique/application-1.pdf', correction:'docs/1bac/sm/ethermique/application-1-correction.pdf'}, {enonce:'docs/1bac/sm/ethermique/application-2.pdf', correction:'docs/1bac/sm/ethermique/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/sm/ethermique/travail-1.pdf', correction:'docs/1bac/sm/ethermique/travail-1-correction.pdf'}, {enonce:'docs/1bac/sm/ethermique/travail-2.pdf', correction:'docs/1bac/sm/ethermique/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/sm/ethermique/entrainement-1.pdf', correction:'docs/1bac/sm/ethermique/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/sm/ethermique/entrainement-2.pdf', correction:'docs/1bac/sm/ethermique/entrainement-2-correction.pdf'} ]
  },
  '2bac/pc/rc': {
    cours:[ {enonce:'docs/2bac/pc/rc/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/pc/rc/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/2bac/pc/rc/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/pc/rc/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/pc/rc/application-1.pdf', correction:'docs/2bac/pc/rc/application-1-correction.pdf'}, {enonce:'docs/2bac/pc/rc/application-2.pdf', correction:'docs/2bac/pc/rc/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/rc/travail-1.pdf', correction:'docs/2bac/pc/rc/travail-1-correction.pdf'}, {enonce:'docs/2bac/pc/rc/travail-2.pdf', correction:'docs/2bac/pc/rc/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/pc/rc/entrainement-1.pdf', correction:'docs/2bac/pc/rc/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/pc/rc/entrainement-2.pdf', correction:'docs/2bac/pc/rc/entrainement-2-correction.pdf'} ]
  },
  '2bac/sm/ondes-meca': {
    cours:[ {enonce:'docs/2bac/sm/ondes-meca/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/sm/ondes-meca/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/sm/ondes-meca/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/sm/ondes-meca/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/sm/ondes-meca/application-1.pdf', correction:'docs/2bac/sm/ondes-meca/application-1-correction.pdf'}, {enonce:'docs/2bac/sm/ondes-meca/application-2.pdf', correction:'docs/2bac/sm/ondes-meca/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/ondes-meca/travail-1.pdf', correction:'docs/2bac/sm/ondes-meca/travail-1-correction.pdf'}, {enonce:'docs/2bac/sm/ondes-meca/travail-2.pdf', correction:'docs/2bac/sm/ondes-meca/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/sm/ondes-meca/entrainement-1.pdf', correction:'docs/2bac/sm/ondes-meca/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/sm/ondes-meca/entrainement-2.pdf', correction:'docs/2bac/sm/ondes-meca/entrainement-2-correction.pdf'} ]
  },
  '2bac/sm/ondes-perio': {
    cours:[ {enonce:'docs/2bac/sm/ondes-perio/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/sm/ondes-perio/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/sm/ondes-perio/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/sm/ondes-perio/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/sm/ondes-perio/application-1.pdf', correction:'docs/2bac/sm/ondes-perio/application-1-correction.pdf'}, {enonce:'docs/2bac/sm/ondes-perio/application-2.pdf', correction:'docs/2bac/sm/ondes-perio/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/ondes-perio/travail-1.pdf', correction:'docs/2bac/sm/ondes-perio/travail-1-correction.pdf'}, {enonce:'docs/2bac/sm/ondes-perio/travail-2.pdf', correction:'docs/2bac/sm/ondes-perio/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/sm/ondes-perio/entrainement-1.pdf', correction:'docs/2bac/sm/ondes-perio/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/sm/ondes-perio/entrainement-2.pdf', correction:'docs/2bac/sm/ondes-perio/entrainement-2-correction.pdf'} ]
  },
  '2bac/sm/lentes': {
    court:true, // leçon d'introduction : une série d'application, une série de travail
    cours:[ {enonce:'docs/2bac/sm/lentes/cours-1.pdf', titre:'version illustrée'} ],
    resume:[ {enonce:'docs/2bac/sm/lentes/resume-1.pdf', titre:'manuscrit'} ],
    application:[ {enonce:'docs/2bac/sm/lentes/application-1.pdf', correction:'docs/2bac/sm/lentes/application-1-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/lentes/travail-1.pdf', correction:'docs/2bac/sm/lentes/travail-1-correction.pdf'} ]
  },
  '2bac/sm/suivi-temp': {
    cours:[ {enonce:'docs/2bac/sm/suivi-temp/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/sm/suivi-temp/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/sm/suivi-temp/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/sm/suivi-temp/resume-2.pdf', titre:'formulaire illustré'} ],
    application:[ {enonce:'docs/2bac/sm/suivi-temp/application-1.pdf', correction:'docs/2bac/sm/suivi-temp/application-1-correction.pdf'}, {enonce:'docs/2bac/sm/suivi-temp/application-2.pdf', correction:'docs/2bac/sm/suivi-temp/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/suivi-temp/travail-1.pdf', correction:'docs/2bac/sm/suivi-temp/travail-1-correction.pdf'}, {enonce:'docs/2bac/sm/suivi-temp/travail-2.pdf', correction:'docs/2bac/sm/suivi-temp/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/sm/suivi-temp/entrainement-1.pdf', correction:'docs/2bac/sm/suivi-temp/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/sm/suivi-temp/entrainement-2.pdf', correction:'docs/2bac/sm/suivi-temp/entrainement-2-correction.pdf'} ]
  },
  '2bac/sm/evolution': {
    cours:[ {enonce:'docs/2bac/sm/evolution/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/sm/evolution/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/sm/evolution/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/sm/evolution/resume-2.pdf', titre:'formulaire illustré'} ],
    application:[ {enonce:'docs/2bac/sm/evolution/application-1.pdf', correction:'docs/2bac/sm/evolution/application-1-correction.pdf'}, {enonce:'docs/2bac/sm/evolution/application-2.pdf', correction:'docs/2bac/sm/evolution/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/evolution/travail-1.pdf', correction:'docs/2bac/sm/evolution/travail-1-correction.pdf'}, {enonce:'docs/2bac/sm/evolution/travail-2.pdf', correction:'docs/2bac/sm/evolution/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/sm/evolution/entrainement-1.pdf', correction:'docs/2bac/sm/evolution/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/sm/evolution/entrainement-2.pdf', correction:'docs/2bac/sm/evolution/entrainement-2-correction.pdf'} ]
  },
  '2bac/sm/piles': {
    cours:[ {enonce:'docs/2bac/sm/piles/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/sm/piles/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/sm/piles/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/sm/piles/resume-2.pdf', titre:'formulaire illustré'} ],
    application:[ {enonce:'docs/2bac/sm/piles/application-1.pdf', correction:'docs/2bac/sm/piles/application-1-correction.pdf'}, {enonce:'docs/2bac/sm/piles/application-2.pdf', correction:'docs/2bac/sm/piles/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/piles/travail-1.pdf', correction:'docs/2bac/sm/piles/travail-1-correction.pdf'}, {enonce:'docs/2bac/sm/piles/travail-2.pdf', correction:'docs/2bac/sm/piles/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/sm/piles/entrainement-1.pdf', correction:'docs/2bac/sm/piles/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/sm/piles/entrainement-2.pdf', correction:'docs/2bac/sm/piles/entrainement-2-correction.pdf'} ]
  },
  '2bac/sm/forcees': {
    cours:[ {enonce:'docs/2bac/sm/forcees/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/sm/forcees/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/sm/forcees/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/sm/forcees/resume-2.pdf', titre:'formulaire illustré'} ],
    application:[ {enonce:'docs/2bac/sm/forcees/application-1.pdf', correction:'docs/2bac/sm/forcees/application-1-correction.pdf'}, {enonce:'docs/2bac/sm/forcees/application-2.pdf', correction:'docs/2bac/sm/forcees/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/forcees/travail-1.pdf', correction:'docs/2bac/sm/forcees/travail-1-correction.pdf'}, {enonce:'docs/2bac/sm/forcees/travail-2.pdf', correction:'docs/2bac/sm/forcees/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/sm/forcees/entrainement-1.pdf', correction:'docs/2bac/sm/forcees/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/sm/forcees/entrainement-2.pdf', correction:'docs/2bac/sm/forcees/entrainement-2-correction.pdf'} ]
  },
  '2bac/sm/deux-sens': {
    cours:[ {enonce:'docs/2bac/sm/deux-sens/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/sm/deux-sens/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/sm/deux-sens/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/sm/deux-sens/resume-2.pdf', titre:'formulaire illustré'} ],
    application:[ {enonce:'docs/2bac/sm/deux-sens/application-1.pdf', correction:'docs/2bac/sm/deux-sens/application-1-correction.pdf'}, {enonce:'docs/2bac/sm/deux-sens/application-2.pdf', correction:'docs/2bac/sm/deux-sens/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/deux-sens/travail-1.pdf', correction:'docs/2bac/sm/deux-sens/travail-1-correction.pdf'}, {enonce:'docs/2bac/sm/deux-sens/travail-2.pdf', correction:'docs/2bac/sm/deux-sens/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/sm/deux-sens/entrainement-1.pdf', correction:'docs/2bac/sm/deux-sens/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/sm/deux-sens/entrainement-2.pdf', correction:'docs/2bac/sm/deux-sens/entrainement-2-correction.pdf'} ]
  },
  '2bac/sm/onde-lum': {
    cours:[ {enonce:'docs/2bac/sm/onde-lum/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/sm/onde-lum/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/sm/onde-lum/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/sm/onde-lum/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/sm/onde-lum/application-1.pdf', correction:'docs/2bac/sm/onde-lum/application-1-correction.pdf'}, {enonce:'docs/2bac/sm/onde-lum/application-2.pdf', correction:'docs/2bac/sm/onde-lum/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/onde-lum/travail-1.pdf', correction:'docs/2bac/sm/onde-lum/travail-1-correction.pdf'}, {enonce:'docs/2bac/sm/onde-lum/travail-2.pdf', correction:'docs/2bac/sm/onde-lum/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/sm/onde-lum/entrainement-1.pdf', correction:'docs/2bac/sm/onde-lum/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/sm/onde-lum/entrainement-2.pdf', correction:'docs/2bac/sm/onde-lum/entrainement-2-correction.pdf'} ]
  },
  '2bac/sm/rc': {
    cours:[ {enonce:'docs/2bac/sm/rc/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/sm/rc/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/sm/rc/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/sm/rc/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/sm/rc/application-1.pdf', correction:'docs/2bac/sm/rc/application-1-correction.pdf'}, {enonce:'docs/2bac/sm/rc/application-2.pdf', correction:'docs/2bac/sm/rc/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/rc/travail-1.pdf', correction:'docs/2bac/sm/rc/travail-1-correction.pdf'}, {enonce:'docs/2bac/sm/rc/travail-2.pdf', correction:'docs/2bac/sm/rc/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/sm/rc/entrainement-1.pdf', correction:'docs/2bac/sm/rc/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/sm/rc/entrainement-2.pdf', correction:'docs/2bac/sm/rc/entrainement-2-correction.pdf'} ]
  },
  '2bac/pc/rl': {
    cours:[ {enonce:'docs/2bac/pc/rl/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/pc/rl/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/pc/rl/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/pc/rl/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/pc/rl/application-1.pdf', correction:'docs/2bac/pc/rl/application-1-correction.pdf'}, {enonce:'docs/2bac/pc/rl/application-2.pdf', correction:'docs/2bac/pc/rl/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/rl/travail-1.pdf', correction:'docs/2bac/pc/rl/travail-1-correction.pdf'}, {enonce:'docs/2bac/pc/rl/travail-2.pdf', correction:'docs/2bac/pc/rl/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/pc/rl/entrainement-1.pdf', correction:'docs/2bac/pc/rl/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/pc/rl/entrainement-2.pdf', correction:'docs/2bac/pc/rl/entrainement-2-correction.pdf'} ]
  },
  '2bac/pc/radioactivite': {
    cours:[ {enonce:'docs/2bac/pc/radioactivite/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/pc/radioactivite/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/pc/radioactivite/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/pc/radioactivite/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/pc/radioactivite/application-1.pdf', correction:'docs/2bac/pc/radioactivite/application-1-correction.pdf'}, {enonce:'docs/2bac/pc/radioactivite/application-2.pdf', correction:'docs/2bac/pc/radioactivite/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/radioactivite/travail-1.pdf', correction:'docs/2bac/pc/radioactivite/travail-1-correction.pdf'}, {enonce:'docs/2bac/pc/radioactivite/travail-2.pdf', correction:'docs/2bac/pc/radioactivite/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/pc/radioactivite/entrainement-1.pdf', correction:'docs/2bac/pc/radioactivite/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/pc/radioactivite/entrainement-2.pdf', correction:'docs/2bac/pc/radioactivite/entrainement-2-correction.pdf'} ]
  },
  '2bac/pc/noyaux': {
    cours:[ {enonce:'docs/2bac/pc/noyaux/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/pc/noyaux/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/pc/noyaux/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/pc/noyaux/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/pc/noyaux/application-1.pdf', correction:'docs/2bac/pc/noyaux/application-1-correction.pdf'}, {enonce:'docs/2bac/pc/noyaux/application-2.pdf', correction:'docs/2bac/pc/noyaux/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/noyaux/travail-1.pdf', correction:'docs/2bac/pc/noyaux/travail-1-correction.pdf'}, {enonce:'docs/2bac/pc/noyaux/travail-2.pdf', correction:'docs/2bac/pc/noyaux/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/pc/noyaux/entrainement-1.pdf', correction:'docs/2bac/pc/noyaux/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/pc/noyaux/entrainement-2.pdf', correction:'docs/2bac/pc/noyaux/entrainement-2-correction.pdf'} ]
  },
  '2bac/pc/rlc': {
    cours:[ {enonce:'docs/2bac/pc/rlc/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/pc/rlc/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/pc/rlc/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/pc/rlc/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/pc/rlc/application-1.pdf', correction:'docs/2bac/pc/rlc/application-1-correction.pdf'}, {enonce:'docs/2bac/pc/rlc/application-2.pdf', correction:'docs/2bac/pc/rlc/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/rlc/travail-1.pdf', correction:'docs/2bac/pc/rlc/travail-1-correction.pdf'}, {enonce:'docs/2bac/pc/rlc/travail-2.pdf', correction:'docs/2bac/pc/rlc/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/pc/rlc/entrainement-1.pdf', correction:'docs/2bac/pc/rlc/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/pc/rlc/entrainement-2.pdf', correction:'docs/2bac/pc/rlc/entrainement-2-correction.pdf'} ]
  },
  '2bac/pc/newton': {
    cours:[ {enonce:'docs/2bac/pc/newton/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/pc/newton/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/pc/newton/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/pc/newton/resume-2.pdf', titre:'formulaire illustré'} ],
    application:[ {enonce:'docs/2bac/pc/newton/application-1.pdf', correction:'docs/2bac/pc/newton/application-1-correction.pdf'}, {enonce:'docs/2bac/pc/newton/application-2.pdf', correction:'docs/2bac/pc/newton/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/newton/travail-1.pdf', correction:'docs/2bac/pc/newton/travail-1-correction.pdf'}, {enonce:'docs/2bac/pc/newton/travail-2.pdf', correction:'docs/2bac/pc/newton/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/pc/newton/entrainement-1.pdf', correction:'docs/2bac/pc/newton/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/pc/newton/entrainement-2.pdf', correction:'docs/2bac/pc/newton/entrainement-2-correction.pdf'} ]
  },
  '2bac/pc/modulation': {
    cours:[ {enonce:'docs/2bac/pc/modulation/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/pc/modulation/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/pc/modulation/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/pc/modulation/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/pc/modulation/application-1.pdf', correction:'docs/2bac/pc/modulation/application-1-correction.pdf'}, {enonce:'docs/2bac/pc/modulation/application-2.pdf', correction:'docs/2bac/pc/modulation/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/modulation/travail-1.pdf', correction:'docs/2bac/pc/modulation/travail-1-correction.pdf'}, {enonce:'docs/2bac/pc/modulation/travail-2.pdf', correction:'docs/2bac/pc/modulation/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/pc/modulation/entrainement-1.pdf', correction:'docs/2bac/pc/modulation/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/pc/modulation/entrainement-2.pdf', correction:'docs/2bac/pc/modulation/entrainement-2-correction.pdf'} ]
  },
  '2bac/sm/rl': {
    cours:[ {enonce:'docs/2bac/sm/rl/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/sm/rl/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/sm/rl/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/sm/rl/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/sm/rl/application-1.pdf', correction:'docs/2bac/sm/rl/application-1-correction.pdf'}, {enonce:'docs/2bac/sm/rl/application-2.pdf', correction:'docs/2bac/sm/rl/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/rl/travail-1.pdf', correction:'docs/2bac/sm/rl/travail-1-correction.pdf'}, {enonce:'docs/2bac/sm/rl/travail-2.pdf', correction:'docs/2bac/sm/rl/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/sm/rl/entrainement-1.pdf', correction:'docs/2bac/sm/rl/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/sm/rl/entrainement-2.pdf', correction:'docs/2bac/sm/rl/entrainement-2-correction.pdf'} ]
  },
  '2bac/sm/rlc': {
    cours:[ {enonce:'docs/2bac/sm/rlc/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/sm/rlc/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/sm/rlc/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/sm/rlc/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/sm/rlc/application-1.pdf', correction:'docs/2bac/sm/rlc/application-1-correction.pdf'}, {enonce:'docs/2bac/sm/rlc/application-2.pdf', correction:'docs/2bac/sm/rlc/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/rlc/travail-1.pdf', correction:'docs/2bac/sm/rlc/travail-1-correction.pdf'}, {enonce:'docs/2bac/sm/rlc/travail-2.pdf', correction:'docs/2bac/sm/rlc/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/sm/rlc/entrainement-1.pdf', correction:'docs/2bac/sm/rlc/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/sm/rlc/entrainement-2.pdf', correction:'docs/2bac/sm/rlc/entrainement-2-correction.pdf'} ]
  },
  '2bac/sm/modulation': {
    cours:[ {enonce:'docs/2bac/sm/modulation/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/sm/modulation/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/sm/modulation/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/sm/modulation/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/sm/modulation/application-1.pdf', correction:'docs/2bac/sm/modulation/application-1-correction.pdf'}, {enonce:'docs/2bac/sm/modulation/application-2.pdf', correction:'docs/2bac/sm/modulation/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/modulation/travail-1.pdf', correction:'docs/2bac/sm/modulation/travail-1-correction.pdf'}, {enonce:'docs/2bac/sm/modulation/travail-2.pdf', correction:'docs/2bac/sm/modulation/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/sm/modulation/entrainement-1.pdf', correction:'docs/2bac/sm/modulation/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/sm/modulation/entrainement-2.pdf', correction:'docs/2bac/sm/modulation/entrainement-2-correction.pdf'} ]
  },
  '2bac/sm/rlc-force': {
    cours:[ {enonce:'docs/2bac/sm/rlc-force/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/sm/rlc-force/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/sm/rlc-force/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/sm/rlc-force/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/sm/rlc-force/application-1.pdf', correction:'docs/2bac/sm/rlc-force/application-1-correction.pdf'}, {enonce:'docs/2bac/sm/rlc-force/application-2.pdf', correction:'docs/2bac/sm/rlc-force/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/rlc-force/travail-1.pdf', correction:'docs/2bac/sm/rlc-force/travail-1-correction.pdf'}, {enonce:'docs/2bac/sm/rlc-force/travail-2.pdf', correction:'docs/2bac/sm/rlc-force/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/sm/rlc-force/entrainement-1.pdf', correction:'docs/2bac/sm/rlc-force/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/sm/rlc-force/entrainement-2.pdf', correction:'docs/2bac/sm/rlc-force/entrainement-2-correction.pdf'} ]
  },
  '2bac/sm/radioactivite': {
    cours:[ {enonce:'docs/2bac/sm/radioactivite/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/sm/radioactivite/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/sm/radioactivite/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/sm/radioactivite/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/sm/radioactivite/application-1.pdf', correction:'docs/2bac/sm/radioactivite/application-1-correction.pdf'}, {enonce:'docs/2bac/sm/radioactivite/application-2.pdf', correction:'docs/2bac/sm/radioactivite/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/radioactivite/travail-1.pdf', correction:'docs/2bac/sm/radioactivite/travail-1-correction.pdf'}, {enonce:'docs/2bac/sm/radioactivite/travail-2.pdf', correction:'docs/2bac/sm/radioactivite/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/sm/radioactivite/entrainement-1.pdf', correction:'docs/2bac/sm/radioactivite/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/sm/radioactivite/entrainement-2.pdf', correction:'docs/2bac/sm/radioactivite/entrainement-2-correction.pdf'} ]
  },
  '2bac/sm/noyaux': {
    cours:[ {enonce:'docs/2bac/sm/noyaux/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/sm/noyaux/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/sm/noyaux/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/sm/noyaux/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/sm/noyaux/application-1.pdf', correction:'docs/2bac/sm/noyaux/application-1-correction.pdf'}, {enonce:'docs/2bac/sm/noyaux/application-2.pdf', correction:'docs/2bac/sm/noyaux/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/noyaux/travail-1.pdf', correction:'docs/2bac/sm/noyaux/travail-1-correction.pdf'}, {enonce:'docs/2bac/sm/noyaux/travail-2.pdf', correction:'docs/2bac/sm/noyaux/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/sm/noyaux/entrainement-1.pdf', correction:'docs/2bac/sm/noyaux/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/sm/noyaux/entrainement-2.pdf', correction:'docs/2bac/sm/noyaux/entrainement-2-correction.pdf'} ]
  },
  '2bac/sm/equilibre': {
    cours:[ {enonce:'docs/2bac/sm/equilibre/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/sm/equilibre/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/sm/equilibre/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/sm/equilibre/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/sm/equilibre/application-1.pdf', correction:'docs/2bac/sm/equilibre/application-1-correction.pdf'}, {enonce:'docs/2bac/sm/equilibre/application-2.pdf', correction:'docs/2bac/sm/equilibre/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/equilibre/travail-1.pdf', correction:'docs/2bac/sm/equilibre/travail-1-correction.pdf'}, {enonce:'docs/2bac/sm/equilibre/travail-2.pdf', correction:'docs/2bac/sm/equilibre/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/sm/equilibre/entrainement-1.pdf', correction:'docs/2bac/sm/equilibre/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/sm/equilibre/entrainement-2.pdf', correction:'docs/2bac/sm/equilibre/entrainement-2-correction.pdf'} ]
  },
  '2bac/pc/equilibre': {
    cours:[ {enonce:'docs/2bac/pc/equilibre/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/pc/equilibre/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/pc/equilibre/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/pc/equilibre/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/pc/equilibre/application-1.pdf', correction:'docs/2bac/pc/equilibre/application-1-correction.pdf'}, {enonce:'docs/2bac/pc/equilibre/application-2.pdf', correction:'docs/2bac/pc/equilibre/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/equilibre/travail-1.pdf', correction:'docs/2bac/pc/equilibre/travail-1-correction.pdf'}, {enonce:'docs/2bac/pc/equilibre/travail-2.pdf', correction:'docs/2bac/pc/equilibre/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/pc/equilibre/entrainement-1.pdf', correction:'docs/2bac/pc/equilibre/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/pc/equilibre/entrainement-2.pdf', correction:'docs/2bac/pc/equilibre/entrainement-2-correction.pdf'} ]
  },
  '2bac/pc/acidobase': {
    cours:[ {enonce:'docs/2bac/pc/acidobase/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/pc/acidobase/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/pc/acidobase/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/pc/acidobase/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/pc/acidobase/application-1.pdf', correction:'docs/2bac/pc/acidobase/application-1-correction.pdf'}, {enonce:'docs/2bac/pc/acidobase/application-2.pdf', correction:'docs/2bac/pc/acidobase/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/acidobase/travail-1.pdf', correction:'docs/2bac/pc/acidobase/travail-1-correction.pdf'}, {enonce:'docs/2bac/pc/acidobase/travail-2.pdf', correction:'docs/2bac/pc/acidobase/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/pc/acidobase/entrainement-1.pdf', correction:'docs/2bac/pc/acidobase/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/pc/acidobase/entrainement-2.pdf', correction:'docs/2bac/pc/acidobase/entrainement-2-correction.pdf'} ]
  },
  '2bac/pc/dosage': {
    cours:[ {enonce:'docs/2bac/pc/dosage/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/pc/dosage/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/pc/dosage/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/pc/dosage/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/pc/dosage/application-1.pdf', correction:'docs/2bac/pc/dosage/application-1-correction.pdf'}, {enonce:'docs/2bac/pc/dosage/application-2.pdf', correction:'docs/2bac/pc/dosage/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/pc/dosage/travail-1.pdf', correction:'docs/2bac/pc/dosage/travail-1-correction.pdf'}, {enonce:'docs/2bac/pc/dosage/travail-2.pdf', correction:'docs/2bac/pc/dosage/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/pc/dosage/entrainement-1.pdf', correction:'docs/2bac/pc/dosage/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/pc/dosage/entrainement-2.pdf', correction:'docs/2bac/pc/dosage/entrainement-2-correction.pdf'} ]
  },
  '2bac/sm/dosage': {
    cours:[ {enonce:'docs/2bac/sm/dosage/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/sm/dosage/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/sm/dosage/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/sm/dosage/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/sm/dosage/application-1.pdf', correction:'docs/2bac/sm/dosage/application-1-correction.pdf'}, {enonce:'docs/2bac/sm/dosage/application-2.pdf', correction:'docs/2bac/sm/dosage/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/dosage/travail-1.pdf', correction:'docs/2bac/sm/dosage/travail-1-correction.pdf'}, {enonce:'docs/2bac/sm/dosage/travail-2.pdf', correction:'docs/2bac/sm/dosage/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/sm/dosage/entrainement-1.pdf', correction:'docs/2bac/sm/dosage/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/sm/dosage/entrainement-2.pdf', correction:'docs/2bac/sm/dosage/entrainement-2-correction.pdf'} ]
  },
  '2bac/sm/acidobase': {
    cours:[ {enonce:'docs/2bac/sm/acidobase/cours-1.pdf', titre:'version illustrée'}, {enonce:'docs/2bac/sm/acidobase/cours-2.pdf', titre:'version activités'} ],
    resume:[ {enonce:'docs/2bac/sm/acidobase/resume-1.pdf', titre:'manuscrit'}, {enonce:'docs/2bac/sm/acidobase/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/2bac/sm/acidobase/application-1.pdf', correction:'docs/2bac/sm/acidobase/application-1-correction.pdf'}, {enonce:'docs/2bac/sm/acidobase/application-2.pdf', correction:'docs/2bac/sm/acidobase/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/2bac/sm/acidobase/travail-1.pdf', correction:'docs/2bac/sm/acidobase/travail-1-correction.pdf'}, {enonce:'docs/2bac/sm/acidobase/travail-2.pdf', correction:'docs/2bac/sm/acidobase/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/2bac/sm/acidobase/entrainement-1.pdf', correction:'docs/2bac/sm/acidobase/entrainement-1-correction.pdf'}, {enonce:'docs/2bac/sm/acidobase/entrainement-2.pdf', correction:'docs/2bac/sm/acidobase/entrainement-2-correction.pdf'} ]
  },
  '1bac/sm/travail': {
    cours:[ {enonce:'docs/1bac/sm/travail/cours-1.pdf', titre:'version illustrée'},
            {enonce:'docs/1bac/sm/travail/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/sm/travail/resume-1.pdf', titre:'manuscrit'},
             {enonce:'docs/1bac/sm/travail/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/sm/travail/application-1.pdf', correction:'docs/1bac/sm/travail/application-1-correction.pdf'}, {enonce:'docs/1bac/sm/travail/application-2.pdf', correction:'docs/1bac/sm/travail/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/sm/travail/travail-1.pdf', correction:'docs/1bac/sm/travail/travail-1-correction.pdf'}, {enonce:'docs/1bac/sm/travail/travail-2.pdf', correction:'docs/1bac/sm/travail/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/sm/travail/entrainement-1.pdf', correction:'docs/1bac/sm/travail/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/sm/travail/entrainement-2.pdf', correction:'docs/1bac/sm/travail/entrainement-2-correction.pdf'} ]
  },
  '1bac/sm/rotation': {
    cours:[ {enonce:'docs/1bac/sm/rotation/cours-1.pdf', titre:'version illustrée'},
            {enonce:'docs/1bac/sm/rotation/cours-2.pdf', titre:'version cahier'} ],
    resume:[ {enonce:'docs/1bac/sm/rotation/resume-1.pdf', titre:'manuscrit'},
             {enonce:'docs/1bac/sm/rotation/resume-2.pdf', titre:'imprimé'} ],
    application:[ {enonce:'docs/1bac/sm/rotation/application-1.pdf', correction:'docs/1bac/sm/rotation/application-1-correction.pdf'}, {enonce:'docs/1bac/sm/rotation/application-2.pdf', correction:'docs/1bac/sm/rotation/application-2-correction.pdf'} ],
    travail:[ {enonce:'docs/1bac/sm/rotation/travail-1.pdf', correction:'docs/1bac/sm/rotation/travail-1-correction.pdf'}, {enonce:'docs/1bac/sm/rotation/travail-2.pdf', correction:'docs/1bac/sm/rotation/travail-2-correction.pdf'} ],
    entrainement:[ {enonce:'docs/1bac/sm/rotation/entrainement-1.pdf', correction:'docs/1bac/sm/rotation/entrainement-1-correction.pdf'}, {enonce:'docs/1bac/sm/rotation/entrainement-2.pdf', correction:'docs/1bac/sm/rotation/entrainement-2-correction.pdf'} ]
  }
};
