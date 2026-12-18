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
  document.getElementById("copyAllButton").hidden=!(topic.files&&topic.files.length);
  document.querySelectorAll("#panelTabs button").forEach(b=>b.classList.toggle("active",b.dataset.panel==="notes"));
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
async function renderPanel(){
  if(!currentTopic)return;
  const topic=currentTopic;
  if(currentPanel==="notes"){
    if(!topic.files?.length){emptyPanel("No clinical notes yet","This topic is structured and ready. We will add concise, practical notes here as we build the handbook.");return;}
    panelContent.innerHTML='<div class="panel-card"><h2>Saved clinical notes</h2><p>Imported from your previous handbook. The original text is preserved.</p><div id="sourceNotes"></div></div>';
    const host=document.getElementById("sourceNotes");
    for(const file of topic.files){try{const content=await getSource(file);const card=document.createElement("div");card.className="panel-card";card.style.boxShadow="none";card.style.padding="18px 0 0";card.style.border="0";card.innerHTML='<div class="template-row" style="margin:0 0 14px"><strong>'+escapeHtml(file.replace(".txt",""))+'</strong><button class="copy-button">Copy note</button></div><pre class="source-note"></pre>';card.querySelector("pre").textContent=content;card.querySelector("button").addEventListener("click",()=>copyText(content,card.querySelector("button")));host.appendChild(card);}catch(err){host.textContent=err.message;}}
  }else if(currentPanel==="workup"||currentPanel==="treatment"||currentPanel==="followup"){
    const names={workup:"Patient workup",treatment:"Treatment plan",followup:"Follow-up & safety-netting"};
    emptyPanel(names[currentPanel],"This panel is intentionally separate so we can build a structured, clinically reviewed workflow for this topic. No unverified recommendations have been added.");
  }else if(currentPanel==="media"){
    const images=topic.images||[];
    const files=topic.files||[];
    panelContent.innerHTML='<div class="panel-card"><h2>Images & templates</h2><p>Reference images and copy-ready source notes associated with this topic.</p><div id="mediaGrid" class="media-grid"></div><div id="templateList"></div></div>';
    const grid=document.getElementById("mediaGrid");
    if(images.length){images.forEach(name=>{const item=document.createElement("div");item.className="media-item";const img=document.createElement("img");img.src="templates/images/"+encodeURIComponent(name);img.alt=name;item.appendChild(img);const caption=document.createElement("p");caption.textContent=name;item.appendChild(caption);grid.appendChild(item);});}
    else grid.innerHTML='<div class="empty-panel" style="grid-column:1/-1"><h2>No images attached yet</h2><p>Images added to this topic will appear here.</p></div>';
    const list=document.getElementById("templateList");
    for(const file of files){try{const content=await getSource(file);const row=document.createElement("div");row.className="template-row";row.innerHTML='<strong></strong><button class="copy-button">Copy template</button>';row.querySelector("strong").textContent=file.replace(".txt","");row.querySelector("button").addEventListener("click",()=>copyText(content,row.querySelector("button")));list.appendChild(row);}catch{}}
  }
}
async function copyText(text,button){
  try{await navigator.clipboard.writeText(text);const old=button.textContent;button.textContent="Copied";setTimeout(()=>button.textContent=old,1200);}
  catch{button.textContent="Copy unavailable";}
}
document.getElementById("copyAllButton").addEventListener("click",async()=>{if(!currentTopic?.files)return;const all=(await Promise.all(currentTopic.files.map(getSource))).join("\n\n--------------------\n\n");copyText(all,document.getElementById("copyAllButton").querySelector("span"));});
document.getElementById("mobileMenu").addEventListener("click",()=>document.getElementById("sidebar").classList.toggle("mobile-open"));
let lockTimer;function resetLock(){clearTimeout(lockTimer);lockTimer=setTimeout(()=>location.reload(),15*60*1000);}
["pointerdown","keydown","touchstart"].forEach(ev=>document.addEventListener(ev,()=>{if(!appShell.hidden)resetLock();},{passive:true}));
