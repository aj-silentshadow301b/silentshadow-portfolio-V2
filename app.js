const tabContent={
  'architecture-info':['PROPOSED MODULAR ARCHITECTURE','The supplied design depicts a UI, analysis engine, detection modules, storage, and reporting. This is a concept map only; no source repository was available to verify these components.'],
  'modules-info':['CONCEPT MODULES FROM YOUR REFERENCE','Dashboard, Threat Analysis, Network Scan, Forensics, Reports, and Settings appear in the supplied visual reference. Treat them as proposed module ideas until checked against project code.'],
  'security-info':['SECURITY MODEL / DESIGN CHECKLIST','A responsible design should define written authorization and scope, isolate tests, minimize stored data, protect evidence, and require human review before actions or reports. These are design recommendations, not verified project features.'],
  'roadmap-info':['ROADMAP / VERIFICATION FIRST','1. Confirm the project name and intended scope. 2. Review the source tree and dependencies. 3. Map implemented modules and test coverage. 4. Document safety boundaries and data handling. 5. Publish a dated roadmap with verified statuses.']
};
document.querySelectorAll('.tab').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(b=>{b.classList.remove('active');b.setAttribute('aria-selected','false')});btn.classList.add('active');btn.setAttribute('aria-selected','true');const [title,text]=tabContent[btn.dataset.tab];document.querySelector('#tab-panel').innerHTML=`<h3>${title}</h3><p>${text}</p>`}));
const nodes={ui:['USER INTERFACE','The supplied concept shows a React interface with dashboard, module navigation, and status panels. The framework and components are not source-verified.'],processing:['PROCESSING LAYER','A proposed boundary for validating requests, enforcing authorized scope, and coordinating modules. It should reject inputs outside the declared scope.'],analysis:['SECURITY ANALYSIS','A proposed layer that normalizes observations and keeps evidence, interpretation, and confidence separate. No analysis code was available to inspect.'],detection:['DETECTION MODULES','The reference names threat analysis and network scanning. Specific detectors, target coverage, and detection quality remain unverified.'],storage:['DATA STORAGE','PostgreSQL is named in the supplied concept. A real implementation should define encryption, retention, access control, and evidence handling.'],reporting:['REPORTING','The reference lists reports and forensics. A proposed report should show scope, collection time, method, limitations, and human review status.']};
document.querySelectorAll('.arch-node').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.arch-node').forEach(n=>n.classList.remove('active'));btn.classList.add('active');const [title,desc]=nodes[btn.dataset.node];document.querySelector('#node-title').textContent=title;document.querySelector('#node-description').textContent=desc}));
const projects={
 blackbulls:{title:'BLACK BULLS CRYPTO',cat:'CTF / CRYPTO · PUBLIC REPOSITORY',desc:'A story-driven Flask cryptography CTF with 12 progressive chapters, optional hints, and SQLite-backed player progress.',context:'The repository documents encoding and cipher challenges from Base64 and XOR to RSA and AES. Public source verifies submissions against stored SHA-256 hashes; the author solution and local database are excluded.',highlights:['12 chapter-based cryptography puzzles with three progressive hint tiers.','Flask, Flask-SQLAlchemy, SQLite, PyCryptodome, and cryptography.','Scoring, achievements, story progression, and a custom dark-fantasy interface.'],tech:['PYTHON 3.12','FLASK','SQLITE','PYCRYPTODOME','CRYPTOGRAPHY'],filter:'ctf',icon:'♣',art:'12-CHAPTER CRYPTO LAB',url:'https://black-bulls-crypto-lab.pages.dev/',repo:'https://github.com/aj-silentshadow301b/black-bulls-crypto'},
 cryptarc:{title:'CRYPTARC',cat:'CTF / CRYPTO · WEB LAB',desc:'A cryptography-focused CTF web lab for hands-on puzzle solving.',context:'Explore CryptArc to practice cryptography through capture-the-flag challenges.',highlights:['Cryptography-focused CTF challenges.','Hands-on practice with cryptographic puzzles.','Open the web lab to explore the challenges.'],tech:['CRYPTOGRAPHY','CTF','WEB LAB'],filter:'ctf',iconSrc:'assets/cryptarc-emblem.svg',art:'CRYPTOGRAPHY CTF WEB LAB',url:'https://cryptarc.pages.dev/'},
 marineford:{title:'MARINEFORD MART',cat:'WEB SECURITY / INTENTIONALLY VULNERABLE LAB',desc:'A Flask storefront CTF that teaches SSTI, a removal-based filter bypass, client-controlled pricing, a hidden header gate, and a multi-part receipt challenge.',context:'The public repository externalizes challenge fragments and the purchase-gate secret. Generate your own fragments for an isolated local lab; the original author solution is not published.',highlights:['Deliberately vulnerable template rendering and filter logic form the practice challenge.','Business-logic exercises cover client-supplied prices and a runtime-generated header gate.','A compact 8×8 transposition plus URL-safe Base64 encodes operator-supplied flag fragments.'],tech:['PYTHON','FLASK','SQLITE','SSTI LAB','BASE64'],filter:'web',iconSrc:'assets/marineford-pirate-flag.svg?v=straw-hat-reference-20261109',art:'ISOLATED WEB CTF / LAB ONLY',repo:'https://github.com/aj-silentshadow301b/marineford-mart'},
 shadow:{title:'S.H.A.D.O.W.',cat:'SECURITY TOOL CONCEPT · STATUS UNVERIFIED',desc:'The supplied design describes a modular security toolkit for analysis, detection, monitoring, and response. Its implementation has not been verified against source code.',context:'The reference mockup labels S.H.A.D.O.W. “Implemented,” but its repository was not supplied. This portfolio keeps the current implementation status unverified.',highlights:['Concept modules shown: Dashboard, Threat Analysis, Network Scan, Forensics, Reports, Settings.','The reference lists Python, FastAPI, React, and PostgreSQL; those details remain unverified.','Next step: add the actual repository before presenting implementation claims.'],tech:['PYTHON · REFERENCE','FASTAPI · REFERENCE','REACT · REFERENCE','POSTGRESQL · REFERENCE'],filter:'tools',iconSrc:'assets/silent-shadow-katana.svg',art:'CONCEPT / UNVERIFIED'},
 sheringen:{title:'SHERINGEN EYE',cat:'SECURITY TOOL CONCEPT · STATUS UNVERIFIED',desc:'A phishing-link checker concept described for Termux and Linux environments.',context:'These details come from the supplied design reference. No repository or implementation evidence was available to verify its status.',highlights:['Intended purpose in the reference: inspect suspicious links.','Environment shown: Termux / Linux.','Document URL handling, privacy, reputation sources, and false-positive limits before release.'],tech:['PYTHON · REFERENCE','TERMUX · REFERENCE','LINUX · REFERENCE'],filter:'tools',iconSrc:'assets/sheringen-eye.svg',art:'CONCEPT / UNVERIFIED'},
 anime:{title:'ANIME CTF WEB',cat:'WEB SECURITY · CTF CONCEPT · STATUS UNVERIFIED',desc:'An anime-themed e-commerce challenge environment described in the supplied portfolio design.',context:'The reference labels this project Planned and lists React, Node.js, and MongoDB. No source repository was available to verify implementation.',highlights:['Intended learning format: an isolated, deliberately vulnerable CTF.','Stack shown in the reference: React, Node.js, MongoDB.','A safe release should avoid real customer, payment, or credential data.'],tech:['REACT · REFERENCE','NODE.JS · REFERENCE','MONGODB · REFERENCE'],filter:'web',icon:'✦',art:'CONCEPT / UNVERIFIED'},
 sudoku:{title:'BASE64 SUDOKU 64×64',cat:'CTF / CRYPTO CONCEPT · STATUS UNVERIFIED',desc:'An encoding challenge concept that combines Base64 with a Sudoku-inspired puzzle.',context:'The reference labels the project Planned. Its rules and implementation were not verified; this is separate from Marineford Mart’s 8×8 transposition cipher.',highlights:['Concept combines encoding and puzzle solving.','Details to document: encoding layers, puzzle rules, validation, hints, and difficulty.','No implementation or public repository has been verified for this concept.'],tech:['PYTHON · REFERENCE','CRYPTO · CONCEPT','PUZZLE · CONCEPT'],filter:'ctf',icon:'▦',art:'CONCEPT / UNVERIFIED'}
};
let selectedProject='blackbulls';
function selectProject(id){
 const p=projects[id]; if(!p)return; selectedProject=id;
 document.querySelectorAll('.project-pick').forEach(b=>{const selected=b.dataset.project===id;b.classList.toggle('selected',selected);b.setAttribute('aria-selected',String(selected));b.setAttribute('tabindex',selected?'0':'-1')});
 document.querySelector('#project-title').textContent=p.title;
 document.querySelector('#project-detail').setAttribute('aria-labelledby','project-tab-'+id);
 document.querySelector('#project-category').textContent=p.cat;
 document.querySelector('#project-description').textContent=p.desc;
 document.querySelector('#project-context').textContent=p.context;
 const highlights=document.querySelector('#project-highlights');
 highlights.replaceChildren(...p.highlights.map(text=>{const li=document.createElement('li');li.textContent=text;return li}));
 const tech=document.querySelector('#project-tech');
 tech.replaceChildren(...p.tech.map(label=>{const tag=document.createElement('span');tag.textContent=label;return tag}));
 const artIcon=document.querySelector('.project-art .art-icon');
 artIcon.replaceChildren();
 if(p.iconSrc){const img=document.createElement('img');img.src=p.iconSrc;img.alt=p.title+' project mark';artIcon.append(img)}else{artIcon.textContent=p.icon}
 const artCode=document.querySelector('.project-art .art-code');
 artCode.innerHTML='// '+p.title+'<br>'+p.art;
 const labLink=document.querySelector('#project-lab-link');
 labLink.hidden=!p.url;
 if(p.url)labLink.href=p.url;else labLink.removeAttribute('href');
 const repoLink=document.querySelector('#project-repo-link');
 repoLink.hidden=!p.repo;
 if(p.repo)repoLink.href=p.repo;
}
selectProject('blackbulls');
document.querySelectorAll('.project-pick').forEach(b=>{
 b.addEventListener('click',()=>selectProject(b.dataset.project));
 b.addEventListener('keydown',e=>{
  if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
  const tabs=[...document.querySelectorAll('.project-pick:not([hidden])')],index=tabs.indexOf(b);
  const step=e.key==='ArrowLeft'||e.key==='ArrowUp'?-1:1;
  const next=tabs[(index+step+tabs.length)%tabs.length];
  e.preventDefault();next.focus();selectProject(next.dataset.project);
 });
});
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;document.querySelectorAll('.project-pick').forEach(item=>{item.hidden=f!=='all'&&projects[item.dataset.project].filter!==f});const visible=[...document.querySelectorAll('.project-pick')].filter(x=>!x.hidden);document.querySelector('#filter-empty').hidden=visible.length>0;if(visible.length&&!visible.some(x=>x.dataset.project===selectedProject))selectProject(visible[0].dataset.project)}));

const commands={help:'Available commands: about, projects, skills, research, contact, whoami, ls, cat about.txt, clear.',about:'Alwinjo, also known as Silent Shadow. Cybersecurity student exploring ethical hacking, security research, digital forensics, and practical security tools.',projects:'Black Bulls Crypto is a 12-chapter Flask cryptography CTF with hints and SQLite progress. Marineford Mart is an intentionally vulnerable Flask storefront lab for SSTI and business-logic security. CryptArc is a cryptography-focused CTF web lab. Open Black Bulls Crypto at https://black-bulls-crypto-lab.pages.dev/ or CryptArc at https://cryptarc.pages.dev/. Lab and repository links are in the project index.',skills:'Security: ethical hacking, web and network security, forensics, threat analysis. Tools: Kali, Nmap, Wireshark, Burp Suite, Metasploit, Wazuh, VirtualBox. Development: C/C++, React, TypeScript, JavaScript, Git. These are learning areas, not proficiency claims.',research:'Templates cover authorized scope, environment, method, observations, evidence handling, limitations, and lessons. No research findings are published yet.',contact:'LinkedIn: linkedin.com/in/alwin-jo · GitHub: github.com/aj-silentshadow301b · Email: silentshadow301b@gmail.com',whoami:'visitor // portfolio mode // simulated terminal',ls:'about.txt  projects/  field-notes/  (portfolio navigation only)', 'cat about.txt':'ALWINJO // SILENT SHADOW\nStay curious. Think critically. Build responsibly.'};
const output=document.querySelector('#terminal-output'),input=document.querySelector('#terminal-input'),history=[];let histPos=0;function runCommand(raw){const cmd=raw.trim();if(!cmd)return;const line=document.createElement('p');line.innerHTML=`<span class="prompt">visitor@silent-shadow:~$</span> ${escapeHtml(cmd)}`;output.append(line);if(cmd.toLowerCase()==='clear'){output.innerHTML='';return}const result=commands[cmd.toLowerCase()];const p=document.createElement('p');p.innerHTML=result?escapeHtml(result).replaceAll('\n','<br>'):`<span style="color:#ff8b8b">Command not found:</span> ${escapeHtml(cmd)}. Type help for available commands.`;output.append(p);output.scrollTop=output.scrollHeight}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function triggerMatrixRain(){
 const terminal=document.querySelector('#terminal-output');
 if(!terminal||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 if(window.__matrixRainFrame)cancelAnimationFrame(window.__matrixRainFrame);
 if(window.__matrixRainTimer)clearTimeout(window.__matrixRainTimer);
 document.querySelector('.terminal-matrix')?.remove();
 const canvas=document.createElement('canvas');canvas.className='terminal-matrix';
 Object.assign(canvas.style,{position:'absolute',inset:'0',width:'100%',height:'100%',zIndex:'0',pointerEvents:'none',opacity:'.52'});
 if(getComputedStyle(terminal).position==='static')terminal.style.position='relative';
 terminal.append(canvas);
 terminal.querySelectorAll(':scope > p').forEach(p=>{p.style.position='relative';p.style.zIndex='1'});
 const ctx=canvas.getContext('2d');if(!ctx){canvas.remove();return}
 const fontSize=14,dpr=Math.min(window.devicePixelRatio||1,1.5);let width=0,height=0,drops=[];
 const resize=()=>{const rect=terminal.getBoundingClientRect();width=rect.width;height=rect.height;canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);drops=Array.from({length:Math.ceil(width/fontSize)},()=>Math.random()*height/fontSize)};
 resize();
 const glyphs='01アイウエオカキクケコサシスセソタチツテトナニヌネノ';
 const started=performance.now();
 const draw=now=>{
  if(!canvas.isConnected)return;
  ctx.fillStyle='rgba(5,4,7,.17)';ctx.fillRect(0,0,width,height);ctx.font=fontSize+'px monospace';
  for(let i=0;i<drops.length;i++){
   const char=glyphs[Math.floor(Math.random()*glyphs.length)];
   ctx.fillStyle=Math.random()>.86?'rgba(196,105,255,.9)':'rgba(57,255,20,.78)';
   ctx.fillText(char,i*fontSize,drops[i]*fontSize);
   if(drops[i]*fontSize>height&&Math.random()>.965)drops[i]=0;else drops[i]+=0.72+Math.random()*1.35;
  }
  if(now-started<1500)window.__matrixRainFrame=requestAnimationFrame(draw);
  else{canvas.style.transition='opacity 420ms ease';canvas.style.opacity='0';window.__matrixRainTimer=window.setTimeout(()=>{canvas.remove();if(window.__matrixRainFrame)cancelAnimationFrame(window.__matrixRainFrame)},450)}
 };
 window.__matrixRainFrame=requestAnimationFrame(draw);
}
document.querySelector('#terminal-form').addEventListener('submit',e=>{e.preventDefault();const value=input.value;runCommand(value);if(value.trim()){history.push(value);histPos=history.length;triggerMatrixRain()}input.value=''});input.addEventListener('keydown',e=>{if(e.key==='ArrowUp'){e.preventDefault();histPos=Math.max(0,histPos-1);input.value=history[histPos]||''}else if(e.key==='ArrowDown'){e.preventDefault();histPos=Math.min(history.length,histPos+1);input.value=history[histPos]||''}});
const palette=document.querySelector('#palette'),search=document.querySelector('#palette-search'),items=document.querySelector('#palette-items');const actions=[['Home','Go to hero',()=>location.hash='home'],['Projects','Go to project index',()=>location.hash='projects'],['Architecture','Go to system map',()=>location.hash='architecture'],['About','Go to profile',()=>location.hash='about'],['Terminal','Open simulated terminal',()=>location.hash='terminal'],['Research','Go to field notes',()=>location.hash='research'],['Contact','Go to contact',()=>location.hash='contact'],...Object.keys(projects).map(id=>[projects[id].title,'Select project',()=>{location.hash='gallery';selectProject(id)}]),...['all','web','tools','ctf','research','ai'].map(f=>[`Filter: ${f.toUpperCase()}`,'Change project filter',()=>{location.hash='gallery';document.querySelector(`.filter[data-filter="${f}"]`).click()}])];let paletteIndex=0;function renderPalette(){const q=search.value.toLowerCase();const shown=actions.filter(a=>a[0].toLowerCase().includes(q)||a[1].toLowerCase().includes(q));items.innerHTML='';shown.forEach((a,i)=>{const b=document.createElement('button');b.className='palette-item'+(i===paletteIndex?' selected':'');b.innerHTML=`<span>${escapeHtml(a[0])}</span><small>${escapeHtml(a[1])}</small>`;b.addEventListener('click',()=>{palette.close();a[2]()});items.append(b)});return shown}let filteredActions=actions;function openPalette(){if(!palette.open){palette.showModal();search.value='';paletteIndex=0;filteredActions=renderPalette();search.focus()}}document.querySelectorAll('.palette-open').forEach(b=>b.addEventListener('click',openPalette));document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openPalette()}if(palette.open){if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();filteredActions=renderPalette();paletteIndex=(paletteIndex+(e.key==='ArrowDown'?1:-1)+filteredActions.length)%Math.max(1,filteredActions.length);renderPalette()}if(e.key==='Enter'){const a=filteredActions[paletteIndex];if(a){palette.close();a[2]()}}}});search.addEventListener('input',()=>{paletteIndex=0;filteredActions=renderPalette()});palette.addEventListener('click',e=>{if(e.target===palette)palette.close()});
const noteTemplates={
 'Web Security':['Define written authorization, target, and exclusions.','Record the lab environment, test case, expected behavior, and observed response.','Separate evidence from interpretation; note impact, limitations, and safe remediation ideas.'],
 'Network Analysis':['Describe the authorized lab topology and capture source without exposing private data.','Record protocols, timestamps, filters, and relevant packet observations.','Document handling of capture files, conclusions, uncertainty, and retention.'],
 'Digital Forensics':['Record authority, evidence source, collection time, and handling history.','Document preservation steps, hashes where appropriate, tools, and version numbers.','Build a timestamped analysis timeline and state limitations clearly.'],
 'CTF Write-ups':['Record the challenge rules, scope, and starting clues.','Write reproducible steps, dead ends, and the core concept learned.','Remove live credentials or private data; follow event rules before publishing.'],
 'Linux Experiments':['Record distribution, version, VM or lab snapshot, and goal.','For each command, note why it was used, expected effect, and observed output.','Include safe reset steps, reproducibility notes, and any uncertainty.'],
 'Threat Model Canvas':['List the assets, trust boundaries, and intended users of the system.','Describe realistic misuse cases and the assumptions behind each one.','Prioritize mitigations, residual risks, and questions for a safe design review.'],
 'Incident Tabletop':['Choose a hypothetical scenario and define roles, scope, and safety boundaries.','Walk through a dated sequence of events, decisions, and communications.','Record recovery steps, lessons, and follow-up actions without using live data.'],
 'Build Log':['State the goal, scope, and current milestone.','Record dated decisions, observations, evidence, blockers, and changes.','List known gaps and the next small, verifiable step.'],
 'AI-Assisted Security':['State the task, authorized scope, and what the model is allowed to do.','Check inputs for credentials, personal data, and confidential evidence before use.','Validate outputs independently; record human review, failure cases, and limitations.']
};
const noteDialog=document.querySelector('#note-dialog');document.querySelectorAll('.note-card').forEach(btn=>btn.addEventListener('click',()=>{const name=btn.dataset.note;document.querySelector('#note-heading').textContent=name.toUpperCase();document.querySelector('#note-intro').textContent=`Editable outline for a future ${name.toLowerCase()} write-up. No findings are included.`;const outline=document.querySelector('#note-outline');outline.replaceChildren(...noteTemplates[name].map(text=>{const li=document.createElement('li');li.textContent=text;return li}));noteDialog.showModal()}));document.querySelector('.dialog-close').addEventListener('click',()=>noteDialog.close());noteDialog.addEventListener('click',e=>{if(e.target===noteDialog)noteDialog.close()});
document.querySelector('.menu-toggle').addEventListener('click',e=>{const nav=document.querySelector('.nav'),open=nav.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',String(open));e.currentTarget.setAttribute('aria-label',open?'Close navigation':'Open navigation')});document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>{document.querySelector('.nav').classList.remove('open');document.querySelector('.menu-toggle').setAttribute('aria-expanded','false')}));
document.querySelector('#copy-intro').addEventListener('click',async()=>{const text='Hi, I’m Alwinjo (Silent Shadow), a cybersecurity student exploring ethical hacking, security research, and practical security tools. I’d love to connect.';try{await navigator.clipboard.writeText(text);document.querySelector('#copy-status').textContent='Introduction copied to clipboard.'}catch{document.querySelector('#copy-status').textContent='Clipboard access unavailable. Introduction: '+text}});
document.querySelector('#year').textContent=new Date().getFullYear();const sections=[...document.querySelectorAll('main section[id]')];const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){document.querySelectorAll('.nav a').forEach(a=>a.classList.toggle('active',a.hash===`#${e.target.id}`))}}),{rootMargin:'-30% 0px -60% 0px'});sections.forEach(s=>observer.observe(s));

// Reveal page content as it enters view; keep every section visible for reduced-motion users.
const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
if(!motionPreference.matches){
 const motionTargets=[...document.querySelectorAll('.hero-copy > *, .hero-emblem, .hero-aside, .status-strip > div, .section-kicker, .section-heading > *, .about-grid > *, .practice-grid > *, .feature-heading > *, .arch-layout > *, .gallery-top > *, .project-gallery > *, .notes-grid > *, .skill-grid > *, .research-loop, .terminal-wrap, .contact-section > :not(.contact-orbit), footer > *')];
 motionTargets.forEach((element,index)=>{element.classList.add('motion-in');element.style.setProperty('--motion-delay',String((index%5)*75)+'ms');});
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');revealObserver.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -5% 0px'});
 motionTargets.forEach(element=>revealObserver.observe(element));
 document.body.classList.add('motion-ready');
}

// Interactive simulated lab signal: locally generated, smoothly interpolated, and never scan data.
(()=>{
 const metric=document.querySelector('#chart-metric'),windowSelect=document.querySelector('#chart-window'),refresh=document.querySelector('#chart-refresh');
 const line=document.querySelector('#chart-line'),area=document.querySelector('#chart-area'),points=document.querySelector('#chart-points'),tooltip=document.querySelector('#chart-tooltip'),xLabels=document.querySelector('#chart-x-labels'),chart=document.querySelector('.dash-graph');
 if(!metric||!windowSelect||!refresh||!line||!area||!points||!chart)return;
 let trace=document.querySelector('#chart-trace');if(!trace){trace=line.cloneNode(false);trace.id='chart-trace';trace.setAttribute('aria-hidden','true');trace.setAttribute('pathLength','1000');line.after(trace)}
 const motionPreference=window.matchMedia('(prefers-reduced-motion: reduce)');
 let generation=0,timer=0,frame=0,visible=false,values=[],activeMetric=metric.value,labelSignature='',trend=0;
 const labelsFor=w=>w==='day'?['00','03','06','09','12','15','18','21']:w==='week'?['MON','TUE','WED','THU','FRI','SAT','SUN']:['01','04','07','10','13','16','19','22','25','28'];
 const limits=m=>m==='findings'?[2,38]:m==='events'?[10,82]:[18,96];
 const baseline=m=>m==='findings'?17:m==='events'?43:63;
 const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
 const random=()=>Math.random();
 function seedSeries(count,m){
  const bounds=limits(m);let value=baseline(m)+(random()-.5)*16;
  return Array.from({length:count},()=>{value=clamp(value+(random()-.5)*32,bounds[0],bounds[1]);return value});
 }
 function nextSeries(){
  const bounds=limits(metric.value);
  trend=trend*.38+(random()-.5)*11;
  return values.map((v,i)=>{
   const cycle=Math.sin((generation+i)*.72)*2.4;
   const pulse=random()>.78?(random()-.5)*38:0;
   const localSwing=(random()-.5)*22;
   return clamp(v+trend+localSwing+cycle+pulse,bounds[0],bounds[1]);
  });
 }
 function ensurePoints(count){
  if(points.childElementCount===count)return;
  points.replaceChildren(...Array.from({length:count},(_,index)=>{
   const c=document.createElementNS('http://www.w3.org/2000/svg','circle');
   c.setAttribute('r','4');c.setAttribute('class','chart-point');c.setAttribute('tabindex','0');c.setAttribute('role','button');
   const show=()=>{const p=values[index];if(p===undefined)return;const labels=labelsFor(windowSelect.value);tooltip.textContent=labels[index]+' / '+Math.round(p)+' '+metric.value+' · DEMO';tooltip.setAttribute('x',String(Math.min(540,Math.max(50,44+index*(644/(values.length-1))-34))));tooltip.setAttribute('y',String(Math.max(16,168-p*1.44-13)))};
   c.addEventListener('pointerenter',show);c.addEventListener('focus',show);c.addEventListener('click',show);
   return c;
  }));
 }
 function render(series,animate){
  if(frame)cancelAnimationFrame(frame);
  ensurePoints(series.length);
  const from=values.length===series.length?values.slice():series.map(()=>baseline(metric.value));
  const duration=animate&&!motionPreference.matches?1150:0,start=performance.now();
  const paint=now=>{
   const progress=duration?Math.min(1,(now-start)/duration):1,eased=1-Math.pow(1-progress,3);
   const current=series.map((target,i)=>from[i]+(target-from[i])*eased);
   const coords=current.map((v,i)=>({x:44+i*(644/(current.length-1)),y:168-v*1.44,v}));
   const d=coords.map((p,i)=>(i?'L':'M')+p.x.toFixed(1)+' '+p.y.toFixed(1)).join(' ');
   line.setAttribute('d',d);
   trace.setAttribute('d',d);
   area.setAttribute('d',d+' L'+coords[coords.length-1].x+' 168 L'+coords[0].x+' 168 Z');
   coords.forEach((p,i)=>{const point=points.children[i];point.setAttribute('cx',p.x);point.setAttribute('cy',p.y);if(progress===1)point.setAttribute('aria-label',labelsFor(windowSelect.value)[i]+': '+Math.round(p.v)+' simulated '+metric.value)});
   values=current;
   if(progress<1)frame=requestAnimationFrame(paint);else frame=0;
  };
  if(duration)frame=requestAnimationFrame(paint);else paint(start);
 }
 function draw(animate=true,regenerate=false){
  generation++;
  const labels=labelsFor(windowSelect.value),signature=labels.join('|'),changed=metric.value!==activeMetric||values.length!==labels.length;
  if(signature!==labelSignature){xLabels.replaceChildren(...labels.map(label=>{const span=document.createElement('span');span.textContent=label;return span}));labelSignature=signature}
  document.querySelector('#chart-metric-label').textContent=metric.options[metric.selectedIndex].text.toUpperCase();
  const series=!values.length||changed||regenerate?seedSeries(labels.length,metric.value):nextSeries();
  activeMetric=metric.value;render(series,animate);
 }
 function stop(){if(timer){clearTimeout(timer);timer=0}if(frame){cancelAnimationFrame(frame);frame=0}}
 function schedule(){if(timer||!visible||document.hidden||motionPreference.matches)return;timer=window.setTimeout(()=>{timer=0;if(visible&&!document.hidden&&!motionPreference.matches){draw(true);schedule()}},4800)}
 metric.addEventListener('change',()=>draw(true,true));
 windowSelect.addEventListener('change',()=>draw(true,true));
 refresh.addEventListener('click',()=>draw(true,true));
 document.addEventListener('visibilitychange',()=>document.hidden?stop():schedule());
 const observer=new IntersectionObserver(entries=>{visible=entries.some(entry=>entry.isIntersecting);chart.classList.toggle('is-chart-visible',visible);visible?schedule():stop()},{threshold:.12});
 observer.observe(chart);
 motionPreference.addEventListener?.('change',event=>event.matches?stop():schedule());
 draw(false,true);
})();
