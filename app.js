const PASSWORD_HASH = "5b05b73fc9f9ed6413a5d8d94d4a4416eb099bc914f09651190a612ee4d168e5";

const specialties = [
  { name:"Emergency", topics:[
    {id:"chemical-burn",name:"Chemical eye injury",description:"Immediate response and structured assessment.",files:["Workup - Hemijske opekotine.txt"]},
    {id:"corneal-ulcer",name:"Corneal ulcer",description:"Assessment, severity, microbiology and initial management.",files:["Workup - H16.0 - Ulcus corneae.txt"]},
    {id:"foreign-body",name:"Corneal foreign body",description:"Examination, removal and aftercare.",files:["T15.0 - Corpus alienum corneae.txt"]}
  ]},
  { name:"Cornea", topics:[
    {id:"herpes",name:"Herpetic keratitis",description:"Epithelial and stromal disease: assessment and treatment notes.",files:["H19.1 - Keratitis et keratoconjuctivitis herpetica.txt","Workup - H19.1 - Keratitis et keratoconjuctivitis herpetica.txt"]},
    {id:"corneal-ulcer-2",name:"Corneal ulcer & infiltrate",description:"Workup, severity assessment and treatment notes.",files:["Workup - H16.0 - Ulcus corneae.txt"]},
    {id:"foreign-body-2",name:"Corneal foreign body",description:"Removal, rust ring and follow-up.",files:["T15.0 - Corpus alienum corneae.txt"]},
    {id:"chemical-burn-2",name:"Chemical injury",description:"Acute management and monitoring.",files:["Workup - Hemijske opekotine.txt"]}
  ]},
  { name:"Retina", topics:[
    {id:"amd",name:"Age-related macular degeneration",description:"Dry and neovascular AMD reference notes.",files:["AMD.txt"]},
    {id:"diabetic-retinopathy",name:"Diabetic retinopathy",description:"Classification, imaging, treatment and follow-up."},
    {id:"retinal-vein-occlusion",name:"Retinal vein occlusion",description:"CRVO and BRVO assessment and management."},
    {id:"retinal-artery-occlusion",name:"Retinal artery occlusion",description:"Acute assessment and urgent referral pathway."},
    {id:"retinal-detachment",name:"Retinal detachment",description:"Symptoms, examination and referral urgency."},
    {id:"vitreous-haemorrhage",name:"Vitreous haemorrhage",description:"Differential diagnosis and workup."},
    {id:"macular-hole",name:"Macular hole & ERM",description:"OCT interpretation and management."}
  ]},
  { name:"Glaucoma", topics:[
    {id:"ocular-hypertension",name:"Ocular hypertension",description:"Risk assessment and monitoring."},
    {id:"primary-open-angle",name:"Primary open-angle glaucoma",description:"Diagnosis, staging, target IOP and follow-up."},
    {id:"acute-angle-closure",name:"Acute angle closure",description:"Recognition and emergency management."},
    {id:"glaucoma-medications",name:"Glaucoma medications",description:"Drug classes, dosing and practical considerations."},
    {id:"visual-fields",name:"Visual field interpretation",description:"Reliability, patterns and progression."}
  ]},
  { name:"Uveitis & inflammation", topics:[
    {id:"anterior-uveitis",name:"Anterior uveitis",description:"SUN grading, differential diagnosis and treatment."},
    {id:"intermediate-uveitis",name:"Intermediate uveitis",description:"Assessment and investigations."},
    {id:"posterior-uveitis",name:"Posterior uveitis",description:"Infectious and non-infectious differential."},
    {id:"scleritis",name:"Scleritis & episcleritis",description:"Clinical differentiation and workup."},
    {id:"endophthalmitis",name:"Endophthalmitis",description:"Postoperative and endogenous emergency."}
  ]},
  { name:"Lens & cataract", topics:[
    {id:"cataract-grading",name:"Cataract grading",description:"Lens opacity classification reference.",files:["Cataract Grading systems.txt"],images:["Cataract Grading systems.png"]},
    {id:"cataract-assessment",name:"Preoperative assessment",description:"Biometry, ocular surface and surgical planning."},
    {id:"postoperative-cataract",name:"Postoperative review",description:"Expected course, complications and follow-up."}
  ]},
  { name:"Oculoplastics", topics:[
    {id:"chalazion",name:"Hordeolum & chalazion",description:"Clinical examination and conservative management.",files:["H00 - Hordeolum et chalazion.txt"]},
    {id:"blepharitis",name:"Blepharitis & MGD",description:"Lid margin assessment and treatment notes.",files:["H01.0 - Blepharitis.txt"]},
    {id:"subconjunctival-haemorrhage",name:"Subconjunctival haemorrhage",description:"History, examination and systemic risk assessment.",files:["H11.3 - Haemorrhagia conjunctivae.txt"]},
    {id:"ptosis",name:"Ptosis",description:"Clinical measurements and differential diagnosis."},
    {id:"entropion-ectropion",name:"Entropion & ectropion",description:"Assessment and management."}
  ]},
  { name:"Neuro-ophthalmology", topics:[
    {id:"optic-neuritis",name:"Optic neuritis",description:"Clinical assessment and investigations."},
    {id:"papilledema",name:"Papilledema",description:"Recognition and urgent workup."},
    {id:"diplopia",name:"Diplopia",description:"Approach to monocular and binocular diplopia."},
    {id:"pupil",name:"Pupil abnormalities",description:"Anisocoria and afferent pupillary defect."}
  ]},
  { name:"Diagnostics", topics:[
    {id:"oct",name:"OCT interpretation",description:"Macular and optic nerve OCT."},
    {id:"tonometry",name:"Tonometry & pachymetry",description:"Measurement technique and interpretation.",files:["IOP Korekcija.txt"],images:["IOP Korekcija.png"]},
    {id:"fundus",name:"Fundus examination",description:"Systematic dilated fundus examination."},
    {id:"gonioscopy",name:"Gonioscopy",description:"Technique, grading and documentation."}
  ]},
  { name:"Procedures", topics:[
    {id:"intravitreal-injection",name:"Intravitreal injection",description:"Preparation, checklist and complications."},
    {id:"yag",name:"YAG capsulotomy & iridotomy",description:"Indications, settings and post-laser review."},
    {id:"prp",name:"Panretinal photocoagulation",description:"Planning, treatment pattern and safety."},
    {id:"chalazion-procedure",name:"Chalazion incision & curettage",description:"Procedure steps and aftercare."}
  ]},
  { name:"Pharmacology", topics:[
    {id:"topical-antibiotics",name:"Topical antibiotics",description:"Common agents, practical selection and duration."},
    {id:"steroids",name:"Ocular corticosteroids",description:"Potency, indications, risks and tapering."},
    {id:"antivirals",name:"Ocular antivirals",description:"Topical and systemic antiviral reference."},
    {id:"cycloplegics",name:"Cycloplegics & mydriatics",description:"Agents, indications and precautions."}
  ]}
];

const loginScreen=document.getElementById("loginScreen");
const appShell=document.getElementById("appShell");
const loginForm=document.getElementById("loginForm");
const passwordInput=document.getElementById("passwordInput");
const loginError=document.getElementById("loginError");
const specialtyNav=document.getElementById("specialtyNav");
const topicSearch=document.getElementById("topicSearch");
const welcomeView=document.getElementById("welcomeView");
const topicView=document.getElementById("topicView");
const panelContent=document.getElementById("panelContent");
let currentTopic=null;
let currentPanel="notes";
let openSpecialtyName=null;
let sourceCache={};

loginForm.addEventListener("submit",async e=>{
  e.preventDefault();
  const digest=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(passwordInput.value));
  const hash=Array.from(new Uint8Array(digest)).map(x=>x.toString(16).padStart(2,"0")).join("");
  if(hash===PASSWORD_HASH){loginScreen.hidden=true;appShell.hidden=false;renderNavigation();resetLock();}
  else{loginError.textContent="Incorrect password. Please try again.";passwordInput.value="";passwordInput.focus();}
});

function renderNavigation(filter=""){
  specialtyNav.innerHTML="";
  const visible=specialties.map(specialty=>({
    specialty,
    matches:specialty.topics.filter(t=>(specialty.name+" "+t.name+" "+(t.description||"")).toLowerCase().includes(filter.toLowerCase()))
  })).filter(item=>item.matches.length);
  if(filter && !visible.some(item=>item.specialty.name===openSpecialtyName)){
    openSpecialtyName=visible[0]?.specialty.name||null;
  }
  visible.forEach(({specialty,matches})=>{
    const group=document.createElement("section");group.className="specialty-group";
    const toggle=document.createElement("button");toggle.className="specialty-toggle";toggle.innerHTML="<span></span><span class='chevron'>›</span>";toggle.querySelector("span").textContent=specialty.name;
    const isOpen=openSpecialtyName===specialty.name;
    const links=document.createElement("div");links.className="topic-links";links.hidden=!isOpen;
    toggle.classList.toggle("open",isOpen);
    toggle.addEventListener("click",()=>{
      openSpecialtyName=isOpen?null:specialty.name;
      renderNavigation(topicSearch.value);
    });
    matches.forEach(topic=>{
      const b=document.createElement("button");b.className="topic-link";b.textContent=topic.name;b.classList.toggle("active",currentTopic?.id===topic.id);
      b.addEventListener("click",()=>{openTopic(topic,specialty.name);if(innerWidth<=680)document.getElementById("sidebar").classList.remove("mobile-open");});
      links.appendChild(b);
    });
    group.append(toggle,links);specialtyNav.appendChild(group);
  });
}
topicSearch.addEventListener("input",()=>renderNavigation(topicSearch.value));

function openTopic(topic,specialty){
  currentTopic=topic;currentPanel="notes";
  welcomeView.hidden=true;topicView.hidden=false;
  document.getElementById("topicSpecialtyLabel").textContent=specialty.toUpperCase();
  document.getElementById("topicTitle").textContent=topic.name;
  openSpecialtyName=specialty;
  buildTopicPanels(topic);
  renderImagePanel(topic);
  document.querySelectorAll("#panelTabs button").forEach(b=>b.classList.toggle("active",b.dataset.panel===currentPanel));
  renderNavigation(topicSearch.value);
  renderPanel();
}
document.getElementById("panelTabs").addEventListener("click",e=>{
  const b=e.target.closest("button[data-panel]");if(!b)return;
  currentPanel=b.dataset.panel;
  document.querySelectorAll("#panelTabs button").forEach(x=>x.classList.toggle("active",x===b));
  renderPanel();
});

async function getSource(file){
  if(!sourceCache[file])sourceCache[file]=fetch("templates/"+encodeURIComponent(file)).then(r=>{if(!r.ok)throw new Error("Unable to load "+file);return r.text();});
  return sourceCache[file];
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function emptyPanel(title,description){panelContent.innerHTML='<div class="empty-panel"><div class="empty-symbol">＋</div><h2>'+title+'</h2><p>'+description+'</p></div>';}
function topicSections(topic){
 const out={notes:[...(topic.notes||[])],workup:[...(topic.workup||[])],treatment:[...(topic.treatment||[])],followup:[...(topic.followup||[])],templates:[...(topic.templates||[])]};
 (topic.files||[]).forEach(file=>{
  if(/^workup\s*[-–:]/i.test(file))out.workup.push(file);
  else if(/^(treatment|therapy|management)\s*[-–:]/i.test(file))out.treatment.push(file);
  else if(/^(follow.?up|review)\s*[-–:]/i.test(file))out.followup.push(file);
  else out.notes.push(file);
 }); return out;
}
function buildTopicPanels(topic){
 const sections=topicSections(topic),defs=[['notes','Clinical notes'],['workup','Workup'],['treatment','Treatment'],['followup','Follow-up'],['templates','Templates']];
 const tabs=document.getElementById('panelTabs');tabs.innerHTML='';
 defs.filter(([key])=>sections[key].length).forEach(([key,label])=>{const b=document.createElement('button');b.dataset.panel=key;b.textContent=label;tabs.appendChild(b);});
 if(!sections[currentPanel]?.length)currentPanel=defs.find(([key])=>sections[key].length)?.[0]||'';
 tabs.querySelectorAll('button').forEach(b=>b.classList.toggle('active',b.dataset.panel===currentPanel));
}
function renderImagePanel(topic){
 const aside=document.getElementById('imagePanel'),images=topic.images||[];aside.innerHTML='';aside.hidden=!images.length;if(!images.length)return;
 const h=document.createElement('h2');h.textContent='Key images';aside.appendChild(h);
 images.forEach(name=>{const figure=document.createElement('figure');figure.className='key-image';const img=document.createElement('img');img.src='templates/images/'+encodeURIComponent(name);img.alt=name;const cap=document.createElement('figcaption');cap.textContent=name.replace(/\.[^.]+$/,'');figure.append(img,cap);aside.appendChild(figure);});
}
async function renderPanel(){
 if(!currentTopic)return;const sections=topicSections(currentTopic),files=sections[currentPanel]||[];panelContent.innerHTML='';if(!files.length)return;
 const labels={notes:'Clinical notes',workup:'Workup',treatment:'Treatment',followup:'Follow-up',templates:'Templates'};
 const card=document.createElement('div');card.className='panel-card';const heading=document.createElement('h2');heading.textContent=labels[currentPanel]||currentPanel;const host=document.createElement('div');card.append(heading,host);panelContent.appendChild(card);
 for(const file of files){try{const content=await getSource(file);const section=document.createElement('section');section.className='source-section';const title=document.createElement('h3');title.textContent=file.replace(/\.txt$/i,'');const pre=document.createElement('pre');pre.className='source-note';pre.textContent=content;section.append(title,pre);host.appendChild(section);}catch(err){const p=document.createElement('p');p.textContent='Could not load '+file+': '+err.message;host.appendChild(p);}}
}
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("mobile-open"));
let lockTimer;function resetLock(){clearTimeout(lockTimer);lockTimer=setTimeout(()=>location.reload(),15*60*1000);}
["pointerdown","keydown","touchstart"].forEach(ev=>document.addEventListener(ev,()=>{if(!appShell.hidden)resetLock();},{passive:true}));
