const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const toast=(msg)=>{const t=$("#toast");if(!t)return;t.textContent=msg;t.classList.add("show");clearTimeout(window.__kToast);window.__kToast=setTimeout(()=>t.classList.remove("show"),2600);};
const menu=$("#mainNav");$("#hamburger")?.addEventListener("click",()=>menu.classList.toggle("open"));
$$("nav a").forEach(a=>a.addEventListener("click",()=>menu?.classList.remove("open")));
const destinationRows=$$(".destination-row");
function filterPlaces(){const q=($("#placeSearch")?.value||"").toLowerCase(),cat=$("#placeFilter")?.value||"all";destinationRows.forEach(row=>{row.style.display=(row.innerText.toLowerCase().includes(q)&&(cat==="all"||row.dataset.kind===cat))?"":"none";});}
$("#placeSearch")?.addEventListener("input",filterPlaces);$("#placeFilter")?.addEventListener("change",filterPlaces);

const mapLocations=[
{name:"Ramtirth (Ramkund)",cat:"ghat",detail:"Panchavati, Nashik",query:"Ramkund Nashik"},
{name:"Godavari Ghats",cat:"ghat",detail:"Godavari riverfront, Nashik",query:"Godavari Ghats Nashik"},
{name:"Trimbakeshwar Jyotirlinga Temple",cat:"temple",detail:"Trimbak, Nashik district",query:"Trimbakeshwar Temple"},
{name:"Kushavarta Tirth",cat:"ghat",detail:"Trimbak, Nashik district",query:"Kushavarta Tirth"},
{name:"Nashik Road Railway Station",cat:"transport",detail:"Nashik Road, Nashik",query:"Nashik Road Railway Station"},
{name:"Nashik Central Bus Stand",cat:"transport",detail:"Nashik city",query:"Nashik Central Bus Stand"},
{name:"Medical facilities directory",cat:"medical",detail:"Official locations to be connected",query:"Hospitals Nashik"},
{name:"Authorized help centres",cat:"help",detail:"Official locations to be connected",query:"Nashik police station"}
];
let mapCategory="all";
function renderMap(){const list=$("#mapList");if(!list)return;const q=($("#mapSearch")?.value||"").toLowerCase();const matches=mapLocations.filter(x=>(mapCategory==="all"||x.cat===mapCategory)&&(x.name+" "+x.detail).toLowerCase().includes(q));list.innerHTML=matches.length?matches.map(x=>`<div class="map-item"><b>${x.name}</b><small>${x.detail}</small><br><a target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.query)}">Open directions ↗</a></div>`).join(""):"<p class='small muted'>No matching locations found.</p>";}
$$("[data-cat]").forEach(b=>b.addEventListener("click",()=>{$$("[data-cat]").forEach(x=>x.classList.remove("active"));b.classList.add("active");mapCategory=b.dataset.cat;renderMap();}));
$("#mapSearch")?.addEventListener("input",renderMap);renderMap();

const getRequests=()=>{try{return JSON.parse(localStorage.getItem("kumbhsetuVisitorRequests")||"[]")}catch{return[]}};
const saveRequests=x=>localStorage.setItem("kumbhsetuVisitorRequests",JSON.stringify(x));
$("#requestForm")?.addEventListener("submit",e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;const data=Object.fromEntries(new FormData(form).entries());delete data.photo;const id="KS-2027-"+Math.floor(100000+Math.random()*900000);const record={...data,id,status:"Pending",created:new Date().toLocaleString()};const items=getRequests();items.unshift(record);saveRequests(items);const panel=$("#requestSuccess");panel.hidden=false;panel.innerHTML=`<b>Your request has been saved in this browser.</b><p>Reference ID: <strong>${id}</strong></p><small>Status: Pending · ${record.created}</small><p><a href="track-request.html">Go to request tracking →</a></p>`;form.reset();toast("Demo request saved successfully.");});
$("#trackForm")?.addEventListener("submit",e=>{e.preventDefault();const id=$("#referenceId").value.trim().toUpperCase();const r=getRequests().find(x=>x.id===id);const out=$("#trackResult");out.innerHTML=r?`<div class="track-card"><b>${r.id}</b><p>Category: ${r.category}<br>Location: ${r.location}<br>Submitted: ${r.created}</p><strong>Status: ${r.status}</strong><p>${r.description}</p><small class="muted">Local demo record only. No authority system is connected.</small></div>`:"<div class='info-band warning'><b>Request not found</b><p>Check the reference ID and use the same browser where you submitted the request.</p></div>";});

const lang=$("#language");
lang?.addEventListener("change",()=>{const v=lang.value;if(v==="en"){location.reload();return;}const map=v==="mr"?{"Home":"मुख्यपृष्ठ","Explore Nashik":"नाशिक दर्शन","Ghats & Temples":"घाट व मंदिरे","Bathing Dates":"स्नान तारखा","Smart Map":"स्मार्ट नकाशा","Transport":"वाहतूक","Visitor Services":"अभ्यागत सेवा","Emergency":"आपत्कालीन मदत"}:{"Home":"होम","Explore Nashik":"नाशिक दर्शन","Ghats & Temples":"घाट और मंदिर","Bathing Dates":"स्नान तिथियाँ","Smart Map":"स्मार्ट मानचित्र","Transport":"परिवहन","Visitor Services":"आगंतुक सेवाएँ","Emergency":"आपातकालीन सहायता"};$$("nav>a, .nav-trigger").forEach(a=>{const key=a.textContent.replace("⌄","").trim();if(map[key])a.textContent=map[key];});toast(v==="mr"?"मुख्य नेव्हिगेशनचे मराठी भाषांतर लागू केले.":"मुख्य नेविगेशन का हिंदी अनुवाद लागू किया गया।");});
