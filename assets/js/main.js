/* Forms are delivered by FormSubmit (formsubmit.co) to this mailbox. They post plain form data
   (no custom headers), so the browser sends one request instead of a CORS preflight plus the request.
   If FORM_ENDPOINT is empty, the forms check the input and tell the visitor that nothing was sent. */
const FORM_ENDPOINT = 'https://formsubmit.co/ajax/admin@faunway.com';
const FORM_SUBJECTS = {owner: 'Faunway: early access signup', business: 'Faunway: business interest', contact: 'Faunway: contact message'};
const SITE_URL = 'https://faunway.com/';

const imageAssets={
 "/images/bird.webp": "assets/img/bird.webp",
 "/images/cat.webp": "assets/img/cat.webp",
 "/images/dog.webp": "assets/img/dog.webp",
 "/images/exotic.webp": "assets/img/exotic.webp",
 "/images/fish.webp": "assets/img/fish.webp",
 "/images/hero.webp": "assets/img/hero.webp",
 "/images/horse.webp": "assets/img/horse.webp",
 "/images/provider.webp": "assets/img/provider.webp",
 "/images/rabbit.webp": "assets/img/rabbit.webp",
 "/images/reptile.webp": "assets/img/reptile.webp"
};
// Editorial content for the U.S. launch. A future locale can supply the same fields.
const pets = [
  { id:"dog", group:"Dogs", family:"Dogs", name:"Atlas", kind:"Golden retriever", focus:"Grooming for large dogs", title:"Large-dog grooming", second:"Training classes", third:"Activity parks", services:["Grooming","Training","Parks & activities"], reason:"Filter by breed size to find a groomer with the space and equipment for a large dog.", mode:"In person", icon:"scissors" },
  { id:"cat", group:"Cats", family:"Cats", name:"Cleo", kind:"Domestic shorthair", focus:"Care that comes to your cat", title:"In-home cat sitting", second:"Feline veterinary care", third:"Mobile grooming", services:["Boarding & sitting","Veterinary care","Mobile services"], reason:"A sitter who visits at home can keep a cat’s familiar feeding and play routines in place.", mode:"Home visit", icon:"home" },
  { id:"rabbit", group:"Small mammals", family:"Rabbits & small mammals", name:"Clover", kind:"Rabbit", focus:"A vet who sees rabbits", title:"Rabbit veterinary care", second:"Rabbit boarding", third:"Small-pet supplies", services:["Veterinary care","Boarding & sitting","Food & supplies"], reason:"A rabbit profile brings forward clinics that list rabbit care and sitters familiar with small mammals.", mode:"In person", icon:"cross" },
  { id:"bird", group:"Birds", family:"Birds", name:"Rio", kind:"Lovebird", focus:"A place for your bird to stay", title:"Avian boarding", second:"Avian veterinary care", third:"Bird supplies", services:["Boarding & sitting","Veterinary care","Food & supplies"], reason:"Look for a provider that lists experience with companion birds, along with its housing and feeding arrangements.", mode:"In person", icon:"feather" },
  { id:"reptile", group:"Reptiles", family:"Reptiles & amphibians", name:"Fern", kind:"Chameleon", focus:"Emergency care for reptiles", title:"Reptile emergency care", second:"Reptile specialists", third:"Habitat supplies", services:["Emergency care","Specialists","Food & supplies"], reason:"Find the species a practice receives and contact the team to confirm availability for a reptile.", mode:"In person", icon:"cross" },
  { id:"fish", group:"Fish", family:"Fish & aquatic animals", name:"Coral", kind:"Marine aquarium", focus:"Help with a saltwater tank", title:"Marine tank maintenance", second:"Aquarium supplies", third:"Remote consultations", services:["Aquarium services","Food & supplies","Remote services"], reason:"A saltwater tank calls for different experience than a freshwater setup. Discover specialists who service marine systems in your area.", mode:"Home visit", icon:"waves" },
  { id:"horse", group:"Horses", family:"Horses & ponies", name:"Willow", kind:"Horse", focus:"An equine vet at the stable", title:"Mobile equine care", second:"Equine rehabilitation", third:"Equestrian facilities", services:["Mobile services","Rehabilitation","Equine services"], reason:"A stable can fall inside a mobile vet’s service area even when the practice is based in a different town.", mode:"Farm call", icon:"pin" },
  { id:"exotic", group:"Other companions", family:"Exotic animals & other companions", name:"Pip", kind:"Sugar glider", focus:"Specialist care for a sugar glider", title:"Exotic-pet specialists", second:"Exotic-pet sitting", third:"Specialty supplies", services:["Specialists","Boarding & sitting","Food & supplies"], reason:"Start with the exact species to discover providers who describe experience with uncommon companions.", mode:"In person", icon:"compass" }
];
const serviceGroups = [
 {name:"Veterinary care",icon:"cross",intro:"From a routine visit to a specialist who knows your species.",items:[["Veterinary clinics","Find practices that list care for your animal’s species."],["Emergency care","Identify urgent and emergency providers and contact them about availability."],["Veterinary specialists","Explore species-specific expertise and specialty practices."],["Veterinary pharmacies","Discover providers of animal medications and supplies."]]},
 {name:"Grooming & daily care",icon:"scissors",intro:"Everyday support for a companion’s coat, habits, and routine.",items:[["Grooming","Explore grooming by species, size, and coat needs."],["Training","Find trainers for your animal and the skills you want to develop."],["Parks & activities","Discover places for exercise, enrichment, and outdoor time."]]},
 {name:"Boarding & sitting",icon:"home",intro:"The right environment for the days you’re away.",items:[["Boarding","Discover facilities that accommodate your species and its housing needs."],["In-home sitting","Look for a sitter whose service area includes your home."]]},
 {name:"Shops & supplies",icon:"bag",intro:"Food, habitats, and equipment for all kinds of companions.",items:[["Pet stores","Discover shops carrying food and supplies for your type of animal."],["Specialty equipment","Find habitat, stable, and aquarium equipment from relevant suppliers."]]},
 {name:"Specialty services",icon:"waves",intro:"Expertise for aquariums, stables, and changing care needs.",items:[["Aquarium maintenance","Explore freshwater and marine tank support."],["Equine services","Find stables, equestrian facilities, and equine specialists."],["Rehabilitation","Discover providers offering recovery and mobility support."],["Palliative & memorial care","Explore comfort care and memorial services for your companion."]]},
 {name:"Mobile & remote",icon:"globe",intro:"Care in your home, at the stable, or from a distance.",items:[["Mobile professionals","Find providers by the areas they serve."],["Remote services","Explore consultations and services available at a distance."],["Pet insurance","Find coverage providers and check their eligible species directly."]]}
];
const navItems = [["Home","#home"],["How It Works","#how-it-works"],["Explore Services","#services"],["For Businesses","#business"],["About","#about"],["Contact","#contact"]];
const paths = {
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/>',
 pin:'<path d="M19 10c0 4.5-7 11-7 11S5 14.5 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/>',
 compass:'<circle cx="12" cy="12" r="9"/><path d="m16.4 7.6-2.8 6-6 2.8 2.8-6z"/>',
 map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16"/>',
 users:'<circle cx="9" cy="9" r="3"/><path d="M2 21v-2a7 7 0 0 1 14 0v2m0-15a3 3 0 0 1 0 6m2 3q4 1 4 5"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',close:'<path d="m5 5 14 14M19 5 5 19"/>',
 left:'<path d="m14.5 5-7 7 7 7"/>',right:'<path d="m9.5 5 7 7-7 7"/>',down:'<path d="m6 9 6 6 6-6"/>',
 cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
 scissors:'<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="m8.3 8.3 12 12m-12-4.6 12-12"/>',
 home:'<path d="m2 11 10-8 10 8m-18-1v11h6v-7h4v7h6V10"/>',
 bag:'<path d="M4 8h16l1 13H3zM8 8V7a4 4 0 0 1 8 0v1"/>',
 waves:'<path d="M2 7q3-4 6 0t6 0t8 0M2 12q3-4 6 0t6 0t8 0M2 17q3-4 6 0t6 0t8 0"/>',
 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
 feather:'<path d="M3 21 17 7M6 18l1-7 7-7a4.5 4.5 0 0 1 6 6l-7 7z"/>',
 layers:'<path d="m3 9 9-5 9 5-9 5zm0 5 9 5 9-5"/>',
 target:'<circle cx="12" cy="12" r="6"/><path d="M12 2v4m10 6h-4m-6 10v-4M2 12h4"/>',
 menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-11v1"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
 sound:'<path d="M3 11h3v3H3zm5-2h3v5H8zm5-3h3v8h-3zm5-3h3v11h-3z"/>',
 bookmark:'<path d="M6 3h12v18l-6-4-6 4z"/>',
 store:'<path d="m3 10 2-6h14l2 6M4 10v10h16V10M3 10q2 4 4.5 0 2 4 4.5 0 2 4 4.5 0 2 4 4.5 0M9 20v-6h5v6"/>',
 share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="5" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.7 7.6-4.4m-7.6 7 7.6 4.4"/>'
};
const icon=(key,size=22)=>'<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(paths[key]||'')+'</svg>';
const mark='<svg aria-hidden="true" viewBox="0 0 43 41" fill="currentColor"><path d="M3 37.4 13.7 12C16.8 4.8 21.4 2.2 29.3 2.2H42l-3.5 7.1H28c-4.5 0-7 1.5-8.8 5.8l-8.9 22.3z"/><path d="M15.6 37.4 23 19.7c1.5-3.7 3.8-5.1 7.5-5.1h6.4l-3 6.8h-3.1c-1.4 0-2.1.7-2.8 2.3l-5.6 13.7z"/></svg>';
const $=(s,root=document)=>root.querySelector(s);
const all=(s,root=document)=>Array.from(root.querySelectorAll(s));
const modal=$("#modal"),contentNode=$("#modal-content"),rail=$(".animal-rail");
let pet=pets[2],pinIndex=0,returnFocus=null;
const trap='<label class="honey" aria-hidden="true">Leave this field empty<input name="website_confirm" autocomplete="off" tabindex="-1"></label>';
const email='<label class="field">Email address<input type="email" name="email" inputmode="email" spellcheck="false" autocapitalize="none" autocomplete="email" maxlength="254" required></label>';
const field=(name,title,options)=>`<label class="field">${title}<select name="${name}" required><option value="">Select an option</option>${options.map(s=>`<option>${s}</option>`).join("")}</select></label>`;
const heading=(tag,title,desc="")=>`<span class="modal-kicker">${tag}</span><h2 id="modal-title" class="modal-title" tabindex="-1">${title}</h2>${desc?`<p class="modal-intro">${desc}</p>`:""}`;
function openModal(html){
 if(!modal.open)returnFocus=document.activeElement;
 contentNode.innerHTML=html;
 if(!modal.open)modal.showModal();
 $("#modal-title",modal)?.focus({preventScroll:true});
}
function closeModal(){if(modal.open)modal.close()}
modal.addEventListener("close",()=>{contentNode.innerHTML="";if(location.hash==="#contact")history.replaceState(null,"",location.pathname+location.search);if(returnFocus?.isConnected)returnFocus.focus({preventScroll:true})});
modal.addEventListener("click",e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal()}});
function showForm(kind){
 const business=kind==="business";
 const intro=business?heading("For businesses","Join Faunway for Business","Tell us about your organization. We’ll use these details to contact you about provider onboarding."):heading("Contact","Contact Faunway",`Send a question to the Faunway team, or email <a href="mailto:admin@faunway.com">admin@faunway.com</a>.`);
 const fields=business?`<label class="field">Business name<input name="company" autocomplete="organization" required maxlength="140"></label>${email}${field("category","Primary service",[...serviceGroups.map(g=>g.name),"Other pet services"])}`:`${email}${field("topic","Subject",["General question","Business inquiry","Privacy or removal request"])}<label class="field">Your message<textarea name="message" minlength="3" maxlength="2000" required></textarea></label>`;
 openModal(`${intro}<form class="modal-form" data-form="${kind}" method="post">${fields}${trap}<input type="hidden" name="kind" value="${kind}"><p class="form-note">Learn how Faunway uses your details in the <a href="privacy.html">Privacy Policy</a>.</p><button type="submit" class="btn btn-green">${business?"Register business interest":"Send message"}</button><p class="feedback" role="status"></p></form>`);
}
function showProfiles(){
 openModal(heading("App preview","Choose a pet profile","The example map updates to reflect the animal you select.")+`<div class="profile-picker">${pets.map(p=>`<button type="button" class="profile-choice ${p.id===pet.id?"selected":""}" data-select-pet="${p.id}"><span class="avatar"><img src="${imageAssets["/images/"+p.id+".webp"]}" width="378" height="506" alt=""></span><span><b>${p.name}</b><small>${p.kind}</small></span></button>`).join("")}</div>`);
}
function updateMap(){
 const titles=[pet.title,pet.second,pet.third],icons=[pet.icon,"home","bag"];
 $("#phone-title").textContent=titles[pinIndex];
 $("#phone-tag").textContent=`For ${pet.name} · ${pinIndex===0?pet.mode:"Example match"}`;
 $("#phone-result-icon").innerHTML=icon(icons[pinIndex],19);
 $("#phone-search-text").textContent=`Find care for ${pet.name}`;
 $(".app-profile img").src=imageAssets["/images/"+pet.id+".webp"];
 all("[data-map-pin]").forEach((b,i)=>{b.setAttribute("aria-pressed",String(i===pinIndex));b.setAttribute("aria-label",`Preview ${titles[i]}`);b.firstElementChild.innerHTML=icon(icons[i],15)});
}
function showAnimal(id){
 const p=pets.find(p=>p.id===id);if(!p)return;
 openModal(heading("Explore by animal",p.family)+`<img class="modal-photo" width="378" height="506" src="${imageAssets["/images/"+p.id+".webp"]}" alt=""><p class="modal-intro">${p.reason}</p><ul class="modal-list">${[p.title,p.second,p.third].map(x=>`<li>${x}</li>`).join("")}</ul><p class="form-note">Examples of searches planned for this animal group.</p><div class="dialog-actions"><button class="btn btn-green" data-map-profile="${p.id}">Try this map profile</button></div>`);
}
function showService(i){
 const g=serviceGroups[i];if(!g)return;openModal(heading("Explore services",g.name,g.intro)+`<ul class="modal-list">${g.items.map(([t,d])=>`<li><strong>${t}</strong><p>${d}</p></li>`).join("")}</ul><p class="form-note">Services planned for discovery. Coverage will vary by species and location.</p>`);
}
function showSocial(){
 const url=encodeURIComponent(SITE_URL);openModal(heading("Social media","Share Faunway","Share the early-access site with your community.")+`<div class="share-actions"><a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/sharing/share-offsite/?url=${url}">Share on LinkedIn</a><a target="_blank" rel="noopener noreferrer" href="https://www.facebook.com/sharer/sharer.php?u=${url}">Share on Facebook</a><button type="button" data-copy>Copy website link</button><p role="status" id="copy-status"></p></div>`);
}
function menu(show){$("#main-nav").classList.toggle("open",show);const t=$(".menu-toggle");t.setAttribute("aria-expanded",String(show));t.setAttribute("aria-label",show?"Close navigation":"Open navigation");t.innerHTML=icon(show?"close":"menu")}
document.addEventListener("click",async e=>{
 const t=e.target.closest("button,a");if(!t)return;
 if(t.matches(".dialog-close")){closeModal();return}
 if(t.matches(".menu-toggle")){menu(t.getAttribute("aria-expanded")!=="true");return}
 if(t.closest("#main-nav"))menu(false);
 if(t.getAttribute("href")==="#contact"){e.preventDefault();showForm("contact");return}
 if(t.dataset.open==="profiles"){showProfiles();return}
 if(t.dataset.open==="business"){showForm("business");return}
 if(t.dataset.open==="social"){showSocial();return}
 if(t.hasAttribute("data-scroll")){const distance=(rail.querySelector(".animal-card").getBoundingClientRect().width+parseFloat(getComputedStyle(rail).gap))*Math.max(1,Math.floor(rail.clientWidth/rail.querySelector(".animal-card").clientWidth)-1);rail.scrollBy({left:Number(t.dataset.scroll)*distance,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});return}
 if(t.dataset.animal){showAnimal(t.dataset.animal);return}
 if(t.dataset.service!==undefined){showService(t.dataset.service);return}
 if(t.dataset.mapPin!==undefined){pinIndex=Number(t.dataset.mapPin);updateMap();return}
 if(t.dataset.selectPet||t.dataset.mapProfile){pet=pets.find(p=>p.id===(t.dataset.selectPet||t.dataset.mapProfile));pinIndex=0;updateMap();closeModal();if(t.dataset.mapProfile){$(".device-position").scrollIntoView({block:"center"});$(".app-profile").focus({preventScroll:true})}return}
 if(t.dataset.demoPet){const p=pets.find(p=>p.id===t.dataset.demoPet);all("[data-demo-pet]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.demoPet===p.id)));$("#demo-photo img").src=imageAssets["/images/"+p.id+".webp"];$("#demo-title").textContent=p.focus;$("#demo-reason").textContent=p.reason;$("#demo-type").textContent=p.kind;$("#demo-mode").textContent=p.mode;return}
 if(t.hasAttribute("data-copy")){try{await navigator.clipboard.writeText(SITE_URL);$("#copy-status").textContent="Link copied."}catch{$("#copy-status").textContent=SITE_URL}}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&$("#main-nav").classList.contains("open")){menu(false);$(".menu-toggle").focus()}});
const railState=()=>{if(!rail)return;$('[data-scroll="-1"]').disabled=rail.scrollLeft<3;$('[data-scroll="1"]').disabled=rail.scrollLeft+rail.clientWidth>=rail.scrollWidth-3};
rail.addEventListener("scroll",railState,{passive:true});window.addEventListener("resize",railState);railState();
function watchContact(){if(location.hash==="#contact")showForm("contact")}window.addEventListener("hashchange",watchContact);watchContact();
document.addEventListener("submit",async e=>{
 const form=e.target.closest("form[data-form]");if(!form)return;e.preventDefault();if(!form.reportValidity()||form.dataset.sending)return;
 const submit=form.querySelector('[type="submit"]'),feedback=form.querySelector(".feedback");const original=submit.textContent;
 const data=new FormData(form),values=Object.fromEntries(data);
 const done=values.kind==="business"?"Your business interest is registered. We’ll contact you about provider onboarding.":values.kind==="owner"?"You’re on the early-access list. Look out for Faunway launch updates.":"Your message has been received.";
 feedback.classList.remove("error");
 // Bots fill the hidden field: thank them and send nothing.
 if(values.website_confirm){feedback.textContent=done;form.reset();return}
 if(!FORM_ENDPOINT){feedback.textContent="This form isn’t connected yet, so nothing was sent. To reach us now, email admin@faunway.com.";return}
 data.delete("website_confirm");const payload={...Object.fromEntries(data),_subject:FORM_SUBJECTS[values.kind]||"Faunway: website form",_replyto:values.email,_template:"table"};form.dataset.sending="yes";submit.disabled=true;submit.textContent="Sending…";feedback.textContent="";
 try{const r=await fetch(FORM_ENDPOINT,{method:"POST",headers:{Accept:"application/json"},body:new URLSearchParams(payload)});const reply=await r.json().catch(()=>({}));if(!r.ok||String(reply.success)==="false")throw new Error("Your submission could not be sent. Please try again, or email admin@faunway.com.");feedback.textContent=done;form.reset()}
 catch(err){feedback.textContent=err instanceof TypeError?"We couldn’t connect. Check your connection and try again.":err.message;feedback.classList.add("error")}
 finally{delete form.dataset.sending;submit.disabled=false;submit.textContent=original}
});
