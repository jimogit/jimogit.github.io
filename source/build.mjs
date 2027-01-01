// Construit le site : node source/build.mjs (aucune dépendance)
import fs from 'node:fs'; import path from 'node:path'; import {createHash} from 'node:crypto'; import {fileURLToPath} from 'node:url';
const S=path.dirname(fileURLToPath(import.meta.url)), R=path.dirname(S), U='https://jimogit.github.io/';
const D=JSON.parse(fs.readFileSync(S+'/contenu-accueil-et-ia.json','utf8'));
const {projets:P}=await import('./projets.mjs'); const {J}=await import('./parcours.mjs');
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const pair=v=>v==null?['','']:Array.isArray(v)?v:typeof v==='object'?[v.en,v.fr]:[String(v),String(v)];
const nu=s=>s.replace(/(\d) (s|words|mots)(?![a-zà-ÿ])/g,'$1\u00a0$2'); const nb=s=>nu(s).replace(/ ([:;?!»%€])/g,'\u00a0$1').replace(/« /g,'«\u00a0');
const b=v=>{const [e0,f]=pair(v),e=nu(e0),F=nb(f);return e0===f?esc(e):`<x-e>${esc(e)}</x-e><x-f lang="fr">${esc(F)}</x-f>`};
const at=v=>{const [e,f]=pair(v);const q=s=>esc(s).replace(/"/g,'&quot;');return `aria-label="${q(e)}" data-al-en="${q(e)}" data-al-fr="${q(f)}"`};
const css=()=>{let c=fs.readFileSync(S+'/base.css','utf8').replace('.R.lt{',':root{').replace('.R.dk{',':root[data-theme="dark"]{');
return `/* Fichier généré par source/build.mjs */
${[['Barlow','barlow',400],['Barlow','barlow',500],['Barlow','barlow',600],['Barlow','barlow',700],['Barlow Condensed','barlow-condensed',500],['Barlow Condensed','barlow-condensed',700]].map(([n,f,w])=>`@font-face{font-family:'${n}';font-weight:${w};font-display:swap;src:url(../fonts/${f}-latin-${w}-normal.woff2) format('woff2')}`).join('\n')}
${c}
${fs.readFileSync(S+'/site.css','utf8')}`};
const V=createHash('md5').update(css()+fs.readFileSync(S+'/site.js','utf8')).digest('hex').slice(0,8);
const home=t=>`<a class="lk back" href="index.html">← ${b(['Back to home','Retour à l’accueil'])}</a>`;
function page({file,title,desc,og,body,isHome,extraHead=''}){
const url=U+(file==='index.html'?'':file),h=isHome?'':'index.html';
fs.writeFileSync(`${R}/${file}`,`<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<script>(function(d){d.className="js";${isHome?`var h=location.hash,m=/^#(sante|tmocare|replai|fanunit)(\\/|$)/.exec(h);if(m){location.replace((m[1]==='sante'?'allied-health-professional-ai':m[1])+'.html');return}`:''}var l,t;try{l=localStorage.getItem('jma-lang');t=localStorage.getItem('jma-theme')}catch(e){}var q=/[?&]lang=(en|fr)/.exec(location.search);if(q)l=q[1];if(l==='fr'){d.setAttribute('data-lang','fr');d.lang='fr'}if(t==='dark')d.setAttribute('data-theme','dark')})(document.documentElement)</script>
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title[0])}</title>
<meta name="description" content="${esc(desc[0]).replace(/"/g,'&quot;')}">
<meta name="author" content="Jean-Marc Aoun">
<link rel="canonical" href="${url}">
<meta name="color-scheme" content="light dark">
<meta name="theme-color" content="#F1F3EC">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Jean-Marc Aoun">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title[0])}">
<meta property="og:description" content="${esc(desc[0]).replace(/"/g,'&quot;')}">
<meta property="og:image" content="${U}og/${og}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="img/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="img/apple-touch-icon.png">
<link rel="preload" href="fonts/barlow-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="fonts/barlow-condensed-latin-700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/site.css?v=${V}">
${extraHead}</head>
<body class="R" data-t-en="${esc(title[0])}" data-t-fr="${esc(title[1])}">
<a class="skip" href="#main">${b(['Skip to content','Aller au contenu'])}</a>
<div class="w">
<header><a class="nm" href="index.html">Jean-Marc Aoun</a><nav ${at(['Main','Navigation principale'])}><a href="${h}#projects">${b(D.t.projects)}</a><a href="${h}#cv">${b(D.t.cv)}</a><a href="#contact">${b(D.t.contact)}</a></nav><span class="tg"><button type="button" id="lang" aria-label="Passer en français">FR</button><button type="button" id="theme">Dark</button></span></header>
${body}
<footer id="contact"><strong>Jean-Marc Aoun</strong><span><a href="https://www.linkedin.com/in/jean-marc-aoun-product-manager">LinkedIn</a><a href="mailto:jmarc.aoun@gmail.com">jmarc.aoun@gmail.com</a></span></footer>
</div>
<script src="assets/site.js?v=${V}"></script>
</body>
</html>
`)}
// ---------- briques
const bar=a=>`<div class="bar"><span>${b(a.l)}${a.t?`<small>${b(a.t)}</small>`:''}</span><span class="trk"><i style="width:${a.w}"></i></span><b>${b(a.v)}</b></div>`;
const H=(t,c)=>`<h2 class="H">${b(t)}</h2>${c?`<p class="cap">${b(c)}</p>`:''}`;
const sec=(x,c='')=>`<section class="cs-sec ${c}">${x}</section>`;
const sum=l=>`<div class="cs-sum">${l.map(q=>`<div><h2>${b(q.k)}</h2><p>${b(q.v)}</p></div>`).join('')}</div>`;
const nums=l=>`<div class="nb">${l.map(q=>`<div><strong>${b(q.v)}</strong><span>${b(q.l)}</span></div>`).join('')}</div>`;
const steps=l=>`<ol class="cs-steps${l.length===4?' c4':''}">${l.map((q,i)=>`<li><div class="fig"><strong>${b(q.f)}</strong><span>${b(q.u)}</span></div><div><h3>${i+1}. ${b(q.t)}</h3><p>${b(q.d)}</p></div></li>`).join('')}</ol>`;
const finds=l=>`<div class="fd">${l.map(q=>`<div><strong>${b(q.v)}</strong><p>${b(q.l)}</p></div>`).join('')}</div>`;
const cards=l=>`<div class="fd cd">${l.map(q=>`<div><h3>${b(q[0])}</h3><p>${b(q[1])}</p></div>`).join('')}</div>`;
const two=(a,x,c,y)=>sec(`<div>${H(a)}<ul>${x.map(g=>`<li>${b(g)}</li>`).join('')}</ul></div><div>${H(c)}<ul>${y.map(g=>`<li>${b(g)}</li>`).join('')}</ul></div>`,'cs-two');
const next=l=>`<ol class="nx">${l.map(q=>`<li><b>${b(q.a??q[0])}</b><br>${b(q.b??q[1])}</li>`).join('')}</ol>`;
const scroll=(x,l)=>`<div class="sx" tabindex="0" role="region" ${at(l)}>${x}</div>`;
const head=(k,t,l,cta='')=>`<div class="cs-head"><p class="kick">${b(k)}</p><h1>${b(t)}</h1><p class="lede">${b(l)}</p>${cta}</div>`;
const files=['allied-health-professional-ai.html','tmocare.html','replai.html','fanunit.html'];
const names=['Allied Health Professional AI','TMO Care','ReplAI stats','Fanunit'];
const nav=i=>{const n=(i+1)%4;return `<nav class="pn" ${at(['Projects','Projets'])}>${home()}<a class="lk" href="${files[n]}">${b(['Next project: ','Projet suivant\u00a0: '])}${names[n]} →</a></nav>`};
// ---------- chapitres : sur téléphone, un seul est affiché à la fois (menu fixe en bas) ; sur grand écran, tout se suit
const subs=l=>`<nav class="sb" ${at(['In this chapter','Dans ce chapitre'])}>${l.map((t,i)=>`<button type="button" data-go="${i}"${i?'':' class="on" aria-current="true"'}>${b(t)}</button>`).join('')}</nav>`;
const su=(i,x,on=!i)=>`<div class="su${on?' on':''}" data-su="${i}">${x}</div>`;
const ch=(id,x,on)=>`<div class="ch${on?' on':''}" data-ch="${id}">${x}</div>`;
const menu=l=>`<div class="nxw"><button type="button" class="btn nxt"><span>${b(['Next','Ensuite'])}</span><b></b></button></div><nav class="mnu" ${at(['Chapters','Chapitres'])}>${l.map(([id,t],i)=>`<a href="#${id}" data-tab="${id}"${i?'':' class="on" aria-current="true"'}>${b(t)}</a>`).join('')}</nav>`;
const CH=[
[['summary',['Summary','Résumé'],[0]],['method',['Method','Méthode'],[1,2],[['Seven steps','Sept étapes'],['Library','Bibliothèque']]],['one-test',['One test','Un test'],[3]],['results',['Results','Résultats'],[4,5,6,7,8,9],[['Bench','Banc'],['Ranking','Classement'],['Final','Finale'],['Pass mark','Critère'],['Lessons','Leçons'],['Blind spots','Angles morts']]],['product',['Product','Produit'],[10,11,12,13],[['What it writes','Ce qu’il rédige'],['Three prompts','Trois consignes'],['First use','Premier usage'],['Sources','Sources']]],['limits',['Limits','Limites'],[14,15],[['Safeguards','Garde-fous'],['What comes next','La suite']]]],
[['summary',['Summary','Résumé'],[0]],['journey',['Journey','Parcours'],[1]],['app',['App','L’app'],[2]],['decisions',['Decisions','Décisions'],[3]],['technical',['Technical','Technique'],[4,5]]],
[['summary',['Summary','Résumé'],[0]],['app',['App','L’app'],[1,2],[['On the sideline','Au bord du terrain'],['What is live','Livré']]],['points',['Points','Points'],[3]],['story',['Story','Histoire'],[4]],['technical',['Technical','Technique'],[5,6]]],
[['summary',['Summary','Résumé'],[0]],['app',['App','L’app'],[1,2]],['decisions',['Decisions','Décisions'],[3]],['lessons',['Lessons','Leçons'],[4]],['technical',['Technical','Technique'],[5]]]];
const wrap=(i,x)=>{const [hd,...S0]=x.split(/(?=<section class="cs-sec)/),c=CH[i];
if(c.flatMap(q=>q[2]).join()!==S0.map((_,k)=>k).join())throw Error('Chapitres incomplets : '+files[i]);
return `<main class="cs" id="main"><div class="ctx">${home()}<b>${names[i]}</b></div>${c.map(([id,,l,sl],k)=>{let y=l.map((n,j)=>sl?su(j,S0[n]):S0[n]).join('');if(k&&!y.includes(` id="${id}"`))y=y.replace('<section class="',`<section id="${id}" class="`);return ch(id,(k?'':hd)+(sl?subs(sl):'')+y,!k)}).join('')}${menu(c)}${nav(i)}</main>`};
// ---------- accueil
const court=fs.readFileSync(S+'/terrain.svg','utf8');
const pl=(p,i)=>`<button type="button" class="${i<5?'pl':'bn'}${i===3?' on':''}" data-sk="${i}" aria-pressed="${i===3}"${i<5?` style="left:${p.x};top:${p.y}"`:''}><i>${p.n}</i><em>${b(p.t)}</em></button>`;
const X='<svg viewBox="0 0 26 26" aria-hidden="true"><path d="M5 6L21 20M20 5L6 21"/></svg>';
const accueil=`<main id="main"><div class="ch on" data-ch="profile">
<div class="sh">${D.sheet.map(q=>`<div><small>${b(q.k)}</small><b>${b(q.v)}</b></div>`).join('')}</div>
<section class="hero"><div><h1>${b(D.t.h1)}</h1><p class="bio">${b(D.t.bio)}</p><p class="cta"><a class="btn" href="#projects">${b(['Explore the projects','Explorer les projets'])} <span aria-hidden="true">↓</span></a></p></div>
<div><div class="ct">${court}${D.five.map(pl).join('')}</div><div class="bnc">${D.bench.map((p,i)=>pl(p,i+5)).join('')}</div><p class="cap">${b(D.ctD)}</p></div></section></div>
<div class="ch" data-ch="sheet"><section id="sheet">${H(D.bxT,D.mD)}${scroll(`<table class="bx"><thead><tr><th scope="col" style="width:6%">${b(D.noL)}</th><th scope="col" style="width:21%;text-align:left">${b(D.t.skills)}</th>${D.cols.map(k=>`<th scope="col" style="width:11%">${b(k.n).replace(/AP-HP/g,'<span class="nw">AP-HP</span>')}<small>${b(k.d)}</small></th>`).join('')}<th scope="col">Total</th></tr></thead><tbody>${D.mx.map((r,i)=>`<tr data-r="${i}"${i===3?' class="sel"':''}><td class="n">${r.n}</td><th scope="row">${b(r.l)}</th>${r.cells.map((k,j)=>`<td>${k?`<button type="button" data-c="${i}-${j}"${i===3&&j===0?' class="on"':''} aria-pressed="${i===3&&j===0}" ${at(k.al)}>${X}</button>`:''}</td>`).join('')}<td class="n">${r.tot}</td></tr>`).join('')}</tbody></table>`,['Skills by project','Compétences par projet'])}
<div class="evs" aria-live="polite">${D.mx.flatMap((r,i)=>r.cells.map((k,j)=>k?`<div class="ev" data-e="${i}-${j}"${i===3&&j===0?'':' hidden'}><div><h3>${b(k.l)}</h3><p class="mu">${b(k.n)}</p></div><p class="ex">${b(k.x)}</p></div>`:'')).join('')}</div></section></div>
<div class="ch" data-ch="projects"><section id="projects" class="top">${H(D.t.projects)}<div class="mt">${D.games.map((p,i)=>`<article><div class="bd"><div><p class="st">${b(p.status)}</p><h3><a href="${files[i]}">${b(p.name)}</a></h3></div><div><div class="sc">${b(p.big)}</div><small>${b(p.bigL)}</small></div></div><div class="in"><p class="mu">${b(p.role)}. ${b(p.when)}.</p><p class="ln">${b(p.line)}</p><p class="more">${b(p.text)}</p><div class="dec more"><b>${b(D.decT)}</b>${b(p.dec)}</div><a class="btn go" href="${files[i]}">${b(['Explore','Explorer'])}<span class="sr"> ${b(p.name)}</span> <span aria-hidden="true">→</span></a></div></article>`).join('')}</div></section></div>
<div class="ch" data-ch="cv"><section id="cv" class="top">${H(D.qT)}${subs([...D.quarters.map(q=>q.k),D.otT])}<div class="q4"><div class="ot su" data-su="4"><b class="clk" aria-hidden="true">0:00</b><div><h3>${b(D.otT)}</h3><p>${b(D.otX)}</p></div></div>${D.quarters.map((q,n)=>`<div class="su${n?'':' on'}" data-su="${n}"><div class="qh"><b>${b(q.k)}</b><span>${b(q.d)}</span></div>${q.items.map(e=>`<div class="e"><b>${b(e.role)}</b><small>${b(e.org)}${pair(e.when)[0]?'<br>'+b(e.when):''}</small>${b(e.text)}${e.li.map(z=>{const k=names.indexOf(pair(z.a)[0]);return `<p class="li"><strong>${k>=0?`<a href="${files[k]}">${b(z.a)}</a>`:b(z.a)}</strong>${pair(z.b)[0]?'<br>'+b(z.b):''}</p>`}).join('')}</div>`).join('')}</div>`).join('')}</div></section></div>${menu([['profile',['Profile','Profil']],['projects',D.t.projects],['sheet',D.t.skills],['cv',['Career','Parcours']]])}</main>`;
page({file:'index.html',og:'accueil',isHome:true,title:['Jean-Marc Aoun – Senior AI Product Manager','Jean-Marc Aoun – Senior AI Product Manager'],desc:['Jean-Marc Aoun, Senior AI Product Manager in Île-de-France. From a real need to a product people use. Four projects: Allied Health Professional AI, TMO Care, ReplAI stats and Fanunit.'],body:accueil,
extraHead:`<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'Person',name:'Jean-Marc Aoun',jobTitle:'Senior AI Product Manager',url:U,address:{'@type':'PostalAddress',addressRegion:'Île-de-France',addressCountry:'FR'},sameAs:['https://www.linkedin.com/in/jean-marc-aoun-product-manager']})}</script>\n`});
// ---------- le parcours d'un test
const jh=t=>`<h3 class="h3">${b(t)}</h3>`;
const parcours=()=>`<section class="cs-sec" id="one-test">${H(J.t,J.d)}${subs([['1. Case','1. Cas'],['2. Sheet','2. Fiche'],['3. Answer','3. Réponse'],['4. Reviews','4. Relectures'],['5. Versions','5. Versions'],['6. Today','6. Aujourd’hui']])}
<div class="n2"><div class="su on" data-su="0">${jh(J.cT)}<p class="qt">${b(J.c)}</p><p class="cap">${b(J.cN)}</p></div>
<div class="su" data-su="1">${jh(J.sT)}<dl class="fk">${J.s.map(q=>`<div><dt>${b(q[0])}</dt><dd>${b(q[1])}</dd></div>`).join('')}</dl><p class="cap">${b(J.sN)}</p></div></div>
<div class="jb su" data-su="2">${jh(J.aT)}<p class="cap">${b(J.aW)}</p><div class="an"><p class="qt">${b(J.a[0])}<mark>${b(J.a[1])}</mark>${b(J.a[2])}</p><div><ul class="okl">${J.ok.map(q=>`<li>${b(q)}</li>`).join('')}</ul><div class="dec"><b>${b(J.koT)}</b>${b(J.ko)}</div></div></div></div>
<div class="jb su" data-su="3">${jh(J.rT)}<div class="an rv"><div><table class="vt"><thead><tr>${J.rH.map(h=>`<th scope="col">${b(h)}</th>`).join('')}</tr></thead><tbody>${J.r.map(q=>`<tr><th scope="row">${b(q[0])}</th><td>${q[1]}</td><td${q[1]===q[2]?'':' class="k"'}>${q[2]}</td></tr>`).join('')}<tr><th scope="row">${b(J.rG[0])}</th><td>${b(J.rG[1])}</td><td class="k">${b(J.rG[2])}</td></tr></tbody></table><p class="cap" style="margin-top:10px">${b(J.rN)}</p></div>
<div class="qs"><div><h4>${b(J.q1)}</h4><p class="ex">${b(J.q1x)}</p><p class="cap">${b(J.q1n)}</p></div><div><h4>${b(J.q2)}</h4><p class="ex">${b(J.q2x)}</p><p class="cap">${b(J.q2n)}</p></div></div></div></div>
<div class="jb su" data-su="4">${jh(J.eT)}<p class="cap">${b(J.eD)}</p><ol class="ev4">${J.e.map(q=>`<li><div><b>${b(q[0])}</b><small>${b(q[1])}</small></div><p>${b(q[2])}</p><div class="rs">${q[3].map(([m,n])=>`<span>${m} <strong>${n}/3</strong></span>`).join('')}</div></li>`).join('')}</ol></div>
<div class="jb su" data-su="5">${jh(J.fT)}<p class="big">${b(J.f)}</p><p class="cap" style="margin-top:12px">${b(J.fN)}</p></div></section>`;
// ---------- IA dans le produit : ce que l'assistant rédige, ses trois consignes au banc, son premier usage, les sources
const produit=Q=>sec(H(Q.t,Q.d)+`<div class="n2"><div><p class="big">${b(Q.what)}</p><p style="margin-top:12px">${b(Q.why)}</p></div><div><h3 class="h3">${b(Q.flowT)}</h3>${next(Q.flow)}</div></div>`)
+sec(H(Q.bT,Q.bD)+`<p class="big rule">${b(Q.bRule)}</p><div class="n2"><div>${scroll(`<table class="vt"><thead><tr>${Q.bH.map(h=>`<th scope="col">${b(h)}</th>`).join('')}</tr></thead><tbody>${Q.bR.map(q=>`<tr><th scope="row">${b(q[0])}</th>${q.slice(1).map(v=>`<td>${b(v)}</td>`).join('')}</tr>`).join('')}<tr class="tot"><th scope="row">${b(Q.bV[0])}</th>${Q.bV.slice(1).map((v,i)=>`<td${Q.bK[i]?' class="ko"':''}>${b(v)}</td>`).join('')}</tr></tbody></table>`,Q.bT)}<p class="cap" style="margin-top:10px">${b(Q.bN)}</p></div><div class="qs">${Q.bQ.map(([t,x])=>`<div><h4>${b(t)}</h4><p>${b(x)}</p></div>`).join('')}</div></div>`)
+sec(H(Q.uT,Q.uD)+finds(Q.u)+`<div class="n2" style="padding-top:28px"><div><h3 class="h3">${b(Q.logT)}</h3><p>${b(Q.log)}</p></div><div><h3 class="h3">${b(Q.stT)}</h3><p>${b(Q.st)}</p></div></div>`)
+sec(H(Q.sT,Q.sD)+`<div class="n2"><div><p class="big">${b(Q.sWhat)}</p></div><div><p>${b(Q.sWhy)}</p></div></div>`+`<div style="padding-top:28px">${finds(Q.s)}</div>`+`<div class="n2" style="padding-top:28px"><div><h3 class="h3">${b(Q.sAT)}</h3><p>${b(Q.sA)}</p></div><div><h3 class="h3">${b(Q.sBT)}</h3><p>${b(Q.sB)}</p></div></div>`);
// ---------- IA
const C=D.c,srt=['exp','cit','err','time'];
page({file:files[0],og:'ia',title:['Allied Health Professional AI – Jean-Marc Aoun','Allied Health Professional AI – Jean-Marc Aoun'],desc:['Which AI model can we trust with a patient assessment? 15 models on one test bench, over 6,000 answers scored, a library of 1,107 validated scientific sources. A case study by Jean-Marc Aoun.'],
body:wrap(0,head(C.kicker,C.title,C.lede)+sum(C.sum)+sec(H(D.nT)+nums(D.nums)+`<p class="cap" style="margin-top:10px">${b(D.nD)}</p>`)+sec(H(C.mT)+steps(C.steps))
+sec(H(D.lbT)+`<div class="n2"><div><p class="big">${b(D.lbP)}</p><p style="margin-top:12px">${b(D.lbQ)}</p></div><div><h3 class="h3">${b(D.rcT)}</h3><p class="cap">${b(D.rcD)}</p>${D.recall.map(bar).join('')}<p class="cap" style="margin-top:10px">${b(D.rcN)}</p></div></div>`)
+parcours()
+sec(H(D.evT)+`<div class="n2"><div><h3 class="h3">${b(D.volT)}</h3>${scroll(`<table class="vt"><thead><tr><th scope="col">${b(D.volH.a)}</th><th scope="col">${b(D.volH.b)}</th><th scope="col">${b(D.volH.c)}</th></tr></thead><tbody>${D.vol.map(q=>`<tr class="${q.cls}"><th scope="row">${b(q.a)}<small>${b(q.s)}</small></th><td>${b(q.b)}</td><td>${b(q.c)}</td></tr>`).join('')}</tbody></table>`,D.volT)}</div><div><h3 class="h3">${b(D.topT)}</h3><p class="cap">${b(D.topD)}</p>${D.topics.map(bar).join('')}</div></div>`)
+sec(H(D.lgT,D.sD)+scroll(`<table class="bx lg"><thead><tr><th scope="col" style="width:6%"><span class="sr">${b(['Rank','Rang'])}</span></th><th scope="col" style="width:24%;text-align:left">${b(D.t.model)}</th><th scope="col" style="width:17%">${b(D.t.where)}</th><th scope="col">${b(D.ansT)}</th>${D.sorts.map((h,i)=>`<th scope="col" aria-sort="${i?'none':'descending'}"><button type="button" data-s="${srt[i]}"${i?'':' class="on"'}>${b(h.l)}</button></th>`).join('')}</tr></thead><tbody>${D.sorted.map((m,i)=>`<tr class="${m.cls}" ${srt.map(k=>`data-${k}="${m.raw[k]}"`).join(' ')}><td class="n">${i+1}</td><th scope="row">${b(m.name)}</th><td>${b(m.where)}</td><td>${m.ans}</td><td>${b(m.exp)}</td><td>${b(m.cit)}</td><td>${m.err}</td><td>${b(m.time)}</td></tr>`).join('')}</tbody></table>`,D.lgT))
+sec(H(D.fnT,D.fnD)+scroll(`<table class="vt fn"><thead><tr><th scope="col" style="width:50%"><span class="sr">${b(['Criterion','Critère'])}</span></th><th scope="col">DeepSeek V4.1 Flash</th><th scope="col">Qwen 3.8 27B</th></tr></thead><tbody>${D.fin.map(q=>`<tr><th scope="row">${b(q.l)}<small>${b(q.s)}</small></th><td class="${q.bk}">${b(q.b)}</td><td class="${q.ck}">${b(q.c)}</td></tr>`).join('')}</tbody></table>`,D.fnT)+`<p class="cap" style="margin-top:10px">${b(D.fnN)}</p>`)
+(K=>sec(H(K.t,K.d)+`<p class="big rule">${b(K.rule)}</p><div class="n2"><div><table class="vt"><thead><tr>${K.h.map(h=>`<th scope="col">${b(h)}</th>`).join('')}</tr></thead><tbody>${K.r.map(q=>`<tr><th scope="row">${b(q[0])}</th><td>${q[1]}</td><td>${q[2]}</td></tr>`).join('')}<tr class="tot"><th scope="row">${b(K.v[0])}</th><td class="ko">${b(K.v[1])}</td><td>${b(K.v[2])}</td></tr></tbody></table></div><div class="qs">${[['aT','a'],['bT','b'],['cT','c']].map(([t,x])=>`<div><h4>${b(K[t])}</h4><p>${b(K[x])}</p></div>`).join('')}</div></div>`))(D.crit)
+sec(H(D.fT)+finds(D.finds))
+sec(`<div>${H(C.hT)}<p>${b(C.hP)}</p></div><div><p class="cap">${b(C.hC)}</p>${D.agree.map(bar).join('')}</div>`,'cs-two')
+produit(D.prod)
+two(C.gT,C.guard,C.lT,C.limits)+sec(H(D.nxT)+next(D.next)))});
// ---------- autres projets
P.forEach((p,i)=>page({file:files[i+1],og:p.og,title:p.title,desc:p.desc,body:wrap(i+1,head(p.kick,p.h1,p.lede,p.cta?`<p class="cta">${p.cta.map(([h,t],k)=>`<a class="btn${k?' o':''}" href="${h}">${b(t)}${/^http/.test(h)?' ↗':' →'}</a>`).join('')}</p>`:'')+sum(p.sum)+p.sections.map(s=>({
nums:()=>sec(H(s.t)+nums(s.l)+(s.n?`<p class="cap" style="margin-top:10px">${b(s.n)}</p>`:'')),
steps:()=>sec(H(s.t,s.d)+steps(s.l)), cards:()=>sec(H(s.t,s.d)+cards(s.l)), next:()=>sec(H(s.t,s.d)+next(s.l)), two:()=>two(s.a,s.x,s.b,s.y),
table:()=>sec(H(s.t,s.d)+`<table class="vt ob"><thead><tr>${s.h.map(h=>`<th scope="col">${b(h)}</th>`).join('')}</tr></thead><tbody>${s.l.map(r=>`<tr><th scope="row">${b(r[0])}</th><td>${b(r[1])}</td></tr>`).join('')}</tbody></table>`),
figs:()=>sec(H(s.t,s.d)+`<div class="fg">${s.l.map(f=>`<figure><img src="img/${f[0]}" width="${f[1]}" height="${f[2]}" loading="lazy" ${'alt="'+esc(f[3][0])+'" data-alt-en="'+esc(f[3][0])+'" data-alt-fr="'+esc(f[3][1])+'"'}><figcaption>${b(f[4])}</figcaption></figure>`).join('')}</div>`),
video:()=>sec(H(s.t,s.d)+`<div class="vid"><button type="button" data-yt="${s.id}"><b aria-hidden="true">▶</b><span>${b(s.b)}</span></button></div><p class="cap" style="margin-top:10px">${b(s.n)}</p>`)
}[s.k]())).join(''))}));
fs.mkdirSync(R+'/assets',{recursive:true}); fs.writeFileSync(R+'/assets/site.css',css()); fs.copyFileSync(S+'/site.js',R+'/assets/site.js');
// ---------- renvois et divers
fs.writeFileSync(R+'/sante.html',`<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><title>Allied Health Professional AI – Jean-Marc Aoun</title><meta name="robots" content="noindex"><link rel="icon" href="img/favicon.svg" type="image/svg+xml"><link rel="canonical" href="${U}${files[0]}"><meta http-equiv="refresh" content="0;url=${files[0]}"></head><body><p><a href="${files[0]}">Allied Health Professional AI</a></p></body></html>\n`);
page({file:'404.html',og:'accueil',title:['Page not found – Jean-Marc Aoun','Page introuvable – Jean-Marc Aoun'],desc:['Page not found.'],extraHead:'<base href="/">\n<meta name="robots" content="noindex">\n',body:`<main class="cs" id="main">${head(['404','404'],['Out of bounds.','Balle sortie.'],['This page does not exist, or has moved.','Cette page n’existe pas, ou elle a changé d’adresse.'])}${home()}</main>`});
fs.writeFileSync(R+'/404.html',fs.readFileSync(R+'/404.html','utf8').replace('<base href="/">\n','').replace('<meta charset="utf-8">','<meta charset="utf-8">\n<base href="/">'));
fs.writeFileSync(R+'/sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['',...files].map(f=>`<url><loc>${U}${f}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(R+'/.nojekyll','');
console.log('ok');
